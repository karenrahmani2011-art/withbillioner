// api/whatif-analyze.js
// Lightweight Football "What If?" AI Analyst + Smart Football Reality Fallback
// Analyzes tactical fit, dressing room / squad displacement, pros, cons, rival butterfly effects, and Right Choice vs Bad Choice verdict.

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Cache identical what-if queries for 2 hours on CDN edge
  res.setHeader('Cache-Control', 'public, s-maxage=7200, stale-while-revalidate=86400');

  try {
    let payload = {};
    if (req.method === 'POST') {
      payload = req.body || {};
      if (typeof payload === 'string') {
        try { payload = JSON.parse(payload); } catch (e) {}
      }
    } else {
      payload = req.query || {};
    }

    const scenarioPrompt = String(payload.prompt || '').trim();
    const player = String(payload.player || '').trim();
    const club = String(payload.club || '').trim();
    const year = String(payload.year || '').trim() || 'Present Era';
    const context = String(payload.context || '').trim();

    const queryLabel = scenarioPrompt || (player && club ? `What if ${player} joined ${club} in ${year}?` : 'What if Ronaldinho joined Manchester United in 2003?');

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const aiAnalysis = await runLightweightGeminiWhatIf({ queryLabel, player, club, year, context }, apiKey);
        if (aiAnalysis) {
          return res.status(200).json({
            success: true,
            source: 'gemini-ai',
            query: queryLabel,
            analysis: aiAnalysis
          });
        }
      } catch (err) {
        console.warn('WhatIf Gemini fallback triggered:', err.message);
      }
    }

    // Smart Football Tactical & Historical Fallback (non-random, football-knowledge driven)
    const fallback = analyzeFootballRealityFallback({ queryLabel, player, club, year, context });
    return res.status(200).json({
      success: true,
      source: 'football-analyst-engine',
      query: queryLabel,
      analysis: fallback
    });
  } catch (error) {
    console.error('WhatIf API error:', error);
    const emergency = analyzeFootballRealityFallback({
      queryLabel: 'Football What-If Scenario',
      player: 'Star Player',
      club: 'Top European Club',
      year: '2024'
    });
    return res.status(200).json({
      success: true,
      source: 'emergency-fallback',
      analysis: emergency
    });
  }
}

async function runLightweightGeminiWhatIf({ queryLabel, player, club, year, context }, apiKey) {
  const promptText = `You are a sharp, realistic football pundit and tactical analyst (honest, grounded in football history, club finances, formations, and dressing-room dynamics).
Analyze this football "What If" scenario:
"${queryLabel}"
${player ? `Focus Player: ${player}` : ''}
${club ? `Focus Club: ${club}` : ''}
${year ? `Era / Year: ${year}` : ''}
${context ? `Extra Context: ${context}` : ''}

Be HONEST and ANALYTICAL — do NOT just make everything rosy! Explain what genuinely works on the pitch AND what could go wrong (e.g., who gets benched/sold, wage structure trouble, tactical clash, missed future signings, or how rival clubs react).

Return STRICT JSON matching this exact structure:
{
  "headline": "Short punchy headline for this alternate timeline",
  "fitScore": 74,
  "verdictBadge": "RIGHT CHOICE" or "RISKY GAMBLE" or "BAD CHOICE",
  "summary": "2-3 sentences explaining the exact football reality of why this move happens and how it reshapes the team.",
  "tacticalRole": "Exact position, formation fit, and who loses their starting spot",
  "goodOutcomes": [
    "Specific amazing football outcome 1 (partnerships, goals, trophies)",
    "Specific amazing football outcome 2",
    "Specific amazing football outcome 3"
  ],
  "badOutcomes": [
    "Specific realistic downside / risk 1 (e.g. blocks youth star, wage bill, defensive gap)",
    "Specific realistic downside / risk 2",
    "Specific realistic downside / risk 3"
  ],
  "rivalButterflyEffect": "2 sentences on what rival clubs do instead (who gets hijacked or wins trophies in the ripple effect).",
  "betterAlternative": "Name another club or choice that could have worked even better (or explain why staying put was smarter), in 1-2 sentences.",
  "projectedHonors": "Realistic silverware & stat outlook (e.g. 2x League Titles, 1x UCL, ~26 goals/season)",
  "analystVerdictReason": "2 clear sentences answering: Was this ultimately the right choice or bad choice?"
}`;

  const models = ['gemini-2.0-flash', 'gemini-1.5-flash'];
  for (const model of models) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 7500);
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{ parts: [{ text: promptText }] }],
            generationConfig: {
              temperature: 0.65,
              responseMimeType: 'application/json'
            }
          })
        }
      );
      clearTimeout(timer);

      if (!response.ok) continue;
      const data = await response.json();
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) continue;

      const parsed = JSON.parse(rawText);
      if (parsed && parsed.headline && Array.isArray(parsed.goodOutcomes) && Array.isArray(parsed.badOutcomes)) {
        parsed.fitScore = Math.max(25, Math.min(97, parseInt(parsed.fitScore, 10) || 72));
        return parsed;
      }
    } catch (e) {
      // Fall through to next model or deterministic football analyzer
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Football-Aware Fallback Analyzer (Role/Era/Tactical Matchmaking, not random)
// ---------------------------------------------------------------------------
const PLAYER_PROFILES = {
  'lionel messi': { pos: 'RW/10', style: 'creative false-nine & ball-dominant playmaker', press: 'low', ego: 'medium', primeGoalRate: 38, rivals: 'Real Madrid / Man Utd', altClub: 'Manchester City (under Pep)' },
  'cristiano ronaldo': { pos: 'LW/ST', style: 'explosive inside forward & aerial penalty-box finisher', press: 'low', ego: 'high', primeGoalRate: 39, rivals: 'Barcelona / Arsenal', altClub: 'Arsenal (2003) or Real Madrid' },
  'ronaldinho': { pos: 'LW/10', style: 'free-roam Joga Bonito magician & chance creator', press: 'low', ego: 'medium', primeGoalRate: 21, rivals: 'Real Madrid / Chelsea', altClub: 'Barcelona (where Rijkaard built around him)' },
  'neymar': { pos: 'LW/10', style: '1v1 dribbling virtuoso & final-third creator', press: 'low', ego: 'high', primeGoalRate: 26, rivals: 'Real Madrid / Bayern', altClub: 'Staying at Barcelona with MSN' },
  'kylian mbappe': { pos: 'LW/ST', style: 'lightning transition attacker & inside-left striker', press: 'low', ego: 'high', primeGoalRate: 36, rivals: 'Barcelona / Man City', altClub: 'Liverpool under Klopp' },
  'erling haaland': { pos: 'ST', style: 'ruthless #9 box predator & transition runner', press: 'medium', ego: 'low', primeGoalRate: 41, rivals: 'Arsenal / Liverpool', altClub: 'Manchester City under Pep' },
  'lamine yamal': { pos: 'RW', style: 'inverted left-footed creative winger', press: 'high', ego: 'low', primeGoalRate: 17, rivals: 'Real Madrid', altClub: 'Staying as Barcelona\'s La Masia centerpiece' },
  'jude bellingham': { pos: 'AM/CM', style: 'box-crashing #10 & complete midfield engine', press: 'high', ego: 'medium', primeGoalRate: 19, rivals: 'Barcelona / Man City', altClub: 'Liverpool or Real Madrid' },
  'harry kane': { pos: 'ST', style: 'complete #9 striker & deep-dropping playmaker', press: 'medium', ego: 'low', primeGoalRate: 33, rivals: 'Arsenal / Man City', altClub: 'Manchester City in 2021' },
  'mohamed salah': { pos: 'RW', style: 'relentless inverted right forward & transition scorer', press: 'high', ego: 'low', primeGoalRate: 30, rivals: 'Man City / Real Madrid', altClub: 'Liverpool under Klopp/Slot' },
  'kevin de bruyne': { pos: 'AM/CM', style: 'elite half-space crossing & vertical passing maestro', press: 'high', ego: 'low', primeGoalRate: 14, rivals: 'Liverpool / Arsenal', altClub: 'Chelsea (if Mourinho kept him)' },
  'zlatan ibrahimovic': { pos: 'ST', style: 'dominant aerial target man & acrobatic focal point', press: 'low', ego: 'high', primeGoalRate: 29, rivals: 'Chelsea / Real Madrid', altClub: 'Arsenal in 2000 alongside Henry' },
  'thierry henry': { pos: 'ST/LW', style: 'graceful counter-attacking left-channel striker', press: 'medium', ego: 'medium', primeGoalRate: 31, rivals: 'Man United / Chelsea', altClub: 'Barcelona in his prime' },
  'vinicius junior': { pos: 'LW', style: 'explosive touchline winger & transition nightmare', press: 'medium', ego: 'high', primeGoalRate: 24, rivals: 'Barcelona / Man City', altClub: 'Real Madrid' },
  'robert lewandowski': { pos: 'ST', style: 'clinical movement #9 & link-up finisher', press: 'high', ego: 'low', primeGoalRate: 37, rivals: 'Dortmund / Real Madrid', altClub: 'Real Madrid in 2014' },
  'steven gerrard': { pos: 'CM', style: 'box-to-box powerhouse & long-range leader', press: 'high', ego: 'low', primeGoalRate: 16, rivals: 'Man United / Arsenal', altClub: 'Staying loyal at Liverpool' },
  'arjen robben': { pos: 'RW', style: 'relentless cut-inside left-footed winger', press: 'medium', ego: 'medium', primeGoalRate: 21, rivals: 'Chelsea / Dortmund', altClub: 'Manchester United in 2004' }
};

const CLUB_PROFILES = {
  'arsenal': { style: 'fluid passing & high-tempo wing rotations', pressure: 'high pressing & patient build-up', financialRisk: 'strict wage structure (especially 2003–2015 Emirates debt)', crowdedPos: ['LW', 'RW'], managerStyle: 'possession & young-talent development', rival: 'Manchester United & Chelsea' },
  'manchester united': { style: 'direct wing transitions & counter-attacking pace', pressure: 'relentless intensity & Fergie/post-Fergie spotlight', financialRisk: 'huge commercial budget, but prone to superstar ego clashes & bloated wages', crowdedPos: ['LW', 'AM'], managerStyle: 'demanding authority & wing-play culture', rival: 'Arsenal, Liverpool & Manchester City' },
  'real madrid': { style: 'Galáctico star power & lethal Champions League transitions', pressure: 'extreme Bernabéu expectations (zero patience for slumps)', financialRisk: 'huge spending power, fierce competition among superstars on the left wing', crowdedPos: ['LW', 'AM'], managerStyle: 'man-management of elite egos', rival: 'Barcelona & Atlético Madrid' },
  'barcelona': { style: 'positional play (tiki-taka / high-line pressing)', pressure: 'strict positional discipline & La Masia pathway pressure', financialRisk: 'fragile wage cap / high transfer fee risk post-2017', crowdedPos: ['RW', 'AM', 'CM'], managerStyle: 'Cruyffista positional structure', rival: 'Real Madrid' },
  'manchester city': { style: 'strict Guardiola positional overloads & high pressing', pressure: 'zero tolerance for passengers out of possession', financialRisk: 'elite squad depth — even stars get rotated', crowdedPos: ['AM', 'CM'], managerStyle: 'tactical automation & pressing traps', rival: 'Liverpool & Arsenal' },
  'liverpool': { style: 'heavy-metal counter-pressing & electric transitions', pressure: 'intense sprint volume & team-first mentality', financialRisk: 'smart sustainable budget — big fees require selling another star', crowdedPos: ['RW', 'LW'], managerStyle: 'passionate Anfield pressing engine', rival: 'Manchester City & Manchester United' },
  'chelsea': { style: 'physical power, aggressive recruitment & instant-win culture', pressure: 'frequent manager changes & ruthless squad turnover', financialRisk: 'massive outlay creating dressing-room cliques', crowdedPos: ['LW', 'AM'], managerStyle: 'pragmatic / tournament-built', rival: 'Arsenal & Manchester United' },
  'bayern munich': { style: 'relentless vertical dominance & Bundesliga supremacy', pressure: 'dressing-room hierarchy & high defensive line', financialRisk: 'disciplined wage ceiling until recently', crowdedPos: ['RW', 'LW', 'ST'], managerStyle: 'Mia san Mia winning expectation', rival: 'Borussia Dortmund & Real Madrid' },
  'psg': { style: 'superstar-driven individual brilliance', pressure: 'Champions League obsession & media scrutiny', financialRisk: 'unbalanced squad depth & lifestyle distractions', crowdedPos: ['LW'], managerStyle: 'balancing attacking superstars', rival: 'Real Madrid & Bayern Munich' }
};

function findKnownKey(input, dict) {
  const lower = String(input || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return Object.keys(dict).find(k => lower.includes(k) || k.includes(lower) && lower.length > 3) || null;
}

function analyzeFootballRealityFallback({ queryLabel, player, club, year, context }) {
  const qLower = queryLabel.toLowerCase();
  const pKey = findKnownKey(player || queryLabel, PLAYER_PROFILES);
  const cKey = findKnownKey(club || queryLabel, CLUB_PROFILES);

  const pProfile = pKey ? PLAYER_PROFILES[pKey] : {
    pos: 'Attacking Star',
    style: 'high-impact matchwinner',
    press: 'medium',
    ego: 'medium',
    primeGoalRate: 25,
    rivals: 'direct title rivals',
    altClub: 'a club tailored to their natural role'
  };

  const cProfile = cKey ? CLUB_PROFILES[cKey] : {
    style: 'structured top-flight football',
    pressure: 'high title expectations',
    financialRisk: 'wage balance and squad rotation challenges',
    crowdedPos: ['AM'],
    managerStyle: 'demanding tactical football',
    rival: 'league title contenders'
  };

  const displayPlayer = player || (pKey ? pKey.replace(/\b\w/g, c => c.toUpperCase()) : 'The Star Signing');
  const displayClub = club || (cKey ? cKey.replace(/\b\w/g, c => c.toUpperCase()) : 'The Club');
  const displayYear = year || 'Prime Era';

  // Compute genuine tactical fit score based on football constraints
  let fitScore = 76;
  const posOverlap = cProfile.crowdedPos.some(pos => pProfile.pos.includes(pos));
  if (posOverlap) fitScore -= 9;
  if (pProfile.press === 'low' && (cKey === 'liverpool' || cKey === 'manchester city' || cKey === 'arsenal')) fitScore -= 11;
  if (pProfile.press === 'high' && (cKey === 'liverpool' || cKey === 'manchester city' || cKey === 'arsenal')) fitScore += 10;
  if (pProfile.ego === 'high' && (cKey === 'real madrid' || cKey === 'manchester united' || cKey === 'psg')) fitScore -= 6;
  if (qLower.includes('mourinho') && (pProfile.press === 'low' || pProfile.ego === 'high')) fitScore -= 12;
  if (qLower.includes('guardiola') && (pKey === 'lionel messi' || pKey === 'kevin de bruyne' || pKey === 'erling haaland')) fitScore += 14;
  fitScore = Math.max(46, Math.min(94, fitScore));

  let verdictBadge = 'RIGHT CHOICE';
  if (fitScore < 62) verdictBadge = 'BAD CHOICE';
  else if (fitScore < 76) verdictBadge = 'RISKY GAMBLE';

  const goodOutcomes = [
    `Instant Star Synergy: ${displayPlayer}'s ${pProfile.style} slots directly into ${displayClub}'s ${cProfile.style}, boosting attacking output by ~${pProfile.primeGoalRate} goal contributions per season.`,
    `Big-Match Aura: Gives ${displayClub} a proven game-changer for Champions League knockout nights against ${cProfile.rival}.`,
    `Commercial & Momentum Boost: Elevates dressing-room belief and attracts higher-caliber signings in the following transfer window.`
  ];

  const badOutcomes = [
    posOverlap
      ? `Positional Traffic Jam: ${displayClub} already prioritizes ${cProfile.crowdedPos.join('/')} players — forcing ${displayPlayer} in means benching or selling an existing starter or blocking an academy star.`
      : `Tactical Adjustment Friction: Adapting ${displayPlayer} to ${cProfile.managerStyle} takes 3–6 months and exposes space behind the midfield on counters.`,
    pProfile.press === 'low'
      ? `Out-of-Possession Vulnerability: Because ${displayPlayer} conserves energy defensively, ${displayClub}'s ${cProfile.pressure} system leaves gaps that elite rivals can exploit.`
      : `Financial & Wage Pressure: ${cProfile.financialRisk}, leaving less room to fix defensive depth if injuries hit.`,
    `Timeline Trade-Off: Signing ${displayPlayer} in ${displayYear} cancels or delays another real transfer target in the next two windows.`
  ];

  const betterAlternative = pProfile.altClub
    ? `Historically and tactically, ${pProfile.altClub} offered cleaner squad balance and fewer positional clashes for ${displayPlayer}.`
    : `Keeping squad balance and investing in complementary depth could rival this move over a 4-year cycle.`;

  const rivalButterflyEffect = `With ${displayPlayer} wearing ${displayClub} colors (${displayYear}), ${cProfile.rival} cannot stand still — they pivot aggressively to hijack alternative targets, triggering a chain reaction across Europe's transfer market.`;

  const analystVerdictReason =
    verdictBadge === 'RIGHT CHOICE'
      ? `On pure football balance, this is the RIGHT CHOICE (${fitScore}% fit): the upside in trophies and peak firepower outweighs the wage/rotation compromises.`
      : verdictBadge === 'RISKY GAMBLE'
        ? `This is a RISKY GAMBLE (${fitScore}% fit): explosive highlights are guaranteed, but positional overlap and ${pProfile.press === 'low' ? 'defensive work-rate gaps' : 'wage strain'} could hurt consistency over a full season.`
        : `Tactically this looks like a BAD CHOICE (${fitScore}% fit): ${displayPlayer}'s ${pProfile.press}-press profile clashes sharply with ${displayClub}'s ${cProfile.style}, risking dressing-room friction and wasted budget.`;

  return {
    headline: `${displayPlayer} ➔ ${displayClub} (${displayYear})`,
    fitScore,
    verdictBadge,
    summary: `Analyzing "${queryLabel}": combining ${displayPlayer} (${pProfile.pos}, ${pProfile.style}) with ${displayClub}'s ${cProfile.style} creates massive headline quality, alongside real tactical and squad-building trade-offs.`,
    tacticalRole: `${pProfile.pos} — ${pProfile.style} inside ${displayClub}'s system`,
    goodOutcomes,
    badOutcomes,
    rivalButterflyEffect,
    betterAlternative,
    projectedHonors: fitScore >= 78 ? `🏆 1–2x Champions League, 2–3x League Titles • ~${pProfile.primeGoalRate} G/A per season` : fitScore >= 64 ? `🏆 1x League Title, Deep UCL Runs • ~${Math.max(15, pProfile.primeGoalRate - 5)} G/A per season` : `⚠️ Domestic Cups Only — Tactical Friction Limits UCL Ceiling`,
    analystVerdictReason
  };
}
