const UPDATED='2026-12-29';
// One scholarship per line, columns split by |
// id | when | name | sponsor | amount | effort 1-3 | rules | link | needs | note | own question | date added
// when: 2027-02-01 (listed date), 2027-02-01! (confirmed on the sponsor's site), 03 (usually closes in March 2027), 11+ (November 2027), or words like Every month
// rules: g2.5 = min GPA, G3.5 = max GPA, need = must be true, a/b = either one, s:MO,IL = states, f:cs/mech = fields, c:MO = college is in that state
// needs: letters from NEEDS in app.js. note: extra rules in plain words. own question: a yes/no only this one asks
const MORE=String.raw`
pell|Rolling|Federal Pell Grant (FAFSA)|US Department of Education|Up to about $7,000 a year|1|need|https://studentaid.gov/h/apply-for-aid/fafsa|FD|File the FAFSA first. It also unlocks state grants, work-study and most need-based scholarships. The official form is always free.
seog|Rolling|Federal SEOG Grant|US Department of Education|$100 to $4,000 a year|1|need|https://studentaid.gov/understand-aid/types/grants/fseog|F|Comes through your college and runs out, so file the FAFSA early.
unionplus|2027-01-31!|Union Plus Scholarship|Union Plus|$500 to $4,000|2|union|https://www.unionplus.org/benefits/education/union-plus-scholarships|ATER|The union member needs a year of continuous membership by May 31.|Is your parent's union part of Union Plus (most AFL-CIO unions are)?
teamsters|03|James R. Hoffa Memorial Scholarship|Teamsters|$1,000 to $10,000|2|union|https://teamster.org|ATSP|For high school seniors.|Is a parent or grandparent an active or retired Teamster?
iam|02|IAM Scholarship Competition|Machinists Union|Varies|2|union|https://www.goiam.org|ATRSP||Is a parent in the Machinists union (IAM)?
cwa|04|Joe Beirne Foundation Scholarship|Communications Workers of America|Varies|1|union|https://cwa-union.org|AP|Winners are drawn by lottery.|Is a parent or grandparent in CWA?
apwu|03|E.C. Hallbeck Memorial Scholarship|American Postal Workers Union|Varies|2|union|https://apwu.org|ATERP||Is a parent in the APWU?
atu|01|ATU Scholarship Competition|Amalgamated Transit Union|Varies|2|union|https://www.atu.org|ATEP||Is a parent in the transit union (ATU)?
ufcw|05|UFCW Charity Foundation Scholarship|UFCW|Varies|2|union|https://www.ufcw.org|AEP||Are you or a parent in the UFCW (grocery, meatpacking, retail)?
aft|2027-03-31|Robert G. Porter Scholars Program|American Federation of Teachers|Varies|2|union|https://www.aft.org|ATERP||Is a parent in the AFT?
afscme|12+|AFSCME Family Scholarship|AFSCME|$2,000 a year|2|union|https://www.afscme.org|ATERSP||Is a parent in AFSCME?
usw|03|United Steelworkers scholarships|United Steelworkers districts|Varies|2|union|https://www.usw.org|AP|These run through districts and locals. Ask the local.|Is a parent in the Steelworkers (USW)?
ibew|04|IBEW local union scholarships|IBEW locals|Varies|2|union|https://www.ibew.org|AP|Most are run by the local, so call them.|Is a parent in the IBEW?
opeiu|06|Howard Coughlin Memorial Scholarship|OPEIU|Varies|2|union|https://www.opeiu.org|ATP||Is a parent in the OPEIU?
bctgm|03|BCTGM Scholarship Program|Bakery, Confectionery, Tobacco Workers|Varies|2|union|https://bctgm.org|ATSP||Are you or a parent in the BCTGM?
smart|03|SMART Scholarship Fund|Sheet Metal, Air, Rail, Transportation Workers|Varies|2|union|https://www.smart-union.org|ATEP||Is a parent in SMART?
umwa|04|UMWA scholarships|United Mine Workers|Varies|2|union|https://umwa.org|AP||Is a parent or grandparent in the Mine Workers?
seiu|03|SEIU scholarships|Service Employees International Union|Varies|2|union|https://www.seiu.org|AEP|Many are run by the local.|Is a parent in SEIU?
swe|2027-03-31!|SWE Emerging First Year Scholars|Society of Women Engineers|$1,000 to $15,000+|2|woman g3.5 f:cs/cyber/mech/elec/mfg/civil/aero/chem/energy/env|https://swe.org/scholarships-overview/|ATER|Opens Feb 8. For seniors starting an ABET-accredited engineering or computing program.
nsbe|11+|NSBE Scholarships|National Society of Black Engineers|Varies|2|black f:cs/cyber/mech/elec/mfg/civil/aero/chem/energy|https://nsbe.org|MTEW|You need a paid membership.
shpe|07|ScholarSHPE|Society of Hispanic Professional Engineers|$1,000 to $5,000|2|hisp f:cs/cyber/mech/elec/mfg/civil/aero/chem/energy/math/bio|https://shpe.org|MTEW|Members only. Check this year's GPA minimum.
sae|01|SAE International Engineering Scholarships|SAE International|Varies|2|g3.0 f:mech/elec/aero/mfg|https://www.sae.org|ATES|A few of these are tied to specific colleges and ask for a higher GPA.
spie|02|SPIE Optics and Photonics Scholarship|SPIE|Varies|2|f:elec/mech/other/energy|https://spie.org|AMER|Open to high school seniors heading into optics or photonics. Students need a membership.
nbt|03|SparkForce Scholarships (was Nuts, Bolts and Thingamajigs)|Fabricators and Manufacturers Association foundation|$1,500 to $2,500|2|g2.5 f:mfg/trades/mech|https://www.nutsandboltsfoundation.org/requirements/|ATER|2.5 GPA for trade, community and technical colleges, 3.0 for universities. Has had fall and spring rounds.
haas|Through your school|Gene Haas Foundation Scholarships|Gene Haas Foundation|Varies|2|f:mfg/trades/mech|https://ghaasfoundation.org|A|The foundation gives money to machining programs, and the program picks students. Ask the college about it.
davidson|02|Davidson Fellows Scholarship|Davidson Institute|$10,000 to $100,000|3||https://www.davidsongifted.org|AJRE|For 18 and under with a major finished project in STEM or the arts. Only worth it if you already have one.
isef|03|Regeneron ISEF (through your regional fair)|Society for Science|$500 to $75,000+|3||https://www.societyforscience.org/isef/|JO|You qualify by winning a regional or state fair.|Do you have a science or engineering fair project this year?
jshs|01|Junior Science and Humanities Symposium|JSHS|$1,000 to $12,000|3||https://www.jshs.org|JVO|Regional contests lead to nationals.|Do you have original STEM research you could present?
explora|2027-01-27|ExploraVision|Toshiba and NSTA|Up to $10,000 savings bond|3||https://www.exploravision.org|JNE|Teams of 2 to 4 imagine a technology 10+ years out. Needs a teacher coach.
water|04|Stockholm Junior Water Prize (US)|Water Environment Federation|Up to $10,000 nationally|3||https://www.wef.org|JE|Entries go through your state.|Do you have a water-related science project?
breakthrough|06|Breakthrough Junior Challenge|Breakthrough Prize Foundation|$250,000|3||https://breakthroughjuniorchallenge.org|VA|Explain a big idea in science or math in a short video. Ages 13 to 18.
engirl|02|EngineerGirl Writing Contest|National Academy of Engineering|Up to $1,000|2||https://www.engineergirl.org|E|Open to every gender, grades 3 to 12.
m3|2027-02-19!|MathWorks Math Modeling Challenge (M3)|SIAM|Up to $20,000 per team|3||https://m3challenge.siam.org|NJ|Register by 5pm ET. The contest runs Feb 26 to March 1. Free, for teams of 3 to 5 juniors and seniors with a teacher coach.
lmstem|04|Lockheed Martin STEM Scholarship|Lockheed Martin|$10,000 a year|3|g2.5 need f:cs/cyber/mech/elec/mfg/civil/aero/math/chem|https://www.lockheedmartin.com/en-us/careers/students-early-careers/lockheed-martin-stem-scholarship.html|ATEF|The minimum GPA has been 2.5. One source says new awards were paused in 2025, so check that it's open before you write anything.
lmvoc|04|Lockheed Martin Vocational Scholarship|Lockheed Martin|Varies|2|f:trades/mfg/elec/aero|https://www.lockheedmartin.com/en-us/careers/students-early-careers/vocational-scholarship.html|ATE|For trade and technical programs.
bhw|2027-04-15|Women in STEM Scholarship|The BHW Group|$3,000|2|woman|https://thebhwgroup.com/scholarship|AE|For college students or seniors starting college in STEM.
wams|03|Women at Microsoft Scholarship|Microsoft|$5,000|2|woman g3.0 f:cs/cyber/mech/elec/math/civil/aero/chem/game|https://www.microsoft.com/en-us/diversity/programs/women-at-microsoft-scholarship|ATER|For high school seniors.
hola|03|HOLA at Microsoft Scholarship|Microsoft|$2,500 to $10,000|2|hisp g3.0 f:cs/cyber/mech/elec|https://www.microsoft.com/en-us/diversity/programs/hola-scholarship.aspx|ATER|For high school seniors who are US citizens, permanent residents or DACA recipients.
smartdod|12+|SMART Scholarship-for-Service|US Department of Defense|Full tuition plus stipend|3|g3.0|https://www.smartscholarship.org|ATERW|Next one you can do as a college freshman. You work for the DoD after you graduate. US citizens, 18 or older.
sfs|At your college|CyberCorps Scholarship for Service|National Science Foundation and OPM|Up to full tuition plus stipend|3|f:cs/cyber|https://sfs.opm.gov|ATERI|You apply through a participating college once you're enrolled, so check its list when you pick a school. You owe government work after.
hvacw|06|Women in HVACR Scholarship|Women in HVACR|$2,000|2|woman f:trades/mech/energy|https://www.womeninhvacr.org|AER|
rees|06|Clifford H. Ted Rees Jr. Scholarship|Rees Scholarship Foundation|Up to $2,000|2|f:trades|https://www.reesscholarship.org|AEPR|You need to be enrolled in an HVACR program.
techforce|03|TechForce Foundation Scholarships|TechForce Foundation|Varies|2|f:trades/mech|https://techforce.org|AEP|For auto, diesel, aviation and collision tech programs.
aftermkt|2027-03-31|Automotive Aftermarket Scholarships|University of the Aftermarket Foundation|Varies|2|f:trades/mech/mfg/elec|https://www.automotivescholarships.com|ATER|One form covers many awards for car-industry careers.
collision|03|Collision Repair Education Foundation Scholarships|Collision Repair Education Foundation|Varies|2|f:trades|https://collisioneducationfoundation.org|ATER|
aea|04|AEA Educational Foundation Scholarships|Aircraft Electronics Association|$1,000+|2|g2.5 f:aero/elec/trades|https://aea.net|ATER|For avionics and aircraft repair programs.
aopa|02|AOPA High School Flight Training Scholarship|AOPA Foundation|Varies|2||https://www.aopa.org|AERM|Pays for flying lessons, not college.|Do you want to learn to fly?
eaa|03|EAA Aviation Scholarships|Experimental Aircraft Association|Varies|2|f:aero/mech/trades|https://www.eaa.org|AERM|
homer|01|LeRoy W. Homer Jr. Flight Scholarship|LeRoy W. Homer Jr. Foundation|Flight training|3||https://www.leroywhomerjr.org|ATER|Ages 16 to 23. Pays for training toward a pilot certificate.|Do you want to become a pilot?
wai|11+|Women in Aviation Scholarships|Women in Aviation International|Varies|2|woman f:aero/trades/mech|https://www.wai.org|AMER|
ama|04|Charles H. Grant Scholarship|Academy of Model Aeronautics|Varies|2||https://www.modelaircraft.org|ATEP||Do you fly model planes or drones with an AMA membership?
ans|04|ANS Incoming Freshman Scholarship|American Nuclear Society|$1,000|2|f:energy/mech/elec/chem/other|https://www.ans.org|ATER|For seniors heading into nuclear engineering or science.
ams|02|AMS Freshman Undergraduate Scholarship|American Meteorological Society|$2,500 a year|2|g3.0 f:env/other|https://www.ametsoc.org|ATER|For weather, ocean and climate science majors.
spe4|04|SPE Foundation Scholarships|Society of Plastics Engineers|$1,000 to $10,000|2|f:mfg/chem/mech|https://www.4spe.org|ATERW|For careers in plastics.
sbe|07|SBE Youth Scholarship|Society of Broadcast Engineers|$1,000 to $3,000|2|f:elec/cs/other|https://sbe.org|ATER|For graduating seniors interested in the technical side of broadcasting.
arrl|2026-12-31!|ARRL Foundation Scholarships|ARRL Foundation|$500 to $25,000|2|ham|https://www.arrl.org/scholarship-program|ATE|Closes at 12pm EST after an extension. One application covers 150+ awards. You need an active FCC ham license.
seg|03|SEG Scholarship|Society of Exploration Geophysicists|$500 to $10,000|2|f:env/energy/other|https://seg.org|ATER|For geophysics and related majors.
actuary|05|Actuarial Diversity Scholarship|The Actuarial Foundation|$1,000 to $4,000|2|black/hisp/native/aapi g3.0 f:math|https://actuarialfoundation.org|ATERS|Check the math test score rule and which groups qualify.
apex|07|Minecraft Scholarship|Apex Hosting|$2,000|2||https://apexminecrafthosting.com/minecraft-scholarship/|EP|500 words on how Minecraft helped your education or career. You need to be starting or in college.
aabe|2027-02-05|AABE Scholarships|American Association of Blacks in Energy|Varies|2|black g3.0 f:energy/mech/elec/chem/civil/math/other|https://www.aabe.org|ATER|
dfbsst|06|DFBSST Scholarship|Development Fund for Black Students in Science and Technology|Up to $3,000|2|black|https://dfbsstscholarship.org|ATERS|For STEM majors at certain HBCUs.|Are you planning on an HBCU?
uncf|Rolling|UNCF scholarship portal|UNCF|Varies|2|black|https://uncf.org/scholarships|ATEF|One profile, lots of scholarships. Many use a 2.5 GPA floor, and some are open to everyone.
tmcf|Rolling|Thurgood Marshall College Fund Scholarships|TMCF|Varies|2|black|https://www.tmcf.org|ATER||Are you planning on a public HBCU?
jackjill|04|Jack and Jill of America Foundation Scholarship|Jack and Jill of America Foundation|$1,500 to $2,500|2|black fouryear|https://www.jackandjillfoundation.org|ATER|Not open to members' kids. Check this year's GPA minimum.
naacp|05|NAACP Scholarships|NAACP|Varies|2|black|https://naacp.org|ATER|Several awards with different rules, including STEM ones.
lulac|03|LULAC National Scholarship Fund|LULAC and LNESC|$250 to $2,000|2|hisp|https://www.lnesc.org|ATER|Runs through local councils. GPA rules depend on the award.
hacu|05|HACU Scholarship Program|Hispanic Association of Colleges and Universities|Varies|2|hisp|https://hacu.net/programs/hacu-scholarship-program/|ATE|You need to be going to a HACU member college.
hsctx|04|Hispanic Scholarship Consortium Scholars|Hispanic Scholarship Consortium|Varies|2|hisp g2.5 s:TX|https://www.hispanicscholar.org/apply|ATE|
laef|03|LAEF Scholarship|Latin American Educational Foundation|$2,500 to $4,000|2|hisp g2.0 s:CO|https://www.laefcolorado.org|ATEF|
telacu|06|TELACU College Success Program|TELACU Education Foundation|$500 to $5,000|2|firstgen need fouryear g2.5 s:CA,IL,NY,TX|https://telacu.com|ATERF|STEM and business majors preferred.
esperanza|07|Esperanza Education Fund|Esperanza Education Fund|Up to $10,000|3|need immig s:DC,MD,VA|https://www.esperanzafund.org/scholarship-program|ATERI|You or both parents were born outside the US.
jacl|03|JACL National Scholarship|Japanese American Citizens League|Varies|2|aapi|https://jacl.org|AMTER|Freshman applications go through a local chapter. Members only.
kasf|06|KASF Scholarship|Korean American Scholarship Foundation|$500 to $5,000|2|aapi|https://www.kasf.org|ATERF||Are you Korean American?
uspaacc|03|USPAACC College Scholarship|US Pan Asian American Chamber Education Foundation|$3,000 to $5,000|2|aapi|https://uspaacc.com|ATERF|For high school seniors. Check this year's GPA minimum.
cobell|03|Cobell Scholarship|Indigenous Education Inc.|Varies|2|native need|https://cobellscholar.org|ATEFP||Are you an enrolled member of a federally recognized tribe?
nativefwd|06|Native Forward Scholars Fund|Native Forward|Varies|2|native|https://www.nativeforward.org|ATEFP|Enrollment and descent rules depend on the award.
ctd|03|Catching the Dream Scholarship|Catching the Dream|Varies|3|native|https://www.catchingthedream.org|ATERSP|
aaia|06|AAIA Undergraduate Scholarship|Association on American Indian Affairs|Varies|2|native g2.5|https://www.indian-affairs.org|ATEP|
bia|Rolling|Bureau of Indian Education Higher Education Grant|Your tribe|Varies|2|native need|https://www.bie.edu|AFP|You apply through your tribe's education office.|Are you a member of, or at least one-quarter descended from, a federally recognized tribe?
pointflag|01|Point Foundation Flagship Scholarship|Point Foundation|Varies|3|lgbtq fouryear|https://pointfoundation.org|ATERI|
pflag|05|PFLAG National Scholarship Program|PFLAG|$1,000 to $5,000|2|lgbtq|https://pflag.org|AER|For graduating seniors. Allies have qualified in past years too.
gammamu|03|Gamma Mu Foundation Scholarships|Gamma Mu Foundation|$1,000 to $2,500|2|lgbtq|https://gammamufoundation.org|ATE||Are you a gay man?
queerf|02|Queer Foundation Essay Contest|Queer Foundation|$1,000|2|lgbtq|https://queerfoundation.org|E|For high school seniors.
equality|01|eQuality Scholarship|eQuality Scholarship Collaborative|$6,000|2|lgbtq s:CA|https://www.equalityscholarship.org|ATER|
pridef|01|Pride Foundation Scholarships|Pride Foundation|Varies|2|lgbtq s:AK,ID,MT,OR,WA|https://pridefoundation.org|AER|One application for 60+ awards.
zamora|06|Pedro Zamora Young Leaders Scholarship|National AIDS Memorial|$5,000|2|g2.5|https://www.aidsmemorial.org/pedro-zamora-scholarship|ATER|For seniors and college students active in public health, service or HIV work.
nfb|2027-03-31|NFB National Scholarship Program|National Federation of the Blind|$8,000|2|blind|https://nfb.org/scholarships|ATERI|You need to be legally blind in both eyes.
acb|02|ACB and AFB Scholarships|American Council of the Blind|$2,000 to $7,500|2|blind|https://www.acb.org|ATERI|You need to be legally blind.
lhguild|03|Lighthouse Guild Scholarship|Lighthouse Guild|Up to $10,000|2|blind|https://lighthouseguild.org|ATER|For high school seniors who are US citizens or legal residents.
crs|04|Christian Record Services Scholarship|Christian Record Services|Varies|2|blind|https://www.christianrecord.org|AR|
hah|2027-03-31|Help America Hear Scholarship|Help America Hear|$4,000 plus hearing aids|2|deaf|https://www.helpamericahear.org|AER|For high school seniors who use hearing aids.
oar|04|Schwallie Family Scholarship|Organization for Autism Research|$3,000|2|autism|https://researchautism.org|AEP|OAR also runs the Hussman and Synchrony awards for autistic students.
risefdn|02|RiSE Scholarship|RiSE Scholarship Foundation|$2,500|2|ld g2.5|https://risescholarshipfoundation.org|ATERP|For high school seniors who learn differently.
marion|05|Marion Huber Learning Through Listening Award|Learning Ally|$2,000 to $6,000|2|ld g3.0|https://learningally.org|ATER||Are you a Learning Ally audiobook member?
moss|03|Judith Cary Memorial / P. Buckley Moss Scholarships|P. Buckley Moss Foundation|$1,500|2|ld art|https://mossfoundation.org|ANJ|For seniors with a learning difference who are planning a visual arts career.
limegoogle|04|Lime Connect Scholarships|Lime Connect|Varies|2|disability|https://limeconnect.com/opportunities/scholarships-awards/|ATEW|Several awards. Some are for current college students, so also check it next fall.
sallchron|2027-03-15|Achievement Scholarship: chronic illness|Sallie|$1,500|1|t1d/epilepsyc/bleeding/cf/sickle/spina/autoimmune/hydro/sleep/cancer|https://www.sallie.com/scholarships/scholly/achievement-scholarship-for-students-with-a-history-of-chronic-illness|A|No minimum GPA.
cancerfc|01|Cancer for College Scholarship|Cancer for College|$2,000 to $10,000|2|cancer need|https://cancerforcollege.org|ATERD|For cancer survivors and amputees.
paf|02|Scholarship for Survivors|Patient Advocate Foundation|$3,000 a year|2|cancer/t1d/epilepsyc/bleeding/cf/sickle/spina/autoimmune/hydro need g3.0|https://www.patientadvocate.org|ATEFD|For people treated for a serious illness in the past five years.
nccf|05|NCCF Survivor Scholarship|National Collegiate Cancer Foundation|$1,000+|2|cancer|https://collegiatecancer.org|AERD|Ages 18 to 35.
csf|Twice a year|Cancer Survivors' Fund Scholarship|Cancer Survivors' Fund|Varies|2|cancer|https://www.cancersurvivorsfund.org|AERD|
pcrf|2027-02-28|PCRF Survivor Scholarship|Pediatric Cancer Research Foundation|Up to $5,000|2|cancer|https://pcrf-kids.org|AED|For people treated for childhood cancer.
t1dsch|04|Diabetes Scholars|Diabetes Scholars / Breakthrough T1D|Varies|2|t1d|https://diabetesscholars.org|ATER|For high school seniors with type 1 diabetes.
hfa|05|HFA Educational Scholarships|Hemophilia Federation of America|Varies|2|bleeding|https://www.hemophiliafed.org|AERD|
cfsf|03|CFSF Scholarship|Cystic Fibrosis Scholarship Foundation|$1,000 to $10,000|2|cf|https://www.cfscholarship.org|ATED|
enash|04|Elizabeth Nash Foundation Scholarship|Elizabeth Nash Foundation|$1,000 to $2,500|2|cf|https://www.elizabethnashfoundation.org|ATERD|
sba|03|Spina Bifida Association Scholarships|Spina Bifida Association|Varies|2|spina|https://www.spinabifidaassociation.org|ATERD|
abbvie|03|AbbVie Immunology Scholarship|AbbVie|Varies|2|autoimmune|https://scholarshipamerica.org/scholarship/abbvieimmunologyscholarship/|ATERD|For conditions like Crohn's, ulcerative colitis, juvenile arthritis, psoriasis and lupus. Check the list.
hydro|04|Hydrocephalus Association Scholarships|Hydrocephalus Association|$1,000|2|hydro|https://www.hydroassoc.org|AER|Ages 17 to 30.
jackjulie|03|Jack and Julie Narcolepsy Scholarship|Project Sleep|$1,000|2|sleep|https://project-sleep.com|AED|For high school seniors with narcolepsy or idiopathic hypersomnia.
rareis|04|RAREis Scholarship|Amgen and EveryLife Foundation|$5,000|2||https://scholarshipamerica.org/scholarship/rareis/|ATED|Ages 17 and up.|Do you have a diagnosed rare disease?
casey|2027-03-31|Casey Family Scholars|Foster Care to Success|Up to $5,000|2|foster|https://www.fc2success.org|ATER|You were in foster care the year before turning 18, adopted from care after 16, or orphaned.
etv|06|Education and Training Voucher (Chafee ETV)|Your state|Up to $5,000 a year|2|foster|https://www.fc2success.org|AFP|Every state has a version for youth from foster care.
fosterlove|04|Family Fellowship|Foster Love|Varies|2|foster|https://fosterlove.com/family-fellowship-scholarship/|ATER|The page says it opens in 2027 and seniors are encouraged to apply.
lifelessons|2027-03-01!|Life Lessons Scholarship|Life Happens|Varies|2|lostparent|https://lifehappens.org|EV|Opens Feb 1. Essay up to 500 words or a video up to 3 minutes about losing a parent or guardian. Ages 17 to 24.
kidschance|05|Kids' Chance Scholarships|Kids' Chance of America|Varies|2|workhurt|https://kidschance.org|ATERF|Each state runs its own.
copssch|06|COPS Scholarship|Concerns of Police Survivors|Varies|2|responder|https://www.concernsofpolicesurvivors.org|AP|
nfff|03|NFFF Scholarship|National Fallen Firefighters Foundation|Varies|2|responder|https://www.firehero.org|ATER|
fallenpat|Rolling|Children of Fallen Patriots Foundation|Children of Fallen Patriots|About $6,250 a year|2|fallen|https://www.fallenpatriots.org|AP|
freedomall|07|Freedom Alliance Scholarship|Freedom Alliance|Varies|2|fallen|https://freedomalliance.org|ATEP|
folds|2027-03-31|Folds of Honor Higher Education Scholarship|Folds of Honor|Up to $5,000|2|fallen|https://foldsofhonor.org|ATEP|First responder families can qualify too.
fry|Rolling|Fry Scholarship and Chapter 35 (DEA)|US Department of Veterans Affairs|Up to full tuition|1|fallen|https://www.va.gov/education/survivor-dependent-benefits/|AP|Benefits, not a contest. If you qualify, you get it.
legacy|04|American Legion Legacy Scholarship|The American Legion|Varies|2|fallen|https://www.legion.org/scholarships|ATERFP|For kids of post-9/11 service members who died or have a 50%+ disability rating.
alawar|03|Children of Warriors National Presidents' Scholarship|American Legion Auxiliary|$5,000|2|vet|https://www.legion-aux.org|ATERS|Takes 50 hours of volunteering. For kids and grandkids of wartime veterans.
amvets|04|AMVETS National Scholarship|AMVETS|Varies|2|vet need g3.0|https://amvets.org|ATEFP|For high school seniors.
aer|04|MG James Ursano Scholarship|Army Emergency Relief|Varies|2|vet need|https://www.armyemergencyrelief.org|ATF||Is a parent a soldier on active duty, retired from the Army, or did they die in either status?
afas|04|Air Force Aid Society Education Grant|Air Force Aid Society|Varies|2|vet need|https://afas.org|ATF||Is a parent in or retired from the Air Force or Space Force?
nmcrs|05|NMCRS Education Assistance|Navy-Marine Corps Relief Society|Varies|2|vet need g2.0|https://www.nmcrs.org|ATF||Is a parent in or retired from the Navy or Marine Corps?
mcsf|2027-03-01!|Marine Corps Scholarship|Marine Corps Scholarship Foundation|Varies, renewable|2|vet need g2.0|https://www.mcsf.org|ATEFP|Opens Jan 1. Takes a 2.0 GPA and family income under $134,000.|Is a parent a Marine, a Marine veteran, or a Navy corpsman who served with Marines?
cgf|03|Coast Guard Foundation Scholarships|Coast Guard Foundation|Varies|2|vet|https://coastguardfoundation.org|ATERF||Is a parent enlisted in or retired from the Coast Guard?
dolphin|03|Dolphin Scholarship|Dolphin Scholarship Foundation|Varies|2|vet|https://www.dolphinscholarship.org|ATERS||Did a parent serve in or support the submarine force?
wingsam|01|Wings Over America Scholarship|Wings Over America Scholarship Foundation|Varies|2|vet|https://www.wingsoveramerica.us|ATERP||Did a parent serve in Navy air forces?
fra|04|FRA Education Foundation Scholarships|Fleet Reserve Association|Up to $5,000|2|vet|https://www.fra.org|ATER||Did a parent or grandparent serve in the Navy, Marines or Coast Guard?
moaa|03|MOAA Educational Assistance|Military Officers Association of America|Varies|2|vet g3.0|https://www.moaa.org|ATE|Mostly interest-free loans plus some grants, so read the terms.|Is a parent a current or former service member?
cincin|03|Daughters of the Cincinnati Scholarship|Daughters of the Cincinnati|Varies|2|vet woman need|https://daughters1894.org|ATERF||Is a parent a career commissioned officer?
thanksusa|05|ThanksUSA Scholarship|ThanksUSA|$3,000|1|military|https://www.thanksusa.org|ATF|
pva|06|PVA Educational Scholarship|Paralyzed Veterans of America|$1,000 to $2,500|2|vet|https://pva.org|AERT||Is a parent a PVA member?
dav|02|DAV Scholarships|Disabled American Veterans|Up to $30,000|2||https://www.dav.org|AEP|For young volunteers, and the parent doesn't need to be a veteran.|Have you volunteered 100+ hours helping veterans through DAV or the VA?
armyrotc|2027-03-04|Army ROTC National Scholarship|US Army|Full tuition or room and board|3|g2.5 fouryear|https://www.goarmy.com/careers-and-jobs/find-your-path/army-officers/rotc/scholarships|ATSIH|Documents are due March 8. They take a 2.5 unweighted GPA but like to see a 3.0. You serve after graduation. US citizens only.|Are you open to serving as an Army officer?
navyrotc|01|Navy ROTC National Scholarship|US Navy|Full tuition|3|fouryear|https://www.netc.navy.mil/NSTC/NROTC/|ATSRIH|You serve after graduation. Has a minimum SAT or ACT score. US citizens only.|Are you open to serving as a Navy or Marine officer?
afrotc|01|Air Force ROTC High School Scholarship|US Air Force|Up to full tuition|3|g3.0 fouryear|https://www.afrotc.com|ATSIH|You serve after graduation. The high school round closes around now, so check it today. College-year awards come later.|Are you open to serving as an Air Force or Space Force officer?
americorps|Rolling|AmeriCorps Segal Education Award|AmeriCorps|About $7,000 for a full year|3||https://www.americorps.gov|AI|You earn it by serving, like a gap year.|Would you do a service gap year or part-time service?
ffa|2027-01-14|National FFA Scholarships|National FFA Organization|$500 to $10,000|2|ffa|https://www.ffa.org/scholarships/|ATE|One application covers all of them.
fourh|02|4-H scholarships|State 4-H foundations|Varies|2|fourh|https://4-h.org|AER|Each state runs its own, so ask your extension office.
nesa|01|NESA Eagle Scout Scholarships|National Eagle Scout Association|$2,000 to $50,000|2|eagle|https://nesa.org/for-eagle-scouts/scholarships/|ATERP|Eagle Scouts only. Some awards need an SAT or ACT score.
legioneagle|03|Eagle Scout of the Year|The American Legion|$2,500 to $10,000|2|eagle|https://www.legion.org/scholarships|ANR||Is your troop chartered to a Legion post, or is a parent or grandparent a Legion member?
gsgold|03|Gold Award Girl Scout Scholarship|Girl Scouts of the USA|Varies|2|girlscout|https://www.girlscouts.org|AEP||Have you earned (or will you earn) your Gold Award?
bgca|03|Youth of the Year and club scholarships|Boys and Girls Clubs of America|Varies|3|bgc|https://www.bgca.org|NEI|Starts with your local club.
keyclub|04|Key Club International Scholarships|Key Club and Kiwanis Children's Fund|Varies|2|keyclub|https://www.keyclub.org|ATERM|
fblasch|04|FBLA Scholarships|Future Business Leaders of America|Varies|2|fbla|https://www.fbla.org|AEM|
deca|2027-01-11!|DECA Scholarship Program|DECA|$1,000+|2|deca|https://www.deca.org/scholarships|ATR3M|Needs 3 letters and a transcript, so ask today.
bpa|02|BPA scholarships|Business Professionals of America|Varies|2|bpa|https://bpa.org|AEM|
hosa|2027-04-01|HOSA Scholarship Program|HOSA Future Health Professionals|Varies|2|hosa|https://hosa.org/scholarships/|AERTM|For health careers.
skillsusa|05|SkillsUSA scholarships|SkillsUSA and partners|Varies|2|skills|https://www.skillsusa.org|AEM|Several awards with their own rules.
fccla|03|FCCLA scholarships|FCCLA|Varies|2|fccla|https://fcclainc.org|AEM|
capcad|01|CAP Cadet Scholarships|Civil Air Patrol|Varies|2|cap|https://www.gocivilairpatrol.com|ATER|
seacadet|05|Sea Cadet Scholarships|US Naval Sea Cadet Corps|Varies|2|sea|https://www.seacadets.org|ATER|
nsda|Through your coach|National Speech and Debate scholarships|National Speech and Debate Association|Varies|3|speech|https://www.speechanddebate.org|NM|Mostly won at the national tournament.
vexsch|04|VEX and REC Foundation scholarships|REC Foundation|Varies|2|vex|https://recf.org|AEP|Includes awards from colleges and sponsors.
muath|03|Mu Alpha Theta Scholarships|Mu Alpha Theta|Varies|2||https://mualphatheta.org|ATEM||Are you in Mu Alpha Theta (math honor society)?
elkslegacy|2027-02-01|Elks Legacy Awards|Elks National Foundation|$4,000|2||https://www.elks.org/scholars/|AETS||Is a parent or grandparent an Elks member?
kofc|03|Knights of Columbus Scholarships|Knights of Columbus|Varies|2|catholic|https://www.kofc.org|ATER||Is a parent a Knight, or are you a Columbian Squire?
umhef|03|UMHEF Scholarships|United Methodist Higher Education Foundation|Varies|2|methodist|https://umhef.org|ATER|
gbhem|03|United Methodist Scholarships|GBHEM|Varies|2|methodist|https://www.gbhem.org|ATER|One application. You usually need a year of membership.
pcusa|05|Presbyterian Student Opportunity Scholarship|Presbyterian Church (USA)|Varies|2|presby need|https://www.presbyterianmission.org|ATERF|Mostly for students already in college, so check it next year too.
isf|03|Islamic Scholarship Fund|Islamic Scholarship Fund|$3,000 to $10,000|2|muslim|https://islamicscholarshipfund.org|ATER|Mostly for college students in certain majors. Check it once you're enrolled.
jwv|05|JWV Education Grants|Jewish War Veterans|Varies|2|jewish|https://www.jwv.org|AEP||Is a parent or grandparent a JWV member?
osia|2027-02-28|National Leadership Grants|Sons of Italy Foundation|$4,000 to $25,000|2|italian fouryear|https://www.osia.org|ATERS|Listings show Feb 22 or Feb 28, so aim for the 22nd.
niaf|03|NIAF Scholarships|National Italian American Foundation|$2,500 to $12,000|2|italian|https://www.niaf.org|AMTER|
unico|04|UNICO Foundation Scholarships|UNICO National|Varies|2|italian|https://www.unico.org|ATER|You need to live near a UNICO chapter.
ahepa|03|AHEPA Educational Foundation Scholarships|AHEPA|Up to $2,000|2|greek|https://ahepa.org|ATER|
penelope|06|Daughters of Penelope Scholarships|Daughters of Penelope Foundation|Varies|2|greek woman|https://daughtersofpenelope.org|ATERS||Is someone in your family a Daughters of Penelope or AHEPA member?
pna|04|PNA Education Scholarship|Polish National Alliance|Varies|2|polish|https://www.pna-znp.org|ATP||Do you have a PNA membership or insurance?
arsusa|04|ARS Undergraduate Scholarship|Armenian Relief Society of Eastern USA|Varies|2|armenian|https://arseastusa.org|ATER|Mostly for students already in college.
sonsnor|03|Sons of Norway Foundation Scholarships|Sons of Norway|Varies|2|nordic|https://www.sofn.com|ATEM|
vasa|02|Vasa Order College Scholarships|Vasa Order of America|Varies|2|nordic|https://www.vasaorder.com|ATEM|Members only.
palcus|04|PALCUS National Scholarship|Portuguese-American Leadership Council|Varies|2|portug|https://www.palcus.org|ATER|
una|06|UNA Scholarships|Ukrainian National Association|Varies|2|slavic|https://unainc.org|ATP||Do you have a UNA life insurance policy?
cfu|04|CFU Scholarship|Croatian Fraternal Union|Varies|2|slavic|https://croatianfraternalunion.org|ATERP||Are you a Croatian Fraternal Union member?
wfla|03|National Slovak Society Scholarship|National Slovak Society|Varies|2|slavic|https://nsslife.org|ATEP||Are you a National Slovak Society member?
kfcf|2027-02-08|KFC Foundation REACH Grant|KFC Foundation|Up to $20,000|2|job|https://kfcfoundation.org|AEP|Opens Jan 4. Your store has to take part.|Do you work at KFC?
archways|Rolling|Archways to Opportunity|McDonald's|Up to $2,500+ a year|1|job|https://www.archwaystoopportunity.com|AP|Tuition help, not a contest. If you've put in the time and hours, you get it.|Do you work at McDonald's?
cfaremark|10+|Remarkable Futures Scholarship|Chick-fil-A|$1,000 to $25,000|2|job|https://www.chick-fil-a.com/remarkable-futures-scholarships|AEV||Do you work at Chick-fil-A?
starbucks|Rolling|Starbucks College Achievement Plan|Starbucks and Arizona State|Full tuition, online ASU|2|job|https://www.starbucksbenefits.com|AFP||Do you work at Starbucks?
lbu|Rolling|Live Better U|Walmart|Full tuition for picked programs|1|job|https://one.walmart.com|AP||Do you work at Walmart or Sam's Club?
targetdtb|Rolling|Dream to Be|Target|Debt-free degrees in picked programs|1|job|https://corporate.target.com|AP||Do you work at Target?
chipotle|Rolling|Cultivate Education|Chipotle|Debt-free degrees or tuition help|1|job|https://jobs.chipotle.com|AP||Do you work at Chipotle?
upsearn|Rolling|Earn and Learn|UPS|Up to $5,250 a year|1|job|https://www.jobs-ups.com|AP|At certain locations.|Do you work at UPS, or would you?
azcareer|Rolling|Career Choice|Amazon|Prepaid tuition|1|job|https://careerchoice.amazon|AP||Do you work at an Amazon warehouse?
publix|Rolling|Tuition Reimbursement|Publix|Varies|1|job|https://corporate.publix.com|AP||Do you work at Publix?
kroger|Rolling|Feed Your Future|Kroger|Up to $3,500 a year|1|job|https://jobs.kroger.com|AP||Do you work at a Kroger-owned store?
hdorange|03|Orange Scholars|The Home Depot Foundation|$2,500|2|parentjob|https://corporate.homedepot.com|ATE||Does a parent work at Home Depot?
fedemp|03|FEEA Scholarship|Federal Employee Education and Assistance Fund|$500 to $7,500|2|parentjob g3.0|https://feea.org|ATER||Is a parent a civilian federal employee?
frs|03|FRS College Scholarship|Foundation for Rural Service|$2,500+|2||https://www.frs.org|ATER||Does your home internet or phone come from a small rural co-op?
coop|03|Electric co-op scholarship|Your electric cooperative|Varies|2||https://www.electric.coop|AE|Look on your electric bill for the co-op's name, then its website.|Does your power come from an electric cooperative?
modwood|01|Fraternal scholarships|Modern Woodmen of America|Varies|2||https://www.modernwoodmen.org|ATER||Do you have a Modern Woodmen membership?
royaln|03|Royal Neighbors Scholarship|Royal Neighbors of America|Varies|2||https://www.royalneighbors.org|ATER||Do you have a Royal Neighbors membership?
simon|03|Simon Youth Community Scholarship|Simon Youth Foundation|Varies|2|need|https://syf.org|ATEF|For seniors living near a Simon mall.|Do you live near a Simon mall or outlet?
rmhc|01|RMHC Scholarships|Ronald McDonald House Charities|Varies|2|need|https://rmhc.org|ATERF|Offered through certain local chapters. Check that yours takes part.
dar|2027-01-31!|DAR Scholarships|Daughters of the American Revolution|$1,000 to $20,000|2||https://www.dar.org/scholarships|ATER2W|One portal covers all the awards. Resume is one page, essay is 1,000 words max. US citizens only, and you don't need a DAR relative.
abigail|02|SAR Youth Contests|Sons of the American Revolution|Varies|2||https://www.sar.org|EV|Essay and speech contests on the Revolution. They start at local chapters.
legionorat|01|American Legion Oratorical Contest|The American Legion|Up to $25,000|3|speaking|https://www.legion.org/oratorical|VEO|Speech on the Constitution. Local rounds happen in winter, so call your Legion post now.
optim|02|Optimist Oratorical and Essay Contests|Optimist International|Up to $2,500|2||https://www.optimist.org|EO|Enter through a local club. You have to be under 19.
barron|04|Gloria Barron Prize for Young Heroes|Barron Prize|$10,000|3||https://barronprize.org|AER|Ages 8 to 18.|Do you lead your own service or environmental project?
afateens|03|Teens for Alzheimer's Awareness Essay|Alzheimer's Foundation of America|Up to $5,000|2||https://alzfdn.org|E|For seniors.|Has Alzheimer's affected your family or have you volunteered around it?
stossel|02|Stossel in the Classroom Contest|Center for Independent Thought|Up to $2,500|2||https://stosselintheclassroom.org|EV|Essay or video on a set topic. Ages 12 to 18.
bri|05|MyImpact Challenge|Bill of Rights Institute|Up to $10,000|3||https://billofrightsinstitute.org|EJ|About a service project you did. Ages 13 to 19.
atlas|04|Atlas Shrugged Essay Contest|Ayn Rand Institute|Up to $22,000|3||https://aynrand.org/students/essay-contests/|E|You have to read the book, which is over 1,000 pages. Free copies are usually available.
fount|07|The Fountainhead Essay Contest|Ayn Rand Institute|Up to $3,000|3||https://aynrand.org/students/essay-contests/|E|You have to read the book.
fraser|06|Fraser Institute Student Essay Contest|Fraser Institute|Up to $1,500|2||https://www.fraserinstitute.org|E|Economics essay with a high school category.
austen|06|Jane Austen Society Essay Contest|JASNA|$250 to $1,000|2||https://jasna.org|E|
awi|04|A Voice for Animals Contest|Animal Welfare Institute and partners|Varies|2||https://awionline.org|EV|Essay, photo essay or video.
ocean|06|Ocean Awareness Contest|Bow Seat|Up to $1,000|2||https://bowseat.org|JE|Art, writing, film or interactive media. Ages 11 to 18.
doodle|03|Doodle for Google|Google|Up to $55,000|2||https://doodles.google.com/d4g/|J|For K-12 students, so enter before you graduate.
princeprize|01|Princeton Prize in Race Relations|Princeton University|$2,500|2||https://pprize.princeton.edu/|AER|Grades 9 to 12.|Have you led work on race relations at school or in your community?
impactteen|02|Create Real Impact Contest|Impact Teen Drivers|Up to $1,500|2||https://www.impactteendrivers.org|VJ|Video, music, art or writing about safe driving. Runs in fall and spring.
drive2life|03|Drive2Life PSA Contest|National Road Safety Foundation|Up to $2,000|2||https://www.nrsf.org|V|Send an idea for a safe driving PSA.
davisput|04|Davis-Putter Scholarship|Davis-Putter Scholarship Fund|Up to $15,000|2|need|https://www.davisputter.org/apply|ATERF||Are you active in a progressive social justice movement?
zonta|03|Young Women in Public Affairs Award|Zonta International|$1,500 to $5,000|2|woman|https://www.zonta.org|AER|Ages 16 to 19. Starts at your local Zonta club.
golflpga|02|Marilynn Smith Scholarship|LPGA Foundation|$5,000|2|woman golf|https://www.lpgafoundation.org|ATER|For senior girls planning to play college golf.
golfwwgf|03|Women's Western Golf Foundation Scholarship|Women's Western Golf Foundation|$20,000 over four years|2|woman golf need|https://wwgfscholarship.com|ATERF|Skill doesn't matter, but they want strong grades.
evans|10+|Evans Scholarship|Western Golf Association|Full tuition and housing|3|golf need|https://wgaesf.org|ATERFI|For caddies. The senior round is usually in fall, but call them if you caddie.|Have you caddied for two or more seasons?
bowlusbc|06|USBC Youth Scholarships|US Bowling Congress|Up to $6,000|2|bowl|https://bowl.com|ATERM|
kerr|04|Patrick Kerr Skateboard Scholarship|Skateboard Scholarship Foundation|$1,000 to $5,000|2|skate g2.5|https://skateboardscholarship.org|ATER|For senior skaters. The GPA floor has been 2.5.
usta|02|USTA Foundation Scholarships|USTA Foundation|$2,000 to $15,000|2|tennis need|https://www.ustafoundation.com|ATER|
tall|03|TCI Scholarship|Tall Clubs International|Up to $1,000|2||https://tall.org|ATE|Under 21 and starting college. You go through a local club.|Are you at least 5'10" (women) or 6'2" (men)?
duck|11+|Chick and Sophie Major Duck Calling Contest|Stuttgart Chamber of Commerce|Up to $4,000|2||https://stuttgartduckfest.com|O|For high school seniors, so ask whether you're still eligible that fall.|Can you call ducks?
starfleet|06|STARFLEET Scholarships|STARFLEET fan association|Up to $1,000|2||https://sfi.org|ATEM|You need about a year of membership.|Are you in the STARFLEET Star Trek club?
bigfuture|2027-02-28|BigFuture Scholarships|College Board|$500 to $40,000|1||https://bigfuture.collegeboard.org/pay-for-college/bigfuture-scholarships|A|No essay. Do college-planning steps like the FAFSA to get entries in the drawing.
grow|2026-12-31!|Courage to Grow Scholarship|Courage to Grow|$500 to $1,000|1|g2.5|https://couragetogrowscholarship.com|AE|Essay of 250 words or less. The sponsor lists Dec 31, and awards have been monthly, so check for the next round.
cirkled|Every 3 months|No Sweat Scholarship|Cirkled In|$2,500|1||https://www.cirkledin.com/scholarships/|A|Drawing for students 13 and up.
boldno|Every month|Be Bold No-Essay Scholarship|Bold.org|$25,000|1||https://bold.org/scholarships/the-be-bold-no-essay-scholarship/|A|Drawing. Expect marketing email, so use a separate address.
sallie2k|Every month|Sallie $2,000 No Essay Scholarship|Sallie|$2,000|1||https://www.sallie.com/scholarships/no-essay|A|Drawing.
owl|Every month|No Essay Scholarship|ScholarshipOwl|Varies|1||https://scholarshipowl.com|A|Drawing. It's free to enter, so skip the paid plan.
appily|Every month|Easy Money Scholarship|Appily|$1,000|1||https://www.appily.com/scholarships/easy-money-scholarship|A|Drawing. Used to be called Cappex.
nitro|Every month|Nitro Scholarship|Nitro College|$2,000|1||https://www.nitrocollege.com/nitro-scholarship|A|Drawing.
unigo10|2026-12-31!|$10K Scholarship|Unigo|$10,000|1||https://www.unigo.com/scholarships/our-scholarships|AE|250 words or less.
unigotop|2026-12-31|Top Ten List Scholarship|Unigo|$1,500|1||https://www.unigo.com/scholarships/our-scholarships|AE|Make a top ten list of why you should get it.
unigodream|2027-01-31|I Have a Dream Scholarship|Unigo|$1,500|1||https://www.unigo.com/scholarships/our-scholarships|AE|250 words or less.
unigosweet|2027-02-28!|Sweet and Simple Scholarship|Unigo|$1,500|1||https://www.unigo.com/scholarships/our-scholarships|AE|250 words or less.
unigosuper|2027-03-31!|Superpower Scholarship|Unigo|$2,500|1||https://www.unigo.com/scholarships/our-scholarships|AE|Which superhero or villain would you swap with for a day, and why?
unigoedu|2027-04-30|All About Education Scholarship|Unigo|$3,000|1||https://www.unigo.com/scholarships/our-scholarships|AE|250 words or less.
unigofifth|2027-05-31|Fifth Month Scholarship|Unigo|$1,500|1||https://www.unigo.com/scholarships/our-scholarships|AE|250 words or less.
unigodo|2027-06-30|Do-Over Scholarship|Unigo|$1,500|1||https://www.unigo.com/scholarships/our-scholarships|AE|250 words or less.
unigoflavor|2027-07-31|Flavor of the Month Scholarship|Unigo|$1,500|1||https://www.unigo.com/scholarships/our-scholarships|AE|What ice cream flavor would you be, and why?
unigolaugh|2027-08-31|Make Me Laugh Scholarship|Unigo|$1,500|1||https://www.unigo.com/scholarships/our-scholarships|AE|Tell a funny true story in 250 words.
gkt|2026-12-31|Gen and Kelly Tanabe Scholarship|Gen and Kelly Tanabe|$1,000|1||https://www.gkscholarship.com|AE|Short statement on why you deserve it. Closes Dec 31 and July 31.
jumpstart|04|College JumpStart Scholarship|College JumpStart|Up to $1,000|1||https://www.jumpstart-scholarship.net|AE|250 words. No GPA or income rule.
abbott|06|Abbott and Fenner Scholarship|Abbott and Fenner Business Consultants|Up to $1,000|1||https://www.abbottandfenner.com/scholarships.php|AE|500 to 1,000 words.
drpepper|10+|Dr Pepper Tuition Giveaway|Dr Pepper|$2,500 to $100,000|2||https://www.drpeppertuition.com|EV|For ages 18 to 24, so this one's for freshman year.
gatestem|09+|Generation Google Scholarship|Google|Varies|3|f:cs/game/cyber|https://buildyourfuture.withgoogle.com/scholarships|ATERW|For college students, so save it for freshman year.
st-al|Check state site|Alabama Student Assistance Program|AL state aid|Up to $5,000|1|s:AL|https://ache.edu|F|
st-ak|Check state site|Alaska Performance Scholarship|AK state aid|Up to $7,000 a year|1|g2.5 s:AK|https://acpe.alaska.gov|F|Depends on GPA, courses and test or career scores.
st-az|Check state site|Arizona Promise Program|AZ state aid|Full tuition at state universities|1|g2.5 need s:AZ|https://www.azregents.edu|F|For Pell-eligible students at ASU, NAU or UA.
st-ar|Check state site|Arkansas Academic Challenge|AR state aid|$1,000 to $5,000 a year|1|s:AR|https://sams.adhe.edu|F|Uses your ACT score instead of GPA.
st-ca|2027-03-02|Cal Grant|CA state aid|Up to full UC or CSU tuition|1|g2.0 need s:CA|https://www.csac.ca.gov|F|Your school also has to send in your GPA by the deadline.
st-co|Check state site|Colorado Student Grant and state aid|CO state aid|Varies|1|need s:CO|https://cdhe.colorado.gov|F|Also sign up for the College Opportunity Fund.
st-ct|Check state site|Roberta B. Willis Scholarship|CT state aid|Up to $5,250 a year|1|need s:CT|https://portal.ct.gov/ohe|F|The merit half needs strong grades. The need half doesn't.
st-de|Check state site|Delaware SEED and Inspire Scholarships|DE state aid|Full tuition at Delaware Tech or up to 4 years at DSU|1|g2.5 s:DE|https://www.delawarestudentsuccess.org|F|SEED covers Delaware Tech and UD's associate program.
st-dc|Check state site|DC Tuition Assistance Grant (DCTAG)|DC state aid|Up to $10,000+ a year|1|s:DC|https://osse.dc.gov|F|For DC residents going to public colleges anywhere in the US.
st-fl|Check state site|Florida Bright Futures|FL state aid|75% to 100% of public tuition|1|g3.0 s:FL|https://www.floridastudentfinancialaidsg.org|F|Weighted GPA, plus test scores and service or work hours. There's also a career version for trades.
st-ga|Check state site|Georgia HOPE Programs|GA state aid|Most public tuition|1|s:GA|https://www.gafutures.org|F|HOPE Scholarship takes a 3.0. HOPE Grant for certificates and diplomas doesn't have a high school GPA rule.
st-hi|Check state site|Hawaii Promise Program|HI state aid|Community college tuition|1|need s:HI|https://www.hawaii.edu/hawaiipromise|F|
st-id|Check state site|Idaho LAUNCH and Opportunity Scholarship|ID state aid|Up to $8,000|1|s:ID|https://nextsteps.idaho.gov|F|LAUNCH pays for training and degrees in in-demand careers.
st-il|Check state site|Illinois MAP Grant|IL state aid|Up to about $8,000 a year|1|need s:IL|https://www.isac.org|F|First come, first served, so file the FAFSA now.
st-in|2027-04-15|Frank O'Bannon Grant and 21st Century Scholars|IN state aid|Varies, up to full tuition|1|need s:IN|https://www.in.gov/che|F|21st Century Scholars had to be enrolled in middle school.
st-ia|2027-07-01|Iowa Tuition Grant and Last-Dollar Scholarship|IA state aid|Varies|1|s:IA|https://educate.iowa.gov|F|Last-Dollar covers community college programs in high-demand fields.
st-ks|2027-04-01|Kansas state scholarships and Promise Act|KS state aid|Varies|1|s:KS|https://www.kansasregents.org|F|Promise covers two-year programs in high-need fields if you stay and work in Kansas.
st-ky|Check state site|KEES and College Access Program|KY state aid|Varies|1|g2.5 s:KY|https://www.kheaa.com|F|KEES pays you for each year of high school with a 2.5 or higher, automatically.
st-la|Check state site|TOPS|LA state aid|Up to full public tuition|1|g2.5 s:LA|https://mylosfa.la.gov|F|Core-course GPA plus an ACT score. TOPS Tech is the version for trades.
st-me|Check state site|Maine State Grant|ME state aid|Up to $2,500|1|need s:ME|https://www.famemaine.com|F|
st-md|Check state site|Howard P. Rawlings Educational Excellence Awards|MD state aid|Up to about $20,000 a year|1|need s:MD|https://mhec.maryland.gov|F|Guaranteed Access needs a 2.5 GPA. Closes around March 1.
st-ma|2027-05-01|MASSGrant and MassEducate|MA state aid|Varies|1|s:MA|https://www.mass.edu/osfa|F|MassEducate makes community college free for residents.
st-mi|Check state site|Michigan Achievement Scholarship|MI state aid|Up to $5,500 a year|1|s:MI|https://www.michigan.gov/mistudentaid|F|For Michigan high school grads who file the FAFSA.
st-mn|Check state site|Minnesota State Grant and North Star Promise|MN state aid|Up to full tuition|1|need s:MN|https://www.ohe.state.mn.us|F|
st-ms|Check state site|Mississippi MTAG, MESG and HELP|MS state aid|$500 to full tuition|1|g2.5 s:MS|https://www.msfinancialaid.org|F|MTAG takes a 2.5 GPA and a 15 ACT. HELP is need-based.
st-mt|Check state site|Montana state scholarships|MT state aid|Varies|1|s:MT|https://www.reachhighermontana.org|F|The Montana University System lists its own awards.
st-ne|Check state site|Nebraska Opportunity Grant|NE state aid|Varies|1|need s:NE|https://ccpe.nebraska.gov|F|Your college hands it out from the FAFSA.
st-nv|Check state site|Millennium Scholarship, Nevada Promise and Silver State Grant|NV state aid|Up to $10,000 total|1|s:NV|https://www.nevadatreasurer.gov|F|Millennium takes a 3.25 GPA or a 21 ACT. Promise has no GPA rule but has fall and winter steps.
st-nh|Check state site|Governor's Scholarship|NH state aid|Up to $2,000 a year|1|need s:NH|https://www.nhcf.org|F|The NH Charitable Foundation runs many others too.
st-nj|Check state site|New Jersey TAG and CCOG|NJ state aid|Up to full tuition|1|need s:NJ|https://www.hesaa.org|F|CCOG makes community college free under an income limit.
st-nm|Check state site|New Mexico Opportunity and Lottery Scholarships|NM state aid|Full public tuition|1|s:NM|https://hed.nm.gov|F|
st-ny|Check state site|New York TAP and Excelsior|NY state aid|TAP up to $5,665, or free SUNY/CUNY tuition|1|need s:NY|https://www.hesc.ny.gov|F|Excelsior has its own application window.
st-nc|2027-06-01|Next NC Scholarship|NC state aid|$3,000 to $5,000+ a year|1|need s:NC|https://www.cfnc.org|F|
st-nd|Check state site|North Dakota Academic and CTE Scholarships|ND state aid|Up to $6,000|1|g3.0 s:ND|https://ndus.edu|F|
st-oh|Check state site|Ohio College Opportunity Grant and Choose Ohio First|OH state aid|Varies|1|s:OH|https://highered.ohio.gov|F|Choose Ohio First is for STEM majors and runs through each college.
st-ok|Check state site|Oklahoma Tuition Aid Grant and Oklahoma's Promise|OK state aid|Varies|1|need s:OK|https://www.okcollegestart.org|F|Promise had to be started by 11th grade.
st-or|Check state site|Oregon Opportunity Grant, Promise and OSAC Scholarships|OR state aid|Varies|1|s:OR|https://oregonstudentaid.gov|F|The OSAC app covers 600+ scholarships in one form. Promise is for community college with a 2.0 GPA.
st-pa|2027-05-01|Pennsylvania State Grant|PA state aid|Up to about $5,750|1|need s:PA|https://www.pheaa.org|F|
st-ri|Check state site|Rhode Island Promise and Hope Scholarship|RI state aid|Free CCRI tuition|1|s:RI|https://ccri.edu/ripromise|F|You have to start right after high school.
st-sc|Check state site|South Carolina LIFE, HOPE and Lottery Tuition|SC state aid|Up to $5,000+ a year|1|s:SC|https://che.sc.gov|F|LIFE and HOPE need a 3.0. Lottery Tuition Assistance covers two-year colleges.
st-sd|Check state site|South Dakota Opportunity Scholarship|SD state aid|$7,500 over four years|1|s:SD|https://www.sdos.sdbor.edu|F|Needs certain courses and an ACT score.
st-tn|Check state site|Tennessee HOPE and Tennessee Promise|TN state aid|Up to $5,700 a year|1|s:TN|https://www.tn.gov/collegepays|F|HOPE takes a 3.0 or a 21 ACT. Promise has a fall sign-up for seniors.
st-tx|2027-01-15|TEXAS Grant|TX state aid|Varies by college|1|need s:TX|https://www.highered.texas.gov|F|Runs out, so hit the priority date.
st-ut|2027-03-19|Utah Opportunity Scholarship|UT state aid|Varies|1|g3.3 s:UT|https://ushe.edu/state-scholarships-aid/opportunity-scholarship/|F|Needs three advanced courses. Priority date is Feb 5.
st-vt|Check state site|Vermont Grant and VSAC Scholarships|VT state aid|Varies|1|s:VT|https://www.vsac.org|F|One VSAC form covers 100+ scholarships, and it closes in winter.
st-va|Check state site|Virginia Commonwealth Award and VTAG|VA state aid|Varies|1|s:VA|https://www.schev.edu|F|VTAG gives residents money at private Virginia colleges.
st-wa|Check state site|Washington College Grant|WA state aid|Up to full public tuition|1|need s:WA|https://wsac.wa.gov|F|Also look at the Washington State Opportunity Scholarship for STEM (2.75 GPA).
st-wv|Check state site|PROMISE Scholarship and Higher Education Grant|WV state aid|Up to $5,500+ a year|1|s:WV|https://www.cfwv.com|F|PROMISE needs a 3.0 and test scores. The grant is need-based.
st-wi|Check state site|Wisconsin Grant|WI state aid|Varies|1|need s:WI|https://heab.state.wi.us|F|File the FAFSA early because it runs out.
st-wy|Check state site|Hathaway Scholarship|WY state aid|Up to $1,680+ a semester|1|g2.5 s:WY|https://hathawayscholarship.org|F|Needs an ACT or WorkKeys score and certain courses.
st-mo1|2027-04-01|Access Missouri Grant|MO state aid|Up to about $3,000 a year|1|need s:MO|https://dhewd.mo.gov/ppc/grants-scholarships|F|No separate application. The FAFSA is due Feb 1 for priority and April 1 at the latest.
st-mo2|Before you graduate|Missouri A+ Scholarship|MO state aid|Community college or tech school tuition|2|g2.5 s:MO|https://dhewd.mo.gov/ppc/grants-scholarships|FSP|Needs an A+ high school, a 2.5 GPA, 95% attendance and 50 hours of tutoring or mentoring. See your counselor now about your hours.
st-mo3|Test scores by spring|Missouri Bright Flight|MO state aid|Up to about $3,000 a year|1|s:MO|https://dhewd.mo.gov/ppc/grants-scholarships/bright-flight|S|For ACT or SAT scores in the top 5% in Missouri. No application.
pmaef|2027-01-31!|PMA Educational Foundation Scholarships|Precision Metalforming Association|$500 to $3,000|2|f:mfg/mech/trades/elec|https://www.pma.org|AER|For seniors heading into manufacturing, engineering, robotics or automation. Personal statement of 250 to 500 words. A listing puts the GPA minimum at 2.0.||2026-12-29
dowcsa|2027-01-31|Cyber Service Academy Scholarship|US Department of War|Varies|3|f:cs/cyber|https://iseai.gmu.edu/initiatives/cyber-service-academy/|ATER|You apply through a participating college, and you owe government work after. Check your college's own cutoff, which can be earlier.||2026-12-29
umsa|2027-02-28|UMSA Foundation Scholarship|UMSA Foundation|Varies|2|f:cyber/cs|https://umsa-security.org/foundation/umsa-scholarship-program/|AE|Open to seniors and college students going into security.||2026-12-29
p66|04|Phillips 66 Community STEM Scholarship|Phillips 66|$1,500 to $5,500|2|g2.5 bgc|https://www.phillips66.com|ATE|For Boys and Girls Club members, with STEM students preferred. Only eligible clubs count.||2026-12-29
afceamd|2027-01-20!|AFCEA Central Maryland STEM Scholarships|AFCEA Central Maryland|Varies|2|s:MD|https://centralmd.afceachapters.org/stem-scholarships|ATER|For seniors graduating in spring 2027.||2026-12-29
mspew|02|MSPE Western Chapter Scholarship|Missouri Society of Professional Engineers|$3,000|2|g3.0 s:MO f:mech/elec/civil/aero/chem/energy/cs/mfg|https://www.mspe.org|ATES|Has asked for a 29 math and 25 English ACT. Listings give Feb 28 or March 31, so aim for February.||2026-12-29
agcmo|Check site|AGC of Missouri Education Foundation Scholarship|AGC of Missouri|Varies|2|s:MO f:civil/trades|https://www.agcmo.org|ATE|For students who want a construction career.||2026-12-29
moflower|2027-03-01!|Missouri Mayflower Society Scholarships|Missouri Mayflower Society|$500 to $1,500|2|s:MO|https://momayflower.org/scholarships/|AE|Three awards for seniors graduating in 2027. Check whether you need a family connection.||2026-12-29
mofair|2027-01-15|Youth in Agriculture Scholarship|Missouri State Fair Foundation|Varies|2|ffa/fourh s:MO|https://www.mostatefair.com|ATE|Turned in by email.|Have you shown at the Missouri State Fair through FFA or 4-H?|2026-12-29
msep|Rolling|Midwest Student Exchange tuition discount|Midwestern Higher Education Compact|Out-of-state tuition capped at 150% of in-state|1|s:IN,KS,MN,MO,NE,ND,OH,WI|https://msep.mhec.org|A|Cuts tuition at participating colleges in the other member states. Ask each college if your major counts.||2026-12-29
c-mst|Rolling|Missouri S&T Groundbreaker Scholarship|Missouri S&T|$1,500 to $10,000 a year|1|g3.0 s:MO c:MO|https://sfs.mst.edu/financialaid/typesofaid/scholarships/freshmen/automaticscholarships/merit-based/missouri/|AT|Automatic if you get in, and a weighted GPA counts. Big engineering school, so a great fit. You need a 3.0 in college to keep it.||2026-12-29
c-semo|Rolling|SEMO Copper Dome Scholarship|Southeast Missouri State|$500 to $5,000 a year|1|g2.9 c:MO|https://semo.edu/student-support/financial-services/financial-aid/se-scholarships|AT|No separate application. A 2.9 gets $500 and a 3.1 gets $2,500, so a small GPA bump really pays.||2026-12-29
c-ucm|Rolling|UCM Red and Black Scholarship|University of Central Missouri|$2,000 to $4,000 a year|1|g3.25 c:MO|https://www.ucmo.edu/future-students/financing-your-education/scholarships/undergraduate-scholarships/future-freshman-scholarships/red-and-black/|AT|Automatic. They use your weighted or unweighted GPA, whichever is higher.||2026-12-29
c-ucmmule|Rolling|UCM Mule Grant|University of Central Missouri|Rest of tuition and general fees|1|need s:MO c:MO|https://www.ucmo.edu/future-students/financing-your-education/scholarships/undergraduate-scholarships/future-freshman-scholarships/|AF|Covers what's left after your other aid. Check who qualifies.||2026-12-29
c-griff|Rolling|Griffon Guarantee Scholarship|Missouri Western State|Varies|1|g2.5 c:MO|https://www.missouriwestern.edu/finaid/griff-guarantee/|AT|No test scores needed. You only need a 2.0 in college to keep it.||2026-12-29
c-blackgold|Rolling|Black and Gold Freshman Scholarship|Missouri Western State|Varies|1|c:MO|https://www.missouriwestern.edu/finaid/black-gold-scholarship-freshmen/|AT|You qualify with a 2.5 GPA, or a 20 ACT, or an A+ stamp on your transcript.||2026-12-29
c-moso|Rolling|MOSO Merit Scholarship|Missouri Southern State|Varies|1|c:MO|https://www.mssu.edu/student-affairs/financial-aid/scholarships/moso-merit.php|ATS|Automatic, based on GPA and ACT score.||2026-12-29
c-nwmerit|Rolling|Northwest Freshman Merit Scholarships|Northwest Missouri State|$1,000 to $10,000 a year|1|c:MO|https://www.nwmissouri.edu/finaid/aid/scholarships/freshman.htm|ATS|They use a chart of GPA and test scores. Look yourself up on the page.||2026-12-29
c-nwaplus|Rolling|Northwest A+ Scholarship|Northwest Missouri State|$1,500|1|g3.25 s:MO c:MO|https://www.nwmissouri.edu/finaid/aid/scholarships/freshman.htm|AT||Is your high school A+ designated?|2026-12-29
c-nwdual|Rolling|Northwest Dual Credit Scholarship|Northwest Missouri State|$1,500 a year|1|c:MO|https://www.nwmissouri.edu/media/news/2026/09/04dualcreditscholarship.htm|AT|New for fall 2027. You have to live on campus.|Do you have 3+ dual credit hours with a 3.0 in them?|2026-12-29
c-msuaccess|Check site|Missouri State Access Program Scholarships|Missouri State University|$2,000 to $4,000 a year|2|g2.5 c:MO|https://www.missouristate.edu/FinancialAid/Scholarships/access-scholarships.htm|ATE|Built for a 2.5 and up. Their first deadline was Dec 1, so call and ask what's still open.||2026-12-29
c-umsl|Rolling|UMSL Freshman Merit Scholarship|University of Missouri-St. Louis|$2,000 to $6,000 a year|1|c:MO|https://www.umsl.edu/sfs/scholarships-grants/freshman-merit.html|AT|Check their page for this year's GPA cutoffs. You need a 3.0 in college to keep it.||2026-12-29
c-siue|Rolling|SIUE Cougar Pride Scholarship|Southern Illinois University Edwardsville|$2,000 to $4,000|1|g3.0 c:IL|https://www.siue.edu/financial-aid/scholarships/|AT|Amounts are from the 2026-27 chart. Has an engineering school just across the river from St. Louis.||2026-12-29
c-truman|Rolling|TruMerit Scholarship|Truman State University|Varies|1|c:MO|https://www.truman.edu/admission-cost/cost-aid/scholarships/|ATS|Automatic, based on GPA and test scores.||2026-12-29
c-ranken|06|Ranken Technical College Scholarships|Ranken Technical College|Varies|2|s:MO f:trades/mfg/elec c:MO|https://ranken.edu/tuition-and-financial-aid/available-scholarships/|ATE|Forms come out April 1, and past ones were due June 1.||2026-12-29
nfpaflu|2027-02-01|NFPA Fluid Power Scholarship|National Fluid Power Association|$2,500|2|f:mech/mfg/elec|https://www.nfpa.com|ATER|For hydraulics and pneumatics careers.||2026-12-29
seff|2027-02-28!|Shared Energy Future Foundation STEM Scholarships|Shared Energy Future Foundation|$1,500|2|f:energy/env/elec/mech/other/civil/chem|https://www.sharedenergy.org/news/2025-2026-scholarship-applications-open|ATE|15 awards for high school seniors. Check which areas are eligible.||2026-12-29
lift|Check site|LIFT Education Foundation Scholarships|LIFT|Varies|2|f:mfg/mech/trades|https://lift.technology|ATE|25 awards a year for seniors entering advanced manufacturing programs.||2026-12-29
acssch|2027-03-02|ACS Scholars Program|American Chemical Society|$1,000 to $5,000|2|f:chem/env/bio|https://www.acs.org|ATER|For seniors and college students in chemistry-related majors. Check this year's rules and GPA minimum.||2026-12-29
artba|2027-04-17|Lanford Family Highway Worker Memorial Scholarship|ARTBA Foundation|$5,000|2|workhurt|https://www.artba.org|AEP||Was a parent killed or permanently disabled in a road construction zone?|2026-12-29
nichebig|Check site|Niche $50,000 No Essay Scholarship|Niche|$50,000|1||https://www.niche.com/colleges/scholarships/no-essay-scholarship/|A|Drawing. Takes a couple of minutes.||2026-12-29
ascent|Every month|Ascent monthly scholarship drawing|Ascent|$1,000|1||https://www.ascentfunding.com/scholarships/|A|Drawing. They also sell student loans, so ignore the loan offers.||2026-12-29
cxpress|Check site|CollegeXpress Scholarship|CollegeXpress|Varies|1||https://www.collegexpress.com|A|Drawing.||2026-12-29
fes|2027-02-15|Florida Engineering Society High School Scholarship|Florida Engineering Society|$3,000|2|s:FL f:mech/elec/civil/aero/chem/energy|https://www.fleng.org|ATES|Check this year's GPA and test score rules.||2026-12-29
rrvtma|Check site|RRVTMA Manufacturing Scholarships|Rock River Valley Tooling and Machining Association|$2,500|2|s:IL,WI f:mfg/mech|https://rrvtma.com/scholarships/|ATE|Two awards for 2027 seniors in certain counties near Rockford.||2026-12-29
pave|2027-02-28|PAVE Essay Contest|PAVE|$3,500|2|s:MI|https://pavecampaign.org|E|Essay contest for Michigan students.||2026-12-29
ashe|Check site|ASHE Section Scholarships|American Society of Highway Engineers|Up to $2,500|2|s:PA f:civil|https://ashe.pro|ATE|Harrisburg and East Penn sections run their own, by county.||2026-12-29
nywea|2027-02-28!|NYWEA Scholarships|New York Water Environment Association|Varies|2|s:NY f:env/civil/chem/bio|https://nywea.org/scholarships/|ATER|Over $50,000 total planned for 2027. Closes 11:59pm.||2026-12-29
geicc|2027-02-28!|Get Into Energy Georgia Scholarship|Georgia Energy and Industrial Construction Consortium|$2,000|2|s:GA f:energy/elec/mech/trades/civil/mfg|https://getintoenergyga.com/initiatives-and-programs/scholarships/|ATE|20 awards for seniors going into energy careers.||2026-12-29
wvwea|2027-04-12|WVWEA Scholarship|West Virginia Water Environment Association|$2,500|2|s:WV f:env/civil/chem|https://www.wvwea.org|ATE|Two awards.||2026-12-29
miltrade|2027-04-23!|Skilled Trades Scholarship|American Legion Department of Michigan|$1,000|2|s:MI f:trades/mfg/elec|https://michiganlegion.org|AE|Ages 17 to 21, for trade programs or two-year degrees.||2026-12-29
geneva|2027-07-01|Geneva Rock Scholarship|Geneva Rock|Varies|2|s:UT f:civil/trades|https://genevarock.com|AE|For construction careers.||2026-12-29
swegg|2027-04-09!|SWE Golden Gate Section Scholarship|Society of Women Engineers Golden Gate|$1,000 to $2,000|2|woman s:CA f:mech/elec/civil/aero/chem/cs/mfg/energy|https://ggs.swe.org/scholarship-information/|ATER|For Bay Area seniors starting college in fall 2027.||2026-12-29
u-uah|Rolling|University of Alabama in Huntsville freshman scholarships|University of Alabama in Huntsville|Varies|1|c:AL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uah.edu|AT|||2026-12-29
u-southalabama|Rolling|University of South Alabama freshman scholarships|University of South Alabama|Varies|1|c:AL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.southalabama.edu|AT|||2026-12-29
u-uab|Rolling|UAB freshman scholarships|UAB|Varies|1|c:AL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uab.edu|AT|||2026-12-29
u-aamu|Rolling|Alabama A&M freshman scholarships|Alabama A&M|Varies|1|c:AL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.aamu.edu|AT|||2026-12-29
u-tuskegee|Rolling|Tuskegee University freshman scholarships|Tuskegee University|Varies|1|c:AL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.tuskegee.edu|AT|||2026-12-29
u-atu|Rolling|Arkansas Tech freshman scholarships|Arkansas Tech|Varies|1|c:AR f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.atu.edu|AT|||2026-12-29
u-astate|Rolling|Arkansas State freshman scholarships|Arkansas State|Varies|1|c:AR f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.astate.edu|AT|||2026-12-29
u-ualr|Rolling|UA Little Rock freshman scholarships|UA Little Rock|Varies|1|c:AR f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ualr.edu|AT|||2026-12-29
u-harding|Rolling|Harding University freshman scholarships|Harding University|Varies|1|c:AR f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.harding.edu|AT|||2026-12-29
u-jbu|Rolling|John Brown University freshman scholarships|John Brown University|Varies|1|c:AR f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.jbu.edu|AT|||2026-12-29
u-nau|Rolling|Northern Arizona University freshman scholarships|Northern Arizona University|Varies|1|c:AZ f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.nau.edu|AT|||2026-12-29
u-gcu|Rolling|Grand Canyon University freshman scholarships|Grand Canyon University|Varies|1|c:AZ f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.gcu.edu|AT|||2026-12-29
u-prescotterau|Rolling|Embry-Riddle Prescott freshman scholarships|Embry-Riddle Prescott|Varies|1|c:AZ f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.prescott.erau.edu|AT|||2026-12-29
u-csupueblo|Rolling|CSU Pueblo freshman scholarships|CSU Pueblo|Varies|1|c:CO f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.csupueblo.edu|AT|||2026-12-29
u-coloradomesa|Rolling|Colorado Mesa University freshman scholarships|Colorado Mesa University|Varies|1|c:CO f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.coloradomesa.edu|AT|||2026-12-29
u-msudenver|Rolling|MSU Denver freshman scholarships|MSU Denver|Varies|1|c:CO f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.msudenver.edu|AT|||2026-12-29
u-uccs|Rolling|UCCS freshman scholarships|UCCS|Varies|1|c:CO f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uccs.edu|AT|||2026-12-29
u-newhaven|Rolling|University of New Haven freshman scholarships|University of New Haven|Varies|1|c:CT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.newhaven.edu|AT|||2026-12-29
u-ccsu|Rolling|Central Connecticut State freshman scholarships|Central Connecticut State|Varies|1|c:CT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ccsu.edu|AT|||2026-12-29
u-hartford|Rolling|University of Hartford freshman scholarships|University of Hartford|Varies|1|c:CT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.hartford.edu|AT|||2026-12-29
u-fit|Rolling|Florida Tech freshman scholarships|Florida Tech|Varies|1|c:FL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.fit.edu|AT|||2026-12-29
u-daytonabeacherau|Rolling|Embry-Riddle Daytona Beach freshman scholarships|Embry-Riddle Daytona Beach|Varies|1|c:FL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.daytonabeach.erau.edu|AT|||2026-12-29
u-unf|Rolling|University of North Florida freshman scholarships|University of North Florida|Varies|1|c:FL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.unf.edu|AT|||2026-12-29
u-uwf|Rolling|University of West Florida freshman scholarships|University of West Florida|Varies|1|c:FL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uwf.edu|AT|||2026-12-29
u-kennesaw|Rolling|Kennesaw State freshman scholarships|Kennesaw State|Varies|1|c:GA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.kennesaw.edu|AT|||2026-12-29
u-georgiasouthern|Rolling|Georgia Southern freshman scholarships|Georgia Southern|Varies|1|c:GA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.georgiasouthern.edu|AT|||2026-12-29
u-iastate|Rolling|Iowa State freshman scholarships|Iowa State|Varies|1|c:IA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.iastate.edu|AT|||2026-12-29
u-dordt|Rolling|Dordt University freshman scholarships|Dordt University|Varies|1|c:IA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.dordt.edu|AT|||2026-12-29
u-sau|Rolling|St. Ambrose University freshman scholarships|St. Ambrose University|Varies|1|c:IA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.sau.edu|AT|||2026-12-29
u-isu|Rolling|Idaho State freshman scholarships|Idaho State|Varies|1|c:ID f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.isu.edu|AT|||2026-12-29
u-boisestate|Rolling|Boise State freshman scholarships|Boise State|Varies|1|c:ID f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.boisestate.edu|AT|||2026-12-29
u-uidaho|Rolling|University of Idaho freshman scholarships|University of Idaho|Varies|1|c:ID f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uidaho.edu|AT|||2026-12-29
u-siu|Rolling|SIU Carbondale freshman scholarships|SIU Carbondale|Varies|1|c:IL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.siu.edu|AT|||2026-12-29
u-bradley|Rolling|Bradley University freshman scholarships|Bradley University|Varies|1|c:IL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.bradley.edu|AT|||2026-12-29
u-niu|Rolling|Northern Illinois University freshman scholarships|Northern Illinois University|Varies|1|c:IL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.niu.edu|AT|||2026-12-29
u-wiu|Rolling|Western Illinois University freshman scholarships|Western Illinois University|Varies|1|c:IL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wiu.edu|AT|||2026-12-29
u-olivet|Rolling|Olivet Nazarene University freshman scholarships|Olivet Nazarene University|Varies|1|c:IL f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.olivet.edu|AT|||2026-12-29
u-trine|Rolling|Trine University freshman scholarships|Trine University|Varies|1|c:IN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.trine.edu|AT|||2026-12-29
u-indianatech|Rolling|Indiana Tech freshman scholarships|Indiana Tech|Varies|1|c:IN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.indianatech.edu|AT|||2026-12-29
u-evansville|Rolling|University of Evansville freshman scholarships|University of Evansville|Varies|1|c:IN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.evansville.edu|AT|||2026-12-29
u-usi|Rolling|University of Southern Indiana freshman scholarships|University of Southern Indiana|Varies|1|c:IN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.usi.edu|AT|||2026-12-29
u-pnw|Rolling|Purdue Northwest freshman scholarships|Purdue Northwest|Varies|1|c:IN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.pnw.edu|AT|||2026-12-29
u-pfw|Rolling|Purdue Fort Wayne freshman scholarships|Purdue Fort Wayne|Varies|1|c:IN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.pfw.edu|AT|||2026-12-29
u-valpo|Rolling|Valparaiso University freshman scholarships|Valparaiso University|Varies|1|c:IN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.valpo.edu|AT|||2026-12-29
u-wichita|Rolling|Wichita State freshman scholarships|Wichita State|Varies|1|c:KS f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wichita.edu|AT|||2026-12-29
u-pittstate|Rolling|Pittsburg State freshman scholarships|Pittsburg State|Varies|1|c:KS f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.pittstate.edu|AT|||2026-12-29
u-kstate|Rolling|Kansas State freshman scholarships|Kansas State|Varies|1|c:KS f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.k-state.edu|AT|||2026-12-29
u-ku|Rolling|University of Kansas freshman scholarships|University of Kansas|Varies|1|c:KS f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ku.edu|AT|||2026-12-29
u-wku|Rolling|Western Kentucky University freshman scholarships|Western Kentucky University|Varies|1|c:KY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wku.edu|AT|||2026-12-29
u-murraystate|Rolling|Murray State freshman scholarships|Murray State|Varies|1|c:KY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.murraystate.edu|AT|||2026-12-29
u-louisville|Rolling|University of Louisville freshman scholarships|University of Louisville|Varies|1|c:KY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.louisville.edu|AT|||2026-12-29
u-uky|Rolling|University of Kentucky freshman scholarships|University of Kentucky|Varies|1|c:KY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uky.edu|AT|||2026-12-29
u-latech|Rolling|Louisiana Tech freshman scholarships|Louisiana Tech|Varies|1|c:LA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.latech.edu|AT|||2026-12-29
u-louisiana|Rolling|UL Lafayette freshman scholarships|UL Lafayette|Varies|1|c:LA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.louisiana.edu|AT|||2026-12-29
u-mcneese|Rolling|McNeese State freshman scholarships|McNeese State|Varies|1|c:LA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.mcneese.edu|AT|||2026-12-29
u-uno|Rolling|University of New Orleans freshman scholarships|University of New Orleans|Varies|1|c:LA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uno.edu|AT|||2026-12-29
u-subr|Rolling|Southern University freshman scholarships|Southern University|Varies|1|c:LA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.subr.edu|AT|||2026-12-29
u-wit|Rolling|Wentworth Institute of Technology freshman scholarships|Wentworth Institute of Technology|Varies|1|c:MA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wit.edu|AT|||2026-12-29
u-wne|Rolling|Western New England University freshman scholarships|Western New England University|Varies|1|c:MA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wne.edu|AT|||2026-12-29
u-umassd|Rolling|UMass Dartmouth freshman scholarships|UMass Dartmouth|Varies|1|c:MA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.umassd.edu|AT|||2026-12-29
u-merrimack|Rolling|Merrimack College freshman scholarships|Merrimack College|Varies|1|c:MA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.merrimack.edu|AT|||2026-12-29
u-captechu|Rolling|Capitol Technology University freshman scholarships|Capitol Technology University|Varies|1|c:MD f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.captechu.edu|AT|||2026-12-29
u-morgan|Rolling|Morgan State freshman scholarships|Morgan State|Varies|1|c:MD f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.morgan.edu|AT|||2026-12-29
u-frostburg|Rolling|Frostburg State freshman scholarships|Frostburg State|Varies|1|c:MD f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.frostburg.edu|AT|||2026-12-29
u-umaine|Rolling|University of Maine freshman scholarships|University of Maine|Varies|1|c:ME f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.umaine.edu|AT|||2026-12-29
u-usmmaine|Rolling|University of Southern Maine freshman scholarships|University of Southern Maine|Varies|1|c:ME f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.usm.maine.edu|AT|||2026-12-29
u-ferris|Rolling|Ferris State freshman scholarships|Ferris State|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ferris.edu|AT|||2026-12-29
u-ltu|Rolling|Lawrence Tech freshman scholarships|Lawrence Tech|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ltu.edu|AT|||2026-12-29
u-kettering|Rolling|Kettering University freshman scholarships|Kettering University|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.kettering.edu|AT|||2026-12-29
u-wmich|Rolling|Western Michigan University freshman scholarships|Western Michigan University|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wmich.edu|AT|||2026-12-29
u-oakland|Rolling|Oakland University freshman scholarships|Oakland University|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.oakland.edu|AT|||2026-12-29
u-svsu|Rolling|Saginaw Valley State freshman scholarships|Saginaw Valley State|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.svsu.edu|AT|||2026-12-29
u-lssu|Rolling|Lake Superior State freshman scholarships|Lake Superior State|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.lssu.edu|AT|||2026-12-29
u-emich|Rolling|Eastern Michigan freshman scholarships|Eastern Michigan|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.emich.edu|AT|||2026-12-29
u-umflint|Rolling|UM-Flint freshman scholarships|UM-Flint|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.umflint.edu|AT|||2026-12-29
u-udmercy|Rolling|Detroit Mercy freshman scholarships|Detroit Mercy|Varies|1|c:MI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.udmercy.edu|AT|||2026-12-29
u-mnsu|Rolling|Minnesota State Mankato freshman scholarships|Minnesota State Mankato|Varies|1|c:MN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.mnsu.edu|AT|||2026-12-29
u-stcloudstate|Rolling|St. Cloud State freshman scholarships|St. Cloud State|Varies|1|c:MN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.stcloudstate.edu|AT|||2026-12-29
u-dumn|Rolling|UM Duluth freshman scholarships|UM Duluth|Varies|1|c:MN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.d.umn.edu|AT|||2026-12-29
u-winona|Rolling|Winona State freshman scholarships|Winona State|Varies|1|c:MN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.winona.edu|AT|||2026-12-29
u-umkc|Rolling|UMKC freshman scholarships|UMKC|Varies|1|c:MO f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.umkc.edu|AT|||2026-12-29
u-slu|Rolling|Saint Louis University freshman scholarships|Saint Louis University|Varies|1|c:MO f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.slu.edu|AT|||2026-12-29
u-rockhurst|Rolling|Rockhurst University freshman scholarships|Rockhurst University|Varies|1|c:MO f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.rockhurst.edu|AT|||2026-12-29
u-missouri|Rolling|Mizzou freshman scholarships|Mizzou|Varies|1|c:MO f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.missouri.edu|AT|||2026-12-29
u-msstate|Rolling|Mississippi State freshman scholarships|Mississippi State|Varies|1|c:MS f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.msstate.edu|AT|||2026-12-29
u-usm|Rolling|Southern Miss freshman scholarships|Southern Miss|Varies|1|c:MS f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.usm.edu|AT|||2026-12-29
u-jsums|Rolling|Jackson State freshman scholarships|Jackson State|Varies|1|c:MS f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.jsums.edu|AT|||2026-12-29
u-mtech|Rolling|Montana Tech freshman scholarships|Montana Tech|Varies|1|c:MT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.mtech.edu|AT|||2026-12-29
u-montana|Rolling|Montana State freshman scholarships|Montana State|Varies|1|c:MT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.montana.edu|AT|||2026-12-29
u-ncat|Rolling|NC A&T freshman scholarships|NC A&T|Varies|1|c:NC f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ncat.edu|AT|||2026-12-29
u-ecu|Rolling|East Carolina University freshman scholarships|East Carolina University|Varies|1|c:NC f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ecu.edu|AT|||2026-12-29
u-wcu|Rolling|Western Carolina University freshman scholarships|Western Carolina University|Varies|1|c:NC f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wcu.edu|AT|||2026-12-29
u-charlotte|Rolling|UNC Charlotte freshman scholarships|UNC Charlotte|Varies|1|c:NC f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.charlotte.edu|AT|||2026-12-29
u-ndsu|Rolling|North Dakota State freshman scholarships|North Dakota State|Varies|1|c:ND f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ndsu.edu|AT|||2026-12-29
u-und|Rolling|University of North Dakota freshman scholarships|University of North Dakota|Varies|1|c:ND f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.und.edu|AT|||2026-12-29
u-unl|Rolling|University of Nebraska-Lincoln freshman scholarships|University of Nebraska-Lincoln|Varies|1|c:NE f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.unl.edu|AT|||2026-12-29
u-unomaha|Rolling|University of Nebraska at Omaha freshman scholarships|University of Nebraska at Omaha|Varies|1|c:NE f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.unomaha.edu|AT|||2026-12-29
u-snhu|Rolling|Southern New Hampshire University freshman scholarships|Southern New Hampshire University|Varies|1|c:NH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.snhu.edu|AT|||2026-12-29
u-rowan|Rolling|Rowan University freshman scholarships|Rowan University|Varies|1|c:NJ f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.rowan.edu|AT|||2026-12-29
u-fdu|Rolling|Fairleigh Dickinson University freshman scholarships|Fairleigh Dickinson University|Varies|1|c:NJ f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.fdu.edu|AT|||2026-12-29
u-nmt|Rolling|New Mexico Tech freshman scholarships|New Mexico Tech|Varies|1|c:NM f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.nmt.edu|AT|||2026-12-29
u-nmsu|Rolling|New Mexico State freshman scholarships|New Mexico State|Varies|1|c:NM f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.nmsu.edu|AT|||2026-12-29
u-unm|Rolling|University of New Mexico freshman scholarships|University of New Mexico|Varies|1|c:NM f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.unm.edu|AT|||2026-12-29
u-unlv|Rolling|UNLV freshman scholarships|UNLV|Varies|1|c:NV f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.unlv.edu|AT|||2026-12-29
u-unr|Rolling|University of Nevada, Reno freshman scholarships|University of Nevada, Reno|Varies|1|c:NV f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.unr.edu|AT|||2026-12-29
u-alfred|Rolling|Alfred University freshman scholarships|Alfred University|Varies|1|c:NY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.alfred.edu|AT|||2026-12-29
u-sunypoly|Rolling|SUNY Poly freshman scholarships|SUNY Poly|Varies|1|c:NY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.sunypoly.edu|AT|||2026-12-29
u-canton|Rolling|SUNY Canton freshman scholarships|SUNY Canton|Varies|1|c:NY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.canton.edu|AT|||2026-12-29
u-farmingdale|Rolling|Farmingdale State freshman scholarships|Farmingdale State|Varies|1|c:NY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.farmingdale.edu|AT|||2026-12-29
u-hofstra|Rolling|Hofstra University freshman scholarships|Hofstra University|Varies|1|c:NY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.hofstra.edu|AT|||2026-12-29
u-nyit|Rolling|New York Tech freshman scholarships|New York Tech|Varies|1|c:NY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.nyit.edu|AT|||2026-12-29
u-clarkson|Rolling|Clarkson University freshman scholarships|Clarkson University|Varies|1|c:NY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.clarkson.edu|AT|||2026-12-29
u-utoledo|Rolling|University of Toledo freshman scholarships|University of Toledo|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.utoledo.edu|AT|||2026-12-29
u-uakron|Rolling|University of Akron freshman scholarships|University of Akron|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uakron.edu|AT|||2026-12-29
u-wright|Rolling|Wright State freshman scholarships|Wright State|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wright.edu|AT|||2026-12-29
u-csuohio|Rolling|Cleveland State freshman scholarships|Cleveland State|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.csuohio.edu|AT|||2026-12-29
u-ysu|Rolling|Youngstown State freshman scholarships|Youngstown State|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ysu.edu|AT|||2026-12-29
u-onu|Rolling|Ohio Northern University freshman scholarships|Ohio Northern University|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.onu.edu|AT|||2026-12-29
u-ohio|Rolling|Ohio University freshman scholarships|Ohio University|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ohio.edu|AT|||2026-12-29
u-kent|Rolling|Kent State freshman scholarships|Kent State|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.kent.edu|AT|||2026-12-29
u-cedarville|Rolling|Cedarville University freshman scholarships|Cedarville University|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.cedarville.edu|AT|||2026-12-29
u-miamioh|Rolling|Miami University freshman scholarships|Miami University|Varies|1|c:OH f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.miamioh.edu|AT|||2026-12-29
u-okstate|Rolling|Oklahoma State freshman scholarships|Oklahoma State|Varies|1|c:OK f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.okstate.edu|AT|||2026-12-29
u-uco|Rolling|University of Central Oklahoma freshman scholarships|University of Central Oklahoma|Varies|1|c:OK f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uco.edu|AT|||2026-12-29
u-oru|Rolling|Oral Roberts University freshman scholarships|Oral Roberts University|Varies|1|c:OK f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.oru.edu|AT|||2026-12-29
u-oc|Rolling|Oklahoma Christian University freshman scholarships|Oklahoma Christian University|Varies|1|c:OK f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.oc.edu|AT|||2026-12-29
u-oit|Rolling|Oregon Tech freshman scholarships|Oregon Tech|Varies|1|c:OR f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.oit.edu|AT|||2026-12-29
u-pdx|Rolling|Portland State freshman scholarships|Portland State|Varies|1|c:OR f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.pdx.edu|AT|||2026-12-29
u-georgefox|Rolling|George Fox University freshman scholarships|George Fox University|Varies|1|c:OR f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.georgefox.edu|AT|||2026-12-29
u-ycp|Rolling|York College of Pennsylvania freshman scholarships|York College of Pennsylvania|Varies|1|c:PA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ycp.edu|AT|||2026-12-29
u-gannon|Rolling|Gannon University freshman scholarships|Gannon University|Varies|1|c:PA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.gannon.edu|AT|||2026-12-29
u-widener|Rolling|Widener University freshman scholarships|Widener University|Varies|1|c:PA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.widener.edu|AT|||2026-12-29
u-rmu|Rolling|Robert Morris University freshman scholarships|Robert Morris University|Varies|1|c:PA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.rmu.edu|AT|||2026-12-29
u-wilkes|Rolling|Wilkes University freshman scholarships|Wilkes University|Varies|1|c:PA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wilkes.edu|AT|||2026-12-29
u-messiah|Rolling|Messiah University freshman scholarships|Messiah University|Varies|1|c:PA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.messiah.edu|AT|||2026-12-29
u-rwu|Rolling|Roger Williams University freshman scholarships|Roger Williams University|Varies|1|c:RI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.rwu.edu|AT|||2026-12-29
u-citadel|Rolling|The Citadel freshman scholarships|The Citadel|Varies|1|c:SC f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.citadel.edu|AT|||2026-12-29
u-sdsmt|Rolling|South Dakota Mines freshman scholarships|South Dakota Mines|Varies|1|c:SD f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.sdsmt.edu|AT|||2026-12-29
u-sdstate|Rolling|South Dakota State freshman scholarships|South Dakota State|Varies|1|c:SD f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.sdstate.edu|AT|||2026-12-29
u-tntech|Rolling|Tennessee Tech freshman scholarships|Tennessee Tech|Varies|1|c:TN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.tntech.edu|AT|||2026-12-29
u-utm|Rolling|UT Martin freshman scholarships|UT Martin|Varies|1|c:TN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.utm.edu|AT|||2026-12-29
u-utc|Rolling|UT Chattanooga freshman scholarships|UT Chattanooga|Varies|1|c:TN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.utc.edu|AT|||2026-12-29
u-mtsu|Rolling|Middle Tennessee State freshman scholarships|Middle Tennessee State|Varies|1|c:TN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.mtsu.edu|AT|||2026-12-29
u-memphis|Rolling|University of Memphis freshman scholarships|University of Memphis|Varies|1|c:TN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.memphis.edu|AT|||2026-12-29
u-lipscomb|Rolling|Lipscomb University freshman scholarships|Lipscomb University|Varies|1|c:TN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.lipscomb.edu|AT|||2026-12-29
u-cbu|Rolling|Christian Brothers University freshman scholarships|Christian Brothers University|Varies|1|c:TN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.cbu.edu|AT|||2026-12-29
u-tnstate|Rolling|Tennessee State freshman scholarships|Tennessee State|Varies|1|c:TN f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.tnstate.edu|AT|||2026-12-29
u-lamar|Rolling|Lamar University freshman scholarships|Lamar University|Varies|1|c:TX f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.lamar.edu|AT|||2026-12-29
u-tarleton|Rolling|Tarleton State freshman scholarships|Tarleton State|Varies|1|c:TX f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.tarleton.edu|AT|||2026-12-29
u-wtamu|Rolling|West Texas A&M freshman scholarships|West Texas A&M|Varies|1|c:TX f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wtamu.edu|AT|||2026-12-29
u-pvamu|Rolling|Prairie View A&M freshman scholarships|Prairie View A&M|Varies|1|c:TX f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.pvamu.edu|AT|||2026-12-29
u-letu|Rolling|LeTourneau University freshman scholarships|LeTourneau University|Varies|1|c:TX f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.letu.edu|AT|||2026-12-29
u-uttyler|Rolling|UT Tyler freshman scholarships|UT Tyler|Varies|1|c:TX f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uttyler.edu|AT|||2026-12-29
u-weber|Rolling|Weber State freshman scholarships|Weber State|Varies|1|c:UT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.weber.edu|AT|||2026-12-29
u-utahtech|Rolling|Utah Tech freshman scholarships|Utah Tech|Varies|1|c:UT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.utahtech.edu|AT|||2026-12-29
u-suu|Rolling|Southern Utah University freshman scholarships|Southern Utah University|Varies|1|c:UT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.suu.edu|AT|||2026-12-29
u-odu|Rolling|Old Dominion University freshman scholarships|Old Dominion University|Varies|1|c:VA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.odu.edu|AT|||2026-12-29
u-vcu|Rolling|VCU freshman scholarships|VCU|Varies|1|c:VA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.vcu.edu|AT|||2026-12-29
u-liberty|Rolling|Liberty University freshman scholarships|Liberty University|Varies|1|c:VA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.liberty.edu|AT|||2026-12-29
u-nsu|Rolling|Norfolk State freshman scholarships|Norfolk State|Varies|1|c:VA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.nsu.edu|AT|||2026-12-29
u-norwich|Rolling|Norwich University freshman scholarships|Norwich University|Varies|1|c:VT f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.norwich.edu|AT|||2026-12-29
u-ewu|Rolling|Eastern Washington University freshman scholarships|Eastern Washington University|Varies|1|c:WA f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.ewu.edu|AT|||2026-12-29
u-uwstout|Rolling|UW-Stout freshman scholarships|UW-Stout|Varies|1|c:WI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uwstout.edu|AT|||2026-12-29
u-uwplatt|Rolling|UW-Platteville freshman scholarships|UW-Platteville|Varies|1|c:WI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uwplatt.edu|AT|||2026-12-29
u-msoe|Rolling|Milwaukee School of Engineering freshman scholarships|Milwaukee School of Engineering|Varies|1|c:WI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.msoe.edu|AT|||2026-12-29
u-uwm|Rolling|UW-Milwaukee freshman scholarships|UW-Milwaukee|Varies|1|c:WI f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uwm.edu|AT|||2026-12-29
u-marshall|Rolling|Marshall University freshman scholarships|Marshall University|Varies|1|c:WV f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.marshall.edu|AT|||2026-12-29
u-wvutech|Rolling|WVU Tech freshman scholarships|WVU Tech|Varies|1|c:WV f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wvutech.edu|AT|||2026-12-29
u-fairmontstate|Rolling|Fairmont State freshman scholarships|Fairmont State|Varies|1|c:WV f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.fairmontstate.edu|AT|||2026-12-29
u-wvu|Rolling|West Virginia University freshman scholarships|West Virginia University|Varies|1|c:WV f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.wvu.edu|AT|||2026-12-29
u-uwyo|Rolling|University of Wyoming freshman scholarships|University of Wyoming|Varies|1|c:WY f:cs/mech/elec/mfg/civil/aero/chem/energy/env/math/bio/cyber/game/other|https://www.uwyo.edu|AT|||2026-12-29
u-lindenwood|Rolling|Lindenwood University freshman scholarships|Lindenwood University|Varies|1|c:MO f:cs/cyber/game/math/bio/other/env|https://www.lindenwood.edu|AT|||2026-12-29
u-maryville|Rolling|Maryville University freshman scholarships|Maryville University|Varies|1|c:MO f:cs/cyber/game/math/bio/other/env|https://www.maryville.edu|AT|||2026-12-29
u-webster|Rolling|Webster University freshman scholarships|Webster University|Varies|1|c:MO f:cs/cyber/game/math/bio/other/env|https://www.webster.edu|AT|||2026-12-29
u-ccis|Rolling|Columbia College freshman scholarships|Columbia College|Varies|1|c:MO f:cs/cyber/game/math/bio/other/env|https://www.ccis.edu|AT|||2026-12-29
u-lincolnu|Rolling|Lincoln University of Missouri freshman scholarships|Lincoln University of Missouri|Varies|1|c:MO f:cs/cyber/game/math/bio/other/env|https://www.lincolnu.edu|AT|||2026-12-29
u-mckendree|Rolling|McKendree University freshman scholarships|McKendree University|Varies|1|c:IL f:cs/cyber/game/math/bio/other/env|https://www.mckendree.edu|AT|||2026-12-29
u-lewisu|Rolling|Lewis University freshman scholarships|Lewis University|Varies|1|c:IL f:cs/cyber/game/math/bio/other/env|https://www.lewisu.edu|AT|||2026-12-29
u-eiu|Rolling|Eastern Illinois University freshman scholarships|Eastern Illinois University|Varies|1|c:IL f:cs/cyber/game/math/bio/other/env|https://www.eiu.edu|AT|||2026-12-29
u-fhsu|Rolling|Fort Hays State freshman scholarships|Fort Hays State|Varies|1|c:KS f:cs/cyber/game/math/bio/other/env|https://www.fhsu.edu|AT|||2026-12-29
u-emporia|Rolling|Emporia State freshman scholarships|Emporia State|Varies|1|c:KS f:cs/cyber/game/math/bio/other/env|https://www.emporia.edu|AT|||2026-12-29
u-uca|Rolling|University of Central Arkansas freshman scholarships|University of Central Arkansas|Varies|1|c:AR f:cs/cyber/game/math/bio/other/env|https://www.uca.edu|AT|||2026-12-29
u-dsu|Rolling|Dakota State freshman scholarships|Dakota State|Varies|1|c:SD f:cs/cyber/game/math/bio/other/env|https://www.dsu.edu|AT|||2026-12-29
u-nku|Rolling|Northern Kentucky University freshman scholarships|Northern Kentucky University|Varies|1|c:KY f:cs/cyber/game/math/bio/other/env|https://www.nku.edu|AT|||2026-12-29
u-eku|Rolling|Eastern Kentucky University freshman scholarships|Eastern Kentucky University|Varies|1|c:KY f:cs/cyber/game/math/bio/other/env|https://www.eku.edu|AT|||2026-12-29
u-uni|Rolling|University of Northern Iowa freshman scholarships|University of Northern Iowa|Varies|1|c:IA f:cs/cyber/game/math/bio/other/env|https://www.uni.edu|AT|||2026-12-29
u-unk|Rolling|University of Nebraska at Kearney freshman scholarships|University of Nebraska at Kearney|Varies|1|c:NE f:cs/cyber/game/math/bio/other/env|https://www.unk.edu|AT|||2026-12-29
u-wsc|Rolling|Wayne State College freshman scholarships|Wayne State College|Varies|1|c:NE f:cs/cyber/game/math/bio/other/env|https://www.wsc.edu|AT|||2026-12-29
u-statetechmo|Rolling|State Technical College of Missouri freshman scholarships|State Technical College of Missouri|Varies|1|c:MO f:trades/mfg/elec/mech/civil/cs/cyber/aero|https://www.statetechmo.edu|AT|||2026-12-29
u-osuit|Rolling|OSU Institute of Technology freshman scholarships|OSU Institute of Technology|Varies|1|c:OK f:trades/mfg/elec/mech/civil/cs/cyber/aero|https://www.osuit.edu|AT|||2026-12-29
u-pct|Rolling|Pennsylvania College of Technology freshman scholarships|Pennsylvania College of Technology|Varies|1|c:PA f:trades/mfg/elec/mech/civil/cs/cyber/aero|https://www.pct.edu|AT|||2026-12-29
u-neit|Rolling|New England Institute of Technology freshman scholarships|New England Institute of Technology|Varies|1|c:RI f:trades/mfg/elec/mech/civil/cs/cyber/aero|https://www.neit.edu|AT|||2026-12-29
u-dunwoody|Rolling|Dunwoody College of Technology freshman scholarships|Dunwoody College of Technology|Varies|1|c:MN f:trades/mfg/elec/mech/civil/cs/cyber/aero|https://www.dunwoody.edu|AT|||2026-12-29
u-vinu|Rolling|Vincennes University freshman scholarships|Vincennes University|Varies|1|c:IN f:trades/mfg/elec/mech/civil/cs/cyber/aero|https://www.vinu.edu|AT|||2026-12-29
u-alfredstate|Rolling|Alfred State freshman scholarships|Alfred State|Varies|1|c:NY f:trades/mfg/elec/mech/civil/cs/cyber/aero|https://www.alfredstate.edu|AT|||2026-12-29
`.trim().split('\n');
