// api/whatif-analyze.js
// Upgraded Football "What If?" AI Analyst + Detailed Football Reality Engine
// Produces structured tactical gauges, squad displacement, 3-phase timeline, 4 pros & 4 cons, rival dominoes & Right vs Bad Choice verdict.

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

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
    const year = String(payload.year || '').trim() || 'Prime Era';
    const context = String(payload.context || '').trim();

    const queryLabel = scenarioPrompt || (player && club ? `What if ${player} joined ${club} in ${year}?` : 'What if Ronaldinho joined Manchester United in 2003?');

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const aiAnalysis = await runDetailedGeminiWhatIf({ queryLabel, player, club, year, context }, apiKey);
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

    const fallback = analyzeFootballRealityDetailed({ queryLabel, player, club, year, context });
    return res.status(200).json({
      success: true,
      source: 'football-analyst-engine',
      query: queryLabel,
      analysis: fallback
    });
  } catch (error) {
    console.error('WhatIf API error:', error);
    const emergency = analyzeFootballRealityDetailed({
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

async function runDetailedGeminiWhatIf({ queryLabel, player, club, year, context }, apiKey) {
  const promptText = `You are a sharp football tactical analyst & historian. Analyze this scenario in deep tactical, financial, and dressing-room detail — keep every string PUNCHY, CLEAR, and SCANNABLE (no long walls of text!):

Scenario: "${queryLabel}"
${player ? `Player: ${player}` : ''}
${club ? `Club: ${club}` : ''}
${year ? `Era / Year: ${year}` : ''}
${context ? `Extra Context: ${context}` : ''}

Return STRICT JSON matching this exact schema:
{
  "headline": "Short punchy title (max 9 words)",
  "verdictBadge": "RIGHT CHOICE" | "RISKY GAMBLE" | "BAD CHOICE",
  "fitScore": 76,
  "metrics": {
    "attackBoost": 88,
    "pressAndDefenseFit": 62,
    "dressingRoomHarmony": 70,
    "financialSanity": 65
  },
  "summary": "2 crisp, clear sentences summarizing the exact tactical & historical impact.",
  "squadImpact": {
    "roleIn": "Exact position & shirt role (e.g. #10 Free-Roam Left Winger)",
    "whoDropsOut": "Specific teammate or transfer target pushed to the bench or sold",
    "formationShift": "Exact system shift (e.g. 4-4-2 -> 4-2-3-1)"
  },
  "goodOutcomes": [
    { "tag": "2-word badge e.g. Goal Surge", "detail": "Crisp 1-sentence football positive (max 18 words)" },
    { "tag": "Trophy Impact", "detail": "Crisp 1-sentence trophy/big-match positive" },
    { "tag": "Partner Synergy", "detail": "Crisp 1-sentence link-up with real teammates" },
    { "tag": "Long-Term Gain", "detail": "Crisp 1-sentence club/legacy positive" }
  ],
  "badOutcomes": [
    { "tag": "Squad Clash", "detail": "Crisp 1-sentence realistic problem (max 18 words)" },
    { "tag": "Tactical Gap", "detail": "Crisp 1-sentence defensive/pressing weakness" },
    { "tag": "Money / Wages", "detail": "Crisp 1-sentence financial or missed-signing cost" },
    { "tag": "Exit Risk", "detail": "Crisp 1-sentence how it can go sour in Year 3+" }
  ],
  "timelinePhases": [
    { "phase": "Year 1 Spark", "text": "Concise 1-sentence debut season reality" },
    { "phase": "Year 2–3 Peak", "text": "Concise 1-sentence peak trophies or clash" },
    { "phase": "Year 4–5 Fallout", "text": "Concise 1-sentence long-term aftermath" }
  ],
  "rivalButterflyEffect": "2 punchy sentences on how rival clubs react & who they sign instead.",
  "betterAlternative": "1-2 clear sentences on which other club/decision works better (if any).",
  "projectedHonors": "Short line e.g. 2x League, 1x UCL • ~28 G/A per season",
  "analystVerdictReason": "2 direct sentences answering: Right choice or bad choice, and why?"
}`;

  const models = ['gemini-2.0-flash', 'gemini-1.5-flash'];
  for (const model of models) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 8000);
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
        parsed.fitScore = clampScore(parsed.fitScore, 72);
        parsed.metrics = {
          attackBoost: clampScore(parsed.metrics?.attackBoost, 78),
          pressAndDefenseFit: clampScore(parsed.metrics?.pressAndDefenseFit, 64),
          dressingRoomHarmony: clampScore(parsed.metrics?.dressingRoomHarmony, 68),
          financialSanity: clampScore(parsed.metrics?.financialSanity, 66)
        };
        return parsed;
      }
    } catch (e) {}
  }
  return null;
}

function clampScore(val, fallback) {
  const n = parseInt(val, 10);
  if (Number.isNaN(n)) return fallback;
  return Math.max(25, Math.min(98, n));
}

// ---------------------------------------------------------------------------
// Detailed Football Knowledge Analyzer (Zero walls of text, genuine tactical math)
// ---------------------------------------------------------------------------
const PLAYER_PROFILES = {
  'lionel messi': { pos: 'RW / False 9', style: 'creative playmaker & lethal finisher', press: 'low', ego: 'medium', primeGoalRate: 39, atk: 98, altClub: 'Man City under Pep (cleanest tactical fit)' },
  'cristiano ronaldo': { pos: 'LW / #9', style: 'explosive inside forward & aerial predator', press: 'low', ego: 'high', primeGoalRate: 40, atk: 97, altClub: 'Arsenal (2003) or Real Madrid' },
  'ronaldinho': { pos: 'LW / #10', style: 'free-roam dribbler & no-look creator', press: 'low', ego: 'medium', primeGoalRate: 24, atk: 93, altClub: 'Barcelona (2003) where Rijkaard built around him' },
  'neymar': { pos: 'LW / #10', style: '1v1 dribbler & final-third creator', press: 'low', ego: 'high', primeGoalRate: 27, atk: 92, altClub: 'Staying at Barcelona with Messi & Suárez' },
  'kylian mbappe': { pos: 'LW / ST', style: 'blistering transition & inside-left striker', press: 'low', ego: 'high', primeGoalRate: 37, atk: 96, altClub: 'Liverpool under Klopp or Real Madrid (2018)' },
  'erling haaland': { pos: 'ST (#9)', style: 'clinical box predator & depth runner', press: 'medium', ego: 'low', primeGoalRate: 41, atk: 96, altClub: 'Man City (maximizes tap-in & cutback volume)' },
  'lamine yamal': { pos: 'RW', style: 'inverted left-footed playmaking winger', press: 'high', ego: 'low', primeGoalRate: 18, atk: 88, altClub: 'Staying at Barcelona as La Masia jewel' },
  'jude bellingham': { pos: 'AM / CM', style: 'box-crashing #10 & duel winner', press: 'high', ego: 'medium', primeGoalRate: 20, atk: 89, altClub: 'Real Madrid or Liverpool' },
  'harry kane': { pos: 'ST (#9)', style: 'complete striker & deep-dropping passer', press: 'medium', ego: 'low', primeGoalRate: 34, atk: 93, altClub: 'Man City in 2021 (would have fed wingers 20+ assists)' },
  'mohamed salah': { pos: 'RW', style: 'inverted right forward & counter-press beast', press: 'high', ego: 'low', primeGoalRate: 31, atk: 92, altClub: 'Liverpool (built for his channel runs)' },
  'kevin de bruyne': { pos: 'AM / CM', style: 'half-space whip cross & through-ball engine', press: 'high', ego: 'low', primeGoalRate: 16, atk: 91, altClub: 'Chelsea (if Mourinho kept him in 2014)' },
  'zlatan ibrahimovic': { pos: 'ST (#9)', style: 'aerial target man & acrobatic focal point', press: 'low', ego: 'high', primeGoalRate: 29, atk: 90, altClub: 'Ajax first, then Serie A / Arsenal 2004' },
  'thierry henry': { pos: 'ST / LW', style: 'counter-attacking left-channel assassin', press: 'medium', ego: 'medium', primeGoalRate: 32, atk: 94, altClub: 'Arsenal Highbury peak or Guardiola\'s Barça' },
  'vinicius junior': { pos: 'LW', style: 'relentless 1v1 touchline speedster', press: 'medium', ego: 'high', primeGoalRate: 25, atk: 91, altClub: 'Real Madrid' },
  'robert lewandowski': { pos: 'ST (#9)', style: 'elite box movement & pressing forward', press: 'high', ego: 'low', primeGoalRate: 38, atk: 94, altClub: 'Bayern Munich or Real Madrid (2014)' },
  'steven gerrard': { pos: 'CM (#8)', style: 'box-to-box engine & long-shot leader', press: 'high', ego: 'low', primeGoalRate: 17, atk: 86, altClub: 'Liverpool (priceless loyalty icon)' },
  'arjen robben': { pos: 'RW', style: 'cut-inside left-foot rocket winger', press: 'medium', ego: 'medium', primeGoalRate: 22, atk: 90, altClub: 'Man United (2004) or Bayern Munich' }
};

const CLUB_PROFILES = {
  'arsenal': { style: 'fluid passing & positional play', form: '4-3-3 / 4-2-3-1', displaced: 'Pires/Ljungberg (2000s) or Martinelli/Trossard (modern)', finance: 'Tight wage structure (especially 2003–2015 Emirates debt)', rival: 'Man United, Chelsea & Man City', pressDemand: 'high', baseHarmony: 76 },
  'manchester united': { style: 'direct wing transitions & counter speed', form: '4-4-2 ➔ 4-2-3-1', displaced: 'Existing winger / academy prospect (or blocks another #7)', finance: 'Huge budget, but high wage-spiral & tabloid drama risk', rival: 'Arsenal, Liverpool & Man City', pressDemand: 'medium', baseHarmony: 66 },
  'real madrid': { style: 'Galáctico star power & UCL transitions', form: '4-3-3 Diamond', displaced: 'Left-wing competition (Vinícius / Rodrygo / Bale)', finance: 'Strong revenue, fierce battle for #1 spot', rival: 'Barcelona & Atlético Madrid', pressDemand: 'medium', baseHarmony: 72 },
  'barcelona': { style: 'tiki-taka / strict high-line pressing', form: '4-3-3 Cruyffista', displaced: 'La Masia academy starter or existing #10', finance: 'Severe salary-cap sensitivity & transfer fallout', rival: 'Real Madrid', pressDemand: 'high', baseHarmony: 70 },
  'manchester city': { style: 'Pep positional overloads & high press', form: '3-2-4-1', displaced: 'Grealish/Foden/Alvarez minutes squeezed', finance: 'Elite depth — even megastars rotate', rival: 'Liverpool & Arsenal', pressDemand: 'high', baseHarmony: 80 },
  'liverpool': { style: 'heavy-metal counter-pressing', form: '4-3-3 Counter-Press', displaced: 'Díaz / Jota / Darwin / Mane rotation hit', finance: 'Disciplined FSG wage structure', rival: 'Man City & Man United', pressDemand: 'high', baseHarmony: 78 },
  'chelsea': { style: 'physical power & instant-win turnover', form: '4-2-3-1', displaced: 'Crowded wing/AM rotation casualties', finance: 'Heavy churn & manager impatience risk', rival: 'Arsenal & Man United', pressDemand: 'medium', baseHarmony: 64 },
  'bayern munich': { style: 'vertical dominance & high defensive line', form: '4-2-3-1', displaced: 'Gnabry/Sané/Coman or Tel pushed aside', finance: 'Strict wage hierarchy ("FC Hollywood" risk)', rival: 'Dortmund & Real Madrid', pressDemand: 'high', baseHarmony: 71 },
  'psg': { style: 'individual star brilliance', form: '4-3-3 Asymmetric', displaced: 'Balanced midfielders sacrificed for attackers', finance: 'Huge wages distort Ligue 1 focus', rival: 'Real Madrid & Bayern', pressDemand: 'low', baseHarmony: 62 }
};

function findKnownKey(input, dict) {
  const lower = String(input || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return Object.keys(dict).find(k => lower.includes(k) || (k.includes(lower) && lower.length > 3)) || null;
}

function analyzeFootballRealityDetailed({ queryLabel, player, club, year }) {
  const qLower = queryLabel.toLowerCase();
  const pKey = findKnownKey(player || queryLabel, PLAYER_PROFILES);
  const cKey = findKnownKey(club || queryLabel, CLUB_PROFILES);

  const pProfile = pKey ? PLAYER_PROFILES[pKey] : {
    pos: 'Attacking Star',
    style: 'high-impact matchwinner',
    press: 'medium',
    ego: 'medium',
    primeGoalRate: 26,
    atk: 87,
    altClub: 'a club needing an immediate #1 centerpiece'
  };

  const cProfile = cKey ? CLUB_PROFILES[cKey] : {
    style: 'structured top-flight football',
    form: '4-3-3',
    displaced: 'Current starter in that attacking zone',
    finance: 'Wage ceiling & squad balance pressure',
    rival: 'direct title contenders',
    pressDemand: 'medium',
    baseHarmony: 72
  };

  const displayPlayer = player || (pKey ? pKey.replace(/\b\w/g, c => c.toUpperCase()) : 'Star Signing');
  const displayClub = club || (cKey ? cKey.replace(/\b\w/g, c => c.toUpperCase()) : 'Target Club');
  const displayYear = year || 'Prime Era';

  const attackBoost = Math.min(98, pProfile.atk);
  let pressAndDefenseFit = 75;
  if (cProfile.pressDemand === 'high' && pProfile.press === 'low') pressAndDefenseFit = 49;
  else if (cProfile.pressDemand === 'high' && pProfile.press === 'high') pressAndDefenseFit = 91;
  else if (pProfile.press === 'low') pressAndDefenseFit = 58;

  let dressingRoomHarmony = cProfile.baseHarmony;
  if (pProfile.ego === 'high') dressingRoomHarmony -= 12;
  if (qLower.includes('mourinho') && (pProfile.press === 'low' || pProfile.ego === 'high')) dressingRoomHarmony -= 14;
  if (qLower.includes('guardiola') && (pKey === 'lionel messi' || pKey === 'kevin de bruyne' || pKey === 'erling haaland')) dressingRoomHarmony += 15;
  dressingRoomHarmony = clampScore(dressingRoomHarmony, 68);

  let financialSanity = 72;
  if (cKey === 'arsenal' && /200[3-9]|201[0-5]/.test(displayYear)) financialSanity = 48;
  if (cKey === 'barcelona' && /201[7-9]|202[0-5]/.test(displayYear)) financialSanity = 46;
  if (cKey === 'manchester city' || cKey === 'psg' || cKey === 'real madrid') financialSanity = 76;

  const fitScore = clampScore(
    Math.round((attackBoost * 0.34) + (pressAndDefenseFit * 0.24) + (dressingRoomHarmony * 0.22) + (financialSanity * 0.2)),
    72
  );

  let verdictBadge = 'RIGHT CHOICE';
  if (fitScore < 64) verdictBadge = 'BAD CHOICE';
  else if (fitScore < 76) verdictBadge = 'RISKY GAMBLE';

  return {
    headline: `${displayPlayer} ➔ ${displayClub} (${displayYear})`,
    verdictBadge,
    fitScore,
    metrics: {
      attackBoost,
      pressAndDefenseFit,
      dressingRoomHarmony,
      financialSanity
    },
    summary: `Putting ${displayPlayer} (${pProfile.pos}) into ${displayClub}'s ${cProfile.form} spikes attacking threat to ${attackBoost}%, while triggering real tactical and budget trade-offs.`,
    squadImpact: {
      roleIn: `${pProfile.pos} — ${pProfile.style}`,
      whoDropsOut: cProfile.displaced,
      formationShift: cProfile.form
    },
    goodOutcomes: [
      { tag: '⚡ Attack Surge', detail: `Adds ~${pProfile.primeGoalRate} goal contributions/season inside ${cProfile.style}.` },
      { tag: '🏆 Trophy Boost', detail: `Elevates ${displayClub} into genuine Champions League knockout favorites.` },
      { tag: '🎯 Big-Game Edge', detail: `Unlocks stubborn low blocks when tactics stall in tight away fixtures.` },
      { tag: '🌟 Pull Power', detail: `Attracts elite complementary signings over the next two windows.` }
    ],
    badOutcomes: [
      { tag: '🪑 Squad Squeeze', detail: `Directly displaces: ${cProfile.displaced}.` },
      { tag: '🛡️ Defensive Cost', detail: pProfile.press === 'low' ? `Low off-ball pressing (${pressAndDefenseFit}% fit) strains midfield cover.` : `Forces system adjustments that take 3–6 months to gel.` },
      { tag: '💸 Budget Strain', detail: `${cProfile.finance}.` },
      { tag: '🔥 Friction Risk', detail: pProfile.ego === 'high' ? `High ego demands starter status even in tactical rotations.` : `Could block homegrown academy minutes in Year 2–3.` }
    ],
    timelinePhases: [
      { phase: 'Year 1 Spark', text: `Immediate highlight reels & commercial hype while the squad adjusts to ${pProfile.pos}.` },
      { phase: 'Year 2–3 Peak', text: fitScore >= 75 ? `System clicks cleanly — prime title charge and deep UCL nights.` : `Tactical gaps and wage strain force a pivotal manager/board crossroads.` },
      { phase: 'Year 4–5 Fallout', text: `Rivals adapt aggressively; either cements a dynasty or triggers an expensive rebuild.` }
    ],
    rivalButterflyEffect: `${cProfile.rival} refuses to fall behind—they redirect transfer budgets immediately, hijacking alternate targets across Europe.`,
    betterAlternative: `${pProfile.altClub} avoids the sharpest positional clash and offers cleaner long-term balance.`,
    projectedHonors: fitScore >= 78 ? `🏆 1–2x UCL, 2–3x League • ~${pProfile.primeGoalRate} G/A per season` : fitScore >= 64 ? `🏆 1x League, Deep UCL Runs • ~${Math.max(16, pProfile.primeGoalRate - 5)} G/A/season` : `⚠️ Domestic Cups Only — Balance Limits UCL Ceiling`,
    analystVerdictReason:
      verdictBadge === 'RIGHT CHOICE'
        ? `RIGHT CHOICE (${fitScore}% fit): Elite attacking upside clearly outweighs the rotation & wage compromises.`
        : verdictBadge === 'RISKY GAMBLE'
          ? `RISKY GAMBLE (${fitScore}% fit): Huge firepower, but pressing/budget risks keep this on a knife-edge.`
          : `BAD CHOICE (${fitScore}% fit): Positional traffic and ${pressAndDefenseFit}% press/tactical compatibility hurt long-term balance.`
  };
}
