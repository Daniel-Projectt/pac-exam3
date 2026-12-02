/* ================================================================ Politics and American Culture · Exam 3
   Source: the professor's "Politics and American Culture: Study Guide" for chapters 14, 16, 17, 18,
   19 and 20 (sent 2-dec). The app IS that guide: each chapter's key terms, core concepts (a short
   answer and one example), the review questions answered, his practice check with his key, and the
   cross-chapter review. Where the guide says its highlights are incomplete (reading checkpoints),
   the page says "check the reading" and only adds standard facts, marked as such.                   */
var APP = {id:"pac3"};
APP.intros = {
  start:"Exam 3 covers Wilson chapters 14 and 16&ndash;20: the presidency, the judiciary, social welfare, economic policy, foreign policy and American democracy. Start with the short version below.",
  guide:"His study guide, one chapter at a time, in his order. Each core concept has a short answer and one example. Review questions open when you tap them.",
  practice:"Questions written from his study guide. Pick a chapter, a length and a kind. &ldquo;His practice check&rdquo; is his own 18 questions with his key."
};
APP.pcTitle = "His practice check";

APP.start = {
  intro:"Two short tables first: the pairs that are easy to mix up, and the numbers worth knowing. Then a quick set across all six chapters.",
  tables:[
    {h:"The pairs to keep apart", rows:[
      ["Presidential vs. parliamentary", "A <b>prime minister</b> is chosen by the legislature and picks ministers from parliament, so the party always has a majority. A <b>president</b> is elected on his own and may face a Congress run by the other party."],
      ["Divided government vs. gridlock", "<b>Divided</b> = one party has the White House, the other has one or both houses of Congress. <b>Gridlock</b> = the government cannot act. Divided does not automatically mean more gridlock."],
      ["Veto message vs. pocket veto vs. line-item veto", "<b>Veto message</b>: sent back within 10 days. <b>Pocket veto</b>: not signed within 10 days and Congress adjourns. <b>Line-item veto</b>: approving only parts of a bill &mdash; presidents do <b>not</b> have it."],
      ["Executive order vs. signing statement vs. executive privilege", "<b>Order</b> = a directive for action inside the executive branch. <b>Signing statement</b> = what the president thinks a new law means and how to enforce it. <b>Privilege</b> = withholding information from Congress."],
      ["White House Office vs. EOP vs. cabinet", "<b>White House Office</b> = the president&rsquo;s personal staff (about 400&ndash;500). <b>EOP</b> = agencies that report to him but are outside the White House (OMB, NSC). <b>Cabinet</b> = heads of the 15 departments; not in the Constitution."],
      ["Bully pulpit vs. going public", "Both use speeches. <b>Bully pulpit</b> = using the office&rsquo;s prestige to guide or mobilize the public. <b>Going public</b> = appealing straight to the people to build support for policies."],
      ["Judicial restraint vs. activism", "<b>Restraint</b>: apply only rules stated in or clearly implied by the Constitution&rsquo;s words. <b>Activism</b>: find the general principles underneath and apply them, amplified by a moral or economic philosophy."],
      ["Federal-question vs. diversity cases", "<b>Federal-question</b>: arise under the Constitution, U.S. laws or treaties. <b>Diversity</b>: citizens of different states."],
      ["Fiscal vs. monetary policy", "<b>Fiscal</b> = tax and spending laws (Congress). <b>Monetary</b> = money, bank deposits and interest rates (the Fed)."],
      ["Entitlements vs. discretionary spending", "<b>Entitlements</b> are mandated by law (Social Security, Medicare, veterans&rsquo; benefits, food stamps, interest on the debt). <b>Discretionary</b> is set each year through appropriations."],
      ["New Deal vs. Great Society", "<b>New Deal</b> = Roosevelt, 1930s; cornerstone: the Social Security Act of 1935. <b>Great Society</b> = Johnson; cornerstone: Medicare, plus the war on poverty."],
      ["Isolationism vs. containment", "<b>Isolationism</b> = withdraw from world affairs. <b>Containment</b> = a worldview of active engagement (the chapter gives the full definition)."],
      ["Divided government vs. polarization", "<b>Divided government</b> is about which party holds which branch. <b>Polarization</b> is a deep and wide conflict over a policy."],
      ["Old vs. new party system", "<b>Old</b>: state and local party leaders at national conventions. <b>New</b>: activists in primaries and caucuses."]
    ]},
    {h:"Numbers worth knowing", rows:[
      ["10 days", "The veto message must come within 10 days of passage. Not signing within 10 days before Congress adjourns = pocket veto."],
      ["3", "Minimum electoral votes for a state; the District of Columbia has 3."],
      ["Senators + representatives", "A state&rsquo;s electoral votes. No majority &rarr; the House chooses, one vote per state."],
      ["15", "Executive departments; their heads form the cabinet."],
      ["400&ndash;500", "People in the White House Office, typically."],
      ["Majority / two-thirds", "House impeaches by a majority; the Senate convicts by two-thirds."],
      ["1857 &middot; 1954", "Dred Scott &middot; the school segregation ruling."],
      ["1935", "Social Security Act."],
      ["27", "Amendments in more than 225 years."]
    ]}
  ],
  go:[["Quick 15 &middot; all chapters","all/15/all"],["His 18 practice-check questions","all/0/pc"],["Open the study guide","open:c14"]]
};

APP.sections = [
/* ------------------------------------------------------------------------------------------ 14 */
{id:"c14", nav:"Ch. 14 · The Presidency", title:"Chapter 14 &middot; The Presidency",
 head:{pages:"Assigned highlights: pp. 336&ndash;369", question:"What powers and resources does the president have, and how do institutions, popularity, and persuasion limit them?",
   goals:"Compare presidential and parliamentary systems; explain divided government and gridlock; trace the evolution of the office; identify tools of presidential influence; describe the organization of the executive branch."},
 terms:[
  ["Parliamentary system","The prime minister is the chief executive, chosen by the legislature rather than by voters."],
  ["Divided government","One party controls the White House and a different party controls one or both houses of Congress."],
  ["Gridlock","The government cannot act because rival parties control different parts of it."],
  ["Electoral College","The people chosen to cast each state&rsquo;s votes for president; one electoral vote per senator and representative; D.C. has three."],
  ["Bully pulpit","Using public speeches and the office&rsquo;s prestige and visibility to guide or mobilize the public."],
  ["Going public","A modern president appealing directly to the public to build support for policies."],
  ["Veto message","A message to Congress that a bill passed by both chambers will not be signed; due within 10 days of passage."],
  ["Pocket veto","A bill fails because the president did not sign it within 10 days before Congress adjourns."],
  ["Line-item veto","Approving some provisions of a bill and disapproving others; presidents do not have it."],
  ["Executive privilege","The asserted right to withhold information Congress may want from the president or subordinates."],
  ["Executive order","A presidential directive that calls for action within the executive branch."],
  ["Signing statement","A document showing what the president thinks of a new law and how it ought to be enforced."],
  ["Ad hoc structure","Several subordinates, cabinet officers and committees report directly to the president on different matters."],
  ["Executive Office of the President (EOP)","Agencies that report directly to the president and perform staff services but are not in the White House itself."],
  ["Cabinet","The heads of the 15 executive departments."],
  ["Impeachment","Charges against a president approved by a majority of the House."]
 ],
 concepts:[
  {h:"Presidential and parliamentary systems differ in structure", p:"pp. 336&ndash;337", a:"A prime minister is chosen by the legislature and picks ministers from parliament. In the U.S., no sitting member of Congress may hold an executive office, and presidents are often outsiders to national office.", ex:"A British prime minister&rsquo;s ministers are members of Parliament; a U.S. senator named to the cabinet must give up the Senate seat."},
  {h:"A president has no guaranteed legislative majority", p:"pp. 337&ndash;338", a:"A prime minister&rsquo;s party or coalition holds a majority by definition. A president&rsquo;s party may not control Congress. Divided government has been common, even though Americans say they dislike it.", ex:"A Republican president with a Democratic House must bargain for every bill."},
  {h:"Gridlock is not simply a flaw", p:"pp. 338&ndash;339", a:"Unified government is &ldquo;something of a myth&rdquo;: parties are split by ideology, and the president and Congress are institutional rivals. Some gridlock is a consequence of representative democracy, which differs from direct democracy.", ex:"Even with one party in charge of both branches, members from different regions can block their own president&rsquo;s bill."},
  {h:"Article II provides powers of different kinds", p:"pp. 339&ndash;340", a:"Some powers he uses alone; some are shared with the Senate (treaties, appointments); some with all of Congress (legislation). The greatest source of power is politics and public opinion, not the Constitution.", ex:"Commander in chief and pardons = alone. A treaty = needs the Senate. A new law = needs both houses."},
  {h:"The presidency evolved over time", p:"pp. 340&ndash;348", a:"Founding-era state constitutions gave power mainly to legislatures, yet the Framers created a single executive. The office grew through the first presidents, Jackson&rsquo;s vetoes and popular leadership, Lincoln&rsquo;s wartime actions, a reassertion of congressional power after Lincoln, and the modern presidency since the 1930s.", ex:"Jackson used the veto on policy grounds and claimed to speak for the people; after Lincoln, Congress took the lead again until the 1930s."},
  {h:"The Electoral College rules shape elections", p:"pp. 342, 346&ndash;347", a:"Each state gets electoral votes equal to its senators plus representatives (minimum three). No majority &rarr; the House picks among the leaders, one vote per state. The 2000 and 2016 elections brought pressure to change or abolish it.", ex:"Because big states carry many votes, candidates spend most of their time in large and close states."},
  {h:"Persuasion is central to modern presidential influence", p:"pp. 348&ndash;349", a:"Presidents address three audiences: Washington leaders, party activists and officeholders, and the many publics. George C. Edwards III argues speeches mostly reinforce existing views rather than change them.", ex:"A prime-time address cheers the president&rsquo;s supporters but rarely moves the other side."},
  {h:"Popularity helps but declines", p:"pp. 349&ndash;352", a:"Other things equal, a more popular president gets a higher share of bills passed. Popularity is hard to predict, is moved by events he does not control, and tends to fall over time.", ex:"A new president&rsquo;s first-year approval usually ends higher than his last-year approval."},
  {h:"Vetoes, executive orders and signing statements are policy tools", p:"pp. 353&ndash;356", a:"The president must accept or reject a whole bill. Executive orders have the force of law but last only as long as the president allows or the courts permit. Signing statements may declare part of a law unconstitutional.", ex:"A new president can cancel his predecessor&rsquo;s executive orders on his first day."},
  {h:"Personality, staff and organization affect leadership", p:"pp. 356&ndash;362", a:"Leadership styles differ. The White House Office has about 400&ndash;500 people; the EOP includes OMB and the National Security Council; the cabinet is not mentioned in the Constitution.", ex:"One president runs a tight chain of command; another uses an ad hoc structure where many aides report to him directly."},
  {h:"Programs, succession and removal", p:"pp. 364&ndash;369", a:"A president may push a program on nearly every issue or focus on a few, and crises constrain either way. The Twenty-fifth Amendment covers disability and succession. Removal = House impeachment (majority) and Senate conviction (two-thirds).", ex:"The House can impeach with a bare majority, but without 67 senators the president stays."}
 ],
 review:[
  ["Compare how a prime minister and a president are chosen and how each relates to the legislature.", "The prime minister is chosen by the legislature and his ministers come from parliament, so his party or coalition has a majority by definition. The president is elected separately (through the Electoral College), no member of Congress can serve in his cabinet, and his party may not control Congress."],
  ["Why does divided government not necessarily produce more gridlock than unified government?", "Unified government is &ldquo;something of a myth&rdquo;: parties are divided by ideology, and the president and Congress are rivals as institutions whatever party they belong to. So bills can stall under one party too. Some gridlock is simply what representative democracy produces."],
  ["Distinguish powers the president exercises alone from powers shared with the Senate or Congress.", "Alone: commander in chief, pardons, receiving ambassadors, executive orders. With the Senate: treaties and appointments (ambassadors, judges, cabinet). With all of Congress: legislation (he signs or vetoes)."],
  ["How did Jackson and Lincoln each expand presidential power, and what changed after Lincoln?", "Jackson used the veto more than earlier presidents and on policy grounds, and presented himself as the people&rsquo;s direct representative. Lincoln took broad wartime actions (raising forces and spending money before Congress approved, suspending habeas corpus, the Emancipation Proclamation). After Lincoln, Congress reasserted its power and led until the modern presidency of the 1930s."],
  ["Identify the four features that distinguish the modern presidency from earlier chief executives.", "His guide does not list the four. Commonly named: a large staff and executive branch, an expected legislative program, constant public leadership through mass media (going public), and a leading role in foreign affairs. <b>Check the four the book gives</b> (around pp. 347&ndash;348)."],
  ["Explain the Electoral College&rsquo;s allocation of votes and why candidates focus on large states.", "Each state has as many electors as senators plus representatives (minimum three; D.C. has three). Nearly all states give all their electors to the statewide winner, so carrying a few large states delivers a big block of the 270 needed."],
  ["Why does the highlights&rsquo; discussion suggest that presidential speeches may not change public opinion much?", "George C. Edwards III found that speeches mostly reinforce what people already think. Supporters cheer, opponents tune out."],
  ["Compare a veto message, a pocket veto, and a line-item veto.", "A veto message returns the bill within 10 days with his objections (Congress can try to override). A pocket veto happens when he does not sign within 10 days before Congress adjourns. A line-item veto would reject only parts of a bill; presidents do not have it."],
  ["Distinguish the White House Office, the Executive Office of the President, and the cabinet.", "White House Office = his closest personal staff (about 400&ndash;500). EOP = agencies reporting to him but outside the White House (OMB, National Security Council). Cabinet = the heads of the 15 departments; it is not in the Constitution."],
  ["Reading checkpoint: the Twenty-fifth Amendment, the cabinet table, and the 10 largest states.", "Standard facts to check against the book: the Twenty-fifth Amendment lets the vice president become president if the president dies or resigns, lets the president fill a vice-presidential vacancy with approval of both houses, and lets the vice president and a majority of the cabinet declare the president unable to serve (Congress decides a dispute by two-thirds). The 15 departments: State, Treasury, Defense, Justice, Interior, Agriculture, Commerce, Labor, Health and Human Services, Housing and Urban Development, Transportation, Energy, Education, Veterans Affairs, Homeland Security. Use the book&rsquo;s figure for the 10 largest states; the guide says the highlights garbled it."],
  ["Essay: the president&rsquo;s greatest power comes from politics and public opinion, not the Constitution.", "Build it in three steps. <b>Persuasion</b>: he must win three audiences (Washington, party activists, the publics), yet Edwards shows speeches mostly reinforce views. <b>Popularity</b>: popular presidents pass more bills, but popularity falls and depends on events. <b>Institutional limits</b>: no guaranteed majority, divided government, shared powers, the Senate, courts limiting executive orders. Conclude: the Constitution gives a few tools; politics decides how far they reach."]
 ],
 checks:[
  {n:"14.1", q:"In a parliamentary system, the prime minister is chosen by:", o:["The voters directly","The legislature","The Supreme Court","The cabinet"], a:1, e:"A prime minister is chosen by the legislature."},
  {n:"14.2", q:"A bill fails to become law because the president did not sign it within 10 days before Congress adjourns. This is a:", o:["Veto message","Signing statement","Pocket veto","Line-item veto"], a:2, e:"A pocket veto occurs when the president does not sign within 10 days before adjournment."},
  {n:"14.3", q:"Which body consists of agencies that report directly to the president but are not located in the White House itself?", o:["The cabinet","The Executive Office of the President","The Electoral College","The Senate"], a:1, e:"EOP agencies report directly to the president but are outside the White House itself."}
 ]},
/* ------------------------------------------------------------------------------------------ 16 */
{id:"c16", nav:"Ch. 16 · The Judiciary", title:"Chapter 16 &middot; The Judiciary",
 head:{pages:"Assigned highlights: pp. 404&ndash;427", question:"How do federal courts use judicial review, how are judges selected, and how do courts make policy?",
   goals:"Explain judicial review; compare judicial restraint and activism; trace the Court&rsquo;s historical development; describe jurisdiction; evaluate the courts&rsquo; policymaking role."},
 terms:[
  ["Judicial review","The right of federal courts to declare laws of Congress and acts of the executive void and unenforceable if they conflict with the Constitution."],
  ["Judicial restraint","Judges should confine themselves to rules stated in or clearly implied by the Constitution&rsquo;s language."],
  ["Judicial activism","Judges should discover the general principles under the Constitution and apply them, amplifying them by a moral or economic philosophy."],
  ["Constitutional court","A court exercising the judicial powers of Article III; its judges have constitutional protection and may not be fired."],
  ["Litmus test","A test of ideological purity used in selecting judges."],
  ["Dual court system","Separate state and federal court systems, which complicates which cases federal courts may hear."],
  ["Federal-question cases","Cases arising under the Constitution, the laws of the United States, and treaties."],
  ["Diversity cases","Cases involving citizens of different states."],
  ["Precedent","Earlier judicial decisions that give law stability and predictability."],
  ["Dred Scott case (1857)","Chief Justice Taney held that African Americans were not citizens and that the Missouri Compromise was unconstitutional."]
 ],
 concepts:[
  {h:"The judiciary was designed as a limited branch", p:"p. 404", a:"In Federalist No. 78, Hamilton called the federal courts &ldquo;the least dangerous&rdquo; branch: they command neither the sword nor the purse.", ex:"A court cannot send troops or spend money to carry out its own ruling; it depends on the other branches."},
  {h:"Judicial review is the courts&rsquo; chief check", p:"p. 406", a:"It lets federal courts void laws and executive acts that conflict with the Constitution. How judges should use it: restraint or activism.", ex:"Striking down an act of Congress as unconstitutional is judicial review."},
  {h:"Early Court history centered on national supremacy", p:"p. 407", a:"From 1789 to the Civil War the Court focused on the nation&ndash;state relationship. Under John Marshall it held that national law is dominant and that the Court decides what the Constitution means. Taney&rsquo;s Dred Scott opinion is called perhaps the most disastrous ever issued.", ex:"When a state law clashed with a federal law, the Marshall Court sided with the national law."},
  {h:"The Court&rsquo;s economic role changed constitutional meaning", p:"p. 408", a:"The Court showed strong attachment to private property and read the Fourteenth Amendment as also protecting corporations from unreasonable regulation, so businesses challenged regulations in court.", ex:"A company sues to overturn a state law on working hours, claiming it takes property without due process."},
  {h:"Article III creates only the Supreme Court", p:"p. 412", a:"Constitutional court judges have constitutional protection. Congress shapes the rest of the federal court system.", ex:"The district courts and courts of appeals exist because Congress created them."},
  {h:"Judicial selection is political", p:"pp. 413&ndash;416", a:"Democratic judges are more likely to reach liberal decisions, Republican judges conservative ones. The litmus test matters most for Supreme Court nominees, and senators may reject nominees for many reasons.", ex:"Senators question a nominee closely about past rulings to guess how the nominee will vote."},
  {h:"Jurisdiction is defined by the Constitution and by implication", p:"p. 416", a:"Federal courts hear federal-question and diversity cases; other matters are left to state courts.", ex:"A contract dispute between a Texan and an Ohioan can go to federal court as a diversity case."},
  {h:"Courts make policy", p:"pp. 423&ndash;425", a:"They reinterpret law, extend existing laws and design remedies. Precedent gives practical predictability. Supporters point to the 1954 segregation ruling; critics say judges lack expertise in administration, prisons and the environment.", ex:"A judge who orders how a state must run its prisons is designing a remedy."},
  {h:"Congress and the states can respond to the Court", p:"p. 427", a:"A constitutional amendment can undo a Supreme Court interpretation, though rarely; the Eleventh Amendment is an example.", ex:"After the Court let a citizen of one state sue another state, the Eleventh Amendment reversed it."}
 ],
 review:[
  ["Why did Hamilton describe the judiciary as &ldquo;the least dangerous&rdquo; branch?", "Because it controls neither the sword (the executive) nor the purse (Congress). It has only judgment and must rely on the other branches to enforce its decisions (Federalist No. 78)."],
  ["Define judicial review and explain why it is central to checks and balances.", "The right of federal courts to declare laws of Congress and executive acts void if they conflict with the Constitution. It is the courts&rsquo; main check on the other two branches."],
  ["Compare judicial restraint and judicial activism.", "Restraint: apply only what the Constitution&rsquo;s words state or clearly imply. Activism: find the general principles behind the Constitution and apply them, amplified by a moral or economic philosophy."],
  ["How did John Marshall&rsquo;s Court strengthen national law?", "It held that national law is dominant over state law and that the Supreme Court decides what the Constitution means (judicial review)."],
  ["Why is the Dred Scott decision regarded as a major failure of judicial reasoning?", "Taney held that African Americans were not citizens and that Congress could not ban slavery in the territories (the Missouri Compromise was unconstitutional). It denied basic rights, inflamed the nation before the Civil War, and is called perhaps the most disastrous opinion ever."],
  ["Explain how the Fourteenth Amendment was interpreted in relation to private property and corporations.", "The Court read it as protecting corporations, not only individuals, from unreasonable regulation of their property. Businesses then used it to challenge government regulations."],
  ["Distinguish federal-question cases from diversity cases.", "Federal-question cases arise under the Constitution, federal laws or treaties. Diversity cases involve citizens of different states."],
  ["What is a litmus test in judicial selection, and why is it controversial?", "A test of ideological purity (for example, a nominee&rsquo;s view on a hot issue). Critics say it makes judges look like politicians and pressures them to decide cases before hearing them."],
  ["Why is precedent important both practically and for the stability of law?", "Practically, it lets people predict how courts will rule and plan around it. For the law, it keeps decisions consistent over time."],
  ["Reading checkpoint: political liberty (p. 409), Figure 16.5 on court structure, congressional responses.", "Not in the highlights. Standard facts to check: the federal courts run in three levels (district courts, courts of appeals, Supreme Court); Congress can respond by changing the Court&rsquo;s jurisdiction, the number of judges, or passing new laws and amendments."],
  ["Essay: is judicial activism a necessary part of constitutional government?", "For: the 1954 segregation ruling ended legal school segregation when the elected branches would not act. Against: judges lack expertise in running prisons, schools and environmental programs, and are not elected. Balance: Congress and the states keep checks (amendments such as the Eleventh, laws, appointments), so activism is limited."]
 ],
 checks:[
  {n:"16.1", q:"The power of federal courts to declare laws void for conflicting with the Constitution is:", o:["Judicial review","Executive privilege","A pocket veto","Diversity jurisdiction"], a:0, e:"That is judicial review."},
  {n:"16.2", q:"Cases between citizens of different states are called:", o:["Federal-question cases","Diversity cases","Impeachment cases","Precedent cases"], a:1, e:"Diversity cases involve citizens of different states."},
  {n:"16.3", q:"The approach that judges should confine themselves to rules stated in or clearly implied by the Constitution is called:", o:["Judicial activism","Judicial restraint","A litmus test","Supply-side theory"], a:1, e:"That is judicial restraint."}
 ]},
/* ------------------------------------------------------------------------------------------ 17 */
{id:"c17", nav:"Ch. 17 · Social Welfare", title:"Chapter 17 &middot; Social Welfare Policy",
 head:{pages:"Assigned highlights: pp. 437&ndash;445 (limited excerpts)", question:"What is the constitutional basis for social welfare policy, how did it develop, and what makes the American welfare state distinctive?",
   goals:"Explain the general welfare clause and its competing interpretations; trace social welfare policy from the New Deal to the Great Society; distinguish kinds of social welfare programs; identify distinctive features of the American welfare state."},
 terms:[
  ["General welfare clause","Article I, section 8: Congress may &ldquo;provide for the &hellip; general Welfare.&rdquo; Defenders of the Constitution disagreed from the start about its meaning."],
  ["Social Security Act of 1935","The largest early social welfare law and a cornerstone of Roosevelt&rsquo;s New Deal."],
  ["New Deal","Franklin Roosevelt&rsquo;s program of the 1930s; the Social Security Act was its cornerstone."],
  ["Great Society","Johnson&rsquo;s programs, including Medicare and the &ldquo;war on poverty,&rdquo; going far beyond the New Deal."],
  ["Medicare","A cornerstone of the Great Society; with Social Security, one of the two largest federal social welfare programs."],
  ["Means test","Introduced when the book sorts programs into two kinds; the full definition is in the reading. (Standard meaning: benefits only for people whose income is low enough.)"],
  ["Welfare state","The programs that give benefits such as retirement support and medical help; the American version has four distinctive features."]
 ],
 concepts:[
  {h:"The Constitution&rsquo;s welfare language is contested", p:"p. 437", a:"Article I, section 8 gives Congress power to provide for the general welfare, but the Constitution&rsquo;s own defenders disagreed from the first about what that allows.", ex:"One side reads it as a broad power to spend for any national good; the other as limited to the powers listed after it."},
  {h:"The Social Security Act was the biggest early program", p:"pp. 437, 439", a:"The Social Security Act of 1935 became a cornerstone of Roosevelt&rsquo;s New Deal.", ex:"Retirement checks for older Americans began with this law."},
  {h:"The Great Society extended federal programs", p:"pp. 439&ndash;440", a:"Medicare became a cornerstone of Johnson&rsquo;s Great Society, and the war on poverty went far beyond the New Deal. Social Security and Medicare are the two largest federal social welfare programs.", ex:"Medical coverage for people over a certain age came with the Great Society, thirty years after Social Security."},
  {h:"There are two kinds of social welfare programs", p:"pp. 441&ndash;442", a:"Social Security and Medicare give retirement or medical benefits to almost every citizen who reaches a certain age. The means test points to the other kind of program; the reading gives the full classification.", ex:"A retired doctor and a retired janitor both get Social Security; a means-tested program would only help the one with low income."},
  {h:"Who benefits is a question of who deserves to benefit", p:"p. 444", a:"The first distinctive feature of the American welfare state: most Americans have seen eligibility as a matter of desert.", ex:"People who paid in while working are seen as having earned their benefits."},
  {h:"Federalism shapes national social welfare policy", p:"p. 445", a:"Another distinctive factor: federalism affects how national welfare policy is designed and carried out.", ex:"A national program is often run through the states, so benefits can differ from state to state."}
 ],
 review:[
  ["What does Article I, section 8 say about the general welfare, and why was its meaning disputed?", "It gives Congress power to &ldquo;provide for the &hellip; general Welfare.&rdquo; Even the Constitution&rsquo;s defenders disagreed over whether that is a broad power to spend for the nation&rsquo;s good or a narrow one tied to the listed powers."],
  ["Why is the Social Security Act of 1935 considered a cornerstone of the New Deal?", "It was the largest early social welfare law, the center of Roosevelt&rsquo;s program, and it still pays benefits to almost every older American."],
  ["Compare the New Deal and the Great Society in the scope of their social welfare programs.", "The New Deal (Roosevelt, 1930s) built the base with Social Security. The Great Society (Johnson) added Medicare and the war on poverty and went far beyond the New Deal."],
  ["Which two programs are the largest federal social welfare programs, and who receives their benefits?", "Social Security and Medicare; almost every citizen who has reached a certain age."],
  ["Explain the idea that who benefits depends on who deserves to benefit.", "Most Americans judge eligibility by desert: benefits seem fair for people who earned them or cannot help their situation, less so for others. That shapes which programs are popular."],
  ["How does federalism affect national social welfare policy?", "Programs are designed and carried out with the states, so how a national policy works depends partly on state choices."],
  ["Reading checkpoint: means test, the two kinds of programs, the four features, the Affordable Care Act.", "Not in the highlights. Standard meaning to check: a means test limits benefits to people below an income level (Medicaid, food stamps), unlike programs for nearly everyone of a certain age (Social Security, Medicare). The guide gives only the first feature (desert) and federalism of the four. Read the ACA section in the book."],
  ["Essay: how did the New Deal and Great Society shape the American welfare state?", "Start with the general welfare clause and the dispute over its reach. The New Deal&rsquo;s Social Security Act and the Great Society&rsquo;s Medicare became the two largest programs, both for nearly everyone of a certain age. Add the idea of desert (who deserves to benefit) and federalism (programs run with the states). Conclude: a welfare state built in two big steps, shaped by American ideas about earning benefits and by divided government."]
 ],
 checks:[
  {n:"17.1", q:"The Social Security Act of 1935 became a cornerstone of which president&rsquo;s program?", o:["Roosevelt&rsquo;s New Deal","Johnson&rsquo;s Great Society","Reagan&rsquo;s supply-side program","Clinton&rsquo;s reforms"], a:0, e:"The Social Security Act was a New Deal cornerstone."},
  {n:"17.2", q:"Which program became a cornerstone of Johnson&rsquo;s Great Society?", o:["Social Security","Medicare","The Federal Reserve","The Electoral College"], a:1, e:"Medicare was a Great Society cornerstone."},
  {n:"17.3", q:"Social Security and Medicare provide benefits to:", o:["Only the poor","Almost every citizen who has reached a certain age","Only federal employees","Only state residents"], a:1, e:"They cover almost every citizen who has reached a certain age."}
 ]},
/* ------------------------------------------------------------------------------------------ 18 */
{id:"c18", nav:"Ch. 18 · Economic Policy", title:"Chapter 18 &middot; Economic Policy",
 head:{pages:"Assigned highlights: pp. 473&ndash;477 (limited excerpts)", question:"What tools do government institutions use to shape the economy, and how is federal money raised and spent?",
   goals:"Distinguish fiscal and monetary policy; explain supply-side theory; identify the roles of the Federal Reserve and Congress; distinguish entitlements from discretionary spending."},
 terms:[
  ["Supply-side theory","The belief that lower taxes and fewer regulations will stimulate the economy."],
  ["Federal Reserve System (the Fed)","The institution that sets monetary policy."],
  ["Monetary policy","Shaping the economy by controlling the amount of money and bank deposits and the interest rates charged for money."],
  ["Fiscal policy","Managing the economy through tax and spending laws."],
  ["Entitlements","Spending commitments such as Social Security and Medicare payments, veterans&rsquo; benefits, food stamps, and interest owed to holders of Treasury bonds."],
  ["Discretionary spending","Spending not mandated by law but set by Congress through the appropriations process."]
 ],
 concepts:[
  {h:"Supply-side economics emphasizes taxes and regulation", p:"p. 473", a:"Its central claim: lower taxes and fewer regulations stimulate the economy.", ex:"A plan to cut business taxes and remove rules so firms invest more is supply-side."},
  {h:"The Federal Reserve controls monetary policy", p:"p. 474", a:"The Fed works through the amount of money and bank deposits and through interest rates.", ex:"When the Fed raises interest rates to cool inflation, that is monetary policy."},
  {h:"Congress manages fiscal policy", p:"p. 475", a:"Congress shapes the economy through tax and spending laws, unlike the Fed&rsquo;s control of money and interest rates.", ex:"A law that cuts income taxes or funds new highways is fiscal policy."},
  {h:"Spending falls into two broad categories", p:"p. 477", a:"Entitlements are legally mandated payments, including interest on the national debt; discretionary spending is set each year through appropriations. The category tells you how much control Congress has each year.", ex:"Congress can trim the defense budget in one year&rsquo;s appropriations; it cannot skip interest owed on Treasury bonds."}
 ],
 review:[
  ["Distinguish monetary policy from fiscal policy and name the institution primarily associated with each.", "Monetary = money supply, bank deposits and interest rates &mdash; the Federal Reserve. Fiscal = tax and spending laws &mdash; Congress (with the president)."],
  ["What assumption underlies supply-side theory?", "That lower taxes and fewer regulations will stimulate the economy."],
  ["Why is interest on the national debt categorized as an entitlement in the highlights?", "It is owed by law to the investors who hold Treasury bonds; Congress cannot decide each year not to pay it."],
  ["Explain how discretionary spending differs from entitlements in how it is decided.", "Discretionary spending is set each year by Congress through appropriations. Entitlements are mandated by existing law and paid to everyone who qualifies unless the law itself is changed."],
  ["Application: cut taxes and reduce regulations to stimulate growth &mdash; which theory, and fiscal or monetary?", "Supply-side theory. Because it works through taxes and regulation in law, it is fiscal policy, not monetary (his answer key)."],
  ["Reading checkpoint: history of economic policy, the budget process, taxes, the debt.", "The guide says this material is limited and section 18-4 appears only in part. Read those pages before relying on this section."]
 ],
 checks:[
  {n:"18.1", q:"Controlling the amount of money and interest rates is the work of:", o:["Fiscal policy","Monetary policy","Executive privilege","Judicial review"], a:1, e:"Monetary policy involves the money supply and interest rates."},
  {n:"18.2", q:"Spending that Congress sets through the appropriations process is:", o:["An entitlement","Discretionary","A pocket veto","A signing statement"], a:1, e:"Discretionary spending is set through appropriations."},
  {n:"18.3", q:"The belief that lower taxes and fewer regulations will stimulate the economy is:", o:["Containment","Isolationism","Supply-side theory","Polarization"], a:2, e:"That is supply-side theory."}
 ]},
/* ------------------------------------------------------------------------------------------ 19 */
{id:"c19", nav:"Ch. 19 · Foreign Policy", title:"Chapter 19 &middot; Foreign and Military Policy",
 head:{pages:"Assigned highlights: pp. 492&ndash;506 (limited excerpts)", question:"How do constitutional rules, worldviews, and polarization shape American foreign and military policy?",
   goals:"Explain shared constitutional authority over foreign policy; describe how worldviews guide policy; define polarization; summarize the policy focus after 9/11."},
 terms:[
  ["Worldview","A broad outlook that shapes how leaders and citizens approach foreign policy; the chapter discusses four."],
  ["Isolationism","The belief that the United States should withdraw from world affairs."],
  ["Containment","A foreign policy worldview named in the highlights; the full definition is in the chapter. (Standard meaning: resisting the spread of a hostile power, as with the Soviet Union after World War II.)"],
  ["Polarization","A deep and wide conflict over some government policy."]
 ],
 concepts:[
  {h:"Foreign policy authority is shared", p:"p. 492", a:"The president is commander in chief, but Congress must authorize and fund the forces. The president appoints ambassadors, but the Senate must confirm them.", ex:"The president can send ships; only Congress can pay for them."},
  {h:"Worldviews shape foreign policy", p:"p. 501", a:"The chapter presents four worldviews, including isolationism and containment. Each leads to different judgments about when and how the U.S. should act abroad.", ex:"An isolationist says stay out of a distant war; a containment view says stop an aggressor before it spreads."},
  {h:"Polarization affects foreign policy", p:"p. 504", a:"Deep and wide conflict over policy makes it harder to agree on international priorities.", ex:"When the parties split sharply over a war, support for it can collapse after an election."},
  {h:"Terrorism reshaped policy after 9/11", p:"p. 506", a:"Policy focused on combating the perpetrators of terrorism and on what to do with conquered nations that had harbored them.", ex:"After defeating a government that sheltered terrorists, the U.S. had to decide how to rebuild that country."}
 ],
 review:[
  ["Explain how the Constitution divides foreign policy powers between the president and Congress.", "The president is commander in chief and appoints ambassadors and makes treaties. Congress must authorize and fund the armed forces, and the Senate confirms ambassadors and approves treaties."],
  ["Define isolationism and explain how it differs from a policy of active engagement.", "Isolationism = the U.S. should withdraw from world affairs. Active engagement (such as containment) means taking part abroad to shape events and resist threats."],
  ["What problem does polarization create for foreign policy?", "Deep, wide conflict over policy makes it hard to agree on priorities and to keep a steady course from one administration to the next."],
  ["Identify two questions U.S. policy faced after the 9/11 attacks according to the highlights.", "How to combat the perpetrators of terrorism, and what to do with conquered nations that harbored them."],
  ["Reading checkpoint: treaty powers, the other worldviews, terrorism.", "Not in the highlights. Wilson&rsquo;s four worldviews are usually given as isolationism, containment (anti-appeasement), disengagement (after Vietnam), and human rights. <b>Check the names in the book.</b> Treaties need two-thirds of the Senate (standard fact)."]
 ],
 checks:[
  {n:"19.1", q:"Which statement reflects the constitutional context?", o:["Congress must authorize and fund the armed forces the president commands.","Ambassadors need no confirmation.","The president alone controls war funding.","The courts appoint ambassadors."], a:0, e:"Congress must authorize and fund the forces."},
  {n:"19.2", q:"The belief that the United States should withdraw from world affairs is:", o:["Containment","Isolationism","Gridlock","Fiscal policy"], a:1, e:"That is isolationism."},
  {n:"19.3", q:"A deep and wide conflict over a government policy is called:", o:["Polarization","Precedent","A pocket veto","Monetary policy"], a:0, e:"That is polarization."}
 ]},
/* ------------------------------------------------------------------------------------------ 20 */
{id:"c20", nav:"Ch. 20 · Democracy Then and Now", title:"Chapter 20 &middot; American Democracy, Then and Now",
 head:{pages:"Assigned highlights: pp. 518&ndash;529 (limited excerpts)", question:"How has American democracy changed since the Founding, and what do those changes mean for governing today?",
   goals:"Compare the old and new political systems; explain the growth of interest groups and PACs; evaluate the consequences of government growth; connect constitutional stability to modern political conditions."},
 terms:[
  ["Incorporation","Extending almost all important Bill of Rights provisions to the states through the due process clause of the Fourteenth Amendment."],
  ["Political action committee (PAC)","A committee that raises and spends political money; campaign finance laws and court rulings give thousands of PACs legal status and constitutional protection."],
  ["Old party system","Parties dominated by state and local party leaders meeting in national conventions."],
  ["New party system","Parties dominated by activists in primaries and caucuses."],
  ["Government growth","The expansion of government activity and bureaucracy, whose consequences the chapter evaluates."]
 ],
 concepts:[
  {h:"Rights have been extended to the states", p:"p. 520", a:"Almost all important provisions of the Bill of Rights now apply to the states through incorporation.", ex:"A state, not just Congress, must respect freedom of speech."},
  {h:"Political resources are more widely distributed", p:"p. 521", a:"Interest groups have multiplied in number and variety, foundation money for causes has grown, and laws and court rulings protect thousands of PACs that raise and spend tens of millions of dollars.", ex:"A small cause today can raise money nationwide through its own PAC."},
  {h:"The Constitution has changed little in form", p:"pp. 521, 529", a:"Only 27 amendments in more than 225 years, yet leaders govern under it while the whole world watches.", ex:"The same document written for thirteen states governs a nation of hundreds of millions."},
  {h:"Party control has shifted", p:"p. 522", a:"The old system gave power to state and local leaders at conventions; the new system gives it to activists in primaries and caucuses.", ex:"A nominee is now chosen by primary voters, not by party bosses at the convention."},
  {h:"Government growth has consequences", p:"p. 528", a:"Compared with Sweden, where taxes are nearly twice as high, U.S. taxes and bureaucracy may look different to their critics.", ex:"Someone who calls U.S. taxes crushing might rethink after seeing Swedish rates."}
 ],
 review:[
  ["Explain what incorporation means and which amendment is central to it.", "Applying almost all of the Bill of Rights to the states, through the due process clause of the Fourteenth Amendment."],
  ["Why have interest groups and PACs multiplied, according to the highlights?", "Political resources spread out: more groups, more foundation money for causes, and campaign finance laws and court rulings that gave thousands of PACs legal status and constitutional protection."],
  ["Compare the old and new party systems in who controls nominations.", "Old: state and local party leaders at national conventions. New: activists who vote in primaries and caucuses."],
  ["What point does the comparison with Sweden make about taxes and bureaucracy?", "Sweden&rsquo;s taxes are nearly twice as high, so critics of American taxes and bureaucracy may see them differently in comparison."],
  ["Why does the fact that the Constitution has been amended only 27 times matter for modern governing?", "The framework is very stable, so most change has come another way (court interpretation, laws, practice) while leaders still work under the original design."],
  ["Reading checkpoint: the Founding comparison, the new political system, government growth.", "The guide says this material is limited and the Sweden bureaucracy comparison is cut off. Read those pages in the book."],
  ["Essay: parties, interest groups and campaign finance changed democracy while the framework stayed stable.", "Parties: power moved from convention leaders to primary activists. Interest groups and PACs: far more of them, protected by laws and court rulings. Money: tens of millions raised and spent. Stability: still only 27 amendments; change came through interpretation such as incorporation. Conclude: the rules stayed, the players changed."]
 ],
 checks:[
  {n:"20.1", q:"In the new political system, party nominations are dominated by:", o:["State and local party leaders at conventions","Activists in primaries and caucuses","The Supreme Court","The Federal Reserve"], a:1, e:"Activists in primaries and caucuses dominate the new system."},
  {n:"20.2", q:"How many amendments have been added to the Constitution, according to the highlights?", o:["10","17","27","37"], a:2, e:"27 amendments."},
  {n:"20.3", q:"Applying the Bill of Rights to the states occurred largely through the:", o:["Due process clause of the Fourteenth Amendment","Electoral College","Pocket veto","Supply-side theory"], a:0, e:"Incorporation came through the Fourteenth Amendment&rsquo;s due process clause."}
 ]}
];

APP.cross = {title:"Across chapters", theme:"Power is divided among institutions that check one another. The president, the courts, Congress and the Fed each hold distinct tools, and public opinion and politics shape how they are used. Be ready to explain a process, not just list terms.",
 items:[
  ["1. Checks and balances: judicial review (16) vs. the veto and executive orders (14).", "Judicial review lets courts void laws and executive acts, including executive orders. The veto lets the president block Congress (bill by bill, all or nothing). Executive orders act inside the executive branch but last only as long as the president allows or the courts permit &mdash; so the courts check them."],
  ["2. Shared authority over appointments, treaties and war funding (14, 19).", "The president nominates and negotiates; the Senate confirms appointments and approves treaties; Congress authorizes and pays for the forces he commands. Each step needs another branch, so he cannot act alone for long."],
  ["3. Appointments: selecting judges (14, 16), the litmus test, the Senate.", "Presidents pick judges who share their views (party predicts decisions), sometimes using a litmus test, which matters most for the Supreme Court. The Senate can reject a nominee for many reasons."],
  ["4. Executive power: orders, signing statements and the travel ban decision (14).", "Reach: orders have the force of law; signing statements say how a law will be enforced or which parts he thinks unconstitutional. Limits: courts can block them, and the next president can undo them. The travel ban case shows both: a court test of a unilateral order."],
  ["5. Policymaking tools: Congress, the Fed and the president (18).", "Congress: fiscal policy (taxes, spending, appropriations). The Fed: monetary policy (money, deposits, interest rates). The president: proposes budgets and signs or vetoes the laws."],
  ["6. Divided government (14) vs. polarization (19).", "Both make agreement harder. Divided government is about which party holds which branch; polarization is deep conflict over policy, which can exist even under one party and spills into foreign policy."],
  ["7. Welfare and the budget: Social Security and Medicare (17) as entitlements (18).", "They are entitlements: paid by law to everyone who qualifies, so Congress controls them only by changing the law, not in the yearly budget. Discretionary programs can be cut each year in appropriations."],
  ["8. The general welfare clause (17) vs. activism and restraint (16).", "Both are fights over how broadly to read the Constitution: a broad or narrow reading of &ldquo;general welfare,&rdquo; and judges reading principles (activism) or only the text (restraint)."],
  ["9. Presidents and programs: New Deal and Great Society (17) as agenda-setting (14).", "Roosevelt and Johnson each built a large program on many issues and used persuasion and popularity to pass it &mdash; examples of the president setting the national agenda."],
  ["10. Parties and presidential selection (20, 14).", "Nominations moved from convention leaders to activists in primaries and caucuses, so candidates must win activists &mdash; one of the three audiences a president must persuade."],
  ["11. PACs and interest groups (20) with judicial review (16) and who benefits (17).", "Court rulings (judicial review) and campaign finance laws protect thousands of PACs. More organized groups means more pressure over who benefits from programs and who is seen as deserving."],
  ["12. Constitutional stability and change: only 27 amendments (20).", "Change came without amendments: judicial review and interpretation (16), incorporation of the Bill of Rights through the Fourteenth Amendment (20), and the shared use of war and treaty powers (19)."],
  ["13. Extended essay: a major policy change with no majority, a court challenge, and falling popularity.", "Ch. 14: without a majority he must persuade; falling popularity means fewer bills pass; he may turn to executive orders or signing statements. Ch. 16: the court can strike down the order (judicial review), with precedent guiding it. Ch. 18 or 19: if it involves spending or war, Congress controls the money. Likely outcomes: a narrowed policy, delay, or reversal by the courts or the next president."]
 ]};

/* ================================================================ practice questions (written from his guide) */
var QB = [
/* ---- 14 ---- */
{s:"c14",t:"mc",q:"Under which system is the chief executive chosen by the legislature rather than by voters?",a:"A parliamentary system",w:["A presidential system","A federal system","A confederal system"],e:"In a parliamentary system the legislature chooses the prime minister."},
{s:"c14",t:"mc",q:"One party holds the White House while the other party controls the House. This is called:",a:"Divided government",w:["Gridlock","Polarization","An ad hoc structure"],e:"Divided government = different parties control the White House and one or both houses. Gridlock is the inability to act."},
{s:"c14",t:"tf",q:"According to the highlights, divided government always produces more gridlock than unified government.",a:false,e:"Unified government is &ldquo;something of a myth&rdquo;; parties split by ideology and the branches are rivals, so gridlock happens either way."},
{s:"c14",t:"tf",q:"A sitting member of Congress may not hold an executive office in the United States.",a:true,e:"Unlike parliamentary ministers, U.S. cabinet members cannot sit in Congress."},
{s:"c14",t:"mc",q:"Which of these powers does the president share with the Senate?",a:"Making treaties and appointments",w:["Granting pardons","Serving as commander in chief","Issuing executive orders"],e:"Treaties and appointments need the Senate. Pardons, command and executive orders he uses alone."},
{s:"c14",t:"mc",q:"According to the highlights, the president&rsquo;s greatest source of power lies in:",a:"Politics and public opinion",w:["The text of Article II","The cabinet departments","The veto and pocket veto"],e:"The highlights say politics and public opinion, not the Constitution."},
{s:"c14",t:"mc",q:"How many electoral votes does a state have?",a:"One for each of its senators and representatives",w:["One for each of its representatives, plus three","Two for its senators, plus one per million residents","One for each of its senators and federal judges"],e:"Senators + representatives; the minimum is three, and D.C. has three."},
{s:"c14",t:"mc",q:"No candidate wins a majority in the Electoral College. Who chooses the president?",a:"The House, with each state casting one vote",w:["The Senate, with each senator casting one vote","The House, with each member casting one vote","The electors, in a second round of voting"],e:"The House chooses from the leading candidates; one vote per state delegation."},
{s:"c14",t:"mc",q:"A president gives a televised address urging voters to call Congress and back his health plan. This is best described as:",a:"Going public",w:["Executive privilege","A signing statement","An ad hoc structure"],e:"Appealing directly to the public to build support for a policy is going public.",ap:true},
{s:"c14",t:"mc",q:"What did George C. Edwards III find about presidential speeches?",a:"They mostly reinforce views people already hold",w:["They mostly win over the president&rsquo;s opponents","They mostly raise the president&rsquo;s approval for months","They mostly matter only in foreign affairs"],e:"Speeches reinforce existing views more than they change them."},
{s:"c14",t:"tf",q:"Other things equal, a more popular president sees a higher proportion of his bills pass.",a:true,e:"Popularity helps, though it is hard to predict and tends to decline."},
{s:"c14",t:"tf",q:"Presidential popularity tends to rise steadily over a term.",a:false,e:"It tends to decline over time and is moved by events outside his control."},
{s:"c14",t:"mc",q:"Congress passes a bill and adjourns five days later. The president never signs it. What happened?",a:"A pocket veto",w:["A veto message","A line-item veto","A signing statement"],e:"Not signed within 10 days before Congress adjourns = pocket veto.",ap:true},
{s:"c14",t:"mc",q:"A president approves a spending bill but wants to strike one project from it. What does the highlights say?",a:"He cannot: he must accept or reject the whole bill",w:["He can, by sending a veto message on that line","He can, by issuing a pocket veto on that line","He can, if the Senate agrees within 10 days"],e:"Presidents do not have the line-item veto.",ap:true},
{s:"c14",t:"mc",q:"A president tells his aides not to hand certain memos to a congressional committee. He is claiming:",a:"Executive privilege",w:["An executive order","A signing statement","The bully pulpit"],e:"Executive privilege = the asserted right to withhold information Congress wants.",ap:true},
{s:"c14",t:"mc",q:"While signing a bill, a president issues a document saying one section is unconstitutional and how he will enforce the rest. This is:",a:"A signing statement",w:["A veto message","An executive order","Executive privilege"],e:"A signing statement shows what he thinks of the law and how it ought to be enforced.",ap:true},
{s:"c14",t:"mc",q:"How long does an executive order last?",a:"As long as the president allows or the courts permit",w:["Until Congress votes to confirm or reject it within a year","For the full term of the president who issued it","Ten days, unless the Senate votes to extend it"],e:"Orders have the force of law but can be undone by a later president or blocked by courts."},
{s:"c14",t:"mc",q:"Several aides, cabinet officers and committees all report straight to the president on different matters. This is:",a:"An ad hoc structure",w:["The Executive Office of the President","The cabinet","A parliamentary system"],e:"That is the definition of an ad hoc structure."},
{s:"c14",t:"mc",q:"The Office of Management and Budget and the National Security Council belong to:",a:"The Executive Office of the President",w:["The White House Office staff","The cabinet departments","The Senate committees on security"],e:"Both are EOP agencies."},
{s:"c14",t:"tf",q:"The cabinet is listed in Article II of the Constitution.",a:false,e:"The cabinet is not mentioned in the Constitution."},
{s:"c14",t:"mc",q:"About how many people typically work in the White House Office?",a:"400 to 500",w:["40 to 50","1,500 to 2,000","15, one per department"],e:"The White House Office typically has about 400&ndash;500 people."},
{s:"c14",t:"mc",q:"What does it take to remove a president from office?",a:"Impeachment by a House majority and conviction by two-thirds of the Senate",w:["Impeachment by two-thirds of the House and conviction by a Senate majority","Impeachment by the Senate and conviction by the Supreme Court","A vote of two-thirds of both houses on the same day"],e:"House impeaches by majority; Senate convicts by two-thirds."},
{s:"c14",t:"mc",q:"Which amendment addresses presidential disability and succession?",a:"The Twenty-fifth",w:["The Twenty-second","The Fourteenth","The Eleventh"],e:"The Twenty-fifth Amendment."},
{s:"c14",t:"mc",q:"Which president is linked with frequent vetoes and popular leadership in the highlights&rsquo; history of the office?",a:"Jackson",w:["Lincoln","Washington","Roosevelt"],e:"Jackson&rsquo;s vetoes and popular leadership; Lincoln is linked with wartime actions."},
/* ---- 16 ---- */
{s:"c16",t:"mc",q:"Who called the federal courts &ldquo;the least dangerous&rdquo; branch, and where?",a:"Hamilton, in Federalist No. 78",w:["Madison, in Federalist No. 51","Hamilton, in Federalist No. 10","Marshall, in his first opinion"],e:"Hamilton, Federalist No. 78."},
{s:"c16",t:"mc",q:"Why did Hamilton think the courts were the least dangerous branch?",a:"They command neither the sword nor the purse",w:["Their judges are elected every six years","They can only hear diversity cases","Congress appoints and removes their judges"],e:"No army and no money: they rely on the other branches."},
{s:"c16",t:"mc",q:"A judge says courts should apply only what the Constitution&rsquo;s words state or clearly imply. This judge favors:",a:"Judicial restraint",w:["Judicial activism","Judicial review","A litmus test"],e:"That is restraint. Activism reads broad principles amplified by a philosophy.",ap:true},
{s:"c16",t:"mc",q:"A judge looks for the general principles behind the Constitution and applies them using a moral philosophy. This is:",a:"Judicial activism",w:["Judicial restraint","Following precedent","Diversity jurisdiction"],e:"That is the definition of activism.",ap:true},
{s:"c16",t:"mc",q:"From 1789 until the Civil War, the Supreme Court focused mainly on:",a:"The relationship between the nation and the states",w:["The regulation of private business and property","The civil liberties of individual citizens","The war powers of the president and Congress"],e:"The early Court&rsquo;s main question was nation versus state."},
{s:"c16",t:"mc",q:"Under John Marshall, the Court asserted that:",a:"National law is dominant and the Court decides what the Constitution means",w:["State law is dominant and Congress decides what the Constitution means","Corporations are protected by the Fourteenth Amendment","African Americans were not citizens"],e:"National supremacy and the Court as interpreter."},
{s:"c16",t:"mc",q:"In Dred Scott (1857), Chief Justice Taney held that:",a:"African Americans were not citizens and the Missouri Compromise was unconstitutional",w:["Segregated public schools violated the equal protection clause","States could not tax a national bank created by Congress","Corporations were persons protected by the Fourteenth Amendment"],e:"Called perhaps the most disastrous judicial opinion ever."},
{s:"c16",t:"tf",q:"The highlights describe the Court as reading the Fourteenth Amendment to protect corporations from unreasonable regulation.",a:true,e:"That reading led businesses to challenge regulations in court."},
{s:"c16",t:"tf",q:"Article III of the Constitution creates the Supreme Court and the federal courts of appeals.",a:false,e:"Article III creates only the Supreme Court; Congress shapes the rest."},
{s:"c16",t:"mc",q:"Judges of a constitutional court:",a:"Have constitutional protection and may not be fired",w:["Serve fixed ten-year terms set by Congress","Are chosen by the voters of the states they serve","May be removed by the president at any time"],e:"Article III courts: judges cannot be fired."},
{s:"c16",t:"mc",q:"According to studies in the highlights, judges appointed by Democratic presidents are:",a:"More likely to reach liberal decisions",w:["More likely to reach conservative decisions","No different from Republican appointees","More likely to follow judicial restraint"],e:"Party predicts direction: Democrats more liberal, Republicans more conservative."},
{s:"c16",t:"mc",q:"A litmus test matters most when selecting:",a:"Supreme Court nominees",w:["District court judges","State court judges","Cabinet secretaries"],e:"The highlights say the litmus test matters most for the Supreme Court."},
{s:"c16",t:"mc",q:"A lawsuit claims a federal statute violates a treaty. This is a:",a:"Federal-question case",w:["Diversity case","State court case","Precedent case"],e:"Cases arising under the Constitution, federal laws or treaties are federal-question cases.",ap:true},
{s:"c16",t:"mc",q:"A Florida resident sues a Georgia resident over a car sale. In federal court this is a:",a:"Diversity case",w:["Federal-question case","Constitutional case","Impeachment case"],e:"Citizens of different states = diversity.",ap:true},
{s:"c16",t:"tf",q:"The dual court system means state and federal courts are separate, which complicates which cases federal courts hear.",a:true,e:"That is the dual court system."},
{s:"c16",t:"mc",q:"Why does precedent matter, according to the highlights?",a:"It gives law stability and predictability",w:["It lets judges ignore earlier mistakes","It lets Congress overrule the courts","It decides which cases are federal"],e:"Earlier decisions make the law predictable."},
{s:"c16",t:"mc",q:"Critics of court policymaking argue that judges:",a:"Lack expertise in areas like prisons, administration and the environment",w:["Cannot design remedies because Article III forbids it","Are bound to follow the president&rsquo;s executive orders","Have no power of judicial review over state laws"],e:"Critics point to judges&rsquo; lack of expertise; supporters point to the 1954 ruling."},
{s:"c16",t:"mc",q:"Which is the highlights&rsquo; example of a constitutional amendment undoing a Supreme Court interpretation?",a:"The Eleventh Amendment",w:["The Fourteenth Amendment","The Twenty-fifth Amendment","The First Amendment"],e:"The Eleventh Amendment; such reversals are rare."},
/* ---- 17 ---- */
{s:"c17",t:"mc",q:"Where in the Constitution does Congress get the power to &ldquo;provide for the general Welfare&rdquo;?",a:"Article I, section 8",w:["Article II, section 2","Article III, section 1","The Tenth Amendment"],e:"The general welfare clause is in Article I, section 8."},
{s:"c17",t:"tf",q:"The Constitution&rsquo;s defenders agreed from the start on what the general welfare clause allowed.",a:false,e:"They disagreed from the first about its meaning."},
{s:"c17",t:"mc",q:"The largest early social welfare law was:",a:"The Social Security Act of 1935",w:["The Medicare Act of 1965","The Affordable Care Act","The Great Society Act of 1964"],e:"The Social Security Act of 1935, a New Deal cornerstone."},
{s:"c17",t:"mc",q:"Which pairing is correct?",a:"New Deal &ndash; Roosevelt &ndash; Social Security",w:["New Deal &ndash; Johnson &ndash; Medicare","Great Society &ndash; Roosevelt &ndash; Medicare","Great Society &ndash; Johnson &ndash; Social Security"],e:"Roosevelt&rsquo;s New Deal: Social Security. Johnson&rsquo;s Great Society: Medicare."},
{s:"c17",t:"tf",q:"The highlights say the war on poverty went far beyond the New Deal.",a:true,e:"Johnson&rsquo;s Great Society went far beyond the New Deal."},
{s:"c17",t:"mc",q:"Which two are the largest federal social welfare programs?",a:"Social Security and Medicare",w:["Medicare and food stamps","Social Security and veterans&rsquo; benefits","Medicaid and the war on poverty"],e:"Social Security and Medicare."},
{s:"c17",t:"mc",q:"A program pays benefits only to people whose income is below a set level. This contrasts with Social Security because it uses:",a:"A means test",w:["A litmus test","An entitlement test","A desert test"],e:"Benefits tied to income use a means test; Social Security goes to nearly everyone of a certain age.",ap:true},
{s:"c17",t:"mc",q:"What is the first distinctive feature of the American welfare state in the highlights?",a:"Most Americans see eligibility as a matter of who deserves it",w:["Benefits are paid and designed only by the states","Programs are limited to people with the lowest incomes","Benefit levels were set by the Supreme Court in 1935"],e:"Who benefits depends on who is seen as deserving."},
{s:"c17",t:"mc",q:"A national welfare program works differently in Ohio than in Texas because each state runs part of it. This illustrates:",a:"Federalism shaping social welfare policy",w:["The general welfare clause being struck down","The means test being dropped","Desert as the basis of eligibility"],e:"Federalism affects how national welfare policy is designed and carried out.",ap:true},
{s:"c17",t:"tf",q:"Social Security and Medicare go to almost every citizen who has reached a certain age.",a:true,e:"That is how the highlights describe both programs."},
/* ---- 18 ---- */
{s:"c18",t:"mc",q:"Which institution sets monetary policy?",a:"The Federal Reserve",w:["Congress","The Treasury Department","The Office of Management and Budget"],e:"The Fed sets monetary policy; Congress handles fiscal policy."},
{s:"c18",t:"mc",q:"Managing the economy through tax and spending laws is:",a:"Fiscal policy",w:["Monetary policy","Supply-side theory","Discretionary policy"],e:"Fiscal = taxes and spending laws."},
{s:"c18",t:"mc",q:"The Fed lowers interest rates to encourage borrowing. This is:",a:"Monetary policy",w:["Fiscal policy","Supply-side theory","An entitlement"],e:"Money, deposits and interest rates = monetary policy.",ap:true},
{s:"c18",t:"mc",q:"Congress passes a law cutting income taxes to boost spending. This is:",a:"Fiscal policy",w:["Monetary policy","Executive privilege","Containment"],e:"Tax law = fiscal policy.",ap:true},
{s:"c18",t:"mc",q:"A plan cuts taxes and removes regulations to stimulate growth. Which theory, and which kind of policy?",a:"Supply-side theory; fiscal policy",w:["Supply-side theory; monetary policy","Containment; fiscal policy","Means testing; monetary policy"],e:"His key: supply-side, and fiscal because it works through taxes and regulation in law.",ap:true},
{s:"c18",t:"mc",q:"Which of these is an entitlement?",a:"Interest owed to holders of Treasury bonds",w:["Next year&rsquo;s budget for federal highways","Funding Congress approves for a new embassy","This year&rsquo;s appropriation for national parks"],e:"Interest on the debt is legally owed, like Social Security and Medicare payments."},
{s:"c18",t:"mc",q:"Spending not mandated by law but set by Congress each year through appropriations is:",a:"Discretionary spending",w:["Entitlement spending","Monetary spending","Means-tested spending"],e:"Discretionary spending goes through appropriations."},
{s:"c18",t:"tf",q:"Congress can skip paying Social Security benefits in a given year simply by leaving them out of that year&rsquo;s appropriations.",a:false,e:"Entitlements are mandated by law; only changing the law changes them."},
{s:"c18",t:"tf",q:"Food stamps and veterans&rsquo; benefits are listed with the entitlements.",a:true,e:"The guide lists Social Security, Medicare, veterans&rsquo; benefits, food stamps and interest on Treasury bonds."},
/* ---- 19 ---- */
{s:"c19",t:"mc",q:"The president appoints ambassadors, but:",a:"The Senate must confirm them",w:["The House must confirm them","The courts must approve them","Congress must fund each one by law"],e:"Appointment by the president, confirmation by the Senate."},
{s:"c19",t:"mc",q:"Which statement about war powers is correct?",a:"The president commands the forces; Congress must authorize and fund them",w:["Congress commands the forces; the president must authorize and fund them","The president commands the forces and funds them without Congress","The Senate commands the forces in wartime; the House funds them"],e:"Shared authority: command vs. money."},
{s:"c19",t:"mc",q:"How many worldviews does the chapter discuss?",a:"Four",w:["Two","Three","Six"],e:"Four, including isolationism and containment."},
{s:"c19",t:"mc",q:"A senator argues the U.S. should stay out of foreign alliances and conflicts altogether. That is:",a:"Isolationism",w:["Containment","Polarization","Gridlock"],e:"Withdraw from world affairs = isolationism.",ap:true},
{s:"c19",t:"mc",q:"Deep and wide conflict over a policy, which makes agreement on priorities harder, is:",a:"Polarization",w:["Divided government","Isolationism","Gridlock"],e:"That is polarization."},
{s:"c19",t:"mc",q:"After 9/11, foreign and military policy focused on:",a:"Combating terrorists and deciding what to do with nations that harbored them",w:["Containing the Soviet Union and rebuilding Western Europe after the war","Withdrawing from world affairs and ending foreign alliances","Cutting the military budget and closing bases in other nations"],e:"Those are the two questions the highlights name."},
{s:"c19",t:"tf",q:"Containment is one of the worldviews named in the highlights.",a:true,e:"Isolationism and containment are both named; the full list is in the chapter."},
/* ---- 20 ---- */
{s:"c20",t:"mc",q:"Incorporation applies the Bill of Rights to the states through:",a:"The due process clause of the Fourteenth Amendment",w:["The supremacy clause of Article VI","The general welfare clause of Article I","The reserved powers clause of the Tenth Amendment"],e:"Incorporation came through the Fourteenth Amendment&rsquo;s due process clause."},
{s:"c20",t:"mc",q:"A state passes a law limiting speech, and the courts strike it down under the First Amendment. This is possible because of:",a:"Incorporation",w:["Judicial restraint","The Electoral College","Supply-side theory"],e:"Incorporation makes the Bill of Rights bind the states.",ap:true},
{s:"c20",t:"mc",q:"What gave thousands of PACs legal status and constitutional protection?",a:"Campaign finance laws and court rulings",w:["Executive orders and signing statements","The national party conventions","The Federal Reserve"],e:"The highlights credit campaign finance laws and court rulings."},
{s:"c20",t:"mc",q:"In the old party system, nominations were dominated by:",a:"State and local party leaders at national conventions",w:["Activists voting in primaries and caucuses","Interest groups and the PACs they fund","Members of Congress meeting in party caucus"],e:"Old = leaders at conventions. New = activists in primaries and caucuses."},
{s:"c20",t:"tf",q:"The highlights say the number and variety of interest groups have increased enormously.",a:true,e:"Political resources are more widely distributed."},
{s:"c20",t:"mc",q:"How many amendments has the Constitution received in more than 225 years?",a:"27",w:["17","10","33"],e:"Only 27."},
{s:"c20",t:"mc",q:"The chapter compares U.S. taxes with Sweden&rsquo;s, where taxes are:",a:"Nearly twice as high",w:["About half as high","About the same","Nearly three times lower"],e:"Nearly twice as high, so U.S. critics may see their taxes differently."},
{s:"c20",t:"tf",q:"In the new party system, state and local leaders choose nominees at national conventions.",a:false,e:"That was the old system; the new one is run by activists in primaries and caucuses."}
];
