const UPDATED='2026-12-30';
// One scholarship per line, columns split by |
// id | when | name | sponsor | amount | effort 1-3 | rules | link | needs | note | own question | date added | winners
// when: 2027-02-01 (listed date), 2027-02-01! (confirmed on the sponsor's site), 03 (usually closes in March 2027), 11+ (November 2027), or words like Every month
// rules: g2.5 = min GPA, G3.5 = max GPA, need = must be true, a/b = either one, s:MO,IL = states, f:cs/mech = fields, c:MO = college is in that state
// needs: letters from NEEDS in app.js. note: extra rules in plain words. own question: a yes/no only this one asks
// winners: 1, another number, m for more than one, or blank if the sponsor doesn't say
const MORE=String.raw`
pell|Rolling|Federal Pell Grant (FAFSA)|US Department of Education|Up to about $7,000 a year|1|need|https://studentaid.gov/h/apply-for-aid/fafsa|FD|File the FAFSA first. It also unlocks state grants, work-study and most need-based scholarships. The official form is always free.|||m
seog|Rolling|Federal SEOG Grant|US Department of Education|$100 to $4,000 a year|1|need|https://studentaid.gov/understand-aid/types/grants/fseog|F|Comes through your college and runs out, so file the FAFSA early.|||m
unionplus|2027-01-31!|Union Plus Scholarship|Union Plus|$500 to $4,000|2|union|https://www.unionplus.org/benefits/education/union-plus-scholarships|ATER|The union member needs a year of continuous membership by May 31.|Is your parent's union part of Union Plus (most AFL-CIO unions are)?||m
teamsters|03|James R. Hoffa Memorial Scholarship|Teamsters|$1,000 to $10,000|2|union|https://teamster.org|ATSP|For high school seniors.|Is a parent or grandparent an active or retired Teamster?||m
iam|02|IAM Scholarship Competition|Machinists Union|Varies|2|union|https://www.goiam.org|ATRSP||Is a parent in the Machinists union (IAM)?||m
cwa|04|Joe Beirne Foundation Scholarship|Communications Workers of America|Varies|1|union|https://cwa-union.org|AP|Winners are drawn by lottery.|Is a parent or grandparent in CWA?||m
apwu|03|E.C. Hallbeck Memorial Scholarship|American Postal Workers Union|Varies|2|union|https://apwu.org|ATERP||Is a parent in the APWU?||m
atu|01|ATU Scholarship Competition|Amalgamated Transit Union|Varies|2|union|https://www.atu.org|ATEP||Is a parent in the transit union (ATU)?||m
ufcw|05|UFCW Charity Foundation Scholarship|UFCW|Varies|2|union|https://www.ufcw.org|AEP||Are you or a parent in the UFCW (grocery, meatpacking, retail)?||m
aft|2027-03-31|Robert G. Porter Scholars Program|American Federation of Teachers|Varies|2|union|https://www.aft.org|ATERP||Is a parent in the AFT?||m
afscme|12+|AFSCME Family Scholarship|AFSCME|$2,000 a year|2|union|https://www.afscme.org|ATERSP||Is a parent in AFSCME?||m
usw|03|United Steelworkers scholarships|United Steelworkers districts|Varies|2|union|https://www.usw.org|AP|These run through districts and locals. Ask the local.|Is a parent in the Steelworkers (USW)?||m
ibew|04|IBEW local union scholarships|IBEW locals|Varies|2|union|https://www.ibew.org|AP|Most are run by the local, so call them.|Is a parent in the IBEW?||m
opeiu|06|Howard Coughlin Memorial Scholarship|OPEIU|Varies|2|union|https://www.opeiu.org|ATP||Is a parent in the OPEIU?
bctgm|03|BCTGM Scholarship Program|Bakery, Confectionery, Tobacco Workers|Varies|2|union|https://bctgm.org|ATSP||Are you or a parent in the BCTGM?
smart|03|SMART Scholarship Fund|Sheet Metal, Air, Rail, Transportation Workers|Varies|2|union|https://www.smart-union.org|ATEP||Is a parent in SMART?
umwa|04|UMWA scholarships|United Mine Workers|Varies|2|union|https://umwa.org|AP||Is a parent or grandparent in the Mine Workers?
seiu|03|SEIU scholarships|Service Employees International Union|Varies|2|union|https://www.seiu.org|AEP|Many are run by the local.|Is a parent in SEIU?
swe|2027-03-31!|SWE Emerging First Year Scholars|Society of Women Engineers|$1,000 to $15,000+|2|woman g3.5 f:cs/cyber/mech/elec/mfg/civil/aero/chem/energy/env|https://swe.org/scholarships-overview/|ATER|Opens Feb 8. For seniors starting an ABET-accredited engineering or computing program.|||m
nsbe|11+|NSBE Scholarships|National Society of Black Engineers|Varies|2|black f:cs/cyber/mech/elec/mfg/civil/aero/chem/energy|https://nsbe.org|MTEW|You need a paid membership.|||m
shpe|07|ScholarSHPE|Society of Hispanic Professional Engineers|$1,000 to $5,000|2|hisp f:cs/cyber/mech/elec/mfg/civil/aero/chem/energy/math/bio|https://shpe.org|MTEW|Members only. Check this year's GPA minimum.|||m
sae|01|SAE International Engineering Scholarships|SAE International|Varies|2|g3.0 f:mech/elec/aero/mfg|https://www.sae.org|ATES|A few of these are tied to specific colleges and ask for a higher GPA.|||m
spie|02|SPIE Optics and Photonics Scholarship|SPIE|Varies|2|f:elec/mech/other/energy|https://spie.org|AMER|Open to high school seniors heading into optics or photonics. Students need a membership.
nbt|03|SparkForce Scholarships (was Nuts, Bolts and Thingamajigs)|Fabricators and Manufacturers Association foundation|$1,500 to $2,500|2|g2.5 f:mfg/trades/mech|https://www.nutsandboltsfoundation.org/requirements/|ATER|2.5 GPA for trade, community and technical colleges, 3.0 for universities. Has had fall and spring rounds.|||m
haas|Through your school|Gene Haas Foundation Scholarships|Gene Haas Foundation|Varies|2|f:mfg/trades/mech|https://ghaasfoundation.org|A|The foundation gives money to machining programs, and the program picks students. Ask the college about it.|||m
davidson|02|Davidson Fellows Scholarship|Davidson Institute|$10,000 to $100,000|3||https://www.davidsongifted.org|AJRE|For 18 and under with a major finished project in STEM or the arts. Only worth it if you already have one.|||m
isef|03|Regeneron ISEF (through your regional fair)|Society for Science|$500 to $75,000+|3||https://www.societyforscience.org/isef/|JO|You qualify by winning a regional or state fair.|Do you have a science or engineering fair project this year?||m
jshs|01|Junior Science and Humanities Symposium|JSHS|$1,000 to $12,000|3||https://www.jshs.org|JVO|Regional contests lead to nationals.|Do you have original STEM research you could present?||m
explora|2027-01-27|ExploraVision|Toshiba and NSTA|Up to $10,000 savings bond|3||https://www.exploravision.org|JNE|Teams of 2 to 4 imagine a technology 10+ years out. Needs a teacher coach.|||m
water|04|Stockholm Junior Water Prize (US)|Water Environment Federation|Up to $10,000 nationally|3||https://www.wef.org|JE|Entries go through your state.|Do you have a water-related science project?
breakthrough|06|Breakthrough Junior Challenge|Breakthrough Prize Foundation|$250,000|3||https://breakthroughjuniorchallenge.org|VA|Explain a big idea in science or math in a short video. Ages 13 to 18.|||1
engirl|02|EngineerGirl Writing Contest|National Academy of Engineering|Up to $1,000|2||https://www.engineergirl.org|E|Open to every gender, grades 3 to 12.|||m
m3|2027-02-19!|MathWorks Math Modeling Challenge (M3)|SIAM|Up to $20,000 per team|3||https://m3challenge.siam.org|NJ|Register by 5pm ET. The contest runs Feb 26 to March 1. Free, for teams of 3 to 5 juniors and seniors with a teacher coach.|||m
lmstem|04|Lockheed Martin STEM Scholarship|Lockheed Martin|$10,000 a year|3|g2.5 need f:cs/cyber/mech/elec/mfg/civil/aero/math/chem|https://www.lockheedmartin.com/en-us/careers/students-early-careers/lockheed-martin-stem-scholarship.html|ATEF|The minimum GPA has been 2.5. One source says new awards were paused in 2025, so check that it's open before you write anything.|||m
lmvoc|04|Lockheed Martin Vocational Scholarship|Lockheed Martin|Varies|2|f:trades/mfg/elec/aero|https://www.lockheedmartin.com/en-us/careers/students-early-careers/vocational-scholarship.html|ATE|For trade and technical programs.
bhw|2027-04-15|Women in STEM Scholarship|The BHW Group|$3,000|2|woman|https://thebhwgroup.com/scholarship|AE|For college students or seniors starting college in STEM.
wams|03|Women at Microsoft Scholarship|Microsoft|$5,000|2|woman g3.0 f:cs/cyber/mech/elec/math/civil/aero/chem/game|https://www.microsoft.com/en-us/diversity/programs/women-at-microsoft-scholarship|ATER|For high school seniors.
hola|03|HOLA at Microsoft Scholarship|Microsoft|$2,500 to $10,000|2|hisp g3.0 f:cs/cyber/mech/elec|https://www.microsoft.com/en-us/diversity/programs/hola-scholarship.aspx|ATER|For high school seniors who are US citizens, permanent residents or DACA recipients.
smartdod|12+|SMART Scholarship-for-Service|US Department of Defense|Full tuition plus stipend|3|g3.0|https://www.smartscholarship.org|ATERW|Next one you can do as a college freshman. You work for the DoD after you graduate. US citizens, 18 or older.|||m
sfs|At your college|CyberCorps Scholarship for Service|National Science Foundation and OPM|Up to full tuition plus stipend|3|f:cs/cyber|https://sfs.opm.gov|ATERI|You apply through a participating college once you're enrolled, so check its list when you pick a school. You owe government work after.|||m
hvacw|06|Women in HVACR Scholarship|Women in HVACR|$2,000|2|woman f:trades/mech/energy|https://www.womeninhvacr.org|AER||||m
rees|06|Clifford H. Ted Rees Jr. Scholarship|Rees Scholarship Foundation|Up to $2,000|2|f:trades|https://www.reesscholarship.org|AEPR|You need to be enrolled in an HVACR program.
techforce|03|TechForce Foundation Scholarships|TechForce Foundation|Varies|2|f:trades/mech|https://techforce.org|AEP|For auto, diesel, aviation and collision tech programs.|||m
aftermkt|2027-03-31|Automotive Aftermarket Scholarships|University of the Aftermarket Foundation|Varies|2|f:trades/mech/mfg/elec|https://www.automotivescholarships.com|ATER|One form covers many awards for car-industry careers.|||m
collision|03|Collision Repair Education Foundation Scholarships|Collision Repair Education Foundation|Varies|2|f:trades|https://collisioneducationfoundation.org|ATER||||m
aea|04|AEA Educational Foundation Scholarships|Aircraft Electronics Association|$1,000+|2|g2.5 f:aero/elec/trades|https://aea.net|ATER|For avionics and aircraft repair programs.
aopa|02|AOPA High School Flight Training Scholarship|AOPA Foundation|Varies|2||https://www.aopa.org|AERM|Pays for flying lessons, not college.|Do you want to learn to fly?||m
eaa|03|EAA Aviation Scholarships|Experimental Aircraft Association|Varies|2|f:aero/mech/trades|https://www.eaa.org|AERM||||m
homer|01|LeRoy W. Homer Jr. Flight Scholarship|LeRoy W. Homer Jr. Foundation|Flight training|3||https://www.leroywhomerjr.org|ATER|Ages 16 to 23. Pays for training toward a pilot certificate.|Do you want to become a pilot?
wai|11+|Women in Aviation Scholarships|Women in Aviation International|Varies|2|woman f:aero/trades/mech|https://www.wai.org|AMER||||m
ama|04|Charles H. Grant Scholarship|Academy of Model Aeronautics|Varies|2||https://www.modelaircraft.org|ATEP||Do you fly model planes or drones with an AMA membership?
ans|04|ANS Incoming Freshman Scholarship|American Nuclear Society|$1,000|2|f:energy/mech/elec/chem/other|https://www.ans.org|ATER|For seniors heading into nuclear engineering or science.|||m
ams|02|AMS Freshman Undergraduate Scholarship|American Meteorological Society|$2,500 a year|2|g3.0 f:env/other|https://www.ametsoc.org|ATER|For weather, ocean and climate science majors.|||m
spe4|04|SPE Foundation Scholarships|Society of Plastics Engineers|$1,000 to $10,000|2|f:mfg/chem/mech|https://www.4spe.org|ATERW|For careers in plastics.|||m
sbe|07|SBE Youth Scholarship|Society of Broadcast Engineers|$1,000 to $3,000|2|f:elec/cs/other|https://sbe.org|ATER|For graduating seniors interested in the technical side of broadcasting.|||m
arrl|2026-12-31!|ARRL Foundation Scholarships|ARRL Foundation|$500 to $25,000|2|ham|https://www.arrl.org/scholarship-program|ATE|Closes at 12pm EST after an extension. One application covers 150+ awards. You need an active FCC ham license.|||m
seg|03|SEG Scholarship|Society of Exploration Geophysicists|$500 to $10,000|2|f:env/energy/other|https://seg.org|ATER|For geophysics and related majors.|||m
actuary|05|Actuarial Diversity Scholarship|The Actuarial Foundation|$1,000 to $4,000|2|black/hisp/native/aapi g3.0 f:math|https://actuarialfoundation.org|ATERS|Check the math test score rule and which groups qualify.|||m
apex|07|Minecraft Scholarship|Apex Hosting|$2,000|2||https://apexminecrafthosting.com/minecraft-scholarship/|EP|500 words on how Minecraft helped your education or career. You need to be starting or in college.
aabe|2027-02-05|AABE Scholarships|American Association of Blacks in Energy|Varies|2|black g3.0 f:energy/mech/elec/chem/civil/math/other|https://www.aabe.org|ATER|
dfbsst|06|DFBSST Scholarship|Development Fund for Black Students in Science and Technology|Up to $3,000|2|black|https://dfbsstscholarship.org|ATERS|For STEM majors at certain HBCUs.|Are you planning on an HBCU?
uncf|Rolling|UNCF scholarship portal|UNCF|Varies|2|black|https://uncf.org/scholarships|ATEF|One profile, lots of scholarships. Many use a 2.5 GPA floor, and some are open to everyone.|||m
tmcf|Rolling|Thurgood Marshall College Fund Scholarships|TMCF|Varies|2|black|https://www.tmcf.org|ATER||Are you planning on a public HBCU?||m
jackjill|04|Jack and Jill of America Foundation Scholarship|Jack and Jill of America Foundation|$1,500 to $2,500|2|black fouryear|https://www.jackandjillfoundation.org|ATER|Not open to members' kids. Check this year's GPA minimum.
naacp|05|NAACP Scholarships|NAACP|Varies|2|black|https://naacp.org|ATER|Several awards with different rules, including STEM ones.|||m
lulac|03|LULAC National Scholarship Fund|LULAC and LNESC|$250 to $2,000|2|hisp|https://www.lnesc.org|ATER|Runs through local councils. GPA rules depend on the award.|||m
hacu|05|HACU Scholarship Program|Hispanic Association of Colleges and Universities|Varies|2|hisp|https://hacu.net/programs/hacu-scholarship-program/|ATE|You need to be going to a HACU member college.|||m
hsctx|04|Hispanic Scholarship Consortium Scholars|Hispanic Scholarship Consortium|Varies|2|hisp g2.5 s:TX|https://www.hispanicscholar.org/apply|ATE|
laef|03|LAEF Scholarship|Latin American Educational Foundation|$2,500 to $4,000|2|hisp g2.0 s:CO|https://www.laefcolorado.org|ATEF|
telacu|06|TELACU College Success Program|TELACU Education Foundation|$500 to $5,000|2|firstgen need fouryear g2.5 s:CA,IL,NY,TX|https://telacu.com|ATERF|STEM and business majors preferred.|||m
esperanza|07|Esperanza Education Fund|Esperanza Education Fund|Up to $10,000|3|need immig s:DC,MD,VA|https://www.esperanzafund.org/scholarship-program|ATERI|You or both parents were born outside the US.
jacl|03|JACL National Scholarship|Japanese American Citizens League|Varies|2|aapi|https://jacl.org|AMTER|Freshman applications go through a local chapter. Members only.|||m
kasf|06|KASF Scholarship|Korean American Scholarship Foundation|$500 to $5,000|2|aapi|https://www.kasf.org|ATERF||Are you Korean American?||m
uspaacc|03|USPAACC College Scholarship|US Pan Asian American Chamber Education Foundation|$3,000 to $5,000|2|aapi|https://uspaacc.com|ATERF|For high school seniors. Check this year's GPA minimum.|||m
cobell|03|Cobell Scholarship|Indigenous Education Inc.|Varies|2|native need|https://cobellscholar.org|ATEFP||Are you an enrolled member of a federally recognized tribe?||m
nativefwd|06|Native Forward Scholars Fund|Native Forward|Varies|2|native|https://www.nativeforward.org|ATEFP|Enrollment and descent rules depend on the award.|||m
ctd|03|Catching the Dream Scholarship|Catching the Dream|Varies|3|native|https://www.catchingthedream.org|ATERSP|
aaia|06|AAIA Undergraduate Scholarship|Association on American Indian Affairs|Varies|2|native g2.5|https://www.indian-affairs.org|ATEP||||m
bia|Rolling|Bureau of Indian Education Higher Education Grant|Your tribe|Varies|2|native need|https://www.bie.edu|AFP|You apply through your tribe's education office.|Are you a member of, or at least one-quarter descended from, a federally recognized tribe?||m
pointflag|01|Point Foundation Flagship Scholarship|Point Foundation|Varies|3|lgbtq fouryear|https://pointfoundation.org|ATERI||||m
pflag|05|PFLAG National Scholarship Program|PFLAG|$1,000 to $5,000|2|lgbtq|https://pflag.org|AER|For graduating seniors. Allies have qualified in past years too.|||m
gammamu|03|Gamma Mu Foundation Scholarships|Gamma Mu Foundation|$1,000 to $2,500|2|lgbtq|https://gammamufoundation.org|ATE||Are you a gay man?||m
queerf|02|Queer Foundation Essay Contest|Queer Foundation|$1,000|2|lgbtq|https://queerfoundation.org|E|For high school seniors.
equality|01|eQuality Scholarship|eQuality Scholarship Collaborative|$6,000|2|lgbtq s:CA|https://www.equalityscholarship.org|ATER|
pridef|01|Pride Foundation Scholarships|Pride Foundation|Varies|2|lgbtq s:AK,ID,MT,OR,WA|https://pridefoundation.org|AER|One application for 60+ awards.|||m
zamora|06|Pedro Zamora Young Leaders Scholarship|National AIDS Memorial|$5,000|2|g2.5|https://www.aidsmemorial.org/pedro-zamora-scholarship|ATER|For seniors and college students active in public health, service or HIV work.|||1
nfb|2027-03-31|NFB National Scholarship Program|National Federation of the Blind|$8,000|2|blind|https://nfb.org/scholarships|ATERI|You need to be legally blind in both eyes.|||m
acb|02|ACB and AFB Scholarships|American Council of the Blind|$2,000 to $7,500|2|blind|https://www.acb.org|ATERI|You need to be legally blind.|||m
lhguild|03|Lighthouse Guild Scholarship|Lighthouse Guild|Up to $10,000|2|blind|https://lighthouseguild.org|ATER|For high school seniors who are US citizens or legal residents.|||m
crs|04|Christian Record Services Scholarship|Christian Record Services|Varies|2|blind|https://www.christianrecord.org|AR||||m
hah|2027-03-31|Help America Hear Scholarship|Help America Hear|$4,000 plus hearing aids|2|deaf|https://www.helpamericahear.org|AER|For high school seniors who use hearing aids.
oar|04|Schwallie Family Scholarship|Organization for Autism Research|$3,000|2|autism|https://researchautism.org|AEP|OAR also runs the Hussman and Synchrony awards for autistic students.|||m
risefdn|02|RiSE Scholarship|RiSE Scholarship Foundation|$2,500|2|ld g2.5|https://risescholarshipfoundation.org|ATERP|For high school seniors who learn differently.
marion|05|Marion Huber Learning Through Listening Award|Learning Ally|$2,000 to $6,000|2|ld g3.0|https://learningally.org|ATER||Are you a Learning Ally audiobook member?
moss|03|Judith Cary Memorial / P. Buckley Moss Scholarships|P. Buckley Moss Foundation|$1,500|2|ld art|https://mossfoundation.org|ANJ|For seniors with a learning difference who are planning a visual arts career.|||m
limegoogle|04|Lime Connect Scholarships|Lime Connect|Varies|2|disability|https://limeconnect.com/opportunities/scholarships-awards/|ATEW|Several awards. Some are for current college students, so also check it next fall.
sallchron|2027-03-15|Achievement Scholarship: chronic illness|Sallie|$1,500|1|t1d/epilepsyc/bleeding/cf/sickle/spina/autoimmune/hydro/sleep/cancer|https://www.sallie.com/scholarships/scholly/achievement-scholarship-for-students-with-a-history-of-chronic-illness|A|No minimum GPA.
cancerfc|01|Cancer for College Scholarship|Cancer for College|$2,000 to $10,000|2|cancer need|https://cancerforcollege.org|ATERD|For cancer survivors and amputees.|||m
paf|02|Scholarship for Survivors|Patient Advocate Foundation|$3,000 a year|2|cancer/t1d/epilepsyc/bleeding/cf/sickle/spina/autoimmune/hydro need g3.0|https://www.patientadvocate.org|ATEFD|For people treated for a serious illness in the past five years.
nccf|05|NCCF Survivor Scholarship|National Collegiate Cancer Foundation|$1,000+|2|cancer|https://collegiatecancer.org|AERD|Ages 18 to 35.|||m
csf|Twice a year|Cancer Survivors' Fund Scholarship|Cancer Survivors' Fund|Varies|2|cancer|https://www.cancersurvivorsfund.org|AERD||||m
pcrf|2027-02-28|PCRF Survivor Scholarship|Pediatric Cancer Research Foundation|Up to $5,000|2|cancer|https://pcrf-kids.org|AED|For people treated for childhood cancer.|||m
t1dsch|04|Diabetes Scholars|Diabetes Scholars / Breakthrough T1D|Varies|2|t1d|https://diabetesscholars.org|ATER|For high school seniors with type 1 diabetes.|||m
hfa|05|HFA Educational Scholarships|Hemophilia Federation of America|Varies|2|bleeding|https://www.hemophiliafed.org|AERD||||m
cfsf|03|CFSF Scholarship|Cystic Fibrosis Scholarship Foundation|$1,000 to $10,000|2|cf|https://www.cfscholarship.org|ATED||||m
enash|04|Elizabeth Nash Foundation Scholarship|Elizabeth Nash Foundation|$1,000 to $2,500|2|cf|https://www.elizabethnashfoundation.org|ATERD||||m
sba|03|Spina Bifida Association Scholarships|Spina Bifida Association|Varies|2|spina|https://www.spinabifidaassociation.org|ATERD||||m
abbvie|03|AbbVie Immunology Scholarship|AbbVie|Varies|2|autoimmune|https://scholarshipamerica.org/scholarship/abbvieimmunologyscholarship/|ATERD|For conditions like Crohn's, ulcerative colitis, juvenile arthritis, psoriasis and lupus. Check the list.|||m
hydro|04|Hydrocephalus Association Scholarships|Hydrocephalus Association|$1,000|2|hydro|https://www.hydroassoc.org|AER|Ages 17 to 30.|||m
jackjulie|03|Jack and Julie Narcolepsy Scholarship|Project Sleep|$1,000|2|sleep|https://project-sleep.com|AED|For high school seniors with narcolepsy or idiopathic hypersomnia.
rareis|04|RAREis Scholarship|Amgen and EveryLife Foundation|$5,000|2||https://scholarshipamerica.org/scholarship/rareis/|ATED|Ages 17 and up.|Do you have a diagnosed rare disease?||m
casey|2027-03-31|Casey Family Scholars|Foster Care to Success|Up to $5,000|2|foster|https://www.fc2success.org|ATER|You were in foster care the year before turning 18, adopted from care after 16, or orphaned.|||m
etv|06|Education and Training Voucher (Chafee ETV)|Your state|Up to $5,000 a year|2|foster|https://www.fc2success.org|AFP|Every state has a version for youth from foster care.|||m
fosterlove|04|Family Fellowship|Foster Love|Varies|2|foster|https://fosterlove.com/family-fellowship-scholarship/|ATER|The page says it opens in 2027 and seniors are encouraged to apply.|||m
lifelessons|2027-03-01!|Life Lessons Scholarship|Life Happens|Varies|2|lostparent|https://lifehappens.org|EV|Opens Feb 1. Essay up to 500 words or a video up to 3 minutes about losing a parent or guardian. Ages 17 to 24.|||m
kidschance|05|Kids' Chance Scholarships|Kids' Chance of America|Varies|2|workhurt|https://kidschance.org|ATERF|Each state runs its own.|||m
copssch|06|COPS Scholarship|Concerns of Police Survivors|Varies|2|responder|https://www.concernsofpolicesurvivors.org|AP||||m
nfff|03|NFFF Scholarship|National Fallen Firefighters Foundation|Varies|2|responder|https://www.firehero.org|ATER||||m
fallenpat|Rolling|Children of Fallen Patriots Foundation|Children of Fallen Patriots|About $6,250 a year|2|fallen|https://www.fallenpatriots.org|AP||||m
freedomall|07|Freedom Alliance Scholarship|Freedom Alliance|Varies|2|fallen|https://freedomalliance.org|ATEP||||m
folds|2027-03-31|Folds of Honor Higher Education Scholarship|Folds of Honor|Up to $5,000|2|fallen|https://foldsofhonor.org|ATEP|First responder families can qualify too.|||m
fry|Rolling|Fry Scholarship and Chapter 35 (DEA)|US Department of Veterans Affairs|Up to full tuition|1|fallen|https://www.va.gov/education/survivor-dependent-benefits/|AP|Benefits, not a contest. If you qualify, you get it.|||m
legacy|04|American Legion Legacy Scholarship|The American Legion|Varies|2|fallen|https://www.legion.org/scholarships|ATERFP|For kids of post-9/11 service members who died or have a 50%+ disability rating.|||m
alawar|03|Children of Warriors National Presidents' Scholarship|American Legion Auxiliary|$5,000|2|vet|https://www.legion-aux.org|ATERS|Takes 50 hours of volunteering. For kids and grandkids of wartime veterans.|||m
amvets|04|AMVETS National Scholarship|AMVETS|Varies|2|vet need g3.0|https://amvets.org|ATEFP|For high school seniors.
aer|04|MG James Ursano Scholarship|Army Emergency Relief|Varies|2|vet need|https://www.armyemergencyrelief.org|ATF||Is a parent a soldier on active duty, retired from the Army, or did they die in either status?||m
afas|04|Air Force Aid Society Education Grant|Air Force Aid Society|Varies|2|vet need|https://afas.org|ATF||Is a parent in or retired from the Air Force or Space Force?||m
nmcrs|05|NMCRS Education Assistance|Navy-Marine Corps Relief Society|Varies|2|vet need g2.0|https://www.nmcrs.org|ATF||Is a parent in or retired from the Navy or Marine Corps?||m
mcsf|2027-03-01!|Marine Corps Scholarship|Marine Corps Scholarship Foundation|Varies, renewable|2|vet need g2.0|https://www.mcsf.org|ATEFP|Opens Jan 1. Takes a 2.0 GPA and family income under $134,000.|Is a parent a Marine, a Marine veteran, or a Navy corpsman who served with Marines?||m
cgf|03|Coast Guard Foundation Scholarships|Coast Guard Foundation|Varies|2|vet|https://coastguardfoundation.org|ATERF||Is a parent enlisted in or retired from the Coast Guard?||m
dolphin|03|Dolphin Scholarship|Dolphin Scholarship Foundation|Varies|2|vet|https://www.dolphinscholarship.org|ATERS||Did a parent serve in or support the submarine force?||m
wingsam|01|Wings Over America Scholarship|Wings Over America Scholarship Foundation|Varies|2|vet|https://www.wingsoveramerica.us|ATERP||Did a parent serve in Navy air forces?||m
fra|04|FRA Education Foundation Scholarships|Fleet Reserve Association|Up to $5,000|2|vet|https://www.fra.org|ATER||Did a parent or grandparent serve in the Navy, Marines or Coast Guard?||m
moaa|03|MOAA Educational Assistance|Military Officers Association of America|Varies|2|vet g3.0|https://www.moaa.org|ATE|Mostly interest-free loans plus some grants, so read the terms.|Is a parent a current or former service member?||m
cincin|03|Daughters of the Cincinnati Scholarship|Daughters of the Cincinnati|Varies|2|vet woman need|https://daughters1894.org|ATERF||Is a parent a career commissioned officer?
thanksusa|05|ThanksUSA Scholarship|ThanksUSA|$3,000|1|military|https://www.thanksusa.org|ATF||||m
pva|06|PVA Educational Scholarship|Paralyzed Veterans of America|$1,000 to $2,500|2|vet|https://pva.org|AERT||Is a parent a PVA member?||m
dav|02|DAV Scholarships|Disabled American Veterans|Up to $30,000|2||https://www.dav.org|AEP|For young volunteers, and the parent doesn't need to be a veteran.|Have you volunteered 100+ hours helping veterans through DAV or the VA?||m
armyrotc|2027-03-04|Army ROTC National Scholarship|US Army|Full tuition or room and board|3|g2.5 fouryear|https://www.goarmy.com/careers-and-jobs/find-your-path/army-officers/rotc/scholarships|ATSIH|Documents are due March 8. They take a 2.5 unweighted GPA but like to see a 3.0. You serve after graduation. US citizens only.|Are you open to serving as an Army officer?||m
navyrotc|01|Navy ROTC National Scholarship|US Navy|Full tuition|3|fouryear|https://www.netc.navy.mil/NSTC/NROTC/|ATSRIH|You serve after graduation. Has a minimum SAT or ACT score. US citizens only.|Are you open to serving as a Navy or Marine officer?||m
afrotc|01|Air Force ROTC High School Scholarship|US Air Force|Up to full tuition|3|g3.0 fouryear|https://www.afrotc.com|ATSIH|You serve after graduation. The high school round closes around now, so check it today. College-year awards come later.|Are you open to serving as an Air Force or Space Force officer?||m
americorps|Rolling|AmeriCorps Segal Education Award|AmeriCorps|About $7,000 for a full year|3||https://www.americorps.gov|AI|You earn it by serving, like a gap year.|Would you do a service gap year or part-time service?||m
ffa|2027-01-14|National FFA Scholarships|National FFA Organization|$500 to $10,000|2|ffa|https://www.ffa.org/scholarships/|ATE|One application covers all of them.|||m
fourh|02|4-H scholarships|State 4-H foundations|Varies|2|fourh|https://4-h.org|AER|Each state runs its own, so ask your extension office.|||m
nesa|01|NESA Eagle Scout Scholarships|National Eagle Scout Association|$2,000 to $50,000|2|eagle|https://nesa.org/for-eagle-scouts/scholarships/|ATERP|Eagle Scouts only. Some awards need an SAT or ACT score.|||m
legioneagle|03|Eagle Scout of the Year|The American Legion|$2,500 to $10,000|2|eagle|https://www.legion.org/scholarships|ANR||Is your troop chartered to a Legion post, or is a parent or grandparent a Legion member?
gsgold|03|Gold Award Girl Scout Scholarship|Girl Scouts of the USA|Varies|2|girlscout|https://www.girlscouts.org|AEP||Have you earned (or will you earn) your Gold Award?
bgca|03|Youth of the Year and club scholarships|Boys and Girls Clubs of America|Varies|3|bgc|https://www.bgca.org|NEI|Starts with your local club.|||m
keyclub|04|Key Club International Scholarships|Key Club and Kiwanis Children's Fund|Varies|2|keyclub|https://www.keyclub.org|ATERM||||m
fblasch|04|FBLA Scholarships|Future Business Leaders of America|Varies|2|fbla|https://www.fbla.org|AEM||||m
deca|2027-01-11!|DECA Scholarship Program|DECA|$1,000+|2|deca|https://www.deca.org/scholarships|ATR3M|Needs 3 letters and a transcript, so ask today.|||m
bpa|02|BPA scholarships|Business Professionals of America|Varies|2|bpa|https://bpa.org|AEM||||m
hosa|2027-04-01|HOSA Scholarship Program|HOSA Future Health Professionals|Varies|2|hosa|https://hosa.org/scholarships/|AERTM|For health careers.|||m
skillsusa|05|SkillsUSA scholarships|SkillsUSA and partners|Varies|2|skills|https://www.skillsusa.org|AEM|Several awards with their own rules.|||m
fccla|03|FCCLA scholarships|FCCLA|Varies|2|fccla|https://fcclainc.org|AEM||||m
capcad|01|CAP Cadet Scholarships|Civil Air Patrol|Varies|2|cap|https://www.gocivilairpatrol.com|ATER||||m
seacadet|05|Sea Cadet Scholarships|US Naval Sea Cadet Corps|Varies|2|sea|https://www.seacadets.org|ATER||||m
nsda|Through your coach|National Speech and Debate scholarships|National Speech and Debate Association|Varies|3|speech|https://www.speechanddebate.org|NM|Mostly won at the national tournament.|||m
vexsch|04|VEX and REC Foundation scholarships|REC Foundation|Varies|2|vex|https://recf.org|AEP|Includes awards from colleges and sponsors.|||m
muath|03|Mu Alpha Theta Scholarships|Mu Alpha Theta|Varies|2||https://mualphatheta.org|ATEM||Are you in Mu Alpha Theta (math honor society)?||m
elkslegacy|2027-02-01|Elks Legacy Awards|Elks National Foundation|$4,000|2||https://www.elks.org/scholars/|AETS||Is a parent or grandparent an Elks member?||m
kofc|03|Knights of Columbus Scholarships|Knights of Columbus|Varies|2|catholic|https://www.kofc.org|ATER||Is a parent a Knight, or are you a Columbian Squire?||m
umhef|03|UMHEF Scholarships|United Methodist Higher Education Foundation|Varies|2|methodist|https://umhef.org|ATER||||m
gbhem|03|United Methodist Scholarships|GBHEM|Varies|2|methodist|https://www.gbhem.org|ATER|One application. You usually need a year of membership.|||m
pcusa|05|Presbyterian Student Opportunity Scholarship|Presbyterian Church (USA)|Varies|2|presby need|https://www.presbyterianmission.org|ATERF|Mostly for students already in college, so check it next year too.|||m
isf|03|Islamic Scholarship Fund|Islamic Scholarship Fund|$3,000 to $10,000|2|muslim|https://islamicscholarshipfund.org|ATER|Mostly for college students in certain majors. Check it once you're enrolled.|||m
jwv|05|JWV Education Grants|Jewish War Veterans|Varies|2|jewish|https://www.jwv.org|AEP||Is a parent or grandparent a JWV member?||m
osia|2027-02-28|National Leadership Grants|Sons of Italy Foundation|$4,000 to $25,000|2|italian fouryear|https://www.osia.org|ATERS|Listings show Feb 22 or Feb 28, so aim for the 22nd.|||m
niaf|03|NIAF Scholarships|National Italian American Foundation|$2,500 to $12,000|2|italian|https://www.niaf.org|AMTER||||m
unico|04|UNICO Foundation Scholarships|UNICO National|Varies|2|italian|https://www.unico.org|ATER|You need to live near a UNICO chapter.|||m
ahepa|03|AHEPA Educational Foundation Scholarships|AHEPA|Up to $2,000|2|greek|https://ahepa.org|ATER||||m
penelope|06|Daughters of Penelope Scholarships|Daughters of Penelope Foundation|Varies|2|greek woman|https://daughtersofpenelope.org|ATERS||Is someone in your family a Daughters of Penelope or AHEPA member?||m
pna|04|PNA Education Scholarship|Polish National Alliance|Varies|2|polish|https://www.pna-znp.org|ATP||Do you have a PNA membership or insurance?||m
arsusa|04|ARS Undergraduate Scholarship|Armenian Relief Society of Eastern USA|Varies|2|armenian|https://arseastusa.org|ATER|Mostly for students already in college.|||m
sonsnor|03|Sons of Norway Foundation Scholarships|Sons of Norway|Varies|2|nordic|https://www.sofn.com|ATEM||||m
vasa|02|Vasa Order College Scholarships|Vasa Order of America|Varies|2|nordic|https://www.vasaorder.com|ATEM|Members only.|||m
palcus|04|PALCUS National Scholarship|Portuguese-American Leadership Council|Varies|2|portug|https://www.palcus.org|ATER|
una|06|UNA Scholarships|Ukrainian National Association|Varies|2|slavic|https://unainc.org|ATP||Do you have a UNA life insurance policy?
cfu|04|CFU Scholarship|Croatian Fraternal Union|Varies|2|slavic|https://croatianfraternalunion.org|ATERP||Are you a Croatian Fraternal Union member?
wfla|03|National Slovak Society Scholarship|National Slovak Society|Varies|2|slavic|https://nsslife.org|ATEP||Are you a National Slovak Society member?
kfcf|2027-02-08|KFC Foundation REACH Grant|KFC Foundation|Up to $20,000|2|job|https://kfcfoundation.org|AEP|Opens Jan 4. Your store has to take part.|Do you work at KFC?||m
archways|Rolling|Archways to Opportunity|McDonald's|Up to $2,500+ a year|1|job|https://www.archwaystoopportunity.com|AP|Tuition help, not a contest. If you've put in the time and hours, you get it.|Do you work at McDonald's?||m
cfaremark|10+|Remarkable Futures Scholarship|Chick-fil-A|$1,000 to $25,000|2|job|https://www.chick-fil-a.com/remarkable-futures-scholarships|AEV||Do you work at Chick-fil-A?||m
starbucks|Rolling|Starbucks College Achievement Plan|Starbucks and Arizona State|Full tuition, online ASU|2|job|https://www.starbucksbenefits.com|AFP||Do you work at Starbucks?||m
lbu|Rolling|Live Better U|Walmart|Full tuition for picked programs|1|job|https://one.walmart.com|AP||Do you work at Walmart or Sam's Club?||m
targetdtb|Rolling|Dream to Be|Target|Debt-free degrees in picked programs|1|job|https://corporate.target.com|AP||Do you work at Target?||m
chipotle|Rolling|Cultivate Education|Chipotle|Debt-free degrees or tuition help|1|job|https://jobs.chipotle.com|AP||Do you work at Chipotle?||m
upsearn|Rolling|Earn and Learn|UPS|Up to $5,250 a year|1|job|https://www.jobs-ups.com|AP|At certain locations.|Do you work at UPS, or would you?||m
azcareer|Rolling|Career Choice|Amazon|Prepaid tuition|1|job|https://careerchoice.amazon|AP||Do you work at an Amazon warehouse?||m
publix|Rolling|Tuition Reimbursement|Publix|Varies|1|job|https://corporate.publix.com|AP||Do you work at Publix?||m
kroger|Rolling|Feed Your Future|Kroger|Up to $3,500 a year|1|job|https://jobs.kroger.com|AP||Do you work at a Kroger-owned store?||m
hdorange|03|Orange Scholars|The Home Depot Foundation|$2,500|2|parentjob|https://corporate.homedepot.com|ATE||Does a parent work at Home Depot?||m
fedemp|03|FEEA Scholarship|Federal Employee Education and Assistance Fund|$500 to $7,500|2|parentjob g3.0|https://feea.org|ATER||Is a parent a civilian federal employee?||m
frs|03|FRS College Scholarship|Foundation for Rural Service|$2,500+|2||https://www.frs.org|ATER||Does your home internet or phone come from a small rural co-op?
coop|03|Electric co-op scholarship|Your electric cooperative|Varies|2||https://www.electric.coop|AE|Look on your electric bill for the co-op's name, then its website.|Does your power come from an electric cooperative?||m
modwood|01|Fraternal scholarships|Modern Woodmen of America|Varies|2||https://www.modernwoodmen.org|ATER||Do you have a Modern Woodmen membership?||m
royaln|03|Royal Neighbors Scholarship|Royal Neighbors of America|Varies|2||https://www.royalneighbors.org|ATER||Do you have a Royal Neighbors membership?
simon|03|Simon Youth Community Scholarship|Simon Youth Foundation|Varies|2|need|https://syf.org|ATEF|For seniors living near a Simon mall.|Do you live near a Simon mall or outlet?||m
rmhc|01|RMHC Scholarships|Ronald McDonald House Charities|Varies|2|need|https://rmhc.org|ATERF|Offered through certain local chapters. Check that yours takes part.|||m
dar|2027-01-31!|DAR Scholarships|Daughters of the American Revolution|$1,000 to $20,000|2||https://www.dar.org/scholarships|ATER2W|One portal covers all the awards. Resume is one page, essay is 1,000 words max. US citizens only, and you don't need a DAR relative.|||m
abigail|02|SAR Youth Contests|Sons of the American Revolution|Varies|2||https://www.sar.org|EV|Essay and speech contests on the Revolution. They start at local chapters.
legionorat|01|American Legion Oratorical Contest|The American Legion|Up to $25,000|3|speaking|https://www.legion.org/oratorical|VEO|Speech on the Constitution. Local rounds happen in winter, so call your Legion post now.|||m
optim|02|Optimist Oratorical and Essay Contests|Optimist International|Up to $2,500|2||https://www.optimist.org|EO|Enter through a local club. You have to be under 19.|||m
barron|04|Gloria Barron Prize for Young Heroes|Barron Prize|$10,000|3||https://barronprize.org|AER|Ages 8 to 18.|Do you lead your own service or environmental project?||m
afateens|03|Teens for Alzheimer's Awareness Essay|Alzheimer's Foundation of America|Up to $5,000|2||https://alzfdn.org|E|For seniors.|Has Alzheimer's affected your family or have you volunteered around it?||m
stossel|02|Stossel in the Classroom Contest|Center for Independent Thought|Up to $2,500|2||https://stosselintheclassroom.org|EV|Essay or video on a set topic. Ages 12 to 18.|||m
bri|05|MyImpact Challenge|Bill of Rights Institute|Up to $10,000|3||https://billofrightsinstitute.org|EJ|About a service project you did. Ages 13 to 19.|||m
atlas|04|Atlas Shrugged Essay Contest|Ayn Rand Institute|Up to $22,000|3||https://aynrand.org/students/essay-contests/|E|You have to read the book, which is over 1,000 pages. Free copies are usually available.|||m
fount|07|The Fountainhead Essay Contest|Ayn Rand Institute|Up to $3,000|3||https://aynrand.org/students/essay-contests/|E|You have to read the book.|||m
fraser|06|Fraser Institute Student Essay Contest|Fraser Institute|Up to $1,500|2||https://www.fraserinstitute.org|E|Economics essay with a high school category.|||m
austen|06|Jane Austen Society Essay Contest|JASNA|$250 to $1,000|2||https://jasna.org|E||||m
awi|04|A Voice for Animals Contest|Animal Welfare Institute and partners|Varies|2||https://awionline.org|EV|Essay, photo essay or video.|||m
ocean|06|Ocean Awareness Contest|Bow Seat|Up to $1,000|2||https://bowseat.org|JE|Art, writing, film or interactive media. Ages 11 to 18.|||m
doodle|03|Doodle for Google|Google|Up to $55,000|2||https://doodles.google.com/d4g/|J|For K-12 students, so enter before you graduate.|||m
princeprize|01|Princeton Prize in Race Relations|Princeton University|$2,500|2||https://pprize.princeton.edu/|AER|Grades 9 to 12.|Have you led work on race relations at school or in your community?||m
impactteen|02|Create Real Impact Contest|Impact Teen Drivers|Up to $1,500|2||https://www.impactteendrivers.org|VJ|Video, music, art or writing about safe driving. Runs in fall and spring.
drive2life|03|Drive2Life PSA Contest|National Road Safety Foundation|Up to $2,000|2||https://www.nrsf.org|V|Send an idea for a safe driving PSA.
davisput|04|Davis-Putter Scholarship|Davis-Putter Scholarship Fund|Up to $15,000|2|need|https://www.davisputter.org/apply|ATERF||Are you active in a progressive social justice movement?
zonta|03|Young Women in Public Affairs Award|Zonta International|$1,500 to $5,000|2|woman|https://www.zonta.org|AER|Ages 16 to 19. Starts at your local Zonta club.|||m
golflpga|02|Marilynn Smith Scholarship|LPGA Foundation|$5,000|2|woman golf|https://www.lpgafoundation.org|ATER|For senior girls planning to play college golf.
golfwwgf|03|Women's Western Golf Foundation Scholarship|Women's Western Golf Foundation|$20,000 over four years|2|woman golf need|https://wwgfscholarship.com|ATERF|Skill doesn't matter, but they want strong grades.
evans|10+|Evans Scholarship|Western Golf Association|Full tuition and housing|3|golf need|https://wgaesf.org|ATERFI|For caddies. The senior round is usually in fall, but call them if you caddie.|Have you caddied for two or more seasons?||m
bowlusbc|06|USBC Youth Scholarships|US Bowling Congress|Up to $6,000|2|bowl|https://bowl.com|ATERM||||m
kerr|04|Patrick Kerr Skateboard Scholarship|Skateboard Scholarship Foundation|$1,000 to $5,000|2|skate g2.5|https://skateboardscholarship.org|ATER|For senior skaters. The GPA floor has been 2.5.|||m
usta|02|USTA Foundation Scholarships|USTA Foundation|$2,000 to $15,000|2|tennis need|https://www.ustafoundation.com|ATER||||m
tall|03|TCI Scholarship|Tall Clubs International|Up to $1,000|2||https://tall.org|ATE|Under 21 and starting college. You go through a local club.|Are you at least 5'10" (women) or 6'2" (men)?
duck|11+|Chick and Sophie Major Duck Calling Contest|Stuttgart Chamber of Commerce|Up to $4,000|2||https://stuttgartduckfest.com|O|For high school seniors, so ask whether you're still eligible that fall.|Can you call ducks?
starfleet|06|STARFLEET Scholarships|STARFLEET fan association|Up to $1,000|2||https://sfi.org|ATEM|You need about a year of membership.|Are you in the STARFLEET Star Trek club?
bigfuture|2027-02-28|BigFuture Scholarships|College Board|$500 to $40,000|1||https://bigfuture.collegeboard.org/pay-for-college/bigfuture-scholarships|A|No essay. Do college-planning steps like the FAFSA to get entries in the drawing.|||m
grow|2026-12-31!|Courage to Grow Scholarship|Courage to Grow|$500 to $1,000|1|g2.5|https://couragetogrowscholarship.com|AE|Essay of 250 words or less. The sponsor lists Dec 31, and awards have been monthly, so check for the next round.|||1
cirkled|Every 3 months|No Sweat Scholarship|Cirkled In|$2,500|1||https://www.cirkledin.com/scholarships/|A|Drawing for students 13 and up.|||1
boldno|Every month|Be Bold No-Essay Scholarship|Bold.org|$25,000|1||https://bold.org/scholarships/the-be-bold-no-essay-scholarship/|A|Drawing. Expect marketing email, so use a separate address.|||1
sallie2k|Every month|Sallie $2,000 No Essay Scholarship|Sallie|$2,000|1||https://www.sallie.com/scholarships/no-essay|A|Drawing.|||1
owl|Every month|No Essay Scholarship|ScholarshipOwl|Varies|1||https://scholarshipowl.com|A|Drawing. It's free to enter, so skip the paid plan.
appily|Every month|Easy Money Scholarship|Appily|$1,000|1||https://www.appily.com/scholarships/easy-money-scholarship|A|Drawing. Used to be called Cappex.|||1
nitro|Every month|Nitro Scholarship|Nitro College|$2,000|1||https://www.nitrocollege.com/nitro-scholarship|A|Drawing.|||1
unigo10|2026-12-31!|$10K Scholarship|Unigo|$10,000|1||https://www.unigo.com/scholarships/our-scholarships|AE|250 words or less.|||1
unigotop|2026-12-31|Top Ten List Scholarship|Unigo|$1,500|1||https://www.unigo.com/scholarships/our-scholarships|AE|Make a top ten list of why you should get it.|||1
unigodream|2027-01-31|I Have a Dream Scholarship|Unigo|$1,500|1||https://www.unigo.com/scholarships/our-scholarships|AE|250 words or less.|||1
unigosweet|2027-02-28!|Sweet and Simple Scholarship|Unigo|$1,500|1||https://www.unigo.com/scholarships/our-scholarships|AE|250 words or less.|||1
unigosuper|2027-03-31!|Superpower Scholarship|Unigo|$2,500|1||https://www.unigo.com/scholarships/our-scholarships|AE|Which superhero or villain would you swap with for a day, and why?|||1
unigoedu|2027-04-30|All About Education Scholarship|Unigo|$3,000|1||https://www.unigo.com/scholarships/our-scholarships|AE|250 words or less.|||1
unigofifth|2027-05-31|Fifth Month Scholarship|Unigo|$1,500|1||https://www.unigo.com/scholarships/our-scholarships|AE|250 words or less.|||1
unigodo|2027-06-30|Do-Over Scholarship|Unigo|$1,500|1||https://www.unigo.com/scholarships/our-scholarships|AE|250 words or less.|||1
unigoflavor|2027-07-31|Flavor of the Month Scholarship|Unigo|$1,500|1||https://www.unigo.com/scholarships/our-scholarships|AE|What ice cream flavor would you be, and why?|||1
unigolaugh|2027-08-31|Make Me Laugh Scholarship|Unigo|$1,500|1||https://www.unigo.com/scholarships/our-scholarships|AE|Tell a funny true story in 250 words.|||1
gkt|2026-12-31|Gen and Kelly Tanabe Scholarship|Gen and Kelly Tanabe|$1,000|1||https://www.gkscholarship.com|AE|Short statement on why you deserve it. Closes Dec 31 and July 31.
jumpstart|04|College JumpStart Scholarship|College JumpStart|Up to $1,000|1||https://www.jumpstart-scholarship.net|AE|250 words. No GPA or income rule.
abbott|06|Abbott and Fenner Scholarship|Abbott and Fenner Business Consultants|Up to $1,000|1||https://www.abbottandfenner.com/scholarships.php|AE|500 to 1,000 words.
drpepper|10+|Dr Pepper Tuition Giveaway|Dr Pepper|$2,500 to $100,000|2||https://www.drpeppertuition.com|EV|For ages 18 to 24, so this one's for freshman year.|||m
gatestem|09+|Generation Google Scholarship|Google|Varies|3|f:cs/game/cyber|https://buildyourfuture.withgoogle.com/scholarships|ATERW|For college students, so save it for freshman year.|||m
st-al|Check state site|Alabama Student Assistance Program|AL state aid|Up to $5,000|1|s:AL|https://ache.edu|F||||m
st-ak|Check state site|Alaska Performance Scholarship|AK state aid|Up to $7,000 a year|1|g2.5 s:AK|https://acpe.alaska.gov|F|Depends on GPA, courses and test or career scores.|||m
st-az|Check state site|Arizona Promise Program|AZ state aid|Full tuition at state universities|1|g2.5 need s:AZ|https://www.azregents.edu|F|For Pell-eligible students at ASU, NAU or UA.|||m
st-ar|Check state site|Arkansas Academic Challenge|AR state aid|$1,000 to $5,000 a year|1|s:AR|https://sams.adhe.edu|F|Uses your ACT score instead of GPA.|||m
st-ca|2027-03-02|Cal Grant|CA state aid|Up to full UC or CSU tuition|1|g2.0 need s:CA|https://www.csac.ca.gov|F|Your school also has to send in your GPA by the deadline.|||m
st-co|Check state site|Colorado Student Grant and state aid|CO state aid|Varies|1|need s:CO|https://cdhe.colorado.gov|F|Also sign up for the College Opportunity Fund.|||m
st-ct|Check state site|Roberta B. Willis Scholarship|CT state aid|Up to $5,250 a year|1|need s:CT|https://portal.ct.gov/ohe|F|The merit half needs strong grades. The need half doesn't.|||m
st-de|Check state site|Delaware SEED and Inspire Scholarships|DE state aid|Full tuition at Delaware Tech or up to 4 years at DSU|1|g2.5 s:DE|https://www.delawarestudentsuccess.org|F|SEED covers Delaware Tech and UD's associate program.|||m
st-dc|Check state site|DC Tuition Assistance Grant (DCTAG)|DC state aid|Up to $10,000+ a year|1|s:DC|https://osse.dc.gov|F|For DC residents going to public colleges anywhere in the US.|||m
st-fl|Check state site|Florida Bright Futures|FL state aid|75% to 100% of public tuition|1|g3.0 s:FL|https://www.floridastudentfinancialaidsg.org|F|Weighted GPA, plus test scores and service or work hours. There's also a career version for trades.|||m
st-ga|Check state site|Georgia HOPE Programs|GA state aid|Most public tuition|1|s:GA|https://www.gafutures.org|F|HOPE Scholarship takes a 3.0. HOPE Grant for certificates and diplomas doesn't have a high school GPA rule.|||m
st-hi|Check state site|Hawaii Promise Program|HI state aid|Community college tuition|1|need s:HI|https://www.hawaii.edu/hawaiipromise|F||||m
st-id|Check state site|Idaho LAUNCH and Opportunity Scholarship|ID state aid|Up to $8,000|1|s:ID|https://nextsteps.idaho.gov|F|LAUNCH pays for training and degrees in in-demand careers.|||m
st-il|Check state site|Illinois MAP Grant|IL state aid|Up to about $8,000 a year|1|need s:IL|https://www.isac.org|F|First come, first served, so file the FAFSA now.|||m
st-in|2027-04-15|Frank O'Bannon Grant and 21st Century Scholars|IN state aid|Varies, up to full tuition|1|need s:IN|https://www.in.gov/che|F|21st Century Scholars had to be enrolled in middle school.|||m
st-ia|2027-07-01|Iowa Tuition Grant and Last-Dollar Scholarship|IA state aid|Varies|1|s:IA|https://educate.iowa.gov|F|Last-Dollar covers community college programs in high-demand fields.|||m
st-ks|2027-04-01|Kansas state scholarships and Promise Act|KS state aid|Varies|1|s:KS|https://www.kansasregents.org|F|Promise covers two-year programs in high-need fields if you stay and work in Kansas.|||m
st-ky|Check state site|KEES and College Access Program|KY state aid|Varies|1|g2.5 s:KY|https://www.kheaa.com|F|KEES pays you for each year of high school with a 2.5 or higher, automatically.|||m
st-la|Check state site|TOPS|LA state aid|Up to full public tuition|1|g2.5 s:LA|https://mylosfa.la.gov|F|Core-course GPA plus an ACT score. TOPS Tech is the version for trades.|||m
st-me|Check state site|Maine State Grant|ME state aid|Up to $2,500|1|need s:ME|https://www.famemaine.com|F||||m
st-md|Check state site|Howard P. Rawlings Educational Excellence Awards|MD state aid|Up to about $20,000 a year|1|need s:MD|https://mhec.maryland.gov|F|Guaranteed Access needs a 2.5 GPA. Closes around March 1.|||m
st-ma|2027-05-01|MASSGrant and MassEducate|MA state aid|Varies|1|s:MA|https://www.mass.edu/osfa|F|MassEducate makes community college free for residents.|||m
st-mi|Check state site|Michigan Achievement Scholarship|MI state aid|Up to $5,500 a year|1|s:MI|https://www.michigan.gov/mistudentaid|F|For Michigan high school grads who file the FAFSA.|||m
st-mn|Check state site|Minnesota State Grant and North Star Promise|MN state aid|Up to full tuition|1|need s:MN|https://www.ohe.state.mn.us|F||||m
st-ms|Check state site|Mississippi MTAG, MESG and HELP|MS state aid|$500 to full tuition|1|g2.5 s:MS|https://www.msfinancialaid.org|F|MTAG takes a 2.5 GPA and a 15 ACT. HELP is need-based.|||m
st-mt|Check state site|Montana state scholarships|MT state aid|Varies|1|s:MT|https://www.reachhighermontana.org|F|The Montana University System lists its own awards.|||m
st-ne|Check state site|Nebraska Opportunity Grant|NE state aid|Varies|1|need s:NE|https://ccpe.nebraska.gov|F|Your college hands it out from the FAFSA.|||m
st-nv|Check state site|Millennium Scholarship, Nevada Promise and Silver State Grant|NV state aid|Up to $10,000 total|1|s:NV|https://www.nevadatreasurer.gov|F|Millennium takes a 3.25 GPA or a 21 ACT. Promise has no GPA rule but has fall and winter steps.|||m
st-nh|Check state site|Governor's Scholarship|NH state aid|Up to $2,000 a year|1|need s:NH|https://www.nhcf.org|F|The NH Charitable Foundation runs many others too.|||m
st-nj|Check state site|New Jersey TAG and CCOG|NJ state aid|Up to full tuition|1|need s:NJ|https://www.hesaa.org|F|CCOG makes community college free under an income limit.|||m
st-nm|Check state site|New Mexico Opportunity and Lottery Scholarships|NM state aid|Full public tuition|1|s:NM|https://hed.nm.gov|F||||m
st-ny|Check state site|New York TAP and Excelsior|NY state aid|TAP up to $5,665, or free SUNY/CUNY tuition|1|need s:NY|https://www.hesc.ny.gov|F|Excelsior has its own application window.|||m
st-nc|2027-06-01|Next NC Scholarship|NC state aid|$3,000 to $5,000+ a year|1|need s:NC|https://www.cfnc.org|F||||m
st-nd|Check state site|North Dakota Academic and CTE Scholarships|ND state aid|Up to $6,000|1|g3.0 s:ND|https://ndus.edu|F||||m
st-oh|Check state site|Ohio College Opportunity Grant and Choose Ohio First|OH state aid|Varies|1|s:OH|https://highered.ohio.gov|F|Choose Ohio First is for STEM majors and runs through each college.|||m
st-ok|Check state site|Oklahoma Tuition Aid Grant and Oklahoma's Promise|OK state aid|Varies|1|need s:OK|https://www.okcollegestart.org|F|Promise had to be started by 11th grade.|||m
st-or|Check state site|Oregon Opportunity Grant, Promise and OSAC Scholarships|OR state aid|Varies|1|s:OR|https://oregonstudentaid.gov|F|The OSAC app covers 600+ scholarships in one form. Promise is for community college with a 2.0 GPA.|||m
st-pa|2027-05-01|Pennsylvania State Grant|PA state aid|Up to about $5,750|1|need s:PA|https://www.pheaa.org|F||||m
st-ri|Check state site|Rhode Island Promise and Hope Scholarship|RI state aid|Free CCRI tuition|1|s:RI|https://ccri.edu/ripromise|F|You have to start right after high school.|||m
st-sc|Check state site|South Carolina LIFE, HOPE and Lottery Tuition|SC state aid|Up to $5,000+ a year|1|s:SC|https://che.sc.gov|F|LIFE and HOPE need a 3.0. Lottery Tuition Assistance covers two-year colleges.|||m
st-sd|Check state site|South Dakota Opportunity Scholarship|SD state aid|$7,500 over four years|1|s:SD|https://www.sdos.sdbor.edu|F|Needs certain courses and an ACT score.|||m
st-tn|Check state site|Tennessee HOPE and Tennessee Promise|TN state aid|Up to $5,700 a year|1|s:TN|https://www.tn.gov/collegepays|F|HOPE takes a 3.0 or a 21 ACT. Promise has a fall sign-up for seniors.|||m
st-tx|2027-01-15|TEXAS Grant|TX state aid|Varies by college|1|need s:TX|https://www.highered.texas.gov|F|Runs out, so hit the priority date.|||m
st-ut|2027-03-19|Utah Opportunity Scholarship|UT state aid|Varies|1|g3.3 s:UT|https://ushe.edu/state-scholarships-aid/opportunity-scholarship/|F|Needs three advanced courses. Priority date is Feb 5.|||m
st-vt|Check state site|Vermont Grant and VSAC Scholarships|VT state aid|Varies|1|s:VT|https://www.vsac.org|F|One VSAC form covers 100+ scholarships, and it closes in winter.|||m
st-va|Check state site|Virginia Commonwealth Award and VTAG|VA state aid|Varies|1|s:VA|https://www.schev.edu|F|VTAG gives residents money at private Virginia colleges.|||m
st-wa|Check state site|Washington College Grant|WA state aid|Up to full public tuition|1|need s:WA|https://wsac.wa.gov|F|Also look at the Washington State Opportunity Scholarship for STEM (2.75 GPA).|||m
st-wv|Check state site|PROMISE Scholarship and Higher Education Grant|WV state aid|Up to $5,500+ a year|1|s:WV|https://www.cfwv.com|F|PROMISE needs a 3.0 and test scores. The grant is need-based.|||m
st-wi|Check state site|Wisconsin Grant|WI state aid|Varies|1|need s:WI|https://heab.state.wi.us|F|File the FAFSA early because it runs out.|||m
st-wy|Check state site|Hathaway Scholarship|WY state aid|Up to $1,680+ a semester|1|g2.5 s:WY|https://hathawayscholarship.org|F|Needs an ACT or WorkKeys score and certain courses.|||m
st-mo1|2027-04-01|Access Missouri Grant|MO state aid|Up to about $3,000 a year|1|need s:MO|https://dhewd.mo.gov/ppc/grants-scholarships|F|No separate application. The FAFSA is due Feb 1 for priority and April 1 at the latest.|||m
st-mo2|Before you graduate|Missouri A+ Scholarship|MO state aid|Community college or tech school tuition|2|g2.5 s:MO|https://dhewd.mo.gov/ppc/grants-scholarships|FSP|Needs an A+ high school, a 2.5 GPA, 95% attendance and 50 hours of tutoring or mentoring. See your counselor now about your hours.|||m
st-mo3|Test scores by spring|Missouri Bright Flight|MO state aid|Up to about $3,000 a year|1|s:MO|https://dhewd.mo.gov/ppc/grants-scholarships/bright-flight|S|For ACT or SAT scores in the top 5% in Missouri. No application.|||m
pmaef|2027-01-31!|PMA Educational Foundation Scholarships|Precision Metalforming Association|$500 to $3,000|2|f:mfg/mech/trades/elec|https://www.pma.org|AER|For seniors heading into manufacturing, engineering, robotics or automation. Personal statement of 250 to 500 words. A listing puts the GPA minimum at 2.0.||2026-12-29|m
dowcsa|2027-01-31|Cyber Service Academy Scholarship|US Department of War|Varies|3|f:cs/cyber|https://iseai.gmu.edu/initiatives/cyber-service-academy/|ATER|You apply through a participating college, and you owe government work after. Check your college's own cutoff, which can be earlier.||2026-12-29|m
umsa|2027-02-28|UMSA Foundation Scholarship|UMSA Foundation|Varies|2|f:cyber/cs|https://umsa-security.org/foundation/umsa-scholarship-program/|AE|Open to seniors and college students going into security.||2026-12-29|m
p66|04|Phillips 66 Community STEM Scholarship|Phillips 66|$1,500 to $5,500|2|g2.5 bgc|https://www.phillips66.com|ATE|For Boys and Girls Club members, with STEM students preferred. Only eligible clubs count.||2026-12-29|m
afceamd|2027-01-20!|AFCEA Central Maryland STEM Scholarships|AFCEA Central Maryland|Varies|2|s:MD|https://centralmd.afceachapters.org/stem-scholarships|ATER|For seniors graduating in spring 2027.||2026-12-29|m
mspew|02|MSPE Western Chapter Scholarship|Missouri Society of Professional Engineers|$3,000|2|g3.0 s:MO f:mech/elec/civil/aero/chem/energy/cs/mfg|https://www.mspe.org|ATES|Has asked for a 29 math and 25 English ACT. Listings give Feb 28 or March 31, so aim for February.||2026-12-29|m
agcmo|2026-12-31|AGC of Missouri Education Foundation Scholarship|AGC of Missouri|Varies|2|s:MO f:civil/trades|https://www.agcmo.org|ATE|For students who want a construction career. A Missouri school lists it as due Dec 31, 2026.||2026-12-29|m
moflower|2027-03-01!|Missouri Mayflower Society Scholarships|Missouri Mayflower Society|$500 to $1,500|2|s:MO|https://momayflower.org/scholarships/|AE|Three awards for seniors graduating in 2027. Check whether you need a family connection.||2026-12-29|3
mofair|2027-01-15|Youth in Agriculture Scholarship|Missouri State Fair Foundation|Varies|2|ffa/fourh s:MO|https://www.mostatefair.com|ATE|Turned in by email.|Have you shown at the Missouri State Fair through FFA or 4-H?|2026-12-29
msep|Rolling|Midwest Student Exchange tuition discount|Midwestern Higher Education Compact|Out-of-state tuition capped at 150% of in-state|1|s:IN,KS,MN,MO,NE,ND,OH,WI|https://msep.mhec.org|A|Cuts tuition at participating colleges in the other member states. Ask each college if your major counts.||2026-12-29|m
c-mst|Rolling|Missouri S&T Groundbreaker Scholarship|Missouri S&T|$1,500 to $10,000 a year|1|g3.0 s:MO c:MO|https://sfs.mst.edu/financialaid/typesofaid/scholarships/freshmen/automaticscholarships/merit-based/missouri/|AT|Automatic if you get in, and a weighted GPA counts. Big engineering school, so a great fit. You need a 3.0 in college to keep it.||2026-12-29|m
c-semo|Rolling|SEMO Copper Dome Scholarship|Southeast Missouri State|$500 to $5,000 a year|1|g2.9 c:MO|https://semo.edu/student-support/financial-services/financial-aid/se-scholarships|AT|No separate application. A 2.9 gets $500 and a 3.1 gets $2,500, so a small GPA bump really pays.||2026-12-29|m
c-ucm|Rolling|UCM Red and Black Scholarship|University of Central Missouri|$2,000 to $4,000 a year|1|g3.25 c:MO|https://www.ucmo.edu/future-students/financing-your-education/scholarships/undergraduate-scholarships/future-freshman-scholarships/red-and-black/|AT|Automatic. They use your weighted or unweighted GPA, whichever is higher.||2026-12-29|m
c-ucmmule|Rolling|UCM Mule Grant|University of Central Missouri|Rest of tuition and general fees|1|need s:MO c:MO|https://www.ucmo.edu/future-students/financing-your-education/scholarships/undergraduate-scholarships/future-freshman-scholarships/|AF|Covers what's left after your other aid. Check who qualifies.||2026-12-29|m
c-griff|Rolling|Griffon Guarantee Scholarship|Missouri Western State|Varies|1|g2.5 c:MO|https://www.missouriwestern.edu/finaid/griff-guarantee/|AT|No test scores needed. You only need a 2.0 in college to keep it.||2026-12-29|m
c-blackgold|Rolling|Black and Gold Freshman Scholarship|Missouri Western State|Varies|1|c:MO|https://www.missouriwestern.edu/finaid/black-gold-scholarship-freshmen/|AT|You qualify with a 2.5 GPA, or a 20 ACT, or an A+ stamp on your transcript.||2026-12-29|m
c-moso|Rolling|MOSO Merit Scholarship|Missouri Southern State|Varies|1|c:MO|https://www.mssu.edu/student-affairs/financial-aid/scholarships/moso-merit.php|ATS|Automatic, based on GPA and ACT score.||2026-12-29|m
c-nwmerit|Rolling|Northwest Freshman Merit Scholarships|Northwest Missouri State|$1,000 to $10,000 a year|1|c:MO|https://www.nwmissouri.edu/finaid/aid/scholarships/freshman.htm|ATS|They use a chart of GPA and test scores. Look yourself up on the page.||2026-12-29|m
c-nwaplus|Rolling|Northwest A+ Scholarship|Northwest Missouri State|$1,500|1|g3.25 s:MO c:MO|https://www.nwmissouri.edu/finaid/aid/scholarships/freshman.htm|AT||Is your high school A+ designated?|2026-12-29|m
c-nwdual|Rolling|Northwest Dual Credit Scholarship|Northwest Missouri State|$1,500 a year|1|c:MO|https://www.nwmissouri.edu/media/news/2026/09/04dualcreditscholarship.htm|AT|New for fall 2027. You have to live on campus.|Do you have 3+ dual credit hours with a 3.0 in them?|2026-12-29|m
c-msuaccess|Check site|Missouri State Access Program Scholarships|Missouri State University|$2,000 to $4,000 a year|2|g2.5 c:MO|https://www.missouristate.edu/FinancialAid/Scholarships/access-scholarships.htm|ATE|Built for a 2.5 and up. Their first deadline was Dec 1, so call and ask what's still open.||2026-12-29|m
c-umsl|Rolling|UMSL Freshman Merit Scholarship|University of Missouri-St. Louis|$2,000 to $6,000 a year|1|c:MO|https://www.umsl.edu/sfs/scholarships-grants/freshman-merit.html|AT|Check their page for this year's GPA cutoffs. You need a 3.0 in college to keep it.||2026-12-29|m
c-siue|Rolling|SIUE Cougar Pride Scholarship|Southern Illinois University Edwardsville|$2,000 to $4,000|1|g3.0 c:IL|https://www.siue.edu/financial-aid/scholarships/|AT|Amounts are from the 2026-27 chart. Has an engineering school just across the river from St. Louis.||2026-12-29|m
c-truman|Rolling|TruMerit Scholarship|Truman State University|Varies|1|c:MO|https://www.truman.edu/admission-cost/cost-aid/scholarships/|ATS|Automatic, based on GPA and test scores.||2026-12-29|m
c-ranken|06|Ranken Technical College Scholarships|Ranken Technical College|Varies|2|s:MO f:trades/mfg/elec c:MO|https://ranken.edu/tuition-and-financial-aid/available-scholarships/|ATE|Forms come out April 1, and past ones were due June 1.||2026-12-29|m
nfpaflu|2027-02-01|NFPA Fluid Power Scholarship|National Fluid Power Association|$2,500|2|f:mech/mfg/elec|https://www.nfpa.com|ATER|For hydraulics and pneumatics careers.||2026-12-29
seff|2027-02-28!|Shared Energy Future Foundation STEM Scholarships|Shared Energy Future Foundation|$1,000 to $1,500|2|g3.0 s:CA,AZ,NV,OR,WA f:cs/elec/mech/mfg/env/energy/trades|https://www.sharedenergy.org/news/2025-2026-scholarship-applications-open|ATER2|Only for people living in AZ, CA, NV, OR or WA. 15 STEM awards of $1,500 and 10 trade awards of $1,000.||2026-12-29|25
lift|Check site|LIFT Education Foundation Scholarships|LIFT|$1,000|2|f:mfg/mech/trades|https://lift.technology|ATE|25 awards a year for seniors entering advanced manufacturing programs.||2026-12-29|25
acssch|2027-03-02|ACS Scholars Program|American Chemical Society|$1,000 to $5,000|2|f:chem/env/bio|https://www.acs.org|ATER|For seniors and college students in chemistry-related majors. Check this year's rules and GPA minimum.||2026-12-29|m
artba|2027-04-17|Lanford Family Highway Worker Memorial Scholarship|ARTBA Foundation|$5,000|2|workhurt|https://www.artba.org|AEP||Was a parent killed or permanently disabled in a road construction zone?|2026-12-29
nichebig|Check site|Niche $50,000 No Essay Scholarship|Niche|$50,000|1||https://www.niche.com/colleges/scholarships/no-essay-scholarship/|A|Drawing. Takes a couple of minutes.||2026-12-29|1
ascent|Every month|Ascent monthly scholarship drawing|Ascent|$1,000|1||https://www.ascentfunding.com/scholarships/|A|Drawing. They also sell student loans, so ignore the loan offers.||2026-12-29|1
cxpress|Check site|CollegeXpress Scholarship|CollegeXpress|Varies|1||https://www.collegexpress.com|A|Drawing.||2026-12-29
fes|2027-02-15|Florida Engineering Society High School Scholarship|Florida Engineering Society|$3,000|2|s:FL f:mech/elec/civil/aero/chem/energy|https://www.fleng.org|ATES|Check this year's GPA and test score rules.||2026-12-29
rrvtma|Check site|RRVTMA Manufacturing Scholarships|Rock River Valley Tooling and Machining Association|$2,500|2|s:IL,WI f:mfg/mech|https://rrvtma.com/scholarships/|ATE|Two awards for 2027 seniors in certain counties near Rockford.||2026-12-29|2
pave|2027-02-28|PAVE Essay Contest|PAVE|$3,500|2|s:MI|https://pavecampaign.org|E|Essay contest for Michigan students.||2026-12-29
ashe|Check site|ASHE Section Scholarships|American Society of Highway Engineers|Up to $2,500|2|s:PA f:civil|https://ashe.pro|ATE|Harrisburg and East Penn sections run their own, by county.||2026-12-29|m
nywea|2027-02-28!|NYWEA Scholarships|New York Water Environment Association|Varies|2|s:NY f:env/civil/chem/bio|https://nywea.org/scholarships/|ATER|Over $50,000 total planned for 2027. Closes 11:59pm.||2026-12-29|m
geicc|2027-02-28!|Get Into Energy Georgia Scholarship|Georgia Energy and Industrial Construction Consortium|$2,000|2|s:GA f:energy/elec/mech/trades/civil/mfg|https://getintoenergyga.com/initiatives-and-programs/scholarships/|ATE|20 awards for seniors going into energy careers.||2026-12-29|20
wvwea|2027-04-12|WVWEA Scholarship|West Virginia Water Environment Association|$2,500|2|s:WV f:env/civil/chem|https://www.wvwea.org|ATE|Two awards.||2026-12-29|2
miltrade|2027-04-23!|Skilled Trades Scholarship|American Legion Department of Michigan|$1,000|2|s:MI f:trades/mfg/elec|https://michiganlegion.org|AE|Ages 17 to 21, for trade programs or two-year degrees.||2026-12-29
geneva|2027-07-01|Geneva Rock Scholarship|Geneva Rock|Varies|2|s:UT f:civil/trades|https://genevarock.com|AE|For construction careers.||2026-12-29
swegg|2027-04-09!|SWE Golden Gate Section Scholarship|Society of Women Engineers Golden Gate|$1,000 to $2,000|2|woman s:CA f:mech/elec/civil/aero/chem/cs/mfg/energy|https://ggs.swe.org/scholarship-information/|ATER|For Bay Area seniors starting college in fall 2027.||2026-12-29
u-uah|Rolling|University of Alabama in Huntsville freshman scholarships|University of Alabama in Huntsville|Varies|1|c:AL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uah.edu|AT|||2026-12-29|m
u-southalabama|Rolling|University of South Alabama freshman scholarships|University of South Alabama|Varies|1|c:AL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.southalabama.edu|AT|||2026-12-29|m
u-uab|Rolling|UAB freshman scholarships|UAB|Varies|1|c:AL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uab.edu|AT|||2026-12-29|m
u-aamu|Rolling|Alabama A&M freshman scholarships|Alabama A&M|Varies|1|c:AL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.aamu.edu|AT|||2026-12-29|m
u-tuskegee|Rolling|Tuskegee University freshman scholarships|Tuskegee University|Varies|1|c:AL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.tuskegee.edu|AT|||2026-12-29|m
u-atu|Rolling|Arkansas Tech freshman scholarships|Arkansas Tech|Varies|1|c:AR f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.atu.edu|AT|||2026-12-29|m
u-astate|Rolling|Arkansas State freshman scholarships|Arkansas State|Varies|1|c:AR f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.astate.edu|AT|||2026-12-29|m
u-ualr|Rolling|UA Little Rock freshman scholarships|UA Little Rock|Varies|1|c:AR f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ualr.edu|AT|||2026-12-29|m
u-harding|Rolling|Harding University freshman scholarships|Harding University|Varies|1|c:AR f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.harding.edu|AT|||2026-12-29|m
u-jbu|Rolling|John Brown University freshman scholarships|John Brown University|Varies|1|c:AR f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.jbu.edu|AT|||2026-12-29|m
u-nau|Rolling|Northern Arizona University freshman scholarships|Northern Arizona University|Varies|1|c:AZ f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.nau.edu|AT|||2026-12-29|m
u-gcu|Rolling|Grand Canyon University freshman scholarships|Grand Canyon University|Varies|1|c:AZ f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.gcu.edu|AT|||2026-12-29|m
u-prescotterau|Rolling|Embry-Riddle Prescott freshman scholarships|Embry-Riddle Prescott|Varies|1|c:AZ f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.prescott.erau.edu|AT|||2026-12-29|m
u-csupueblo|Rolling|CSU Pueblo freshman scholarships|CSU Pueblo|Varies|1|c:CO f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.csupueblo.edu|AT|||2026-12-29|m
u-coloradomesa|Rolling|Colorado Mesa University freshman scholarships|Colorado Mesa University|Varies|1|c:CO f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.coloradomesa.edu|AT|||2026-12-29|m
u-msudenver|Rolling|MSU Denver freshman scholarships|MSU Denver|Varies|1|c:CO f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.msudenver.edu|AT|||2026-12-29|m
u-uccs|Rolling|UCCS freshman scholarships|UCCS|Varies|1|c:CO f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uccs.edu|AT|||2026-12-29|m
u-newhaven|Rolling|University of New Haven freshman scholarships|University of New Haven|Varies|1|c:CT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.newhaven.edu|AT|||2026-12-29|m
u-ccsu|Rolling|Central Connecticut State freshman scholarships|Central Connecticut State|Varies|1|c:CT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ccsu.edu|AT|||2026-12-29|m
u-hartford|Rolling|University of Hartford freshman scholarships|University of Hartford|Varies|1|c:CT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.hartford.edu|AT|||2026-12-29|m
u-fit|Rolling|Florida Tech freshman scholarships|Florida Tech|Varies|1|c:FL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.fit.edu|AT|||2026-12-29|m
u-daytonabeacherau|Rolling|Embry-Riddle Daytona Beach freshman scholarships|Embry-Riddle Daytona Beach|Varies|1|c:FL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.daytonabeach.erau.edu|AT|||2026-12-29|m
u-unf|Rolling|University of North Florida freshman scholarships|University of North Florida|Varies|1|c:FL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.unf.edu|AT|||2026-12-29|m
u-uwf|Rolling|University of West Florida freshman scholarships|University of West Florida|Varies|1|c:FL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uwf.edu|AT|||2026-12-29|m
u-kennesaw|Rolling|Kennesaw State freshman scholarships|Kennesaw State|Varies|1|c:GA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.kennesaw.edu|AT|||2026-12-29|m
u-georgiasouthern|Rolling|Georgia Southern freshman scholarships|Georgia Southern|Varies|1|c:GA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.georgiasouthern.edu|AT|||2026-12-29|m
u-iastate|Rolling|Iowa State freshman scholarships|Iowa State|Varies|1|c:IA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.iastate.edu|AT|||2026-12-29|m
u-dordt|Rolling|Dordt University freshman scholarships|Dordt University|Varies|1|c:IA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.dordt.edu|AT|||2026-12-29|m
u-sau|Rolling|St. Ambrose University freshman scholarships|St. Ambrose University|Varies|1|c:IA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.sau.edu|AT|||2026-12-29|m
u-isu|Rolling|Idaho State freshman scholarships|Idaho State|Varies|1|c:ID f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.isu.edu|AT|||2026-12-29|m
u-boisestate|Rolling|Boise State freshman scholarships|Boise State|Varies|1|c:ID f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.boisestate.edu|AT|||2026-12-29|m
u-uidaho|Rolling|University of Idaho freshman scholarships|University of Idaho|Varies|1|c:ID f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uidaho.edu|AT|||2026-12-29|m
u-siu|Rolling|SIU Carbondale freshman scholarships|SIU Carbondale|Varies|1|c:IL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.siu.edu|AT|||2026-12-29|m
u-bradley|Rolling|Bradley University freshman scholarships|Bradley University|Varies|1|c:IL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.bradley.edu|AT|||2026-12-29|m
u-niu|Rolling|Northern Illinois University freshman scholarships|Northern Illinois University|Varies|1|c:IL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.niu.edu|AT|||2026-12-29|m
u-wiu|Rolling|Western Illinois University freshman scholarships|Western Illinois University|Varies|1|c:IL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wiu.edu|AT|||2026-12-29|m
u-olivet|Rolling|Olivet Nazarene University freshman scholarships|Olivet Nazarene University|Varies|1|c:IL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.olivet.edu|AT|||2026-12-29|m
u-trine|Rolling|Trine University freshman scholarships|Trine University|Varies|1|c:IN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.trine.edu|AT|||2026-12-29|m
u-indianatech|Rolling|Indiana Tech freshman scholarships|Indiana Tech|Varies|1|c:IN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.indianatech.edu|AT|||2026-12-29|m
u-evansville|Rolling|University of Evansville freshman scholarships|University of Evansville|Varies|1|c:IN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.evansville.edu|AT|||2026-12-29|m
u-usi|Rolling|University of Southern Indiana freshman scholarships|University of Southern Indiana|Varies|1|c:IN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.usi.edu|AT|||2026-12-29|m
u-pnw|Rolling|Purdue Northwest freshman scholarships|Purdue Northwest|Varies|1|c:IN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.pnw.edu|AT|||2026-12-29|m
u-pfw|Rolling|Purdue Fort Wayne freshman scholarships|Purdue Fort Wayne|Varies|1|c:IN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.pfw.edu|AT|||2026-12-29|m
u-valpo|Rolling|Valparaiso University freshman scholarships|Valparaiso University|Varies|1|c:IN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.valpo.edu|AT|||2026-12-29|m
u-wichita|Rolling|Wichita State freshman scholarships|Wichita State|Varies|1|c:KS f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wichita.edu|AT|||2026-12-29|m
u-pittstate|Rolling|Pittsburg State freshman scholarships|Pittsburg State|Varies|1|c:KS f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.pittstate.edu|AT|||2026-12-29|m
u-kstate|Rolling|Kansas State freshman scholarships|Kansas State|Varies|1|c:KS f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.k-state.edu|AT|||2026-12-29|m
u-ku|Rolling|University of Kansas freshman scholarships|University of Kansas|Varies|1|c:KS f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ku.edu|AT|||2026-12-29|m
u-wku|Rolling|Western Kentucky University freshman scholarships|Western Kentucky University|Varies|1|c:KY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wku.edu|AT|||2026-12-29|m
u-murraystate|Rolling|Murray State freshman scholarships|Murray State|Varies|1|c:KY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.murraystate.edu|AT|||2026-12-29|m
u-louisville|Rolling|University of Louisville freshman scholarships|University of Louisville|Varies|1|c:KY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.louisville.edu|AT|||2026-12-29|m
u-uky|Rolling|University of Kentucky freshman scholarships|University of Kentucky|Varies|1|c:KY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uky.edu|AT|||2026-12-29|m
u-latech|Rolling|Louisiana Tech freshman scholarships|Louisiana Tech|Varies|1|c:LA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.latech.edu|AT|||2026-12-29|m
u-louisiana|Rolling|UL Lafayette freshman scholarships|UL Lafayette|Varies|1|c:LA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.louisiana.edu|AT|||2026-12-29|m
u-mcneese|Rolling|McNeese State freshman scholarships|McNeese State|Varies|1|c:LA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.mcneese.edu|AT|||2026-12-29|m
u-uno|Rolling|University of New Orleans freshman scholarships|University of New Orleans|Varies|1|c:LA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uno.edu|AT|||2026-12-29|m
u-subr|Rolling|Southern University freshman scholarships|Southern University|Varies|1|c:LA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.subr.edu|AT|||2026-12-29|m
u-wit|Rolling|Wentworth Institute of Technology freshman scholarships|Wentworth Institute of Technology|Varies|1|c:MA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wit.edu|AT|||2026-12-29|m
u-wne|Rolling|Western New England University freshman scholarships|Western New England University|Varies|1|c:MA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wne.edu|AT|||2026-12-29|m
u-umassd|Rolling|UMass Dartmouth freshman scholarships|UMass Dartmouth|Varies|1|c:MA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.umassd.edu|AT|||2026-12-29|m
u-merrimack|Rolling|Merrimack College freshman scholarships|Merrimack College|Varies|1|c:MA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.merrimack.edu|AT|||2026-12-29|m
u-captechu|Rolling|Capitol Technology University freshman scholarships|Capitol Technology University|Varies|1|c:MD f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.captechu.edu|AT|||2026-12-29|m
u-morgan|Rolling|Morgan State freshman scholarships|Morgan State|Varies|1|c:MD f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.morgan.edu|AT|||2026-12-29|m
u-frostburg|Rolling|Frostburg State freshman scholarships|Frostburg State|Varies|1|c:MD f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.frostburg.edu|AT|||2026-12-29|m
u-umaine|Rolling|University of Maine freshman scholarships|University of Maine|Varies|1|c:ME f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.umaine.edu|AT|||2026-12-29|m
u-usmmaine|Rolling|University of Southern Maine freshman scholarships|University of Southern Maine|Varies|1|c:ME f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.usm.maine.edu|AT|||2026-12-29|m
u-ferris|Rolling|Ferris State freshman scholarships|Ferris State|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ferris.edu|AT|||2026-12-29|m
u-ltu|Rolling|Lawrence Tech freshman scholarships|Lawrence Tech|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ltu.edu|AT|||2026-12-29|m
u-kettering|Rolling|Kettering University freshman scholarships|Kettering University|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.kettering.edu|AT|||2026-12-29|m
u-wmich|Rolling|Western Michigan University freshman scholarships|Western Michigan University|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wmich.edu|AT|||2026-12-29|m
u-oakland|Rolling|Oakland University freshman scholarships|Oakland University|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.oakland.edu|AT|||2026-12-29|m
u-svsu|Rolling|Saginaw Valley State freshman scholarships|Saginaw Valley State|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.svsu.edu|AT|||2026-12-29|m
u-lssu|Rolling|Lake Superior State freshman scholarships|Lake Superior State|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.lssu.edu|AT|||2026-12-29|m
u-emich|Rolling|Eastern Michigan freshman scholarships|Eastern Michigan|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.emich.edu|AT|||2026-12-29|m
u-umflint|Rolling|UM-Flint freshman scholarships|UM-Flint|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.umflint.edu|AT|||2026-12-29|m
u-udmercy|Rolling|Detroit Mercy freshman scholarships|Detroit Mercy|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.udmercy.edu|AT|||2026-12-29|m
u-mnsu|Rolling|Minnesota State Mankato freshman scholarships|Minnesota State Mankato|Varies|1|c:MN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.mnsu.edu|AT|||2026-12-29|m
u-stcloudstate|Rolling|St. Cloud State freshman scholarships|St. Cloud State|Varies|1|c:MN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.stcloudstate.edu|AT|||2026-12-29|m
u-dumn|Rolling|UM Duluth freshman scholarships|UM Duluth|Varies|1|c:MN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.d.umn.edu|AT|||2026-12-29|m
u-winona|Rolling|Winona State freshman scholarships|Winona State|Varies|1|c:MN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.winona.edu|AT|||2026-12-29|m
u-umkc|Rolling|UMKC freshman scholarships|UMKC|Varies|1|c:MO f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.umkc.edu|AT|||2026-12-29|m
u-slu|Rolling|Saint Louis University freshman scholarships|Saint Louis University|Varies|1|c:MO f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.slu.edu|AT|||2026-12-29|m
u-rockhurst|Rolling|Rockhurst University freshman scholarships|Rockhurst University|Varies|1|c:MO f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.rockhurst.edu|AT|||2026-12-29|m
u-missouri|Rolling|Mizzou freshman scholarships|Mizzou|Varies|1|c:MO f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.missouri.edu|AT|||2026-12-29|m
u-msstate|Rolling|Mississippi State freshman scholarships|Mississippi State|Varies|1|c:MS f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.msstate.edu|AT|||2026-12-29|m
u-usm|Rolling|Southern Miss freshman scholarships|Southern Miss|Varies|1|c:MS f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.usm.edu|AT|||2026-12-29|m
u-jsums|Rolling|Jackson State freshman scholarships|Jackson State|Varies|1|c:MS f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.jsums.edu|AT|||2026-12-29|m
u-mtech|Rolling|Montana Tech freshman scholarships|Montana Tech|Varies|1|c:MT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.mtech.edu|AT|||2026-12-29|m
u-montana|Rolling|Montana State freshman scholarships|Montana State|Varies|1|c:MT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.montana.edu|AT|||2026-12-29|m
u-ncat|Rolling|NC A&T freshman scholarships|NC A&T|Varies|1|c:NC f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ncat.edu|AT|||2026-12-29|m
u-ecu|Rolling|East Carolina University freshman scholarships|East Carolina University|Varies|1|c:NC f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ecu.edu|AT|||2026-12-29|m
u-wcu|Rolling|Western Carolina University freshman scholarships|Western Carolina University|Varies|1|c:NC f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wcu.edu|AT|||2026-12-29|m
u-charlotte|Rolling|UNC Charlotte freshman scholarships|UNC Charlotte|Varies|1|c:NC f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.charlotte.edu|AT|||2026-12-29|m
u-ndsu|Rolling|North Dakota State freshman scholarships|North Dakota State|Varies|1|c:ND f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ndsu.edu|AT|||2026-12-29|m
u-und|Rolling|University of North Dakota freshman scholarships|University of North Dakota|Varies|1|c:ND f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.und.edu|AT|||2026-12-29|m
u-unl|Rolling|University of Nebraska-Lincoln freshman scholarships|University of Nebraska-Lincoln|Varies|1|c:NE f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.unl.edu|AT|||2026-12-29|m
u-unomaha|Rolling|University of Nebraska at Omaha freshman scholarships|University of Nebraska at Omaha|Varies|1|c:NE f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.unomaha.edu|AT|||2026-12-29|m
u-snhu|Rolling|Southern New Hampshire University freshman scholarships|Southern New Hampshire University|Varies|1|c:NH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.snhu.edu|AT|||2026-12-29|m
u-rowan|Rolling|Rowan University freshman scholarships|Rowan University|Varies|1|c:NJ f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.rowan.edu|AT|||2026-12-29|m
u-fdu|Rolling|Fairleigh Dickinson University freshman scholarships|Fairleigh Dickinson University|Varies|1|c:NJ f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.fdu.edu|AT|||2026-12-29|m
u-nmt|Rolling|New Mexico Tech freshman scholarships|New Mexico Tech|Varies|1|c:NM f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.nmt.edu|AT|||2026-12-29|m
u-nmsu|Rolling|New Mexico State freshman scholarships|New Mexico State|Varies|1|c:NM f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.nmsu.edu|AT|||2026-12-29|m
u-unm|Rolling|University of New Mexico freshman scholarships|University of New Mexico|Varies|1|c:NM f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.unm.edu|AT|||2026-12-29|m
u-unlv|Rolling|UNLV freshman scholarships|UNLV|Varies|1|c:NV f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.unlv.edu|AT|||2026-12-29|m
u-unr|Rolling|University of Nevada, Reno freshman scholarships|University of Nevada, Reno|Varies|1|c:NV f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.unr.edu|AT|||2026-12-29|m
u-alfred|Rolling|Alfred University freshman scholarships|Alfred University|Varies|1|c:NY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.alfred.edu|AT|||2026-12-29|m
u-sunypoly|Rolling|SUNY Poly freshman scholarships|SUNY Poly|Varies|1|c:NY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.sunypoly.edu|AT|||2026-12-29|m
u-canton|Rolling|SUNY Canton freshman scholarships|SUNY Canton|Varies|1|c:NY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.canton.edu|AT|||2026-12-29|m
u-farmingdale|Rolling|Farmingdale State freshman scholarships|Farmingdale State|Varies|1|c:NY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.farmingdale.edu|AT|||2026-12-29|m
u-hofstra|Rolling|Hofstra University freshman scholarships|Hofstra University|Varies|1|c:NY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.hofstra.edu|AT|||2026-12-29|m
u-nyit|Rolling|New York Tech freshman scholarships|New York Tech|Varies|1|c:NY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.nyit.edu|AT|||2026-12-29|m
u-clarkson|Rolling|Clarkson University freshman scholarships|Clarkson University|Varies|1|c:NY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.clarkson.edu|AT|||2026-12-29|m
u-utoledo|Rolling|University of Toledo freshman scholarships|University of Toledo|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.utoledo.edu|AT|||2026-12-29|m
u-uakron|Rolling|University of Akron freshman scholarships|University of Akron|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uakron.edu|AT|||2026-12-29|m
u-wright|Rolling|Wright State freshman scholarships|Wright State|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wright.edu|AT|||2026-12-29|m
u-csuohio|Rolling|Cleveland State freshman scholarships|Cleveland State|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.csuohio.edu|AT|||2026-12-29|m
u-ysu|Rolling|Youngstown State freshman scholarships|Youngstown State|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ysu.edu|AT|||2026-12-29|m
u-onu|Rolling|Ohio Northern University freshman scholarships|Ohio Northern University|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.onu.edu|AT|||2026-12-29|m
u-ohio|Rolling|Ohio University freshman scholarships|Ohio University|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ohio.edu|AT|||2026-12-29|m
u-kent|Rolling|Kent State freshman scholarships|Kent State|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.kent.edu|AT|||2026-12-29|m
u-cedarville|Rolling|Cedarville University freshman scholarships|Cedarville University|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.cedarville.edu|AT|||2026-12-29|m
u-miamioh|Rolling|Miami University freshman scholarships|Miami University|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.miamioh.edu|AT|||2026-12-29|m
u-okstate|Rolling|Oklahoma State freshman scholarships|Oklahoma State|Varies|1|c:OK f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.okstate.edu|AT|||2026-12-29|m
u-uco|Rolling|University of Central Oklahoma freshman scholarships|University of Central Oklahoma|Varies|1|c:OK f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uco.edu|AT|||2026-12-29|m
u-oru|Rolling|Oral Roberts University freshman scholarships|Oral Roberts University|Varies|1|c:OK f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.oru.edu|AT|||2026-12-29|m
u-oc|Rolling|Oklahoma Christian University freshman scholarships|Oklahoma Christian University|Varies|1|c:OK f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.oc.edu|AT|||2026-12-29|m
u-oit|Rolling|Oregon Tech freshman scholarships|Oregon Tech|Varies|1|c:OR f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.oit.edu|AT|||2026-12-29|m
u-pdx|Rolling|Portland State freshman scholarships|Portland State|Varies|1|c:OR f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.pdx.edu|AT|||2026-12-29|m
u-georgefox|Rolling|George Fox University freshman scholarships|George Fox University|Varies|1|c:OR f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.georgefox.edu|AT|||2026-12-29|m
u-ycp|Rolling|York College of Pennsylvania freshman scholarships|York College of Pennsylvania|Varies|1|c:PA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ycp.edu|AT|||2026-12-29|m
u-gannon|Rolling|Gannon University freshman scholarships|Gannon University|Varies|1|c:PA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.gannon.edu|AT|||2026-12-29|m
u-widener|Rolling|Widener University freshman scholarships|Widener University|Varies|1|c:PA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.widener.edu|AT|||2026-12-29|m
u-rmu|Rolling|Robert Morris University freshman scholarships|Robert Morris University|Varies|1|c:PA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.rmu.edu|AT|||2026-12-29|m
u-wilkes|Rolling|Wilkes University freshman scholarships|Wilkes University|Varies|1|c:PA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wilkes.edu|AT|||2026-12-29|m
u-messiah|Rolling|Messiah University freshman scholarships|Messiah University|Varies|1|c:PA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.messiah.edu|AT|||2026-12-29|m
u-rwu|Rolling|Roger Williams University freshman scholarships|Roger Williams University|Varies|1|c:RI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.rwu.edu|AT|||2026-12-29|m
u-citadel|Rolling|The Citadel freshman scholarships|The Citadel|Varies|1|c:SC f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.citadel.edu|AT|||2026-12-29|m
u-sdsmt|Rolling|South Dakota Mines freshman scholarships|South Dakota Mines|Varies|1|c:SD f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.sdsmt.edu|AT|||2026-12-29|m
u-sdstate|Rolling|South Dakota State freshman scholarships|South Dakota State|Varies|1|c:SD f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.sdstate.edu|AT|||2026-12-29|m
u-tntech|Rolling|Tennessee Tech freshman scholarships|Tennessee Tech|Varies|1|c:TN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.tntech.edu|AT|||2026-12-29|m
u-utm|Rolling|UT Martin freshman scholarships|UT Martin|Varies|1|c:TN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.utm.edu|AT|||2026-12-29|m
u-utc|Rolling|UT Chattanooga freshman scholarships|UT Chattanooga|Varies|1|c:TN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.utc.edu|AT|||2026-12-29|m
u-mtsu|Rolling|Middle Tennessee State freshman scholarships|Middle Tennessee State|Varies|1|c:TN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.mtsu.edu|AT|||2026-12-29|m
u-memphis|Rolling|University of Memphis freshman scholarships|University of Memphis|Varies|1|c:TN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.memphis.edu|AT|||2026-12-29|m
u-lipscomb|Rolling|Lipscomb University freshman scholarships|Lipscomb University|Varies|1|c:TN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.lipscomb.edu|AT|||2026-12-29|m
u-cbu|Rolling|Christian Brothers University freshman scholarships|Christian Brothers University|Varies|1|c:TN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.cbu.edu|AT|||2026-12-29|m
u-tnstate|Rolling|Tennessee State freshman scholarships|Tennessee State|Varies|1|c:TN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.tnstate.edu|AT|||2026-12-29|m
u-lamar|Rolling|Lamar University freshman scholarships|Lamar University|Varies|1|c:TX f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.lamar.edu|AT|||2026-12-29|m
u-tarleton|Rolling|Tarleton State freshman scholarships|Tarleton State|Varies|1|c:TX f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.tarleton.edu|AT|||2026-12-29|m
u-wtamu|Rolling|West Texas A&M freshman scholarships|West Texas A&M|Varies|1|c:TX f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wtamu.edu|AT|||2026-12-29|m
u-pvamu|Rolling|Prairie View A&M freshman scholarships|Prairie View A&M|Varies|1|c:TX f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.pvamu.edu|AT|||2026-12-29|m
u-letu|Rolling|LeTourneau University freshman scholarships|LeTourneau University|Varies|1|c:TX f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.letu.edu|AT|||2026-12-29|m
u-uttyler|Rolling|UT Tyler freshman scholarships|UT Tyler|Varies|1|c:TX f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uttyler.edu|AT|||2026-12-29|m
u-weber|Rolling|Weber State freshman scholarships|Weber State|Varies|1|c:UT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.weber.edu|AT|||2026-12-29|m
u-utahtech|Rolling|Utah Tech freshman scholarships|Utah Tech|Varies|1|c:UT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.utahtech.edu|AT|||2026-12-29|m
u-suu|Rolling|Southern Utah University freshman scholarships|Southern Utah University|Varies|1|c:UT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.suu.edu|AT|||2026-12-29|m
u-odu|Rolling|Old Dominion University freshman scholarships|Old Dominion University|Varies|1|c:VA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.odu.edu|AT|||2026-12-29|m
u-vcu|Rolling|VCU freshman scholarships|VCU|Varies|1|c:VA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.vcu.edu|AT|||2026-12-29|m
u-liberty|Rolling|Liberty University freshman scholarships|Liberty University|Varies|1|c:VA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.liberty.edu|AT|||2026-12-29|m
u-nsu|Rolling|Norfolk State freshman scholarships|Norfolk State|Varies|1|c:VA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.nsu.edu|AT|||2026-12-29|m
u-norwich|Rolling|Norwich University freshman scholarships|Norwich University|Varies|1|c:VT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.norwich.edu|AT|||2026-12-29|m
u-ewu|Rolling|Eastern Washington University freshman scholarships|Eastern Washington University|Varies|1|c:WA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ewu.edu|AT|||2026-12-29|m
u-uwstout|Rolling|UW-Stout freshman scholarships|UW-Stout|Varies|1|c:WI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uwstout.edu|AT|||2026-12-29|m
u-uwplatt|Rolling|UW-Platteville freshman scholarships|UW-Platteville|Varies|1|c:WI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uwplatt.edu|AT|||2026-12-29|m
u-msoe|Rolling|Milwaukee School of Engineering freshman scholarships|Milwaukee School of Engineering|Varies|1|c:WI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.msoe.edu|AT|||2026-12-29|m
u-uwm|Rolling|UW-Milwaukee freshman scholarships|UW-Milwaukee|Varies|1|c:WI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uwm.edu|AT|||2026-12-29|m
u-marshall|Rolling|Marshall University freshman scholarships|Marshall University|Varies|1|c:WV f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.marshall.edu|AT|||2026-12-29|m
u-wvutech|Rolling|WVU Tech freshman scholarships|WVU Tech|Varies|1|c:WV f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wvutech.edu|AT|||2026-12-29|m
u-fairmontstate|Rolling|Fairmont State freshman scholarships|Fairmont State|Varies|1|c:WV f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.fairmontstate.edu|AT|||2026-12-29|m
u-wvu|Rolling|West Virginia University freshman scholarships|West Virginia University|Varies|1|c:WV f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wvu.edu|AT|||2026-12-29|m
u-uwyo|Rolling|University of Wyoming freshman scholarships|University of Wyoming|Varies|1|c:WY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uwyo.edu|AT|||2026-12-29|m
u-lindenwood|Rolling|Lindenwood University freshman scholarships|Lindenwood University|Varies|1|c:MO f:cs/cyber/game/math/bio/other/env|https://www.lindenwood.edu|AT|||2026-12-29|m
u-maryville|Rolling|Maryville University freshman scholarships|Maryville University|Varies|1|c:MO f:cs/cyber/game/math/bio/other/env|https://www.maryville.edu|AT|||2026-12-29|m
u-webster|Rolling|Webster University freshman scholarships|Webster University|Varies|1|c:MO f:cs/cyber/game/math/bio/other/env|https://www.webster.edu|AT|||2026-12-29|m
u-ccis|Rolling|Columbia College freshman scholarships|Columbia College|Varies|1|c:MO f:cs/cyber/game/math/bio/other/env|https://www.ccis.edu|AT|||2026-12-29|m
u-lincolnu|Rolling|Lincoln University of Missouri freshman scholarships|Lincoln University of Missouri|Varies|1|c:MO f:cs/cyber/game/math/bio/other/env|https://www.lincolnu.edu|AT|||2026-12-29|m
u-mckendree|Rolling|McKendree University freshman scholarships|McKendree University|Varies|1|c:IL f:cs/cyber/game/math/bio/other/env|https://www.mckendree.edu|AT|||2026-12-29|m
u-lewisu|Rolling|Lewis University freshman scholarships|Lewis University|Varies|1|c:IL f:cs/cyber/game/math/bio/other/env|https://www.lewisu.edu|AT|||2026-12-29|m
u-eiu|Rolling|Eastern Illinois University freshman scholarships|Eastern Illinois University|Varies|1|c:IL f:cs/cyber/game/math/bio/other/env|https://www.eiu.edu|AT|||2026-12-29|m
u-fhsu|Rolling|Fort Hays State freshman scholarships|Fort Hays State|Varies|1|c:KS f:cs/cyber/game/math/bio/other/env|https://www.fhsu.edu|AT|||2026-12-29|m
u-emporia|Rolling|Emporia State freshman scholarships|Emporia State|Varies|1|c:KS f:cs/cyber/game/math/bio/other/env|https://www.emporia.edu|AT|||2026-12-29|m
u-uca|Rolling|University of Central Arkansas freshman scholarships|University of Central Arkansas|Varies|1|c:AR f:cs/cyber/game/math/bio/other/env|https://www.uca.edu|AT|||2026-12-29|m
u-dsu|Rolling|Dakota State freshman scholarships|Dakota State|Varies|1|c:SD f:cs/cyber/game/math/bio/other/env|https://www.dsu.edu|AT|||2026-12-29|m
u-nku|Rolling|Northern Kentucky University freshman scholarships|Northern Kentucky University|Varies|1|c:KY f:cs/cyber/game/math/bio/other/env|https://www.nku.edu|AT|||2026-12-29|m
u-eku|Rolling|Eastern Kentucky University freshman scholarships|Eastern Kentucky University|Varies|1|c:KY f:cs/cyber/game/math/bio/other/env|https://www.eku.edu|AT|||2026-12-29|m
u-uni|Rolling|University of Northern Iowa freshman scholarships|University of Northern Iowa|Varies|1|c:IA f:cs/cyber/game/math/bio/other/env|https://www.uni.edu|AT|||2026-12-29|m
u-unk|Rolling|University of Nebraska at Kearney freshman scholarships|University of Nebraska at Kearney|Varies|1|c:NE f:cs/cyber/game/math/bio/other/env|https://www.unk.edu|AT|||2026-12-29|m
u-wsc|Rolling|Wayne State College freshman scholarships|Wayne State College|Varies|1|c:NE f:cs/cyber/game/math/bio/other/env|https://www.wsc.edu|AT|||2026-12-29|m
u-statetechmo|Rolling|State Technical College of Missouri freshman scholarships|State Technical College of Missouri|Varies|1|c:MO f:trades/mfg/elec/mech/civil/cs/cyber/aero|https://www.statetechmo.edu|AT|||2026-12-29|m
u-osuit|Rolling|OSU Institute of Technology freshman scholarships|OSU Institute of Technology|Varies|1|c:OK f:trades/mfg/elec/mech/civil/cs/cyber/aero|https://www.osuit.edu|AT|||2026-12-29|m
u-pct|Rolling|Pennsylvania College of Technology freshman scholarships|Pennsylvania College of Technology|Varies|1|c:PA f:trades/mfg/elec/mech/civil/cs/cyber/aero|https://www.pct.edu|AT|||2026-12-29|m
u-neit|Rolling|New England Institute of Technology freshman scholarships|New England Institute of Technology|Varies|1|c:RI f:trades/mfg/elec/mech/civil/cs/cyber/aero|https://www.neit.edu|AT|||2026-12-29|m
u-dunwoody|Rolling|Dunwoody College of Technology freshman scholarships|Dunwoody College of Technology|Varies|1|c:MN f:trades/mfg/elec/mech/civil/cs/cyber/aero|https://www.dunwoody.edu|AT|||2026-12-29|m
u-vinu|Rolling|Vincennes University freshman scholarships|Vincennes University|Varies|1|c:IN f:trades/mfg/elec/mech/civil/cs/cyber/aero|https://www.vinu.edu|AT|||2026-12-29|m
u-alfredstate|Rolling|Alfred State freshman scholarships|Alfred State|Varies|1|c:NY f:trades/mfg/elec/mech/civil/cs/cyber/aero|https://www.alfredstate.edu|AT|||2026-12-29|m
aesengr|2027-10-08!|AES Engineering Scholarship|AES Engineering|$500|2||https://aesengineers.com/scholarships.php|E|Any major. Essay of 500 to 1,000 words that you email in. They don't take AI-written essays.||2026-12-30|m
crsroof|2027-05-01!|CRS Roofing and Construction Scholarship|CRS Roofing and Construction|$1,000|2|g2.5|https://crsroofer.com/scholarship|AE|Any major, any state. Essay of 400 to 600 words.||2026-12-30|1
wardlaw|2027-02-27!|Legal Advocacy Scholarship|Ward and Ward Personal Injury Lawyers|$1,000|2|g2.0|https://wardlawfirm.com|ATEW|Any major. Email the form, resume, transcript and an essay of up to 1,000 words. Seniors need to be accepted to a college.||2026-12-30|1
kaltman|2027-07-01!|K Altman Law Scholarship|K Altman Law|$1,000|2|g2.0|https://www.kaltmanlaw.com/scholarship-fall-2027|TE|Essay of up to 1,000 words, emailed in. Seniors need to be accepted to a program.||2026-12-30|1
project21|2027-02-01!|Project 21 Scholarship Contest|Missouri Gaming Association|$1,500 to $2,500|2|s:MO|https://missouricasinos.org|J|Article, poster or video on underage gambling. It has to be displayed at your school for a full week between Nov 1 and Jan 15, so talk to your school right away.||2026-12-30|4
stoneinj|2027-05-01!|Beyond the Helmet Scholarship|Jason Stone Injury Lawyers|$2,500|2||https://www.stoneinjurylawyers.com/scholarship/|AE|500 to 750 words on preventing head injuries. No AI.||2026-12-30|2
wellscall|2027-07-14!|Safer Roadways Scholarship|Wells Call Injury Lawyers|$1,500|2||https://www.wellscall.com/scholarship-contest/|AE|500 to 1,000 words on road safety.||2026-12-30|
siniard|2027-08-31!|Gravitate Scholarship|Siniard Law|$2,500|2||https://siniardlaw.com/2027-gravitate-scholarship/|AE|||2026-12-30|
soloff|2027-06-30!|Forward-Thinking Future Scholarship|Soloff and Zervanos|$1,000|2||https://soloffandzervanos.com/2027-forward-thinking-future-scholarship/|AE|||2026-12-30|1
maschka|2027-04-30!|Safety Advocate Scholarship|Maschka, Riedy, Ries and Frentz|$1,000|2||https://mrr-law.com/2027-safety-advocate-scholarship/|AE|||2026-12-30|1
clarkhow|2027-02-28!|Headlights for Hope Scholarship|Clark and Howell|$1,000|2|g3.0|https://www.clarkandhowell.com/scholarship/|AE|750 to 1,000 words on motorcycle safety. Open to all states.||2026-12-30|1
kdlaw|2027-03-31!|Defining Moments Scholarship|KD Trial Lawyers|$1,000|2||https://kdtriallawyers.com/2027-defining-moments-scholarship/|AE|||2026-12-30|1
walterclark|2027-01-31!|American Public Service Scholarship|Walter Clark Legal Group|Amount on their site|2||https://walterclark.com/2027-american-public-service-scholarship/|AE|Essay about public service.||2026-12-30|
valiente|2027-03-31!|Distracted Driving Awareness Scholarship|Valiente Mott Injury Attorneys|$1,000|2|g3.0|https://valientemott.com/2027-distracted-driving-awareness-scholarship/|AEV|Pick one: a 750 to 1,000 word essay or a 3 to 5 minute video.||2026-12-30|1
sasser|2027-05-01!|Standing Together Scholarship|Sasser Law Office|$1,000|2|g3.0|https://sasserlawoffice.com/the-2027-standing-together-scholarship/|AEW|||2026-12-30|1
blass|2027-05-01!|Criminal Justice Scholarship|Blass Law|$1,000|2||https://www.blasslaw.com/scholarship/|AE|Essay on a criminal justice reform problem. No GPA minimum. Seniors need a college acceptance letter.||2026-12-30|1
hillfam|2027-05-03!|Open Courts Scholarship|Hill Family Law|$1,000|2|g3.0|https://www.hillfamilylaw.com/scholarship|AT|You need to be at least 17 by the deadline.||2026-12-30|2
sherman|2027-04-30!|Juvenile Justice Scholarship|Law Offices of Mark Sherman|$1,000|2|g3.0|https://markshermanlaw.com/2027-juvenile-justice-scholarship/|AE|500 to 750 words on a youth rehab program.||2026-12-30|1
dlbfirst|2027-04-30!|First-Generation Education Scholarship|Law Office of Dwayne L. Brown|$1,000|2|g3.0 firstgen|https://dlblawfirm.com/2027-first-generation-education-scholarship/|AE|750 to 1,000 words on being first-gen.||2026-12-30|1
lemonlaw|2027-05-31!|America's Lemon Lawyer Scholarship|America's Lemon Lawyer|$1,000|2|g3.0|https://americaslemonlawyer.com/scholarship/|AE|500 to 1,000 words on consumer protection. Written for college students, so make sure they'll take you as an admitted senior.||2026-12-30|1
greenstr|2027-08-15!|Civil Justice Scholar Award|Greenberg Streich|Amount on their site|2|g3.0|https://gsinjuryfirm.com/greenberg-streich-pllc-civil-justice-scholar-award/|AE|About 1,000 words.||2026-12-30|
ghanouni|2027-02-26!|Achieving My Potential Scholarship|Ghanouni Teen and Young Adult Defense Firm|$1,000|2|g2.0|https://www.pglawoffice.com/scholarship/|AEP|750 to 1,000 words. You need proof you're accepted to a college or trade school.|Do you have personal experience with the juvenile or criminal justice system?|2026-12-30|1
flemingdr|2027-05-31!|Driver Safety Scholarship|Fleming Law|$1,000|2||https://flemingattorneys.com/2027-driver-safety-scholarship/|AE|Pitch a realistic idea for safer driving. Texas students get preference.||2026-12-30|1
hullzim|2027-03-31!|Outdoor Recreation Responsibility Scholarship|Hull and Zimmerman|$1,000|2|g3.0|https://www.hullandzimmerman.com/2027-outdoor-recreation-responsibility-scholarship/|AE|Colorado students get preference.||2026-12-30|1
wittmeyer|2027-05-31!|Community Service Scholarship|Law Offices of R.F. Wittmeyer|Amount on their site|2||https://injurylawattys.com/2027-r-f-wittmeyer-community-service-scholarship/|AE|750 to 1,000 words on community service. Check the GPA rule.||2026-12-30|
tomeny|2027-05-31!|Resilience and Rebuilding Scholarship|Tomeny Best Injury Lawyers|$1,000|2|g3.0|https://tomenybest.com/the-2027-resilience-and-rebuilding-scholarship/|AEW|750 to 1,000 words about getting through something hard. They check for AI, and students in their home state get preference.||2026-12-30|1
knightlaw|2027-02-26!|Personal Injury Law and Vulnerable Populations Scholarship|Knight Law Firm|$1,000|2||https://www.knightlawfirm.net/scholarship/|AE|At least 750 words. You need to be accepted to a college already.||2026-12-30|1
whoinsp|2027-08-31|Who Inspires You Scholarship|Schechter, Shaffer and Harris|$1,000|2|g3.0|https://www.awardscholar.com/scholarship/who-inspires-you-scholarship|AE|This link is a listing site, so apply through the law firm's own page.||2026-12-30|1
fierf|2027-04-14!|Al Underys Forging Scholarship|Forging Foundation (FIERF)|$2,500|2|f:mech/mfg/chem|https://www.fierf.org/scholarships|AT|For engineering students interested in forging and metals.||2026-12-30|
nawicfs|2027-03-12!|Founders' Construction Trades Scholarship|NAWIC Founders' Scholarship Foundation|$2,000 and up|2|f:trades/civil|https://nfsf.nawic.org/|AT|High school seniors can apply on the construction trades track.||2026-12-30|m
agcwork|03|AGC Construction Workforce Scholarship|AGC Education and Research Foundation|$1,000 a year|2|f:trades/civil|https://www.agc.org|AT|Expected to open Mar 1, 2027. For construction trade programs, not 4-year degrees.||2026-12-30|m
gooding|Check site|John S. Gooding CTE Scholarship|Roofing Alliance|Up to $3,000|2|f:trades/civil|https://www.roofingalliance.net/education-research/scholarship/|AT|For career and technical programs. Last cycle closed Jan 30, so check now.||2026-12-30|m
clubfuture|2027-02-16|Resilient Student Scholarship|AIAA and Club for the Future|$10,000|2|need f:aero/mech/elec/cs/cyber/mfg/civil/chem/energy/env/math/bio|https://aiaa.org/get-involved/k-12-students/scholarships/club-for-the-future-scholarship/|AEF|For seniors going into STEM who have dealt with financial need or other hard stuff. Club for the Future is Blue Origin's foundation.||2026-12-30|1
chooseaero|2027-01-31!|Choose Aerospace Scholarship|Choose Aerospace|$5,000|2|f:aero/trades|https://www.chooseaerospace.org/scholarship.html|AE|For aviation maintenance and aviation tech programs. Last cycle paid 20 students out of 586.||2026-12-30|m
eightb|2027-03-03!|World of 8 Billion Video Contest|Population Connection|Up to $1,200|2||https://www.worldof8billion.org/video-contest/rules-and-guidelines/|V|Free. Make a short video on a world issue. Grades 6 to 12.||2026-12-30|m
cacaessay|2027-02-27!|CACA National Essay Contest|Chinese American Citizens Alliance|Up to $1,500|2||https://www.cacanational.org/programs/education/essay-contest|E|Free. Grades 9 to 12. The date is when registration closes.||2026-12-30|m
narrativehs|2027-01-29!|Narrative High School Writing Contest|Narrative Magazine|Amount on their site|2||https://www.narrativemagazine.com/narrative-for-schools/twelfth-annual-high-school-contest|J|Poetry this year, 10 to 50 lines. Opens Jan 6 and stops at 1,000 entries, so go early. Free.||2026-12-30|m
technov|2027-05-05!|Technovation Girls Challenge|Technovation|Varies|3|woman|https://technovationchallenge.org/competition/|J|Build an app with a team. Sign up by Mar 11.||2026-12-30|m
sitcai|2027-01-18!|Stossel AI Challenge|Stossel in the Classroom|Amount on their site|2||https://stosselintheclassroom.org/ai-challenge/|E|Grades 8 to 12, and at least 13.||2026-12-30|m
wethefuture|2027-05-31!|We The Future Contest|Sallie|$5,000|2||https://www.sallie.com/scholarships/scholly/we-the-future-contest|E|About the US Constitution. Listed as US citizens only.||2026-12-30|
citizenssw|2027-03-31!|Citizens Scholarship Sweepstakes|Citizens Bank|$2,500 to $15,000|1||https://www.citizensbank.com/student-loans/scholarship.aspx|A|Drawing. They also sell student loans, so ignore the loan offers.|Are you 18 or older?|2026-12-30|m
drtech|2027-01-30!|Technology Addiction Awareness Scholarship|Digital Responsibility|$1,000|1||https://www.digitalresponsibility.org/scholarships|AE|Very short statement about too much screen time.||2026-12-30|1
drewaste|2027-04-30!|E-waste Scholarship|Digital Responsibility|$1,000|1||https://www.digitalresponsibility.org/scholarships|AE|Very short statement about electronic waste.||2026-12-30|1
drprivacy|2027-06-30!|Digital Privacy Scholarship|Digital Responsibility|$1,000|1||https://www.digitalresponsibility.org/scholarships|AE|Very short statement about privacy online.||2026-12-30|1
drtext|2027-09-30!|Don't Text and Drive Scholarship|Digital Responsibility|$1,000|1||https://www.digitalresponsibility.org/scholarships|AE|Very short statement about texting and driving.||2026-12-30|1
gpmade|2027-01-15!|GP M.A.D.E. Foundation Scholarship|Gary Pinkel's GP M.A.D.E. Foundation|Up to $8,000 over four years|2|need s:MO c:MO|https://www.gpmade.org/outreach/scholarship/|AEF|You need to be under 20 and going to college or trade school in Missouri.||2026-12-30|m
momasonic|2027-02-15!|Masonic Merit Community College and Trade School Scholarship|Masonic Scholarship Fund of Missouri|$1,000 a year|2|g2.8 cc s:MO|https://momasonscholarships.org/community-college-trade-school/|AT|Renewable. For two-year colleges and trade programs. The 2.8 GPA comes from an older application, so check it.||2026-12-30|m
framefut|2027-04-15!|Frame My Future Scholarship Contest|Church Hill Classics|$1,000 to $5,000|2||https://www.diplomaframe.com/contests/scholarship|J|Enter anything you made: art, photo, essay or a 30-second video. No AI text. You need to be going full-time.||2026-12-30|4
bigsun|2027-06-19!|Big Sun Athletics Scholarship|Big Sun Athletics|$500|2||https://bigsunathletics.com/|E|500 to 1,000 words. Any sport counts.|Do you play a sport?|2026-12-30|1
farmranch|2027-05-01!|Farm and Ranch Depot Scholarship|Farm and Ranch Depot|$1,000|2||https://farmandranchdepot.com/scholarship-application|A|Your counselor has to sign off.|Are you planning to major in agriculture, equine or livestock studies?|2026-12-30|1
washcross|2027-01-15!|Washington Crossing Foundation Scholarship|Washington Crossing Foundation|$1,000 to $10,000|3||https://www.gwcf.org/scholarship|ATER|Has to be postmarked by Jan 15.|Are you planning a career in government service?|2026-12-30|m
ikefdn|2027-05-01!|Ike Foundation College Scholarship|The Ike Foundation|Amount on their site|2|g3.2|https://theikefoundation.org/forms-and-applications/scholarship-application/|ATE|Their pages disagree on whether the GPA minimum is 3.0 or 3.2.|Are you into fishing?|2026-12-30|m
kllmem|2027-01-10!|KLL Scholarship|KLL Scholarship Fund|$2,500, renewable|2|lostparent s:KS,MO|https://www.kllscholarshipfund.org/scholarship|AE|You need a 3.0 in college to renew it.|Did you lose a parent to cancer?|2026-12-30|m
studentcam|2027-01-20!|StudentCam Documentary Contest|C-SPAN|$250 to $5,000|3||https://www.studentcam.org/|V|Short documentary, alone or in a team of up to 3. 150 videos win money.||2026-12-30|150
rocketry|Check site|American Rocketry Challenge|Aerospace Industries Association|Share of $100,000|3||https://rocketcontest.org/|JN|Team contest, grades 6 to 12. Finals are May 15, 2027. Teams usually pay to register, so ask your school to cover it.||2026-12-30|m
npcafdn|Check site|Precast Concrete Scholarship|NPCA Foundation|$3,500 and up|2|f:civil/trades/mfg|https://precast.org/foundation/students-programs/scholarships/|AT|For construction and concrete fields. Seniors can apply, and it grows if you intern with a member company.||2026-12-30|m
shawncarter|04|Shawn Carter Scholarship|Shawn Carter Foundation|Amount on their site|2|g2.0|https://shawncartersf.com/scholarship/|ATE|Jay-Z's foundation. You need to be 25 or younger. Past deadline was Apr 30.||2026-12-30|m
odenza|05|Odenza Vacations College Scholarship|Odenza Marketing Group|$500|2|g2.5|https://odenzavacationsscholarships.com/|AE|Last cycle closed May 1. Check the amount.||2026-12-30|1
chiumovie|05|Review It Scholarship|Dr. Chiu|$1,000|2|g2.5|https://chiureviewsscholarship.com/|E|Write a movie review under 1,000 words. Last cycle closed May 15.||2026-12-30|1
prhwrite|2027-01-15!|Penguin Random House Creative Writing Awards|Penguin Random House|Amount on their site|2||https://scholarshipamerica.org/scholarship/penguinrandomhouse/|AJ|Send a creative writing piece. Closes at 3pm Central or after 1,000 applications.|Do you go to a public high school?|2026-12-30|m
armywomen|2027-01-21!|Army Women's Foundation Legacy Scholarship|Army Women's Foundation|Varies|2||https://www.awfdn.org/scholarships/general-information/|ATERP|Has a STEM grant too.|Did your mom, grandma or another direct woman ancestor serve in the Army, Reserve or Army National Guard?|2026-12-30|m
edisonpitch|2027-01-20!|Thomas Edison Pitch Contest|Edison Innovation Foundation|Prizes not final yet|2||https://www.thomasedisonpitch.org/|VN|60-second invention video. Register by Jan 13, though one page says Jan 7. You need an adult mentor.||2026-12-30|m
stemfest|2027-04-11!|National STEM Festival Challenge|EXPLR|Prizes on their site|2||https://www.nationalstemfestival.com/rules-guidelines-us|JV|Free solo project contest. Opens Jan 11. Check whether this year has cash or just a trip and recognition.||2026-12-30|m
hoshiz|2027-06-30|Supporting STEM Scholarship|Hoshizaki America|Up to $1,000|2|g3.0 fouryear f:cs/cyber/mech/elec/mfg/civil/aero/chem/energy/env/math/bio|https://www.collegexpress.com/scholarships/supporting-stem-scholarship/5003284/|ATE|Five short essays. US citizens. This link is a listing, and the application is on Hoshizaki's own site.||2026-12-30|1
metrohm|2027-04-01!|Metrohm USA STEM Scholarship|Metrohm USA|$2,500|2|g3.2 s:FL,TX f:cs/cyber/mech/elec/mfg/civil/aero/chem/energy/env/math/bio|https://web.metrohmusa.com/stem-scholarship|ATEP|Only certain counties near Tampa and Houston. Takes 75 hours of volunteering.||2026-12-30|2
kading|2027-03-31!|Rick Kading Trade Foundation Scholarship|Rick Kading Trade Foundation|$1,000|1|f:trades|https://rickkadingfoundation.org/scholarship/|AR|You need to be accepted into an accredited trade program. Email the form and one rec letter.||2026-12-30|
dcumem|2027-01-31!|First Tech (DCU) Scholarship Program|DCU, now part of First Tech|$10,000|2|f:cs/cyber/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/trades|https://www.dcu.org/community/dcu-for-kids-updates.html|AEM|Members only, for STEM degrees and trades.|Are you a member of DCU or First Tech credit union?|2026-12-30|15
dfacares|2027-01-25!|DFA Cares Student Scholarship|Dairy Farmers of America|Varies|2||https://careers.dfamilk.com/students/|ATE|Gave $90,000 to 70 students in 2026.|Are you planning a career in dairy?|2026-12-30|m
picard|2027-01-22!|Truman D. Picard Scholarship|Intertribal Timber Council|$2,000 to $4,000|2|native f:env/other|https://www.itcnet.org/about_us/scholarships.html|ATERP|For natural resource majors. Getting it in by Jan 8 earns an extra point.||2026-12-30|m
ellisfdn|2027-02-15|Ellis Foundation Scholarships|The Ellis Foundation|Varies|2||https://www.theellisfoundation.org/scholarships/|ATEF|Several programs, and many are for certain areas or colleges. Check which ones take you.||2026-12-30|m
sigepmst|2027-12-17|Balanced Man Scholarship at Missouri S&T|SigEp Missouri Gamma|$10,000 total|2|c:MO|https://sigepscholarships.com/|A|You don't have to join the fraternity.|Are you a man planning to go to Missouri S&T?|2026-12-30|m
bjtrades|2027-01-30!|Black and Jones Scholarship|Black and Jones|$2,500|2|s:IL f:trades|https://bold.org/scholarships/black-and-jones-scholarship/|AE|Trade school students from northwestern or north-central Illinois.||2026-12-30|1
bachus7|2027-07-01|Bachus and Schanker 7th Amendment Scholarship|Bachus and Schanker|$4,000|2|s:CO fouryear|https://www.coloradolaw.net/scholarship/|AE|At least 800 words. Opens Jan 1.||2026-12-30|1
ponce|2027-02-28!|Perspectives Scholarship|Ponce Law|$1,000|2|g3.0 s:TN|https://www.poncelaw.com/2027-perspectives-scholarship/|AE|500 to 750 words on a belief you changed your mind about.||2026-12-30|1
learner500|2027-05-31|Learner Scholarship for High School Seniors|Learner|$500|2||https://www.learner.com|AE|For any senior headed to college.||2026-12-30|
s360path|2027-08-31|Follow Your Own Path Essay Scholarship|Scholarships360|$1,000|2||https://scholarships360.org/scholarships/exclusive-scholarships/|AE|||2026-12-30|1
s360here|2027-06-30|College Here I Come Essay Scholarship|Scholarships360|$1,000|2||https://scholarships360.org/scholarships/exclusive-scholarships/|AE|High school seniors only.||2026-12-30|1
unigoshout|2027-09-30|Shout It Out Scholarship|Unigo|$1,500|1||https://unigo.com/scholarships/our-scholarships/shout-it-out-scholarship|AE|250 words or less.||2026-12-30|1
toocool|2027-03-31|Too Cool to Pay for School Scholarship|Access Scholarships|$1,000|1||https://accessscholarships.com|A|Drawing, four times a year.||2026-12-30|1
geyen|2027-02-15|Maurice Geyen STEM Scholarship|Bold.org donor|$1,000|2|f:cs/cyber/mech/elec/mfg/civil/aero/chem/energy/env/math/bio|https://bold.org/scholarships/maurice-geyen-stem-scholarship/|AE|400 to 600 word essay.||2026-12-30|
dreambig|2027-04-30|Dream BIG, Rise HIGHER Scholarship|Bold.org donor|$1,000|2|g2.5|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.||2026-12-30|
northstar|2027-06-30|North Star Dreamers Memorial Scholarship|Bold.org donor|$2,500|2||https://bold.org/scholarships/north-star-dreamers-memorial-scholarship/|AE|For juniors and seniors into science, business or inventing.||2026-12-30|
koehler|2027-03-14|Koehler Family Trades and Engineering Scholarship|Bold.org donor|$500 to $1,000|2|f:trades/mech/elec/civil/aero/mfg/chem/energy|https://bold.org/scholarships/koehler-family-trades-and-engineering-scholarship/|AE|Bold's pages disagree on the amount.||2026-12-30|1
uniball|2027-03-12!|Uniball Skilled Trades Scholarship|Uniball|$500|2|f:trades|https://bold.org/scholarships/uniballs-skilled-trades-scholarship/|AE|Essay about a time you got through something hard.||2026-12-30|1
heysunday|2027-03-21|HeySunday Green Minds Scholarship|HeySunday|$2,500|2|f:env/energy|https://bold.org/scholarships/heysunday-green-minds-scholarship/|AE|||2026-12-30|
mattminor|2027-02-28!|Matthew E. Minor Memorial Scholarship|Bold.org donor|$7,000|2|g3.0|https://bold.org/scholarships/matthew-e-minor-memorial-scholarship/|AE|High school seniors only, any state. A past winner was from Missouri.||2026-12-30|1
kaliadavis|2027-04-30|Kalia D. Davis Memorial Scholarship|Bold.org donor|$1,000|2|g3.0|https://bold.org/scholarships/kalia-d-davis-memorial-scholarship/|AE||Do you play a sport or volunteer?|2026-12-30|2
geremia|2027-04-12|John Geremia Memorial Industrial Trades Scholarship|Bold.org donor|$5,000|2|f:trades/mfg|https://bold.org/scholarships/john-geremia-memorial-industrial-trades-scholarship/|AE|High school seniors going into skilled industrial trades.||2026-12-30|
lynnweld|2027-03-15|Next Generation in Welding Scholarship|Lynn Welding|$1,000 to $4,000|2|f:trades|https://bold.org/scholarships/|AE|Welding only. Bold's pages disagree on the amount and date. Look it up by name on Bold.org.|Are you going into welding?|2026-12-30|
weldsoul|2027-04-08!|Weld Our Soul Scholarship|Bold.org donor|$1,350|2|f:trades|https://bold.org/scholarships/weld-our-soul-scholarship/|AE|Welding only.|Are you going into welding?|2026-12-30|1
timwill|2027-04-21|Tim Williams Automotive Student Scholarship|Bold.org donor|$1,000|2|f:trades|https://bold.org/scholarships/|AE|Bold's pages show Apr 21 and Apr 24. Look it up by name on Bold.org.|Are you going into auto repair?|2026-12-30|
scottross|2027-04-27|Scott A. Ross Memorial Automotive Scholarship|Bold.org donor|$1,000|2|f:trades|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.|Are you going into auto repair?|2026-12-30|
bozarth|2027-05-01|Marvin Bozarth Memorial Scholarship|Bold.org donor|$1,000|2|f:trades/mech|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.|Are you going into the car or transportation industry?|2026-12-30|
offroadx|2027-02-13|OffroadXperts Mechanics Scholarship|OffroadXperts.com|$500|2|f:trades/mech|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.|Are you going into mechanic work?|2026-12-30|
margeson|2027-05-05|Neil Margeson Sound Scholarship|Bold.org donor|$4,000 total|2||https://bold.org/scholarships/neil-margeson-sound-scholarship/|AE||Are you going into sound engineering or music?|2026-12-30|2
lindblad|2027-04-14|Nick Lindblad Memorial Scholarship|Bold.org donor|$4,110|2||https://bold.org/scholarships/|AE|High school seniors only. Look it up by name on Bold.org.|Are you really into music?|2026-12-30|
ethelhayes|2027-06-14|Ethel Hayes Destigmatization of Mental Health Scholarship|Bold.org donor|About $1,385|2||https://bold.org/scholarships/ethel-hayes-destigmatization-of-mental-health-scholarship/|AE||Have you or a family member dealt with mental health struggles?|2026-12-30|
schalk|2027-01-01|Elizabeth Schalk Memorial Scholarship|Bold.org donor|$2,000|2||https://bold.org/scholarships/elizabeth-schalk-memorial-scholarship/|AE|400 to 600 words.|Has mental illness affected you or a family member?|2026-12-30|
brooksm|2027-04-30|Brooks Martin Memorial Scholarship|Bold.org donor|$500|2||https://bold.org/scholarships/brooks-martin-memorial-scholarship/|AE||Have you been through a major loss?|2026-12-30|
edenal|2027-03-04|Eden Alaine Memorial Scholarship|Bold.org donor|$1,000|2||https://bold.org/scholarships/eden-alaine-memorial-scholarship/|AE||Have you lost an immediate family member?|2026-12-30|
brentg|2027-05-11|Brent Gordon Foundation Scholarship|Brent Gordon Foundation|$3,000 to $5,000|2|lostparent|https://bold.org/scholarships/brent-gordon-foundation-scholarship/|AE|The amount looks like it changed this year.||2026-12-30|
gabmartin|2027-03-14|Gabriel Martin Memorial Scholarship|Bold.org donor|$1,000|2||https://bold.org/scholarships/gabriel-martin-memorial-annual-scholarship/|AE|Juniors and seniors only.|Do you have a medical condition? Things like asthma and ADHD count.|2026-12-30|
raiseme|2027-03-14|Raise Me Up to DO GOOD Scholarship|Bold.org donor|$4,000|2|g3.0|https://bold.org/scholarships/raise-me-up-to-do-good/|AE||Are you from a single-parent or blended family?|2026-12-30|
larrygreen|2027-02-01|Larry Darnell Green Scholarship|Bold.org donor|Amount on their site|2||https://bold.org/scholarships/|AE|You need some volunteering. Look it up by name on Bold.org.|Are you from a single-parent home?|2026-12-30|
sandidge|2027-04-30|KC R. Sandidge Photography Scholarship|Bold.org donor|Amount on their site|2||https://bold.org/scholarships/|AEJ|Look it up by name on Bold.org.|Are you into photography?|2026-12-30|
dickloges|2027-01-22|Dick Loges Veteran Entrepreneur Scholarship|Bold.org donor|$2,500|2||https://bold.org/scholarships/dick-loges-veteran-entrepreneur-scholarship/|AE||Do you have a parent who's a veteran and owns a business?|2026-12-30|
panos|2027-09-10|Arthur and Elana Panos Scholarship|Bold.org donor|$1,000|2||https://bold.org/scholarships/|AE|Look it up by name on Bold.org.|Are you Christian?|2026-12-30|
beyermbse|2027-03-01|Systems Engineering and MBSE Scholarship|Lorie Beyer|$5,000|2|woman f:mech/elec/aero/cs/mfg/civil|https://bold.org/scholarships/|AE|For women interested in systems engineering. Look it up by name on Bold.org.||2026-12-30|
pittman|2027-03-29|H. Thomas Pittman STEM Scholarship|Bold.org donor|$1,000|2|g3.0 black f:cs/cyber/mech/elec/mfg/civil/aero/chem/energy/env/math/bio|https://bold.org/scholarships/h-thomas-pittman-stem-scholarship/|AE|Needs a profile photo.|Are you male?|2026-12-30|
talianb|2027-03-14|Talia Nesbitt Bryant Memorial STEM Scholarship|Bold.org donor|$1,000 to $5,000|2|g3.0 black/hisp/aapi/native f:cs/cyber/mech/elec/mfg/civil/aero/chem/energy/env/math/bio|https://bold.org/scholarships/talia-nesbitt-bryant-memorial-stem-scholarship/|AE|You need volunteer experience. Bold's pages disagree on the amount.|Are you planning to go to an HBCU?|2026-12-30|
fgamble|2027-04-30|Dr. Fletcher L. Gamble Scholarship|Bold.org donor|$630|2||https://bold.org/scholarships/dr-fletcher-l-gamble-scholarship/|AE|One version of the listing is narrower than this, so read the rules first.|Are you male?|2026-12-30|
valdivia|2027-03-09|Michael Valdivia Scholarship|Bold.org donor|$4,000|2||https://bold.org/scholarships/michael-valdivia-scholarship/|AE||Are you a guy who has struggled with anxiety or depression?|2026-12-30|
trailblaz|2027-05-19|Williams Foundation Trailblazer Scholarship|Williams Foundation|$1,000|2|g2.5 need black/hisp/aapi/native|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.||2026-12-30|
innovcolor|2027-03-29!|Innovators of Color in STEM Scholarship|Learner Tutoring|$500|2|black/hisp/aapi/native f:cs/cyber/mech/elec/mfg/civil/aero/chem/energy/env/math/bio|https://bold.org/scholarships/learner-tutoring-innovators-of-color-in-stem-scholarship/|AE|US citizens and permanent residents.||2026-12-30|1
healself|2027-02-28|Healing Self and Community Scholarship|Bold.org donor|$2,000|2|black/hisp/aapi/native|https://bold.org/scholarships/healing-self-and-community-scholarship/|AE||Are you going into art or health?|2026-12-30|
olandria|2027-03-01|Black Women Excellence Scholarship|Fans of Olandria Carthen|$1,404|2|woman black need firstgen|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.||2026-12-30|
lafuerza|2027-03-12|La Fuerza de Uno Scholarship|Bold.org donor|Amount on their site|2|hisp|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.|Are you from a single-parent home?|2026-12-30|
ellasgift|2027-03-20|Ella's Gift|Bold.org donor|$2,000|2|woman|https://bold.org/scholarships/ellas-gift/|AE|500 to 800 words.|Have you overcome mental health or substance use challenges?|2026-12-30|3
serenarose|2027-02-05|Serena Rose Jarvis Memorial College Scholarship|Bold.org donor|$525|2|g2.0|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.|Are you going into mental health or veterinary work?|2026-12-30|
redefvic|2027-03-30|Redefining Victory Scholarship|Bold.org donor|$20,000|2||https://bold.org/scholarships/redefining-victory-scholarship/|AE|Essay on what success means to you. Open to pretty much every student, so there's a lot of competition.||2026-12-30|
snapemp|2027-01-16|Snap EmpowHER Scholarship|Bold.org donor|$4,000|2|woman|https://bold.org/scholarships/|AE|For seniors and college freshmen. Look it up by name on Bold.org.||2026-12-30|
whiddon|2027-02-01|Whiddon Memorial Scholarship|Bold.org donor|$7,500|2|need f:cs/cyber/mech/elec/mfg/civil/aero/chem/energy/env/math/bio|https://bold.org/scholarships/|AEF|Look it up by name on Bold.org.||2026-12-30|
stewartfam|2027-03-02|Stewart Family Legacy Scholarship|Bold.org donor|$1,000|2|g3.0|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.|Are you planning to study science?|2026-12-30|
qjones|2027-04-25|Quincy D. Jones Memorial Scholarship|Bold.org donor|$980|2|f:env/other|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.|Are you studying earth science, fire science, forestry or agriculture?|2026-12-30|
bchellios|2027-01-01|Brian Chellios Memorial Scholarship|Bold.org donor|$2,000|2|g3.0|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.|Are you going into fire science or EMS?|2026-12-30|
boldapp|2026-12-31|Bold App No-Essay Scholarship|Bold.org|$500|1||https://bold.org/scholarships/bold-app-no-essay-scholarship/|A|Drawing.||2026-12-30|
boldpts|2026-12-31|1000 Bold Points No-Essay Scholarship|Bold.org|$10,000|1||https://bold.org/scholarships/bold-org-1000-points-no-essay-scholarship/|A|Drawing. You earn points on Bold.org to enter.||2026-12-30|
faithno|2026-12-31|Best Faith-Based Colleges No-Essay Scholarship|Bold.org|Amount on their site|1||https://bold.org/scholarships/best-faith-based-colleges-no-essay-scholarship/|A|Drawing.||2026-12-30|
christno|2026-12-31|Best Christian Colleges No-Essay Scholarship|Bold.org|Amount on their site|1||https://bold.org/scholarships/best-christian-colleges-no-essay-scholarship/|A|Drawing.||2026-12-30|
surveyno|2026-12-31|Surveys and Savings Scholarship|Bold.org|Amount on their site|1||https://bold.org/scholarships/surveys-and-savings-scholarship/|A|Drawing.||2026-12-30|
odomweld|2026-12-31|John Dowling Odom Welding Scholarship|Bold.org donor|$1,000|2|g2.5 f:trades|https://bold.org/scholarships/john-dowling-odom-welding-scholarship/|AE||Are you going to trade school for welding?|2026-12-30|1
jillpage|2027-05-11|Jillian Page Commerce and Trades Scholarship|Bold.org donor|$500 to $1,500|2|s:MO|https://bold.org/scholarships/jillian-page-commerce-and-trades-scholarship/|AE|Missouri seniors going into business or the trades. Bold's pages disagree on the amount and show May 11 and June 30.||2026-12-30|
rkoci|2027-02-20|Russell Koci Skilled Trade Scholarship|Bold.org donor|$2,000|2|s:KS f:trades|https://bold.org/scholarships/russell-koci-skilled-trade-scholarship/|AE|||2026-12-30|1
jamieand|2027-04-14|Jamie Anderson Scholarship|Bold.org donor|$1,000|2|g2.0 G3.0 s:OH|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.||2026-12-30|
dtorres|2027-04-16|Daniel R. Torres Complete Your Dream Scholarship|Bold.org donor|$3,000|2|g2.5 s:ID|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.||2026-12-30|
eespy|2027-03-30|Elijah Espy Memorial Scholarship|Bold.org donor|$1,000|2|g2.5 s:GA f:trades|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.||2026-12-30|
lecornu|2027-01-01|Stephen LeCornu Routh Scholarship|Bold.org donor|$2,000|2|s:TN f:mech/elec/civil/aero/mfg/chem/energy|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.||2026-12-30|
roynelson|2027-04-10|Roy Nelson Memorial Scholarship in Engineering|Bold.org donor|$1,000|2|s:NJ f:mech/elec/civil/aero/mfg/chem/energy|https://bold.org/scholarships/roy-nelson-memorial-scholarship-in-engineering/|AE|||2026-12-30|
keltz|2027-04-01|William L. Keltz Engineering Scholarship|Bold.org donor|$1,500 to $3,000|2|s:PA f:mech/elec/civil/aero/mfg/chem/energy|https://bold.org/scholarships/william-l-keltz-engineering-scholarship/|AE|Bold's pages disagree on the date, amount and number of winners.||2026-12-30|
fourscore|2027-06-02|Four Score Scholarship|Bold.org donor|$1,000|2|s:FL|https://bold.org/scholarships/four-score-scholarship/|AE|||2026-12-30|
daverussell|2027-05-01|Dave Russell Memorial Scholarship for Skilled Trades|Russell Family|$3,185|2|s:NJ f:trades|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.||2026-12-30|
oneal3|2027-01-05|Fredrick W. O'Neal III Skilled Trades Scholarship|Bold.org donor|$1,000|2|s:IL f:trades|https://bold.org/scholarships/fredrick-w-oneal-iii-skilled-trades-scholarship/|AE|Chicago area.||2026-12-30|
marlenem|2027-01-14|Marlene Manning Scholarship|Bold.org donor|$1,500 to $2,000|2|g2.7 need s:MD|https://bold.org/scholarships/|AE|Look it up by name on Bold.org.||2026-12-30|
bmoore|2027-06-29|Brian Moore Memorial Scholarship|Kendra Bruner|$3,000|2|g3.0 s:FL,TX f:mech/elec/civil/aero/mfg/chem/energy/bio|https://bold.org/scholarships/|AE|For engineering or healthcare. Look it up by name on Bold.org.||2026-12-30|
pimentel|2027-04-30|Rodney James Pimentel Memorial Scholarship|Bold.org donor|$7,500|2|need s:CA f:cs/cyber/mech/elec/mfg/civil/aero/chem/energy/env/math/bio|https://bold.org/scholarships/|AEF|Look it up by name on Bold.org.||2026-12-30|
anasuya|2027-03-07|Anasuya Boddu STEM Innovators Scholarship|Bold.org donor|$500|2|s:MI,VA f:cs/cyber/mech/elec/mfg/civil/aero/chem/energy/env/math/bio|https://bold.org/scholarships/anasuya-boddu-stem-innovators-scholarship/|AE|||2026-12-30|
`.trim().split('\n');
