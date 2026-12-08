/* ==========================================================================
   WHATIF.JS — Dedicated Visual "What If? Time Machine" Engine
   - Mode 1: Choose Your Timeline (5 Interactive Questions + Live Gauges + Instant Pros & Cons)
   - Mode 2: Scenario Explorer & Verdict (Visual Impact Bars, Lineup Swap, 3-Phase Timeline)
   - Mode 3: Deep AI What-If Analyst (4 Tactical Gauges, Displaced XI, 5-Yr Forecast)
   ========================================================================== */

(() => {
  'use strict';

  const STREAK_STORAGE_KEY = 'football_master_streak_v1';
  const WHATIF_PROGRESS_KEY = 'lineup_whatif_v3_progress';
  const THEME_STORAGE_KEY = 'lineup-visual-theme';

  const STREAK_TIERS = [
    { id: 'spark', minDays: 1, maxDays: 2, name: 'Matchday Spark', icon: '🕯️🔥', className: 'st-theme-spark' },
    { id: 'warm', minDays: 3, maxDays: 6, name: 'Warm Fire', icon: '🔥', className: 'st-theme-warm' },
    { id: 'electric', minDays: 7, maxDays: 13, name: 'Electric Wildfire', icon: '⚡🔥', className: 'st-theme-electric' },
    { id: 'purple', minDays: 14, maxDays: 29, name: 'Purple Hyperflame', icon: '🟣🔥', className: 'st-theme-purple' },
    { id: 'gold', minDays: 30, maxDays: 49, name: 'Golden GOAT Flame', icon: '👑🔥', className: 'st-theme-gold' },
    { id: 'supernova', minDays: 50, maxDays: 99, name: 'Supernova Galáctico', icon: '🌌🔥', className: 'st-theme-supernova' },
    { id: 'centurion', minDays: 100, maxDays: Infinity, name: 'Centurion (100 Club)', icon: '💯👑', className: 'st-theme-centurion' }
  ];

  // Compact helper to generate a 5-question tree with rich pros/cons on every choice
  function buildFiveStepTree(cfg) {
    return {
      q1: {
        kicker: 'Q1 / 5 — THE TRANSFER CALL',
        question: cfg.q1.question,
        choices: cfg.q1.choices.map(c => ({ ...c, next: 'q2' }))
      },
      q2: {
        kicker: 'Q2 / 5 — LINEUP & TACTICAL SACRIFICE',
        question: cfg.q2.question,
        choices: cfg.q2.choices.map(c => ({ ...c, next: 'q3' }))
      },
      q3: {
        kicker: 'Q3 / 5 — DRESSING ROOM & BUDGET TEST',
        question: cfg.q3.question,
        choices: cfg.q3.choices.map(c => ({ ...c, next: 'q4' }))
      },
      q4: {
        kicker: 'Q4 / 5 — RIVAL COUNTER-ATTACK',
        question: cfg.q4.question,
        choices: cfg.q4.choices.map(c => ({ ...c, next: 'q5' }))
      },
      q5: {
        kicker: 'Q5 / 5 — SEASON FINALE GAMBLE',
        question: cfg.q5.question,
        choices: cfg.q5.choices.map(c => ({ ...c, isFinal: true }))
      }
    };
  }

  // ------------------------------------------------------------------------
  // 8 Visual, High-Detail Football Scenarios
  // ------------------------------------------------------------------------
  const SCENARIOS = [
    {
      id: 'ronaldinho_2003',
      shortTitle: 'Ronaldinho Man Utd',
      year: 2003,
      prob: '88% NEAR MISS',
      player: 'Ronaldinho',
      fromClub: 'PSG',
      toClub: 'Man United',
      altClub: 'Barcelona / Arsenal',
      clubsMeta: 'PSG ➔ Man United (2003)',
      title: 'What if Ronaldinho signed for Man United in 2003?',
      setupHook: 'Beckham just left for Real Madrid. Ferguson has personal terms agreed with Ronaldinho—48 hours before Laporta arrives.',
      explorer: {
        metrics: { trophy: 84, fit: 72, harmony: 58, finance: 64 },
        roleIn: '#7 Free-Roam Playmaker',
        whoDrops: 'Teenage CR7 delayed / Verón sold',
        formation: '4-2-3-1 Diamond',
        good: [
          { tag: '⚡ Flair Boost', text: 'Turns Ruud van Nistelrooy into a 35-goal monster with no-look assists.' },
          { tag: '🏆 Title Surge', text: 'Challenges Wenger\'s Invincibles & Mourinho\'s Chelsea immediately.' },
          { tag: '🌍 Brand Power', text: 'Replaces Beckham\'s global shirt-sales magic overnight.' }
        ],
        bad: [
          { tag: '🚨 CR7 Cost', text: 'Spending £21M on #7 means United likely skips 18-yr-old Cristiano Ronaldo!' },
          { tag: '🌙 Nightlife Clash', text: 'Ronaldinho\'s party lifestyle collides with Ferguson\'s strict curfew.' },
          { tag: '📉 Barça Stalls', text: 'Rijkaard\'s Barcelona lacks its spark, delaying young Messi\'s rise.' }
        ],
        phases: [
          { phase: 'Year 1 (2003/04)', text: '24 G/A debut season; Old Trafford falls in love with Joga Bonito.' },
          { phase: 'Year 2–3 (Peak)', text: 'Wins PFA Player of the Year, while Arsenal/Chelsea chase Cristiano Ronaldo.' },
          { phase: 'Year 4–5 (Fallout)', text: 'Nightlife friction forces a 2007 sale to Milan just as CR7 enters his prime elsewhere.' }
        ],
        rivalRipple: 'Arsenal or Chelsea snaps up Cristiano Ronaldo from Sporting! Meanwhile Real Madrid rules Spain over a frustrated Barcelona.',
        altClubNote: 'Arsenal Alt: Pairing Ronaldinho with Henry & Bergkamp looks like pure football art, though Emirates debt squeezes their bench.',
        pollSplit: { right: 54, bad: 27, other: 19 },
        verdictTitle: 'ANALYST CALL: SHORT-TERM MAGIC, LONG-TERM GAMBLE',
        verdictText: 'Great for 2004–2006 trophies, risky if it costs Man United 6 peak years of Cristiano Ronaldo.'
      },
      tree: buildFiveStepTree({
        q1: {
          question: 'PSG asks for £21M right now before Barcelona hijacks. What\'s your call?',
          choices: [
            {
              badge: 'YES — SIGN FOR UNITED',
              title: 'Pay £21M & Hand Him #7',
              hint: 'Ronaldinho becomes United\'s new superstar.',
              delta: { trophy: +12, chem: +4, stab: -8 },
              pros: ['Instant superstar replacement for Beckham', 'Massive boost to Van Nistelrooy\'s service'],
              cons: ['Uses up most of the summer transfer budget', 'Tightens wage cap for other targets']
            },
            {
              badge: 'ALT — ARSENAL HIJACK',
              title: 'Let Arsenal Sign Him Instead',
              hint: 'Pair Ronaldinho with Henry & Bergkamp.',
              delta: { trophy: +14, chem: +8, stab: -12 },
              pros: ['Creates the most creative attack in PL history', 'Boosts Arsenal\'s 2006 UCL odds hugely'],
              cons: ['Puts massive pressure on Emirates Stadium loans', 'Squeezes Ljungberg & Pires out of minutes']
            },
            {
              badge: 'NO — WALK AWAY',
              title: 'Refuse PSG Price & Scout Lisbon',
              hint: 'Let Barça have him; eye 18-year-old CR7.',
              delta: { trophy: +4, chem: +10, stab: +12 },
              pros: ['Saves £9M to sign teenage Cristiano Ronaldo', 'Keeps dressing-room discipline intact'],
              cons: ['Two tough trophy-lean rebuilding years', 'Barcelona gets Ronaldinho to transform Europe']
            }
          ]
        },
        q2: {
          question: '2 weeks later in Lisbon, Sporting offers 18-year-old Cristiano Ronaldo. How do you handle the lineup?',
          choices: [
            {
              badge: 'SELL VETERAN & STACK',
              title: 'Sell Verón & Buy Teenage CR7 Too',
              hint: 'Keep both flair superstars on opposite wings.',
              delta: { trophy: +14, chem: -10, stab: -10 },
              pros: ['Insane wing firepower for 5 years', 'Prevents Arsenal from stealing CR7'],
              cons: ['Two ball-dominant wingers starve midfielders', 'Heavy defensive gap on counter-attacks']
            },
            {
              badge: 'BALANCED XI',
              title: 'Skip CR7 & Sign Rock-Solid Midfielder',
              hint: 'Build a balanced 4-2-3-1 behind Ronaldinho.',
              delta: { trophy: +6, chem: +10, stab: +8 },
              pros: ['Gives Ronaldinho full #10 freedom', 'Much tighter midfield defense vs Chelsea'],
              cons: ['Arsenal/Chelsea gets a free run at Ronaldo', 'Big regret once CR7 explodes at age 22']
            }
          ]
        },
        q3: {
          question: 'Season 2: Nightlife rumors surface after a defeat, and Roy Keane confronts Ronaldinho in training.',
          choices: [
            {
              badge: 'FERGIE DISCIPLINE',
              title: 'Fine Him & Enforce Strict Curfew',
              hint: 'Show nobody is bigger than the club.',
              delta: { trophy: +4, chem: -8, stab: +12 },
              pros: ['Keeps locker room respect & defensive work-rate', 'Teaches young players strict standards'],
              cons: ['Ronaldinho loses joy and looks toward Milan/Spain', 'Short-term media storm']
            },
            {
              badge: 'PROTECT HIS FREEDOM',
              title: 'Back Ronaldinho & Ease Training Rules',
              hint: 'Keep your magician smiling like Rijkaard did.',
              delta: { trophy: +10, chem: -6, stab: -8 },
              pros: ['Unlocks peak Ballon d\'Or magic on matchdays', 'Fans adore his electric flair'],
              cons: ['Senior captains resent special treatment', 'Fitness drops noticeably after age 27']
            }
          ]
        },
        q4: {
          question: '2006 Transfer Shock: Mourinho\'s Chelsea just stacked Ballack + Shevchenko. How do you counter?',
          choices: [
            {
              badge: 'BUY ROONEY / TEVEZ',
              title: 'Add Fierce Pressing Runner Up Top',
              hint: 'Cover Ronaldinho\'s low defensive work-rate.',
              delta: { trophy: +12, chem: +8, stab: -6 },
              pros: ['Perfect balance of work-rate + genius', 'Splits Chelsea\'s midfield press cleanly'],
              cons: ['Pushes Van Nistelrooy out early', 'Expensive wage bill']
            },
            {
              badge: 'TRUST EXISTING CORE',
              title: 'Save Cash & Promote Academy Depth',
              hint: 'Protect long-term club finances.',
              delta: { trophy: -4, chem: +8, stab: +12 },
              pros: ['Zero debt risk and high squad loyalty', 'Develops cheaper homegrown defenders'],
              cons: ['Lacks firepower to beat Chelsea in 38-game marathons', 'Risk losing momentum in UCL']
            }
          ]
        },
        q5: {
          question: '2008 UCL Final in Moscow: 1-1 at 75 mins, legs are heavy. Final tactical call?',
          choices: [
            {
              badge: 'ALL-OUT MAGIC',
              title: 'Push Ronaldinho Higher Behind Striker',
              hint: 'Go for the killer goal before penalties.',
              delta: { trophy: +10, chem: +4, stab: -4 },
              pros: ['Matches the club\'s attacking DNA', 'High chance of an iconic solo winner'],
              cons: ['Leaves space behind for lethal counter-attacks', 'Exhausted legs risk defensive errors']
            },
            {
              badge: 'LOCK MIDFIELD',
              title: 'Add Destroyer DM & Play For Counters',
              hint: 'Protect the box & wait for one set-piece.',
              delta: { trophy: +6, chem: +6, stab: +8 },
              pros: ['Prevents conceding late counters', 'Puts pressure on opponent\'s nerve'],
              cons: ['Gives up possession at crucial moment', 'Fans crave bolder attacking football']
            }
          ]
        }
      })
    },
    {
      id: 'cr7_arsenal_2003',
      shortTitle: 'CR7 Arsenal 2003',
      year: 2003,
      prob: '92% NEAR MISS',
      player: 'Cristiano Ronaldo',
      fromClub: 'Sporting CP',
      toClub: 'Arsenal',
      altClub: 'Man United',
      clubsMeta: 'Sporting CP ➔ Arsenal (2003)',
      title: 'What if Arsenal signed Cristiano Ronaldo in 2003?',
      setupHook: 'Wenger already printed an Arsenal #9 shirt for 17-year-old CR7—but stalled over £12M due to Emirates debt.',
      explorer: {
        metrics: { trophy: 92, fit: 88, harmony: 74, finance: 56 },
        roleIn: '#9 Inverted Striker / LW',
        whoDrops: 'Reyes skipped / Bergkamp rotated',
        formation: '4-4-2 ➔ 4-3-3 Hybrid',
        good: [
          { tag: '🔥 Henry + CR7', text: 'Forms the deadliest pace-and-finishing duo in Premier League history.' },
          { tag: '🏆 2006 UCL Won', text: 'Henry & CR7 swing the Paris Champions League Final Arsenal\'s way.' },
          { tag: '💰 £80M Asset', text: 'Even if sold in 2009, his sale pays off a huge slice of Emirates debt.' }
        ],
        bad: [
          { tag: '💸 Cash Crunch', text: '£12M in 2003 squeezes Emirates construction cash—zero bench backups.' },
          { tag: '⚡ Ego Friction', text: 'Early step-overs clash with veterans unless Vieira & Henry mentor him fast.' },
          { tag: '✈️ Madrid Pull', text: 'Real Madrid still relentlessly taps him up by 2008/09.' }
        ],
        phases: [
          { phase: 'Year 1 (Invincibles)', text: 'Electric super-sub behind Pires & Ljungberg during unbeaten 2003/04 run.' },
          { phase: 'Year 2–4 (2006 UCL)', text: 'Moves central beside Henry; scores in Paris to win Arsenal\'s first UCL.' },
          { phase: 'Year 5–6 (Crossroads)', text: 'Wins 2008 Ballon d\'Or at Emirates before Real Madrid knocks with £85M.' }
        ],
        rivalRipple: 'Man United scrambles for Arjen Robben or Joaquin in 2004 and misses out on the 2008 Ronaldo-Rooney peak.',
        altClubNote: 'Was waiting smart? NO—£12M was a bargain that would have solved, not caused, Arsenal\'s financial squeeze.',
        pollSplit: { right: 86, bad: 6, other: 8 },
        verdictTitle: 'ANALYST CALL: 100% RIGHT CHOICE — ARSENAL\'S BIGGEST MISSED DEAL',
        verdictText: 'Paying £12M for Ronaldo in 2003 fixes Arsenal\'s European drought and yields an £80M asset later.'
      },
      tree: buildFiveStepTree({
        q1: {
          question: 'Sporting demands £12M today; board warns Emirates Stadium cash is tight. Your call?',
          choices: [
            {
              badge: 'YES — SIGN CR7 NOW',
              title: 'Approve £12M & Hand Him #9',
              hint: 'Beat Man United to Lisbon immediately.',
              delta: { trophy: +16, chem: +4, stab: -10 },
              pros: ['Secures generational superstar for £12M', 'Denies Man United their future Ballon d\'Or'],
              cons: ['Zero money left for January Reyes signing', 'Board angry at breaking stadium budget']
            },
            {
              badge: 'ALT — DELAY 1 YEAR',
              title: 'Ask Sporting For Loan-Back Deal',
              hint: 'Pay next summer instead of 2003.',
              delta: { trophy: -6, chem: +4, stab: +8 },
              pros: ['Protects 2003 stadium cashflow', 'Keeps current Invincible starters happy'],
              cons: ['Man United plays Sporting in August and steals him!', 'High risk of losing him permanently']
            }
          ]
        },
        q2: {
          question: '2003/04 Invincibles Season: How should Wenger use 18-year-old Ronaldo?',
          choices: [
            {
              badge: 'PARTNER HENRY UP TOP',
              title: 'Play CR7 Directly Beside Thierry Henry',
              hint: 'Transition Bergkamp to super-sub earlier.',
              delta: { trophy: +10, chem: -8, stab: 0 },
              pros: ['Unmatched speed on the counter-attack', 'Fast-tracks Ronaldo\'s goal tally'],
              cons: ['Dennis Bergkamp unhappy with reduced role', 'Less link-up control in tight games']
            },
            {
              badge: 'PATIENT WING ROTATION',
              title: 'Rotate Behind Pires & Ljungberg First',
              hint: 'Keep Invincibles harmony 100% intact.',
              delta: { trophy: +8, chem: +12, stab: +6 },
              pros: ['Zero dressing-room disruption', 'Maintains unbeaten Premier League balance'],
              cons: ['Ronaldo impatient for starting minutes', 'Takes 1 year longer to reach 25+ goals']
            }
          ]
        },
        q3: {
          question: 'Teammates complain Ronaldo shoots too much & won\'t track back. How do you react?',
          choices: [
            {
              badge: 'VIEIRA MENTORSHIP',
              title: 'Assign Vieira & Henry to Drill Team Play',
              hint: 'Channel ego into ruthless end product.',
              delta: { trophy: +8, chem: +8, stab: +4 },
              pros: ['Turns flashy tricks into decisive assists', 'Builds mutual respect with club captains'],
              cons: ['Takes tough training-ground clashes early', 'Ronaldo still demands free-kicks']
            },
            {
              badge: 'TOTAL GREEN LIGHT',
              title: 'Let Him Play Hero-Ball Freely',
              hint: 'Build every transition around Ronaldo.',
              delta: { trophy: +6, chem: -12, stab: -4 },
              pros: ['Explosive solo goal output', 'Massive highlight reel weekly'],
              cons: ['Henry frustrated losing main spotlight', 'Left-back Ashley Cole exposed defensively']
            }
          ]
        },
        q4: {
          question: '2006 Transfer Window: Money is tight after Emirates opening. Sell an older star to fund midfield?',
          choices: [
            {
              badge: 'BACK FÀBREGAS + YOUTH',
              title: 'Promote Fàbregas & Sell Pires Early',
              hint: 'Create a terrifying CR7 + Henry + Fàbregas core.',
              delta: { trophy: +10, chem: +6, stab: +8 },
              pros: ['Fàbregas passing unlocks CR7 runs perfectly', 'Healthy wage structure'],
              cons: ['Loses veteran title-winning experience', 'Young squad vulnerable physically']
            },
            {
              badge: 'KEEP VETERANS ON HIGH WAGES',
              title: 'Hold Veterans & Stretch Wage Cap',
              hint: 'Keep experience around Ronaldo.',
              delta: { trophy: +6, chem: +4, stab: -14 },
              pros: ['Strong leadership in tough away ties', 'High dressing-room morale'],
              cons: ['Zero cash for goalkeeper/defender upgrades', 'Emirates debt becomes dangerous']
            }
          ]
        },
        q5: {
          question: 'Summer 2009: Real Madrid bids £85M world record for Ballon d\'Or winner Ronaldo. Keep or Cash In?',
          choices: [
            {
              badge: 'REJECT & BUILD EMPIRE',
              title: 'Keep Ronaldo & Make Him Arsenal Legend',
              hint: 'Aim for multiple 2010s Premier Leagues.',
              delta: { trophy: +12, chem: +4, stab: -10 },
              pros: ['Peak CR7 + Van Persie + Fàbregas wins everything', 'Arsenal stays Europe\'s #1 destination'],
              cons: ['Sky-high wage demands force squad compromises', 'Still risks him pushing out later']
            },
            {
              badge: 'SELL FOR £85M PROFIT',
              title: 'Sell to Madrid After Winning 2006 UCL',
              hint: 'Wipe out Emirates debt & reload with Benzema/Suárez.',
              delta: { trophy: +4, chem: +6, stab: +18 },
              pros: ['Clears Emirates Stadium debt instantly', 'Leaves as a heroic UCL champion'],
              cons: ['Fans heartbroken seeing CR7 in white', 'Must replace 40 goals/season immediately']
            }
          ]
        }
      })
    },
    {
      id: 'neymar_barca_2017',
      shortTitle: 'Neymar Stays Barça',
      year: 2017,
      prob: '95% ALTERNATE REALITY',
      player: 'Neymar Jr',
      fromClub: 'Barcelona',
      toClub: 'Stays w/ MSN',
      altClub: 'PSG €222M',
      clubsMeta: 'Barcelona (MSN) ➔ Stays (2017)',
      title: 'What if Neymar stayed at Barcelona in 2017?',
      setupHook: 'PSG puts €222M on the table. Messi offers to help Neymar win the Ballon d\'Or if MSN stays together.',
      explorer: {
        metrics: { trophy: 90, fit: 92, harmony: 82, finance: 88 },
        roleIn: 'MSN Left-Wing Maestro',
        whoDrops: 'No Coutinho / No Dembélé / No Griezmann!',
        formation: '4-3-3 MSN Engine',
        good: [
          { tag: '💰 Avoids Bankruptcy', text: 'Saves €400M+ panic flops (Coutinho, Dembélé, Griezmann) — zero 2020 debt crisis!' },
          { tag: '🏆 No Anfield Collapse', text: 'MSN stretches Liverpool & Roma easily — Barça wins 2019 UCL.' },
          { tag: '👑 Messi Never Leaves', text: 'Healthy finances mean Lionel Messi retires as a one-club Barça legend.' }
        ],
        bad: [
          { tag: '🥈 Messi\'s Shadow', text: 'Even when Neymar shines, headlines still crown Messi first.' },
          { tag: '👴 Aging Midfield', text: 'Iniesta & Busquets still age, so Barça must recruit smart #8 legs.' },
          { tag: '🌱 Delays Youth', text: 'MSN starting till 2021 slows down early Ansu Fati / Yamal minutes.' }
        ],
        phases: [
          { phase: 'Year 1 (2017/18)', text: 'MSN avoids the Roma comeback; wins La Liga & UCL double.' },
          { phase: 'Year 2–3 (2019–20)', text: 'Neymar stays fit on better pitches; lifts the 2019 Ballon d\'Or contender crown.' },
          { phase: 'Year 4–5 (2021+)', text: 'Smooth rebuild from Suárez ➔ young #9 without €1B debt crisis.' }
        ],
        rivalRipple: 'PSG never forms MNM and chases Mbappé + Alexis Sánchez. Liverpool misses Coutinho\'s £142M windfall, delaying Alisson by 1 year.',
        altClubNote: 'Was PSG right? No—leaving MSN hurt Barça\'s bank, PSG\'s harmony, AND Neymar\'s Ballon d\'Or odds.',
        pollSplit: { right: 89, bad: 5, other: 6 },
        verdictTitle: 'ANALYST CALL: STAYING AT BARÇA WAS 100% THE RIGHT CHOICE',
        verdictText: 'Staying prevents football\'s biggest financial collapse and extends Europe\'s deadliest front three.'
      },
      tree: buildFiveStepTree({
        q1: {
          question: 'August 2017: PSG activates €222M. Piqué posts "Se queda" and Messi begs you to stay. Choice?',
          choices: [
            {
              badge: 'YES — STAY WITH MSN',
              title: 'Reject €222M & Stay at Camp Nou',
              hint: 'Keep Messi, Suárez & Neymar intact.',
              delta: { trophy: +14, chem: +14, stab: +14 },
              pros: ['Saves Barça €380M in bad panic signings', 'Keeps deadliest front trio alive'],
              cons: ['Must share spotlight with Lionel Messi', 'Heavy salary structure for MSN']
            },
            {
              badge: 'NO — TAKE PSG €222M',
              title: 'Go Be #1 King in Paris (Real Pivot)',
              hint: 'Chase solo Ballon d\'Or glory.',
              delta: { trophy: -4, chem: -6, stab: -10 },
              pros: ['Undisputed marketing & creative #1', 'Massive pay raise in Paris'],
              cons: ['Brutal Ligue 1 tackles cause injuries', 'Triggers Barcelona\'s financial meltdown']
            }
          ]
        },
        q2: {
          question: '2018 Summer: Iniesta leaves for Japan. With saved budget, how do you upgrade behind MSN?',
          choices: [
            {
              badge: 'FIX DEFENSE FIRST',
              title: 'Buy Virgil van Dijk Before Liverpool',
              hint: 'End Camp Nou\'s away-leg defensive collapses.',
              delta: { trophy: +14, chem: +8, stab: +8 },
              pros: ['Zero chance of Roma/Anfield comebacks', 'Elite set-piece & high-line dominance'],
              cons: ['Expensive defender fee', 'Still need fresh box-to-box legs']
            },
            {
              badge: 'FIX MIDFIELD ENGINE',
              title: 'Sign Frenkie de Jong + Bernardo Silva',
              hint: 'Restore tiki-taka press resistance.',
              delta: { trophy: +12, chem: +12, stab: +6 },
              pros: ['Dominates 70% possession in every UCL tie', 'Feeds MSN cleanly from deep'],
              cons: ['Piqué & Alba still vulnerable on long balls', 'Requires intense counter-pressing from MSN']
            }
          ]
        },
        q3: {
          question: 'Suárez\'s knees start slowing down in big away games. How does the coach handle MSN rotation?',
          choices: [
            {
              badge: 'SMART ROTATION',
              title: 'Rotate Suárez 35% of League Matches',
              hint: 'Save him strictly for Champions League.',
              delta: { trophy: +8, chem: +4, stab: +8 },
              pros: ['Extends Suárez\'s peak by 2 full years', 'Prevents late-season burnout'],
              cons: ['Suárez upset being subbed off early', 'Need reliable backup striker']
            },
            {
              badge: 'NEVER BENCH LEGENDS',
              title: 'Start Full MSN Every Big & Small Game',
              hint: 'Keep dressing room hierarchy untouched.',
              delta: { trophy: +2, chem: +6, stab: -10 },
              pros: ['Zero ego complaints in dressing room', 'High weekly ticket hype'],
              cons: ['Fatigue spikes before April UCL quarters', 'Outrun by high-pressing teams like Bayern']
            }
          ]
        },
        q4: {
          question: '2020 Real Madrid rebuilds with Vinícius + Benzema. How do you keep Neymar motivated?',
          choices: [
            {
              badge: 'PASS THE PENALTIES',
              title: 'Messi Hands Penalties & Playmaking Crown to Neymar',
              hint: 'True mentorship handover.',
              delta: { trophy: +10, chem: +14, stab: +6 },
              pros: ['Unlocks Neymar\'s peak Ballon d\'Or campaign', 'Zero jealousy between stars'],
              cons: ['Messi\'s raw goal numbers dip slightly', 'Media debates who the real leader is']
            },
            {
              badge: 'EVERYTHING THROUGH MESSI',
              title: 'Keep Every Free-Kick & Penalty With Messi',
              hint: 'Stick to winning habits.',
              delta: { trophy: +4, chem: -10, stab: 0 },
              pros: ['Guaranteed 45+ Messi goals', 'Familiar winning formula'],
              cons: ['Neymar grows restless again by 2021', 'Risk losing Neymar later on worse terms']
            }
          ]
        },
        q5: {
          question: '2021 Crossroad: Economic squeeze hits post-pandemic. Because Neymar stayed, Messi\'s wage is manageable—final move?',
          choices: [
            {
              badge: 'RENEW BOTH & LAUNCH LA MASIA',
              title: 'Extend Messi + Neymar & Bring Pedri/Gavi/Yamal Through',
              hint: 'Bridge legends straight into golden academy.',
              delta: { trophy: +12, chem: +12, stab: +12 },
              pros: ['Messi retires cleanly at Camp Nou', 'La Masia teens learn from both legends'],
              cons: ['Must sell aging veterans politely', 'Takes patience during transition']
            },
            {
              badge: 'CASH IN AT AGE 29',
              title: 'Sell Peak Neymar For €150M to Fund Haaland',
              hint: 'Cash out near peak value.',
              delta: { trophy: +8, chem: -4, stab: +14 },
              pros: ['Secures Haaland + keeps Messi happy', 'Massive financial profit'],
              cons: ['Ends MSN era abruptly', 'Fans miss Neymar\'s flair immediately']
            }
          ]
        }
      })
    },
    {
      id: 'messi_mancity_2020',
      shortTitle: 'Messi Man City',
      year: 2020,
      prob: '80% NEAR MISS',
      player: 'Lionel Messi',
      fromClub: 'Barcelona',
      toClub: 'Man City',
      altClub: 'PSG',
      clubsMeta: 'Barcelona ➔ Man City (2020)',
      title: 'What if Lionel Messi joined Man City in 2020?',
      setupHook: 'After the 8-2 Bayern defeat, Messi sends his burofax. Pep holds personal calls—until €700M legal threats stop it.',
      explorer: {
        metrics: { trophy: 90, fit: 86, harmony: 84, finance: 68 },
        roleIn: 'False 9 / #10 Quarterback',
        whoDrops: 'Blocks 2022 Erling Haaland!',
        formation: '3-2-4-1 Pep Control',
        good: [
          { tag: '👑 Pep + Messi', text: 'Reunites tactical perfection with Kevin De Bruyne & Rodri feeding Messi.' },
          { tag: '🏆 2021 UCL Early', text: 'Solves City\'s Champions League hurdle two years ahead of schedule.' },
          { tag: '⚡ Silences Critics', text: 'Proves genius in the Premier League at age 33–36.' }
        ],
        bad: [
          { tag: '🚫 Costs Haaland', text: 'Messi\'s wage bill stops City from signing Erling Haaland in 2022!' },
          { tag: '🏃 Press Gap', text: 'De Bruyne & Bernardo must sprint 20% harder to cover Messi\'s walking.' },
          { tag: '💔 Foden Squeezed', text: 'Phil Foden waits longer for central #10 ownership.' }
        ],
        phases: [
          { phase: 'Year 1 (2020/21)', text: 'Wins Premier League + 2021 Champions League Final over Chelsea.' },
          { phase: 'Year 2 (2021/22)', text: 'Messi + KDB break PL chance records; sharp going into World Cup 2022.' },
          { phase: 'Year 3+ (2023+)', text: 'Real Madrid signs Haaland instead, turning England vs Spain into fireworks.' }
        ],
        rivalRipple: 'Real Madrid gets a free run at Erling Haaland in 2022! Meanwhile PSG chases Cristiano Ronaldo or builds strictly around Mbappé.',
        altClubNote: 'City vs PSG? Night-and-day YES for City—Pep\'s organized system suited 34-year-old Messi infinitely more than PSG.',
        pollSplit: { right: 78, bad: 12, other: 10 },
        verdictTitle: 'ANALYST CALL: RIGHT FOR MESSI & PEP (TRADES HAALAND AWAY)',
        verdictText: 'Far better football choice than PSG—though City likely trades 10 years of Haaland for 3 magical years of Messi.'
      },
      tree: buildFiveStepTree({
        q1: {
          question: 'August 2020 Burofax: Bartomeu demands €100M + Gabriel Jesus to drop the €700M clause. Pay it?',
          choices: [
            {
              badge: 'YES — REUNITE WITH PEP',
              title: 'Pay €100M + Jesus & Sign Messi Now',
              hint: 'Unveil Messi in sky blue immediately.',
              delta: { trophy: +14, chem: +12, stab: -8 },
              pros: ['Instant Pep + Messi reunion in 2020', 'KDB + Messi breaks low blocks instantly'],
              cons: ['Expensive package for a 33-year-old', 'Leaves City short of a true #9']
            },
            {
              badge: 'WAIT UNTIL 2021 FREE',
              title: 'Wait 1 Year & Sign Him Free Over PSG',
              hint: 'Save €100M fee; skip £100M Grealish instead.',
              delta: { trophy: +10, chem: +10, stab: +10 },
              pros: ['Zero transfer fee paid to Barcelona', 'Keeps City\'s budget super healthy'],
              cons: ['Wastes 2020/21 season apart', 'Emotional chaos in Barcelona']
            }
          ]
        },
        q2: {
          question: 'Tactical Test vs Klopp\'s Liverpool: Messi walks out of possession. How does Pep balance the XI?',
          choices: [
            {
              badge: '80% CONTROL SYSTEM',
              title: 'Start Bernardo + Foden + Rodri To Press For Him',
              hint: 'Surround Messi with endless runners.',
              delta: { trophy: +12, chem: +8, stab: +4 },
              pros: ['Dominates midfield control 90 minutes', 'Protects Rodri on transitions'],
              cons: ['Zero tall #9 target in the box', 'Demands brutal sprint load on Foden']
            },
            {
              badge: 'WIDE PACE RUNNERS',
              title: 'Play Sterling + Mahrez Stretching Outside',
              hint: 'Give Messi massive central pockets.',
              delta: { trophy: +8, chem: +2, stab: +2 },
              pros: ['Messi hits insane through-balls behind defenders', 'Deadly on counter-attacks'],
              cons: ['Softer central midfield control', 'More shots conceded to rivals']
            }
          ]
        },
        q3: {
          question: 'Free-Kicks, Penalties & Spotlight: Kevin De Bruyne has been City\'s main creator. Any ego clash?',
          choices: [
            {
              badge: 'DUAL PLAYMAKERS',
              title: 'Share Set-Pieces & Feed Channels Together',
              hint: 'Respect KDB\'s status as club captain.',
              delta: { trophy: +8, chem: +12, stab: +4 },
              pros: ['Zero locker-room jealousy', 'KDB & Messi hit 40+ combined assists'],
              cons: ['Slightly fewer solo Messi touches', 'Opposition double-marks central zone']
            },
            {
              badge: 'FULL MESSI SYSTEM',
              title: 'Make Everything Flow Strictly Through Messi',
              hint: 'Copy Barça\'s 2019 system.',
              delta: { trophy: +4, chem: -10, stab: -2 },
              pros: ['Peak individual Messi stat lines', 'Predictable clarity for teammates'],
              cons: ['De Bruyne & Foden become passive watchers', 'System breaks if Messi gets injured']
            }
          ]
        },
        q4: {
          question: 'Summer 2022 Dilemma: Erling Haaland\'s €60M Dortmund clause unlocks! Wage room is tight with Messi here.',
          choices: [
            {
              badge: 'SELL WINGS & SIGN HAALAND',
              title: 'Sell Sterling + Mahrez to Fund Haaland Too',
              hint: 'Build Messi + KDB feeding Erling Haaland!',
              delta: { trophy: +16, chem: +4, stab: -12 },
              pros: ['Haaland scores 50+ goals on Messi passes', 'Unstoppable Champions League ceiling'],
              cons: ['Very thin wing depth if injuries hit', 'Huge FFP / wage scrutiny']
            },
            {
              badge: 'SKIP HAALAND FOR MESSI',
              title: 'Pass on Haaland & Trust False-9 Messi',
              hint: 'Keep squad harmony; Madrid takes Haaland.',
              delta: { trophy: +4, chem: +10, stab: +10 },
              pros: ['Keeps Foden, Bernardo & Alvarez happy', 'Calm wage structure'],
              cons: ['Real Madrid signs Haaland instead!', 'Misses 10-year post-Messi striker']
            }
          ]
        },
        q5: {
          question: '2023 UCL Final vs Inter Milan: Final 20 minutes, Inter sits in a low 5-3-2 wall. Pep\'s final call?',
          choices: [
            {
              badge: 'TRUST MESSI POCKET',
              title: 'Switch to 3-2-4-1 & Let Messi Unlock Half-Space',
              hint: 'Patience until 1 magic pass breaks them.',
              delta: { trophy: +12, chem: +8, stab: +6 },
              pros: ['Tailor-made for Messi\'s brain in tight spaces', 'High composure under pressure'],
              cons: ['Inter\'s Lukaku/Lautaro counters stay dangerous', 'Slow tempo if legs tire']
            },
            {
              badge: 'CHAOTIC OVERLOAD',
              title: 'Throw On Attackers & Cross Early',
              hint: 'Break structure for chaos.',
              delta: { trophy: +6, chem: -4, stab: -6 },
              pros: ['Creates second-ball panic in box', 'Surprise factor'],
              cons: ['Plays right into Inter\'s center-backs', 'Messes up City\'s rest-defense']
            }
          ]
        }
      })
    },
    {
      id: 'haaland_manutd_2020',
      shortTitle: 'Haaland Man Utd',
      year: 2020,
      prob: '85% NEAR MISS',
      player: 'Erling Haaland',
      fromClub: 'Salzburg',
      toClub: 'Man United',
      altClub: 'Dortmund / Man City',
      clubsMeta: 'Salzburg ➔ Man United (2020)',
      title: 'What if Haaland joined Man United in Jan 2020?',
      setupHook: 'Solskjær coached Haaland at Molde and flew to close a €20M deal—until United refused Mino Raiola\'s €65M buyout clause.',
      explorer: {
        metrics: { trophy: 86, fit: 84, harmony: 70, finance: 72 },
        roleIn: '#9 Ruthless Spearhead',
        whoDrops: 'Skips 2021 Ronaldo Return',
        formation: '4-2-3-1 Counter Beast',
        good: [
          { tag: '🎯 Instant #9', text: 'Bruno Fernandes + Haaland clicks immediately from January 2020.' },
          { tag: '🛑 Stops City Treble', text: 'Takes Pep\'s future goal machine away before City can win 2023.' },
          { tag: '🏆 Saves Ole Era', text: 'Converts United\'s semifinal near-misses into trophies.' }
        ],
        bad: [
          { tag: '📄 Clause Trap', text: 'The €65M exit clause means Real Madrid/City can still poach him in 2022!' },
          { tag: '🤝 Agent Drama', text: 'Mino Raiola gains huge power inside Carrington next to Pogba.' },
          { tag: '🚫 No CR7 2021', text: 'United never brings Cristiano Ronaldo back in August 2021.' }
        ],
        phases: [
          { phase: 'Year 1 (2020)', text: 'Scores 18 goals in first half-season; fires United comfortably into top 4.' },
          { phase: 'Year 2 (2021)', text: 'Wins 2021 Europa League & breaks 30-goal mark under Solskjær.' },
          { phase: 'Year 3+ (Clause War)', text: 'United must convince him to remove the €65M clause—or cash a €45M profit.' }
        ],
        rivalRipple: 'Dortmund scrambles without Haaland. In 2022 Man City pushes hard for Harry Kane instead.',
        altClubNote: 'Was refusing the clause smart? NO—getting 2.5 elite years + trophy shots + £45M profit beats watching him win City\'s Treble.',
        pollSplit: { right: 84, bad: 9, other: 7 },
        verdictTitle: 'ANALYST CALL: 100% RIGHT CHOICE — PRIDE OVER CLAUSES COST UNITED DEARLY',
        verdictText: 'Even with a €65M clause, signing Haaland for €20M was an obvious steal with zero downside.'
      },
      tree: buildFiveStepTree({
        q1: {
          question: 'Dec 2019 in Salzburg: €20M fee agreed, but Raiola demands a €65M exit clause active in 2022. Sign?',
          choices: [
            {
              badge: 'YES — ACCEPT THE CLAUSE',
              title: 'Sign Haaland Now For €20M',
              hint: 'Unite Haaland & Bruno Fernandes in Jan 2020.',
              delta: { trophy: +14, chem: +8, stab: +4 },
              pros: ['Fixes #9 instantly for a tiny €20M fee', 'Stops rivals from getting him cheap'],
              cons: ['€65M exit clause creates 2022 tension', 'Gives agent Raiola extra leverage']
            },
            {
              badge: 'NO — REFUSE CLAUSE (REAL)',
              title: 'Walk Away Over Agent Pride',
              hint: 'Haaland picks Dortmund instead.',
              delta: { trophy: -10, chem: 0, stab: +4 },
              pros: ['Protects United\'s "no buyout clause" rule'],
              cons: ['Lose generational #9 over stubborn pride', 'Spend €85M+ later on worse strikers']
            }
          ]
        },
        q2: {
          question: 'Summer 2020: Bruno + Haaland are flying! How should United build around Haaland\'s sprints?',
          choices: [
            {
              badge: 'SIGN ELITE CDM',
              title: 'Buy Declan Rice / Holding Midfielder First',
              hint: 'Fix the defense behind Bruno & Haaland.',
              delta: { trophy: +12, chem: +10, stab: +8 },
              pros: ['Unlocks Pogba & Bruno creatively', 'Stops counter-attacks cleanly'],
              cons: ['Right wing still lacks pure depth', 'Expensive midfielder fee']
            },
            {
              badge: 'STACK WINGERS',
              title: 'Buy Jadon Sancho / Elite Playmaker Winger',
              hint: 'Copy Dortmund\'s cross-supply machine.',
              delta: { trophy: +10, chem: +4, stab: -4 },
              pros: ['Haaland gets 15+ tap-ins from right half-space', 'Explosive young attack'],
              cons: ['Midfield double-pivot (McFred) remains exposed', 'Concedes soft goals in big ties']
            }
          ]
        },
        q3: {
          question: 'August 2021 Shock: Juventus offers Cristiano Ronaldo back to United on deadline day! Haaland is already your #9.',
          choices: [
            {
              badge: 'PROTECT HAALAND AS #9',
              title: 'Say NO to Ronaldo Return & Back Haaland',
              hint: 'Keep dressing room clear around your 21-year-old star.',
              delta: { trophy: +10, chem: +12, stab: +10 },
              pros: ['Haaland feels 100% loved as main man', 'High pressing & transition speed intact'],
              cons: ['Risk watching Man City sign Ronaldo instead!', 'Nostalgic fans temporarily disappointed']
            },
            {
              badge: 'SIGN RONALDO ANYWAY',
              title: 'Stack Ronaldo + Haaland Together',
              hint: 'Two #9s fighting for box space.',
              delta: { trophy: -6, chem: -12, stab: -8 },
              pros: ['Huge shirt sales & nostalgic headlines', 'Two elite finishers'],
              cons: ['Haaland angry sharing minutes & penalties', 'Triggers his 2022 exit clause instantly!']
            }
          ]
        },
        q4: {
          question: 'June 2022: Real Madrid & City eye Haaland\'s €65M clause! How do you try keeping him?',
          choices: [
            {
              badge: 'NEW RECORD DEAL',
              title: 'Make Him #1 Earner & Show Real Title Squad',
              hint: 'Remove the clause with a fresh 5-year contract.',
              delta: { trophy: +12, chem: +6, stab: -8 },
              pros: ['Keeps Haaland for peak years 2022–2026', 'Stops Man City\'s 2023 Treble'],
              cons: ['Shatters United\'s wage structure', 'Other stars demand raises']
            },
            {
              badge: 'CASH OUT & REINVEST',
              title: 'Let Real Madrid Trigger €65M & Buy Julian Alvarez',
              hint: 'Respect the deal & stay smart.',
              delta: { trophy: +2, chem: +6, stab: +14 },
              pros: ['€45M profit + 90 goals of service', 'Smooth squad transition'],
              cons: ['Loses football\'s deadliest finisher', 'Hard to replace 40 goals/season']
            }
          ]
        },
        q5: {
          question: 'Title Decider vs Pep\'s Man City (Harry Kane leads their line): Final tactical plan?',
          choices: [
            {
              badge: 'DIRECT CHANNEL BALLS',
              title: 'Sit Mid-Block & Launch Bruno Over-Top to Haaland',
              hint: 'Attack space behind City\'s high line.',
              delta: { trophy: +12, chem: +8, stab: +4 },
              pros: ['Haaland destroys high lines 1v1', 'Perfect match for United\'s DNA'],
              cons: ['Requires 90 mins defensive concentration', 'Low possession stats']
            },
            {
              badge: 'HIGH PRESSING WAR',
              title: 'Go Toe-to-Toe Pressing City High',
              hint: 'Brave front-foot gamble.',
              delta: { trophy: +6, chem: +4, stab: -6 },
              pros: ['Forces mistakes near City\'s box', 'Electrifies Old Trafford'],
              cons: ['Harry Kane drops deep to slice open space', 'Huge fatigue by 70th minute']
            }
          ]
        }
      })
    },
    {
      id: 'gerrard_chelsea_2005',
      shortTitle: 'Gerrard Chelsea',
      year: 2005,
      prob: '95% NEAR MISS',
      player: 'Steven Gerrard',
      fromClub: 'Liverpool',
      toClub: 'Chelsea',
      altClub: 'Stays Liverpool',
      clubsMeta: 'Liverpool ➔ Chelsea (2005)',
      title: 'What if Steven Gerrard joined Chelsea in 2005?',
      setupHook: '6 weeks after Istanbul, Gerrard hands in a transfer request for Mourinho\'s £32M Chelsea bid—before U-turning 24 hours later.',
      explorer: {
        metrics: { trophy: 92, fit: 76, harmony: 62, finance: 74 },
        roleIn: 'Box-to-Box Engine in 4-3-3',
        whoDrops: 'Squeezes Ballack / Essien roles',
        formation: '4-1-2-1-2 Diamond',
        good: [
          { tag: '🥇 PL Medals', text: 'Gerrard easily wins 2–3 Premier League trophies alongside Lampard & Drogba.' },
          { tag: '🏆 2008 UCL Edge', text: 'Extra big-game leadership helps Chelsea seal the 2008 Moscow Final.' },
          { tag: '🧱 Midfield Steel', text: 'Makélélé + Gerrard + Lampard bullies every midfield in Europe.' }
        ],
        bad: [
          { tag: '💔 Legacy Shattered', text: 'Destroys his immortal Anfield one-club status right after Istanbul.' },
          { tag: '⚠️ Lampard Overlap', text: 'Just like England, both surge forward leaving gaps behind unless Mourinho cages one.' },
          { tag: '📉 Liverpool Slumps', text: 'Without Gerrard\'s rescues, Benítez\'s Liverpool drops out of title races.' }
        ],
        phases: [
          { phase: 'Year 1 (2005/06)', text: 'Instant Premier League champion; furious whistles every return to Anfield.' },
          { phase: 'Year 2–4 (2007–09)', text: 'Wins domestic titles + 2008 Champions League in Chelsea blue.' },
          { phase: 'Year 5+ (Aftermath)', text: 'Retires with full medals, yet fans still view Lampard & Terry as Chelsea\'s bigger icons.' }
        ],
        rivalRipple: 'Man United\'s 2007–2009 three-peat faces a terrifying obstacle. Liverpool takes £32M and tries replacing him with Simão/Alves.',
        altClubNote: 'Medals vs Soul: Staying at Anfield meant zero PL titles, but made him Liverpool\'s eternal folk hero.',
        pollSplit: { right: 34, bad: 46, other: 20 },
        verdictTitle: 'ANALYST CALL: RIGHT FOR MEDALS, BAD CHOICE FOR IMMORTAL LEGACY',
        verdictText: 'Chelsea adds 3 Premier Leagues to his cabinet—but staying made him a priceless Anfield legend forever.'
      },
      tree: buildFiveStepTree({
        q1: {
          question: 'July 2005: Mourinho calls daily with a £32M Chelsea offer. Anfield burns shirts outside. Your call?',
          choices: [
            {
              badge: 'YES — SIGN FOR CHELSEA',
              title: 'Leave Anfield & Chase Premier League Titles',
              hint: 'Partner Frank Lampard under José Mourinho.',
              delta: { trophy: +16, chem: -6, stab: +4 },
              pros: ['Nearly guarantees Premier League winner\'s medals', 'Joins England\'s richest title project'],
              cons: ['Burns bridges with hometown Liverpool fans', 'Creates Lampard tactical overlap']
            },
            {
              badge: 'NO — TEAR UP REQUEST',
              title: 'Stay Loyal as Liverpool Captain',
              hint: 'Keep one-club soul over easy medals.',
              delta: { trophy: -4, chem: +14, stab: +6 },
              pros: ['Becomes an immortal Anfield icon forever', 'Lifts 2006 FA Cup heroically'],
              cons: ['Faces years fighting richer rivals', 'High risk of retiring with 0 PL titles']
            }
          ]
        },
        q2: {
          question: 'Tactical Dilemma: Both Gerrard and Lampard sprint into the box! Opponents counter behind them.',
          choices: [
            {
              badge: 'TACTICAL DIAMOND',
              title: 'Play Gerrard Right-Diamond & Cage Runs Carefully',
              hint: 'Let Makélélé + Essien guard behind.',
              delta: { trophy: +10, chem: +8, stab: +8 },
              pros: ['Solves the England clash cleanly', 'Crushes midfield battles physically'],
              cons: ['Reduces Gerrard\'s pure #10 freedom', 'Needs tireless wingbacks']
            },
            {
              badge: 'ROTATE STARTERS',
              title: 'Alternate Who Attacks Box Each Half',
              hint: 'Keep attacking chaos fresh.',
              delta: { trophy: +6, chem: -4, stab: +2 },
              pros: ['Maintains explosive shooting from distance', 'Unpredictable late runs'],
              cons: ['One star always feels slightly held back', 'Tricky vs Barcelona\'s passing carousel']
            }
          ]
        },
        q3: {
          question: 'September 2007: Roman Abramovich sacks José Mourinho abruptly! New managers arrive yearly. How do you respond?',
          choices: [
            {
              badge: 'LOCKER-ROOM ANCHOR',
              title: 'Lead Alongside Terry & Drogba Through Chaos',
              hint: 'Keep standards sky-high despite manager churn.',
              delta: { trophy: +10, chem: +10, stab: +4 },
              pros: ['Drives Chelsea straight to 2008 UCL Final', 'Unbreakable veteran mentality'],
              cons: ['Exhausting political battles inside club', 'Misses Mourinho\'s structure']
            },
            {
              badge: 'FORCE EXIT BACK',
              title: 'Ask For Move Back / Real Madrid',
              hint: 'Look for stable tactical home.',
              delta: { trophy: -4, chem: -10, stab: -4 },
              pros: ['Fresh challenge under stable coach', 'Avoids Chelsea dressing-room politics'],
              cons: ['Leaves Chelsea fans lukewarm on legacy', 'Anfield return still awkward']
            }
          ]
        },
        q4: {
          question: '2009 Summer: Carlo Ancelotti arrives! Do you stay focused on box-to-box grit or drop into deep Pirlo role early?',
          choices: [
            {
              badge: 'HYBRID #8 ENGINE',
              title: 'Feed Drogba & Anelka With Long Diagonals',
              hint: 'Maximize physical peak at age 29.',
              delta: { trophy: +12, chem: +10, stab: +4 },
              pros: ['Wins Double in 2009/10 effortlessly', 'Peak assists & goal output'],
              cons: ['Hamstring wear-and-tear accelerates', 'Fewer tackles covered']
            },
            {
              badge: 'DEEP PLAYMAKER SHIFT',
              title: 'Move Deep Behind Lampard Immediately',
              hint: 'Preserve legs for age 33+.',
              delta: { trophy: +6, chem: +6, stab: +10 },
              pros: ['Extends top-flight longevity by 3 years', 'Elite long-range passing control'],
              cons: ['Loses explosive trademark runs', 'Takes adjustment defensively']
            }
          ]
        },
        q5: {
          question: 'Final Reflection (2015 Retirement): You have 3 Premier League medals OR eternal Anfield immortality. Final call?',
          choices: [
            {
              badge: 'CHOOSE TROPHY CABINET',
              title: 'Stand By Moving & Celebrate Every Medal',
              hint: 'Athletes play to win league titles.',
              delta: { trophy: +10, chem: 0, stab: +4 },
              pros: ['Zero regret over missing league title', 'Proven winner across every English trophy'],
              cons: ['Never truly belongs to one single city\'s heart']
            },
            {
              badge: 'WISH FOR LOYALTY',
              title: 'Admit One-Club Soul Beats Extra Medals',
              hint: 'Respect what makes football emotional.',
              delta: { trophy: 0, chem: +10, stab: +4 },
              pros: ['Appreciates why fans love loyalty', 'Honest legacy perspective'],
              cons: ['Can\'t undo leaving right after Istanbul']
            }
          ]
        }
      })
    },
    {
      id: 'mbappe_madrid_2017',
      shortTitle: 'Mbappé Madrid 2017',
      year: 2017,
      prob: '82% NEAR MISS',
      player: 'Kylian Mbappé',
      fromClub: 'AS Monaco',
      toClub: 'Real Madrid',
      altClub: 'PSG',
      clubsMeta: 'Monaco ➔ Real Madrid (2017)',
      title: 'What if Mbappé joined Real Madrid in 2017?',
      setupHook: 'Real Madrid agrees a €180M deal with Monaco. Zidane wants him—but BBC still starts, so Mbappé picks PSG.',
      explorer: {
        metrics: { trophy: 93, fit: 84, harmony: 75, finance: 82 },
        roleIn: 'RW ➔ LW Heir to CR7',
        whoDrops: 'Skips €115M Hazard; Blocks Vinícius!',
        formation: '4-3-3 Fast Transition',
        good: [
          { tag: '🚫 No Hazard Flop', text: 'Saves Madrid €115M on Eden Hazard when CR7 leaves in 2018.' },
          { tag: '👑 Mentored by CR7', text: 'Spending 2017/18 learning next to his idol Cristiano elevates finishing early.' },
          { tag: '🏆 Early Ballon d\'Or', text: 'Replaces Ronaldo seamlessly beside Benzema, winning Europe by age 23.' }
        ],
        bad: [
          { tag: '⚡ Blocks Vinícius', text: 'With Mbappé locking LW in 2018, teenage Vinícius Júnior probably gets loaned/sold!' },
          { tag: '🪑 Year-1 Bench', text: 'Playing behind Bale/Benzema/CR7 in 2017/18 cuts minutes before the 2018 World Cup.' },
          { tag: '🔥 Early Pressure', text: 'Bernabéu patience for an 18-year-old €180M signing is razor thin.' }
        ],
        phases: [
          { phase: 'Year 1 (2017/18)', text: 'Rotates off bench beside Bale & CR7; lifts 2018 UCL in Kyiv.' },
          { phase: 'Year 2–4 (Heir)', text: 'Ronaldo leaves ➔ Mbappé explodes into 35+ goals/yr beside Benzema.' },
          { phase: 'Year 5+ (Rivals)', text: 'Vinícius blossoms at Arsenal or PSG instead, creating a massive UCL rival.' }
        ],
        rivalRipple: 'PSG misses its French superstar and chases Griezmann. Meanwhile Vinícius Júnior becomes a nightmare star at a rival club.',
        altClubNote: 'Was 2 years at PSG smart? Yes—playing 90 mins weekly before leaving in 2021 was ideal; staying 7 years was the trap.',
        pollSplit: { right: 74, bad: 11, other: 15 },
        verdictTitle: 'ANALYST CALL: RIGHT CHOICE FOR MADRID — TOUGH ON VINÍCIUS',
        verdictText: 'Joining in 2017 avoids the Hazard disaster completely, though Vinícius likely blooms elsewhere.'
      },
      tree: buildFiveStepTree({
        q1: {
          question: 'August 2017: €180M agreed with Madrid, but BBC starts. PSG offers #1 minutes immediately. Decision?',
          choices: [
            {
              badge: 'YES — JOIN ZIDANE NOW',
              title: 'Sign For Real Madrid at Age 18',
              hint: 'Learn beside CR7 & skip future PSG drama.',
              delta: { trophy: +14, chem: +4, stab: +8 },
              pros: ['Learns directly from Zidane & Ronaldo', 'Zero €115M Eden Hazard mistake later'],
              cons: ['Fewer starting minutes behind BBC in 2017/18', 'Intense Bernabéu pressure at 18']
            },
            {
              badge: 'ALT — PSG 2 YRS THEN MADRID',
              title: 'Play PSG For 2018 World Cup, Move in 2021',
              hint: 'Get guaranteed minutes first, leave before 7-yr saga.',
              delta: { trophy: +8, chem: +8, stab: +6 },
              pros: ['Arrives in 2021 as polished World Champion', 'Lets Vinícius grow first'],
              cons: ['Still suffers PSG\'s weak midfield years early', '€200M exit fight with PSG in 2021']
            }
          ]
        },
        q2: {
          question: 'Summer 2018: Cristiano leaves for Juventus! Teenager Vinícius also arrives. Both want Left Wing!',
          choices: [
            {
              badge: 'CROWN MBAPPÉ LW',
              title: 'Give Mbappé LW & Loan/Sell Vinícius',
              hint: 'Clear hierarchy beside Karim Benzema.',
              delta: { trophy: +12, chem: +10, stab: +6 },
              pros: ['Zero positional clash; Mbappé explodes immediately', 'Clean funding for Camavinga/Valverde'],
              cons: ['Vinícius becomes an enemy superstar at PSG/Arsenal!', 'Misses Vini\'s work-rate']
            },
            {
              badge: 'KEEP BOTH IN XI',
              title: 'Move Mbappé to #9/RW & Develop Vinícius LW',
              hint: 'Force football\'s fastest pair together.',
              delta: { trophy: +10, chem: -4, stab: +2 },
              pros: ['Unbelievable long-term double flank threat', 'Never helps rivals'],
              cons: ['Mbappé dislikes playing back-to-goal #9 early', 'Rodrygo squeezed out entirely']
            }
          ]
        },
        q3: {
          question: '2019/20: Zidane demands pressing support from attackers in big Champions League legs. Mbappé\'s response?',
          choices: [
            {
              badge: 'TRACK BACK HARD',
              title: 'Commit to Tactical Pressing Under Zidane',
              hint: 'Follow Benzema & Valverde\'s pressing triggers.',
              delta: { trophy: +10, chem: +12, stab: +4 },
              pros: ['Earns total dressing-room trust', 'Makes Madrid solid defensively'],
              cons: ['Slightly less energy for 90th-min sprints', 'Takes mental discipline']
            },
            {
              badge: 'CONSERVE FOR COUNTERS',
              title: 'Stay High & Save Sprints For Transitions',
              hint: 'Trust Modrić, Kroos & Casemiro behind.',
              delta: { trophy: +6, chem: -6, stab: 0 },
              pros: ['Terrifying counter-attack speed all 90 mins', 'Higher goal tally'],
              cons: ['Left-back Mendy/Marcelo exposed 2v1', 'Puts extra strain on aging midfielders']
            }
          ]
        },
        q4: {
          question: '2022 Transfer Window: Because you skipped €115M Hazard, Madrid has surplus cash! Who completes the squad?',
          choices: [
            {
              badge: 'SIGN BELLINGHAM EARLY',
              title: 'Invest Saved Hazard Cash in Jude Bellingham + Midfield',
              hint: 'Build a decade-long powerhouse.',
              delta: { trophy: +14, chem: +10, stab: +10 },
              pros: ['Total midfield + attack domination for 8+ years', 'Balanced age profile'],
              cons: ['High expectation to win UCL every single year', 'Zero excuses']
            },
            {
              badge: 'STACK GALÁCTICO #9',
              title: 'Bid For Haaland Alongside Mbappé',
              hint: 'Create the 2020s Ronaldo/Messi-level superclub.',
              delta: { trophy: +12, chem: -8, stab: -8 },
              pros: ['80 goals between two freaks', 'Terrifies Europe'],
              cons: ['Massive ego fight over penalties & Ballon d\'Or', 'Leaves defense thin']
            }
          ]
        },
        q5: {
          question: 'Champions League Semi-Final vs Pep\'s Man City: Trail 1-0 in 80th minute at Bernabéu. Final call?',
          choices: [
            {
              badge: 'SWITCH TO CHAOS',
              title: 'Invert Fullbacks & Flood Runs Behind Stones/Dias',
              hint: 'Pure Bernabéu belief.',
              delta: { trophy: +12, chem: +6, stab: +4 },
              pros: ['Built for Mbappé\'s explosive bursts', 'Rattles organized defenses late'],
              cons: ['Leaves space for City\'s counters', 'High risk if cross doesn\'t land']
            },
            {
              badge: 'CONTROLLED TEMPO',
              title: 'Let Kroos/Bellingham Thread Patient Pockets',
              hint: 'Trust technical class.',
              delta: { trophy: +8, chem: +8, stab: +6 },
              pros: ['High-percentage chance creation', 'Never gets caught wide open'],
              cons: ['City comfortable defending slow tempo', 'Clock ticks down fast']
            }
          ]
        }
      })
    },
    {
      id: 'zlatan_arsenal_2000',
      shortTitle: 'Zlatan Arsenal 2000',
      year: 2000,
      prob: '75% NEAR MISS',
      player: 'Zlatan Ibrahimović',
      fromClub: 'Malmö FF',
      toClub: 'Arsenal',
      altClub: 'Ajax (2001)',
      clubsMeta: 'Malmö ➔ Arsenal (2000)',
      title: 'What if Zlatan skipped the trial and joined Arsenal?',
      setupHook: 'Wenger hands 19-year-old Zlatan a printed #9 shirt, then asks for a trial match. "Zlatan doesn\'t do auditions."',
      explorer: {
        metrics: { trophy: 79, fit: 68, harmony: 54, finance: 82 },
        roleIn: '#9 Target Man / Acrobat',
        whoDrops: 'Squeezes Bergkamp / Wiltord',
        formation: '4-4-2 Twin Towers + Pace',
        good: [
          { tag: '💪 Physical Beast', text: 'Gives Arsenal aerial & hold-up dominance away at physical PL grounds.' },
          { tag: '⚡ Henry + Zlatan', text: 'Combines Henry\'s grace with Zlatan\'s sheer audacity and scissor kicks.' },
          { tag: '💰 Cheap Fee', text: 'Teenage Malmö price costs under £4M — massive bargain upside.' }
        ],
        bad: [
          { tag: '🌋 Ego Clash', text: '19-year-old Zlatan vs Henry\'s king status sparks daily sparks in training.' },
          { tag: '🎓 Raw Finishing', text: 'Without Capello at Juventus drilling him, raw Zlatan misses easy chances early.' },
          { tag: '🐢 Slows Tempo', text: 'Prefers ball to feet rather than Arsenal\'s rapid one-touch Bergkamp flicks.' }
        ],
        phases: [
          { phase: 'Year 1 (2000/01)', text: 'Scores outrageous goal on debut, then gets benched after fiery argument with coaches.' },
          { phase: 'Year 2–4 (Prime)', text: 'Vieira humbles him; Zlatan + Henry bully defenses through Invincibles era.' },
          { phase: 'Year 5+ (Exit)', text: 'Eventually pushes for Italy/Spain move once Serie A comes calling.' }
        ],
        rivalRipple: 'Ajax misses its famous Zlatan breakthrough; Juventus & Inter Milan look elsewhere for their physical #9.',
        altClubNote: 'Ajax first was smarter—raw teenage Zlatan needed Dutch coaching & Capello\'s tough love before conquering top clubs.',
        pollSplit: { right: 42, bad: 24, other: 34 },
        verdictTitle: 'ANALYST CALL: AJAX FIRST WAS SMARTER (HIGH DRAMA IN 2000)',
        verdictText: 'Iconic dream duo on paper, yet 19-year-old Zlatan wasn\'t ready for Highbury\'s strict hierarchy.'
      },
      tree: buildFiveStepTree({
        q1: {
          question: 'Highbury 2000: Zlatan refuses the trial match. Does Wenger tear up the rule and sign him anyway?',
          choices: [
            {
              badge: 'YES — SIGN WITHOUT TRIAL',
              title: 'Sign 19-Yr-Old Zlatan Immediately',
              hint: 'Bring raw ego straight into Highbury.',
              delta: { trophy: +10, chem: -10, stab: +6 },
              pros: ['Unbelievable talent for tiny Malmö fee', 'Henry + Zlatan swagger'],
              cons: ['19-yr-old raw ego clashes with senior leaders', 'Sets dangerous precedent breaking trial rules']
            },
            {
              badge: 'NO — KEEP TRIAL RULE (AJAX)',
              title: 'Insist on Trial, Then Re-Buy in 2004',
              hint: 'Let Ajax sharpen him first.',
              delta: { trophy: +6, chem: +8, stab: +4 },
              pros: ['Protects dressing-room hierarchy', 'Ajax develops his tactical discipline'],
              cons: ['Price jumps from £4M to £16M later', 'Juventus fights you hard in 2004']
            }
          ]
        },
        q2: {
          question: 'Week 2 Training: Zlatan kicks a defender & argues with Dennis Bergkamp over touches. How does Wenger react?',
          choices: [
            {
              badge: 'VIEIRA INTERVENTION',
              title: 'Let Patrick Vieira Humble Him & Focus On Finishing',
              hint: 'Tough mentorship channels swagger.',
              delta: { trophy: +8, chem: +8, stab: +4 },
              pros: ['Turns raw attitude into competitive edge', 'Earns veterans\' respect quickly'],
              cons: ['Explosive short-term training tension', 'Takes months to cool down']
            },
            {
              badge: 'BENCH & PUNISH',
              title: 'Drop Him to Reserves Until He Apologizes',
              hint: 'Strict discipline approach.',
              delta: { trophy: -4, chem: -12, stab: 0 },
              pros: ['Maintains clear authority'],
              cons: ['Zlatan gets stubborn and demands immediate loan out', 'Wastes his talent']
            }
          ]
        },
        q3: {
          question: 'Tactical System: Bergkamp slows play intelligently, Henry sprints behind. Where does Zlatan fit?',
          choices: [
            {
              badge: 'TARGET-MAN PIVOT',
              title: 'Use Zlatan Holding Up Long Balls to Release Henry',
              hint: 'Add physical Plan B vs Bolton/Chelsea.',
              delta: { trophy: +10, chem: +8, stab: +4 },
              pros: ['Unbeatable mix of beauty and brute strength', 'Crushes physical English away tests'],
              cons: ['Squeezes Bergkamp into deeper bench role', 'Requires direct balls occasionally']
            },
            {
              badge: 'THREE FLUID ATTACKERS',
              title: 'Rotate Henry, Bergkamp & Zlatan Constantly',
              hint: 'Pure Wengerball mobility.',
              delta: { trophy: +6, chem: +2, stab: +4 },
              pros: ['Keeps all three legends fresh', 'Confuses man-markers'],
              cons: ['Zlatan dislikes sitting on bench in big ties', 'Less routine rhythm']
            }
          ]
        },
        q4: {
          question: '2004/05: Mourinho\'s Chelsea & Man United play brutal mind games. How do you weaponize Zlatan?',
          choices: [
            {
              badge: 'BIG-GAME ENFORCER',
              title: 'Make Zlatan Physical Leader vs Terry & Ferdinand',
              hint: 'Bully back instead of getting bullied.',
              delta: { trophy: +12, chem: +6, stab: 0 },
              pros: ['Wins the physical battle Arsenal often lost', 'Boosts squad confidence hugely'],
              cons: ['Risk of red cards in heated derbies', 'Extra pressure from referees']
            },
            {
              badge: 'TECHNICAL COUNTER',
              title: 'Ignore Physicality & Out-Pass Them Wide',
              hint: 'Focus strictly on pace.',
              delta: { trophy: +6, chem: +6, stab: +4 },
              pros: ['Fewer fouls & suspensions', 'Classic Arsenal style'],
              cons: ['Doesn\'t maximize Zlatan\'s 6ft5 power', 'Chelsea still wins physical duels']
            }
          ]
        },
        q5: {
          question: '2006 Summer: Inter & Barcelona offer huge fees after 5 wild years. Keep Zlatan or Cash In for Emirates Era?',
          choices: [
            {
              badge: 'KEEP AS CAPTAIN',
              title: 'Make Zlatan + Henry Leaders of New Stadium',
              hint: 'Protect superstar aura.',
              delta: { trophy: +10, chem: -4, stab: -8 },
              pros: ['Terrifying goal power at new stadium', 'Inspires young Fàbregas & Van Persie'],
              cons: ['Heavy wage bill strains Emirates era', 'Two massive egos competing daily']
            },
            {
              badge: 'SELL FOR £35M PROFIT',
              title: 'Cash In Near Peak & Fund Midfield Depth',
              hint: 'Smart business cycle.',
              delta: { trophy: +4, chem: +8, stab: +14 },
              pros: ['Massive profit on £4M buy', 'Unlocks Van Persie\'s path cleanly'],
              cons: ['Fans miss Zlatan\'s unbelievable bicycle kicks', 'Loses physical edge immediately']
            }
          ]
        }
      })
    },
    {
      id: 'lewandowski_blackburn_2010',
      shortTitle: 'Lewandowski Blackburn',
      year: 2010,
      prob: '90% NEAR MISS',
      player: 'Robert Lewandowski',
      fromClub: 'Lech Poznań',
      toClub: 'Blackburn',
      altClub: 'Dortmund',
      clubsMeta: 'Lech Poznań ➔ Blackburn (2010)',
      title: 'What if the volcano didn\'t cancel Lewandowski to Blackburn?',
      setupHook: 'April 2010: Sam Allardyce agrees a £4M deal for 21-year-old Lewandowski—then Iceland\'s volcano grounds his flight, and Dortmund swoops in.',
      explorer: {
        metrics: { trophy: 62, fit: 66, harmony: 80, finance: 85 },
        roleIn: '#9 Target / Complete Forward',
        whoDrops: 'Becomes £4M superstar steal',
        formation: '4-4-2 Direct Counter',
        good: [
          { tag: '💎 £4M Bargain', text: 'Blackburn owns a future Ballon d\'Or level striker for peanuts.' },
          { tag: '🚀 Instant PL Goals', text: 'Thrives physically in the Premier League, netting 20+ by season 2.' },
          { tag: '💰 £50M Windfall', text: 'Selling him to Arsenal/Man Utd/Chelsea in 2013 saves Blackburn from relegation ruin.' }
        ],
        bad: [
          { tag: '📉 Slower Growth', text: 'Long-ball tactics under Allardyce delay Klopp-style counter-pressing polish.' },
          { tag: '😢 Dortmund Misses Out', text: 'Klopp\'s Dortmund never wins the 2011 & 2012 Bundesliga titles!' },
          { tag: '🏟️ Relegation Cap', text: 'Venky\'s ownership turmoil still caps Blackburn\'s ceiling by 2012.' }
        ],
        phases: [
          { phase: 'Year 1 (2010/11)', text: 'Scores 14 PL goals adapting to physical tackling at Ewood Park.' },
          { phase: 'Year 2 (Breakout)', text: 'Nets 23 goals; keeps Blackburn mid-table despite chaotic owners.' },
          { phase: 'Year 3 (Big Move)', text: 'Top-4 English giant (Chelsea/Man United/Arsenal) buys him for £45M.' }
        ],
        rivalRipple: 'Bayern Munich wins Bundesliga unchallenged without Klopp\'s Dortmund surge. England gets peak Lewandowski a decade earlier!',
        altClubNote: 'Klopp\'s Dortmund turned him world-class faster—Blackburn was mainly a launchpad to a Top-4 English giant.',
        pollSplit: { right: 58, bad: 18, other: 24 },
        verdictTitle: 'ANALYST CALL: MASSIVE STEAL FOR BLACKBURN — SLOWER PATH FOR LEWY',
        verdictText: 'Brilliant £4M business for Blackburn, though Klopp\'s tactical genius at Dortmund unlocked Lewandowski\'s elite brain.'
      },
      tree: buildFiveStepTree({
        q1: {
          question: 'April 2010: Ash grounds European flights! Should Lewandowski take a train/ferry to Blackburn instead?',
          choices: [
            {
              badge: 'YES — TAKE TRAIN TO BLACKBURN',
              title: 'Cross Europe & Sign £4M Blackburn Deal',
              hint: 'Join Sam Allardyce\'s Premier League battle.',
              delta: { trophy: +6, chem: +8, stab: +12 },
              pros: ['Unbelievable £4M Premier League bargain', 'Immediate physical English adaptation'],
              cons: ['No Champions League football', 'Chaotic Venky\'s ownership arrives months later']
            },
            {
              badge: 'WAIT — REJECT FERRY',
              title: 'Stay Home & Wait For Dortmund (Real History)',
              hint: 'Trust Jürgen Klopp\'s Bundesliga project.',
              delta: { trophy: +14, chem: +10, stab: +6 },
              pros: ['Plays under Klopp & wins Bundesliga titles', 'Grows in fluid attacking system'],
              cons: ['Blackburn loses out on £45M asset & faces relegation']
            }
          ]
        },
        q2: {
          question: '2010/11: Allardyce plays direct long balls, while Lewandowski wants sharp pass-and-move link-up. Adjust?',
          choices: [
            {
              badge: 'ADAPT & DOMINATE AERIAL',
              title: 'Master Hold-Up Play & Bully Center-Backs',
              hint: 'Become the complete physical #9 early.',
              delta: { trophy: +8, chem: +10, stab: +6 },
              pros: ['Zero weakness against tough defenders', 'Becomes Ewood Park hero fast'],
              cons: ['Fewer golden chances created per match', 'Takes patience to shine']
            },
            {
              badge: 'DEMAND WING SUPPORT',
              title: 'Ask For Ground Passes Through Midfield',
              hint: 'Save clinical box movement.',
              delta: { trophy: +6, chem: -4, stab: +2 },
              pros: ['Higher xG conversion when passes arrive'],
              cons: ['Squad lacks elite technical #10 passers', 'Manager friction']
            }
          ]
        },
        q3: {
          question: 'December 2010 Shock: New owners sack Sam Allardyce! Chaos erupts. Stay professional or push out early?',
          choices: [
            {
              badge: 'CARRY THE TEAM',
              title: 'Put Blackburn On Back & Score 22 Goals',
              hint: 'Save club from 2012 relegation single-handedly.',
              delta: { trophy: +6, chem: +12, stab: +8 },
              pros: ['Premier League Golden Boot contender', 'Top-4 giants line up with £40M+'],
              cons: ['Carrying a struggling team drains energy']
            },
            {
              badge: 'WINTER TRANSFER REQUEST',
              title: 'Demand Quick Escape to Germany/Italy',
              hint: 'Leave messy ownership immediately.',
              delta: { trophy: +8, chem: -8, stab: -4 },
              pros: ['Escapes toxic ownership chaos faster'],
              cons: ['Blackburn gets relegated without him', 'Sold under true market value']
            }
          ]
        },
        q4: {
          question: 'Summer 2012 Bidding War: Arsenal, Chelsea, and Man United ALL bid £40M! Where does he go?',
          choices: [
            {
              badge: 'ARSENAL (REPLACE RVP)',
              title: 'Join Arsène Wenger\'s Arsenal in 2012',
              hint: 'Replace Van Persie with prime Lewandowski.',
              delta: { trophy: +14, chem: +10, stab: +8 },
              pros: ['Solves Arsenal\'s 10-year striker problem!', 'Feeds off Özil & Cazorla passes'],
              cons: ['Arsenal struggles matching Chelsea wages early']
            },
            {
              badge: 'BAYERN / MAN UNITED',
              title: 'Wait & Join European Superpower',
              hint: 'Instant Champions League trophy hunt.',
              delta: { trophy: +16, chem: +6, stab: +6 },
              pros: ['Guaranteed league & UCL contender immediately'],
              cons: ['Shares spotlight with Rooney / RVP / Muller']
            }
          ]
        },
        q5: {
          question: 'Prime Peak (2015–2020): Would Blackburn\'s tough PL schooling make him EVEN better in UCL finals?',
          choices: [
            {
              badge: 'YES — IRON-FORGED #9',
              title: 'PL Grit + European Technique = Unstoppable',
              hint: 'Confirm his complete dominance.',
              delta: { trophy: +12, chem: +8, stab: +8 },
              pros: ['Unrivaled physical durability & composure', '40+ goals/year anywhere he plays'],
              cons: ['Missed out on Klopp\'s 2011–13 Dortmund romance']
            },
            {
              badge: 'KLOPP WAS ESSENTIAL',
              title: 'Credit Klopp\'s Pressing School More',
              hint: 'Compare real vs alternate.',
              delta: { trophy: +8, chem: +8, stab: +6 },
              pros: ['Honest appreciation of tactical development'],
              cons: ['Reminds Blackburn fans of the volcano heartbreak']
            }
          ]
        }
      })
    }
  ];

  // ------------------------------------------------------------------------
  // State
  // ------------------------------------------------------------------------
  const State = {
    mode: 'branch', // 'branch' | 'explorer' | 'custom'
    activeScenarioId: SCENARIOS[0].id,
    stepKey: 'q1',
    stepNum: 1,
    gauges: { trophy: 70, chem: 70, stab: 70 },
    choiceLog: [],
    lastChoice: null,
    branchCompleted: false,
    explorerTriggered: false,
    explorerVoted: false,
    customMode: 'builder',
    completedCount: 0,
    exploredIds: new Set()
  };

  function clamp(v) {
    return Math.max(15, Math.min(99, Math.round(v)));
  }

  // ------------------------------------------------------------------------
  // Streak & Theme Helpers
  // ------------------------------------------------------------------------
  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getYesterdayKey() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getStreakState() {
    try {
      const raw = localStorage.getItem(STREAK_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed.streak === 'number') return parsed;
      }
    } catch (e) {}
    return { streak: 0, lastActiveDate: null, bestStreak: 0, totalWins: 0, shieldCount: 1, gameWins: {} };
  }

  function getTier(streakCount) {
    const s = Math.max(1, streakCount || 1);
    return STREAK_TIERS.find(t => s >= t.minDays && s <= t.maxDays) || STREAK_TIERS[0];
  }

  function renderStreakUI() {
    const state = getStreakState();
    const isSecured = state.lastActiveDate === getTodayKey();
    const tier = getTier(state.streak);

    const topPill = document.getElementById('whatIfTopStreakPill');
    if (topPill) {
      STREAK_TIERS.forEach(t => topPill.classList.remove(t.className));
      topPill.classList.add(tier.className);
      const flame = topPill.querySelector('.st-flame-icon');
      if (flame) flame.textContent = tier.icon;
      document.getElementById('whatIfNavStreakCount').textContent = state.streak;
      document.getElementById('whatIfNavStreakLabel').textContent = isSecured ? 'SECURED' : 'STREAK';
    }

    const gamePill = document.getElementById('whatIfGameStreakPill');
    if (gamePill) {
      STREAK_TIERS.forEach(t => gamePill.classList.remove(t.className));
      gamePill.classList.add(tier.className);
      gamePill.querySelector('.st-val-count').textContent = state.streak;
      gamePill.querySelector('.game-streak-tier-tag').textContent = tier.name;
      gamePill.querySelector('.st-flame-icon').textContent = tier.icon;

      const badge = gamePill.querySelector('.game-streak-status-badge');
      if (badge) {
        badge.className = `game-streak-status-badge ${isSecured ? 'is-secured' : 'is-pending'}`;
        badge.innerHTML = isSecured
          ? `<span class="st-status-text">✅ SECURED</span>`
          : `<span class="st-status-text">+1 ON WIN</span>`;
      }
    }
  }

  function recordWhatIfCompletion(sourceLabel) {
    const state = getStreakState();
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    state.totalWins = (state.totalWins || 0) + 1;
    state.gameWins = state.gameWins || {};
    state.gameWins[sourceLabel] = (state.gameWins[sourceLabel] || 0) + 1;

    let msg = '';
    if (state.lastActiveDate === today) {
      msg = `🔥 Completed ${sourceLabel}! Today's ${state.streak}-day streak stays lit!`;
    } else if (state.lastActiveDate === yesterday || state.streak === 0) {
      state.streak += 1;
      state.lastActiveDate = today;
      if (state.streak > (state.bestStreak || 0)) state.bestStreak = state.streak;
      msg = `🔥 +1 STREAK! ${state.streak}-Day Matchday Streak (${getTier(state.streak).name})`;
    } else if (state.shieldCount > 0 && state.streak > 1) {
      state.shieldCount -= 1;
      state.streak += 1;
      state.lastActiveDate = today;
      msg = `🛡️ Streak Shield used! Streak kept at ${state.streak} days!`;
    } else {
      state.streak = 1;
      state.lastActiveDate = today;
      msg = `🔥 Day 1 streak started from ${sourceLabel}!`;
    }

    try { localStorage.setItem(STREAK_STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
    renderStreakUI();
    showToast(msg);
  }

  function showToast(msg) {
    document.getElementById('whatIfToast')?.remove();
    const toast = document.createElement('div');
    toast.id = 'whatIfToast';
    toast.className = 'whatif-toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 450);
    }, 3600);
  }

  function saveProgress() {
    try {
      localStorage.setItem(WHATIF_PROGRESS_KEY, JSON.stringify({
        completedCount: State.completedCount,
        exploredIds: [...State.exploredIds]
      }));
    } catch (e) {}
    updateHeroStats();
  }

  function restoreProgress() {
    try {
      const raw = localStorage.getItem(WHATIF_PROGRESS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        State.completedCount = parseInt(parsed.completedCount, 10) || 0;
        if (Array.isArray(parsed.exploredIds)) {
          parsed.exploredIds.forEach(id => State.exploredIds.add(id));
        }
      }
    } catch (e) {}
    updateHeroStats();
  }

  function updateHeroStats() {
    document.getElementById('whatIfCompletedCount').textContent = String(State.completedCount);
    document.getElementById('whatIfTimelinesCount').textContent = `${State.exploredIds.size} / ${SCENARIOS.length}`;
  }

  function initTheme() {
    const themes = ['dark', 'light', 'pitch'];
    const labels = { dark: 'DARK', light: 'LIGHT', pitch: 'PITCH' };
    const icons = { dark: '☾', light: '☀', pitch: '⚽' };
    const btn = document.getElementById('whatIfThemeToggle');

    function apply(theme) {
      const selected = themes.includes(theme) ? theme : 'dark';
      document.body.dataset.theme = selected;
      if (btn) {
        btn.querySelector('.theme-toggle-icon').textContent = icons[selected];
        btn.querySelector('.theme-toggle-label').textContent = labels[selected];
      }
      try { localStorage.setItem(THEME_STORAGE_KEY, selected); } catch (e) {}
    }

    apply(localStorage.getItem(THEME_STORAGE_KEY) || 'dark');
    btn?.addEventListener('click', () => {
      const idx = themes.indexOf(document.body.dataset.theme || 'dark');
      apply(themes[(idx + 1) % themes.length]);
    });
  }

  // ------------------------------------------------------------------------
  // Carousel & Navigation
  // ------------------------------------------------------------------------
  function renderCarousel() {
    const el = document.getElementById('whatIfCarousel');
    if (!el) return;
    el.innerHTML = SCENARIOS.map(s => {
      const isActive = s.id === State.activeScenarioId;
      const isDone = State.exploredIds.has(s.id);
      return `
        <button type="button" class="whatif-scenario-pill ${isActive ? 'is-active' : ''} ${isDone ? 'is-unlocked' : ''}" data-sid="${s.id}">
          <span>⏳</span> ${s.shortTitle} (${s.year})
        </button>
      `;
    }).join('');

    el.querySelectorAll('.whatif-scenario-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        State.activeScenarioId = btn.dataset.sid;
        renderCarousel();
        loadActiveScenario();
      });
    });
  }

  function switchMode(mode) {
    State.mode = mode;
    document.querySelectorAll('.whatif-mode-card').forEach(card => {
      card.classList.toggle('is-active', card.dataset.mode === mode);
    });

    document.getElementById('whatIfScenarioSelectorWrap').hidden = (mode === 'custom');
    document.getElementById('whatIfBranchView').hidden = (mode !== 'branch');
    document.getElementById('whatIfExplorerView').hidden = (mode !== 'explorer');
    document.getElementById('whatIfCustomView').hidden = (mode !== 'custom');

    if (mode !== 'custom') loadActiveScenario();
  }

  function getActiveScenario() {
    return SCENARIOS.find(s => s.id === State.activeScenarioId) || SCENARIOS[0];
  }

  function loadActiveScenario() {
    const s = getActiveScenario();
    if (State.mode === 'branch') initBranchScenario(s);
    else if (State.mode === 'explorer') initExplorerScenario(s);
  }

  function goToNextScenario() {
    const idx = SCENARIOS.findIndex(s => s.id === State.activeScenarioId);
    State.activeScenarioId = SCENARIOS[(idx + 1) % SCENARIOS.length].id;
    renderCarousel();
    loadActiveScenario();
    window.scrollTo({ top: 90, behavior: 'smooth' });
  }

  // ------------------------------------------------------------------------
  // MODE 1: 5-Question Branching Timeline + Instant Pros & Cons Feedback
  // ------------------------------------------------------------------------
  function initBranchScenario(s) {
    State.stepKey = 'q1';
    State.stepNum = 1;
    State.gauges = { trophy: 70, chem: 70, stab: 70 };
    State.choiceLog = [];
    State.lastChoice = null;
    State.branchCompleted = false;

    document.getElementById('branchYearBadge').textContent = `YEAR: ${s.year}`;
    document.getElementById('branchProbBadge').textContent = s.prob;
    document.getElementById('branchTitle').textContent = s.title;
    document.getElementById('branchSetupStory').innerHTML = `<strong>THE MOMENT:</strong> ${s.setupHook}`;

    document.getElementById('branchDecisionArea').hidden = false;
    document.getElementById('branchFinalReport').hidden = true;
    document.getElementById('branchLastImpactBox').hidden = true;

    updateBranchMeters();
    renderBranchQuestion(s);
  }

  function updateBranchMeters() {
    const { trophy, chem, stab } = State.gauges;
    document.getElementById('meterTrophyVal').textContent = `${trophy}%`;
    document.getElementById('meterTrophyBar').style.width = `${trophy}%`;
    document.getElementById('meterChemVal').textContent = `${chem}%`;
    document.getElementById('meterChemBar').style.width = `${chem}%`;
    document.getElementById('meterStabVal').textContent = `${stab}%`;
    document.getElementById('meterStabBar').style.width = `${stab}%`;
  }

  function updateStepPills(activeIdx) {
    const pills = document.querySelectorAll('#branchStepPills .step-dot');
    pills.forEach((p, i) => {
      p.classList.toggle('is-active', i === activeIdx - 1);
      p.classList.toggle('is-done', i < activeIdx - 1);
    });
  }

  function renderLastDecisionProsCons(choice) {
    const box = document.getElementById('branchLastImpactBox');
    if (!box || !choice) return;

    const d = choice.delta || {};
    const pills = [
      d.trophy ? `<span class="delta-chip ${d.trophy > 0 ? 'is-pos' : 'is-neg'}">🏆 ${d.trophy > 0 ? '+' : ''}${d.trophy}%</span>` : '',
      d.chem ? `<span class="delta-chip ${d.chem > 0 ? 'is-pos' : 'is-neg'}">🤝 ${d.chem > 0 ? '+' : ''}${d.chem}%</span>` : '',
      d.stab ? `<span class="delta-chip ${d.stab > 0 ? 'is-pos' : 'is-neg'}">💸 ${d.stab > 0 ? '+' : ''}${d.stab}%</span>` : ''
    ].filter(Boolean).join('');

    box.innerHTML = `
      <div class="whatif-impact-head">
        <span>⚡ IMPACT OF YOUR CALL: <strong>${choice.title}</strong></span>
        <div class="whatif-delta-chips">${pills}</div>
      </div>
      <div class="whatif-impact-split">
        <div class="impact-col is-pro">
          <b>✅ PROS OF THIS DECISION</b>
          <ul>${(choice.pros || []).map(p => `<li>${p}</li>`).join('')}</ul>
        </div>
        <div class="impact-col is-con">
          <b>⚠️ CONS / TRADE-OFFS</b>
          <ul>${(choice.cons || []).map(c => `<li>${c}</li>`).join('')}</ul>
        </div>
      </div>
    `;
    box.hidden = false;
  }

  function renderBranchQuestion(scenario) {
    const step = scenario.tree[State.stepKey];
    if (!step) return;

    updateStepPills(State.stepNum);
    document.getElementById('branchDecisionKicker').textContent = step.kicker;
    document.getElementById('branchDecisionQuestion').textContent = step.question;

    const grid = document.getElementById('branchChoicesGrid');
    grid.innerHTML = step.choices.map((ch, idx) => `
      <button type="button" class="whatif-choice-card" data-cidx="${idx}">
        <span class="whatif-choice-badge">${ch.badge}</span>
        <strong class="whatif-choice-title">${ch.title}</strong>
        <p class="whatif-choice-hint">${ch.hint}</p>
      </button>
    `).join('');

    grid.querySelectorAll('.whatif-choice-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const ch = step.choices[parseInt(btn.dataset.cidx, 10)];
        if (!ch) return;

        // Apply gauge deltas
        State.gauges.trophy = clamp(State.gauges.trophy + (ch.delta?.trophy || 0));
        State.gauges.chem = clamp(State.gauges.chem + (ch.delta?.chem || 0));
        State.gauges.stab = clamp(State.gauges.stab + (ch.delta?.stab || 0));
        updateBranchMeters();

        State.choiceLog.push({
          qNum: State.stepNum,
          title: ch.title,
          pros: ch.pros || [],
          cons: ch.cons || []
        });
        State.lastChoice = ch;
        renderLastDecisionProsCons(ch);

        if (ch.isFinal) {
          showBranchFinalReport(scenario);
        } else {
          State.stepKey = ch.next;
          State.stepNum += 1;
          renderBranchQuestion(scenario);
          document.getElementById('branchLiveMeters')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });
  }

  function showBranchFinalReport(s) {
    updateStepPills(6);
    document.getElementById('branchDecisionArea').hidden = true;

    const { trophy, chem, stab } = State.gauges;
    const avg = Math.round((trophy + chem + stab) / 3);
    const verdict =
      avg >= 78 ? { cls: 'is-right', badge: 'MASTERSTROKE TIMELINE', sub: 'Your 5 choices delivered trophies without wrecking the club.' }
      : avg >= 64 ? { cls: 'is-risky', badge: 'CHAOTIC / HIGH-DRAMA ERA', sub: 'Big highlights and silverware, balanced by dressing-room or budget bruises.' }
      : { cls: 'is-bad', badge: 'BACKFIRED TIMELINE', sub: 'Too many compromises on chemistry or budget hurt the long-term dynasty.' };

    const allPros = State.choiceLog.flatMap(l => l.pros).slice(0, 4);
    const allCons = State.choiceLog.flatMap(l => l.cons).slice(0, 4);

    const reportEl = document.getElementById('branchFinalReport');
    reportEl.innerHTML = `
      <div class="whatif-report-header">
        <span class="whatif-verdict-pill ${verdict.cls}">${verdict.badge} • ${avg}% RATING</span>
        <h3>${s.player} ➔ ${s.toClub}: Your 5-Decision Result</h3>
        <p class="whatif-ai-summary">${verdict.sub}</p>
      </div>

      <div class="whatif-ledger-strip">
        ${State.choiceLog.map(l => `<span class="ledger-pill"><b>Q${l.qNum}:</b> ${l.title}</span>`).join('')}
      </div>

      <div class="whatif-outcome-columns">
        <div class="whatif-outcome-col is-good">
          <div class="whatif-col-header">✅ YOUR TIMELINE PROS</div>
          <ul class="whatif-tag-list">${allPros.map(p => `<li><span>+</span> ${p}</li>`).join('')}</ul>
        </div>
        <div class="whatif-outcome-col is-bad">
          <div class="whatif-col-header">⚠️ YOUR TIMELINE CONS</div>
          <ul class="whatif-tag-list">${allCons.map(c => `<li><span>!</span> ${c}</li>`).join('')}</ul>
        </div>
      </div>

      <div class="whatif-ripple-box">
        <div class="whatif-ripple-header"><span>🌪️</span> RIVAL BUTTERFLY EFFECT</div>
        <p class="whatif-ripple-text">${s.explorer.rivalRipple}</p>
      </div>

      <div class="whatif-footer-actions">
        <button type="button" class="whatif-secondary-btn" id="branchReplayBtn">↺ TRY OTHER ANSWERS</button>
        <button type="button" class="whatif-next-btn" id="branchNextScenarioBtn">NEXT SCENARIO ➔</button>
      </div>
    `;

    reportEl.hidden = false;
    reportEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    if (!State.branchCompleted) {
      State.branchCompleted = true;
      State.completedCount += 1;
      State.exploredIds.add(s.id);
      saveProgress();
      recordWhatIfCompletion('What-If Timeline');
    }

    document.getElementById('branchReplayBtn')?.addEventListener('click', () => initBranchScenario(s));
    document.getElementById('branchNextScenarioBtn')?.addEventListener('click', goToNextScenario);
  }

  // ------------------------------------------------------------------------
  // MODE 2: Cooler, Visual, Less-Text Scenario Explorer & Verdict
  // ------------------------------------------------------------------------
  function initExplorerScenario(s) {
    State.explorerTriggered = false;
    State.explorerVoted = false;

    document.getElementById('explorerYearBadge').textContent = `YEAR: ${s.year}`;
    document.getElementById('explorerProbBadge').textContent = s.prob;
    document.getElementById('explorerClubsMeta').textContent = s.clubsMeta;
    document.getElementById('explorerTitle').textContent = s.title;

    document.getElementById('explorerSwapCard').innerHTML = `
      <div class="swap-node"><small>FROM</small><strong>${s.fromClub}</strong></div>
      <div class="swap-center"><span class="swap-player">${s.player}</span><span class="swap-arrow">➔</span></div>
      <div class="swap-node is-target"><small>WHAT IF TARGET</small><strong>${s.toClub}</strong></div>
    `;

    document.getElementById('explorerTriggerBox').hidden = false;
    document.getElementById('explorerResultBox').hidden = true;
    document.getElementById('explorerAnalystVerdict').hidden = true;
    document.querySelectorAll('#explorerVerdictBtns .whatif-verdict-btn').forEach(b => b.classList.remove('is-selected'));
  }

  function revealExplorerVisuals(s) {
    State.explorerTriggered = true;
    document.getElementById('explorerTriggerBox').hidden = true;

    const m = s.explorer.metrics;
    document.getElementById('explorerMeters').innerHTML = `
      <div class="whatif-meter-item">
        <div class="whatif-meter-head"><span>🏆 TROPHY BOOST</span><b>${m.trophy}%</b></div>
        <div class="whatif-meter-track"><div class="whatif-meter-fill is-green" style="width:${m.trophy}%"></div></div>
      </div>
      <div class="whatif-meter-item">
        <div class="whatif-meter-head"><span>🎯 TACTICAL FIT</span><b>${m.fit}%</b></div>
        <div class="whatif-meter-track"><div class="whatif-meter-fill is-cyan" style="width:${m.fit}%"></div></div>
      </div>
      <div class="whatif-meter-item">
        <div class="whatif-meter-head"><span>🤝 HARMONY</span><b>${m.harmony}%</b></div>
        <div class="whatif-meter-track"><div class="whatif-meter-fill is-gold" style="width:${m.harmony}%"></div></div>
      </div>
      <div class="whatif-meter-item">
        <div class="whatif-meter-head"><span>💸 BUDGET SANITY</span><b>${m.finance}%</b></div>
        <div class="whatif-meter-track"><div class="whatif-meter-fill is-purple" style="width:${m.finance}%"></div></div>
      </div>
    `;

    document.getElementById('explorerSquadTrio').innerHTML = `
      <div class="trio-tile"><small>NEW ROLE</small><strong>${s.explorer.roleIn}</strong></div>
      <div class="trio-tile is-warn"><small>WHO DROPS / AT RISK</small><strong>${s.explorer.whoDrops}</strong></div>
      <div class="trio-tile"><small>SYSTEM SHIFT</small><strong>${s.explorer.formation}</strong></div>
    `;

    document.getElementById('explorerGoodList').innerHTML = s.explorer.good
      .map(item => `<li><span class="mini-tag is-good">${item.tag}</span> ${item.text}</li>`)
      .join('');

    document.getElementById('explorerBadList').innerHTML = s.explorer.bad
      .map(item => `<li><span class="mini-tag is-bad">${item.tag}</span> ${item.text}</li>`)
      .join('');

    document.getElementById('explorerPhases').innerHTML = s.explorer.phases
      .map(ph => `<div class="phase-card"><small>${ph.phase}</small><p>${ph.text}</p></div>`)
      .join('');

    document.getElementById('explorerRivalCard').innerHTML = `
      <div class="whatif-ripple-header"><span>🌪️</span> RIVALS &amp; ALT CLUB</div>
      <p class="whatif-ripple-text"><strong>Rivals:</strong> ${s.explorer.rivalRipple}</p>
      <p class="whatif-ripple-text" style="margin-top:6px;"><strong>Other Club?</strong> ${s.explorer.altClubNote}</p>
    `;

    document.getElementById('explorerDebatePrompt').textContent = `Verdict on ${s.player} ➔ ${s.toClub}?`;

    const resBox = document.getElementById('explorerResultBox');
    resBox.hidden = false;
    resBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function handleExplorerVote(vote) {
    const s = getActiveScenario();
    document.querySelectorAll('#explorerVerdictBtns .whatif-verdict-btn').forEach(b => {
      b.classList.toggle('is-selected', b.dataset.vote === vote);
    });

    const p = s.explorer.pollSplit || { right: 50, bad: 25, other: 25 };
    const box = document.getElementById('explorerAnalystVerdict');
    box.innerHTML = `
      <div class="whatif-poll-bars">
        <div class="poll-row"><span>👍 Right Choice</span><div class="poll-track"><div class="poll-fill is-green" style="width:${p.right}%"></div></div><b>${p.right}%</b></div>
        <div class="poll-row"><span>👎 Bad Choice</span><div class="poll-track"><div class="poll-fill is-red" style="width:${p.bad}%"></div></div><b>${p.bad}%</b></div>
        <div class="poll-row"><span>🔄 Other Club Better</span><div class="poll-track"><div class="poll-fill is-gold" style="width:${p.other}%"></div></div><b>${p.other}%</b></div>
      </div>
      <div class="whatif-verdict-compare">
        <strong>${s.explorer.verdictTitle}</strong>
        <p>${s.explorer.verdictText}</p>
      </div>
    `;
    box.hidden = false;

    if (!State.explorerVoted) {
      State.explorerVoted = true;
      State.completedCount += 1;
      State.exploredIds.add(s.id);
      saveProgress();
      recordWhatIfCompletion('What-If Explorer');
    }
  }

  // ------------------------------------------------------------------------
  // MODE 3: Deep AI Football Analyst (Visual Gauges + 4v4 + 5-Year Forecast)
  // ------------------------------------------------------------------------
  function populateDatalists() {
    const pSet = new Set([
      'Lionel Messi', 'Cristiano Ronaldo', 'Ronaldinho', 'Neymar Jr', 'Kylian Mbappé',
      'Erling Haaland', 'Lamine Yamal', 'Jude Bellingham', 'Harry Kane', 'Mohamed Salah',
      'Kevin De Bruyne', 'Zlatan Ibrahimović', 'Thierry Henry', 'Vinícius Júnior',
      'Robert Lewandowski', 'Steven Gerrard', 'Arjen Robben', 'Zinedine Zidane', 'Gareth Bale'
    ]);
    if (window.WHO_AM_I_DATA?.players) {
      Object.values(window.WHO_AM_I_DATA.players).forEach(p => {
        if (p?.first || p?.last) pSet.add(`${p.first || ''} ${p.last || ''}`.trim());
      });
    }
    const clubs = ['Arsenal', 'Manchester United', 'Real Madrid', 'Barcelona', 'Manchester City', 'Liverpool', 'Chelsea', 'Bayern Munich', 'PSG', 'AC Milan', 'Inter Milan', 'Juventus'];

    document.getElementById('whatIfPlayersDatalist').innerHTML = [...pSet].sort().map(n => `<option value="${n}"></option>`).join('');
    document.getElementById('whatIfClubsDatalist').innerHTML = clubs.map(n => `<option value="${n}"></option>`).join('');
  }

  async function runCustomAiAnalysis(overridePayload = null) {
    const loading = document.getElementById('customLoadingBox');
    const resultBox = document.getElementById('customResultBox');

    let payload = overridePayload;
    if (!payload) {
      if (State.customMode === 'builder') {
        const player = document.getElementById('customPlayerInput')?.value.trim() || 'Ronaldinho';
        const club = document.getElementById('customClubInput')?.value.trim() || 'Arsenal';
        const year = document.getElementById('customYearInput')?.value.trim() || '2003';
        payload = { player, club, year, prompt: `What if ${player} joined ${club} in ${year}?` };
      } else {
        const prompt = document.getElementById('customFreePrompt')?.value.trim();
        if (!prompt) { showToast('Type a What-If scenario first!'); return; }
        payload = { prompt };
      }
    }

    loading.hidden = false;
    resultBox.hidden = true;

    let analysis = null;
    let source = 'football-analyst-engine';
    try {
      const res = await fetch('/api/whatif-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.analysis) {
          analysis = json.analysis;
          source = json.source || 'ai';
        }
      }
    } catch (e) {}

    if (!analysis) analysis = clientMirrorFallback(payload);

    loading.hidden = true;
    renderCustomAnalysisResult(analysis, source);
  }

  function clientMirrorFallback(payload) {
    const p = payload.player || 'Star Player';
    const c = payload.club || 'Target Club';
    const y = payload.year || 'Prime Era';
    return {
      headline: `${p} ➔ ${c} (${y})`,
      verdictBadge: 'RISKY GAMBLE',
      fitScore: 73,
      metrics: { attackBoost: 88, pressAndDefenseFit: 61, dressingRoomHarmony: 68, financialSanity: 66 },
      summary: `${p} immediately upgrades ${c}'s firepower while forcing tactical pressing adjustments and lineup casualties.`,
      squadImpact: { roleIn: `Primary Attacking Catalyst`, whoDropsOut: `Existing ${c} starter / academy minutes squeezed`, formationShift: `4-3-3 / 4-2-3-1` },
      goodOutcomes: [
        { tag: '⚡ Attack Surge', detail: `Major spike in final-third creativity and goals.` },
        { tag: '🏆 Trophy Boost', detail: `Stronger Champions League knockout threat immediately.` },
        { tag: '🎯 Big-Game Edge', detail: `Unlocks stubborn low-block defenses late in matches.` },
        { tag: '🌟 Pull Power', detail: `Attracts stronger signings next summer.` }
      ],
      badOutcomes: [
        { tag: '🪑 Squad Squeeze', detail: `Forces a current starter onto the bench or transfer list.` },
        { tag: '🛡️ Press Gap', detail: `Requires extra midfield running on fast counter-attacks.` },
        { tag: '💸 Wage Strain', detail: `Tightens salary cap for defensive backups.` },
        { tag: '🔥 Year 3 Risk', detail: `High expectations create quick friction during slumps.` }
      ],
      timelinePhases: [
        { phase: 'Year 1 Spark', text: `Immediate headline impact while formation adjusts.` },
        { phase: 'Year 2–3 Peak', text: `Peak trophy hunt once partnerships lock in.` },
        { phase: 'Year 4–5 Fallout', text: `Squad rebuild or rival counter-moves reshape the league.` }
      ],
      rivalButterflyEffect: `Direct title rivals pivot aggressively in the transfer market to close the gap.`,
      betterAlternative: `Compare whether staying put or joining a cleaner tactical fit offers higher stability.`,
      projectedHonors: `🏆 Major Title Contender • High Season G/A`,
      analystVerdictReason: `Explosive upside, though squad balance and budget trade-offs keep it a calculated gamble.`
    };
  }

  function normalizeOutcomeList(list, isGood) {
    return (list || []).map(item => {
      if (typeof item === 'string') {
        return `<li><span class="mini-tag ${isGood ? 'is-good' : 'is-bad'}">${isGood ? 'PRO' : 'RISK'}</span> ${item}</li>`;
      }
      return `<li><span class="mini-tag ${isGood ? 'is-good' : 'is-bad'}">${item.tag || (isGood ? 'PRO' : 'RISK')}</span> ${item.detail || item.text || ''}</li>`;
    }).join('');
  }

  function renderCustomAnalysisResult(a, source) {
    const box = document.getElementById('customResultBox');
    if (!box) return;

    const badgeClass = a.verdictBadge.includes('BAD') ? 'is-bad' : (a.verdictBadge.includes('RISKY') ? 'is-risky' : 'is-right');
    const sourceLabel = source === 'gemini-ai' ? '✨ GEMINI AI DEEP ANALYSIS' : '⚽ DEEP FOOTBALL REALITY ENGINE';
    const m = a.metrics || { attackBoost: 80, pressAndDefenseFit: 68, dressingRoomHarmony: 72, financialSanity: 70 };
    const sq = a.squadImpact || { roleIn: a.tacticalRole || 'Key Starter', whoDropsOut: 'Current rotational starter', formationShift: '4-3-3 Hybrid' };
    const phases = Array.isArray(a.timelinePhases) ? a.timelinePhases : [];

    box.innerHTML = `
      <div class="whatif-report-header">
        <div class="whatif-ai-meta-row">
          <span class="whatif-verdict-pill ${badgeClass}">${a.verdictBadge} • ${a.fitScore}% FIT</span>
          <span class="whatif-source-tag">${sourceLabel}</span>
        </div>
        <h3>${a.headline}</h3>
        <p class="whatif-ai-summary">${a.summary}</p>
        <div class="whatif-honors-line">${a.projectedHonors}</div>
      </div>

      <!-- 4 Detailed Tactical & Club Gauges -->
      <div class="whatif-live-meters">
        <div class="whatif-meter-item">
          <div class="whatif-meter-head"><span>⚡ ATTACK BOOST</span><b>${m.attackBoost}%</b></div>
          <div class="whatif-meter-track"><div class="whatif-meter-fill is-green" style="width:${m.attackBoost}%"></div></div>
        </div>
        <div class="whatif-meter-item">
          <div class="whatif-meter-head"><span>🛡️ PRESS / DEFENSE FIT</span><b>${m.pressAndDefenseFit}%</b></div>
          <div class="whatif-meter-track"><div class="whatif-meter-fill is-cyan" style="width:${m.pressAndDefenseFit}%"></div></div>
        </div>
        <div class="whatif-meter-item">
          <div class="whatif-meter-head"><span>🤝 HARMONY</span><b>${m.dressingRoomHarmony}%</b></div>
          <div class="whatif-meter-track"><div class="whatif-meter-fill is-gold" style="width:${m.dressingRoomHarmony}%"></div></div>
        </div>
        <div class="whatif-meter-item">
          <div class="whatif-meter-head"><span>💸 BUDGET SANITY</span><b>${m.financialSanity}%</b></div>
          <div class="whatif-meter-track"><div class="whatif-meter-fill is-purple" style="width:${m.financialSanity}%"></div></div>
        </div>
      </div>

      <!-- Lineup Casualties & System Card -->
      <div class="whatif-squad-trio">
        <div class="trio-tile"><small>NEW ROLE IN XI</small><strong>${sq.roleIn}</strong></div>
        <div class="trio-tile is-warn"><small>WHO DROPS / SOLD</small><strong>${sq.whoDropsOut}</strong></div>
        <div class="trio-tile"><small>FORMATION</small><strong>${sq.formationShift}</strong></div>
      </div>

      <!-- 4 Pros vs 4 Cons -->
      <div class="whatif-outcome-columns">
        <div class="whatif-outcome-col is-good">
          <div class="whatif-col-header">✅ 4 PROS / WHAT WORKS</div>
          <ul class="whatif-tag-list">${normalizeOutcomeList(a.goodOutcomes, true)}</ul>
        </div>
        <div class="whatif-outcome-col is-bad">
          <div class="whatif-col-header">⚠️ 4 CONS / WHAT GOES WRONG</div>
          <ul class="whatif-tag-list">${normalizeOutcomeList(a.badOutcomes, false)}</ul>
        </div>
      </div>

      <!-- 3-Phase 5-Year Timeline -->
      ${phases.length ? `<div class="whatif-phases-grid">${phases.map(ph => `<div class="phase-card"><small>${ph.phase}</small><p>${ph.text}</p></div>`).join('')}</div>` : ''}

      <div class="whatif-ripple-box">
        <div class="whatif-ripple-header"><span>🌪️</span> RIVALS &amp; VERDICT</div>
        <p class="whatif-ripple-text"><strong>Rival Butterfly:</strong> ${a.rivalButterflyEffect}</p>
        <p class="whatif-ripple-text" style="margin-top:6px;"><strong>Verdict:</strong> ${a.analystVerdictReason}</p>
        <p class="whatif-ripple-text" style="margin-top:6px;"><strong>Better Club Fit?</strong> ${a.betterAlternative}</p>
      </div>

      <div class="whatif-verdict-box">
        <div class="whatif-decision-kicker">🔥 LOCK IN THIS SIMULATION FOR +1 STREAK</div>
        <div class="whatif-verdict-btns">
          <button type="button" class="whatif-verdict-btn custom-lock-btn">👍 Agree With Analyst</button>
          <button type="button" class="whatif-verdict-btn custom-lock-btn">🔄 I Disagree — Goes Differently</button>
        </div>
      </div>
    `;

    box.hidden = false;
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    let locked = false;
    box.querySelectorAll('.custom-lock-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        box.querySelectorAll('.custom-lock-btn').forEach(b => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        if (!locked) {
          locked = true;
          State.completedCount += 1;
          saveProgress();
          recordWhatIfCompletion('AI What-If Analyst');
        }
      });
    });
  }

  // ------------------------------------------------------------------------
  // Bind & Boot
  // ------------------------------------------------------------------------
  function bindEvents() {
    document.querySelectorAll('.whatif-mode-card').forEach(card => {
      card.addEventListener('click', () => switchMode(card.dataset.mode));
    });

    document.getElementById('explorerTriggerBtn')?.addEventListener('click', () => revealExplorerVisuals(getActiveScenario()));

    document.getElementById('explorerAiDeepBtn')?.addEventListener('click', () => {
      const s = getActiveScenario();
      switchMode('custom');
      document.getElementById('customTabPrompt')?.click();
      const ta = document.getElementById('customFreePrompt');
      if (ta) ta.value = `${s.title} Analyze exact formation, who drops out of the XI, and 5-year fallout.`;
      runCustomAiAnalysis({ player: s.player, club: s.toClub, year: String(s.year), prompt: ta?.value });
    });

    document.querySelectorAll('#explorerVerdictBtns .whatif-verdict-btn').forEach(btn => {
      btn.addEventListener('click', () => handleExplorerVote(btn.dataset.vote));
    });

    document.getElementById('explorerNextScenarioBtn')?.addEventListener('click', goToNextScenario);

    document.getElementById('customTabBuilder')?.addEventListener('click', () => {
      State.customMode = 'builder';
      document.getElementById('customTabBuilder')?.classList.add('is-active');
      document.getElementById('customTabPrompt')?.classList.remove('is-active');
      document.getElementById('customBuilderBox').hidden = false;
      document.getElementById('customPromptBox').hidden = true;
    });

    document.getElementById('customTabPrompt')?.addEventListener('click', () => {
      State.customMode = 'prompt';
      document.getElementById('customTabPrompt')?.classList.add('is-active');
      document.getElementById('customTabBuilder')?.classList.remove('is-active');
      document.getElementById('customPromptBox').hidden = false;
      document.getElementById('customBuilderBox').hidden = true;
    });

    document.querySelectorAll('.whatif-chip-btn').forEach(chip => {
      chip.addEventListener('click', () => {
        const ta = document.getElementById('customFreePrompt');
        if (ta) ta.value = chip.dataset.prompt || '';
      });
    });

    document.getElementById('customAnalyzeBtn')?.addEventListener('click', () => runCustomAiAnalysis());
  }

  function init() {
    initTheme();
    restoreProgress();
    renderStreakUI();
    populateDatalists();
    bindEvents();
    renderCarousel();
    switchMode('branch');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
