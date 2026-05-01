export const simulationScenarios = [
  {
    id: 1,
    title: 'Cash Distribution Near Booth',
    description: 'Your supporters inform you that a rival candidate\'s team is distributing cash (₹500 notes) to voters near polling booth #47 in a low-income neighborhood.',
    options: [
      { id: 'a', text: 'Ignore it — focus on your own campaign', impact: -15, isCorrect: false, explanation: 'Ignoring a violation makes you complicit. As a responsible candidate, you should report it.' },
      { id: 'b', text: 'Report immediately to the Sector Officer and Booth Level Officer with evidence', impact: 20, isCorrect: true, explanation: 'Correct! Report to the Flying Squad/Sector Officer. Cash distribution is a corrupt practice under Section 123 of RPA 1951. ECI has expenditure observers specifically to catch this.' },
      { id: 'c', text: 'Send your own team to distribute more cash to counter them', impact: -30, isCorrect: false, explanation: 'This is a criminal offense! Cash distribution is bribery under Section 171B of IPC and a corrupt practice under RPA. Both candidates could be disqualified.' },
      { id: 'd', text: 'Post about it on social media immediately', impact: -5, isCorrect: false, explanation: 'Social media posts during silence period may violate Section 126 of RPA. Always report to officials first — they have legal authority to act immediately.' },
    ],
  },
  {
    id: 2,
    title: 'EVM Malfunction',
    description: 'At your strongest booth #23, the EVM shows an error during polling at 11 AM. About 120 voters have already voted. The queue is growing restless.',
    options: [
      { id: 'a', text: 'Demand that the Presiding Officer cancel all votes and restart with a new EVM', impact: -10, isCorrect: false, explanation: 'Already cast votes are valid — they\'re stored securely in the EVM. The RO replaces only the malfunctioning unit while preserving existing votes.' },
      { id: 'b', text: 'Ask your polling agent to verify the error and request a replacement EVM through proper channels', impact: 20, isCorrect: true, explanation: 'Correct! Your polling agent should note the error, inform the Presiding Officer, and request a replacement from the reserve stock. The 120 already-cast votes are safe in the sealed unit. Polling resumes with a new EVM — this is standard ECI protocol.' },
      { id: 'c', text: 'Tell voters to go to another booth to vote instead', impact: -20, isCorrect: false, explanation: 'Voters can ONLY vote at their assigned booth. Directing them elsewhere could be seen as voter suppression. The Presiding Officer handles replacements.' },
      { id: 'd', text: 'Demand that polling be stopped at this booth entirely', impact: -15, isCorrect: false, explanation: 'Stopping polls disenfranchises remaining voters. ECI has reserve EVMs at every constituency center specifically for replacements. Polling continues after replacement.' },
    ],
  },
  {
    id: 3,
    title: 'Supporter Blocking Voters',
    description: 'Your enthusiastic supporters have gathered outside booth #15 wearing your party colors and are inadvertently blocking the entrance. Some opposition voters look intimidated.',
    options: [
      { id: 'a', text: 'Tell supporters to stay but hand out pamphlets quietly', impact: -20, isCorrect: false, explanation: 'Distributing pamphlets or campaigning within 200 meters of a polling station is illegal under Section 130 of RPA 1951. This is a violation of the election law.' },
      { id: 'b', text: 'Immediately ask all supporters to move at least 200 meters from the booth', impact: 20, isCorrect: true, explanation: 'Correct! Section 130 of RPA 1951 prohibits canvassing within 200 meters of a polling station. Blocking access or intimidating voters is a serious offense. Good candidates ensure their supporters follow all rules.' },
      { id: 'c', text: 'It\'s fine — they\'re just showing support, not threatening anyone', impact: -15, isCorrect: false, explanation: 'Even unintentional intimidation is a violation. If opposition voters feel blocked, it could lead to a complaint, repolling, or even your election being challenged.' },
      { id: 'd', text: 'Ask them to remove party colors but let them stay near the booth', impact: -5, isCorrect: false, explanation: 'Better, but still wrong. The 200-meter rule applies regardless of what supporters wear. They must physically move away from the booth area.' },
    ],
  },
  {
    id: 4,
    title: 'Fake News About You',
    description: 'On the eve of polling, a viral WhatsApp message falsely claims you have a criminal case for fraud. It\'s completely fabricated but spreading fast.',
    options: [
      { id: 'a', text: 'Immediately file a complaint with the Returning Officer and ECI\'s MCMC (Media Certification and Monitoring Committee)', impact: 20, isCorrect: true, explanation: 'Correct! Report to MCMC and Returning Officer. ECI has a dedicated mechanism for handling fake news during elections. Also file a police complaint for defamation. During the silence period, avoid making public statements yourself.' },
      { id: 'b', text: 'Create your own viral message attacking the rival candidate', impact: -25, isCorrect: false, explanation: 'Retaliating with attacks violates MCC and could be defamation. Two wrongs don\'t make a right. Official channels exist for a reason.' },
      { id: 'c', text: 'Hold a press conference to deny the charges', impact: -10, isCorrect: false, explanation: 'If this is during the 48-hour silence period, a press conference about election matters violates Section 126 of RPA. File official complaints instead.' },
      { id: 'd', text: 'Ignore it — voters will know the truth', impact: -15, isCorrect: false, explanation: 'Ignoring viral misinformation is risky. In the digital age, uncorrected fake news can significantly impact voter behavior. Use official channels to counter it.' },
    ],
  },
  {
    id: 5,
    title: 'Campaign Expenditure Limit',
    description: 'Your campaign manager informs you that you\'ve spent ₹38 lakh of your ₹40 lakh limit with 3 days of campaigning left. You had planned a big rally.',
    options: [
      { id: 'a', text: 'Proceed with the rally — ₹2 lakh should be enough with some cuts', impact: 5, isCorrect: false, explanation: 'Risky! A big rally typically costs more than ₹2 lakh. If expenditure observers catch you exceeding the limit, you face disqualification under Section 10A of RPA.' },
      { id: 'b', text: 'Cancel the rally and switch to low-cost door-to-door and social media campaign', impact: 20, isCorrect: true, explanation: 'Correct! Staying within the expenditure limit is crucial. Door-to-door campaigning is highly effective and costs much less. ECI expenditure observers track spending carefully. Smart budget management wins elections!' },
      { id: 'c', text: 'Ask party workers to pay for the rally from their own pockets (unofficial spending)', impact: -25, isCorrect: false, explanation: 'Shadow expenditure or proxy spending through workers is a corrupt practice. ECI observers track ALL spending on behalf of a candidate, not just direct expenses.' },
      { id: 'd', text: 'Take a loan to fund the remaining campaign', impact: -10, isCorrect: false, explanation: 'The expenditure limit counts all spending regardless of funding source. A loan doesn\'t increase your legal spending cap — it just changes how you pay for it.' },
    ],
  },
  {
    id: 6,
    title: 'Booth Capturing Attempt',
    description: 'Your polling agent at booth #31 calls to say armed goons entered the booth, threatened the Presiding Officer, and are trying to capture the EVM.',
    options: [
      { id: 'a', text: 'Send your own supporters to fight back and protect the booth', impact: -30, isCorrect: false, explanation: 'Sending supporters to a violent situation is extremely dangerous and illegal. Violence at a polling booth will likely result in repolling — and possibly criminal charges against everyone involved.' },
      { id: 'b', text: 'Immediately call the police, Sector Officer, and report to the Returning Officer', impact: 20, isCorrect: true, explanation: 'Correct! Booth capturing is a cognizable offense under Section 135A of RPA 1951. Central Armed Police Forces are deployed specifically for this. The RO can order repolling at compromised booths.' },
      { id: 'c', text: 'Ask your agent to record video and post it online as evidence', impact: 0, isCorrect: false, explanation: 'While documentation is good, this is a law-and-order emergency. Call the police FIRST. Your agent should prioritize their own safety. Recording can happen but reporting to authorities is the priority.' },
      { id: 'd', text: 'Contact media channels to cover the incident immediately', impact: -5, isCorrect: false, explanation: 'Media coverage is important but the immediate need is police intervention. Contact authorities first, then media. Booth capturing requires armed response, not just cameras.' },
    ],
  },
];

// Budget allocation impact calculations for Round 2
export const budgetImpacts = {
  doorToDoor: { label: 'Door-to-Door', description: 'Reaches 30% more rural voters. High personal impact.', multiplier: 1.3 },
  rallies: { label: 'Rallies', description: 'Creates visibility and momentum. Best for urban areas.', multiplier: 1.1 },
  socialMedia: { label: 'Social Media', description: 'Targets young voters (18-35). Cost-effective reach.', multiplier: 1.2 },
  printTv: { label: 'Print/TV Ads', description: 'Broad reach but expensive. Older voter demographic.', multiplier: 1.0 },
};

// Nomination eligibility checks for Round 1
export const eligibilityChecks = [
  { question: 'Are you at least 25 years old?', correctAnswer: true, rule: 'Article 173 — Minimum age for MLA is 25 years' },
  { question: 'Are you an Indian citizen?', correctAnswer: true, rule: 'Only Indian citizens can contest elections' },
  { question: 'Do you have any criminal conviction with 2+ years imprisonment?', correctAnswer: false, rule: 'Section 8 of RPA 1951 — Disqualification on conviction' },
  { question: 'Do you hold any office of profit under the government?', correctAnswer: false, rule: 'Article 191 — Disqualification for holding office of profit' },
];
