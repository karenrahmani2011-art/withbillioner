/* ==========================================================================
   WHATIF.JS — Standalone Dedicated "What If? Time Machine" Page Engine
   1) Interactive 3-Step Branching Timeline ("Choose Your Timeline")
   2) Instant Scenario Explorer & Debate ("Trigger Yes -> Good/Bad -> Verdict")
   3) Upgraded Custom AI What-If Analyst (Player + Club + Year OR Free Question)
   4) Synced Matchday Flame Streak ("football_master_streak_v1")
   ========================================================================== */

(() => {
  'use strict';

  const STREAK_STORAGE_KEY = 'football_master_streak_v1';
  const WHATIF_PROGRESS_KEY = 'lineup_whatif_v2_progress';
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

  // ------------------------------------------------------------------------
  // Curated Deep Football Scenarios (Both Branching Trees & Explorer Reality)
  // ------------------------------------------------------------------------
  const SCENARIOS = [
    {
      id: 'ronaldinho_2003',
      shortTitle: 'Ronaldinho Man Utd',
      year: 2003,
      prob: '88% NEAR MISS',
      clubsMeta: 'PSG ➔ Man United vs Barcelona vs Arsenal',
      title: 'What if Ronaldinho signed for Manchester United in 2003?',
      setupStory:
        'Summer 2003: David Beckham has just left Old Trafford for Real Madrid. <b>Sir Alex Ferguson</b> flies to Paris and agrees personal terms with 23-year-old <b>Ronaldinho</b>—he is 48 hours away from holding the Manchester United #7 shirt. Meanwhile, newly elected Barcelona president Joan Laporta is desperate after missing out on Beckham, and Arsenal is quietly watching.',
      explorer: {
        good: [
          'Instant #7 Superstar: Ronaldinho gives Man United pure magic alongside Ruud van Nistelrooy and Paul Scholes, solving creativity against low blocks.',
          'Early Premier League Dominance: Breaks Chelsea\'s early Mourinho momentum (2004–2006) with unpredictable flair and free-kicks.',
          'Global Commercial Boom: United keeps Asia & South America buzzing immediately after losing Beckham.'
        ],
        bad: [
          'The Cristiano Ronaldo Domino Risk: Spending the Beckham fee + #7 shirt on Ronaldinho means United likely delays or passes on 18-year-old Cristiano Ronaldo two weeks later in Lisbon!',
          'Discipline Clash with Ferguson: Ronaldinho\'s love for Brazilian nightlife and loose defensive tracking was famously strict-banned under Sir Alex\'s hairdryer culture.',
          'Barcelona Stagnates: Without Ronaldinho\'s smile in 2003, Rijkaard\'s Barça never rebuilds properly—meaning a young Lionel Messi grows up in a struggling, unstable club.'
        ],
        rivalRipple:
          'Barcelona misses both Beckham AND Ronaldinho, panic-buying a lesser #10 while Real Madrid\'s Galácticos dominate Spain unchallenged. Meanwhile, sporting director Arsène Wenger at Arsenal—or Roman Abramovich\'s Chelsea—has a free run at signing Cristiano Ronaldo from Sporting!',
        altClubNote:
          'What about Arsenal? Pairing 2003 Ronaldinho with Thierry Henry, Dennis Bergkamp, and Robert Pires creates arguably the greatest attacking quartet ever—though Arsenal\'s tight Emirates Stadium budget probably forces them to sell another key starter.',
        verdictCall: 'right',
        verdictTitle: 'ANALYST CALL: RIGHT FOR BARÇA, RISKY GAMBLE FOR MAN UNITED',
        verdictText:
          'Signing Ronaldinho guarantees fireworks in 2003–2006, but if it costs Man United Cristiano Ronaldo AND triggers a lifestyle clash with Ferguson after 3 years, United actually loses out long-term. Keeping the discipline culture while letting Barcelona revive around Ronaldinho + Messi made more sense for both sides.'
      },
      branchTree: {
        startStep: 's1',
        steps: {
          s1: {
            kicker: 'STEP 1 / 3 — PARIS NEGOTIATIONS (JULY 2003)',
            question: 'PSG asks for £21M immediately before Joan Laporta arrives with Barcelona\'s counter-offer. What happens?',
            choices: [
              {
                id: 'yes_utd',
                badge: 'YES — SIGN FOR MAN UNITED',
                title: 'Ferguson Pays the £21M Immediately',
                hint: 'Ronaldinho signs the contract and takes the iconic #7 shirt at Old Trafford.',
                next: 's2_utd',
                logText: 'Man United paid £21M on the spot and handed Ronaldinho the #7 shirt.'
              },
              {
                id: 'alt_arsenal',
                badge: 'ALTERNATIVE — ARSENAL HIJACKS',
                title: 'What If Arsenal Bought Him Instead?',
                hint: 'Wenger convinces Ronaldinho to join Henry, Bergkamp & Vieira in North London.',
                next: 's2_ars',
                logText: 'Arsenal pushed the Emirates loan aside and hijacked Ronaldinho to pair with Henry.'
              },
              {
                id: 'no_keep',
                badge: 'HOLD — WALK AWAY',
                title: 'Walk Away Over Fees (Real Pivot)',
                hint: 'United pulls out, Ronaldinho joins Barça, and Ferguson looks at Portugal...',
                next: 's2_real',
                logText: 'United refused PSG\'s late demands; Ronaldinho flew to Barcelona.'
              }
            ]
          },
          s2_utd: {
            kicker: 'STEP 2 / 3 — TWO WEEKS LATER IN LISBON',
            question: 'Ronaldinho looks electric in pre-season! Now United plays Sporting CP and sees 18-year-old Cristiano Ronaldo. Budget is tight after buying Ronaldinho. What do you do?',
            choices: [
              {
                id: 'both_stars',
                badge: 'HIGH RISK / HIGH REWARD',
                title: 'Sell Verón to Chelsea & Buy Teenage Ronaldo Too',
                hint: 'Stack BOTH Ronaldinho (23) and Ronaldo (18) in the same attack.',
                next: 's3_utd_both',
                logText: 'Sold Verón and signed 18-year-old Cristiano Ronaldo alongside Ronaldinho.'
              },
              {
                id: 'only_dinho',
                badge: 'DISCIPLINED SQUAD',
                title: 'Skip Cristiano Ronaldo & Sign Defender + Rooney Next Year',
                hint: 'Give Ronaldinho total freedom as the #10/LW superstar; Ronaldo goes elsewhere.',
                next: 's3_utd_solo',
                logText: 'Skipped Cristiano Ronaldo to keep wage balance; Arsenal/Chelsea chased CR7.'
              }
            ]
          },
          s2_ars: {
            kicker: 'STEP 2 / 3 — HIGHBURY BALANCE CHECK',
            question: 'Henry + Ronaldinho + Bergkamp are tearing teams apart in training! Bad news: paying Ronaldinho\'s fee strains Arsenal\'s cash reserve. How does Wenger handle 2004?',
            choices: [
              {
                id: 'ars_attack',
                badge: 'ALL-OUT INVINCIBLES',
                title: 'Keep All Stars & Play Ultra-Attacking 4-2-4',
                hint: 'Sacrifice squad depth on the bench to unleash maximum magic.',
                next: 's3_ars_magic',
                logText: 'Arsenal risked thin bench depth to start Henry, Bergkamp & Ronaldinho together.'
              },
              {
                id: 'ars_sell',
                badge: 'FINANCIAL REALITY',
                title: 'Sell Freddie Ljungberg Early to Fund Defense',
                hint: 'Protect long-term club finances for the Emirates move.',
                next: 's3_ars_balanced',
                logText: 'Sold Ljungberg to balance the Emirates Stadium debt.'
              }
            ]
          },
          s2_real: {
            kicker: 'STEP 2 / 3 — RETHINKING THE STRATEGY',
            question: 'Barcelona lifts off with Ronaldinho. Man United quickly signs 18-year-old Cristiano Ronaldo for £12M. How should Ferguson react to Mourinho arriving at Chelsea?',
            choices: [
              {
                id: 'real_youth',
                badge: 'LONG-TERM DYNASTY',
                title: 'Trust Teenage CR7 + Sign Wayne Rooney (2004)',
                hint: 'Accept 2 trophy-lean rebuilding years to build a monster 2007–2009 squad.',
                next: 's3_real_dynasty',
                logText: 'Committed to building a disciplined young core around Ronaldo and Rooney.'
              }
            ]
          },
          s3_utd_both: {
            kicker: 'STEP 3 / 3 — DRESSING ROOM & NIGHTLIFE (2006)',
            question: 'You have Ronaldinho AND Ronaldo! Good: absurd highlights. Bad: Roy Keane clashes with Ronaldinho over training intensity and both stars want the ball. How do you fix it?',
            choices: [
              {
                id: 'fix_tactical',
                badge: 'TACTICAL SHIFT',
                title: 'Move Ronaldinho Central Behind Ronaldo & Rooney',
                hint: 'Give Ronaldinho the #10 pocket with 2 workhorse midfielders behind him.',
                ending: {
                  headline: 'United\'s Samba-Galáctico Dynasty (2004–2008)',
                  verdictBadge: 'RIGHT CHOICE (WITH HEAVY WORK)',
                  trophies: '🏆 3x Premier League, 1x Champions League (2008), 1x FA Cup',
                  good: [
                    'Ronaldinho feeding peak Rooney & Ronaldo creates the most entertaining Premier League attack ever seen.',
                    'United dominates Chelsea in 2005–06 instead of waiting until 2007.',
                    'Ronaldinho captures the 2005 Ballon d\'Or in Manchester red.'
                  ],
                  bad: [
                    'Barcelona collapses in 2004–2006 without Ronaldinho—Messi\'s early career stalls until a massive Barça rebuild.',
                    'Heavy wage bill creates friction; Ferguson sells Ronaldinho to AC Milan by 2007 after lifestyle disagreements.',
                    'Midfield lacks defensive bite in big European away legs until Hargreaves/Carrick arrive.'
                  ],
                  rivals: 'Barcelona struggles behind Real Madrid\'s Galácticos. Chelsea wins fewer leagues as United splits titles with Arsenal.',
                  verdictExplain: 'Risky dressing-room balance, but moving Ronaldinho centrally turns it into a trophy-laden Right Choice before selling him near his 2007 peak.'
                }
              }
            ]
          },
          s3_utd_solo: {
            kicker: 'STEP 3 / 3 — THE 2006–2008 RECKONING',
            question: 'Ronaldinho shines for 3 years, BUT Arsenal signed Cristiano Ronaldo instead! Now Arsenal is dominating England with CR7 + Fabregas. What is United\'s response?',
            choices: [
              {
                id: 'utd_rebuild',
                badge: 'DOUBLE DOWN',
                title: 'Buy Carlos Tevez + Nani to Support Ronaldinho',
                hint: 'Reload around your Brazilian superstar at age 27.',
                ending: {
                  headline: 'Brilliant 2004–2006 Peak, Painful 2008–2013 Regret',
                  verdictBadge: 'BAD CHOICE LONG-TERM',
                  trophies: '🏆 2x Premier League (2004, 2006), Short-Lived UCL Run',
                  good: [
                    'Ronaldinho wins back-to-back PFA Player of the Year awards (2004–2005) and brings instant joy back to Old Trafford.',
                    'Van Nistelrooy breaks Premier League scoring records on Ronaldinho\'s no-look passes.'
                  ],
                  bad: [
                    'Passing on Cristiano Ronaldo hands Arsenal a generational superstar who enters his prime just as Ronaldinho\'s physical peak fades in 2008!',
                    'United misses out on the 2008 Champions League dynasty and watches Wenger lift Europe\'s biggest trophy.'
                  ],
                  rivals: 'Arsenal signs Cristiano Ronaldo in 2003, wins the 2006 Champions League, and rules England until Ronaldo moves to Real Madrid.',
                  verdictExplain: 'Bad Choice overall: trading 15 years of Cristiano Ronaldo\'s discipline for 3 peak years of Ronaldinho hurts Man United\'s dynasty.'
                }
              }
            ]
          },
          s3_ars_magic: {
            kicker: 'STEP 3 / 3 — PARIS 2006 CHAMPIONS LEAGUE',
            question: 'Arsenal reaches the 2006 Champions League Final against a weakened Barcelona! Lehman gets pressure early—do you attack from minute 1?',
            choices: [
              {
                id: 'ars_go',
                badge: 'UNLEASH HENRY & RONALDINHO',
                title: 'Press High & Attack Inside the First 20 Minutes',
                hint: 'Trust the magic of Henry + Ronaldinho + Fabregas.',
                ending: {
                  headline: 'Arsenal Wins the 2006 Champions League & Extends the Invincibles!',
                  verdictBadge: 'RIGHT CHOICE — HISTORIC MOVE',
                  trophies: '🏆 2x Premier League Invincibles, 1x UEFA Champions League (2006)',
                  good: [
                    'Henry and Ronaldinho create football art at Highbury, winning Arsenal\'s first-ever Champions League in Paris!',
                    'Thierry Henry stays longer at Arsenal instead of leaving for Barcelona in 2007.'
                  ],
                  bad: [
                    'Emirates Stadium debt tightens severely—Arsenal has zero budget for defensive depth from 2007–2010.',
                    'Burnout hits the thin squad hard during brutal winter Premier League schedules.'
                  ],
                  rivals: 'Manchester United and Barcelona both scramble; Chelsea dominates domestic cups while Arsenal claims European glory.',
                  verdictExplain: 'Right Choice for legacy: winning the 2006 UCL completely changes Arsenal\'s modern reputation forever.'
                }
              }
            ]
          },
          s3_ars_balanced: {
            kicker: 'STEP 3 / 3 — PROTECTING THE EMIRATES ERA',
            question: 'With defense stabilized, Ronaldinho becomes the focal point of the 2006 transition to the Emirates Stadium. Push for one more big striker?',
            choices: [
              {
                id: 'ars_vanpersie',
                badge: 'MENTOR VAN PERSIE',
                title: 'Pair Ronaldinho with Young Robin van Persie & Henry',
                hint: 'Create a sustainable creative bridge between eras.',
                ending: {
                  headline: 'Smooth Emirates Transition & Golden Playmaking Era',
                  verdictBadge: 'RIGHT CHOICE',
                  trophies: '🏆 2x Premier League, 2x FA Cup, UCL Finalists',
                  good: [
                    'Cesc Fàbregas and Van Persie learn directly beside Ronaldinho and Henry.',
                    'Emirates debt stays manageable thanks to commercial sponsorship spikes.'
                  ],
                  bad: [
                    'Selling Ljungberg sacrifices big-game defensive wing work-rate against Mourinho\'s Chelsea.',
                    'Ronaldinho slows down physically by 2008 while fans demand another big trophy.'
                  ],
                  rivals: 'Man United rebuilds with Rooney and Ronaldo, turning the late 2000s into a 3-way Premier League war.',
                  verdictExplain: 'Smart balanced management: maximizes Ronaldinho\'s genius without bankrupting Arsenal\'s stadium transition.'
                }
              }
            ]
          },
          s3_real_dynasty: {
            kicker: 'STEP 3 / 3 — VERDICT ON ORIGINAL HISTORY',
            question: 'You lived out the patience path. Looking back from 2008: Ronaldinho won 1 UCL at Barça, and you won with Ronaldo + Rooney.',
            choices: [
              {
                id: 'real_eval',
                badge: 'COMPARE TIMELINES',
                title: 'Lock In the 2008 Champions League Blueprint',
                hint: 'Compare real history against the Ronaldinho parallel universe.',
                ending: {
                  headline: 'Real History Check: Patience Paid Off Over 2003 Flash',
                  verdictBadge: 'RIGHT CHOICE TO WALK AWAY',
                  trophies: '🏆 3x Consecutive Premier Leagues, 2008 Champions League',
                  good: [
                    'Signing teenage Cristiano Ronaldo instead of Ronaldinho creates a disciplined 6-year powerhouse peaking in 2008.',
                    'Barcelona gets Ronaldinho to mentor Messi—football gets BOTH iconic dynasties.'
                  ],
                  bad: [
                    'Man United fans suffer watching Mourinho\'s Chelsea dominate 2004–2006 while United\'s young attackers mature.'
                  ],
                  rivals: 'Both Barcelona (2006 UCL) and Manchester United (2008 UCL) reach historic European peaks.',
                  verdictExplain: 'Comparing timelines proves walking away in 2003 accidentally set up one of the greatest long-term rebuilds in club history.'
                }
              }
            ]
          }
        }
      }
    },
    {
      id: 'cr7_arsenal_2003',
      shortTitle: 'CR7 Arsenal 2003',
      year: 2003,
      prob: '92% NEAR MISS',
      clubsMeta: 'Sporting CP ➔ Arsenal vs Man United',
      title: 'What if Arsenal signed Cristiano Ronaldo in 2003?',
      setupStory:
        'Late 2002 / early 2003: <b>Arsène Wenger</b> invites 17-year-old <b>Cristiano Ronaldo</b> and his mother Dolores to Arsenal\'s London Colney training ground and hands him a printed <span class="highlight">Arsenal #9 shirt</span>. Ronaldo wants to join! But Arsenal stalls on Sporting\'s £12M fee due to Emirates Stadium loans—and Man United swoops in.',
      explorer: {
        good: [
          'Henry + Ronaldo Front Two: Wenger builds an unreal pace-and-movement duo as he converts Ronaldo from winger to inside striker earlier.',
          'Invincibles Legacy Continues: Arsenal avoids the post-2006 trophy drought and dominates the 2006 UCL Final in Paris.',
          'Seamless Post-Henry Era: When Thierry Henry ages or leaves, 22-year-old Ronaldo takes the Arsenal crown immediately.'
        ],
        bad: [
          'Financial Pressure on Highbury: Paying £12M in 2003 forces Arsenal to skip José Antonio Reyes or delay Cesc Fàbregas\'s rapid promotion.',
          'Ego Tension With Seniors: Ronaldo\'s early step-overs and showboating annoyed tough veterans—Arsenal lacks Roy Keane to toughen him defensively unless Vieira steps in.',
          'Real Madrid Still Lurks: By 2009, Real Madrid still tries to buy Ronaldo for a world-record £80M—the question is whether Arsenal can resist the cash while paying stadium debt.'
        ],
        rivalRipple:
          'Without Cristiano Ronaldo, Sir Alex Ferguson frantically targets Arjen Robben or Joaquin in 2004 and relies way more heavily on Wayne Rooney. Chelsea\'s Mourinho era faces far fiercer competition from North London.',
        altClubNote:
          'Did Arsenal really fumble football\'s biggest bargain? Yes—£12M seemed pricey in 2003 only because of Emirates debt, yet selling just one fringe squad player would have covered it 5x over.',
        verdictCall: 'right',
        verdictTitle: 'ANALYST CALL: MASSIVE RIGHT CHOICE FOR ARSENAL (BIGGEST REGRET IN PL HISTORY)',
        verdictText:
          'This was 100% the RIGHT CHOICE Arsenal failed to pull the trigger on. Even if Real Madrid still bought him in 2009 for £80M, Arsenal gets 6 peak years alongside Henry & Fàbregas, wins the 2006 Champions League, and wipes out half their stadium debt in one transfer.'
      },
      branchTree: {
        startStep: 's1',
        steps: {
          s1: {
            kicker: 'STEP 1 / 3 — LONDON COLNEY OFFICE (2003)',
            question: 'Sporting demands £12M right now. Arsenal\'s board says Emirates debt comes first. What move does Wenger make?',
            choices: [
              {
                id: 'yes_ars',
                badge: 'YES — SIGN CR7 FOR £12M',
                title: 'Approve the £12M Fee & Hand Him #9',
                hint: 'Wenger overrides the cautious board and beats Man United to Lisbon.',
                next: 's2_ars_yes',
                logText: 'Arsenal found the £12M and beat Manchester United to Cristiano Ronaldo.'
              },
              {
                id: 'no_ars',
                badge: 'NO — STICK TO BUDGET',
                title: 'Wait Until Next Summer (Real History)',
                hint: 'Save the cash for Reyes in January—risk Sporting playing United...',
                next: 's2_ars_no',
                logText: 'Arsenal waited to save cash; Man United signed Ronaldo after one friendly match.'
              }
            ]
          },
          s2_ars_yes: {
            kicker: 'STEP 2 / 3 — FITTING INTO THE INVINCIBLES',
            question: 'Ronaldo joins the 2003/04 Invincibles! Good: blistering pace off the bench. Bad: Freddie Ljungberg and Robert Pires start every big match. How does Wenger develop Ronaldo?',
            choices: [
              {
                id: 'cr7_wing',
                badge: 'PURE WINGER',
                title: 'Rotate Behind Pires & Ljungberg Gradually',
                hint: 'Keep team chemistry intact for the unbeaten 2003/04 season.',
                next: 's3_ars_mature',
                logText: 'Kept the Invincibles intact while grooming Ronaldo as Pires\'s successor.'
              },
              {
                id: 'cr7_striker',
                badge: 'BOLD #9 PARTNER',
                title: 'Partner Ronaldo Straight Up Top Beside Henry',
                hint: 'Transition Bergkamp to super-sub earlier for pure vertical speed.',
                next: 's3_ars_duo',
                logText: 'Paired Henry and teenage Ronaldo in a terrifying twin-striker setup.'
              }
            ]
          },
          s2_ars_no: {
            kicker: 'STEP 2 / 3 — WATCHING UNITED CELEBRATE',
            question: 'Man United steals Ronaldo for £12.2M! Arsenal still goes unbeaten in 2003/04, but now United has Rooney & Ronaldo rising for 2007. How do you salvage Arsenal\'s future?',
            choices: [
              {
                id: 'ars_messi_try',
                badge: 'SCOUT LA MASIA',
                title: 'Go All-In on Fàbregas + Try Signing Young Messi/Piqué',
                hint: 'Lean completely into youth development at the Emirates.',
                next: 's3_ars_real',
                logText: 'Built around Fàbregas and Van Persie while watching Ronaldo star at United.'
              }
            ]
          },
          s3_ars_mature: {
            kicker: 'STEP 3 / 3 — REAL MADRID KNOCKS IN 2009',
            question: 'Arsenal won the 2006 Champions League with Ronaldo scoring in Paris! Now Real Madrid offers a world-record £85M in 2009. Keep or sell?',
            choices: [
              {
                id: 'keep_cr7',
                badge: 'BUILD EMIRATES AROUND HIM',
                title: 'Reject £85M & Make Ronaldo Captain Alongside Fàbregas',
                hint: 'Risk tighter transfer budgets in other positions to keep the Ballon d\'Or winner.',
                ending: {
                  headline: 'North London Dynasty: Arsenal\'s Golden 2004–2012 Era',
                  verdictBadge: 'RIGHT CHOICE — LANDMARK SIGNING',
                  trophies: '🏆 3x Premier League, 2x UEFA Champions League (2006, 2009)',
                  good: [
                    'Henry, Fàbregas, Van Persie, and Ballon d\'Or Ronaldo make Arsenal Europe\'s deadliest club.',
                    'Wenger never endures the painful 9-year trophy drought.'
                  ],
                  bad: [
                    'Extreme wage pressure forces Arsenal to sell senior midfielders early and rely on cheap defenders.',
                    'Ronaldo eventually demands a move to Spain by age 27 after hitting every English target.'
                  ],
                  rivals: 'Man United lacks its 2008 UCL catalyst and must spend heavily on Ribéry or Benzema. Chelsea shares titles evenly with Arsenal.',
                  verdictExplain: 'Signing Ronaldo in 2003 for £12M is an overwhelming Right Choice—it fixes Arsenal\'s European record and elevates the entire club.'
                }
              }
            ]
          },
          s3_ars_duo: {
            kicker: 'STEP 3 / 3 — MANAGING HENRY\'S & RONALDO\'S EGOS',
            question: 'Playing Ronaldo up top creates 50+ goals together, BUT Bergkamp is unhappy and Ronaldo takes free-kicks away from Henry. How do you manage it?',
            choices: [
              {
                id: 'split_roles',
                badge: 'SPLIT RESPONSIBILITIES',
                title: 'Henry Takes Left Free-Kicks, Ronaldo Attacks Far Post',
                hint: 'Channel their competitiveness into goals.',
                ending: {
                  headline: 'Lethal Twin Strikers Destroy Premier League Defenses',
                  verdictBadge: 'RIGHT CHOICE',
                  trophies: '🏆 2x Premier League, 2006 UEFA Champions League',
                  good: [
                    'Ronaldo scores 25+ Premier League goals by age 21 with Henry feeding inside channels.',
                    'Arsenal blows away Real Madrid and Barcelona on the 2006 European run.'
                  ],
                  bad: [
                    'Dennis Bergkamp retires a year early due to reduced minutes.',
                    'Dressing room friction rises whenever Ronaldo prioritizes personal goal tallies over passing.'
                  ],
                  rivals: 'Sir Alex Ferguson pivots early to signing Arjen Robben and Fernando Torres, creating chaotic title races.',
                  verdictExplain: 'Despite minor ego friction, the goal return makes partnering CR7 and Henry an iconic Right Choice.'
                }
              }
            ]
          },
          s3_ars_real: {
            kicker: 'STEP 3 / 3 — HARSH REALITY CHECK',
            question: 'You stayed within budget, built Emirates Stadium, and played gorgeous football—while United ruled Europe. Verdict?',
            choices: [
              {
                id: 'lock_real',
                badge: 'CONCLUDE TIMELINE',
                title: 'Accept the Cost of Missing £12M CR7',
                hint: 'See the true comparison.',
                ending: {
                  headline: 'The £12M That Cost Arsenal Multiple Champions Leagues',
                  verdictBadge: 'BAD CHOICE TO HESITATE',
                  trophies: '🏆 1x Invincibles PL (2004), Long Trophy Drought Later',
                  good: [
                    'Arsenal stayed financially safe during stadium construction without debt crisis.'
                  ],
                  bad: [
                    'Passing on a £12M generational superstar when he was literally holding your #9 shirt remains one of football\'s costliest missed opportunities.'
                  ],
                  rivals: 'Man United became Ballon d\'Or champions in 2008 and sold Ronaldo for £80M profit in 2009.',
                  verdictExplain: 'Hesitating over £12M was a Bad Choice—the stadium debt would have been eased, not worsened, by having football\'s biggest asset.'
                }
              }
            ]
          }
        }
      }
    },
    {
      id: 'neymar_barca_2017',
      shortTitle: 'Neymar Stays Barça',
      year: 2017,
      prob: '95% ALTERNATE REALITY',
      clubsMeta: 'Barcelona (MSN) vs PSG €222M',
      title: 'What if Neymar never left Barcelona for PSG in 2017?',
      setupStory:
        'August 2017: PSG activates Neymar\'s unthinkable <span class="highlight">€222M buyout clause</span>. Neymar feels ready to step out of Messi\'s shadow and chase the Ballon d\'Or in Paris, while Piqué famously posts <i>"Se queda"</i> and Messi begs him to stay so he can pass him the Barça crown.',
      explorer: {
        good: [
          'Barça Avoids the €400M Panic Disaster: No Coutinho, no €140M Dembélé, no Griezmann—Barcelona never suffers its catastrophic 2020 financial bankruptcy!',
          'MSN Rules Europe Until 2021: Liverpool\'s Anfield comeback (2019) and Rome (2018) almost certainly don\'t happen with Neymar stretching defenses.',
          'Messi Never Leaves in 2021: With finances stable and MSN winning titles, Messi retires as a one-club Barcelona legend.'
        ],
        bad: [
          'Neymar\'s Ballon d\'Or Dilemma: Even when Neymar plays better, Messi scores 45+ goals a season and gets the main headlines—Neymar stays "#2 in fame".',
          'Aging Midfield Problem Still Exists: Iniesta and Busquets still age, meaning Barça still needs to refresh midfield legs carefully.',
          'Delayed La Masia Breakthrough? Keeping Neymar + Messi + Suárez healthy until 2021 might delay minutes for young wingers like Ansu Fati or early Lamine Yamal.'
        ],
        rivalRipple:
          'Without Neymar, PSG has €222M burning a hole in its pocket and signs Kylian Mbappé + Alexis Sánchez or Coutinho instead. Liverpool still buys Virgil van Dijk (no Coutinho £142M windfall, so Liverpool takes 1 year longer to afford Alisson!).',
        altClubNote:
          'Was PSG a mistake for Neymar? Nearly every football analyst agrees: at PSG, Ligue 1 injuries and unbalanced midfield recruitment hurt his Ballon d\'Or chances far more than playing beside Messi ever did.',
        verdictCall: 'right',
        verdictTitle: 'ANALYST CALL: STAYING AT BARCELONA WAS 100% THE RIGHT CHOICE',
        verdictText:
          'Leaving MSN was one of the rare lose-lose-lose transfers in history: Barcelona went bankrupt panic-buying replacements, PSG didn\'t win the Champions League, and Neymar never won a Ballon d\'Or. Staying with Messi until 2020 was clearly the smarter career move.'
      },
      branchTree: {
        startStep: 's1',
        steps: {
          s1: {
            kicker: 'STEP 1 / 3 — PIQUÉ\'S "SE QUEDA" MOMENT (AUGUST 2017)',
            question: 'PSG\'s €222M transfer offer sits on the table. Messi tells Neymar: "Stay and I will help you win the Ballon d\'Or." What does Neymar do?',
            choices: [
              {
                id: 'stay_msn',
                badge: 'YES — STAY AT BARCELONA',
                title: 'Reject PSG & Sign New Contract at Camp Nou',
                hint: 'Keep the MSN trio alive and spare Barça the €400M panic market.',
                next: 's2_stay',
                logText: 'Neymar tore up PSG\'s €222M offer and committed to MSN at Barcelona.'
              },
              {
                id: 'go_psg',
                badge: 'NO — TAKE THE €222M TO PARIS',
                title: 'Trigger the PSG Move (Real History / Alternate Tactics)',
                hint: 'Take the #1 throne in Paris alongside 18-year-old Mbappé.',
                next: 's2_psg',
                logText: 'Neymar completed the €222M world-record switch to PSG.'
              }
            ]
          },
          s2_stay: {
            kicker: 'STEP 2 / 3 — USING BARÇA\'S SAVED BUDGET WISELY',
            question: 'Because Neymar stayed, Barça didn\'t waste €350M on Coutinho/Dembélé/Griezmann. Good: healthy finances! What does Barça upgrade instead?',
            choices: [
              {
                id: 'buy_mid',
                badge: 'SMART REBUILD',
                title: 'Sign Frenkie de Jong + Rodri / Bernardo for Midfield',
                hint: 'Reload behind MSN as Iniesta ages.',
                next: 's3_dynasty',
                logText: 'Invested saved funds into elite young midfielders behind MSN.'
              },
              {
                id: 'buy_def',
                badge: 'DEFENSIVE WALL',
                title: 'Sign Virgil van Dijk Before Liverpool Can!',
                hint: 'Fix Camp Nou\'s biggest weakness in knockout away games.',
                next: 's3_wall',
                logText: 'Hijacked Virgil van Dijk to lock down Barcelona\'s defense.'
              }
            ]
          },
          s2_psg: {
            kicker: 'STEP 2 / 3 — SURVIVING LIGUE 1 & UCL KNOCKOUTS',
            question: 'Neymar is dazzling in Paris—BUT brutal tackles in Ligue 1 risk breaking his metatarsal before March Champions League ties! How does Tuchel protect him?',
            choices: [
              {
                id: 'psg_bubble',
                badge: 'LOAD MANAGEMENT',
                title: 'Rest Neymar in Minor League Games & Build Balanced Midfield',
                hint: 'Save Neymar\'s legs strictly for Champions League nights.',
                next: 's3_psg_ucl',
                logText: 'Managed Neymar\'s minutes strictly for European knockout fitness.'
              }
            ]
          },
          s3_dynasty: {
            kicker: 'STEP 3 / 3 — 2019 CHAMPIONS LEAGUE RUN',
            question: 'Barcelona reaches Anfield in the 2019 Semi-Finals with Neymar + Messi + a fresh midfield. How do you approach the second leg?',
            choices: [
              {
                id: 'kill_game',
                badge: 'COUNTER WITH NEYMAR SPEED',
                title: 'Use Neymar\'s Pace Behind Trent & Robertson',
                hint: 'Punish Liverpool\'s high line for 1 away goal to kill the tie.',
                ending: {
                  headline: 'MSN Wins 2019 Champions League & Saves Barcelona From Bankruptcy',
                  verdictBadge: 'RIGHT CHOICE — MASTERSTROKE',
                  trophies: '🏆 2018 & 2019 Champions League, 4x La Liga',
                  good: [
                    'Neymar nets the decisive counter-attack goal at Anfield and stars in the Madrid final—winning the 2019 Ballon d\'Or.',
                    'Barcelona avoids €1B debt, never loses Messi in tears in 2021, and dominates Spain.'
                  ],
                  bad: [
                    'Liverpool takes an extra season to fund Alisson without Coutinho money.',
                    'Suárez\'s declining knees force painful striker rotation by 2020.'
                  ],
                  rivals: 'Real Madrid faces brutal domestic resistance; PSG misses out on forming MNM and pivots toward Premier League stars.',
                  verdictExplain: 'By far the Right Choice—both Neymar\'s legacy and Barcelona\'s financial survival were transformed by staying.'
                }
              }
            ]
          },
          s3_wall: {
            kicker: 'STEP 3 / 3 — AN UNSTOPPABLE BACKLINE + MSN',
            question: 'Van Dijk anchors Piqué while MSN scores 100+ goals a year. One catch: how do you keep Suárez happy when rotating?',
            choices: [
              {
                id: 'rotate_ms',
                badge: 'MODERN ROTATION',
                title: 'Share Minutes Smoothly Across La Liga & UCL',
                hint: 'Keep veterans fresh for April & May.',
                ending: {
                  headline: 'The Balanced Treble Machine (MSN + Van Dijk)',
                  verdictBadge: 'RIGHT CHOICE',
                  trophies: '🏆 2019 Champions League Treble, Unbeaten La Liga Seasons',
                  good: [
                    'Combines MSN\'s magic with rock-solid set-piece defending—zero historic comebacks suffered.',
                    'Lionel Messi retires peacefully in Barcelona red and blue.'
                  ],
                  bad: [
                    'Less room for La Masia academy strikers between 2018 and 2021.',
                    'Wages for four megastars remain high despite zero transfer panic.'
                  ],
                  rivals: 'Liverpool fails to solve their defensive leak until 2020 without Van Dijk.',
                  verdictExplain: 'Fixing Barcelona\'s defense instead of wasting €280M on Coutinho/Dembélé makes this an all-time Right Choice.'
                }
              }
            ]
          },
          s3_psg_ucl: {
            kicker: 'STEP 3 / 3 — LISBON 2020 UCL FINAL VS BAYERN',
            question: 'Neymar stayed injury-free all season! Now PSG faces Bayern Munich in the 2020 UCL Final. One mistake separates glory from heartbreak:',
            choices: [
              {
                id: 'psg_clinical',
                badge: 'FINISH THE CHANCES',
                title: 'Play Through-Balls Into Mbappé & Stay Compact',
                hint: 'Respect Bayern\'s high press and strike cleanly.',
                ending: {
                  headline: 'Neymar Delivers PSG\'s First-Ever Champions League in 2020',
                  verdictBadge: 'RISKY GAMBLE PAID OFF',
                  trophies: '🏆 2020 Champions League, Ballon d\'Or Contender',
                  good: [
                    'Staying healthy unlocks Neymar\'s absolute best version as PSG\'s undisputed king.',
                    'Validates leaving Barcelona if (and only if) he lifts Europe\'s biggest trophy.'
                  ],
                  bad: [
                    'Still destroys Barcelona\'s short-term finances via their panic spending.',
                    'Ligue 1 competitiveness remains lower than La Liga week-in, week-out.'
                  ],
                  rivals: 'Bayern Munich misses their 2020 Sextuple; Barcelona still enters crisis.',
                  verdictExplain: 'Leaving Barça only works if PSG manages Neymar\'s fitness better—otherwise staying in Spain was still vastly superior.'
                }
              }
            ]
          }
        }
      }
    },
    {
      id: 'messi_mancity_2020',
      shortTitle: 'Messi Man City',
      year: 2020,
      prob: '80% NEAR MISS',
      clubsMeta: 'Barcelona ➔ Manchester City (Pep)',
      title: 'What if Lionel Messi joined Manchester City in 2020?',
      setupStory:
        'August 2020: After the 8-2 loss to Bayern Munich, <b>Lionel Messi</b> sends his explosive <span class="highlight">burofax</span> demanding a free exit from Barcelona. Pep Guardiola holds direct talks with Messi, and Manchester City prepares a historic contract—before La Liga and Bartomeu enforce a €700M legal blockade.',
      explorer: {
        good: [
          'Pep + Messi Reunited in Prime De Bruyne Era: False-9 Messi fed by Kevin De Bruyne, David Silva/Foden, and Sterling destroys Premier League low blocks.',
          'Early UCL Crown: Delivers Manchester City\'s first Champions League in 2021 (no Chelsea final defeat in Porto!).',
          'Silences Every "Rainy Night in England" Critic: Messi dominates the world\'s most physical league at age 33–36.'
        ],
        bad: [
          'Pressing Vulnerability in Big Games: At 33+, Messi doesn\'t press like Gabriel Jesus or Julian Alvarez—forcing De Bruyne, Rodri, and Bernardo to run 20% extra.',
          'Blocks Erling Haaland & Phil Foden Roles: If Messi arrives on huge wages through 2023, Man City likely does NOT sign Erling Haaland in 2022!',
          'Barcelona\'s Collapse Happens 1 Year Earlier: Leaving in 2020 leaves Koeman\'s squad completely rudderless with zero farewell.'
        ],
        rivalRipple:
          'PSG misses out on Messi in 2021 and either throws astronomical money at Cristiano Ronaldo or builds purely around Mbappé + Neymar. Liverpool and Chelsea face a much tougher Premier League puzzle.',
        altClubNote:
          'Was City better than PSG for Messi? Night-and-day YES—playing under Guardiola in an organized positional system suits Messi infinitely better than PSG\'s chaotic top-heavy trio.',
        verdictCall: 'right',
        verdictTitle: 'ANALYST CALL: RIGHT CHOICE FOOTBALL-WISE (BUT MIGHT COST CITY HAALAND)',
        verdictText:
          'From 2020–2023, Pep + Messi is pure tactical perfection and fixes City\'s Champions League hurdle immediately. The one hidden cost: City\'s wage bill probably prevents signing Haaland in 2022, leaving Real Madrid to scoop Haaland up.'
      },
      branchTree: {
        startStep: 's1',
        steps: {
          s1: {
            kicker: 'STEP 1 / 3 — THE BUROFAX SUMMER (AUGUST 2020)',
            question: 'Bartomeu threatens court over the €700M clause. Man City can pay a €100M settlement fee + Gabriel Jesus to force the deal through. Do you trigger it?',
            choices: [
              {
                id: 'yes_city',
                badge: 'YES — SIGN MESSI NOW',
                title: 'Pay Settlement & Reunite Messi With Pep',
                hint: 'Bring Messi into Manchester City alongside Kevin De Bruyne.',
                next: 's2_city',
                logText: 'Manchester City agreed a compromise fee and unveiled Messi in sky blue.'
              },
              {
                id: 'wait_2021',
                badge: 'WAIT — FREE AGENT 2021',
                title: 'Wait One Year & Sign Him Free (Then Choose City vs PSG)',
                hint: 'Save €100M transfer fee, risk emotional Barça chaos.',
                next: 's2_wait',
                logText: 'City waited until 2021; Messi left Barcelona on a free transfer.'
              }
            ]
          },
          s2_city: {
            kicker: 'STEP 2 / 3 — GUARDIOLA\'S TACTICAL PUZZLE',
            question: 'Messi + De Bruyne are unplayable with the ball! Bad news: against Klopp\'s Liverpool pressing, City\'s front line looks slow out of possession. How does Pep adjust?',
            choices: [
              {
                id: 'pep_control',
                badge: '80% POSSESSION CONTROL',
                title: 'Start Bernardo + Foden to Run Nonstop For Messi',
                hint: 'Drop a traditional #9 and smother opponents with technical runners.',
                next: 's3_ucl21',
                logText: 'Surrounded False-9 Messi with Bernardo, Foden and Rodri\'s engine.'
              },
              {
                id: 'pep_haaland',
                badge: '2022 MEGA GAMBLE',
                title: 'Sell Sterling & Mahrez to Still Buy Haaland in 2022',
                hint: 'Attempt the outrageous Messi + De Bruyne + Haaland trio.',
                next: 's3_haaland_trio',
                logText: 'Cleared wing wages so City could pair Messi with Erling Haaland.'
              }
            ]
          },
          s2_wait: {
            kicker: 'STEP 2 / 3 — AUGUST 2021 DECISION',
            question: 'Messi is suddenly free! City just signed Jack Grealish for £100M yesterday. Do you still hijack Messi ahead of PSG?',
            choices: [
              {
                id: 'still_city',
                badge: 'HIJACK AHEAD OF PSG',
                title: 'Cancel Other Targets & Bring Messi to Pep',
                hint: 'Choose tactical harmony over PSG\'s marketing.',
                next: 's3_ucl21',
                logText: 'City snatched Messi ahead of PSG on a free transfer.'
              }
            ]
          },
          s3_ucl21: {
            kicker: 'STEP 3 / 3 — 2021 CHAMPIONS LEAGUE FINAL',
            question: 'Man City reaches the 2021 UCL Final vs Tuchel\'s Chelsea. With Messi in the false-9, does Pep avoid overthinking?',
            choices: [
              {
                id: 'play_rodri',
                badge: 'PLAY RODRI + MESSI',
                title: 'Trust Natural Balance & Let Messi Unlock Chelsea',
                hint: 'Simple, deadly football.',
                ending: {
                  headline: 'Pep & Messi Conquer England & Win City\'s First UCL in 2021!',
                  verdictBadge: 'RIGHT CHOICE — TACTICAL HEAVEN',
                  trophies: '🏆 3x Premier League, 2021 & 2023 Champions League',
                  good: [
                    'Messi + De Bruyne produces historic Premier League assist and chance creation numbers.',
                    'Messi enters World Cup 2022 razor-sharp under Guardiola rather than frustrated in Paris.'
                  ],
                  bad: [
                    'City doesn\'t afford Erling Haaland in 2022—allowing Real Madrid to sign Haaland instead!',
                    'Phil Foden takes longer to get central #10 minutes.'
                  ],
                  rivals: 'Real Madrid pairs Haaland with Vinícius; PSG fails to stay globally relevant outside Mbappé.',
                  verdictExplain: 'Undoubtedly the Right Choice compared to PSG—Messi under Guardiola at age 33 was peak tactical poetry.'
                }
              }
            ]
          },
          s3_haaland_trio: {
            kicker: 'STEP 3 / 3 — MESSI + DE BRUYNE FEEDING HAALAND',
            question: 'You pulled off the unthinkable: Messi + De Bruyne behind Haaland. One risk: zero pure touchline wingers. How do you unlock parked buses?',
            choices: [
              {
                id: 'overlapping_backs',
                badge: 'FULLBACK WIDTH',
                title: 'Push Cancelo & Walker Wide to Stretch Lines',
                hint: 'Leave a 3-man Rodri/Stones box behind.',
                ending: {
                  headline: 'Haaland Scores 50+ Goals in One Season Fed by Messi & KDB!',
                  verdictBadge: 'RIGHT CHOICE — VIDEO GAME FOOTBALL',
                  trophies: '🏆 2023 Historic Treble + All Scoring Records Shattered',
                  good: [
                    'Haaland\'s runs plus Messi\'s disguised through-balls break English football completely.',
                    'Wins 2023 Treble cleanly with zero weakness in central areas.'
                  ],
                  bad: [
                    'Thin winger bench after selling Sterling & Mahrez leaves City vulnerable on wide counter-attacks.',
                    'Wage bill triggers intense Premier League scrutiny.'
                  ],
                  rivals: 'Arsenal and Liverpool fall miles behind on goal difference.',
                  verdictExplain: 'Sacrificing Sterling/Mahrez to unite Messi and Haaland under Pep works brilliantly for a historic Treble.'
                }
              }
            ]
          }
        }
      }
    },
    {
      id: 'haaland_manutd_2020',
      shortTitle: 'Haaland Man Utd',
      year: 2020,
      prob: '85% NEAR MISS',
      clubsMeta: 'RB Salzburg ➔ Man United vs Dortmund',
      title: 'What if Erling Haaland joined Manchester United in 2020?',
      setupStory:
        'December 2019: <b>Ole Gunnar Solskjær</b>—who discovered and coached teenage Erling Haaland at Molde—flies to Salzburg to close a €20M transfer. Haaland wants to reunite with Ole. But Ed Woodward refuses Mino Raiola\'s €65M buyout release clause, and Haaland joins Dortmund instead.',
      explorer: {
        good: [
          'Instant #9 Fix: United pairs Bruno Fernandes + Marcus Rashford with a true ruthless 30-goal striker from day one in January 2020.',
          'Stops Man City\'s 2023 Treble: Haaland wears red instead of sky blue, stripping Pep Guardiola of his goal machine.',
          'Saves Solskjær\'s Era: With Haaland burying half-chances, United lifts the 2021 Europa League and challenges City in 2021–22.'
        ],
        bad: [
          'The Buyout Clause Trap: To sign Haaland in 2020, United HAD to accept a release clause—meaning Real Madrid or Man City might trigger it cleanly in 2022 or 2023 anyway!',
          'No Cristiano Ronaldo 2021 Return: With Haaland leading the line, United never re-signs Ronaldo in 2021.',
          'Dressing Room & Agent Tension: Mino Raiola (already feuding with United over Paul Pogba) gains massive leverage inside Carrington.'
        ],
        rivalRipple:
          'Borussia Dortmund misses out on Haaland and struggles behind Bayern Munich; later in 2022, Man City either chases Harry Kane or Darwin Núñez instead of Haaland.',
        altClubNote:
          'Even if Haaland only stayed 3 years before a buyout clause activated, getting €20M → 90 goals → €75M+ profit was a massive win—Woodward refusing the clause was pure stubbornness.',
        verdictCall: 'right',
        verdictTitle: 'ANALYST CALL: RIGHT CHOICE — REFUSING THE CLAUSE WAS A HUGE BLUNDER',
        verdictText:
          'Saying YES to the release clause was obviously the Right Choice. Even if Haaland stayed just 2.5 seasons like at Dortmund, United gets elite goals, wins trophies under Solskjær, and still sells him at a massive profit instead of watching him break records for their loudest city rival.'
      },
      branchTree: {
        startStep: 's1',
        steps: {
          s1: {
            kicker: 'STEP 1 / 3 — SALZBURG MEETING (DEC 2019)',
            question: 'Haaland agrees to join Solskjær for €20M ONLY if United includes a €65M exit release clause active from 2022. What does United decide?',
            choices: [
              {
                id: 'yes_clause',
                badge: 'YES — SIGN HAALAND WITH CLAUSE',
                title: 'Swallow Pride & Accept the Release Clause',
                hint: 'Reunite Haaland with Solskjær alongside Bruno Fernandes in Jan 2020.',
                next: 's2_utd',
                logText: 'United accepted the release clause and signed Erling Haaland in Jan 2020.'
              },
              {
                id: 'no_clause',
                badge: 'NO — REJECT CLAUSE (REAL HISTORY)',
                title: 'Refuse Agent Demands & Lose Him to Dortmund',
                hint: 'Protect club pride—watch him go elsewhere.',
                next: 's2_miss',
                logText: 'Ed Woodward walked away; Haaland signed for Borussia Dortmund.'
              }
            ]
          },
          s2_utd: {
            kicker: 'STEP 2 / 3 — SUMMER 2021 CROSSROADS',
            question: 'Haaland + Bruno just won the 2021 Europa League! Suddenly Juventus offers Cristiano Ronaldo back to United on deadline day. What do you do?',
            choices: [
              {
                id: 'build_haaland',
                badge: 'PROTECT THE PROJECT',
                title: 'Say NO to Ronaldo Return & Buy Elite DM (Rice/Tchouaméni)',
                hint: 'Keep Haaland happy as the sole #9 focal point.',
                next: 's3_title',
                logText: 'Passed on Ronaldo and fixed United\'s holding midfield behind Haaland.'
              },
              {
                id: 'sign_cr7_anyway',
                badge: 'COMMERCIAL OVERLOAD',
                title: 'Sign Ronaldo Anyway Alongside Haaland',
                hint: 'Two penalty-box #9s competing for the same space...',
                next: 's3_clash',
                logText: 'Signed Cristiano Ronaldo anyway, forcing Haaland to share #9 touches.'
              }
            ]
          },
          s2_miss: {
            kicker: 'STEP 2 / 3 — WATCHING RIVALS FEAST',
            question: 'Dortmund scores nonstop with Haaland, and Man City lines up to buy him in 2022. Verdict on walking away?',
            choices: [
              {
                id: 'miss_eval',
                badge: 'CHECK IMPACT',
                title: 'Measure the Cost of Woodward\'s Pride',
                hint: 'See the ripple effect.',
                ending: {
                  headline: 'Club Pride Cost United Football\'s Premier #9',
                  verdictBadge: 'BAD CHOICE TO WALK AWAY',
                  trophies: '⚠️ Trophy Drought Continues Until Rebuild',
                  good: [
                    'Protected United\'s internal policy against player buyout clauses.'
                  ],
                  bad: [
                    'Spent €85M+ later on inconsistent strikers while Haaland won the Treble across town at Manchester City.'
                  ],
                  rivals: 'Man City built an unstoppable Treble machine around Haaland.',
                  verdictExplain: 'Bad Choice in real life: football is won on the pitch, not in release-clause pride battles.'
                }
              }
            ]
          },
          s3_title: {
            kicker: 'STEP 3 / 3 — THE 2022 CLAUSE ACTIVATES!',
            question: 'June 2022: Real Madrid & City eye the €65M clause, BUT Haaland loves winning under Solskjær with an elite midfield! Offer a record new deal?',
            choices: [
              {
                id: 'extend_haaland',
                badge: 'REMOVE CLAUSE VIA EXTENSION',
                title: 'Make Haaland Top Earner & Challenge City',
                hint: 'Turn Solskjær\'s dream into a long-term empire.',
                ending: {
                  headline: 'Haaland Stays Red & Stops Man City\'s Treble!',
                  verdictBadge: 'RIGHT CHOICE — GAME CHANGER',
                  trophies: '🏆 2021 Europa League, 2023 Premier League Title Challenge',
                  good: [
                    'Bruno + Haaland becomes the Premier League\'s deadliest partnership.',
                    'Man City never completes the 2023 Treble without Haaland.'
                  ],
                  bad: [
                    'Wages rise steeply, leaving less margin for defensive squad errors.',
                    'Real Madrid still tries aggressively every summer from 2024 onward.'
                  ],
                  rivals: 'Man City pivots toward Harry Kane or sticks with a strikerless system.',
                  verdictExplain: 'Saying yes to the 2020 deal and smartly upgrading midfield in 2021 proves 100% the Right Choice.'
                }
              }
            ]
          },
          s3_clash: {
            kicker: 'STEP 3 / 3 — TOO MANY #9s',
            question: 'Haaland grows frustrated sharing shots and free-kicks while pressing collapses. In June 2022 he triggers his exit clause immediately!',
            choices: [
              {
                id: 'sell_early',
                badge: 'ACCEPT EXIT',
                title: 'Watch Haaland Leave for Real Madrid in 2022',
                hint: 'See the tactical lesson.',
                ending: {
                  headline: 'Great 2020–21 Spark, Ruined by Signing Ronaldo Over Balance',
                  verdictBadge: 'BAD FOLLOW-UP DECISION',
                  trophies: '🏆 2021 Europa League Only',
                  good: [
                    'Haaland gave United 60 goals in 2 years and a €45M profit on exit.'
                  ],
                  bad: [
                    'Destroying tactical balance to sign Ronaldo drove Haaland straight out the door the moment his clause unlocked.'
                  ],
                  rivals: 'Real Madrid laughs all the way to multiple Champions Leagues with Haaland.',
                  verdictExplain: 'Buying Haaland was Right, but prioritizing nostalgia over squad balance ruined the long-term win.'
                }
              }
            ]
          }
        }
      }
    },
    {
      id: 'gerrard_chelsea_2005',
      shortTitle: 'Gerrard Chelsea',
      year: 2005,
      prob: '95% NEAR MISS',
      clubsMeta: 'Liverpool ➔ Mourinho\'s Chelsea',
      title: 'What if Steven Gerrard joined Chelsea in 2005?',
      setupStory:
        'July 2005: Just six weeks after lifting the Champions League in Istanbul, <b>Steven Gerrard</b> hands in a transfer request to join José Mourinho\'s Chelsea for £32M. Furious Liverpool fans burn shirts outside Anfield. After 24 sleepless hours, Gerrard dramatically U-turns and stays.',
      explorer: {
        good: [
          'Unstoppable Midfield Trio: Gerrard + Frank Lampard + Claude Makélélé under Mourinho dominates England physically and technically.',
          'Premier League Medals Guaranteed: Gerrard finally wins the elusive English league title multiple times (2006, 2010).',
          'European Powerhouse: Chelsea likely avoids losing the 2008 Moscow UCL Final to Manchester United.'
        ],
        bad: [
          'Destroys His Immortal Anfield Legacy: Leaving right after Istanbul turns Gerrard into a mercenary in Liverpool eyes—never becoming Liverpool\'s greatest hometown icon.',
          'The England Tactical Clash Repeated at Club Level: Just like with England, Gerrard and Lampard both want to crash the box—Michael Ballack or Essien\'s balance gets squeezed.',
          'Liverpool Collapse Risk: Without Gerrard driving Istanbul-style rescues (2006 FA Cup, 2008/09 title race), Rafael Benítez\'s Liverpool drops out of the top tier fast.'
        ],
        rivalRipple:
          'Liverpool takes £32M and tries signing Simão or Joaquin, slipping behind Arsenal and Man United. Chelsea\'s dominance makes it almost impossible for Man United to win 3 straight titles (2007–2009).',
        altClubNote:
          'Right choice vs Bad choice? For trophy count: Chelsea wins. For football soul, immortal legend status, and respect: staying at Liverpool was priceless even without the Premier League medal.',
        verdictCall: 'bad',
        verdictTitle: 'ANALYST CALL: RIGHT FOR MEDALS, BAD CHOICE FOR IMMORTAL LEGACY',
        verdictText:
          'Football isn\'t just a spreadsheet of medals. Going to Chelsea wins Gerrard 2–3 Premier Leagues, yes—but staying at Liverpool made him an eternal one-club legend instead of another cog in Abramovich\'s rotating machine.'
      },
      branchTree: {
        startStep: 's1',
        steps: {
          s1: {
            kicker: 'STEP 1 / 3 — JULY 2005 DECISION',
            question: 'Chelsea puts £32M on Liverpool\'s desk and Mourinho calls Gerrard daily. What does Stevie G do?',
            choices: [
              {
                id: 'yes_che',
                badge: 'YES — JOIN MOURINHO\'S CHELSEA',
                title: 'Sign for Chelsea & Chase Premier League Glory',
                hint: 'Leave Anfield after Istanbul for Stamford Bridge.',
                next: 's2_che',
                logText: 'Gerrard stunned England by joining José Mourinho\'s Chelsea for £32M.'
              },
              {
                id: 'stay_liv',
                badge: 'NO — STAY LOYAL TO LIVERPOOL',
                title: 'Tear Up Request & Stay Anfield Captain',
                hint: 'Loyalty over guaranteed medals.',
                next: 's2_liv',
                logText: 'Gerrard turned down Chelsea to remain Liverpool\'s heartbeat.'
              }
            ]
          },
          s2_che: {
            kicker: 'STEP 2 / 3 — MAKING GERRARD + LAMPARD WORK',
            question: 'Both Gerrard and Lampard surge forward into the box! Opponents counter through empty space behind. How does Mourinho fix it?',
            choices: [
              {
                id: 'che_diamond',
                badge: 'CHELSEA DIAMOND',
                title: 'Play Gerrard Right-Midfield Diamond Engine + Lampard #10',
                hint: 'Use Makelele + Essien behind both English stars.',
                next: 's3_moscow',
                logText: 'Mourinho structured a disciplined midfield diamond around Gerrard & Lampard.'
              }
            ]
          },
          s2_liv: {
            kicker: 'STEP 2 / 3 — CARRYING LIVERPOOL ALONE',
            question: 'You stayed at Anfield! In 2007/08 Fernando Torres arrives. Can you finally crack Man United & Chelsea?',
            choices: [
              {
                id: 'liv_push',
                badge: 'CAPTAIN FANTASTIC',
                title: 'Unleash Peak Gerrard Behind Torres (2008/09)',
                hint: 'Push Liverpool to 86 points—one step from glory.',
                next: 's3_liv_soul',
                logText: 'Forged the legendary Gerrard-Torres partnership at Anfield.'
              }
            ]
          },
          s3_moscow: {
            kicker: 'STEP 3 / 3 — 2008 CHAMPIONS LEAGUE FINAL',
            question: 'Chelsea reaches Moscow 2008 against Cristiano Ronaldo\'s Man United. Penalties or normal time victory?',
            choices: [
              {
                id: 'che_win',
                badge: 'FINISH IN 90 MINS',
                title: 'Unleash Gerrard From 25 Yards & Win Before Penalties',
                hint: 'Avoid John Terry\'s Moscow heartbreak.',
                ending: {
                  headline: 'Gerrard Wins Multiple Titles & 2008 UCL—But Anfield Never Forgives',
                  verdictBadge: 'RISKY TRADE-OFF (MEDALS VS SOUL)',
                  trophies: '🏆 3x Premier League, 2008 Champions League',
                  good: [
                    'Gerrard checks every domestic trophy off his list alongside Drogba, Terry, and Lampard.',
                    'Chelsea becomes England\'s undisputed powerhouse of the 2000s.'
                  ],
                  bad: [
                    'Anfield statue legacy vanishes—Liverpool fans view him as having abandoned the club weeks after Istanbul.',
                    'Michael Ballack never becomes a Chelsea cult hero.'
                  ],
                  rivals: 'Liverpool slips out of Champions League contention for half a decade; Man United loses the 2008 Moscow crown.',
                  verdictExplain: 'Trophy cabinet gets fuller, but sacrificing hometown immortality makes many fans feel staying was better.'
                }
              }
            ]
          },
          s3_liv_soul: {
            kicker: 'STEP 3 / 3 — THE LEGACY QUESTION',
            question: 'You lifted the 2006 FA Cup and stood shoulder-to-shoulder with Anfield through thick and thin. Worth passing on Chelsea?',
            choices: [
              {
                id: 'soul_lock',
                badge: 'IMMORTAL CAPTAIN',
                title: 'Accept Zero Premier League Medals for Eternal Respect',
                hint: 'Compare trophies vs legacy.',
                ending: {
                  headline: 'Zero Premier Leagues—100% Immortal Anfield Legend',
                  verdictBadge: 'RIGHT CHOICE FOR LEGACY',
                  trophies: '🏆 2005 UCL, 2006 FA Cup, Eternal One-Club Status',
                  good: [
                    'Became one of football\'s purest loyalty icons—a priceless status money cannot buy.'
                  ],
                  bad: [
                    'Never lifted a Premier League trophy despite individual brilliance for 17 years.'
                  ],
                  rivals: 'Chelsea still won titles with Ballack & Essien.',
                  verdictExplain: 'History remembers Gerrard as Liverpool\'s greatest symbol precisely because he refused to take the easy exit.'
                }
              }
            ]
          }
        }
      }
    },
    {
      id: 'mbappe_madrid_2017',
      shortTitle: 'Mbappé Real Madrid 2017',
      year: 2017,
      prob: '82% NEAR MISS',
      clubsMeta: 'Monaco ➔ Real Madrid vs PSG',
      title: 'What if Kylian Mbappé joined Real Madrid in 2017 instead of PSG?',
      setupStory:
        'Summer 2017: 18-year-old <b>Kylian Mbappé</b> has just stunned Europe with AS Monaco. Real Madrid meets Monaco and agrees a €180M deal—Zinedine Zidane is ready! However, with Ronaldo, Bale, and Benzema already starting, Mbappé chooses guaranteed minutes in his hometown at PSG.',
      explorer: {
        good: [
          'Mentored by Cristiano Ronaldo & Zidane: Learning directly beside his idol CR7 accelerates Mbappé\'s finishing and professionalism.',
          'Seamless 2018 Handover: When Ronaldo leaves for Juventus in 2018, 19-year-old Mbappé steps straight in as Real Madrid\'s centerpiece—avoiding the €115M Eden Hazard flop!',
          'No 7-Year PSG Drama: Saves years of contract sagas and gives Madrid an earlier Ballon d\'Or contender.'
        ],
        bad: [
          'The 2017/18 Bench Squeeze: With BBC (Bale, Benzema, Cristiano) intact, an 18-year-old Mbappé spends half his first season on the bench or rotated.',
          'Vinícius Júnior Might Never Explode at Madrid: If Mbappé locks down the left wing from 2018 onward, Madrid likely doesn\'t give teenage Vinícius the patience he needed in 2018–2021!',
          'Pressure Cooker at Age 18: Missing chances at the Bernabéu at 18 gets booed far faster than in Paris.'
        ],
        rivalRipple:
          'PSG fails to build a French icon at home and might chase Alexis Sánchez or Griezmann instead. Without Vinícius developing at left wing, Barcelona\'s Clasico rebuild looks far less terrified of Madrid\'s flank.',
        altClubNote:
          'Wait—was choosing PSG in 2017 actually smart at first? Going to PSG for 2 years gave Mbappé starting minutes to win the 2018 World Cup—his real mistake was staying 7 years instead of leaving by 2021!',
        verdictCall: 'right',
        verdictTitle: 'ANALYST CALL: RIGHT CHOICE BY 2018—BUT RISKY FOR VINÍCIUS',
        verdictText:
          'Joining Real Madrid in 2017 prevents the Eden Hazard disaster and puts Mbappé at the peak club early—though Madrid fans would likely lose the Vinícius Júnior breakout storyline in exchange.'
      },
      branchTree: {
        startStep: 's1',
        steps: {
          s1: {
            kicker: 'STEP 1 / 3 — MONACO EXIT (AUGUST 2017)',
            question: 'Real Madrid agrees €180M, but BBC (Bale-Benzema-Cristiano) are still starting. Meanwhile PSG promises an instant starting shirt. Your choice?',
            choices: [
              {
                id: 'yes_rm17',
                badge: 'YES — JOIN ZIDANE AT MADRID',
                title: 'Sign for Real Madrid at Age 18',
                hint: 'Learn directly beside Cristiano Ronaldo & Zidane.',
                next: 's2_rm17',
                logText: 'Mbappé picked Real Madrid at age 18 for €180M.'
              },
              {
                id: 'psg_2yr',
                badge: 'ALT — LIVERPOOL 2020 OR PSG',
                title: 'Join PSG First, Then Move in 2021',
                hint: 'Win the World Cup as starter, avoid rotting behind BBC.',
                next: 's2_wait21',
                logText: 'Mbappé played regularly at PSG before pushing for a 2021 exit.'
              }
            ]
          },
          s2_rm17: {
            kicker: 'STEP 2 / 3 — RONALDO LEAVES IN 2018',
            question: 'Ronaldo goes to Juventus in 2018! You never need Eden Hazard. Suddenly teenage Vinícius Júnior also arrives! Both prefer the Left Wing. Who gets it?',
            choices: [
              {
                id: 'mbappe_lw',
                badge: 'CROWN MBAPPÉ ON LEFT',
                title: 'Mbappé Plays LW, Sell or Loan Out Vinícius',
                hint: 'Hand the undisputed left wing to Mbappé + Benzema.',
                next: 's3_rm_king',
                logText: 'Locked Mbappé on the left wing alongside Karim Benzema.'
              },
              {
                id: 'mbappe_9',
                badge: 'BUILD BOTH TOGETHER',
                title: 'Groom Mbappé as #9/RW & Develop Vinícius on LW',
                hint: 'Force both prodigies into one devastating front line.',
                next: 's3_rm_duo',
                logText: 'Forced a co-existence plan for both Vinícius and Mbappé.'
              }
            ]
          },
          s2_wait21: {
            kicker: 'STEP 2 / 3 — SUMMER 2021 (£200M BID)',
            question: 'Real Madrid bids €200M in 2021! PSG threatens to hold you unless you refuse renewal. Leave now or stay for mega money?',
            choices: [
              {
                id: 'go_2021',
                badge: 'GO IN 2021',
                title: 'Force the 2021 Madrid Transfer (Skip the Drama)',
                hint: 'Join Ancelotti right as Benzema enters Ballon d\'Or form.',
                next: 's3_rm_king',
                logText: 'Joined Real Madrid cleanly in 2021 ahead of peak Benzema season.'
              }
            ]
          },
          s3_rm_king: {
            kicker: 'STEP 3 / 3 — NO HAZARD ERA NEEDED',
            question: 'Without the €115M Eden Hazard mistake, Madrid has cash to reload midfielders (Camavinga, Tchouaméni, Bellingham) even smoother. Outcome?',
            choices: [
              {
                id: 'rm_crown',
                badge: 'SEIZE THE CROWN',
                title: 'Lead Real Madrid Into the 2020s',
                hint: 'Reveal full timeline result.',
                ending: {
                  headline: 'Mbappé Skips the Hazard Era & Wins Early UCLs in White',
                  verdictBadge: 'RIGHT CHOICE',
                  trophies: '🏆 3x Champions League (2018, 2022, 2024), 2x Ballon d\'Or',
                  good: [
                    'Real Madrid never wastes €115M on Eden Hazard or suffers the bleak 2018/19 attack slump.',
                    'Mbappé claims his first Ballon d\'Or by age 23.'
                  ],
                  bad: [
                    'Vinícius Júnior likely gets loaned/sold to Arsenal or PSG and becomes a superstar rival instead!',
                    'Playing bench minutes in 2017/18 makes Mbappé slightly slower to explode before the 2018 World Cup.'
                  ],
                  rivals: 'PSG lacks a Parisian flagship icon; Arsenal or PSG unlocks Vinícius Júnior.',
                  verdictExplain: 'Saves Madrid\'s post-CR7 transition completely—an easy Right Choice overall even with the Vinícius trade-off.'
                }
              }
            ]
          },
          s3_rm_duo: {
            kicker: 'STEP 3 / 3 — BALANCING TWO LEFT-WINGERS',
            question: 'Both want the left channel! Ancelotti asks Mbappé to adapt early as a roaming #9 striker alongside Benzema.',
            choices: [
              {
                id: 'rm_fluid',
                badge: 'FLUID FRONT THREE',
                title: 'Fluid Interchange: Vinícius - Benzema - Mbappé',
                hint: 'Let them switch positions constantly.',
                ending: {
                  headline: 'The Terrifying VBM Trio Conquers Europe',
                  verdictBadge: 'RIGHT CHOICE — DEADLY TRIO',
                  trophies: '🏆 Multiple Champions Leagues & Dominant La Liga Era',
                  good: [
                    'Vinícius AND Mbappé grow together under Benzema and Ancelotti.',
                    'Zero tactical weakness on counter-attacks.'
                  ],
                  bad: [
                    'Rodrygo sees almost no starting minutes and leaves Madrid early.',
                    'Heavy ego management required to keep both happy on the left.'
                  ],
                  rivals: 'Barcelona struggles desperately to contain double flank speed.',
                  verdictExplain: 'Making them coexist early turns two generational rivals into teammates.'
                }
              }
            ]
          }
        }
      }
    },
    {
      id: 'zlatan_arsenal_2000',
      shortTitle: 'Zlatan Arsenal 2000',
      year: 2000,
      prob: '75% NEAR MISS',
      clubsMeta: 'Malmö ➔ Arsenal vs Ajax',
      title: 'What if Zlatan Ibrahimović joined Arsenal in 2000?',
      setupStory:
        'Year 2000: Arsène Wenger invites 19-year-old <b>Zlatan Ibrahimović</b> to Arsenal and prints an <span class="highlight">Arsenal #9 shirt</span> with his name. Then Wenger asks him to play a quick trial match. Zlatan replies: <i>"Zlatan doesn\'t do auditions"</i>, walks out, and signs for Ajax.',
      explorer: {
        good: [
          'Physical + Technical Nightmare: Zlatan\'s hold-up strength alongside Thierry Henry\'s blistering pace gives Arsenal an unfair attack.',
          'Solves Aerial Set-Piece & Physical Struggles: Opponents can\'t bully Arsenal away at Bolton or Chelsea anymore.',
          'Early European Firepower: Combines Bergkamp\'s brain, Henry\'s speed, and Zlatan\'s audacity.'
        ],
        bad: [
          'The Ego Volcano vs Invincibles Hierarchy: Henry was already Arsenal\'s king—19-year-old Zlatan\'s swagger clashes fast if he isn\'t humbled by Patrick Vieira.',
          'Tactical Role Overlap With Dennis Bergkamp: Bergkamp already plays the deep creative link next to Henry; Zlatan risks slowing down Arsenal\'s lightning one-touch speed.',
          'No Serie A Education: Without Ajax & Fabio Capello at Juventus drilling his finishing, raw teenage Zlatan might take longer to hit peak efficiency.'
        ],
        rivalRipple:
          'Ajax misses out on Zlatan\'s goals and profit; Juventus and Inter Milan miss a centerpiece striker in the mid-2000s.',
        altClubNote:
          'Wenger refusing to skip the trial probably saved dressing-room harmony—Zlatan needed Ajax\'s ruthless Dutch academy and Capello\'s tough love first.',
        verdictCall: 'other',
        verdictTitle: 'ANALYST CALL: AJAX FIRST WAS ACTUALLY SMARTER (RISKY AT ARSENAL IN 2000)',
        verdictText:
          'As epic as Zlatan + Henry sounds, Zlatan at 19 was super raw and stubborn. He needed Ajax and Capello\'s tactical boot camp before dominating—joining Arsenal too young could have ended in a fiery clash on the bench.'
      },
      branchTree: {
        startStep: 's1',
        steps: {
          s1: {
            kicker: 'STEP 1 / 3 — WENGER\'S OFFICE (2000)',
            question: 'Zlatan refuses the trial match. Does Wenger tear up the trial rule and sign him right now?',
            choices: [
              {
                id: 'yes_zlatan',
                badge: 'YES — SKIP TRIAL & SIGN HIM',
                title: 'Sign Zlatan Immediately Without an Audition',
                hint: 'Hand 19-year-old Zlatan the Arsenal contract.',
                next: 's2_ars_z',
                logText: 'Wenger swallowed his pride and signed Zlatan without a trial.'
              },
              {
                id: 'no_zlatan',
                badge: 'NO — KEEP TRIAL POLICY',
                title: 'Insist on the Trial (Zlatan Goes to Ajax)',
                hint: 'Keep team discipline intact.',
                next: 's2_ajax',
                logText: 'Wenger stood firm; Zlatan walked out to sign for Ajax.'
              }
            ]
          },
          s2_ars_z: {
            kicker: 'STEP 2 / 3 — VIEIRA VS ZLATAN IN TRAINING',
            question: 'Zlatan arrives confident—maybe TOO confident. In week 2 he kicks a senior defender and argues with Bergkamp. How does Wenger handle it?',
            choices: [
              {
                id: 'mentor_z',
                badge: 'TOUGH MENTORSHIP',
                title: 'Let Patrick Vieira & Henry Humble Him & Drill Finishing',
                hint: 'Channel Zlatan\'s edge into ruthless Premier League dominance.',
                next: 's3_z_ars',
                logText: 'Vieira and Henry set the standard; Zlatan channels his swagger into work.'
              }
            ]
          },
          s2_ajax: {
            kicker: 'STEP 2 / 3 — RE-SCOUT IN 2004',
            question: 'Zlatan tore up Holland at Ajax! Now in 2004, Juventus bids €16M. Does Arsenal jump back in for the finished product?',
            choices: [
              {
                id: 'buy_2004',
                badge: 'SIGN PRIME ZLATAN IN 2004',
                title: 'Beat Juventus & Bring Mature Zlatan to Highbury',
                hint: 'Now he is ready to partner Henry!',
                next: 's3_z_ars',
                logText: 'Arsenal came back in 2004 and signed a refined Zlatan ahead of Juventus.'
              }
            ]
          },
          s3_z_ars: {
            kicker: 'STEP 3 / 3 — HIGHBURY STRIKE FORCE',
            question: 'Henry + Zlatan + Pires + Vieira vs Mourinho\'s brand-new Chelsea! Do you back physical superiority in Europe?',
            choices: [
              {
                id: 'z_finish',
                badge: 'UNLEASH THE DUO',
                title: 'Target Chelsea\'s Center-Backs With Physical Power',
                hint: 'Complete simulation.',
                ending: {
                  headline: 'Henry & Zlatan Bring Swagger & Physical Edge to North London',
                  verdictBadge: 'RISKY GAMBLE THAT PAID OFF',
                  trophies: '🏆 2004 Invincibles + 2005/2006 Domestic & European Threat',
                  good: [
                    'Zlatan scores outrageous volleys and wins aerial duels Arsenal previously lost.',
                    'Arsenal matches Chelsea physically from 2004–2006.'
                  ],
                  bad: [
                    'Dressing room fireworks constantly simmer between strong personalities.',
                    'Zlatan eventually demands a big transfer to Serie A or Barcelona within 4–5 years.'
                  ],
                  rivals: 'Ajax misses its iconic Zlatan chapter; Inter and Juventus have to look elsewhere for their #9.',
                  verdictExplain: 'If managed properly (or bought in 2004), Henry + Zlatan is terrifying—though skipping his raw Ajax years in 2000 was high risk.'
                }
              }
            ]
          }
        }
      }
    }
  ];

  // ------------------------------------------------------------------------
  // State
  // ------------------------------------------------------------------------
  const State = {
    mode: 'branch', // 'branch' | 'explorer' | 'custom'
    activeScenarioId: SCENARIOS[0].id,
    branchStepKey: null,
    branchLog: [],
    branchCompleted: false,
    explorerTriggered: false,
    explorerVoted: false,
    customMode: 'builder', // 'builder' | 'prompt'
    completedCount: 0,
    exploredIds: new Set()
  };

  // ------------------------------------------------------------------------
  // Streak & Theme Helpers (Synced cleanly with index.html localStorage)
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
    const today = getTodayKey();
    const isSecured = state.lastActiveDate === today;
    const tier = getTier(state.streak);

    const topPill = document.getElementById('whatIfTopStreakPill');
    const topCount = document.getElementById('whatIfNavStreakCount');
    const topLabel = document.getElementById('whatIfNavStreakLabel');

    if (topPill) {
      STREAK_TIERS.forEach(t => topPill.classList.remove(t.className));
      topPill.classList.add(tier.className);
      const flame = topPill.querySelector('.st-flame-icon');
      if (flame) flame.textContent = tier.icon;
      if (topCount) topCount.textContent = state.streak;
      if (topLabel) topLabel.textContent = isSecured ? 'SECURED' : 'STREAK';
    }

    const gamePill = document.getElementById('whatIfGameStreakPill');
    if (gamePill) {
      STREAK_TIERS.forEach(t => gamePill.classList.remove(t.className));
      gamePill.classList.add(tier.className);
      const countEl = gamePill.querySelector('.st-val-count');
      if (countEl) countEl.textContent = state.streak;
      const tagEl = gamePill.querySelector('.game-streak-tier-tag');
      if (tagEl) tagEl.textContent = tier.name;
      const flameEl = gamePill.querySelector('.st-flame-icon');
      if (flameEl) flameEl.textContent = tier.icon;

      const badge = gamePill.querySelector('.game-streak-status-badge');
      if (badge) {
        if (isSecured) {
          badge.className = 'game-streak-status-badge is-secured';
          badge.innerHTML = `<span class="st-status-icon">✅</span><span class="st-status-text">STREAK SECURED (+1 TODAY)</span>`;
        } else {
          badge.className = 'game-streak-status-badge is-pending';
          badge.innerHTML = `<span class="st-status-icon">⚡</span><span class="st-status-text">COMPLETE SIMULATION FOR +1 STREAK</span>`;
        }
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
      msg = `🔥 Simulation complete in ${sourceLabel}! Today's ${state.streak}-day streak stays lit!`;
    } else if (state.lastActiveDate === yesterday || state.streak === 0) {
      state.streak += 1;
      state.lastActiveDate = today;
      if (state.streak > (state.bestStreak || 0)) state.bestStreak = state.streak;
      msg = `🔥 +1 STREAK EARNED! You're on a ${state.streak}-Day Matchday Streak (${getTier(state.streak).name})!`;
    } else if (state.shieldCount > 0 && state.streak > 1) {
      state.shieldCount -= 1;
      state.streak += 1;
      state.lastActiveDate = today;
      if (state.streak > (state.bestStreak || 0)) state.bestStreak = state.streak;
      msg = `🛡️ Streak Shield saved your streak! Extended to ${state.streak} days!`;
    } else {
      state.streak = 1;
      state.lastActiveDate = today;
      msg = `🔥 Day 1 streak started from ${sourceLabel}! Come back tomorrow to level up!`;
    }

    try {
      localStorage.setItem(STREAK_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}

    renderStreakUI();
    showToast(msg);
  }

  function showToast(msg) {
    const existing = document.getElementById('whatIfToast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.id = 'whatIfToast';
    toast.className = 'whatif-toast';
    toast.textContent = msg;
    document.body.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 450);
    }, 3800);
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
    const cEl = document.getElementById('whatIfCompletedCount');
    const tEl = document.getElementById('whatIfTimelinesCount');
    if (cEl) cEl.textContent = String(State.completedCount);
    if (tEl) tEl.textContent = `${State.exploredIds.size} / ${SCENARIOS.length}`;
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
  // Carousel & Mode Switching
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

    const selectorWrap = document.getElementById('whatIfScenarioSelectorWrap');
    const branchView = document.getElementById('whatIfBranchView');
    const explorerView = document.getElementById('whatIfExplorerView');
    const customView = document.getElementById('whatIfCustomView');
    const modeIndicator = document.getElementById('whatIfModeIndicator');

    if (selectorWrap) selectorWrap.hidden = (mode === 'custom');
    if (branchView) branchView.hidden = (mode !== 'branch');
    if (explorerView) explorerView.hidden = (mode !== 'explorer');
    if (customView) customView.hidden = (mode !== 'custom');

    if (modeIndicator) {
      modeIndicator.textContent = mode === 'branch' ? 'Interactive Story Mode' : 'Scenario Explorer & Verdict';
    }

    if (mode !== 'custom') {
      loadActiveScenario();
    }
  }

  function getActiveScenario() {
    return SCENARIOS.find(s => s.id === State.activeScenarioId) || SCENARIOS[0];
  }

  function loadActiveScenario() {
    const scenario = getActiveScenario();
    if (State.mode === 'branch') {
      initBranchScenario(scenario);
    } else if (State.mode === 'explorer') {
      initExplorerScenario(scenario);
    }
  }

  // ------------------------------------------------------------------------
  // MODE 1: Interactive 3-Step Branching Timeline ("Choose Your Timeline")
  // ------------------------------------------------------------------------
  function initBranchScenario(s) {
    State.branchStepKey = s.branchTree.startStep;
    State.branchLog = [];
    State.branchCompleted = false;

    document.getElementById('branchYearBadge').textContent = `YEAR: ${s.year}`;
    document.getElementById('branchProbBadge').textContent = s.prob;
    document.getElementById('branchTitle').textContent = s.title;
    document.getElementById('branchSetupStory').innerHTML = s.setupStory;

    document.getElementById('branchDecisionArea').hidden = false;
    document.getElementById('branchFinalReport').hidden = true;
    renderBranchStep(s);
  }

  function updateStepPills(stepNum) {
    const pills = document.querySelectorAll('#branchStepPills .step-dot');
    pills.forEach((p, idx) => {
      p.classList.toggle('is-active', idx === stepNum - 1);
      p.classList.toggle('is-done', idx < stepNum - 1);
    });
  }

  function renderBranchStep(scenario) {
    const step = scenario.branchTree.steps[State.branchStepKey];
    if (!step) return;

    const stepNum = Math.min(3, State.branchLog.length + 1);
    updateStepPills(stepNum);

    // Render accumulated timeline log
    const logEl = document.getElementById('branchHistoryLog');
    if (logEl) {
      if (State.branchLog.length === 0) {
        logEl.hidden = true;
        logEl.innerHTML = '';
      } else {
        logEl.hidden = false;
        logEl.innerHTML = `
          <div class="whatif-log-title">📜 YOUR ALTERNATE TIMELINE SO FAR:</div>
          ${State.branchLog.map((entry, idx) => `
            <div class="whatif-log-item">
              <span class="whatif-log-step">STEP ${idx + 1}</span>
              <span>${entry}</span>
            </div>
          `).join('')}
        `;
      }
    }

    document.getElementById('branchDecisionKicker').textContent = step.kicker;
    document.getElementById('branchDecisionQuestion').textContent = step.question;

    const grid = document.getElementById('branchChoicesGrid');
    grid.innerHTML = step.choices.map((ch, idx) => `
      <button type="button" class="whatif-choice-card" data-choice-idx="${idx}">
        <span class="whatif-choice-badge">${ch.badge}</span>
        <strong class="whatif-choice-title">${ch.title}</strong>
        <p class="whatif-choice-hint">${ch.hint}</p>
      </button>
    `).join('');

    grid.querySelectorAll('.whatif-choice-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const choice = step.choices[parseInt(btn.dataset.choiceIdx, 10)];
        if (!choice) return;
        State.branchLog.push(choice.logText);

        if (choice.ending) {
          showBranchFinalReport(scenario, choice.ending);
        } else if (choice.next) {
          State.branchStepKey = choice.next;
          renderBranchStep(scenario);
          document.getElementById('branchDecisionArea')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });
  }

  function showBranchFinalReport(scenario, ending) {
    updateStepPills(4);
    document.getElementById('branchDecisionArea').hidden = true;

    const logEl = document.getElementById('branchHistoryLog');
    if (logEl) {
      logEl.hidden = false;
      logEl.innerHTML = `
        <div class="whatif-log-title">📜 YOUR COMPLETE 3-STEP TIMELINE:</div>
        ${State.branchLog.map((entry, idx) => `
          <div class="whatif-log-item">
            <span class="whatif-log-step">STEP ${idx + 1}</span>
            <span>${entry}</span>
          </div>
        `).join('')}
      `;
    }

    const reportEl = document.getElementById('branchFinalReport');
    const badgeClass = ending.verdictBadge.includes('BAD') ? 'is-bad' : (ending.verdictBadge.includes('RISKY') ? 'is-risky' : 'is-right');

    reportEl.innerHTML = `
      <div class="whatif-report-header">
        <span class="whatif-verdict-pill ${badgeClass}">${ending.verdictBadge}</span>
        <h3>${ending.headline}</h3>
        <div class="whatif-honors-line">${ending.trophies}</div>
      </div>

      <div class="whatif-outcome-columns">
        <div class="whatif-outcome-col is-good">
          <div class="whatif-col-header">✅ AMAZING THINGS THAT HAPPENED</div>
          <ul class="whatif-outcome-list">${ending.good.map(x => `<li>${x}</li>`).join('')}</ul>
        </div>
        <div class="whatif-outcome-col is-bad">
          <div class="whatif-col-header">⚠️ BAD THINGS &amp; HIDDEN COSTS</div>
          <ul class="whatif-outcome-list">${ending.bad.map(x => `<li>${x}</li>`).join('')}</ul>
        </div>
      </div>

      <div class="whatif-ripple-box">
        <div class="whatif-ripple-header"><span>🌪️</span> WHAT HAPPENED TO RIVALS</div>
        <p class="whatif-ripple-text">${ending.rivals}</p>
      </div>

      <div class="whatif-alt-box">
        <div class="whatif-ripple-header" style="color: var(--green);"><span>⚖️</span> FINAL ANALYST VERDICT</div>
        <p class="whatif-ripple-text">${ending.verdictExplain}</p>
      </div>

      <div class="whatif-footer-actions">
        <button type="button" class="whatif-secondary-btn" id="branchReplayBtn">↺ REPLAY OTHER CHOICES</button>
        <button type="button" class="whatif-next-btn" id="branchNextScenarioBtn">NEXT SCENARIO ➔</button>
      </div>
    `;
    reportEl.hidden = false;
    reportEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    if (!State.branchCompleted) {
      State.branchCompleted = true;
      State.completedCount += 1;
      State.exploredIds.add(scenario.id);
      saveProgress();
      recordWhatIfCompletion('What-If Timeline');
    }

    document.getElementById('branchReplayBtn')?.addEventListener('click', () => {
      initBranchScenario(scenario);
    });
    document.getElementById('branchNextScenarioBtn')?.addEventListener('click', goToNextScenario);
  }

  // ------------------------------------------------------------------------
  // MODE 2: Scenario Explorer & Verdict ("Trigger Yes -> Good/Bad -> Vote")
  // ------------------------------------------------------------------------
  function initExplorerScenario(s) {
    State.explorerTriggered = false;
    State.explorerVoted = false;

    document.getElementById('explorerYearBadge').textContent = `YEAR: ${s.year}`;
    document.getElementById('explorerProbBadge').textContent = s.prob;
    document.getElementById('explorerClubsMeta').textContent = s.clubsMeta;
    document.getElementById('explorerTitle').textContent = s.title;
    document.getElementById('explorerSetupStory').innerHTML = s.setupStory;

    document.getElementById('explorerTriggerBox').hidden = false;
    document.getElementById('explorerResultBox').hidden = true;
    document.getElementById('explorerAnalystVerdict').hidden = true;

    document.querySelectorAll('#explorerVerdictBtns .whatif-verdict-btn').forEach(btn => {
      btn.disabled = false;
      btn.classList.remove('is-selected');
    });
  }

  function revealExplorerOutcomes(s) {
    State.explorerTriggered = true;
    document.getElementById('explorerTriggerBox').hidden = true;

    const goodList = document.getElementById('explorerGoodList');
    const badList = document.getElementById('explorerBadList');
    if (goodList) goodList.innerHTML = s.explorer.good.map(x => `<li>${x}</li>`).join('');
    if (badList) badList.innerHTML = s.explorer.bad.map(x => `<li>${x}</li>`).join('');

    document.getElementById('explorerRivalRipple').textContent = s.explorer.rivalRipple;
    document.getElementById('explorerAltClub').textContent = s.explorer.altClubNote;
    document.getElementById('explorerDebatePrompt').textContent = `Was "${s.title}" actually the Right Choice or a Bad Choice?`;

    const resultBox = document.getElementById('explorerResultBox');
    resultBox.hidden = false;
    resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function handleExplorerVote(vote) {
    const s = getActiveScenario();
    const btns = document.querySelectorAll('#explorerVerdictBtns .whatif-verdict-btn');
    btns.forEach(b => {
      b.classList.toggle('is-selected', b.dataset.vote === vote);
    });

    const analystBox = document.getElementById('explorerAnalystVerdict');
    analystBox.innerHTML = `
      <div class="whatif-verdict-compare">
        <strong>${s.explorer.verdictTitle}</strong>
        <p>${s.explorer.verdictText}</p>
      </div>
    `;
    analystBox.hidden = false;

    if (!State.explorerVoted) {
      State.explorerVoted = true;
      State.completedCount += 1;
      State.exploredIds.add(s.id);
      saveProgress();
      recordWhatIfCompletion('What-If Explorer');
    }
  }

  function goToNextScenario() {
    const idx = SCENARIOS.findIndex(s => s.id === State.activeScenarioId);
    const next = SCENARIOS[(idx + 1) % SCENARIOS.length];
    State.activeScenarioId = next.id;
    renderCarousel();
    loadActiveScenario();
    window.scrollTo({ top: 100, behavior: 'smooth' });
  }

  // ------------------------------------------------------------------------
  // MODE 3: Upgraded Custom AI What-If Analyst
  // ------------------------------------------------------------------------
  function populateDatalists() {
    const pSet = new Set([
      'Lionel Messi', 'Cristiano Ronaldo', 'Ronaldinho', 'Neymar Jr', 'Kylian Mbappé',
      'Erling Haaland', 'Lamine Yamal', 'Jude Bellingham', 'Harry Kane', 'Mohamed Salah',
      'Kevin De Bruyne', 'Zlatan Ibrahimović', 'Thierry Henry', 'Vinícius Júnior',
      'Robert Lewandowski', 'Steven Gerrard', 'Arjen Robben', 'Zinedine Zidane',
      'Kaká', 'Gareth Bale', 'Wayne Rooney', 'Didier Drogba', 'Cole Palmer', 'Bukayo Saka'
    ]);

    if (window.WHO_AM_I_DATA?.players) {
      Object.values(window.WHO_AM_I_DATA.players).forEach(p => {
        if (p?.first || p?.last) pSet.add(`${p.first || ''} ${p.last || ''}`.trim());
      });
    }

    const clubs = [
      'Arsenal', 'Manchester United', 'Real Madrid', 'Barcelona', 'Manchester City',
      'Liverpool', 'Chelsea', 'Bayern Munich', 'PSG', 'AC Milan', 'Inter Milan',
      'Juventus', 'Atlético Madrid', 'Borussia Dortmund', 'Tottenham Hotspur', 'Ajax'
    ];

    const pList = document.getElementById('whatIfPlayersDatalist');
    const cList = document.getElementById('whatIfClubsDatalist');
    if (pList) pList.innerHTML = [...pSet].sort().map(name => `<option value="${name}"></option>`).join('');
    if (cList) cList.innerHTML = clubs.map(name => `<option value="${name}"></option>`).join('');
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
        payload = {
          player,
          club,
          year,
          prompt: `What if ${player} joined ${club} in ${year}?`
        };
      } else {
        const prompt = document.getElementById('customFreePrompt')?.value.trim();
        if (!prompt) {
          showToast('Type any football What-If question first!');
          return;
        }
        payload = { prompt };
      }
    }

    if (loading) loading.hidden = false;
    if (resultBox) resultBox.hidden = true;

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
    } catch (e) {
      // Fallback below handles offline/static server cleanly
    }

    if (!analysis) {
      analysis = clientFallbackAnalyze(payload);
    }

    if (loading) loading.hidden = true;
    renderCustomAnalysisResult(analysis, payload.prompt, source);
  }

  function clientFallbackAnalyze(payload) {
    const p = payload.player || 'This Star';
    const c = payload.club || 'The Club';
    const y = payload.year || 'Peak Era';
    const q = payload.prompt || `What if ${p} joined ${c} in ${y}?`;
    return {
      headline: `${p} ➔ ${c} (${y})`,
      fitScore: 78,
      verdictBadge: 'RIGHT CHOICE',
      summary: `Analyzing "${q}": bringing ${p} into ${c} immediately elevates peak quality and attacking unpredictability while forcing real rotation and tactical adjustments behind the scenes.`,
      tacticalRole: `Primary Matchwinner inside ${c}'s attacking structure`,
      goodOutcomes: [
        `Major Attacking Upgrade: ${p} creates immediate chances and clinical finishing against deep-lying defenses.`,
        `Knockout Edge: Gives ${c} a proven superstar for decisive Champions League nights.`,
        `Momentum & Belief: Attracts complementary elite talent in the next two transfer windows.`
      ],
      badOutcomes: [
        `Positional Squeeze: Forces an existing ${c} starter onto the bench or out on loan.`,
        `Wage & Ego Balance: Requires careful manager discipline to protect dressing-room unity.`,
        `Opportunity Cost: Delays or cancels another targeted signing in that era.`
      ],
      rivalButterflyEffect: `Direct title rivals scramble immediately to respond in the market, triggering alternate mega-transfers across Europe.`,
      betterAlternative: `Worth comparing against staying put or joining a club needing that exact tactical profile immediately.`,
      projectedHonors: `🏆 Major Title & Champions League Contender • High Season Output`,
      analystVerdictReason: `Strong football upside (78% fit): the trophies and match-winning edge outweigh the squad-balance compromises.`
    };
  }

  function renderCustomAnalysisResult(a, queryText, source) {
    const box = document.getElementById('customResultBox');
    if (!box) return;

    const badgeClass = a.verdictBadge.includes('BAD') ? 'is-bad' : (a.verdictBadge.includes('RISKY') ? 'is-risky' : 'is-right');
    const sourceLabel = source === 'gemini-ai' ? '✨ GEMINI AI ANALYST' : '⚽ TACTICAL FOOTBALL ANALYST';

    box.innerHTML = `
      <div class="whatif-report-header">
        <div class="whatif-ai-meta-row">
          <span class="whatif-verdict-pill ${badgeClass}">${a.verdictBadge} • ${a.fitScore}% FIT</span>
          <span class="whatif-source-tag">${sourceLabel}</span>
        </div>
        <h3>${a.headline}</h3>
        <p class="whatif-ai-summary">${a.summary}</p>
        <div class="whatif-honors-line">${a.projectedHonors} • <span>Role: ${a.tacticalRole}</span></div>
      </div>

      <div class="whatif-outcome-columns">
        <div class="whatif-outcome-col is-good">
          <div class="whatif-col-header">✅ AMAZING THINGS THAT HAPPEN</div>
          <ul class="whatif-outcome-list">${(a.goodOutcomes || []).map(x => `<li>${x}</li>`).join('')}</ul>
        </div>
        <div class="whatif-outcome-col is-bad">
          <div class="whatif-col-header">⚠️ BAD THINGS &amp; RISKS</div>
          <ul class="whatif-outcome-list">${(a.badOutcomes || []).map(x => `<li>${x}</li>`).join('')}</ul>
        </div>
      </div>

      <div class="whatif-ripple-box">
        <div class="whatif-ripple-header"><span>🌪️</span> BUTTERFLY EFFECT ON RIVALS</div>
        <p class="whatif-ripple-text">${a.rivalButterflyEffect}</p>
      </div>

      <div class="whatif-alt-box">
        <div class="whatif-ripple-header" style="color: #fbbf24;"><span>⚖️</span> RIGHT CHOICE OR BAD CHOICE? &amp; BETTER FIT</div>
        <p class="whatif-ripple-text" style="margin-bottom: 8px;"><strong>Analyst Verdict:</strong> ${a.analystVerdictReason}</p>
        <p class="whatif-ripple-text"><strong>Alternative Club Angle:</strong> ${a.betterAlternative}</p>
      </div>

      <div class="whatif-verdict-box" style="margin-top: 18px;">
        <div class="whatif-decision-kicker">🔥 DO YOU AGREE WITH THE ANALYST? LOCK IN SIMULATION FOR STREAK</div>
        <div class="whatif-verdict-btns">
          <button type="button" class="whatif-verdict-btn custom-lock-btn" data-stance="agree">👍 Agree — Right Call</button>
          <button type="button" class="whatif-verdict-btn custom-lock-btn" data-stance="disagree">🔄 I Think It Goes Differently</button>
        </div>
      </div>
    `;

    box.hidden = false;
    box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    let loggedThisCustom = false;
    box.querySelectorAll('.custom-lock-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        box.querySelectorAll('.custom-lock-btn').forEach(b => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        if (!loggedThisCustom) {
          loggedThisCustom = true;
          State.completedCount += 1;
          saveProgress();
          recordWhatIfCompletion('AI What-If Analyst');
        }
      });
    });
  }

  // ------------------------------------------------------------------------
  // Bind Events & Init
  // ------------------------------------------------------------------------
  function bindEvents() {
    document.querySelectorAll('.whatif-mode-card').forEach(card => {
      card.addEventListener('click', () => {
        switchMode(card.dataset.mode);
      });
    });

    document.getElementById('explorerTriggerBtn')?.addEventListener('click', () => {
      revealExplorerOutcomes(getActiveScenario());
    });

    document.getElementById('explorerAiDeepBtn')?.addEventListener('click', () => {
      const s = getActiveScenario();
      switchMode('custom');
      document.getElementById('customTabPrompt')?.click();
      const ta = document.getElementById('customFreePrompt');
      if (ta) ta.value = s.title + ' Analyze the hidden risks, who gets replaced, and whether another club was better.';
      runCustomAiAnalysis({ prompt: ta?.value || s.title });
    });

    document.querySelectorAll('#explorerVerdictBtns .whatif-verdict-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        handleExplorerVote(btn.dataset.vote);
      });
    });

    document.getElementById('explorerNextScenarioBtn')?.addEventListener('click', goToNextScenario);

    // Custom AI sub-tabs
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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
