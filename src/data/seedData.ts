import type { EpisodeBeat, GameExplainer, Player } from '../types/models';

export const PLAYERS: Player[] = [
  {
    id: 'dong-joo',
    surname: 'Seo',
    givenName: 'Dong-joo',
    shortName: 'Dong-joo',
    nameFormat: 'korean',
    phoneticGuide: 'dong joo',
    roleTagline: 'US-based Lawyer, MIT Mathematics grad',
    avatarUrl: '/assets/players/seo-dong-joo.png',
    startingPieces: 1,
  },
  {
    id: 'seok-jin',
    surname: 'Ha',
    givenName: 'Seok-jin',
    shortName: 'Seok-jin',
    nameFormat: 'korean',
    phoneticGuide: 'sock jin',
    roleTagline: 'Actor, Mechanical Engineer Major',
    avatarUrl: '/assets/players/ha-seok-jin.png',
    startingPieces: 1,
  },
  {
    id: 'see-won',
    surname: 'Lee',
    givenName: 'See-won',
    shortName: 'See-won',
    nameFormat: 'korean',
    phoneticGuide: 'see won',
    roleTagline: 'Actress, Inventor, Masters in Evolutionary Psychology',
    avatarUrl: '/assets/players/lee-si-won.png',
    startingPieces: 1,
  },
  {
    id: 'kyeong-rim',
    surname: 'Park',
    givenName: 'Kyeong-rim',
    shortName: 'Kyeong-rim',
    nameFormat: 'korean',
    phoneticGuide: 'kiyong rim',
    roleTagline: 'TV/Entertainment Personality, Host',
    avatarUrl: '/assets/players/cast-sheet.png',
    portraitCrop: { widthPct: 548.53, heightPct: 414.29, leftPct: -268.53, topPct: -123.37 },
    startingPieces: 1,
  },
  {
    id: 'guillaume',
    surname: 'Patry',
    givenName: 'Guillaume',
    shortName: 'Guillaume',
    nameFormat: 'western',
    phoneticGuide: 'gi-yom',
    roleTagline: 'StarCraft Pro, Poker Player, Entrepreneur, Canadian',
    avatarUrl: '/assets/players/guillaume-patry.png',
    startingPieces: 1,
  },
  {
    id: 'yu-min',
    surname: 'Suh',
    givenName: 'Yu-min',
    shortName: 'Yu-min',
    nameFormat: 'korean',
    phoneticGuide: 'yoo min',
    roleTagline: 'US-based Orthopedic Surgeon, Fluent in KOR/ENG/SPA',
    avatarUrl: '/assets/players/cast-sheet.png',
    portraitCrop: { widthPct: 604.68, heightPct: 469.74, leftPct: -21.81, topPct: -252.05 },
    startingPieces: 1,
  },
  {
    id: 'hye-sung',
    surname: 'Lee',
    givenName: 'Hye-sung',
    shortName: 'Hye-sung',
    nameFormat: 'korean',
    phoneticGuide: 'hey sung',
    roleTagline: 'Freelance Announcer, Business Admin Major',
    avatarUrl: '/assets/players/cast-sheet.png',
    portraitCrop: { widthPct: 604.68, heightPct: 469.74, leftPct: -155.57, topPct: -72.6 },
    startingPieces: 1,
  },
  {
    id: 'joon-bin',
    surname: 'Kwak',
    givenName: 'Joon-bin',
    shortName: 'Joon-bin',
    nameFormat: 'korean',
    phoneticGuide: 'joon bin',
    roleTagline: 'Travel YouTuber, Polyglot',
    avatarUrl: '/assets/players/cast-sheet.png',
    portraitCrop: { widthPct: 604.68, heightPct: 469.74, leftPct: -331.89, topPct: -294.42 },
    startingPieces: 1,
  },
  {
    id: 'orbit',
    surname: '',
    givenName: 'ORBIT',
    shortName: 'ORBIT',
    nameFormat: 'alias',
    phoneticGuide: 'orbit',
    roleTagline: 'Science YouTuber, Astronomer, Science Communicator',
    avatarUrl: '/assets/players/cast-sheet.png',
    portraitCrop: { widthPct: 548.53, heightPct: 414.29, leftPct: -367.65, topPct: -137.14 },
    startingPieces: 1,
  },
  {
    id: 'seungkwan',
    surname: 'Boo',
    givenName: 'Seungkwan',
    shortName: 'Seungkwan',
    nameFormat: 'korean',
    phoneticGuide: 'soong kwan',
    roleTagline: 'K-pop Idol — SEVENTEEN',
    avatarUrl: '/assets/players/cast-sheet.png',
    portraitCrop: { widthPct: 577.4, heightPct: 448.55, leftPct: -114.84, topPct: -186.86 },
    startingPieces: 1,
  },
  {
    id: 'dong-jae',
    surname: 'Kim',
    givenName: 'Dong-jae',
    shortName: 'Dong-jae',
    nameFormat: 'korean',
    phoneticGuide: 'dong jay',
    roleTagline: "College Student, Pro Poker Player, Aced Devil's Plan Exam",
    avatarUrl: '/assets/players/cast-sheet.png',
    portraitCrop: { widthPct: 636.5, heightPct: 494.46, leftPct: -73.76, topPct: -134.9 },
    startingPieces: 1,
  },
  {
    id: 'yeon-woo',
    surname: 'Cho',
    givenName: 'Yeon-woo',
    shortName: 'Yeon-woo',
    nameFormat: 'korean',
    phoneticGuide: 'yon woo',
    roleTagline: 'Professional Go Player',
    avatarUrl: '/assets/players/cast-sheet.png',
    portraitCrop: { widthPct: 548.53, heightPct: 426.12, leftPct: -397.75, topPct: -234.39 },
    startingPieces: 1,
  },
];

export const GAME_EXPLAINERS: Record<string, GameExplainer> = {
  'virus-game': {
    id: 'virus-game',
    title: 'Virus Game',
    matchType: 'Main Match',
    explainerTimecode: 'Ep. 1 • 12:40',
    tldr: 'Hidden-role deduction where Terrorists secretly spread a virus while Citizens race to cure everyone.',
    stakes: [
      { label: 'Winning Faction: +4 Pieces', tone: 'gold' },
      { label: 'Fanatic Bonus: +1 Piece', tone: 'purple' },
      { label: 'Lowest Pieces → Prison', tone: 'crimson' },
    ],
    mechanics: [
      {
        id: 'vg-roles',
        label: 'Secret Roles',
        badgeTone: 'purple',
        summary:
          '2 Terrorists, 1 Fanatic (wants infection), 1 Officer, 1 Researcher, 1 Journalist, and 6 Citizens. Roles are hidden at start.',
      },
      {
        id: 'vg-infection',
        label: 'Silent Spread',
        badgeTone: 'crimson',
        summary:
          'Each round, players pair up or meet in rooms to exchange contact. Terrorists infect targets; infected players die unless cured.',
      },
      {
        id: 'vg-cure',
        label: 'Vaccine & Cure',
        badgeTone: 'gold',
        summary:
          'The Researcher can synthesize cures from clues. If all surviving Citizens are cured or Terrorists are neutralized, Citizens win.',
      },
    ],
    fullRulesSections: [
      {
        heading: 'Setup',
        body: 'All 12 players privately draw a role card. Terrorists know each other; the Fanatic tries to get infected while helping Terrorists win. Everyone starts with 1 Piece.',
      },
      {
        heading: 'How a Round Plays',
        body: 'Across timed rounds, players negotiate, enter private booths, and perform role actions (infect, investigate, publish news, or administer cures). Public announcements reveal only aggregate infection updates—never who triggered them.',
      },
      {
        heading: 'Scoring & Edge Cases',
        body: 'If Terrorists eliminate the Citizens before a full cure is achieved, the Terrorists earn 4 Pieces each and the Fanatic earns 1 Piece if they fulfill their win condition. Two players with the fewest Pieces are chosen for Prison.',
      },
    ],
    isFullRulebook: true,
  },
  'cooperative-puzzle': {
    id: 'cooperative-puzzle',
    title: 'Cooperative Puzzle',
    matchType: 'Prize Match',
    explainerTimecode: 'Ep. 2 • 35:10',
    tldr: 'All non-prison players team up to assemble geometric silhouettes under a strict timer to add ₩50,000,000.',
    stakes: [
      { label: 'Success: +₩50,000,000', tone: 'gold' },
      { label: 'No Eliminations', tone: 'purple' },
    ],
    mechanics: [
      {
        id: 'cp-relay',
        label: 'Relay Assembly',
        badgeTone: 'gold',
        summary:
          'Players take turns placing polyomino blocks into target silhouette frames without overlapping or leaving gaps before the timer hits zero.',
      },
      {
        id: 'cp-comms',
        label: 'Limited Touch Rules',
        badgeTone: 'purple',
        summary:
          'Only the active player at the board may move pieces during their turn, so teammates must call out rotations and placements verbally.',
      },
    ],
    fullRulesSections: [
      {
        heading: 'Setup',
        body: 'All Living Quarters players gather around a series of oversized geometric puzzle frames and sets of irregular polyomino tiles. Prisoners cannot participate.',
      },
      {
        heading: 'How a Round Plays',
        body: 'Players work sequentially against a shared countdown clock to complete each target silhouette. Because pieces can be rotated and flipped, spatial callers coordinate with the person placing blocks to avoid dead-end gaps.',
      },
      {
        heading: 'Scoring & Edge Cases',
        body: 'Completing every silhouette before time expires adds ₩50,000,000 to the Grand Prize pot. No Pieces are won or lost in a Prize Match.',
      },
    ],
    isFullRulebook: true,
  },
  'rules-race': {
    id: 'rules-race',
    title: 'Rules Race',
    matchType: 'Main Match',
    explainerTimecode: 'Ep. 3 • 05:20',
    tldr: 'A board-game race where players write their own Personal Rules and Group Rules to warp movement and trap rivals.',
    stakes: [
      { label: '1st–3rd Place: +3 / +2 / +1 Pieces', tone: 'gold' },
      { label: 'Last Place & Penalties: Lose Pieces', tone: 'crimson' },
      { label: '0 Pieces = Instant Elimination', tone: 'crimson' },
    ],
    mechanics: [
      {
        id: 'rr-personal',
        label: 'Personal Rule',
        badgeTone: 'purple',
        summary:
          'Each player secretly crafts a custom trigger-and-effect rule (e.g., extra roll or swap) that activates on their turn.',
      },
      {
        id: 'rr-group',
        label: 'Group Rules',
        badgeTone: 'gold',
        summary:
          'Shared rules apply to everyone on the track—creating combos, chains, or sudden jail traps when specific tiles or rolls occur.',
      },
      {
        id: 'rr-escape',
        label: 'Escape Ticket',
        badgeTone: 'crimson',
        summary:
          'Landing in Jail freezes your movement unless you spend a Piece for an advantage/escape or trigger a freeing rule.',
      },
    ],
    fullRulesSections: [
      {
        heading: 'Setup',
        body: 'Players select tiles to construct both shared Group Rules and a private Personal Rule before the race begins. Players may spend Pieces during setup or play to gain special advantages such as Escape Tickets or rule priority.',
      },
      {
        heading: 'How a Round Plays',
        body: 'In turn order, each player rolls the special dice and advances along the looping track. Whenever a roll or landing condition matches an active Group or Personal Rule, that effect triggers immediately—allowing coalitions to boost allies or lock rivals behind.',
      },
      {
        heading: 'Scoring & Edge Cases',
        body: 'The first three players to cross the finish line gain 3, 2, and 1 Pieces respectively. Players stuck in last place or penalized by finish-order rules lose Pieces—and anyone dropping to 0 Pieces is immediately eliminated.',
      },
    ],
    isFullRulebook: true,
  },
  'fragments-of-memory': {
    id: 'fragments-of-memory',
    title: 'Fragments of Memory',
    matchType: 'Prize Match',
    explainerTimecode: 'Ep. 4 • 28:00',
    tldr: 'Team memory challenge where players memorize a chaotic collage of details and answer rapid-fire questions for ₩50,000,000.',
    stakes: [
      { label: 'Success: +₩50,000,000', tone: 'gold' },
      { label: 'Shared Lives Pool', tone: 'crimson' },
    ],
    mechanics: [
      {
        id: 'fm-split',
        label: 'Divide & Memorize',
        badgeTone: 'purple',
        summary:
          'Players split the dense visual board into zones—colors, object counts, clothing, text, and background positions—before the screen blacks out.',
      },
      {
        id: 'fm-recall',
        label: 'Sequential Questions',
        badgeTone: 'gold',
        summary:
          'The dealer asks rapid-fire detail questions one by one. Reaching the target number of correct answers before exhausting misses wins the prize.',
      },
    ],
    fullRulesSections: [
      {
        heading: 'Setup',
        body: 'Living Quarters players view a large montage filled with dozens of overlapping scenes, numbers, colors, and small props for a fixed memorization window.',
      },
      {
        heading: 'How a Round Plays',
        body: 'Once the image disappears, the host quizzes the group on hyper-specific visual details (e.g., exact count of an item, color of an accessory, or text on a sign). Teammates confer briefly and lock in one collective answer per question.',
      },
      {
        heading: 'Scoring & Edge Cases',
        body: 'Clearing the required streak of correct answers before running out of allowed errors adds ₩50,000,000 to the Grand Prize pot.',
      },
    ],
    isFullRulebook: true,
  },
  'secret-number': {
    id: 'secret-number',
    title: 'Secret Number',
    matchType: 'Main Match',
    explainerTimecode: 'Ep. 5 • 06:10',
    tldr: 'Players deduce each other’s hidden numbers using shared equation queries while protecting their own code from rivals.',
    stakes: [
      { label: 'Top Ranks: +1 Piece', tone: 'gold' },
      { label: 'Wrong Guesses / Bottom: Lose Pieces', tone: 'crimson' },
      { label: '0 Pieces = Instant Elimination', tone: 'crimson' },
    ],
    mechanics: [
      {
        id: 'sn-queries',
        label: 'Equation Machine',
        badgeTone: 'purple',
        summary:
          'Pairs of players submit their secret numbers into a dealer formula to receive partial numerical outputs without directly seeing each other’s cards.',
      },
      {
        id: 'sn-submit',
        label: 'Code Submission',
        badgeTone: 'crimson',
        summary:
          'Players score points by accurately submitting opponents’ secret numbers. If your own number is cracked by many rivals, your score plummets.',
      },
      {
        id: 'sn-bet',
        label: 'Prison Bet Bonus',
        badgeTone: 'gold',
        summary:
          'Players can also earn bonus Pieces by predicting key Prison or survival outcomes tied to the round.',
      },
    ],
    fullRulesSections: [
      {
        heading: 'Setup',
        body: 'Each player is assigned a secret number that only they know. Players may spend 1 Piece for an informational or turn advantage before deduction rounds begin.',
      },
      {
        heading: 'How a Round Plays',
        body: 'Players form coalitions, run paired queries through the index/equation terminal, and share—or bluff—their results. Large alliances can pool clues to triangulate outsiders’ numbers while shielding their own.',
      },
      {
        heading: 'Scoring & Edge Cases',
        body: 'At the deadline, everyone submits their guesses for other players’ numbers. Top scorers gain 1 Piece, bottom scorers lose 1–2 Pieces, and anyone reaching 0 Pieces is immediately eliminated.',
      },
    ],
    isFullRulebook: true,
  },
  'word-tower': {
    id: 'word-tower',
    title: 'Word Tower',
    matchType: 'Prize Match',
    explainerTimecode: 'Ep. 6 • 32:00',
    tldr: 'Cooperative word-building challenge under a strict countdown to add ₩50,000,000 to the Grand Prize pot.',
    stakes: [
      { label: 'Target Reached: +₩50,000,000', tone: 'gold' },
      { label: 'Shortfall: +₩0 Added', tone: 'crimson' },
    ],
    mechanics: [
      {
        id: 'wt-chain',
        label: 'Timed Word Chain',
        badgeTone: 'purple',
        summary:
          'Players take turns building valid words from constrained syllable/letter tiles to stack the tower higher before time expires.',
      },
      {
        id: 'wt-verify',
        label: 'Dictionary Check',
        badgeTone: 'gold',
        summary:
          'Invalid or duplicate words waste precious seconds and force the active player to rethink on the spot.',
      },
    ],
    fullRulesSections: [
      {
        heading: 'Setup',
        body: 'Non-prison players line up with letter/syllable blocks and a target tower height required to unlock the day’s ₩50,000,000 prize.',
      },
      {
        heading: 'How a Round Plays',
        body: 'Under a running timer, players construct connected valid words to climb level by level. Communication bottlenecks and rare letter combinations create mounting pressure as the clock winds down.',
      },
      {
        heading: 'Scoring & Edge Cases',
        body: 'If the group fails to complete the target tower before time runs out, ₩0 is added and the Grand Prize pot stays unchanged.',
      },
    ],
    isFullRulebook: true,
  },
  zoo: {
    id: 'zoo',
    title: 'Zoo',
    matchType: 'Main Match',
    explainerTimecode: 'Ep. 7 • 08:15',
    tldr: 'Hidden-tile spatial deduction where players place animal tokens on a shared board and score by reading rivals’ secret habitats.',
    stakes: [
      { label: 'Top 4: +1 Piece', tone: 'gold' },
      { label: 'Bottom 4: -1 Piece', tone: 'crimson' },
    ],
    mechanics: [
      {
        id: 'zoo-tiles',
        label: 'Hidden Habitats',
        badgeTone: 'purple',
        summary:
          'Each player knows only partial animal placements and must infer where key species sit from turn choices and adjacency rules.',
      },
      {
        id: 'zoo-split',
        label: 'Top Half vs. Bottom Half',
        badgeTone: 'gold',
        summary:
          'Final points rank all 8 players: the top 4 each gain 1 Piece while the bottom 4 each lose 1 Piece.',
      },
    ],
    fullRulesSections: [
      {
        heading: 'Setup',
        body: 'The board is divided into animal zones with hidden tile distributions. Players receive starting animal tiles and private clues about scoring combinations.',
      },
      {
        heading: 'How a Round Plays',
        body: 'Across rounds, players place and reveal animal tiles, negotiate swaps, and deduce which zones will score highest while blocking opponents from completing high-value clusters.',
      },
      {
        heading: 'Scoring & Edge Cases',
        body: 'Once all rounds conclude, players are ranked by total Zoo points. The top half earn +1 Piece; the bottom half lose -1 Piece, and the lowest Piece holders face Prison.',
      },
    ],
    isFullRulebook: true,
  },
  scales: {
    id: 'scales',
    title: 'Scales',
    matchType: 'Prize Match',
    explainerTimecode: 'Ep. 8 • 24:45',
    tldr: 'Cooperative deduction puzzle where players weigh mystery objects on a balance scale to deduce exact weights for ₩50,000,000.',
    stakes: [
      { label: 'Success: +₩50,000,000', tone: 'gold' },
      { label: 'Limited Weighings', tone: 'purple' },
    ],
    mechanics: [
      {
        id: 'sc-balance',
        label: 'Balance Scale',
        badgeTone: 'gold',
        summary:
          'You only see which side is heavier—or if both sides balance. Every weighing must narrow down multiple unknown weights at once.',
      },
      {
        id: 'sc-budget',
        label: 'Fixed Attempt Limit',
        badgeTone: 'crimson',
        summary:
          'The group has a strict cap on total weighings before submitting the final weight assignment for every object.',
      },
      {
        id: 'sc-collab',
        label: 'Shared Board',
        badgeTone: 'purple',
        summary:
          'All non-prison players share information and must agree on one final answer key before the clock hits zero.',
      },
    ],
    fullRulesSections: [
      {
        heading: 'Setup',
        body: 'A set of visually distinct objects with hidden integer weights is placed on the table alongside a two-pan balance scale. Players know the set of possible weights, not which object holds which value.',
      },
      {
        heading: 'How a Round Plays',
        body: 'The group selects combinations of objects to place on the left and right pans. Using each tilt or balance result, players eliminate impossible pairings and form linear inequalities to isolate every weight.',
      },
      {
        heading: 'Scoring & Edge Cases',
        body: 'If every object’s exact weight is submitted correctly before the weighing limit or timer expires, ₩50,000,000 is added to the Grand Prize pot. Any single mismatch forfeits the prize for the day.',
      },
    ],
    isFullRulebook: true,
  },
  'grass-tiles': {
    id: 'grass-tiles',
    title: 'Grass Tiles',
    matchType: 'Main Match',
    explainerTimecode: 'Ep. 9 • 05:00',
    tldr: 'Territory-control grid game where players buy and place polyomino grass tiles to build the largest connected lawn.',
    stakes: [
      { label: 'Top Finishers: +1 to +2 Pieces', tone: 'gold' },
      { label: 'Smallest Territory: -1 Piece', tone: 'crimson' },
      { label: '0 Pieces = Instant Elimination', tone: 'crimson' },
    ],
    mechanics: [
      {
        id: 'gt-lawn',
        label: 'Connected Territory',
        badgeTone: 'gold',
        summary:
          'Only orthogonally connected tiles of your color count toward your largest contiguous lawn and bonus territory score.',
      },
      {
        id: 'gt-advantage',
        label: 'Piece Spend',
        badgeTone: 'purple',
        summary:
          'Players can spend 1 Piece for turn-order or special tile advantages to cut off opponents and bridge gaps.',
      },
      {
        id: 'gt-block',
        label: 'Board Blocking',
        badgeTone: 'crimson',
        summary:
          'Because all players expand on the same shared grid, aggressive placements can wall off a rival and trap them in last place.',
      },
    ],
    fullRulesSections: [
      {
        heading: 'Setup',
        body: 'All remaining players start on a shared square grid with starting lawn tiles and access to a rotating market of polyomino grass pieces.',
      },
      {
        heading: 'How a Round Plays',
        body: 'Each turn, players draft or purchase grass tiles and place them adjacent to their existing territory. Players may spend a Piece for priority advantages while coalitions coordinate borders to squeeze out targets.',
      },
      {
        heading: 'Scoring & Edge Cases',
        body: 'When no more placements remain, players are scored by their largest connected grass area. Top finishers gain 1–2 Pieces; last place loses 1 Piece, triggering elimination if they hit 0.',
      },
    ],
    isFullRulebook: true,
  },
  montage: {
    id: 'montage',
    title: 'Montage',
    matchType: 'Prize Match',
    explainerTimecode: 'Ep. 10 • 22:15',
    tldr: 'Cooperative visual reconstruction puzzle where players piece together a composite image from fragmented clues for ₩50,000,000.',
    stakes: [
      { label: 'Success: +₩50,000,000', tone: 'gold' },
      { label: 'Precision Match Required', tone: 'purple' },
    ],
    mechanics: [
      {
        id: 'mo-clues',
        label: 'Fragmented Visuals',
        badgeTone: 'purple',
        summary:
          'Each player observes different partial details and must describe them accurately to reconstruct the full target montage.',
      },
      {
        id: 'mo-consensus',
        label: 'Single Submission',
        badgeTone: 'gold',
        summary:
          'The group locks in one combined reconstruction before the timer runs out to claim the ₩50,000,000 bonus.',
      },
    ],
    fullRulesSections: [
      {
        heading: 'Setup',
        body: 'The surviving Living Quarters players divide roles to inspect visual fragments and assemble a matching composite image on the main board.',
      },
      {
        heading: 'How a Round Plays',
        body: 'Players communicate fine visual differences—shapes, proportions, and feature alignments—iteratively narrowing candidate pieces until the montage matches the reference.',
      },
      {
        heading: 'Scoring & Edge Cases',
        body: 'Passing the accuracy threshold adds ₩50,000,000 to the Grand Prize pot, pushing the total to ₩200,000,000.',
      },
    ],
    isFullRulebook: true,
  },
  'equation-hi-lo': {
    id: 'equation-hi-lo',
    title: 'Equation Hi-Lo',
    matchType: 'Main Match',
    explainerTimecode: 'Ep. 10 • 42:00',
    tldr: 'High-stakes poker meets rapid mental math: bet chips converted from your Pieces on equations closest to 1 (Low) or 20 (High).',
    stakes: [
      { label: 'Pieces = Starting Chips', tone: 'gold' },
      { label: '0 Chips = Instant Elimination', tone: 'crimson' },
      { label: 'Only Top 3 Survive Day 6', tone: 'purple' },
    ],
    mechanics: [
      {
        id: 'ehl-targets',
        label: 'Target 1 or 20',
        badgeTone: 'gold',
        summary:
          'Using number cards and operator cards (+, −, ×, ÷), build an equation as close to 1 (Low) or 20 (High) as possible—or declare both.',
      },
      {
        id: 'ehl-betting',
        label: 'Poker Betting Rounds',
        badgeTone: 'purple',
        summary:
          'Players bet, raise, bluff, or fold using chips backed directly by their Piece stacks. High-stack players can pressure short stacks all-in.',
      },
      {
        id: 'ehl-bust',
        label: 'Elimination on Bust',
        badgeTone: 'crimson',
        summary:
          'Running out of chips eliminates you on the spot—making Day 6 the deadliest Main Match of the season.',
      },
    ],
    fullRulesSections: [
      {
        heading: 'Setup',
        body: 'Each of the 7 remaining players converts their accumulated Pieces into betting chips. Entering with a massive Piece stack (like Seok-jin’s 13 Pieces) provides huge leverage over short-stacked rivals.',
      },
      {
        heading: 'How a Round Plays',
        body: 'Players are dealt hidden number cards and operator symbols, with community cards revealed across betting rounds. Before showdown, remaining players secretly declare High (closest to 20), Low (closest to 1), or Swing (winning both) and reveal their equations.',
      },
      {
        heading: 'Scoring & Edge Cases',
        body: 'The pot splits between the best High and best Low equations. Any player who busts to 0 chips is eliminated immediately. At the end of the match, remaining chips convert back into Pieces.',
      },
    ],
    isFullRulebook: true,
  },
  'four-player-three-in-a-row': {
    id: 'four-player-three-in-a-row',
    title: 'Four-Player Three-in-a-Row',
    matchType: 'Prize Match',
    explainerTimecode: 'Ep. 11 • 48:30',
    tldr: 'The Final 3 team up on a multi-layer grid to score 3-in-a-row lines for the final ₩50,000,000 before the cut to the Final 2.',
    stakes: [
      { label: 'Success: +₩50,000,000 (Max ₩250M)', tone: 'gold' },
      { label: '3rd Place in Pieces Eliminated After', tone: 'crimson' },
    ],
    mechanics: [
      {
        id: 'fp-grid',
        label: 'Shared Strategy Grid',
        badgeTone: 'purple',
        summary:
          'Players place markers in strict turn order to form consecutive 3-in-a-row lines while blocking opposing placements.',
      },
      {
        id: 'fp-cut',
        label: 'Final 2 Cutoff',
        badgeTone: 'crimson',
        summary:
          'Immediately after the Prize Match, only the two players with the most Pieces advance to the Day 7 Championship Final.',
      },
    ],
    fullRulesSections: [
      {
        heading: 'Setup',
        body: 'The Final 3 contestants (Seok-jin, ORBIT, and Dong-joo) face a shared grid board for the season’s final Prize Match opportunity.',
      },
      {
        heading: 'How a Round Plays',
        body: 'Players alternate placing tiles to complete target three-in-a-row patterns while anticipating opponent blocks and chain reactions.',
      },
      {
        heading: 'Scoring & Edge Cases',
        body: 'Clearing the goal adds the final ₩50,000,000 to bring the Grand Prize to ₩250,000,000. Following the match, the player in 3rd place by Piece count is eliminated.',
      },
    ],
    isFullRulebook: true,
  },
  'nine-mens-morris': {
    id: 'nine-mens-morris',
    title: "Nine Men's Morris",
    matchType: 'Final Match',
    explainerTimecode: 'Ep. 12 • 09:20',
    tldr: 'Final Round 1: Ancient 1v1 board strategy—place and slide 9 stones to form 3-in-a-row "mills" and capture your rival’s pieces.',
    stakes: [
      { label: 'Best-of-3 Final (Game 1)', tone: 'gold' },
      { label: 'Reduce Rival to 2 Stones or Trap Them', tone: 'purple' },
    ],
    mechanics: [
      {
        id: 'nmm-mill',
        label: 'Forming a Mill',
        badgeTone: 'gold',
        summary:
          'Aligning 3 of your stones in a straight line lets you immediately remove 1 opponent stone (non-mill stones first).',
      },
      {
        id: 'nmm-phases',
        label: 'Place → Slide → Fly',
        badgeTone: 'purple',
        summary:
          'First place all 9 stones onto intersections, then slide along lines. Once reduced to 3 stones, you may "fly" to any empty spot.',
      },
      {
        id: 'nmm-trap',
        label: 'Trap Victory',
        badgeTone: 'crimson',
        summary:
          'You also win immediately if your opponent has zero legal moves left on their turn.',
      },
    ],
    fullRulesSections: [
      {
        heading: 'Setup',
        body: 'Each finalist receives 9 stones on a concentric three-square grid with 24 interconnected intersections.',
      },
      {
        heading: 'How a Round Plays',
        body: 'In Phase 1, players alternate placing stones onto any open intersection while threatening double-mill forks. In Phase 2, players slide stones one step along a line to open and close mills repeatedly.',
      },
      {
        heading: 'Scoring & Edge Cases',
        body: 'A player reduced to 3 stones unlocks flying (jumping to any open point). Dropping to 2 stones—or being completely blocked with no legal moves—loses the round.',
      },
    ],
    isFullRulebook: true,
  },
  hexagon: {
    id: 'hexagon',
    title: 'Hexagon',
    matchType: 'Final Match',
    explainerTimecode: 'Ep. 12 • 38:45',
    tldr: 'Final Round 2: Memorize a grid of numbers in 60 seconds, then spot 3-tile straight lines that sum to the target number faster than your rival.',
    stakes: [
      { label: 'Best-of-3 Final (Game 2)', tone: 'gold' },
      { label: 'Champion Wins ₩250,000,000', tone: 'gold' },
      { label: 'Wrong Guess = Point Penalty', tone: 'crimson' },
    ],
    mechanics: [
      {
        id: 'hex-mem',
        label: '60-Second Memorization',
        badgeTone: 'purple',
        summary:
          'A hexagonal grid of numbers flashes for 60 seconds before flipping into letter coordinates (A, B, C…).',
      },
      {
        id: 'hex-sum',
        label: '3-in-a-Line Sums',
        badgeTone: 'gold',
        summary:
          'Given a target sum, buzz in and call three adjacent tiles in a straight line whose hidden numbers add up to that exact target.',
      },
      {
        id: 'hex-penalty',
        label: 'Speed vs. Accuracy',
        badgeTone: 'crimson',
        summary:
          'Correct calls score +1 point; wrong sums or repeated lines cost points and hand momentum straight to your opponent.',
      },
    ],
    fullRulesSections: [
      {
        heading: 'Setup',
        body: 'A large hexagonal grid populated with integers is displayed to both finalists for a brief memorization phase before all numbers are concealed behind letter labels.',
      },
      {
        heading: 'How a Round Plays',
        body: 'The dealer announces a target sum. Finalists mentally map hidden numbers along straight 3-tile lines on the hexagon and buzz in to declare the three letter coordinates.',
      },
      {
        heading: 'Scoring & Edge Cases',
        body: 'First player to reach the winning point margin takes the game. Because Ha Seok-jin already led 1–0 from Nine Men’s Morris, winning Hexagon clinches the Season 1 Championship 2–0.',
      },
    ],
    isFullRulebook: true,
  },
};

/**
 * Complete Season 1 beat timeline (Days 1–7, Episodes 1–12).
 * Days 1–5 are derived directly from the Figma Update Log (node 2171:4575),
 * extended through Day 6 (Equation Hi-Lo & Four-Player Three-in-a-Row)
 * and Day 7 (Championship Finals: Nine Men's Morris & Hexagon).
 */
export const EPISODE_BEATS: EpisodeBeat[] = [
  // ================= DAY 1 =================
  {
    id: 'd1-virus-game',
    dayNumber: 1,
    episodeNumber: 1,
    order: 0,
    chapterTitle: 'Main Match: Virus Game',
    spoilerSafeTitle: 'Day 1 • Main Match',
    approxTimecode: '~12:40',
    cardCategory: 'match',
    activeGameId: 'virus-game',
    recapSummary:
      'The Terrorist duo (Guillaume & See-won) outmaneuvers the Citizens while Fanatic Dong-jae fulfills his secret win condition. All three surge ahead in Pieces on Day 1.',
    events: [
      { id: 'e1-1', type: 'piece_delta', playerIds: ['guillaume'], pieceDelta: 4, label: 'Virus Game' },
      { id: 'e1-2', type: 'piece_delta', playerIds: ['see-won'], pieceDelta: 4, label: 'Virus Game' },
      { id: 'e1-3', type: 'piece_delta', playerIds: ['dong-jae'], pieceDelta: 1, label: 'Virus Game' },
    ],
  },
  {
    id: 'd1-prison',
    dayNumber: 1,
    episodeNumber: 2,
    order: 1,
    chapterTitle: 'Day 1 Prison',
    spoilerSafeTitle: 'Day 1 • Prison',
    cardCategory: 'prison',
    recapSummary:
      'After the Virus Game, Yu-min and Kyeong-rim are selected for the first night in Prison, excluding them from the evening Prize Match.',
    events: [
      { id: 'e1-4', type: 'prison', playerIds: ['yu-min', 'kyeong-rim'], label: 'sent to PRISON' },
    ],
  },
  {
    id: 'd1-trades-pre',
    dayNumber: 1,
    episodeNumber: 2,
    order: 2,
    chapterTitle: 'Living Quarters Trades',
    spoilerSafeTitle: 'Day 1 • Piece Transfers',
    cardCategory: 'trade',
    recapSummary:
      'See-won and Guillaume each transfer 1 Piece to Dong-jae to consolidate their Day 1 alliance.',
    events: [
      { id: 'e1-5', type: 'trade', fromPlayerId: 'see-won', toPlayerId: 'dong-jae', pieceDelta: 1, label: 'Piece Transfer' },
      { id: 'e1-6', type: 'trade', fromPlayerId: 'guillaume', toPlayerId: 'dong-jae', pieceDelta: 1, label: 'Piece Transfer' },
    ],
  },
  {
    id: 'd1-prize',
    dayNumber: 1,
    episodeNumber: 2,
    order: 3,
    chapterTitle: 'Prize Match: Cooperative Puzzle',
    spoilerSafeTitle: 'Day 1 • Prize Match',
    approxTimecode: '~35:10',
    cardCategory: 'prize',
    activeGameId: 'cooperative-puzzle',
    recapSummary:
      'The remaining 10 players rally in Cooperative Puzzle to put the first ₩50,000,000 on the board, while late-night Piece trades cement early alliances.',
    events: [
      {
        id: 'e1-7',
        type: 'prize_match',
        prizePotDelta: 50_000_000,
        label: 'Cooperative Puzzle',
        detail: 'Players succeeded and added ₩ 50,000,000 to the Grand Prize',
      },
      { id: 'e1-8', type: 'trade', fromPlayerId: 'dong-jae', toPlayerId: 'seok-jin', pieceDelta: 1, label: 'Piece Transfer' },
      { id: 'e1-9', type: 'trade', fromPlayerId: 'joon-bin', toPlayerId: 'dong-joo', pieceDelta: 1, label: 'Piece Transfer' },
    ],
  },

  // ================= DAY 2 =================
  {
    id: 'd2-rules-race',
    dayNumber: 2,
    episodeNumber: 3,
    order: 4,
    chapterTitle: 'Main Match: Rules Race',
    spoilerSafeTitle: 'Day 2 • Main Match',
    approxTimecode: '~05:20',
    cardCategory: 'match',
    activeGameId: 'rules-race',
    recapSummary:
      'See-won spends 2 Pieces on advantages as Seok-jin, Dong-jae, ORBIT, and Yu-min take top finishes. Heavy penalties wipe out Guillaume’s remaining Pieces for the season’s first elimination.',
    events: [
      { id: 'e2-1', type: 'spend', playerIds: ['see-won'], pieceDelta: -1, label: 'Rules Race', detail: 'for an advantage' },
      { id: 'e2-2', type: 'spend', playerIds: ['see-won'], pieceDelta: -1, label: 'Rules Race', detail: 'for an advantage' },
      { id: 'e2-3', type: 'piece_delta', playerIds: ['seok-jin'], pieceDelta: 3, label: 'Rules Race' },
      { id: 'e2-4', type: 'piece_delta', playerIds: ['dong-jae', 'orbit'], pieceDelta: 2, label: 'Rules Race' },
      { id: 'e2-5', type: 'piece_delta', playerIds: ['yu-min'], pieceDelta: 1, label: 'Rules Race' },
      { id: 'e2-6', type: 'piece_delta', playerIds: ['dong-jae'], pieceDelta: -3, label: 'Rules Race' },
      { id: 'e2-7', type: 'piece_delta', playerIds: ['kyeong-rim'], pieceDelta: -1, label: 'Rules Race' },
      { id: 'e2-8', type: 'piece_delta', playerIds: ['guillaume'], pieceDelta: -4, label: 'Rules Race' },
      {
        id: 'e2-9',
        type: 'elimination',
        playerIds: ['guillaume'],
        label: 'has been eliminated',
        detail: 'Dropped to 0 Pieces in Rules Race',
      },
    ],
  },
  {
    id: 'd2-prison',
    dayNumber: 2,
    episodeNumber: 4,
    order: 5,
    chapterTitle: 'Day 2 Prison',
    spoilerSafeTitle: 'Day 2 • Prison',
    cardCategory: 'prison',
    recapSummary:
      'Seungkwan and Yeon-woo are sent to Prison following Rules Race, where players begin hunting for clues hidden inside the cell.',
    events: [
      { id: 'e2-10', type: 'prison', playerIds: ['seungkwan', 'yeon-woo'], label: 'sent to PRISON' },
    ],
  },
  {
    id: 'd2-prize',
    dayNumber: 2,
    episodeNumber: 4,
    order: 6,
    chapterTitle: 'Prize Match: Fragments of Memory',
    spoilerSafeTitle: 'Day 2 • Prize Match',
    cardCategory: 'prize',
    activeGameId: 'fragments-of-memory',
    recapSummary:
      'The Living Quarters group divides the collage by zone and clears Fragments of Memory, doubling the Grand Prize pot to ₩100,000,000.',
    events: [
      {
        id: 'e2-11',
        type: 'prize_match',
        prizePotDelta: 50_000_000,
        label: 'Fragments of Memory',
        detail: 'Players succeeded and added ₩ 50,000,000 to the Grand Prize',
      },
    ],
  },

  // ================= DAY 3 =================
  {
    id: 'd3-trades',
    dayNumber: 3,
    episodeNumber: 5,
    order: 7,
    chapterTitle: 'Day 3 Morning Trades',
    spoilerSafeTitle: 'Day 3 • Piece Transfers',
    cardCategory: 'trade',
    recapSummary:
      'Before the Main Match, Seok-jin funds Dong-jae and See-won with 1 Piece each while ORBIT transfers 1 Piece to Joon-bin to keep the underdog bloc afloat.',
    events: [
      { id: 'e3-1', type: 'trade', fromPlayerId: 'seok-jin', toPlayerId: 'dong-jae', pieceDelta: 1, label: 'Piece Transfer' },
      { id: 'e3-2', type: 'trade', fromPlayerId: 'seok-jin', toPlayerId: 'see-won', pieceDelta: 1, label: 'Piece Transfer' },
      { id: 'e3-3', type: 'trade', fromPlayerId: 'orbit', toPlayerId: 'joon-bin', pieceDelta: 1, label: 'Piece Transfer' },
    ],
  },
  {
    id: 'd3-secret-number',
    dayNumber: 3,
    episodeNumber: 5,
    order: 8,
    chapterTitle: 'Main Match: Secret Number',
    spoilerSafeTitle: 'Day 3 • Main Match',
    approxTimecode: '~06:10',
    cardCategory: 'match',
    activeGameId: 'secret-number',
    recapSummary:
      'ORBIT’s majority coalition corners Dong-jae and Hye-sung in Secret Number, triggering a shocking double elimination while Kyeong-rim, Yu-min, and Seok-jin collect prison-bet bonuses.',
    events: [
      { id: 'e3-4', type: 'spend', playerIds: ['dong-jae'], pieceDelta: -1, label: 'Secret Number', detail: 'for an advantage' },
      { id: 'e3-5', type: 'spend', playerIds: ['see-won'], pieceDelta: -1, label: 'Secret Number', detail: 'for an advantage' },
      {
        id: 'e3-6',
        type: 'piece_delta',
        playerIds: ['joon-bin', 'dong-joo', 'seungkwan', 'orbit', 'kyeong-rim'],
        pieceDelta: 1,
        label: 'Secret Number',
        sectionHeading: 'Results',
      },
      { id: 'e3-7', type: 'piece_delta', playerIds: ['hye-sung'], pieceDelta: -1, label: 'Secret Number' },
      { id: 'e3-8', type: 'piece_delta', playerIds: ['dong-jae'], pieceDelta: -2, label: 'Secret Number' },
      {
        id: 'e3-9',
        type: 'elimination',
        playerIds: ['hye-sung'],
        label: 'has been eliminated',
        detail: 'Dropped to 0 Pieces in Secret Number',
      },
      {
        id: 'e3-10',
        type: 'elimination',
        playerIds: ['dong-jae'],
        label: 'has been eliminated',
        detail: 'Dropped to 0 Pieces in Secret Number',
      },
      {
        id: 'e3-11',
        type: 'piece_delta',
        playerIds: ['kyeong-rim', 'yu-min', 'seok-jin'],
        pieceDelta: 1,
        label: 'Prison Bet Bonus',
        sectionHeading: 'Bonus for winning prison bet',
      },
    ],
  },
  {
    id: 'd3-snapshot',
    dayNumber: 3,
    episodeNumber: 6,
    order: 9,
    chapterTitle: 'Post-Main Match Snapshot',
    spoilerSafeTitle: 'Day 3 • Piece Standings',
    cardCategory: 'snapshot',
    recapSummary:
      'With 9 players left after the double elimination, Seok-jin and Dong-joo lead the table while See-won and Yeon-woo sit dangerously low.',
    events: [{ id: 'e3-12', type: 'snapshot', label: 'Post Main Match piece counts' }],
  },
  {
    id: 'd3-prison-prize',
    dayNumber: 3,
    episodeNumber: 6,
    order: 10,
    chapterTitle: 'Day 3 Prison & Word Tower',
    spoilerSafeTitle: 'Day 3 • Prison & Prize Match',
    cardCategory: 'prize',
    activeGameId: 'word-tower',
    recapSummary:
      'Yu-min and Kyeong-rim head to Prison while the remaining players fall short in Word Tower, leaving the Grand Prize frozen at ₩100,000,000.',
    events: [
      { id: 'e3-13', type: 'prison', playerIds: ['yu-min', 'kyeong-rim'], label: 'sent to PRISON' },
      {
        id: 'e3-14',
        type: 'prize_match',
        prizePotDelta: 0,
        label: 'Word Tower',
        detail: 'Players failed to add to the Grand Prize',
      },
    ],
  },

  // ================= DAY 4 =================
  {
    id: 'd4-zoo',
    dayNumber: 4,
    episodeNumber: 7,
    order: 11,
    chapterTitle: 'Main Match: Zoo',
    spoilerSafeTitle: 'Day 4 • Main Match',
    approxTimecode: '~08:15',
    cardCategory: 'match',
    activeGameId: 'zoo',
    recapSummary:
      'Joon-bin, Dong-joo, Kyeong-rim, and Yeon-woo read the hidden animal board best to earn +1 Piece each, while Seungkwan, ORBIT, Seok-jin, and See-won each drop a Piece.',
    events: [
      { id: 'e4-1', type: 'piece_delta', playerIds: ['joon-bin', 'dong-joo', 'kyeong-rim', 'yeon-woo'], pieceDelta: 1, label: 'Zoo' },
      { id: 'e4-2', type: 'piece_delta', playerIds: ['seungkwan', 'orbit', 'seok-jin', 'see-won'], pieceDelta: -1, label: 'Zoo' },
    ],
  },
  {
    id: 'd4-prison',
    dayNumber: 4,
    episodeNumber: 8,
    order: 12,
    chapterTitle: 'Day 4 Prison',
    spoilerSafeTitle: 'Day 4 • Prison',
    cardCategory: 'prison',
    recapSummary:
      'See-won and Seungkwan spend the night in Prison, where See-won uncovers a hidden clue and gains an extra Piece.',
    events: [
      { id: 'e4-3', type: 'prison', playerIds: ['see-won', 'seungkwan'], label: 'sent to PRISON' },
      { id: 'e4-4', type: 'piece_delta', playerIds: ['see-won'], pieceDelta: 1, label: 'Prison Clue Bonus' },
    ],
  },
  {
    id: 'd4-scales',
    dayNumber: 4,
    episodeNumber: 8,
    order: 13,
    chapterTitle: 'Prize Match: Scales',
    spoilerSafeTitle: 'Day 4 • Prize Match',
    approxTimecode: '~24:45',
    cardCategory: 'prize',
    activeGameId: 'scales',
    recapSummary:
      'Using systematic balance-scale eliminations, the Living Quarters group cracks Scales and pushes the Grand Prize pot up to ₩150,000,000.',
    events: [
      {
        id: 'e4-5',
        type: 'prize_match',
        prizePotDelta: 50_000_000,
        label: 'Scales',
        detail: 'Players succeeded and added ₩ 50,000,000 to the Grand Prize',
      },
    ],
  },

  // ================= DAY 5 =================
  {
    id: 'd5-grass-tiles',
    dayNumber: 5,
    episodeNumber: 9,
    order: 14,
    chapterTitle: 'Main Match: Grass Tiles',
    spoilerSafeTitle: 'Day 5 • Main Match',
    approxTimecode: '~05:00',
    cardCategory: 'match',
    activeGameId: 'grass-tiles',
    recapSummary:
      'Joon-bin spends 1 Piece for an advantage while Yu-min, Seungkwan, and Dong-joo dominate the lawn. Yeon-woo finishes last and is eliminated from the game.',
    events: [
      { id: 'e5-1', type: 'spend', playerIds: ['joon-bin'], pieceDelta: -1, label: 'Grass Tiles', detail: 'for an advantage' },
      { id: 'e5-2', type: 'piece_delta', playerIds: ['dong-joo'], pieceDelta: 1, label: 'Grass Tiles' },
      { id: 'e5-3', type: 'piece_delta', playerIds: ['yu-min', 'seungkwan'], pieceDelta: 2, label: 'Grass Tiles' },
      { id: 'e5-4', type: 'piece_delta', playerIds: ['yeon-woo'], pieceDelta: -1, label: 'Grass Tiles' },
      {
        id: 'e5-5',
        type: 'elimination',
        playerIds: ['yeon-woo'],
        label: 'has been eliminated',
        detail: 'Dropped to 0 Pieces in Grass Tiles',
      },
    ],
  },
  {
    id: 'd5-snapshot',
    dayNumber: 5,
    episodeNumber: 9,
    order: 15,
    chapterTitle: 'Post-Main Match Snapshot',
    spoilerSafeTitle: 'Day 5 • Piece Standings',
    approxTimecode: '~48:00',
    cardCategory: 'snapshot',
    recapSummary:
      'Eight players remain heading into Day 5 Prison, with Dong-joo and Yu-min leading while See-won and Seok-jin prepare to unlock the Prison secret.',
    events: [{ id: 'e5-6', type: 'snapshot', label: 'Post Main Match piece counts' }],
  },
  {
    id: 'd5-prison',
    dayNumber: 5,
    episodeNumber: 10,
    order: 16,
    chapterTitle: 'Day 5 Prison Secret',
    spoilerSafeTitle: 'Day 5 • Prison',
    approxTimecode: '~14:30',
    cardCategory: 'prison',
    recapSummary:
      'See-won and Seok-jin enter Prison together to unlock the hidden safe. See-won is eliminated in the secret challenge, while Seok-jin survives and claims a massive +10 Piece jackpot.',
    events: [
      { id: 'e5-7', type: 'prison', playerIds: ['see-won', 'seok-jin'], label: 'sent to PRISON' },
      {
        id: 'e5-8',
        type: 'elimination',
        playerIds: ['see-won'],
        label: 'has been eliminated',
        detail: 'Eliminated in the Prison secret challenge',
      },
      { id: 'e5-9', type: 'piece_delta', playerIds: ['seok-jin'], pieceDelta: 10, label: 'Prison Secret Jackpot' },
    ],
  },
  {
    id: 'd5-montage',
    dayNumber: 5,
    episodeNumber: 10,
    order: 17,
    chapterTitle: 'Prize Match: Montage',
    spoilerSafeTitle: 'Day 5 • Prize Match',
    cardCategory: 'prize',
    activeGameId: 'montage',
    recapSummary:
      'The remaining Living Quarters players reconstruct the composite visual clues in Montage, lifting the Grand Prize pot to ₩200,000,000.',
    events: [
      {
        id: 'e5-10',
        type: 'prize_match',
        prizePotDelta: 50_000_000,
        label: 'Montage',
        detail: 'Players succeeded and added ₩ 50,000,000 to the Grand Prize',
      },
    ],
  },

  // ================= DAY 6 =================
  {
    id: 'd6-equation-hilo',
    dayNumber: 6,
    episodeNumber: 11,
    order: 18,
    chapterTitle: 'Main Match: Equation Hi-Lo',
    spoilerSafeTitle: 'Day 6 • Main Match',
    cardCategory: 'match',
    activeGameId: 'equation-hi-lo',
    recapSummary:
      'In the deadliest poker-math showdown of the season, Kyeong-rim, Yu-min, Seungkwan, and Joon-bin all bust out. ORBIT stages a miraculous comeback from the brink while Seok-jin and Dong-joo lock in the Final 3.',
    events: [
      { id: 'e6-1', type: 'piece_delta', playerIds: ['orbit'], pieceDelta: 9, label: 'Equation Hi-Lo' },
      { id: 'e6-2', type: 'piece_delta', playerIds: ['seok-jin'], pieceDelta: 3, label: 'Equation Hi-Lo' },
      { id: 'e6-3', type: 'piece_delta', playerIds: ['dong-joo'], pieceDelta: 1, label: 'Equation Hi-Lo' },
      {
        id: 'e6-4',
        type: 'elimination',
        playerIds: ['kyeong-rim', 'yu-min', 'seungkwan', 'joon-bin'],
        label: 'has been eliminated',
        detail: 'Busted out in Equation Hi-Lo',
      },
    ],
  },
  {
    id: 'd6-prize-cut',
    dayNumber: 6,
    episodeNumber: 11,
    order: 19,
    chapterTitle: 'Prize Match: Four-Player Three-in-a-Row',
    spoilerSafeTitle: 'Day 6 • Prize Match & Final Cut',
    cardCategory: 'prize',
    activeGameId: 'four-player-three-in-a-row',
    recapSummary:
      'The Final 3 conquer Four-Player Three-in-a-Row to push the Grand Prize to its final ₩250,000,000 peak. With only two Finalist seats, Dong-joo finishes 3rd and is eliminated.',
    events: [
      {
        id: 'e6-5',
        type: 'prize_match',
        prizePotDelta: 50_000_000,
        label: 'Four-Player Three-in-a-Row',
        detail: 'Players succeeded and added ₩ 50,000,000 to the Grand Prize',
      },
      {
        id: 'e6-6',
        type: 'elimination',
        playerIds: ['dong-joo'],
        label: 'has been eliminated',
        detail: 'Finished 3rd in Piece standings before the Final',
      },
    ],
  },
  {
    id: 'd6-snapshot',
    dayNumber: 6,
    episodeNumber: 11,
    order: 20,
    chapterTitle: 'Final 2 Standings',
    spoilerSafeTitle: 'Day 6 • Finalist Standings',
    cardCategory: 'snapshot',
    recapSummary:
      'Only two players remain for the Championship Final: Ha Seok-jin (16 Pieces) vs. ORBIT (11 Pieces), playing for ₩250,000,000.',
    events: [{ id: 'e6-7', type: 'snapshot', label: 'Final 2 piece counts' }],
  },

  // ================= DAY 7 (FINALE) =================
  {
    id: 'd7-nine-mens-morris',
    dayNumber: 7,
    episodeNumber: 12,
    order: 21,
    chapterTitle: "Final Round 1: Nine Men's Morris",
    spoilerSafeTitle: 'Day 7 • Final Round 1',
    cardCategory: 'match',
    activeGameId: 'nine-mens-morris',
    recapSummary:
      "Ha Seok-jin and ORBIT clash in a tense tactical battle of mills and traps. Seok-jin breaks through ORBIT's defense to take a 1–0 lead in the Best-of-3 Final.",
    events: [
      {
        id: 'e7-1',
        type: 'piece_delta',
        playerIds: ['seok-jin'],
        pieceDelta: 1,
        label: "Nine Men's Morris (1–0 Final Lead)",
      },
    ],
  },
  {
    id: 'd7-hexagon-finale',
    dayNumber: 7,
    episodeNumber: 12,
    order: 22,
    chapterTitle: 'Final Round 2: Hexagon (Champion)',
    spoilerSafeTitle: 'Day 7 • Championship Finale',
    cardCategory: 'match',
    activeGameId: 'hexagon',
    recapSummary:
      "Under relentless 60-second memory pressure, Ha Seok-jin stays composed while ORBIT falters on key sums. Seok-jin sweeps the Final 2–0 to become Season 1 Champion and win ₩250,000,000!",
    events: [
      {
        id: 'e7-2',
        type: 'piece_delta',
        playerIds: ['seok-jin'],
        pieceDelta: 1,
        label: 'Season 1 Champion (2–0)',
      },
      {
        id: 'e7-3',
        type: 'elimination',
        playerIds: ['orbit'],
        label: 'Runner-Up (2nd Place)',
        detail: 'Defeated 2–0 in the Championship Final',
      },
    ],
  },
];
