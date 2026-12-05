/* UniVerse assistant v2 (DEMO). Rule-based and runs only in this browser: no external API, no language model.
   It answers from the site's own data (uv-data.js, uv-courses.js, the admission page facts below) and, if present,
   from this browser's saved planner and dashboard data. Arabic and English, never mixed. */
(function(){
var EN=document.documentElement.lang==='en';
var D=window.UV_DATA,C=window.UV_COURSES||[];
var RATE=2500,SVC=3500,MIN=80,APPFEE=1500;
var DATES=[
 ['open','1 نوفمبر 2026','Nov 1, 2026','فتح باب التقديم','Applications open'],
 ['deadline','15 ديسمبر 2026','Dec 15, 2026','آخر موعد للتقديم','Application deadline'],
 ['placement','20 ديسمبر 2026','Dec 20, 2026','اختبار تحديد المستوى (إنجليزي)','English placement test'],
 ['start','8 فبراير 2027','Feb 8, 2027','بداية الدراسة','Start of classes']];
var KW={
 cs:['علوم الحاسب','علوم الحاسوب','حاسبات','computer science','cs'],
 se:['هندسه البرمجيات','برمجيات','software','se'],
 ai:['ذكاء','الذكاء الاصطناعي','ai','artificial','تعلم الاله'],
 cy:['شبكات','سيبراني','الامن السيبراني','network','cyber','security','امن المعلومات'],
 ar:['معماري','العماره','architect','architecture'],
 ce:['مدني','civil','هندسه مدنيه']};
var INT={
 cs:[['برمج','كود','coding','code','algorithm','خوارزم','software','تطبيقات','apps','web','ويب','العاب','games'],['cs','se']],
 ai:[['ذكاء','بيانات','data','ai','تعلم الاله','machine','روبوت','robot'],['ai','cs']],
 sec:[['امن','اختراق','hack','cyber','سيبراني','شبكات','network'],['cy']],
 des:[['تصميم','رسم','design','draw','فن','art','عماره'],['ar']],
 bld:[['انشاء','مباني','بناء','construction','build','جسور','bridge','طرق','roads'],['ce','ar']]};
var DOCS=EN?['Original Thanaweya Amma certificate or equivalent (or an official temporary statement until the original is issued)','Copy of a valid national ID card','Recent birth certificate (issued within the last 3 months)','6 recent personal photos with a white background','Military-service status for male students (Form 2 Gond or proof of deferral)','Cultural attaché approval, for international students only']
 :['أصل شهادة الثانوية العامة أو ما يعادلها (أو مستخرج رسمي مؤقت لحين صدور الأصل)','صورة بطاقة الرقم القومي سارية','شهادة ميلاد حديثة (لا يتجاوز استخراجها 3 أشهر)','6 صور شخصية حديثة بخلفية بيضاء','موقف التجنيد للطلاب الذكور (نموذج 2 جند أو ما يثبت تأجيل التجنيد)','موافقة الملحق الثقافي، للطلاب الوافدين فقط'];
var STEPS=EN?[
 ['Create your admissions-portal account','Free, about 5 minutes. Register your email and national ID. You receive a confirmation message with a tracking number, keep it safe.'],
 ['Complete the application and upload documents','Personal details, program preferences in priority order, and the required documents as PDF or clear photos. You can save and return before the deadline.'],
 ['Pay the application fee','EGP 1,500, non-refundable. By bank card on the portal or in cash at the New Cairo campus. Proof of payment appears within minutes.'],
 ['Receive your decision and register','Review takes up to 5 working days; the decision arrives by SMS and email. Your university account is then created and you register for courses on UniVerse Portal.']]
 :[
 ['أنشئ حسابك على بوابة القبول','مجانًا وفي حدود 5 دقائق. سجّل بريدك الإلكتروني ورقمك القومي، وستصلك رسالة تأكيد برقم متابعة، احتفظ به.'],
 ['املأ الطلب وارفع مستنداتك','بياناتك الشخصية، والرغبات بترتيب الأولوية، والمستندات المطلوبة بصيغة PDF أو صور واضحة. يمكنك الحفظ والعودة قبل الموعد النهائي.'],
 ['سدّد رسوم التقديم','1,500 ج.م غير مستردة. بالبطاقة البنكية عبر البوابة أو نقدًا في مقر الجامعة بالقاهرة الجديدة. يظهر إثبات السداد خلال دقائق.'],
 ['استلم قرارك وسجّل مقرراتك','تستغرق المراجعة حتى 5 أيام عمل، ويصلك القرار برسالة نصية وبريد إلكتروني. بعدها يُنشأ حسابك الجامعي وتسجّل مقرراتك عبر UniVerse Portal.']];
var ST=EN?['Application submitted','Documents reviewed','Placement test','Admission decision','Fees paid']:['تقديم الطلب','مراجعة المستندات','اختبار القبول','قرار القبول','سداد المصروفات'];
var T=EN?{
 hi:function(n){return (n?'Hello '+n+'. ':'Hello. ')+'I am the UniVerse demo assistant. I answer from this site\'s own data: programs, fees, dates, scholarships, documents and course prerequisites. Ask in your own words, or pick a quick action.'},
 title:'UniVerse assistant',sub:'Runs in your browser',stat:'From the site data',
 sug:[['Which program fits me?','From your score and interests','Which program fits me?'],['Fees and scholarships','Term estimate and waivers','Fees'],['Admission dates','From opening to first day','Admission dates'],['Required documents','What to prepare first','Documents']],
 note:'Demo assistant: it follows fixed rules and answers only from the site data. It is not an AI model and does not send your questions anywhere.',
 about:'About this assistant',
 abt:'<p><b>What it is.</b> A rule-based demo that runs entirely in your browser. It matches keywords (tolerating small typos), remembers the conversation in this tab, and reads your saved planner and dashboard data on this device if you used them.</p><p><b>What it is not.</b> It is not a language model, it cannot reason beyond its rules, and it only knows what is on this site. Course and schedule data are demo data.</p><p><b>What a real AI backend would add later:</b> understanding free-form and long questions, answering from the live student system (grades, balance, timetable) after sign-in, reading uploaded documents, handing off to staff, and keeping a verified audit trail. Those need a server, authentication and university approval.</p>',
 ph:'Ask about programs or fees',send:'Send',clear:'New chat',chat:'Conversation',
 qa:['Which program fits me?','Fees','Admission dates','Documents','Scholarships','My status'],
 flows:['Estimate my fees','Plan my term','How to apply'],
 typing:'Typing',
 fb:'I could not match that to the site data. I can help with the topics below. You can also try the ',fbl:'site search',
 fb2:'Did you mean one of these?',
 thanks:'You are welcome. Anything else?',bye:'Goodbye. Come back any time.',
 cap:'Here is what I can do:',
 capl:['Suggest a program from your score and interests','Show program details and estimated tuition','Estimate a term\'s fees and plan a term','Explain admission steps, documents and dates','Scholarships and installments','Course prerequisites and seats','Show your saved dashboard and planner status'],
 low:function(x){return 'With '+x+'%, no program on this site is open yet: the minimum shown for all six programs is '+MIN+'%. The admission page lists the exact rules and any exceptions.'},
 fitIntro:function(x,ints){return (x!==null?'With '+x+'% you meet the '+MIN+'% minimum shown for these programs. ':'')+(ints?'Closest to what you described:':'All six programs are open to you. Tell me what you enjoy (coding, AI, security, design, construction) and I will narrow it down.')},
 schNo:function(x){return 'With '+x+'% the academic excellence scholarship (95% or above) does not apply. The other two scholarships have their own conditions, listed below.'},
 sch95:'At 95% or above you may qualify for the academic excellence scholarship (50%, kept with a cumulative GPA of A- or higher).',
 schT:'Scholarships listed on the site',
 sch:[['50%','Academic excellence','For 95% or above in secondary school or equivalent. Renewed yearly with a cumulative GPA of A- or higher.'],['25%','Sports and arts','For national-team athletes and certified arts winners, after passing the admission test.'],['100%','Need-based grants','Full or partial, by the scholarships committee after a documented social review.']],
 lvl:'Level',yrs:' years',ch:' credit hours',deg:'Degree',len:'Length',cr:'Credit hours',tui:'Estimated tuition',min:'Minimum score',
 feeT:'Tuition (per credit hour)',feeP:function(p){return nm(p)+': '+p[7]+' credit hours, about '+money(p[7]*RATE)+' in tuition for the whole program (2026 rate, estimate).'},
 feeG:function(){return 'Fees are per credit hour. The 2026 cohort pays '+money(RATE)+' per hour plus '+money(SVC)+' services per term. Example: an 18-hour term costs '+money(18*RATE+SVC)+'.'},
 pay:'Tuition is paid in two installments (60% before the first term, 40% before the second), as stated on the admission page. Books, uniforms and housing are not included.',
 appfee:'The application fee is '+'EGP 1,500'+' and is non-refundable. You can pay by bank card on the portal or in cash at the New Cairo campus.',
 decision:'The decision arrives within 5 working days after your documents are complete and the application fee is paid, by SMS and email.',
 foreign:'Foreign certificates (IGCSE, American Diploma, Baccalaureate) are accepted once the Supreme Council of Universities equivalency rules are met. Upload the equivalency letter with your documents. The minimum is computed per the equivalency rules announced each year.',
 docsT:'Required documents',
 datesT:'Admission dates (from the admission page)',
 pre:function(x,chain){return '<b>'+x.c+' '+x.en+'</b>, '+x.h+' credit hours. '+(chain.length?'Prerequisite chain (minimum grade in brackets):':'It has no prerequisites.')},
 seats:function(x){return !x.open?'No seats are open for this course in the current demo schedule.':(x.cap-x.se)+' of '+x.cap+' seats are free in the demo schedule.'},
 unlocks:function(l){return 'It is a prerequisite for: '+l+'.'},
 contactT:'Contact',contact:['Hotline 16488, Sunday to Thursday, 9 AM to 5 PM','General: info@universe.edu.eg','Admissions: admission@universe.edu.eg','Students affairs: students@universe.edu.eg','Technical support: support@universe.edu.eg'],
 loc:'New Cairo (Fifth Settlement), main gate on University Street. Campus tours run every Tuesday and Thursday at 12 PM, booked through the admissions office.',
 hours:'Offices are open Sunday to Thursday, 9 AM to 5 PM. The library is open daily until 10 PM.',
 noDash:'I do not see saved dashboard data on this device yet. Open the student dashboard, enter your details, and I will use them here.',
 dashHi:function(n,p,st,h,paid){return (n?n+', here':'Here')+' is your saved dashboard (demo data on this device):'},
 dashL:function(p,st,h,paid,pct){return ['Program: '+nm(p),'Application stage: '+ST[st-1]+' ('+st+' of '+ST.length+')','Registered hours: '+h+' · estimated term fees '+money(h*RATE+SVC),'Paid so far: '+money(paid)+' ('+pct+'% of the term)']},
 noPlan:'I do not see a saved plan on this device. Open the study planner, tick your completed courses, and I will use it here.',
 planHi:function(g,mh){return 'From your saved planner (GPA '+g+', up to '+mh+' credit hours per term), these courses are eligible next:'},
 planNone:'Based on your saved planner, there are no remaining eligible courses.',
 open:'Open',
 flowFeeQ:'Which program?',flowHrsQ:'How many credit hours this term?',
 flowFeeR:function(p,h){var t=h*RATE+SVC;return 'Estimated term fees for '+nm(p)+' at '+h+' hours: '+money(h*RATE)+' tuition + '+money(SVC)+' services = <b>'+money(t)+'</b>. First installment (60%): '+money(Math.round(t*.6))+'. Second (40%): '+money(Math.round(t*.4))+'.'},
 flowLvlQ:'Which level are you planning for?',
 flowLvlR:function(l,n,h,f){return n?'Open demo courses at level '+l+' ('+n+' courses, '+h+' credit hours, about '+f+' for the term):':'There are no open demo courses at level '+l+'.'},
 stepOf:function(i,n){return 'Step '+i+' of '+n},next:'Next step',stop:'Stop',done:'That is all four steps. Ready when you are.',
 startApply:'Start application',
 pages:{fit:['Program finder','programs.html'],fees:['Fee calculator','calc.html#progfee'],dates:['Academic calendar','calendar.html'],adm:['Admissions','admission.html'],crs:['Course catalogue','courses.html'],fac:['Faculty','faculties.html'],sch:['Scholarships','admission.html#fees'],plan:['Study planner','planner.html'],dash:['Student dashboard','dashboard.html'],con:['Contact','contact.html'],apply:['Apply online','apply.html']},
 related:'Related pages: ',
 fu:{fit:'More about a program',fees:'Estimate my term',pre:'Seats in this course',scholar:'Do I qualify?'}
}:{
 hi:function(n){return (n?'أهلًا '+n+'. ':'أهلًا. ')+'أنا مساعد UniVerse التجريبي. أجيب من بيانات الموقع نفسها: البرامج والمصروفات والمواعيد والمنح والمستندات ومتطلبات المقررات. اسأل بطريقتك، أو اختر إجراءً سريعًا.'},
 title:'مساعد UniVerse',sub:'يعمل في متصفحك',stat:'من بيانات الموقع',
 sug:[['أي برنامج يناسبني؟','من مجموعك واهتماماتك','أي برنامج يناسبني؟'],['المصروفات والمنح','تقدير الترم والمنح','المصروفات'],['مواعيد التقديم','من الفتح حتى بداية الدراسة','مواعيد التقديم'],['المستندات المطلوبة','ما تجهزه قبل التقديم','المستندات']],
 note:'مساعد تجريبي: يعمل بقواعد ثابتة ويجيب من بيانات الموقع فقط. ليس نموذج ذكاء اصطناعي ولا يرسل أسئلتك لأي جهة.',
 about:'عن هذا المساعد',
 abt:'<p><b>ما هو.</b> نموذج تجريبي بقواعد ثابتة يعمل بالكامل داخل متصفحك. يطابق الكلمات مع تحمّل الأخطاء الإملائية البسيطة، ويتذكر المحادثة داخل هذه الصفحة، ويقرأ بيانات المخطط واللوحة المحفوظة على جهازك إن استخدمتهما.</p><p><b>ما ليس هو.</b> ليس نموذجًا لغويًا، ولا يستنتج خارج قواعده، ولا يعرف إلا ما في هذا الموقع. بيانات المقررات والجداول بيانات تجريبية.</p><p><b>ما يضيفه نظام ذكاء اصطناعي حقيقي لاحقًا:</b> فهم الأسئلة الحرة والطويلة، والإجابة من نظام الطلاب الفعلي (الدرجات والرصيد والجدول) بعد تسجيل الدخول، وقراءة المستندات المرفوعة، والتحويل لموظف مختص، وسجل مراجعة موثق. وكل ذلك يحتاج خادمًا ومصادقة وموافقة الجامعة.</p>',
 ph:'اسأل عن البرامج أو المصروفات',send:'إرسال',clear:'محادثة جديدة',chat:'المحادثة',
 qa:['أي برنامج يناسبني؟','المصروفات','مواعيد التقديم','المستندات','المنح','حالتي'],
 flows:['قدّر مصروفاتي','خطط ترمي','كيف أقدّم؟'],
 typing:'يكتب',
 fb:'لم أستطع ربط سؤالك ببيانات الموقع. أستطيع مساعدتك في المواضيع بالأسفل. وتقدر تجرب ',fbl:'البحث في الموقع',
 fb2:'هل تقصد أحد هذه الأسئلة؟',
 thanks:'على الرحب والسعة. هل من سؤال آخر؟',bye:'مع السلامة. تقدر ترجع في أي وقت.',
 cap:'هذا ما أستطيع فعله:',
 capl:['اقتراح برنامج حسب مجموعك واهتماماتك','تفاصيل البرامج والتكلفة التقديرية','تقدير مصروفات الترم وتخطيط ترم','شرح خطوات التقديم والمستندات والمواعيد','المنح والتقسيط','متطلبات المقررات والمقاعد','عرض حالة لوحتك ومخططك المحفوظين'],
 low:function(x){return 'بمجموع '+x+'% لا يوجد برنامج مفتوح حاليًا في بيانات الموقع: الحد الأدنى المعروض لكل البرامج الستة هو '+MIN+'%. صفحة القبول فيها الشروط الدقيقة وأي استثناءات.'},
 fitIntro:function(x,ints){return (x!==null?'بمجموع '+x+'% تستوفي الحد الأدنى ('+MIN+'%) المعروض لهذه البرامج. ':'')+(ints?'الأقرب لما وصفته:':'كل البرامج الستة متاحة لك. قل لي ما الذي تحبه (برمجة، ذكاء اصطناعي، أمن، تصميم، إنشاءات) وأضيّق الاختيار.')},
 schNo:function(x){return 'بمجموع '+x+'% لا تنطبق منحة التفوق الأكاديمي (95% فأكثر). للمنحتين الأخريين شروطهما، وهما بالأسفل.'},
 sch95:'بمجموع 95% فأكثر قد تستحق منحة التفوق الأكاديمي (50%، وتُجدد بتقدير تراكمي A- فأعلى).',
 schT:'المنح المعروضة في الموقع',
 sch:[['50%','التفوق الأكاديمي','لمن حصل على 95% فأكثر في الثانوية العامة أو ما يعادلها. تُجدد سنويًا بتقدير تراكمي A- فأعلى.'],['25%','النشاط الرياضي والفني','لأبطال المنتخبات الوطنية والفائزين بجوائز فنية معتمدة، بعد اجتياز اختبار القبول.'],['100%','منح الحالات الاجتماعية','كاملة أو جزئية بقرار لجنة المنح بعد بحث اجتماعي موثق.']],
 lvl:'المستوى',yrs:' سنوات',ch:' ساعة معتمدة',deg:'الدرجة',len:'المدة',cr:'الساعات',tui:'التكلفة التقديرية',min:'الحد الأدنى للمجموع',
 feeT:'المصروفات (بالساعة المعتمدة)',feeP:function(p){return nm(p)+': '+p[7]+' ساعة معتمدة، بتكلفة تقديرية حوالي '+money(p[7]*RATE)+' للبرنامج كاملًا (سعر 2026).'},
 feeG:function(){return 'المصروفات بالساعة المعتمدة. سعر الساعة لدفعة 2026 هو '+money(RATE)+' بالإضافة إلى '+money(SVC)+' رسوم خدمات لكل ترم. مثال: ترم 18 ساعة يساوي '+money(18*RATE+SVC)+'.'},
 pay:'تُسدد المصروفات على قسطين (60% قبل بداية الفصل الأول و40% قبل الفصل الثاني)، كما في صفحة القبول. لا تشمل الكتب أو الزي الجامعي أو السكن.',
 appfee:'رسوم التقديم 1,500 ج.م وهي غير مستردة. تُسدد بالبطاقة البنكية عبر البوابة أو نقدًا في مقر الجامعة بالقاهرة الجديدة.',
 decision:'يصلك القرار خلال 5 أيام عمل من اكتمال مستنداتك وسداد رسوم التقديم، برسالة نصية وبريد إلكتروني.',
 foreign:'تُقبل الشهادات الأجنبية (IGCSE والدبلومة الأمريكية والبكالوريا) بعد استيفاء قواعد المعادلة الصادرة عن المجلس الأعلى للجامعات. ارفع خطاب المعادلة مع مستنداتك. ويُحتسب الحد الأدنى وفق قواعد المعادلة المعلنة كل عام.',
 docsT:'المستندات المطلوبة',
 datesT:'مواعيد التقديم (من صفحة القبول)',
 pre:function(x,chain){return '<b>'+x.c+' '+x.ar+'</b>، '+x.h+' ساعات معتمدة. '+(chain.length?'سلسلة المتطلبات السابقة (الحد الأدنى للتقدير بين قوسين):':'بدون متطلبات سابقة.')},
 seats:function(x){return !x.open?'لا توجد مقاعد مفتوحة لهذا المقرر في الجدول التجريبي الحالي.':'المتاح '+(x.cap-x.se)+' مقعدًا من '+x.cap+' في الجدول التجريبي.'},
 unlocks:function(l){return 'هو متطلب سابق لـ: '+l+'.'},
 contactT:'التواصل',contact:['الخط الساخن 16488، من الأحد إلى الخميس، 9 صباحًا إلى 5 مساءً','البريد العام: info@universe.edu.eg','القبول والتسجيل: admission@universe.edu.eg','شئون الطلاب: students@universe.edu.eg','الدعم الفني: support@universe.edu.eg'],
 loc:'التجمع الخامس، القاهرة الجديدة، البوابة الرئيسية بشارع الجامعة. جولات الحرم كل ثلاثاء وخميس 12 ظهرًا، والحجز من مكتب القبول.',
 hours:'المكاتب تعمل من الأحد إلى الخميس، 9 ص إلى 5 م. والمكتبة يوميًا حتى 10 م.',
 noDash:'لا أرى بيانات محفوظة للوحة الطالب على هذا الجهاز بعد. افتح لوحة الطالب وأدخل بياناتك وسأستخدمها هنا.',
 dashHi:function(n){return (n?n+'، هذه':'هذه')+' لوحتك المحفوظة (بيانات تجريبية على هذا الجهاز):'},
 dashL:function(p,st,h,paid,pct){return ['البرنامج: '+nm(p),'مرحلة الطلب: '+ST[st-1]+' ('+st+' من '+ST.length+')','الساعات المسجلة: '+h+' · مصروفات الترم التقديرية '+money(h*RATE+SVC),'المسدد حتى الآن: '+money(paid)+' ('+pct+'% من الترم)']},
 noPlan:'لا أرى خطة محفوظة على هذا الجهاز. افتح مخطط الدراسة وعلّم مقرراتك المنجزة وسأستخدمها هنا.',
 planHi:function(g,mh){return 'من مخططك المحفوظ (معدل '+g+'، حتى '+mh+' ساعة في الترم) هذه المقررات المؤهلة للترم القادم:'},
 planNone:'حسب مخططك المحفوظ لا توجد مقررات مؤهلة متبقية.',
 open:'افتح',
 flowFeeQ:'أي برنامج؟',flowHrsQ:'كم ساعة معتمدة في هذا الترم؟',
 flowFeeR:function(p,h){var t=h*RATE+SVC;return 'مصروفات الترم التقديرية لبرنامج '+nm(p)+' بـ '+h+' ساعة: '+money(h*RATE)+' مصروفات دراسية + '+money(SVC)+' خدمات = <b>'+money(t)+'</b>. القسط الأول (60%): '+money(Math.round(t*.6))+'. والثاني (40%): '+money(Math.round(t*.4))+'.'},
 flowLvlQ:'لأي مستوى تخطط؟',
 flowLvlR:function(l,n,h,f){return n?'المقررات المفتوحة في المستوى '+l+' بالبيانات التجريبية ('+n+' مقررات، '+h+' ساعة معتمدة، حوالي '+f+' للترم):':'لا توجد مقررات مفتوحة في المستوى '+l+' بالبيانات التجريبية.'},
 stepOf:function(i,n){return 'الخطوة '+i+' من '+n},next:'الخطوة التالية',stop:'إيقاف',done:'هذه الخطوات الأربع كلها. أنا جاهز متى شئت.',
 startApply:'ابدأ الطلب',
 pages:{fit:['محرك البرامج','programs.html'],fees:['حاسبة المصروفات','calc.html#progfee'],dates:['التقويم الأكاديمي','calendar.html'],adm:['القبول والتسجيل','admission.html'],crs:['دليل المقررات','courses.html'],fac:['الكلية','faculties.html'],sch:['المنح','admission.html#fees'],plan:['مخطط الدراسة','planner.html'],dash:['لوحة الطالب','dashboard.html'],con:['تواصل معنا','contact.html'],apply:['التقديم الإلكتروني','apply.html']},
 related:'صفحات ذات صلة: ',
 fu:{fit:'تفاصيل برنامج',fees:'قدّر ترمي',pre:'المقاعد في هذا المقرر',scholar:'هل أستحق منحة؟'}
};
function norm(s){
 s=String(s).replace(/[\u0660-\u0669]/g,function(c){return c.charCodeAt(0)-1632}).replace(/[\u06f0-\u06f9]/g,function(c){return c.charCodeAt(0)-1776});
 return s.toLowerCase().replace(/[\u064b-\u065f\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه');}
function lev(a,b){var m=a.length,n=b.length,p=[],i,j,c,t;for(j=0;j<=n;j++)p[j]=j;
 for(i=1;i<=m;i++){var prev=p[0];p[0]=i;for(j=1;j<=n;j++){t=p[j];c=a.charCodeAt(i-1)===b.charCodeAt(j-1)?0:1;p[j]=Math.min(p[j]+1,p[j-1]+1,prev+c);prev=t}}return p[n]}
function osa(a,b){var m=a.length,n=b.length,d=[],i,j,c;for(i=0;i<=m;i++){d[i]=[i]}for(j=0;j<=n;j++)d[0][j]=j;
 for(i=1;i<=m;i++)for(j=1;j<=n;j++){c=a[i-1]===b[j-1]?0:1;d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)}return d[m][n]}
function toks(q){return q.split(/[^a-z0-9\u0600-\u06ff]+/).filter(Boolean)}
function strip(t){return t.replace(/^(وال|بال|لل|ال|و|ب|ل)(?=.{3,})/,'')}
function fuzz(a,b){if(Math.abs(a.length-b.length)>2)return false;if(b.length<=5&&a[0]!==b[0])return false;var m=b.length>=7?2:1;return osa(a,b)<=m}
function has(q,tk,arr){
 for(var i=0;i<arr.length;i++){var n=norm(arr[i]);
  if(n.indexOf(' ')>-1){if(q.indexOf(n)>-1)return true;continue}
  for(var j=0;j<tk.length;j++){var t=tk[j],s=strip(t);
   if(t===n||s===n)return true;
   if(n.length<=3){if(/[\u0600-\u06ff]/.test(n)&&n.length===3&&(t.indexOf(n)===0||s.indexOf(n)===0)&&t.length<=5)return true;continue}
   if(t.indexOf(n)===0||s.indexOf(n)===0)return true;
   if(n.length>=4&&(fuzz(t,n)||fuzz(s,n)))return true}}
 return false}
function nm(p){return EN?p[3]:p[2]}
function cname(x){return EN?x.en:x.ar}
function money(n){return n.toLocaleString(EN?'en-US':'ar-EG-u-nu-latn')+(EN?' EGP':' ج.م')}
function progById(id){for(var i=0;i<D.progs.length;i++)if(D.progs[i][0]===id)return D.progs[i]}
function course(code){for(var i=0;i<C.length;i++)if(C[i].c===code)return C[i]}
function ls(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function a(k){var p=T.pages[k];return '<a href="'+p[1]+'">'+p[0]+'</a>'}
function lnk(arr){return '<p class="uv-rel">'+T.related+arr.map(a).join(' · ')+'</p>'}
function ask(t){return {q:t}}
function kv(rows){return '<dl class="uv-kv">'+rows.map(function(r){return '<div><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>'}).join('')+'</dl>'}
function progCard(p,full){
 var col=D.colleges[p[1]];
 return '<div class="uv-card"><h4>'+nm(p)+'</h4><p class="uv-sub">'+(EN?col.en:col.ar)+'</p>'+
  kv([[T.deg,EN?p[5]:p[4]],[T.len,p[6]+T.yrs],[T.cr,p[7]],[T.tui,money(p[7]*RATE)],[T.min,MIN+'%']])+'</div>'}
function miniProg(p){
 return '<li class="uv-li"><b>'+nm(p)+'</b><span>'+(EN?p[5]:p[4])+' · '+p[6]+T.yrs+' · '+p[7]+T.ch+'</span><small>'+T.tui+': '+money(p[7]*RATE)+'</small></li>'}
function chain(code){var r=[],c=course(code),g=0;while(c&&c.pre&&g++<8){r.push(c.pre);c=course(c.pre[0])}return r}
function maxHours(g){var R=[[3.5,21],[3.0,18],[2.5,16],[2.0,14],[0,12]];for(var i=0;i<R.length;i++)if(g>=R[i][0])return R[i][1];return 12}
var GR={A:4,B:3,C:2,D:1};

var PROGWORDS={};
function detect(q,tk,ctx){
 var e={score:null,progs:[],ints:[],course:null},m;
 m=q.match(/(\d{2,3}(?:\.\d+)?)\s*(?:%)?/);
 if(m){var v=parseFloat(m[1]);if(v>=40&&v<=100&&!/[a-z]{2,3}\s*-?\d{3}/.test(q.slice(Math.max(0,m.index-4),m.index+3)))e.score=v}
 Object.keys(KW).forEach(function(id){if(has(q,tk,KW[id]))e.progs.push(id)});
 Object.keys(INT).forEach(function(k){if(has(q,tk,INT[k][0]))INT[k][1].forEach(function(id){if(e.ints.indexOf(id)<0)e.ints.push(id)})});
 var cm=q.match(/\b([a-z]{2,3})\s*-?(\d{3})\b/);
 if(cm)e.course=course((cm[1]+cm[2]).toUpperCase())||null;
 if(!e.course)C.forEach(function(x){if(!e.course&&(q.indexOf(norm(x.ar))>-1||q.indexOf(x.en.toLowerCase())>-1)){e.course=x;e.byName=true}});
 return e}

function reply(raw,ctx){
 var q=norm(raw),tk=toks(q),e=detect(q,tk,ctx),P=function(arr){return has(q,tk,arr)};
 var f={
  hi:P(['مرحبا','اهلا','السلام','hello','hi','hey','صباح الخير','مساء الخير']),
  thanks:P(['thx','شكرا','thanks','thank','متشكر','تسلم']),
  bye:P(['وداعا','مع السلامه','bye','goodbye']),
  help:P(['تقدر','تساعد','تعمل ايه','ماذا تفعل','what can you','help','مساعده','who are you','من انت','انت مين','capabilities','what do you do']),
  jny:P(['وين وصلت','وصلت فين','رحلتي','تقدمي في التقديم','مراحل تقديمي','my journey','where am i in','my application progress','application progress','how far am i']),
  dash:P(['حالتي','طلبي','لوحتي','my status','my application','my dashboard','my fees','my balance','رصيدي','سددت','كم دفعت','how much did i pay']),
  plan:P(['خطتي','مخططي','ترمي','الترم القادم','my plan','my planner','next term','what should i take','اسجل ايه','اخد ايه','ماذا اسجل']),
  fflow:P(['قدر مصروفاتي','estimate my fees','estimate my term','احسب مصروفاتي','قدر ترمي']),
  pflow:P(['خطط ترمي','plan my term','plan a term','plan my semester']),
  steps:P(['ازاي اقدم','ازاي اتقدم','كيف التقديم','خطوات','كيف اقدم','كيف اتقدم','طريقه التقديم','how to apply','how do i apply','how can i apply','steps to apply','application process','application steps','كيف اقدّم']),
  appfee:P(['رسوم التقديم','application fee','fee to apply','apply fee','رسوم الطلب']),
  inst:P(['تقسيط','قسط','اقساط','installment','payment plan','pay in parts','طرق السداد','payment methods','early payment','سداد مبكر']),
  fees:P(['fees','مصروف','تكلف','سعر','اسعار','رسوم','fee','cost','tuition','price','how much','كام','كم','فلوس','دفع']),
  dates:P(['ميعاد','معاد','موعد','مواعيد','تاريخ','متي','deadline','date','when','يبدا','بداي','start','open']),
  sch:P(['qualify','eligible','استحق','اتاهل','منح','خصم','scholar','discount','grant','bursary']),
  pre:P(['متطلب','prereq','يسبق','prerequisite']),
  docs:P(['مستند','اوراق','ورق','document','papers','مطلوب','bring','شهاده ميلاد','requirements']),
  foreign:P(['اجنبي','igcse','دبلومه','american','معادله','foreign','baccalaureate','بكالوريا','equivalen']),
  decision:P(['نتيجه القبول','قرار القبول','رد القبول','متي يصلني','admission decision','decision','hear back','when will i hear','نتيجتي']),
  contact:P(['اتصل','تواصل','هاتف','رقم','بريد','ايميل','contact','phone','email','hotline','call','خط ساخن','16488','mail']),
  loc:P(['عنوان','فين','اين','مواصلات','address','where','location','directions','transport','خريطه','طريق','map']),
  hours:P(['offices','office','what time','يفتحوا','تفتح','ساعات العمل','مواعيد العمل','دوام','working hours','opening hours','office hours','library','مكتبه']),
  seats:P(['مقاعد','seats','مقعد','available seats','متاح']),
  cmp:P(['فرق','مقارنه','compare','difference','versus','vs']),
  fit:e.score!==null||P(['يناسب','انسب','اختار','which program','fit','recommend','suit','اي برنامج','انهي','suggest','اقترح','best program','what should i study','اي كليه'])
 };
 if(f.sch&&e.score!==null)f.fit=false;
 var out=[],fu=[],links=[],topic=null,used=false;
 function say(h){out.push(h);used=true}
 var progs=e.progs.slice(),crs=(e.byName&&progs.length)?null:e.course,score=e.score,anyIntent=false;
 Object.keys(f).forEach(function(k){if(f[k]&&k!=='fit'&&k!=='hi')anyIntent=true});
 if(!anyIntent&&e.ints.length&&!progs.length&&!crs)f.fit=true;
 if(f.fit)anyIntent=true;
 /* follow-ups from the conversation memory */
 if(!anyIntent&&ctx.topic&&(progs.length||crs||score!==null)&&tk.length<=4&&!e.ints.length){
  if(crs){f.pre=true}else if(progs.length){f[ctx.topic==='fees'?'fees':'cmpx']=true}else{f.fit=true}}
 if(f.fees&&!progs.length&&!crs&&ctx.prog&&tk.length<=5&&!f.appfee&&!f.inst)progs=[ctx.prog];
 if((f.pre||f.seats)&&!crs&&ctx.course)crs=ctx.course;
 if(f.fit&&score===null&&ctx.score!=null&&!progs.length)score=ctx.score;
 /* 1: small talk, flows */
 if(f.thanks&&!anyIntentExcept(f,'thanks'))return fin(T.thanks,[],[]);
 if(f.bye&&!anyIntentExcept(f,'bye'))return fin(T.bye,[],[]);
  if(f.fflow)return {h:'',flow:'fee'};
 if(f.pflow)return {h:'',flow:'plan'};
 if(f.steps&&!f.dates)return {h:'',flow:'apply'};
if(window.__uvdbg)console.log(Object.keys(f).filter(function(k){return f[k]}).join());
 if(f.help&&!progs.length&&!crs){return fin('<p>'+T.cap+'</p><ul class="uv-ul">'+T.capl.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>',T.qa.slice(0,3),[]);}
 /* 2: personal data */

 if(f.jny){var jj=ls('uv_journey')||{},dd=ls('uv_journey_docs')||{n:0,total:6},da=ls('uv_apply_draft'),pg=jj.prog&&progById(jj.prog);
  var L=[[EN?'Program':'البرنامج',pg?nm(pg):(EN?'not chosen yet':'لم يُختر بعد')],[EN?'Cost estimate':'تقدير التكلفة',jj.fee?(EN?'done':'تم'):(EN?'not done':'لم يتم')],[EN?'Documents':'الأوراق',dd.n+' / '+dd.total],[EN?'Application':'نموذج التقديم',jj.sub?(EN?'submitted':'تم الإرسال'):(da?(EN?'draft saved, step '+(da.step||1)+' of 5':'مسودة محفوظة، الخطوة '+(da.step||1)+' من 5'):(EN?'not started':'لم يبدأ'))]];
  say('<p>'+(EN?'Here is where you are in the application journey on this device:':'هذا موقعك في رحلة التقديم على هذا الجهاز:')+'</p><div class="uv-card"><ul class="uv-ul">'+L.map(function(x){return '<li><b>'+x[0]+':</b> '+x[1]+'</li>'}).join('')+'</ul></div><p><small>'+(EN?'Open the admission page to continue.':'افتح صفحة القبول لإكمال الخطوات.')+'</small></p>');links.push('adm');topic='jny'}
 if(f.dash&&!f.jny){var d=ls('uv_dash');
  if(!d||!progById(D.progs[d.prog|0]&&D.progs[d.prog|0][0])){say('<p>'+T.noDash+'</p>');links.push('dash')}
  else{var p=D.progs[d.prog|0],h=d.hours||15,paid=d.paid||0,tot=h*RATE+SVC,pct=Math.min(100,Math.round(paid/tot*100));
   say('<p>'+T.dashHi(d.name?esc(d.name):'')+'</p><div class="uv-card"><ul class="uv-ul">'+T.dashL(p,d.step||1,h,paid,pct).map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div>');links.push('dash')}
  topic='dash'}
 if(f.plan&&!f.dash){var pl=ls('uv_plan');
  if(!pl||!pl.s){say('<p>'+T.noPlan+'</p>');links.push('plan')}
  else{var g=parseFloat(pl.g);if(isNaN(g))g=3;var mh=maxHours(g),s=pl.s,el=C.filter(function(c){var st=s[c.c];if(!st||!st.plan||st.done)return false;if(!c.pre)return true;var ps=s[c.pre[0]];return ps&&ps.done&&GR[ps.grade]>=GR[c.pre[1]]}).sort(function(x,y){return x.lv-y.lv}),sel=[],hh=0;
   el.forEach(function(c){if(hh+c.h<=mh){sel.push(c);hh+=c.h}});
   say(sel.length?'<p>'+T.planHi(g.toFixed(2),mh)+'</p><ul class="uv-ul">'+sel.map(function(c){return '<li><b class="latin">'+c.c+'</b> '+cname(c)+' <small>'+c.h+T.ch+'</small></li>'}).join('')+'</ul><p><small>'+T.feeG().replace(/\..*/,'')+'.</small></p>':'<p>'+T.planNone+'</p>');links.push('plan')}
  topic='plan'}
 /* 3: course */
 if(crs&&(f.pre||f.seats||!f.fit||true)&&!f.fees&&!(f.fit&&score!==null)){
  var ch=chain(crs.c),un=C.filter(function(x){return x.pre&&x.pre[0]===crs.c}).map(function(x){return x.c});
  var rows='';if(ch.length){var prev=crs.c;rows='<ol class="uv-ch">'+ch.map(function(pp){var cc=course(pp[0]);return '<li><b class="latin">'+pp[0]+'</b> '+(cc?cname(cc):'')+' <small>('+pp[1]+')</small></li>'}).join('')+'</ol>'}
  if(f.seats&&!f.pre&&!/متطلب|prereq/.test(q)){say('<div class="uv-card"><p><b class="latin">'+crs.c+'</b> '+cname(crs)+'</p><p class="uv-sub">'+T.seats(crs)+'</p></div>')}else
  say('<div class="uv-card"><p>'+T.pre(crs,ch)+'</p>'+rows+'<p class="uv-sub">'+T.seats(crs)+(un.length?' '+T.unlocks(un.join(', ')):'')+'</p></div>');links.push('crs');topic='pre';
  fu.push(ask(EN?'Prerequisite of '+(ch.length?ch[0][0]:crs.c):'متطلب سابق لمقرر '+(ch.length?ch[0][0]:crs.c)));
 }
 /* 4: program fit */
 if(f.fit&&!crs){
  if(score!==null&&score<MIN){say('<p>'+T.low(score)+'</p>')}
  else{var order=D.progs.slice();if(e.ints.length)order=e.ints.map(progById).filter(Boolean);
   say('<p>'+T.fitIntro(score!==null?score:null,e.ints.length>0)+'</p><ul class="uv-ul uv-pl">'+order.map(miniProg).join('')+'</ul>'+(score!==null&&score>=95?'<p>'+T.sch95+'</p>':''));
   order.slice(0,2).forEach(function(p){fu.push(ask((EN?'Fees for ':'مصروفات ')+nm(p)))});}
  links.push('fit');topic='fit'}
 else if(f.cmp&&progs.length>=2){var A=progById(progs[0]),B=progById(progs[1]);
  say('<div class="uv-cmp">'+[A,B].map(function(p){return progCard(p)}).join('')+'</div>');links.push('fit');topic='prog'}
 else if(progs.length&&!crs){
  progs.slice(0,2).forEach(function(id){var p=progById(id);say(f.fees?'<p>'+T.feeP(p)+'</p>':progCard(p))});
  if(f.fees){say('<p><small>'+T.feeG()+'</small></p>');links.push('fees')}else{links.push('fac')}
  ctx.prog=progs[0];topic=f.fees?'fees':'prog';
  fu.push(ask(f.fees?(EN?'Scholarships':'المنح'):(EN?'Fees for '+nm(progById(progs[0])):'مصروفات '+nm(progById(progs[0])))));
 }
 /* 5: money */
 if(f.appfee){say('<p>'+T.appfee+'</p>');links.push('apply')}
 if(f.inst){say('<p>'+T.pay+'</p>');links.push('fees')}
 if(f.fees&&!progs.length&&!crs&&!f.appfee&&!f.inst&&!f.fit){say('<p>'+T.feeG()+'</p>');links.push('fees');topic='fees';fu.push({act:'flow:fee',t:T.flows[0]})}
 if(f.sch){if(score!==null)say('<p>'+(score>=95?T.sch95:T.schNo(score))+'</p>');say('<p><b>'+T.schT+'</b></p><div class="uv-sch">'+T.sch.map(function(s){return '<div class="uv-card"><b class="uv-pct">'+s[0]+'</b><h4>'+s[1]+'</h4><p>'+s[2]+'</p></div>'}).join('')+'</div>');links.push('sch');topic='sch'}
 /* 6: admission facts */
 if(f.docs&&!crs){say('<p><b>'+T.docsT+'</b></p><ul class="uv-ul">'+DOCS.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>');links.push('adm');fu.push(ask(EN?'How to apply':'كيف أقدّم؟'))}
 if(f.foreign){say('<p>'+T.foreign+'</p>');links.push('adm')}
 if(f.decision){say('<p>'+T.decision+'</p>');links.push('adm')}
 if(f.dates&&!f.fees&&!crs&&!f.decision&&!f.hours&&!f.docs||f.dates&&f.fit&&false){
  say('<p><b>'+T.datesT+'</b></p><ul class="uv-tl">'+DATES.map(function(d){return '<li><b>'+(EN?d[2]:d[1])+'</b><span>'+(EN?d[4]:d[3])+'</span></li>'}).join('')+'</ul>');links.push('dates');topic='dates'}
 if(f.contact){say('<p><b>'+T.contactT+'</b></p><ul class="uv-ul">'+T.contact.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>');links.push('con')}
 if(f.hours){say('<p>'+T.hours+'</p>');links.push('con')}
 else if(f.loc&&!f.contact){say('<p>'+T.loc+'</p>');links.push('con')}
 if(!used){
  if(f.hi)return fin(null,[],[],true);
  return {h:'<p>'+T.fb+'<a href="search.html">'+T.fbl+'</a>.</p>',fb:true,ch:[]};
 }
 ctx.topic=topic||ctx.topic;
 if(crs)ctx.course=crs;
 if(score!==null)ctx.score=score;
 if(progs.length)ctx.prog=progs[0];
 var uniq=[];links.forEach(function(l){if(uniq.indexOf(l)<0)uniq.push(l)});
 return {h:out.join('')+(uniq.length?lnk(uniq.slice(0,3)):''),ch:fu.slice(0,3)};
 function fin(h,c){return {h:h,ch:c,hi:h===null}}
}
function anyIntentExcept(f,k){return Object.keys(f).some(function(x){return f[x]&&x!==k&&x!=='hi'&&x!=='thanks'&&x!=='bye'})}
window.UV_ASSIST=function(q){var r=reply(q,{});return r.hi?'<p>'+T.hi('')+'</p>':r.h};
window.UV_ASSIST_SESSION=function(){var c={};return function(q){var r=reply(q,c);return r.flow?'[flow:'+r.flow+']':(r.hi?'<p>'+T.hi('')+'</p>':r.h)}};

function opts(q,list){return {h:'<p>'+q+'</p><div class="uv-opts">'+list.map(function(o){return '<button type="button" class="uv-opt" data-act="'+o.act+'">'+o.t+'</button>'}).join('')+'</div>',ch:[]}}
function actRun(s,ctx){
 var p=s.split(':'),k=p[0];
 if(s==='flow:fee'){ctx.flow={id:'fee'};return opts(T.flowFeeQ,D.progs.map(function(x){return {act:'fp:'+x[0],t:nm(x)}}))}
 if(k==='fp'){ctx.flow={id:'fee',p:p[1]};ctx.prog=p[1];return opts(T.flowHrsQ,[12,15,18,21].map(function(h){return {act:'fh:'+h,t:h+(EN?' hours':' ساعة')}}))}
 if(k==='fh'){var pr=progById(ctx.flow&&ctx.flow.p||ctx.prog||'cs'),h=parseInt(p[1],10);ctx.flow=null;ctx.topic='fees';
  return {h:'<div class="uv-card"><p>'+T.flowFeeR(pr,h)+'</p></div><p class="uv-rel">'+T.related+a('fees')+'</p>',ch:[{q:EN?'Scholarships':'المنح'},{act:'flow:plan',t:T.flows[1]}]}}
 if(s==='flow:plan'){ctx.flow={id:'plan'};return opts(T.flowLvlQ,[1,2,3,4].map(function(l){return {act:'pl:'+l,t:T.lvl+' '+l}}))}
 if(k==='pl'){var l=parseInt(p[1],10),L=C.filter(function(c){return c.lv===l&&c.open&&(c.cap-c.se)>0}),hh=0;L.forEach(function(c){hh+=c.h});ctx.flow=null;
  return {h:'<p>'+T.flowLvlR(l,L.length,hh,money(hh*RATE+SVC))+'</p>'+(L.length?'<ul class="uv-ul">'+L.map(function(c){return '<li><b class="latin">'+c.c+'</b> '+cname(c)+' <small>'+c.h+T.ch+(c.pre?' · '+(EN?'after ':'بعد ')+c.pre[0]:'')+'</small></li>'}).join('')+'</ul>':'')+'<p class="uv-rel">'+T.related+a('plan')+' · '+a('crs')+'</p>',ch:[{q:EN?'My plan':'خطتي'},{act:'flow:fee',t:T.flows[0]}]}}
 if(s==='flow:apply'||k==='ap'){var i=k==='ap'?parseInt(p[1],10):0,st=STEPS[i];ctx.flow={id:'apply'};
  var more=i<STEPS.length-1;if(!more)ctx.flow=null;
  return {h:'<div class="uv-card"><span class="uv-step">'+T.stepOf(i+1,STEPS.length)+'</span><h4>'+st[0]+'</h4><p>'+st[1]+'</p></div>'+(more?'<div class="uv-opts"><button type="button" class="uv-opt" data-act="ap:'+(i+1)+'">'+T.next+'</button></div>':'<p>'+T.done+'</p><p class="uv-rel">'+T.related+a('apply')+' · '+a('adm')+'</p>'),ch:more?[]:[{q:EN?'Documents':'المستندات'},{q:EN?'Application fee':'رسوم التقديم'}]}}
 return null}

function init(){
 var box=document.getElementById('uvChat');if(!box)return;
 var brandImg=document.querySelector('header .brand img,.mast .brand img');
 var MARK=(brandImg&&brandImg.getAttribute('src'))||'assets/logo.png';
 var MARKH='<img class="mk" src="'+MARK+'" alt="" loading="eager">';
 var KEY='uv_chat_'+(EN?'en':'ar'),ctx={},hist=[],qs=[],qi=0;
 try{hist=JSON.parse(sessionStorage.getItem(KEY)||'[]')}catch(e){}
 try{ctx=JSON.parse(sessionStorage.getItem(KEY+'x')||'{}')}catch(e){}
 var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 box.innerHTML='<div class="uv-top"><span class="uv-av" aria-hidden="true">'+MARKH+'</span><div class="uv-ht"><b>'+T.title+'</b><small><i class="uv-live" aria-hidden="true"></i>'+T.stat+'</small></div>'+
   '<button type="button" class="uv-clr"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>'+T.clear+'</span></button></div>'+
  '<div class="uv-log" role="log" aria-live="polite" aria-label="'+T.chat+'" tabindex="0"></div>'+
  '<div class="uv-composer">'+
   '<div class="uv-chips" role="group" aria-label="'+(EN?'Quick actions':'أسئلة سريعة')+'"></div>'+
   '<form class="uv-form" autocomplete="off"><input type="text" enterkeyhint="send" aria-label="'+(EN?'Your question':'سؤالك')+'"><button class="uv-send" type="submit" aria-label="'+T.send+'"><span>'+T.send+'</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"/></svg></button></form>'+
   '<p class="uv-foot">'+(EN?'Demo assistant: fixed rules, runs in this browser. Your questions are not sent anywhere.':'مساعد تجريبي يعمل بقواعد ثابتة داخل متصفحك، ولا تُرسل أسئلتك إلى أي جهة.')+'</p>'+
  '</div>';
 var rail=document.getElementById('uvRailInfo');
 if(rail)rail.innerHTML='<span class="uv-rk">'+(EN?'How it works':'كيف يعمل')+'</span><h4>'+T.title+'</h4><div class="uv-note">'+T.note+'</div><details class="uv-about"><summary>'+T.about+'</summary><div>'+T.abt+'</div></details>';
 var log=box.querySelector('.uv-log'),form=box.querySelector('form'),inp=box.querySelector('input'),chips=box.querySelector('.uv-chips');
 inp.placeholder=T.ph;
 function save(){try{sessionStorage.setItem(KEY,JSON.stringify(hist.slice(-40)));sessionStorage.setItem(KEY+'x',JSON.stringify(ctx))}catch(e){}}
 function chipHtml(c){if(typeof c==='string')c={q:c};return c.act?'<button type="button" class="uv-fl" data-act="'+c.act+'">'+c.t+'</button>':'<button type="button" data-ask="'+esc(c.q)+'">'+esc(c.q)+'</button>'}
 function add(cls,html,keep){var d=document.createElement('div');d.className='uv-msg '+cls;
  if(cls.indexOf('bot')===0){d.innerHTML='<span class="uv-av sm" aria-hidden="true">'+MARKH+'</span><div class="uv-b">'+html+'</div>'}else{d.innerHTML=html}
  log.appendChild(d);log.scrollTop=log.scrollHeight;if(keep){hist.push({c:cls,h:html});save()}return d}
 function clearEmpty(){var e=log.querySelector('.uv-empty');if(e)e.remove()}
 function userName(){var d=ls('uv_dash');return d&&d.name?esc(d.name):''}
 function show(r){
  if(r.flow)r=actRun('flow:'+r.flow,ctx);
  var h=r.hi?'<p>'+T.hi(userName())+'</p>':r.h;
  var ch=r.ch||[];
  if(r.fb){h+='<p>'+T.fb2+'</p>';ch=T.qa.slice(0,4)}
  if(ch.length)h+='<div class="uv-fu">'+ch.map(chipHtml).join('')+'</div>';
  add('bot',h,true)}
 function respond(fn){
  var tp=add('bot typing','<span class="uv-dots" role="status" aria-label="'+T.typing+'"><i></i><i></i><i></i></span>',false);
  setTimeout(function(){var r;try{r=fn()}catch(e){r={h:'<p>'+T.fb+'</p>',fb:true}}tp.remove();show(r);save()},rm?0:480)}
 function send(t){t=t.trim();if(!t)return;clearEmpty();
  var u=add('me','',false);u.textContent=t;hist.push({c:'me',t:t});qs.push(t);qi=qs.length;
  respond(function(){
   if(ctx.flow&&ctx.flow.id==='fee'&&ctx.flow.p&&/^\s*\d{1,2}\s*$/.test(norm(t))){var n=parseInt(norm(t),10);if(n>=6&&n<=24)return actRun('fh:'+n,ctx)}
   ctx.flow=null;return reply(t,ctx)})}
 function doAct(s,label){clearEmpty();var u=add('me','',false);u.textContent=label;hist.push({c:'me',t:label});respond(function(){return actRun(s,ctx)})}
 function greet(){var e=document.createElement('div');e.className='uv-empty';
  e.innerHTML='<span class="uv-mark" aria-hidden="true">'+MARKH+'</span>'+
   '<h3>'+(EN?'How can I help today?':'كيف أقدر أساعدك؟')+'</h3>'+
   '<p>'+(EN?'Ask in your own words, or start with one of these.':'اسأل بطريقتك، أو ابدأ بأحد هذه الأسئلة.')+'</p>'+
   '<div class="uv-sugs">'+T.sug.map(function(x){return '<button type="button" class="uv-sug" data-ask="'+esc(x[2])+'"><b>'+x[0]+'</b><small>'+x[1]+'</small></button>'}).join('')+'</div>'+
   '<div class="uv-flows">'+T.flows.map(function(t,i){return '<button type="button" class="uv-fl" data-act="'+['flow:fee','flow:plan','flow:apply'][i]+'">'+t+'</button>'}).join('')+'</div>';
  log.appendChild(e);log.scrollTop=0}
 if(hist.length){hist.forEach(function(m){if(m.c==='me'){var u=add('me','',false);u.textContent=m.t}else add(m.c,m.h,false)})}else greet();
 chips.innerHTML=T.qa.map(chipHtml).join('');
 box.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('[data-ask],[data-act],.uv-clr');if(!b||!box.contains(b))return;
  if(b.classList.contains('uv-clr')){hist=[];ctx={};qs=[];log.innerHTML='';save();greet();inp.focus();return}
  if(b.dataset.ask)send(b.dataset.ask);else doAct(b.dataset.act,b.textContent)});
 form.addEventListener('submit',function(e){e.preventDefault();var v=inp.value;inp.value='';send(v);inp.focus()});
 inp.addEventListener('keydown',function(e){
  if(e.key==='ArrowUp'&&qs.length){e.preventDefault();qi=Math.max(0,qi-1);inp.value=qs[qi]||''}
  else if(e.key==='ArrowDown'&&qs.length){e.preventDefault();qi=Math.min(qs.length,qi+1);inp.value=qs[qi]||''}
  else if(e.key==='Escape')inp.value=''});
 log.scrollTop=log.scrollHeight;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
