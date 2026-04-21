'use strict';
/* ============================================
   ELECTIQ — INTERACTIVE ELECTION GUIDE v2.0
   ============================================ */

/* ── DATA ─────────────────────────────────── */

const FACTS = [
  "North Dakota is the only U.S. state that doesn't require voter registration — just show up with a valid ID!",
  "More than 158 million Americans voted in the 2020 presidential election — the highest number in U.S. history.",
  "5 U.S. presidents have won the presidency despite losing the popular vote.",
  "Oregon has conducted all elections entirely by mail since 2000, pioneering the practice.",
  "The Electoral College hasn't always had 538 members — it changes after every census.",
  "The U.S. holds elections on a Tuesday because 19th-century voters needed Monday to travel by horse.",
  "The 26th Amendment (1971) lowered the voting age from 21 to 18, adding 11 million new potential voters.",
  "Maine and Nebraska are the only states that can split their electoral votes between candidates.",
  "The first U.S. presidential election was held in 1788–1789. George Washington ran unopposed.",
  "As of 2024, over 240 million Americans are eligible to vote — about 72% of the total population.",
];

const STATE_DATA = {
  AL:{name:'Alabama',reg:15,online:false,sameDay:false,earlyDays:0,early:false,id:'Strict Photo ID',mail:'Excuse Required',note:'No early voting. Online registration not available.',url:'https://www.alabamavotes.gov'},
  AK:{name:'Alaska',reg:30,online:true,sameDay:false,earlyDays:15,early:true,id:'No ID Required',mail:'No Excuse Needed',note:'Military & overseas voters have special expedited rules.',url:'https://voterregistration.alaska.gov'},
  AZ:{name:'Arizona',reg:29,online:true,sameDay:false,earlyDays:27,early:true,id:'Strict Photo ID',mail:'No Excuse Needed',note:'Active early voters receive a mail ballot automatically each election.',url:'https://azsos.gov/elections'},
  AR:{name:'Arkansas',reg:30,online:true,sameDay:false,earlyDays:15,early:true,id:'Strict Photo ID',mail:'Excuse Required',note:'ID must include name and photo.',url:'https://www.sos.arkansas.gov/elections'},
  CA:{name:'California',reg:15,online:true,sameDay:true,earlyDays:29,early:true,id:'No ID Required',mail:'Universal — All Voters',note:'All registered voters automatically receive a mail ballot.',url:'https://www.sos.ca.gov/elections'},
  CO:{name:'Colorado',reg:1,online:true,sameDay:true,earlyDays:15,early:true,id:'No ID Required',mail:'Universal — All Voters',note:'All registered voters automatically receive a mail ballot. Signature verification.',url:'https://www.sos.state.co.us/voter'},
  CT:{name:'Connecticut',reg:0,online:true,sameDay:true,earlyDays:14,early:true,id:'No ID Required',mail:'No Excuse Needed',note:'Same-day registration available. Early voting introduced in 2024.',url:'https://portal.ct.gov/sots/Election-Services'},
  DE:{name:'Delaware',reg:24,online:true,sameDay:false,earlyDays:10,early:true,id:'Non-Photo ID',mail:'No Excuse Needed',note:'In-person absentee voting available at county offices.',url:'https://elections.delaware.gov'},
  DC:{name:'Washington D.C.',reg:0,online:true,sameDay:true,earlyDays:10,early:true,id:'No ID Required',mail:'Universal — All Voters',note:'All registered voters receive a mail ballot automatically.',url:'https://www.dcboe.org'},
  FL:{name:'Florida',reg:29,online:true,sameDay:false,earlyDays:10,early:true,id:'Strict Photo ID',mail:'No Excuse Needed',note:'Photo ID must include a signature.',url:'https://dos.myflorida.com/elections'},
  GA:{name:'Georgia',reg:28,online:true,sameDay:false,earlyDays:19,early:true,id:'Strict Photo ID',mail:'No Excuse Needed',note:'Absentee ballot now requires ID number or a copy of your ID.',url:'https://sos.ga.gov/elections-division'},
  HI:{name:'Hawaii',reg:0,online:true,sameDay:true,earlyDays:10,early:true,id:'No ID Required',mail:'Universal — All Voters',note:'All registered voters automatically receive a mail ballot.',url:'https://elections.hawaii.gov'},
  ID:{name:'Idaho',reg:0,online:true,sameDay:true,earlyDays:0,early:false,id:'Non-Photo ID',mail:'No Excuse Needed',note:'Same-day registration available at polling places. Student IDs accepted.',url:'https://sos.idaho.gov/elections-division'},
  IL:{name:'Illinois',reg:0,online:true,sameDay:true,earlyDays:40,early:true,id:'No ID Required',mail:'No Excuse Needed',note:'One of the longest early voting windows in the country — 40 days!',url:'https://www.elections.il.gov'},
  IN:{name:'Indiana',reg:29,online:true,sameDay:false,earlyDays:28,early:true,id:'Strict Photo ID',mail:'Excuse Required',note:'Absentee ballot requires a qualifying excuse.',url:'https://www.in.gov/sos/elections'},
  IA:{name:'Iowa',reg:0,online:true,sameDay:true,earlyDays:29,early:true,id:'Non-Photo ID',mail:'No Excuse Needed',note:'Same-day registration at early voting sites and on Election Day.',url:'https://sos.iowa.gov/elections'},
  KS:{name:'Kansas',reg:21,online:true,sameDay:false,earlyDays:20,early:true,id:'Strict Photo ID',mail:'No Excuse Needed',note:'First-time voters have additional documentation requirements.',url:'https://sos.ks.gov/elections'},
  KY:{name:'Kentucky',reg:29,online:true,sameDay:false,earlyDays:13,early:true,id:'Strict Photo ID',mail:'Excuse Required',note:'No-excuse absentee voting suspended after pandemic-era rules.',url:'https://elect.ky.gov'},
  LA:{name:'Louisiana',reg:30,online:true,sameDay:false,earlyDays:7,early:true,id:'Strict Photo ID',mail:'Excuse Required',note:'Uses jungle primaries — all candidates appear on one ballot regardless of party.',url:'https://www.sos.la.gov/ElectionsAndVoting'},
  ME:{name:'Maine',reg:0,online:true,sameDay:true,earlyDays:30,early:true,id:'No ID Required',mail:'No Excuse Needed',note:'Uses ranked-choice voting for federal elections — a pioneering system.',url:'https://www.maine.gov/sos/cec/elec'},
  MD:{name:'Maryland',reg:0,online:true,sameDay:true,earlyDays:8,early:true,id:'No ID Required',mail:'No Excuse Needed',note:'Same-day registration available through Election Day at early voting centers.',url:'https://elections.maryland.gov'},
  MA:{name:'Massachusetts',reg:10,online:true,sameDay:false,earlyDays:11,early:true,id:'Non-Photo ID',mail:'No Excuse Needed',note:'Permanent no-excuse mail voting enacted in 2022.',url:'https://www.sec.state.ma.us/ele'},
  MI:{name:'Michigan',reg:0,online:true,sameDay:true,earlyDays:9,early:true,id:'No ID Required',mail:'No Excuse Needed',note:'Same-day registration added by 2022 constitutional amendment.',url:'https://mvic.sos.state.mi.us'},
  MN:{name:'Minnesota',reg:0,online:true,sameDay:true,earlyDays:46,early:true,id:'No ID Required',mail:'No Excuse Needed',note:'Longest early voting window among all states — up to 46 days before Election Day.',url:'https://mnvotes.sos.state.mn.us'},
  MS:{name:'Mississippi',reg:30,online:false,sameDay:false,earlyDays:0,early:false,id:'Strict Photo ID',mail:'Excuse Required',note:'No early voting. No online registration. Among the strictest voting rules.',url:'https://www.sos.ms.gov/elections-voting'},
  MO:{name:'Missouri',reg:28,online:true,sameDay:false,earlyDays:6,early:true,id:'Non-Photo ID',mail:'Excuse Required',note:'Absentee voting requires a qualifying excuse.',url:'https://www.sos.mo.gov/elections'},
  MT:{name:'Montana',reg:0,online:true,sameDay:true,earlyDays:30,early:true,id:'Non-Photo ID',mail:'No Excuse Needed',note:'Some counties automatically mail ballots to all active voters.',url:'https://sosmt.gov/elections'},
  NE:{name:'Nebraska',reg:15,online:true,sameDay:false,earlyDays:30,early:true,id:'Non-Photo ID',mail:'No Excuse Needed',note:'Uses proportional electoral vote allocation by congressional district.',url:'https://www.sos.nebraska.gov/elections'},
  NV:{name:'Nevada',reg:0,online:true,sameDay:true,earlyDays:15,early:true,id:'Non-Photo ID',mail:'Universal — All Voters',note:'All registered voters receive a mail ballot automatically.',url:'https://www.nvsos.gov/sos'},
  NH:{name:'New Hampshire',reg:0,online:false,sameDay:true,earlyDays:0,early:false,id:'Non-Photo ID',mail:'Excuse Required',note:'Same-day registration at polls. No traditional early voting period.',url:'https://www.sos.nh.gov/elections'},
  NJ:{name:'New Jersey',reg:21,online:true,sameDay:false,earlyDays:9,early:true,id:'No ID Required',mail:'No Excuse Needed',note:'All registered voters receive mail ballot applications automatically.',url:'https://www.state.nj.us/state/elections'},
  NM:{name:'New Mexico',reg:0,online:true,sameDay:true,earlyDays:28,early:true,id:'No ID Required',mail:'No Excuse Needed',note:'Same-day registration available through Election Day.',url:'https://www.sos.nm.gov/voting-and-elections'},
  NY:{name:'New York',reg:25,online:true,sameDay:false,earlyDays:10,early:true,id:'No ID Required',mail:'No Excuse Needed',note:'No-excuse absentee voting enacted in 2021. Large early voting network.',url:'https://www.elections.ny.gov'},
  NC:{name:'North Carolina',reg:0,online:true,sameDay:true,earlyDays:19,early:true,id:'Non-Photo ID',mail:'No Excuse Needed',note:'Same-day registration only during the early voting period.',url:'https://www.ncsbe.gov'},
  ND:{name:'North Dakota',reg:-1,online:false,sameDay:false,earlyDays:15,early:true,id:'Strict Photo ID',mail:'No Excuse Needed',note:'⭐ No voter registration required! Just show a valid ID and you can vote.',url:'https://vip.sos.nd.gov'},
  OH:{name:'Ohio',reg:28,online:true,sameDay:false,earlyDays:28,early:true,id:'Non-Photo ID',mail:'No Excuse Needed',note:'Early voting begins 4 weeks before Election Day.',url:'https://www.ohiosos.gov/elections'},
  OK:{name:'Oklahoma',reg:25,online:true,sameDay:false,earlyDays:3,early:true,id:'Strict Photo ID',mail:'Excuse Required',note:'Very short early voting window — only 3 days.',url:'https://www.ok.gov/elections'},
  OR:{name:'Oregon',reg:21,online:true,sameDay:true,earlyDays:14,early:true,id:'No ID Required',mail:'Universal — All Voters',note:'Oregon has voted entirely by mail since 2000 — a pioneer state for mail voting.',url:'https://sos.oregon.gov/voting-elections'},
  PA:{name:'Pennsylvania',reg:15,online:true,sameDay:false,earlyDays:50,early:true,id:'Non-Photo ID',mail:'No Excuse Needed',note:'No-excuse mail voting since 2020. Key swing state with 19 electoral votes.',url:'https://www.vote.pa.gov'},
  RI:{name:'Rhode Island',reg:30,online:true,sameDay:false,earlyDays:20,early:true,id:'Non-Photo ID',mail:'No Excuse Needed',note:'Photo ID preferred but not strictly required.',url:'https://vote.sos.ri.gov'},
  SC:{name:'South Carolina',reg:30,online:true,sameDay:false,earlyDays:0,early:false,id:'Non-Photo ID',mail:'No Excuse Needed',note:'No traditional early voting, but in-person absentee is available.',url:'https://www.scvotes.gov'},
  SD:{name:'South Dakota',reg:15,online:true,sameDay:false,earlyDays:46,early:true,id:'Non-Photo ID',mail:'No Excuse Needed',note:'46-day early voting window — one of the longest.',url:'https://sdsos.gov/elections-voting'},
  TN:{name:'Tennessee',reg:30,online:true,sameDay:false,earlyDays:20,early:true,id:'Strict Photo ID',mail:'Excuse Required',note:'Student photo IDs not accepted. Must use state-issued ID.',url:'https://sos.tn.gov/elections'},
  TX:{name:'Texas',reg:30,online:false,sameDay:false,earlyDays:17,early:true,id:'Strict Photo ID',mail:'Excuse Required',note:'No online registration. One of the strictest ID and mail ballot states.',url:'https://www.votetexas.gov'},
  UT:{name:'Utah',reg:0,online:true,sameDay:true,earlyDays:14,early:true,id:'Non-Photo ID',mail:'Universal — All Voters',note:'All registered voters receive a mail ballot. In-person polling places available too.',url:'https://elections.utah.gov'},
  VT:{name:'Vermont',reg:0,online:true,sameDay:true,earlyDays:45,early:true,id:'No ID Required',mail:'Universal — All Voters',note:'All registered voters receive a mail ballot. Same-day registration.',url:'https://www.sec.state.vt.us/elections'},
  VA:{name:'Virginia',reg:22,online:true,sameDay:false,earlyDays:45,early:true,id:'Non-Photo ID',mail:'No Excuse Needed',note:'Expanded early voting since 2021. No-excuse absentee available.',url:'https://www.elections.virginia.gov'},
  WA:{name:'Washington',reg:8,online:true,sameDay:true,earlyDays:18,early:true,id:'No ID Required',mail:'Universal — All Voters',note:'Vote-by-mail state since 2011. All voters receive a ballot automatically.',url:'https://www.sos.wa.gov/elections'},
  WV:{name:'West Virginia',reg:21,online:true,sameDay:false,earlyDays:13,early:true,id:'Non-Photo ID',mail:'No Excuse Needed',note:'No-excuse absentee enacted for all elections.',url:'https://sos.wv.gov/elections'},
  WI:{name:'Wisconsin',reg:0,online:true,sameDay:true,earlyDays:14,early:true,id:'Strict Photo ID',mail:'No Excuse Needed',note:'Same-day registration at polls. Strict photo ID requirement.',url:'https://myvote.wi.gov'},
  WY:{name:'Wyoming',reg:14,online:true,sameDay:true,earlyDays:40,early:true,id:'Non-Photo ID',mail:'No Excuse Needed',note:'Same-day registration available on Election Day.',url:'https://sos.wyo.gov/elections'},
};

const GLOSSARY_TERMS = [
  {term:'Absentee Ballot',letter:'A',cat:'voting',def:'A ballot cast by a voter who cannot or chooses not to go to their polling place on Election Day. Can be mailed in or dropped off at an official drop box in advance.'},
  {term:'At-Large',letter:'A',cat:'government',def:'An elected official who represents an entire jurisdiction (entire state, city) rather than a specific district. For example, U.S. Senators are elected "at-large" statewide.'},
  {term:'Ballot Measure',letter:'B',cat:'voting',def:'A question placed directly on the ballot for voters to decide — such as a proposed law, constitutional amendment, bond issue, or local policy change. Also called a referendum or proposition.'},
  {term:'Caucus',letter:'C',cat:'primary',def:'A meeting of registered party members who publicly express their candidate preferences, often by physically moving to different areas of a room. Iowa famously uses caucuses. More time-consuming than a standard primary.'},
  {term:'Certified Results',letter:'C',cat:'process',def:'The official, legally binding vote totals from an election after all ballots have been counted, verified, and approved by election authorities. Different from media "projections" on election night.'},
  {term:'Congressional District',letter:'C',cat:'government',def:'A geographic area that elects one member to the U.S. House of Representatives. Each state has at least one district; larger states can have dozens. Boundaries are redrawn every 10 years after the census.'},
  {term:'Delegate',letter:'D',cat:'primary',def:'A party representative who attends the national nominating convention and casts votes for the presidential nominee based on primary or caucus results from their state.'},
  {term:'Down-Ballot',letter:'D',cat:'voting',def:'Races appearing lower on a ballot than top-of-ticket offices like President. Includes U.S. Senators, Representatives, governors, state legislators, local judges, and school board members.'},
  {term:'Electoral College',letter:'E',cat:'process',def:'The body of 538 electors established by the U.S. Constitution that formally elects the President and Vice President. A candidate needs 270 electoral votes to win.'},
  {term:'Electoral Vote',letter:'E',cat:'process',def:'A vote cast by a member of the Electoral College. Each state has electors equal to its congressional delegation (House seats + 2 Senators). Most states use winner-take-all.'},
  {term:'Filibuster',letter:'F',cat:'government',def:'A Senate procedure where a member extends debate indefinitely to delay or prevent a vote on legislation. It can be ended by a "cloture" vote requiring 60 of 100 senators to agree.'},
  {term:'General Election',letter:'G',cat:'process',def:'The main election held in November where voters choose between candidates from different parties for federal, state, and local offices. The winner becomes the officeholder.'},
  {term:'Gerrymandering',letter:'G',cat:'government',def:'Manipulating electoral district boundaries to give one political party an unfair advantage over another. Named after Governor Elbridge Gerry whose 1812 district resembled a salamander.'},
  {term:'Incumbent',letter:'I',cat:'candidates',def:'The current holder of a political office who is running for re-election. Incumbents generally enjoy name recognition, fundraising advantages, and higher win rates than challengers.'},
  {term:'Inauguration',letter:'I',cat:'process',def:'The formal ceremony in which the newly elected President is sworn into office. Held on January 20th at the U.S. Capitol, with the oath administered by the Chief Justice of the Supreme Court.'},
  {term:'Independent Voter',letter:'I',cat:'voting',def:'A voter who is not officially registered with any political party. Also called "unaffiliated voters" — the fastest-growing segment of the U.S. electorate, now exceeding 40% in many states.'},
  {term:'Jungle Primary',letter:'J',cat:'primary',def:'A primary where all candidates from all parties appear on a single ballot. The top two vote-getters advance to the general election regardless of party. Used in California, Washington, and Louisiana.'},
  {term:'Midterm Election',letter:'M',cat:'process',def:'Congressional elections held midway through a presidential term (e.g., 2026). All 435 House seats and roughly one-third of Senate seats are up for election. Presidents often lose seats in Congress during midterms.'},
  {term:'Open Primary',letter:'O',cat:'primary',def:'A primary election where any registered voter can participate regardless of their party registration. Allows crossover voting — e.g., a Democrat can vote in the Republican primary.'},
  {term:'Partisan',letter:'P',cat:'candidates',def:'Strongly supporting a particular party\'s positions. A "partisan election" lists candidates with their party affiliation. "Nonpartisan" races (common for judges and school boards) omit party labels.'},
  {term:'Plurality',letter:'P',cat:'process',def:'Receiving more votes than any other candidate, regardless of whether you win a majority (50%+). Most U.S. elections use plurality rules — also called "first past the post."'},
  {term:'Political Party',letter:'P',cat:'candidates',def:'An organized group of people sharing political views who work together to elect candidates. The two dominant U.S. parties are the Democratic Party and the Republican Party.'},
  {term:'Polling Place',letter:'P',cat:'voting',def:'The official location where voters go to cast ballots on Election Day, assigned based on their registered home address. Usually schools, libraries, churches, or community centers.'},
  {term:'Popular Vote',letter:'P',cat:'process',def:'The total votes cast directly by citizens across the country. A candidate can win the popular vote but lose the presidency if they don\'t earn 270 electoral votes (this has happened 5 times).'},
  {term:'Primary Election',letter:'P',cat:'primary',def:'An election within a party to choose its candidate for the general election. Primary winners advance to compete against other party nominees. Presidential primaries award delegates, not direct nominations.'},
  {term:'Provisional Ballot',letter:'P',cat:'voting',def:'A ballot used when there\'s a question about a voter\'s eligibility at the polls. Set aside and counted only after officials verify registration — your vote still counts if everything checks out.'},
  {term:'Ranked-Choice Voting',letter:'R',cat:'process',def:'Voters rank candidates 1st, 2nd, 3rd, etc. If no candidate gets 50%+, the last-place candidate is eliminated and their votes are redistributed. Used in Maine and Alaska for federal elections.'},
  {term:'Redistricting',letter:'R',cat:'government',def:'Redrawing electoral district boundaries every 10 years after the census to reflect population changes. Highly political — control over redistricting can significantly advantage one party for a decade.'},
  {term:'Referendum',letter:'R',cat:'voting',def:'A direct vote by the electorate on a specific policy question or proposed law. Unlike elections for candidates, referendums decide policy questions directly (e.g., marijuana legalization, bond measures).'},
  {term:'Runoff Election',letter:'R',cat:'process',def:'A second election held when no candidate wins the required vote threshold in the first election. Common in Southern states. U.S. Senate runoffs in Georgia (2021) determined control of the Senate.'},
  {term:'Split Ticket',letter:'S',cat:'voting',def:'Voting for candidates from different parties for different offices on the same ballot. The opposite is "straight-ticket" voting — choosing all candidates from a single party across all offices.'},
  {term:'Superdelegate',letter:'S',cat:'primary',def:'Unpledged delegates at the Democratic National Convention — party officials and leaders who can support any candidate. Reformed in 2018: they cannot vote on the first ballot unless a candidate already has a majority.'},
  {term:'Swing State',letter:'S',cat:'process',def:'A state where neither party dominates, making outcomes uncertain and campaigns highly competitive. Current swing states include Pennsylvania, Michigan, Wisconsin, Arizona, Georgia, Nevada, and North Carolina.'},
  {term:'Third Party',letter:'T',cat:'candidates',def:'Any political party other than the two major parties. Third parties face structural barriers including ballot access laws, winner-take-all systems, and debate exclusion thresholds. Libertarian and Green are the largest third parties.'},
  {term:'Voter Registration',letter:'V',cat:'voting',def:'The process of officially adding your name to voter rolls, required before voting in most states. You can register online at vote.gov, by mail, in person, or at many government agencies including the DMV.'},
  {term:'Write-In Candidate',letter:'W',cat:'candidates',def:'A candidate not listed on the official ballot whose name voters write in manually. Most states require write-in candidates to register in advance for their votes to be counted.'},
];

const TIMELINE_EVENTS = [
  {month:'Jan–Mar (Year Before)',title:'Candidacy Announcements',tag:'primary',tagLabel:'Pre-Primary',side:'left',desc:'Prospective presidential candidates announce campaigns and file with the FEC (Federal Election Commission). Early fundraising begins as candidates build teams and refine their platforms. Super PACs form and begin advertising.'},
  {month:'Jan–Jun (Election Year)',title:'Voter Registration Deadlines Approach',tag:'registration',tagLabel:'Registration',side:'right',desc:'Most states accept voter registrations on a rolling basis. Deadlines vary — some states allow same-day registration, others require registering 15–30 days before Election Day. Visit vote.gov to check your state\'s specific deadline.'},
  {month:'February',title:'Iowa Caucus & Primary Season Begins',tag:'primary',tagLabel:'Primary',side:'left',desc:'Primary season traditionally kicks off with early states. Voters in each party select their preferred nominee. Primaries are state-run elections; caucuses are party-run meetings where voters publicly express their preferences and delegates are awarded.'},
  {month:'March — Super Tuesday',title:'⭐ Super Tuesday Primaries',tag:'primary',tagLabel:'Primary',side:'right',desc:'The biggest single day of primary voting. Over a dozen states hold primaries simultaneously, awarding a large number of delegates. Super Tuesday results often clarify who will be each party\'s frontrunner — and sometimes all but end competitive races.'},
  {month:'June',title:'Primary Season Concludes',tag:'primary',tagLabel:'Primary',side:'left',desc:'The last state primaries are completed. Candidates who have secured enough pledged delegates are their party\'s presumptive nominees. Delegate counts are finalized ahead of the national conventions. Rival candidates often drop out and endorse the frontrunner.'},
  {month:'July–August',title:'🎉 National Party Conventions',tag:'general',tagLabel:'Convention',side:'right',desc:'The Democratic and Republican parties hold their national conventions. Delegates officially vote to nominate the presidential and vice-presidential candidates. Nominees deliver acceptance speeches and unveil their general election campaign platforms.'},
  {month:'September–October',title:'Presidential & VP Debates',tag:'general',tagLabel:'Campaign',side:'left',desc:'Nationally televised presidential and vice-presidential debates give candidates a platform to contrast policies and records. Debate performances can significantly shift public opinion. Candidates also hold rallies and raise funds for the final stretch.'},
  {month:'October — Early Voting',title:'Early & Absentee Voting Opens',tag:'registration',tagLabel:'Registration',side:'right',desc:'Many states offer early in-person voting (typically 15–45 days before Election Day) and mail-in/absentee ballots. Check your state\'s deadline — mail-in ballot requests often close 1–2 weeks before Election Day. Don\'t wait until the last minute!'},
  {month:'First Tuesday, November',title:'🗳️ Election Day — General Election',tag:'general',tagLabel:'Election Day',side:'left',desc:'The General Election is held on the first Tuesday after the first Monday in November. Polls are open from early morning to evening (hours vary by state). Citizens vote for President, Congress, and many state and local offices and ballot measures.'},
  {month:'November Evening',title:'Media Projections & Initial Results',tag:'results',tagLabel:'Results',side:'right',desc:'Networks and news organizations project winners as votes are counted. Important: projections are NOT official results. States with large mail-in vote totals (CA, AZ, WI) may take days or even weeks to fully count. The official count comes from each state\'s certified results.'},
  {month:'December',title:'⚖️ Electoral College Votes',tag:'results',tagLabel:'Electoral Vote',side:'left',desc:'Electors meet in their state capitals to cast official Electoral College votes for President and VP. There are 538 total electoral votes; a candidate needs 270 to win. Most states use winner-take-all; Maine and Nebraska use proportional allocation.'},
  {month:'January 6',title:'Congress Certifies Results',tag:'results',tagLabel:'Certification',side:'right',desc:'A joint session of Congress meets to officially count and certify the Electoral College votes. The Vice President presides as President of the Senate. If no candidate reaches 270, the House chooses the President via a contingent election (only happened twice in history).'},
  {month:'January 20',title:'🎖️ Inauguration Day',tag:'general',tagLabel:'Inauguration',side:'left',desc:'At noon on January 20th, the President-elect takes the Oath of Office at the U.S. Capitol, administered by the Chief Justice of the Supreme Court. The Inaugural Address sets the tone for the new administration. The peaceful transfer of power is complete.'},
];

const STEPS_DATA = [
  {num:1,label:'Check Your Eligibility',icon:'✅',gradient:'linear-gradient(135deg,#667eea,#764ba2)',badge:'Before Anything Else',
   body:`<p>Before registering, confirm you meet the federal eligibility requirements to vote in U.S. elections. Requirements are set by the Constitution, federal law, and individual states.</p>
         <p>The core federal requirements: (1) You must be a <strong>U.S. citizen</strong>, (2) You must be <strong>at least 18 years old</strong> on or before Election Day, and (3) You must be a <strong>resident</strong> of the state where you're registering. Most states also require you not be currently serving a felony sentence, though rules vary widely.</p>`,
   tips:[{icon:'🇺🇸',text:'U.S. citizenship is required — permanent residents and visa holders cannot vote.'},{icon:'🎂',text:'Must be 18 by Election Day. Some states let 17-year-olds vote in primaries if they\'ll be 18 by the general.'},{icon:'🏠',text:'Register where you live now. College students can choose their home OR school address.'},{icon:'⚖️',text:'Felony conviction rules vary by state — some restore voting rights automatically after release.'}]},
  {num:2,label:'Register to Vote',icon:'📋',gradient:'linear-gradient(135deg,#f093fb,#f5576c)',badge:'Deadline Varies by State',
   body:`<p>Voter registration adds your name to the official voter rolls. Without it, you cannot vote in most states. Methods include online, by mail, and in person — and deadlines range from same-day to 30 days before the election.</p>
         <p>Register <strong>online</strong> at <strong>vote.gov</strong>, <strong>by mail</strong> using the National Voter Registration Form, or <strong>in person</strong> at your county election office, DMV, or other government agencies. Update your registration any time you move or change your name.</p>`,
   tips:[{icon:'💻',text:'Visit vote.gov for official registration links for every U.S. state.'},{icon:'📅',text:'Check your state\'s deadline — it ranges from same-day to 30 days before Election Day.'},{icon:'📮',text:'Mailed registration forms must be postmarked by the deadline, not received.'},{icon:'🔄',text:'Re-register if you move, change your name, or switch party affiliation.'}]},
  {num:3,label:'Find Your Polling Place',icon:'📍',gradient:'linear-gradient(135deg,#4facfe,#00f2fe)',badge:'Before Election Day',
   body:`<p>Your polling place is assigned based on your registered address. Voting at the wrong location could result in your ballot not counting. Even if you plan to vote by mail, it's good to know your assigned polling place as backup.</p>
         <p>Find your polling place using the locator at <strong>vote.gov</strong>, your state's official election website, or by contacting your local county election office. Bring all required documents whenever you vote.</p>`,
   tips:[{icon:'🗺️',text:'Use vote.gov or your state\'s website to find your exact polling location.'},{icon:'⏰',text:'Check polling hours — most open 6–7 AM and close 7–8 PM, but it varies by state.'},{icon:'🪪',text:'Bring a valid ID: 35 states require photo ID, others accept non-photo IDs or affidavits.'},{icon:'🚗',text:'Plan transportation in advance — many nonprofits offer free rides to polls on Election Day.'}]},
  {num:4,label:'Research Candidates & Issues',icon:'🔍',gradient:'linear-gradient(135deg,#43e97b,#38f9d7)',badge:'Before Voting',
   body:`<p>Informed voters make the greatest impact. Beyond the presidential race, your ballot likely includes congressional races, local offices, judges, and ballot measures — all of which directly affect your community more than most federal races do.</p>
         <p>Use official candidate websites, nonpartisan voter guides (like from your local League of Women Voters chapter), and reputable news sources. Your county election office usually publishes a <strong>sample ballot</strong> you can review in advance.</p>`,
   tips:[{icon:'📰',text:'Get a sample ballot from your county election office so nothing surprises you at the polls.'},{icon:'⚖️',text:'Ballotpedia.org provides nonpartisan profiles on candidates and ballot measures.'},{icon:'🏛️',text:'Don\'t overlook down-ballot races — local judges, sheriffs, and school boards matter enormously.'},{icon:'📱',text:'The VoteSmart app provides candidate profiles, voting records, and issue positions.'}]},
  {num:5,label:'Cast Your Vote',icon:'🗳️',gradient:'linear-gradient(135deg,#fa709a,#fee140)',badge:'Election Day',
   body:`<p>On Election Day, go to your assigned polling place. Bring any required ID and your completed sample ballot if you prepared one. If lines are long — <strong>stay in line</strong>. Federal law protects your right to vote if you\'re in line when polls close.</p>
         <p>If you requested a mail-in or absentee ballot, follow your state's specific instructions — including envelopes, signatures, and return method. Consider dropping it at an official drop box rather than mailing it close to the deadline.</p>`,
   tips:[{icon:'🕰️',text:'Arrive early if possible — busiest before work (7–9 AM) and after work (5–7 PM).'},{icon:'✉️',text:'Mail-in ballot? Drop it off instead of mailing if it\'s close to the deadline.'},{icon:'🙋',text:'Poll workers are there to help — ask if you\'re unsure about anything.'},{icon:'🔁',text:'Made a mistake on your ballot? Ask for a new one ("spoil" the old) before submitting.'}]},
  {num:6,label:'Track Results & Stay Engaged',icon:'📊',gradient:'linear-gradient(135deg,#a18cd1,#fbc2eb)',badge:'After Election Day',
   body:`<p>After polls close, results begin rolling in as counties count votes. Understanding the difference between unofficial media projections and official certified results is important — final results can take days or weeks.</p>
         <p>After voting, stay engaged: contact elected officials, attend town halls, follow the issues you care about, and vote in local and off-year elections too. Democracy is a continuous process — not just a single day every four years.</p>`,
   tips:[{icon:'📡',text:'Follow AP Elections or your state\'s official results page — not just social media.'},{icon:'📬',text:'Most states let you track your ballot online to confirm it was received and counted.'},{icon:'🗓️',text:'Results are certified weeks after Election Day — early projections are not final.'},{icon:'📣',text:'Stay civically engaged year-round. Local elections have huge impact and low turnout.'}]},
];

const FAQ_DATA = [
  {keys:['electoral college','electoral votes','electors','how does voting work','270'],q:'How does the Electoral College work?',
   answer:`<p>The <strong>Electoral College</strong> is the constitutional system used to elect the U.S. President. Here's the breakdown:</p>
   <p>📊 <strong>538 total electors</strong> — equal to Congress (435 House + 100 Senate + 3 for D.C.). A candidate needs <strong>270 electoral votes</strong> to win.</p>
   <p>📍 Each state gets electors equal to its congressional delegation. California has 54; Wyoming has 3. Most states use <strong>winner-take-all</strong> — win the state's popular vote (even by 1 vote) and you get all its electors. Maine and Nebraska allocate proportionally.</p>
   <p>🗓️ Electors meet in their state capitals in <strong>December</strong> to cast official votes, which Congress certifies on January 6th.</p>`},
  {keys:['register','registration','how to register','sign up to vote','where to register'],q:'How do I register to vote?',
   answer:`<p>Registering is simple! Here are your options:</p>
   <p>💻 <strong>Online:</strong> Visit <strong>vote.gov</strong> — select your state for the official registration portal. Works in most states.</p>
   <p>📮 <strong>By Mail:</strong> Download the National Voter Registration Form, fill it out, and mail it to your local election office.</p>
   <p>🏛️ <strong>In Person:</strong> Register at your county clerk's office, DMV, or other government agencies (many automatically offer registration during other transactions).</p>
   <p>⚠️ <strong>Check your deadline!</strong> Deadlines range from same-day registration to 30 days before the election. Check your state's rules in the State Info section above.</p>`},
  {keys:['primary','caucus','primaries','nomination','how are candidates chosen'],q:'What is a primary election?',
   answer:`<p>A <strong>primary election</strong> is how political parties select their nominees for the general election.</p>
   <p>🗳️ <strong>Direct Primary:</strong> Voters cast secret ballots for their preferred candidate. The candidate with the most delegates wins the party nomination. Most states use this method.</p>
   <p>🤝 <strong>Caucus:</strong> Voters gather publicly and express preferences — used by some states. More time-consuming, but some voters prefer the community aspect.</p>
   <p>📋 <strong>Open vs. Closed:</strong> In <em>open primaries</em>, any registered voter can participate. In <em>closed primaries</em>, only registered party members can vote in that party's primary.</p>`},
  {keys:['absentee','mail','mail-in','vote by mail','absentee ballot'],q:'How does voting by mail work?',
   answer:`<p><strong>Mail-in / Absentee voting</strong> lets you vote without visiting a polling place. Process:</p>
   <p>1️⃣ <strong>Request a ballot</strong> by your state's deadline (usually 1–2 weeks before Election Day). Some states automatically send ballots to all registered voters.</p>
   <p>2️⃣ <strong>Fill it out</strong> privately, following instructions carefully — usually requires signing an envelope.</p>
   <p>3️⃣ <strong>Return it</strong> by mail (check deadline — must arrive or be postmarked by a specific date) or drop it at an official ballot drop box or election office.</p>
   <p>📱 Most states let you <strong>track your ballot</strong> online to confirm it was received and counted.</p>`},
  {keys:['id','identification','photo id','what do i bring','voter id','id requirement'],q:'What ID do I need to vote?',
   answer:`<p>ID requirements vary by state — here's the general breakdown:</p>
   <p>📸 <strong>Strict Photo ID (~15 states):</strong> Must show government-issued photo ID (driver's license, passport, state ID). Examples: Texas, Georgia, Indiana, Wisconsin.</p>
   <p>🪪 <strong>Non-Strict Photo ID (~20 states):</strong> Photo ID preferred, but alternatives (utility bills, affidavits) accepted. Examples: Michigan, Virginia, Ohio.</p>
   <p>✅ <strong>No ID Required (~15 states + D.C.):</strong> Voters sign a poll book. Examples: California, New York, Illinois, Massachusetts.</p>
   <p>🔍 Always verify at <strong>vote.gov</strong> before going to the polls. Use the State Info section for your specific state's requirements.</p>`},
  {keys:['swing state','battleground','purple state','competitive state','key states'],q:'What is a swing state?',
   answer:`<p>A <strong>swing state</strong> (also called a battleground or purple state) is where neither major party has a clear advantage — making the outcome genuinely uncertain.</p>
   <p>💰 These states receive enormous campaign attention — most candidate visits, TV ads, and ground operation resources flow into swing states because they determine election outcomes.</p>
   <p>🗺️ Current swing states generally include: <strong>Pennsylvania, Michigan, Wisconsin, Arizona, Georgia, Nevada,</strong> and <strong>North Carolina</strong> — though this shifts over time as demographics change.</p>
   <p>⚖️ In contrast, "safe" states reliably vote for one party. California and New York → reliably Democratic; Alabama and Wyoming → reliably Republican.</p>`},
  {keys:['congress','senate','house','representative','term','election cycle','midterm'],q:'How are congressional elections different?',
   answer:`<p>Congressional elections follow different cycles from presidential elections:</p>
   <p>🏛️ <strong>House of Representatives:</strong> All 435 seats are up for election every <strong>2 years</strong>. Representatives serve 2-year terms and are assigned to specific geographic districts.</p>
   <p>🏛️ <strong>Senate:</strong> 100 senators serve <strong>6-year terms</strong>, with one-third facing re-election every 2 years. Each state has exactly 2 senators regardless of population.</p>
   <p>📅 <strong>Midterm Elections:</strong> Congressional elections held in the middle of a presidential term (e.g., 2026, 2030). Historically, the president's party tends to lose seats during midterms.</p>`},
  {keys:['delegate','delegates','superdelegate','pledged','how are delegates awarded'],q:'What are delegates in a primary?',
   answer:`<p><strong>Delegates</strong> are party representatives who attend the national convention and vote to nominate the presidential candidate.</p>
   <p>🗳️ <strong>Pledged Delegates:</strong> Awarded proportionally based on primary/caucus results. Win 40% of primary votes → get roughly 40% of that state's pledged delegates (Democratic rules). Republicans often use winner-take-all or winner-take-most systems.</p>
   <p>🌟 <strong>Superdelegates (Democrats only):</strong> Unpledged party officials and leaders. Reformed in 2018 — they cannot vote on the first ballot unless a candidate already has a majority of pledged delegates.</p>
   <p>🏆 A candidate must secure a majority of pledged delegates to win the nomination outright. Otherwise, a "contested convention" can occur.</p>`},
  {keys:['third party','independent','green party','libertarian','third parties'],q:'Can third-party candidates win?',
   answer:`<p>Third-party candidates face significant structural challenges but play important roles in U.S. elections.</p>
   <p>⚖️ The <strong>winner-take-all Electoral College</strong> makes it very difficult to win presidential electoral votes without winning a state's popular vote outright.</p>
   <p>📺 <strong>Debate access:</strong> The Commission on Presidential Debates historically required polling at 15% to participate — nearly impossible for third parties.</p>
   <p>🔑 <strong>Ballot access:</strong> Third parties must collect thousands of signatures in each state just to appear on the ballot.</p>
   <p>✅ Despite this, third parties have won at the state and local level, and can influence national outcomes by drawing votes from major-party candidates. The Libertarian and Green parties are the largest third parties.</p>`},
  {keys:['inauguration','sworn in','oath','january 20','president-elect'],q:'What happens at the inauguration?',
   answer:`<p><strong>Inauguration Day</strong> occurs on <strong>January 20th</strong> following a presidential election year.</p>
   <p>📜 The President-elect takes the <strong>Oath of Office</strong>, administered by the Chief Justice of the Supreme Court, on the steps of the U.S. Capitol at noon. The Constitution specifies the exact 35-word oath.</p>
   <p>🎤 The new President delivers an <strong>Inaugural Address</strong> outlining their vision and priorities. Some (Lincoln, FDR, JFK, Reagan) are among the most memorable speeches in American history.</p>
   <p>🎉 The transition of power is complete at noon on January 20th — even before the ceremony formally ends. The day continues with a parade, celebratory balls, and other events.</p>`},
];

const QUIZ_QUESTIONS = [
  {q:'How many electoral votes are needed to win the U.S. presidency?',options:['265','270','300','350'],correct:1,exp:'A candidate needs exactly 270 of 538 total electoral votes. If no one reaches 270, the House of Representatives decides who becomes President.'},
  {q:'On what day is the U.S. General Election always held?',options:['First Monday of November','First Tuesday after the first Monday in November','November 1st each year','Last Tuesday of October'],correct:1,exp:'By federal law since 1845, the General Election is held on the first Tuesday after the first Monday in November.'},
  {q:'What event is "Super Tuesday" in U.S. presidential elections?',options:['The day electoral votes are certified','A day in early March when many states hold primaries simultaneously','Election Day in the fall','The day debates are scheduled'],correct:1,exp:'Super Tuesday is when the most states hold presidential primary elections on the same day, often in March. Results frequently determine the frontrunner for each party\'s nomination.'},
  {q:'How long is a term for a U.S. House Representative?',options:['2 years','4 years','6 years','8 years'],correct:0,exp:'House Representatives serve 2-year terms, meaning all 435 seats are up for election every two years — including during midterm elections.'},
  {q:'Which two states do NOT use the winner-take-all system for electoral votes?',options:['California and Texas','Maine and Nebraska','Florida and Pennsylvania','Ohio and Michigan'],correct:1,exp:'Maine and Nebraska allocate electoral votes proportionally — 2 for the statewide winner and 1 per congressional district winner — so they can split their votes between candidates.'},
  {q:'Who administers the presidential Oath of Office at the Inauguration?',options:['Outgoing President','Speaker of the House','Chief Justice of the Supreme Court','Senate Majority Leader'],correct:2,exp:'The Chief Justice of the Supreme Court administers the presidential Oath of Office during Inauguration, held at the U.S. Capitol on January 20th at noon.'},
  {q:'What is a "closed primary" election?',options:['A primary held secretly','Only registered party members can vote in that party\'s primary','A primary with no incumbent candidate','A primary where results are kept secret for a week'],correct:1,exp:'In a closed primary, only voters registered with a specific party can participate in that party\'s primary. Open primaries allow any registered voter to participate in any party\'s primary.'},
  {q:'How many total U.S. Senators are there?',options:['50','100','150','200'],correct:1,exp:'Each of the 50 states has exactly 2 Senators, for a total of 100 U.S. Senators. Senators serve 6-year terms, with roughly one-third up for election every 2 years.'},
  {q:'What is gerrymandering?',options:['A type of primary election','Manipulating district boundaries to give one party an advantage','A strategy used in presidential debates','A term for legal ballot challenges'],correct:1,exp:'Gerrymandering is manipulating electoral district boundaries to benefit one political party. Named after Governor Elbridge Gerry, whose 1812 district resembled a salamander.'},
  {q:'What is ranked-choice voting (RCV)?',options:['Voters choose only their top candidate','Voters rank candidates in order of preference; if no majority, last-place is eliminated and votes redistributed','Votes are counted multiple times for accuracy','Elected officials rank their preferred policies'],correct:1,exp:'In ranked-choice voting, voters rank candidates 1st, 2nd, 3rd, etc. If no candidate reaches 50%, the lowest-ranked candidate is eliminated and their votes go to the next choice. Maine and Alaska use RCV for federal elections.'},
];

const SUGGESTIONS = [
  'How does the Electoral College work?',
  'How do I register to vote?',
  'What is a primary election?',
  'What ID do I need to vote?',
  'What are swing states?',
  'How does mail-in voting work?',
  'Can third-party candidates win?',
];

const POPULAR_STATES = ['CA','TX','NY','FL','PA','OH'];

/* ── UTILITIES ────────────────────────────── */
function esc(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

let toastTimers = [];
function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `<span>${type === 'success' ? '✅' : type === 'warn' ? '⚠️' : 'ℹ️'}</span><span>${msg}</span>`;
  container.appendChild(t);
  const timer = setTimeout(() => {
    t.classList.add('out');
    setTimeout(() => t.remove(), 320);
  }, 3200);
  toastTimers.push(timer);
  t.addEventListener('click', () => { t.classList.add('out'); setTimeout(() => t.remove(), 320); });
}

function animateCounter(el, target, duration = 1600) {
  const start = performance.now();
  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };
  requestAnimationFrame(update);
}

/* ── CONFETTI ─────────────────────────────── */
function startConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const ctx = canvas.getContext('2d');
  const colors = ['#3b82f6','#8b5cf6','#ec4899','#10b981','#f59e0b','#ef4444','#06b6d4'];
  const particles = [];

  class Particle {
    constructor(delay) {
      this.reset();
      this.y = -20 - Math.random() * 100;
      this.delay = delay;
      this.born = false;
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = -10;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.size = Math.random() * 9 + 4;
      this.speed = Math.random() * 3 + 2;
      this.angle = Math.random() * 360;
      this.spin = Math.random() * 10 - 5;
      this.drift = Math.random() * 3 - 1.5;
      this.shape = Math.random() > 0.5 ? 'rect' : 'circle';
    }
    update() {
      this.y += this.speed;
      this.x += this.drift;
      this.angle += this.spin;
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle * Math.PI / 180);
      ctx.fillStyle = this.color;
      if (this.shape === 'rect') ctx.fillRect(-this.size / 2, -this.size / 4, this.size, this.size / 2);
      else { ctx.beginPath(); ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    }
  }

  for (let i = 0; i < 180; i++) particles.push(new Particle(i * 15));

  let started = performance.now();
  let frame;
  function animate(now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let active = 0;
    particles.forEach(p => {
      if (now - started < p.delay) return;
      p.update(); p.draw();
      if (p.y < canvas.height + 30) active++;
    });
    if (active > 0 || now - started < 3000) frame = requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  frame = requestAnimationFrame(animate);
  setTimeout(() => { cancelAnimationFrame(frame); ctx.clearRect(0, 0, canvas.width, canvas.height); }, 7000);
}

/* ── READING PROGRESS ─────────────────────── */
function initScrollProgress() {
  const bar = document.getElementById('reading-progress');
  const onScroll = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = total > 0 ? (window.scrollY / total * 100) + '%' : '0%';
    bar.setAttribute('aria-valuenow', Math.round(window.scrollY / total * 100));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ── BACK TO TOP ──────────────────────────── */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400), { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ── THEME TOGGLE ─────────────────────────── */
function initThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  const html = document.documentElement;
  const saved = localStorage.getItem('electiq-theme') || 'dark';
  html.setAttribute('data-theme', saved);
  btn.textContent = saved === 'dark' ? '☀️' : '🌙';

  btn.addEventListener('click', () => {
    const curr = html.getAttribute('data-theme');
    const next = curr === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    btn.textContent = next === 'dark' ? '☀️' : '🌙';
    localStorage.setItem('electiq-theme', next);
    showToast(`Switched to ${next} mode`, 'info');
  });
}

/* ── KEYBOARD SHORTCUTS ───────────────────── */
function initKeyboardShortcuts() {
  const modal = document.getElementById('shortcuts-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const shortcutsBtn = document.getElementById('shortcuts-btn');
  const sections = ['hero','overview','timeline','steps','state-lookup','glossary','faq','quiz'];

  const openModal = () => modal.classList.remove('hidden');
  const closeModal = () => modal.classList.add('hidden');

  shortcutsBtn.addEventListener('click', openModal);
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  document.addEventListener('keydown', e => {
    const tag = document.activeElement?.tagName?.toLowerCase();
    const inInput = tag === 'input' || tag === 'textarea' || tag === 'select';

    if (e.key === 'Escape') { closeModal(); return; }
    if (inInput) return;

    if (e.key === '?') { openModal(); return; }
    if (e.key === 't' || e.key === 'T') { document.getElementById('theme-toggle').click(); return; }
    if (e.key === 'Home') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (e.key === '/') { e.preventDefault(); document.getElementById('chat-input')?.focus(); showToast('Q&A focused — type your question!', 'info'); return; }
    if (e.key === 'g' || e.key === 'G') { e.preventDefault(); document.getElementById('glossary-search')?.focus(); showToast('Glossary search focused', 'info'); return; }
    const idx = parseInt(e.key) - 1;
    if (!isNaN(idx) && idx >= 0 && idx < sections.length) {
      document.getElementById(sections[idx])?.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

/* ── SHARE BUTTON ─────────────────────────── */
function initShareBtn() {
  const btn = document.getElementById('share-btn');
  btn.addEventListener('click', async () => {
    const shareData = { title: 'ElectIQ — Election Guide', text: 'Learn the U.S. election process interactively!', url: window.location.href };
    try {
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        showToast('Link copied to clipboard! 🔗', 'success');
      }
    } catch { showToast('Link copied to clipboard! 🔗', 'success'); }
  });
}

/* ── NAVBAR ───────────────────────────────── */
function initNav() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger-btn');
  const navLinks = document.getElementById('nav-links');
  const allLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
    highlightNav();
  }, { passive: true });

  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
  });
  document.addEventListener('click', e => {
    if (!navbar.contains(e.target)) navLinks.classList.remove('open');
  });
  allLinks.forEach(link => link.addEventListener('click', () => navLinks.classList.remove('open')));

  function highlightNav() {
    const ids = ['overview','timeline','steps','state-lookup','glossary','faq','quiz'];
    let current = '';
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 150) current = id;
    });
    allLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${current}`));
  }
}

/* ── HERO ─────────────────────────────────── */
function initHero() {
  // Fade in elements
  const elems = ['.hero-badge','.hero-title','.facts-ticker','.hero-subtitle','.hero-actions','.countdown-wrap','.hero-stats'];
  elems.forEach((sel, i) => {
    const el = document.querySelector(sel);
    if (!el) return;
    el.style.cssText = 'opacity:0;transform:translateY(28px)';
    setTimeout(() => { el.style.cssText = 'transition:opacity 0.7s ease,transform 0.7s ease;opacity:1;transform:translateY(0)'; }, 150 + i * 110);
  });

  // Ballot card
  const card = document.querySelector('.ballot-card');
  if (card) { card.style.cssText = 'opacity:0;transform:translateY(-50%) scale(0.9)'; setTimeout(() => { card.style.cssText = 'transition:opacity 0.7s ease,transform 0.7s ease;opacity:1;transform:translateY(-50%) scale(1)'; }, 700); }

  // Animated counters (trigger when visible)
  const statsSection = document.querySelector('.hero-stats');
  const counterObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll('.stat-number[data-target]').forEach(el => animateCounter(el, parseInt(el.dataset.target)));
      counterObserver.disconnect();
    }
  }, { threshold: 0.5 });
  if (statsSection) counterObserver.observe(statsSection);

  // Facts Ticker
  let tickIdx = 0;
  const tickerText = document.getElementById('ticker-text');
  const showFact = () => {
    if (!tickerText) return;
    tickerText.classList.add('fade');
    setTimeout(() => { tickerText.textContent = FACTS[tickIdx % FACTS.length]; tickerText.classList.remove('fade'); tickIdx++; }, 500);
  };
  if (tickerText) { tickerText.textContent = FACTS[0]; tickIdx = 1; }
  setInterval(showFact, 6000);

  // Countdown timer
  const target = new Date('2026-11-03T09:00:00');
  const update = () => {
    const now = new Date();
    const diff = target - now;
    if (diff <= 0) {
      document.getElementById('c-days').textContent = '00';
      document.getElementById('c-hours').textContent = '00';
      document.getElementById('c-mins').textContent = '00';
      document.getElementById('c-secs').textContent = '00';
      return;
    }
    const pad = n => String(n).padStart(2,'0');
    document.getElementById('c-days').textContent  = pad(Math.floor(diff / 86400000));
    document.getElementById('c-hours').textContent = pad(Math.floor((diff % 86400000) / 3600000));
    document.getElementById('c-mins').textContent  = pad(Math.floor((diff % 3600000) / 60000));
    document.getElementById('c-secs').textContent  = pad(Math.floor((diff % 60000) / 1000));
  };
  update();
  setInterval(update, 1000);

  // Ballot card interaction
  document.querySelectorAll('.ballot-option').forEach(opt => {
    const activate = () => {
      document.querySelectorAll('.ballot-option').forEach(o => {
        o.classList.remove('selected');
        const chk = o.querySelector('.ballot-check');
        if (chk) { chk.className = 'ballot-check-empty'; chk.textContent = ''; }
      });
      opt.classList.add('selected');
      const el = opt.querySelector('.ballot-check-empty, .ballot-check');
      if (el) { el.className = 'ballot-check'; el.textContent = '✓'; }
    };
    opt.addEventListener('click', activate);
    opt.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') activate(); });
  });

  // Submit button
  const submitBtn = document.getElementById('ballot-submit-btn');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      const selected = document.querySelector('.ballot-option.selected .ballot-opt-title')?.textContent || 'an option';
      showToast(`Practice vote cast for: ${selected} 🗳️`, 'success');
      submitBtn.textContent = '✓ Ballot Cast!';
      submitBtn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
      setTimeout(() => { submitBtn.textContent = 'Cast Practice Ballot 🗳️'; submitBtn.style.background = ''; }, 2500);
    });
  }
}

/* ── SCROLL ANIMATIONS ────────────────────── */
function initScrollAnimations() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 90);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('[data-animate], .overview-card').forEach(el => obs.observe(el));
}

/* ── TIMELINE ─────────────────────────────── */
function initTimeline() {
  let currentFilter = 'all';
  renderTimeline('all');

  document.getElementById('timeline-filters').addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTimeline(currentFilter);
  });
}

function renderTimeline(filter) {
  const container = document.getElementById('timeline-container');
  const empty = document.getElementById('timeline-empty');
  container.innerHTML = '';

  const filtered = TIMELINE_EVENTS.filter(e => filter === 'all' || e.tag === filter);
  if (filtered.length === 0) { empty.classList.remove('hidden'); return; }
  empty.classList.add('hidden');

  filtered.forEach((evt, i) => {
    const item = document.createElement('div');
    item.className = `timeline-item ${evt.side === 'right' ? 'right' : ''}`;
    item.setAttribute('role', 'listitem');
    item.innerHTML = `
      <div class="timeline-dot" title="Click card to expand" aria-hidden="true"></div>
      <div class="timeline-card" id="tc-${i}" role="button" aria-expanded="false" tabindex="0">
        <div class="timeline-month">${esc(evt.month)}</div>
        <div class="timeline-event-title">${esc(evt.title)}</div>
        <span class="timeline-tag tag-${esc(evt.tag)}">${esc(evt.tagLabel)}</span>
        <div class="timeline-desc" id="tcd-${i}">${evt.desc}</div>
      </div>`;
    container.appendChild(item);

    setTimeout(() => item.classList.add('visible'), 50 + i * 55);

    const card = item.querySelector('.timeline-card');
    const desc = item.querySelector('.timeline-desc');
    const toggle = () => {
      const isOpen = desc.classList.contains('show');
      document.querySelectorAll('.timeline-desc.show').forEach(d => { d.classList.remove('show'); d.closest('.timeline-card').classList.remove('expanded'); d.closest('.timeline-card').setAttribute('aria-expanded','false'); });
      if (!isOpen) { desc.classList.add('show'); card.classList.add('expanded'); card.setAttribute('aria-expanded','true'); }
    };
    card.addEventListener('click', toggle);
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') toggle(); });
  });
}

/* ── STEPS ────────────────────────────────── */
let activeStep = 0;

function renderSteps() {
  const nav = document.getElementById('steps-nav');
  const area = document.getElementById('steps-content-area');
  nav.innerHTML = ''; area.innerHTML = '';

  STEPS_DATA.forEach((step, i) => {
    // Nav item
    const navItem = document.createElement('div');
    navItem.className = `step-nav-item${i === 0 ? ' active' : ''}`;
    navItem.id = `snav-${i}`;
    navItem.innerHTML = `<div class="step-num">${step.num}</div><div class="step-nav-label">${esc(step.label)}</div>`;
    navItem.addEventListener('click', () => setStep(i));
    nav.appendChild(navItem);

    // Content panel
    const tips = step.tips.map(t => `<div class="tip-item"><span class="tip-icon">${t.icon}</span><span class="tip-text">${esc(t.text)}</span></div>`).join('');
    const panel = document.createElement('div');
    panel.className = `step-content${i === 0 ? ' active' : ''}`;
    panel.id = `sc-${i}`;
    panel.innerHTML = `
      <div class="step-header">
        <div class="step-icon-big" style="background:${step.gradient}">${step.icon}</div>
        <div class="step-title-wrap">
          <h3>${esc(step.label)}</h3>
          <span class="step-badge">${esc(step.badge)}</span>
        </div>
      </div>
      <div class="step-body">${step.body}<div class="step-tips">${tips}</div></div>
      <div class="step-nav-btns">
        <button class="btn btn-secondary" id="prev-${i}" onclick="setStep(${i-1})" ${i===0?'style="visibility:hidden"':''}>← Previous</button>
        <span class="step-progress-label">Step ${step.num} of ${STEPS_DATA.length}</span>
        <button class="btn btn-primary"   id="next-${i}" onclick="setStep(${i+1})" ${i===STEPS_DATA.length-1?'style="visibility:hidden"':''}>Next →</button>
      </div>`;
    area.appendChild(panel);
  });
}

window.setStep = function(i) {
  if (i < 0 || i >= STEPS_DATA.length) return;
  activeStep = i;
  document.querySelectorAll('.step-nav-item').forEach((n,j) => n.classList.toggle('active', j===i));
  document.querySelectorAll('.step-content').forEach((c,j) => c.classList.toggle('active', j===i));
  const fill = document.getElementById('steps-fill');
  const label = document.getElementById('steps-progress-text');
  if (fill) fill.style.width = `${((i+1)/STEPS_DATA.length*100).toFixed(1)}%`;
  if (label) label.textContent = `Step ${i+1} of ${STEPS_DATA.length}`;
  if (i === STEPS_DATA.length - 1) showToast('🎉 You\'ve reviewed all 6 steps! Great civic preparation.', 'success');
};

/* ── STATE LOOKUP ─────────────────────────── */
function initStateLookup() {
  const select = document.getElementById('state-select');
  const popStates = document.getElementById('popular-states');

  // Populate dropdown
  const sorted = Object.entries(STATE_DATA).sort((a,b) => a[1].name.localeCompare(b[1].name));
  sorted.forEach(([code, s]) => {
    const opt = document.createElement('option');
    opt.value = code; opt.textContent = s.name;
    select.appendChild(opt);
  });

  // Quick-pick chips
  POPULAR_STATES.forEach(code => {
    const s = STATE_DATA[code];
    const chip = document.createElement('button');
    chip.className = 'pop-chip'; chip.textContent = s.name; chip.dataset.code = code;
    chip.addEventListener('click', () => { select.value = code; showStateInfo(code); });
    popStates.appendChild(chip);
  });

  select.addEventListener('change', () => { if (select.value) showStateInfo(select.value); });
}

function showStateInfo(code) {
  const s = STATE_DATA[code];
  if (!s) return;
  const panel = document.getElementById('state-info-panel');
  const placeholder = document.getElementById('state-placeholder');

  const regText = s.reg === -1 ? 'No Registration Required!' : s.reg === 0 ? 'Same Day Registration' : `${s.reg} Days Before Election`;
  const regClass = s.reg <= 0 ? 'sic-yes' : s.reg >= 30 ? 'sic-warn' : 'sic-info';
  const idClass = s.id.startsWith('No') ? 'sic-yes' : s.id.startsWith('Strict') ? 'sic-no' : 'sic-warn';
  const mailClass = s.mail.startsWith('Universal') ? 'sic-yes' : s.mail.includes('Excuse Required') ? 'sic-no' : 'sic-warn';

  panel.innerHTML = `
    <div class="state-name-header">
      <h3>🗺️ ${esc(s.name)}</h3>
      <span class="state-name-tag">${esc(code)}</span>
    </div>
    <div class="state-info-grid">
      <div class="state-info-card"><span class="sic-icon">📅</span><div><div class="sic-label">Registration Deadline</div><div class="sic-value ${regClass}">${esc(regText)}</div></div></div>
      <div class="state-info-card"><span class="sic-icon">💻</span><div><div class="sic-label">Online Registration</div><div class="sic-value ${s.online?'sic-yes':'sic-no'}">${s.online?'✅ Available':'❌ Not Available'}</div></div></div>
      <div class="state-info-card"><span class="sic-icon">⚡</span><div><div class="sic-label">Same-Day Registration</div><div class="sic-value ${s.sameDay?'sic-yes':'sic-no'}">${s.sameDay?'✅ Available':'❌ Not Available'}</div></div></div>
      <div class="state-info-card"><span class="sic-icon">🗓️</span><div><div class="sic-label">Early Voting</div><div class="sic-value ${s.early?'sic-yes':'sic-no'}">${s.early?`✅ Up to ${s.earlyDays} days early`:'❌ Not Available'}</div></div></div>
      <div class="state-info-card"><span class="sic-icon">🪪</span><div><div class="sic-label">Photo ID Requirement</div><div class="sic-value ${idClass}">${esc(s.id)}</div></div></div>
      <div class="state-info-card"><span class="sic-icon">📬</span><div><div class="sic-label">Mail-In / Absentee</div><div class="sic-value ${mailClass}">${esc(s.mail)}</div></div></div>
    </div>
    <div class="state-note">💡 ${esc(s.note)}</div>
    <div class="state-link-btn">
      <a href="${esc(s.url)}" target="_blank" rel="noopener" class="btn btn-primary">
        🔗 Official ${esc(s.name)} Election Site
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>
      </a>
    </div>`;

  placeholder.classList.add('hidden');
  panel.classList.remove('hidden');
  panel.style.animation = 'fadeUp 0.4s ease';
  showToast(`Loaded ${s.name} voting info ✓`, 'success');
}

/* ── GLOSSARY ─────────────────────────────── */
function initGlossary() {
  const grid = document.getElementById('glossary-grid');
  const search = document.getElementById('glossary-search');
  const clearBtn = document.getElementById('glossary-clear');
  const alphaContainer = document.getElementById('glossary-alphabet');
  const empty = document.getElementById('glossary-empty');
  const noMatch = document.getElementById('glossary-no-match');
  const countEl = document.getElementById('glossary-count');
  const resetBtn = document.getElementById('glossary-reset-btn');
  let activeLetter = '';

  // Build alphabet buttons (only letters that have terms)
  const letters = [...new Set(GLOSSARY_TERMS.map(t => t.letter))].sort();
  const allLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  allLetters.forEach(l => {
    const btn = document.createElement('button');
    btn.className = `letter-btn${!letters.includes(l) ? ' disabled' : ''}`;
    btn.textContent = l; btn.dataset.letter = l;
    btn.setAttribute('aria-label', `Filter by ${l}`);
    if (!letters.includes(l)) btn.setAttribute('aria-disabled', 'true');
    btn.addEventListener('click', () => {
      if (!letters.includes(l)) return;
      if (activeLetter === l) { activeLetter = ''; btn.classList.remove('active'); filterGlossary(search.value, ''); return; }
      document.querySelectorAll('.letter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeLetter = l;
      filterGlossary(search.value, l);
    });
    alphaContainer.appendChild(btn);
  });

  // Render all terms initially
  filterGlossary('', '');

  search.addEventListener('input', () => {
    const q = search.value.trim();
    clearBtn.classList.toggle('hidden', !q);
    filterGlossary(q, activeLetter);
  });
  clearBtn.addEventListener('click', () => {
    search.value = ''; clearBtn.classList.add('hidden');
    filterGlossary('', activeLetter);
    search.focus();
  });
  resetBtn.addEventListener('click', () => {
    search.value = ''; activeLetter = '';
    document.querySelectorAll('.letter-btn').forEach(b => b.classList.remove('active'));
    clearBtn.classList.add('hidden');
    filterGlossary('', '');
  });

  function filterGlossary(query, letter) {
    const q = query.toLowerCase().trim();
    const filtered = GLOSSARY_TERMS.filter(t => {
      const matchesLetter = !letter || t.letter === letter;
      const matchesQuery = !q || t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q);
      return matchesLetter && matchesQuery;
    });

    grid.innerHTML = '';
    empty.classList.toggle('hidden', filtered.length > 0);
    if (noMatch) noMatch.textContent = query;
    countEl.textContent = `${filtered.length} term${filtered.length !== 1 ? 's' : ''}`;

    filtered.forEach(t => {
      const item = document.createElement('div');
      item.className = 'glossary-term-item';
      item.setAttribute('role', 'listitem');
      item.innerHTML = `
        <div class="term-header">
          <div class="term-left">
            <span class="term-name">${esc(t.term)}</span>
            <span class="term-cat cat-${esc(t.cat)}">${esc(t.cat)}</span>
          </div>
          <span class="term-toggle">+</span>
        </div>
        <div class="term-def">${esc(t.def)}</div>`;
      const header = item.querySelector('.term-header');
      const def = item.querySelector('.term-def');
      header.addEventListener('click', () => item.classList.toggle('open'));
      header.style.cursor = 'pointer';
      grid.appendChild(item);
    });
  }
}

/* ── CHAT / FAQ ───────────────────────────── */
function initChat() {
  const input = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send-btn');
  const clearBtn = document.getElementById('chat-clear-btn');
  const suggestionsContainer = document.getElementById('suggestions-container');

  SUGGESTIONS.forEach(s => {
    const chip = document.createElement('button');
    chip.className = 'suggestion-chip'; chip.textContent = s;
    chip.addEventListener('click', () => handleQuery(s));
    suggestionsContainer.appendChild(chip);
  });

  sendBtn.addEventListener('click', () => handleQuery(input.value));
  input.addEventListener('keydown', e => { if (e.key === 'Enter') handleQuery(input.value); });
  clearBtn.addEventListener('click', () => {
    const chatWindow = document.getElementById('chat-window');
    const welcome = document.getElementById('welcome-bubble');
    chatWindow.innerHTML = '';
    chatWindow.appendChild(welcome);
    showToast('Chat cleared 🗑️', 'info');
  });
}

function findAnswer(query) {
  const q = query.toLowerCase().trim();
  for (const item of FAQ_DATA) {
    if (item.keys.some(k => q.includes(k))) return item;
  }
  const words = q.split(/\s+/).filter(w => w.length > 3);
  for (const item of FAQ_DATA) {
    if (words.some(w => item.keys.some(k => k.includes(w)))) return item;
  }
  return null;
}

function addCopyBtn(bubbleContent, text) {
  const btn = document.createElement('button');
  btn.className = 'copy-btn'; btn.textContent = '⎘ Copy'; btn.title = 'Copy answer';
  btn.addEventListener('click', async () => {
    const plain = bubbleContent.innerText || '';
    try { await navigator.clipboard.writeText(plain); btn.textContent = '✓ Copied!'; showToast('Answer copied!', 'success'); }
    catch { btn.textContent = '✗ Failed'; }
    setTimeout(() => btn.textContent = '⎘ Copy', 2000);
  });
  bubbleContent.appendChild(btn);
}

function appendMessage(html, isUser = false) {
  const chatWindow = document.getElementById('chat-window');
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${isUser ? 'user-bubble' : 'bot-bubble'}`;
  if (isUser) {
    bubble.innerHTML = `<div class="bubble-content"><p>${html}</p></div>`;
  } else {
    bubble.innerHTML = `<div class="bot-avatar" aria-hidden="true">🗳️</div><div class="bubble-content">${html}</div>`;
    const content = bubble.querySelector('.bubble-content');
    if (content) addCopyBtn(content, html);
  }
  chatWindow.appendChild(bubble);
  chatWindow.scrollTop = chatWindow.scrollHeight;
  return bubble;
}

function showTyping() {
  const chatWindow = document.getElementById('chat-window');
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble bot-bubble'; bubble.id = 'typing-bubble';
  bubble.innerHTML = `<div class="bot-avatar" aria-hidden="true">🗳️</div><div class="bubble-content"><div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div></div>`;
  chatWindow.appendChild(bubble);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function removeTyping() {
  document.getElementById('typing-bubble')?.remove();
}

function handleQuery(query) {
  if (!query.trim()) return;
  const input = document.getElementById('chat-input');
  input.value = '';
  appendMessage(esc(query), true);
  showTyping();
  const match = findAnswer(query);
  const delay = 800 + Math.random() * 700;
  setTimeout(() => {
    removeTyping();
    if (match) {
      appendMessage(match.answer);
    } else {
      appendMessage(`<p>Great question! I don't have a specific answer for that, but here are some excellent official resources:</p>
        <p>🌐 <strong>vote.gov</strong> — Official U.S. voter information<br>🏛️ <strong>usa.gov/election</strong> — Federal election details<br>📚 <strong>ballotpedia.org</strong> — Nonpartisan election encyclopedia</p>
        <p>Try asking about: <em>voter registration, Electoral College, primaries, mail-in voting, voter ID, swing states, third parties,</em> or <em>inauguration</em>.</p>`);
    }
  }, delay);
}

/* ── QUIZ ─────────────────────────────────── */
let quizState = { current: 0, score: 0, answered: false };
const LETTERS = ['A','B','C','D'];

function renderQuizStart() {
  const w = document.getElementById('quiz-wrapper');
  w.innerHTML = `
    <div class="quiz-start">
      <div class="quiz-icon">🧠</div>
      <h3>Test Your Election IQ</h3>
      <p>Answer 10 questions about the U.S. election process. Get instant feedback and detailed explanations for every answer!</p>
      <button class="btn btn-primary" id="quiz-start-btn" style="margin:0 auto">
        Start Quiz
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </button>
    </div>`;
  document.getElementById('quiz-start-btn').addEventListener('click', () => {
    quizState = { current: 0, score: 0, answered: false };
    renderQuestion();
  });
}

function renderQuestion() {
  const w = document.getElementById('quiz-wrapper');
  const q = QUIZ_QUESTIONS[quizState.current];
  const progress = (quizState.current / QUIZ_QUESTIONS.length) * 100;
  w.innerHTML = `
    <div class="quiz-question-card">
      <div class="quiz-top">
        <div class="quiz-progress-wrap">
          <div class="quiz-progress-text">Question ${quizState.current + 1} of ${QUIZ_QUESTIONS.length}</div>
          <div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:${progress}%"></div></div>
        </div>
        <div class="quiz-score-display">Score: ${quizState.score}/${quizState.current}</div>
      </div>
      <div class="quiz-q">${esc(q.q)}</div>
      <div class="quiz-options" id="quiz-options">
        ${q.options.map((opt, i) => `
          <button class="quiz-option" id="qopt-${i}" data-i="${i}" aria-label="Option ${LETTERS[i]}: ${esc(opt)}">
            <span class="option-letter">${LETTERS[i]}</span>${esc(opt)}
          </button>`).join('')}
      </div>
      <div class="quiz-feedback" id="quiz-feedback"></div>
      <button class="quiz-next-btn" id="quiz-next">
        ${quizState.current < QUIZ_QUESTIONS.length - 1 ? 'Next Question →' : 'See Results 🏆'}
      </button>
    </div>`;

  document.querySelectorAll('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => {
      if (quizState.answered) return;
      quizState.answered = true;
      const chosen = parseInt(btn.dataset.i);
      const correct = q.correct;
      document.querySelectorAll('.quiz-option').forEach(b => b.setAttribute('disabled',''));
      document.getElementById(`qopt-${correct}`).classList.add('correct');
      const feedback = document.getElementById('quiz-feedback');
      const nextBtn = document.getElementById('quiz-next');
      if (chosen === correct) {
        quizState.score++;
        feedback.className = 'quiz-feedback correct-fb show';
        feedback.innerHTML = `✅ <strong>Correct!</strong> ${esc(q.exp)}`;
        showToast('Correct! +1 ✅', 'success');
      } else {
        btn.classList.add('wrong');
        feedback.className = 'quiz-feedback wrong-fb show';
        feedback.innerHTML = `❌ <strong>Not quite.</strong> ${esc(q.exp)}`;
        showToast('Not quite — check the explanation below', 'warn');
      }
      nextBtn.classList.add('show');
      nextBtn.addEventListener('click', () => {
        quizState.current++;
        quizState.answered = false;
        if (quizState.current >= QUIZ_QUESTIONS.length) renderResults();
        else renderQuestion();
      });
    });
  });

  // Keyboard navigation for quiz
  document.querySelectorAll('.quiz-option').forEach((btn, i) => {
    btn.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' && i < QUIZ_QUESTIONS[quizState.current].options.length - 1) { e.preventDefault(); document.getElementById(`qopt-${i+1}`)?.focus(); }
      if (e.key === 'ArrowUp' && i > 0) { e.preventDefault(); document.getElementById(`qopt-${i-1}`)?.focus(); }
    });
  });
}

function renderResults() {
  const w = document.getElementById('quiz-wrapper');
  const { score } = quizState;
  const total = QUIZ_QUESTIONS.length;
  const pct = Math.round(score / total * 100);
  let msg, emoji;
  if (pct >= 90) { msg = 'Outstanding! You\'re an election expert! 🎓'; emoji = '🌟'; }
  else if (pct >= 70) { msg = 'Great job! You know your civic process well. 👏'; emoji = '🎉'; }
  else if (pct >= 50) { msg = 'Good effort! Browse the guide above to learn more. 📚'; emoji = '👍'; }
  else { msg = 'Keep learning — your vote matters! Read through the Election Guide. 💪'; emoji = '📖'; }

  if (pct >= 70) startConfetti();

  w.innerHTML = `
    <div class="quiz-results">
      <div class="score-circle">
        <div class="score-num" id="result-num">0</div>
        <div class="score-total">out of ${total}</div>
      </div>
      <h3>${emoji} ${pct}% Correct</h3>
      <p>${msg}</p>
      <div class="quiz-result-btns">
        <button class="btn btn-primary" id="quiz-retry-btn">🔄 Try Again</button>
        <a href="#overview" class="btn btn-secondary">Review Guide</a>
        <button class="btn btn-outline" id="quiz-share-result-btn">🔗 Share Score</button>
      </div>
    </div>`;

  // Animate score counter
  setTimeout(() => animateCounter(document.getElementById('result-num'), score, 1200), 300);

  document.getElementById('quiz-retry-btn').addEventListener('click', renderQuizStart);
  document.getElementById('quiz-share-result-btn').addEventListener('click', async () => {
    const text = `I scored ${score}/${total} (${pct}%) on the ElectIQ election quiz! 🗳️ Test your election knowledge at ElectIQ.`;
    try { await navigator.clipboard.writeText(text); showToast('Score copied to clipboard! 🎉', 'success'); }
    catch { showToast('Your score: ' + score + '/' + total, 'info'); }
  });
  if (pct >= 70) showToast(`🎉 Amazing! You scored ${pct}% — confetti deserved!`, 'success');
}

/* ── INIT ─────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initScrollProgress();
  initBackToTop();
  initThemeToggle();
  initKeyboardShortcuts();
  initShareBtn();
  initNav();
  initHero();
  initScrollAnimations();
  initTimeline();
  renderSteps();
  initStateLookup();
  initGlossary();
  initChat();
  renderQuizStart();
});
