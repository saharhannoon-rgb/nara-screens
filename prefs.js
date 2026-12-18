/* Shared preferences for every page: dark mode and Arabic.
   Load in <head>: <script src="prefs.js"></script> */
(function () {
  const get = (k, d) => { try { return localStorage.getItem(k) || d; } catch (e) { return d; } };
  const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const root = document.documentElement;

  /* ---------- Role: Voice whisper and call actions are for team leads and managers only ---------- */
  const role = get('naraRole', 'admin');
  if (role !== 'lead' && role !== 'manager') root.classList.add('no-sup');

  /* ---------- Data scope by role ----------
     Agent: own calls. Team lead: own team. Manager: the teams they manage. Admin: everything. */
  const TEAM_OF = {
    'Samir ib': 'Ehab Team', 'Haidar Al': 'Ehab Team', 'Amir Ab': 'Ehab Team', 'Fatima Ta': 'Ehab Team', 'Reham Kh': 'Ehab Team',
    'Khaled A': 'Diab Team', 'Khadhir Mo': 'Diab Team', 'Musa Ha': 'Diab Team',
    'Razan Al': 'Turki Team', 'Jannat Ki': 'Turki Team', 'Salsabil Al': 'Turki Team', 'Wiam Sa': 'Turki Team', 'Ablaa Ali': 'Turki Team',
    'Bechir Ab': 'Muazz Team'
  };
  const MY = { admin: { teams: null }, manager: { teams: ['Ehab Team', 'Diab Team'] }, lead: { teams: ['Ehab Team'] }, agent: { me: 'Fatima Ta', teams: ['Ehab Team'] } }[role] || { teams: null };
  const norm = n => String(n).replace(/…$/, '').trim();
  window.naraScope = {
    role, me: MY.me || null, teams: MY.teams,
    teamOf: n => TEAM_OF[norm(n)],
    can(name) { name = norm(name); if (role === 'agent') return name === MY.me; if (!MY.teams) return true; return MY.teams.includes(TEAM_OF[name]); },
    canTeam(t) { return !MY.teams || MY.teams.includes(t); },
    label() { return role === 'agent' ? 'Your calls only' : !MY.teams ? 'All teams' : MY.teams.join(' and '); }
  };

  /* ---------- Dark mode ---------- */
  const css = document.createElement('style');
  css.textContent =
    'html.no-sup [data-sup]{display:none!important}' +
    'html.dark{filter:invert(.9) hue-rotate(180deg);background:#fff}' +
    'html.dark img,html.dark video,html.dark .keep-color{filter:invert(1) hue-rotate(180deg)}' +
    '[style*="-9999px"],.sr{position:absolute!important;left:auto!important;right:auto!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important}' +
    'html[dir=rtl] p,html[dir=rtl] td,html[dir=rtl] q,html[dir=rtl] .ins p,html[dir=rtl] .alert span,html[dir=rtl] .att span,html[dir=rtl] .obj,html[dir=rtl] dd,html[dir=rtl] .tm b,html[dir=rtl] .tm span,html[dir=rtl] .num,html[dir=rtl] .stats b,html[dir=rtl] .mono,html[dir=rtl] code{unicode-bidi:plaintext}html[dir=rtl] *{letter-spacing:0!important}' +
    'html[dir=rtl] body{font-family:"IBM Plex Sans Arabic",Inter,system-ui,sans-serif}' +
    'html[dir=rtl] .st{position:static!important}' +
    'html[dir=rtl] .search svg{left:auto;right:12px}html[dir=rtl] .search input{padding:0 36px 0 12px}' +
    'html[dir=rtl] #nav{border-right:0;border-left:1px solid #E2E8F0}' +
    'html[dir=rtl] .drawer{right:auto;left:0;border-left:0;border-right:1px solid #E2E8F0}' +
    'html[dir=rtl] .cp,html[dir=rtl] .kv dd{text-align:left}' +
    'html[dir=rtl] svg path[d^="M9 6l6 6"],html[dir=rtl] svg path[d^="M15 18l-6-6"],html[dir=rtl] svg path[d^="M5 12h14"]{transform:scaleX(-1);transform-origin:center;transform-box:fill-box}';
  document.head.appendChild(css);
  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap';
  document.head.appendChild(font);

  const setTheme = (t) => { root.classList.toggle('dark', t === 'dark'); put('naraTheme', t); sync(); };
  setTheme(get('naraTheme', 'light'));

  /* ---------- Arabic ---------- */
  const AR = {
    'My day': 'يومي', 'Clients': 'العملاء', 'Calls': 'المكالمات', 'Agents': 'الوكلاء', 'Reports': 'التقارير',
    'Dashboard': 'لوحة التحكم', 'Advanced dashboard': 'لوحة التحكم المتقدمة', 'Lead management': 'إدارة العملاء المحتملين',
    'Live calls': 'المكالمات المباشرة', 'Call history': 'المكالمات الأخيرة', 'Agent monitoring': 'مراقبة الوكلاء',
    'Agent dashboard': 'لوحة الوكلاء', 'Teams': 'الفرق', 'Managers': 'المديرون', 'Agent targets': 'أهداف الوكلاء',
    'CDR report': 'تقرير سجلات المكالمات', 'Soon': 'قريباً', 'Powered by Convext': 'بدعم من Convext',
    'Administrator': 'مسؤول', 'Manager': 'مدير', 'Team lead': 'قائد فريق', 'Agent': 'وكيل', 'Retention agent': 'وكيل احتفاظ', 'Admin': 'مدير النظام',
    'Phone': 'الهاتف', 'Command view': 'عرض القيادة', 'Live': 'مباشر', 'Phone offline': 'الهاتف غير متصل', 'Streaming': 'بث مباشر',
    'Spot risk early. Catch high-probability deals before they slip, with every call scored in real time.': 'اكتشف المخاطر مبكراً، والتقط الصفقات الواعدة قبل أن تضيع، مع تقييم كل مكالمة لحظياً.',
    'Total calls': 'إجمالي المكالمات', 'High probability': 'احتمالية عالية', 'Deals closed': 'صفقات مغلقة', 'Risk flagged': 'مخاطر مُعلَّمة',
    'Today': 'اليوم', 'Yesterday': 'أمس', 'All time': 'كل الأوقات', 'Reset filters': 'إعادة ضبط الفلاتر',
    'All teams': 'كل الفرق', 'All agents': 'كل الوكلاء', 'All agent types': 'كل أنواع الوكلاء', 'All statuses': 'كل الحالات',
    'All calls': 'كل المكالمات', 'At risk': 'معرّضة للخطر', 'Strong close': 'إغلاق قوي', 'All sentiment': 'كل المشاعر',
    'All risk profiles': 'كل ملفات المخاطر', 'All outcomes': 'كل النتائج', 'Pending': 'قيد الانتظار', 'In Progress': 'قيد التنفيذ',
    'Skipped': 'تم التخطي', 'Failed': 'فشل', 'Ready': 'جاهز', 'Yes': 'نعم', 'No': 'لا',
    'Score %': 'التقييم %', 'Interaction quality %': 'جودة التفاعل %', 'Duration (min)': 'المدة (دقيقة)', 'Close probability %': 'احتمالية الإغلاق %',
    'Customize columns': 'تخصيص الأعمدة', 'Rows per page': 'صفوف في الصفحة', 'Prev': 'السابق', 'Next': 'التالي',
    'Time': 'الوقت', 'Call type': 'نوع المكالمة', 'Score': 'التقييم', 'Client sentiment': 'مشاعر العميل', 'Interaction quality': 'جودة التفاعل',
    'Primary objection': 'الاعتراض الرئيسي', 'Effective': 'فعّالة', 'Risk profile': 'ملف المخاطر', 'Close probability': 'احتمالية الإغلاق',
    'Afaq insights': 'رؤى آفاق', 'Call ID': 'رقم المكالمة', 'Client ID': 'رقم العميل', 'Objection': 'الاعتراض', 'Client details': 'تفاصيل العميل',
    'Sales': 'مبيعات', 'Retention': 'احتفاظ', 'Risk': 'مخاطر', 'Positive': 'إيجابي', 'Neutral': 'محايد', 'Negative': 'سلبي',
    'Clear': 'سليم', 'Flagged': 'مُعلَّم', 'Lost': 'خسارة', 'Won': 'ربح', 'Processing…': 'قيد المعالجة…',
    'Need attention': 'تحتاج انتباه', 'Needs attention': 'تحتاج انتباه', 'Avg. score': 'متوسط التقييم', 'Longest call': 'أطول مكالمة',
    'Compliance': 'الامتثال', 'Started': 'البداية', 'Attention': 'التنبيه', 'Actions': 'الإجراءات', 'Listen': 'استماع', 'Listening…': 'جارٍ الاستماع…', 'Alerts': 'التنبيهات', 'On target': 'ضمن الهدف', 'Live call monitor': 'مراقبة المكالمات المباشرة', 'active': 'نشطة', 'Open live calls': 'فتح المكالمات المباشرة', 'No live calls right now': 'لا توجد مكالمات مباشرة الآن', 'No alerts on this call': 'لا توجد تنبيهات على هذه المكالمة', 'Agent performance vs target': 'أداء الوكلاء مقابل الهدف', 'Daily': 'يومي', 'Monthly': 'شهري', 'Results': 'النتائج', 'Revenue': 'الإيرادات', 'Target progress': 'التقدم نحو الهدف', 'No daily target assigned': 'لا يوجد هدف يومي', 'Drop-off funnel': 'مسار التسرّب', 'Where calls stop moving forward': 'أين تتوقف المكالمات عن التقدم', 'Connected': 'متصل', 'Pitched': 'تم العرض', 'Objection phase': 'مرحلة الاعتراض', 'Deposited': 'أودع', 'From': 'من', 'To': 'إلى', 'View': 'عرض', 'Good morning': 'صباح الخير', 'Team pulse': 'نبض الفريق', 'How agents sound across today\'s calls': 'كيف يبدو الوكلاء في مكالمات اليوم', 'Agent motivation': 'تحفيز الوكلاء', 'High energy': 'طاقة عالية', 'Engaged': 'متفاعل', 'Low / fatigued': 'منخفض / متعب', 'Super AI brief · Today': 'ملخص الذكاء الفائق · اليوم', 'Ask a follow-up': 'اسأل سؤال متابعة', 'Calls today': 'مكالمات اليوم', 'Conversion': 'التحويل', 'Revenue MTD': 'الإيرادات منذ بداية الشهر', 'vs yesterday': 'مقارنة بالأمس', 'vs last month': 'مقارنة بالشهر الماضي', 'Live now': 'مباشر الآن', 'Avg score': 'متوسط التقييم', 'Longest': 'الأطول', 'Online agents': 'الوكلاء المتصلون', 'Team signals': 'إشارات الفريق', 'Pick a signal to see who drives it': 'اختر إشارة لترى من يقف وراءها', 'Energy': 'الطاقة', 'Stress': 'التوتر', 'Focus': 'التركيز', 'Talk': 'الكلام', 'Silence': 'الصمت', 'Highest energy': 'الأعلى طاقة', 'Most stressed': 'الأكثر توتراً', 'Most focused': 'الأكثر تركيزاً', 'Talks the most': 'الأكثر كلاماً', 'Longest silences': 'أطول فترات صمت', 'Spotlight': 'تحت الضوء', 'Who stood out in this period': 'من برز في هذه الفترة', 'Top performer': 'الأفضل أداءً', 'Most improved': 'الأكثر تحسناً', 'Biggest deal today': 'أكبر صفقة اليوم', 'No deals yet today': 'لا توجد صفقات اليوم بعد', 'It will show here once a deal closes.': 'ستظهر هنا عند إغلاق صفقة.', 'Coaching queue': 'قائمة التدريب', 'Agents with the lowest scores': 'الوكلاء أصحاب أدنى التقييمات', 'View calls': 'عرض المكالمات', 'Last 7 days': 'آخر 7 أيام', 'Last 30 days': 'آخر 30 يوماً', 'Sample data for the design.': 'بيانات تجريبية للتصميم.', 'Ask super AI: who needs coaching?': 'اسأل الذكاء الفائق: من يحتاج تدريباً؟', 'calls': 'مكالمات', 'Review every lead, prioritize the next action, and keep follow-up moving.': 'راجع كل عميل محتمل، ورتّب الإجراء التالي حسب الأولوية، وحافظ على استمرار المتابعة.', 'Total leads': 'إجمالي العملاء المحتملين', 'Action required': 'يتطلب إجراء', 'Follow-up required': 'تتطلب متابعة', 'New': 'جديد', 'Contacted': 'تم التواصل', 'Interested': 'مهتم', 'Call back requested': 'طلب معاودة الاتصال', 'Deposited / Converted': 'أودع / تحوّل', 'Not interested': 'غير مهتم', 'Unreachable': 'تعذّر الوصول', 'Unmapped': 'غير مصنّف', 'Lead status': 'حالة العميل المحتمل', 'All lead statuses': 'كل حالات العملاء المحتملين', 'All account statuses': 'كل حالات الحساب', 'All next actions': 'كل الإجراءات التالية', 'Account status': 'حالة الحساب', 'Suspended': 'معلّق', 'Closed': 'مغلق', 'AI brief': 'ملخص الذكاء الاصطناعي', 'No brief yet': 'لا يوجد ملخص بعد', 'No next action yet': 'لا يوجد إجراء تالٍ بعد', 'Account': 'الحساب', 'of': 'من', 'Reset': 'إعادة تعيين', 'Rows': 'الصفوف', 'List view': 'عرض القائمة', 'Search name, phone or lead ID…': 'ابحث بالاسم أو الهاتف أو رقم العميل…', 'No leads match these filters.': 'لا يوجد عملاء محتملون يطابقون هذه الفلاتر.', 'Sample leads for the design. Names and numbers are masked.': 'بيانات تجريبية للتصميم. الأسماء والأرقام مخفية.', 'Client information': 'معلومات العميل', 'First name': 'الاسم الأول', 'Last name': 'اسم العائلة', 'Phone number': 'رقم الهاتف', 'Confirmed lead status': 'حالة العميل المؤكدة', 'Lead overview': 'نظرة عامة', 'Lead ID': 'رقم العميل المحتمل', 'Brief updated': 'تحديث الملخص', 'Next action updated': 'تحديث الإجراء التالي', 'Lead intelligence': 'تحليلات العميل المحتمل', 'Reason': 'السبب', 'Timing': 'التوقيت', 'Priority': 'الأولوية', 'Low': 'منخفضة', 'Medium': 'متوسطة', 'Date': 'التاريخ', 'Duration': 'المدة', 'Outcome': 'النتيجة', 'AI summary': 'ملخص الذكاء الاصطناعي', 'Evaluated': 'تم التقييم', 'Save changes': 'حفظ التغييرات', 'Changes saved': 'تم حفظ التغييرات', 'Back to leads': 'العودة للعملاء المحتملين', 'Not generated yet': 'لم يُنشأ بعد', 'Sample data for the design. Client details are masked.': 'بيانات تجريبية للتصميم. تفاصيل العميل مخفية.', 'Open': 'فتح', 'Locked': 'مقفل', 'Play recording': 'تشغيل التسجيل', 'Pause recording': 'إيقاف التسجيل مؤقتاً', 'RECORDING': 'التسجيل',
    'Voice whisper': 'همس صوتي', 'Call actions': 'إجراءات المكالمة', 'Updates in real time': 'يتحدّث لحظياً',
    'Critical': 'حرج', 'High': 'عالٍ', 'Normal': 'عادي', 'Critical alert': 'تنبيه حرج', 'High alert': 'تنبيه عالٍ',
    'NaraFX is listening for the next meaningful signal.': 'NaraFX يستمع بانتظار الإشارة المهمة التالية.',
    'No live calls match these filters.': 'لا توجد مكالمات مباشرة تطابق هذه الفلاتر.',
    'History': 'السجل', 'New session': 'جلسة جديدة', 'All history': 'كل السجل', 'Hello, QA': 'مرحباً، QA',
    'Ask anything about your calls, agents and teams.': 'اسأل أي شيء عن مكالماتك ووكلائك وفرقك.', 'Tools': 'الأدوات', 'Thinking': 'التفكير',
    'Create your panel': 'أنشئ لوحتك', 'Pin charts and answers into your own dashboard': 'ثبّت الرسوم والإجابات في لوحتك الخاصة',
    'Calls mentioning gold': 'مكالمات تذكر الذهب', 'Missed calls by team': 'المكالمات الفائتة حسب الفريق', 'Top agents by score': 'أفضل الوكلاء تقييماً', 'Avg. call duration trend': 'اتجاه متوسط مدة المكالمة',
    'Call review': 'مراجعة المكالمة', 'Call score': 'تقييم المكالمة', 'Tone signal': 'نبرة الصوت', 'Customer satisfaction': 'رضا العميل',
    'Transcript': 'النص الكامل', 'Call chat': 'محادثة المكالمة', 'No speech': 'بدون كلام', 'Client': 'العميل',
    'Narafx debrief': 'ملخص Narafx', '32 behavioral signals extracted': 'تم استخراج 32 إشارة سلوكية', 'High-yield insight': 'رؤية عالية القيمة',
    'Performance evaluation': 'تقييم الأداء', '2 coaching focus areas': 'مجالان للتدريب', 'Agent proficiency and skills': 'كفاءة الوكيل ومهاراته',
    'Engagement and conversion': 'التفاعل والتحويل', 'Engagement and conversion scores for this call show here.': 'تظهر هنا تقييمات التفاعل والتحويل لهذه المكالمة.',
    'Active listening': 'الإصغاء الفعّال', 'Product knowledge': 'معرفة المنتج', 'Call strategy focus': 'التركيز على استراتيجية المكالمة', 'Negotiation skills': 'مهارات التفاوض', 'Rapport and time management': 'بناء العلاقة وإدارة الوقت',
    'Name': 'الاسم', 'TP number': 'رقم TP', 'Notes': 'ملاحظات', 'Did not speak': 'لم يتحدث', 'Next steps': 'الخطوات التالية',
    'Follow up on open communication': 'متابعة التواصل المفتوح', 'Benchmarks': 'المقارنات', 'This call': 'هذه المكالمة', 'Your average': 'متوسطك', 'Team average': 'متوسط الفريق',
    'Call ended · read-only': 'انتهت المكالمة · للقراءة فقط', 'No messages during this call': 'لا رسائل خلال هذه المكالمة',
    "This call has ended. You can read past messages, but you can't send new ones.": 'انتهت هذه المكالمة. يمكنك قراءة الرسائل السابقة لكن لا يمكنك إرسال رسائل جديدة.',
    'Export': 'تصدير', 'All': 'الكل', 'Messages': 'الرسائل', 'Coaching': 'توجيه', 'Signals': 'الإشارات', 'Signals for this call show here.': 'تظهر هنا إشارات هذه المكالمة.',
    'Welcome back.': 'مرحباً بعودتك.', 'The floor is': 'القاعة', 'listening.': 'تستمع.', 'LISTEN · UNDERSTAND · ACT': 'استمع · افهم · تصرّف',
    'AGENT': 'الوكيل', 'CLIENT': 'العميل', 'AI analysis': 'تحليل ذكي', 'ACCURACY': 'الدقة', 'CALLS PROCESSED': 'مكالمة تمت معالجتها', 'LATENCY': 'زمن الاستجابة',
    'ALL SYSTEMS OPERATIONAL': 'كل الأنظمة تعمل', 'WELCOME BACK': 'مرحباً بعودتك', 'Sign in to': 'سجّل الدخول إلى', 'SIGN IN AS': 'الدخول بصفة',
    'Every screen, every team': 'كل الشاشات، كل الفرق', 'Your teams and targets': 'فرقك وأهدافك', 'Your team, live': 'فريقك، مباشرة', 'Your calls and dialer': 'مكالماتك والاتصال',
    'EMAIL ADDRESS': 'البريد الإلكتروني', 'PASSWORD': 'كلمة المرور', 'Remember me': 'تذكرني', 'ACCESS PLATFORM': 'دخول المنصة', 'OR': 'أو',
    'Sign in with Google': 'الدخول عبر Google', 'Login': 'دخول', '© 2026 AFAQ · Secure · Encrypted · Private': '© 2026 آفاق · آمن · مشفّر · خاص',
    'Search…': 'بحث…', 'Search agent, client or keyword…': 'ابحث عن وكيل أو عميل أو كلمة…', 'Ask about calls, agents, scores or trends…': 'اسأل عن المكالمات أو الوكلاء أو التقييمات أو الاتجاهات…',
    'Messages are closed for this call': 'الرسائل مغلقة لهذه المكالمة', 'you@company.com': 'you@company.com',
    'Collapse menu': 'طي القائمة', 'Expand menu': 'توسيع القائمة', 'Switch role': 'تبديل الدور', 'Table view': 'عرض الجدول', 'Card view': 'عرض البطاقات',
    'Silent monitoring': 'مراقبة صامتة', 'Hear the call without being heard': 'استمع للمكالمة دون أن يسمعك أحد', 'Join conference': 'الانضمام للمكالمة',
    'Agent and customer can hear you': 'يسمعك الوكيل والعميل', 'End call': 'إنهاء المكالمة', 'Ends the call for the agent and customer': 'ينهي المكالمة للوكيل والعميل',
    'End this call?': 'إنهاء هذه المكالمة؟', 'Cancel': 'إلغاء', 'In conference': 'في المكالمة', 'Notifications': 'الإشعارات',
    'Send message': 'إرسال رسالة', 'Active call': 'مكالمة نشطة', 'Live transcript': 'النص المباشر', 'Voice activity': 'نشاط الصوت', 'Now · Live tip': 'الآن · نصيحة مباشرة',
    'Guide': 'إرشاد', 'Say': 'قل', 'Tip history': 'سجل النصائح', 'Stop whisper': 'إيقاف الهمس', 'Send': 'إرسال', 'Hang up': 'إنهاء', 'Mute': 'كتم', 'Hold': 'انتظار', 'Keypad': 'لوحة الأرقام',
    'Your status': 'حالتك', 'Active': 'نشط', 'Good': 'جيد', 'Listening': 'استماع', 'Whispering': 'همس', 'Talking': 'تحدث', 'AFAQ Phone': 'هاتف آفاق', 'Status': 'الحالة',
    'Agent speaking': 'الوكيل يتحدث', 'Client speaking': 'العميل يتحدث', 'Write a message to the agent…': 'اكتب رسالة للوكيل…',
    "You're whispering. Only the agent can hear you.": 'أنت تهمس الآن. الوكيل فقط يسمعك.',
    'Dialing…': 'جارٍ الاتصال…', 'Hot leads': 'العملاء الأكثر جاهزية', 'Add-on': 'إضافة مدفوعة', "Each agent's leads most likely to convert now, ranked for the end-of-month push.": 'العملاء الأقرب للتحويل الآن لكل وكيل، مرتّبين لدفعة نهاية الشهر.',
    'Hot leads opens soon': 'تُفتح قريباً', 'See a preview': 'عرض معاينة', 'Close preview': 'إغلاق المعاينة', 'days': 'أيام', 'hours': 'ساعات',
    'Very likely (80%+)': 'مرجّح جداً (80%+)', 'Call these first': 'اتصل بهؤلاء أولاً', 'Agents with hot leads': 'وكلاء لديهم عملاء جاهزون', 'Avg. close probability': 'متوسط احتمالية الإغلاق',
    'Across all agents': 'لكل الوكلاء', 'Of the selected team': 'من الفريق المختار', 'Of listed leads': 'من العملاء المعروضين', 'Monthly target': 'الهدف الشهري',
    'Best time to call': 'أفضل وقت للاتصال', 'Send to agent': 'إرسال للوكيل', 'Sent': 'تم الإرسال', 'Search lead or agent…': 'ابحث عن عميل أو وكيل…', 'No hot leads match these filters.': 'لا يوجد عملاء يطابقون هذه الفلاتر.',
    'Paid add-on': 'إضافة مدفوعة', 'Team summary': 'ملخص الفريق', 'Warm leads': 'عملاء دافئون', 'Call today': 'اتصل اليوم', 'Call this week': 'اتصل هذا الأسبوع',
    'Month-end callbacks': 'طلبات اتصال نهاية الشهر', 'No call in 24 hours': 'بدون اتصال منذ 24 ساعة', 'Need a call now': 'تحتاج اتصالاً الآن', 'Converted this window': 'تحويلات هذه الفترة',
    'Why this lead': 'لماذا هذا العميل', 'Interest': 'الاهتمام', 'Last call': 'آخر مكالمة', 'Next action': 'الإجراء التالي', 'Lead': 'العميل', 'Call': 'اتصال', 'Call lead': 'الاتصال بالعميل',
    'Hot and warm': 'ساخن ودافئ', 'Hot only': 'ساخن فقط', 'Warm only': 'دافئ فقط', 'All signals': 'كل الإشارات', 'Month-end callback': 'اتصال نهاية الشهر', 'Gold': 'الذهب', 'Oil': 'النفط',
    'Follow-up due': 'متابعة مستحقة', 'Any last call': 'أي آخر مكالمة', 'Show cold': 'إظهار البارد', 'Why this score': 'سبب التقييم', 'What the lead said': 'ما قاله العميل', 'Market': 'السوق',
    'Suggested opening': 'افتتاحية مقترحة', 'Assigned agent': 'الوكيل المسؤول', 'Reassign': 'إعادة التعيين', 'Lead history': 'سجل العميل', 'Play recording': 'تشغيل التسجيل', 'Total': 'المجموع',
    "You don't have access to this page": 'ليس لديك صلاحية لهذه الصفحة', 'Turn on month-end demo': 'تشغيل عرض نهاية الشهر', 'Turn off demo': 'إيقاف العرض',
    'Billing': 'الفوترة', 'Settings': 'الإعدادات', 'IP allow-list': 'قائمة عناوين IP المسموح بها', 'Break': 'استراحة', 'Offline': 'غير متصل', 'Available': 'متاح', 'On call': 'في مكالمة', 'Dial a number or extension': 'اطلب رقماً أو تحويلة', 'Number or Ext': 'رقم أو تحويلة', 'Direct call': 'اتصال مباشر', 'Your calls only': 'مكالماتك فقط', 'Showing': 'يعرض', "You're not on a call right now.": 'لست في مكالمة الآن.', 'Mark as addressed': 'تم التنفيذ', 'Helpful': 'مفيدة', 'Not helpful': 'غير مفيدة', 'Optional comment…': 'تعليق اختياري…', 'Save': 'حفظ', 'Caller profile': 'ملف المتصل', 'Customer intelligence': 'معلومات العميل', 'Language': 'اللغة', 'Calls so far': 'عدد المكالمات', 'Experience level': 'مستوى الخبرة', 'Beginner': 'مبتدئ', 'Intermediate': 'متوسط', 'Expert': 'خبير', 'Away': 'بعيد', 'NaraFX Phone': 'هاتف NaraFX', 'Message your team lead': 'راسل قائد فريقك', "You're on the call.": 'أنت في المكالمة.', 'Tips you mark as addressed show here.': 'تظهر هنا النصائح التي نفذتها.', 'Hide phone': 'إخفاء الهاتف', 'Open phone': 'فتح الهاتف', 'Call controls': 'التحكم بالمكالمة', 'Strong buying signal': 'إشارة شراء قوية', 'Heating up': 'يزداد اهتماماً', 'Country': 'الدولة', 'Experience': 'الخبرة', 'Goal': 'الهدف', 'Assets': 'الأصول', 'Availability': 'التوفر', 'Confidence level': 'مستوى الثقة', 'Sample profile for the design.': 'ملف تجريبي للتصميم.', 'Dark mode': 'الوضع الداكن', 'Light mode': 'الوضع الفاتح'
  };
  const ATTRS = ['placeholder', 'aria-label', 'title'];
  const orig = new WeakMap();
  let lang = get('naraLang', 'en');
  const tx = (s) => { const k = s.trim(); return AR[k] ? s.replace(k, AR[k]) : s; };
  const walk = (node) => {
    if (lang !== 'ar') return;
    const it = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, null);
    let n; while ((n = it.nextNode())) {
      if (!n.nodeValue.trim() || n.parentNode.closest('script,style,code')) continue;
      const v = tx(n.nodeValue); if (v !== n.nodeValue) { if (!orig.has(n)) orig.set(n, n.nodeValue); n.nodeValue = v; }
    }
    (node.querySelectorAll ? [node, ...node.querySelectorAll('*')] : []).forEach(el => {
      if (!el.getAttribute) return;
      ATTRS.forEach(a => { const v = el.getAttribute(a); if (v && AR[v.trim()]) { if (!el.dataset['o' + a.replace('-', '')]) el.dataset['o' + a.replace('-', '')] = v; el.setAttribute(a, AR[v.trim()]); } });
      if (el.tagName === 'OPTION' && AR[el.textContent.trim()]) el.textContent = AR[el.textContent.trim()];
    });
  };
  let mo;
  const setLang = (l) => {
    put('naraLang', l);
    if (lang === 'ar' && l === 'en') { lang = l; location.reload(); return; }
    lang = l;
    root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
    if (l === 'ar' && document.body) {
      walk(document.body);
      if (!mo) { mo = new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) walk(n); else if (n.nodeType === 3 && n.parentNode) walk(n.parentNode); }))); mo.observe(document.body, { childList: true, subtree: true }); }
    }
    sync();
  };
  root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.addEventListener('DOMContentLoaded', () => { if (lang === 'ar') setLang('ar'); sync(); });

  /* ---------- Buttons: any element with data-pref="theme" or data-pref="lang" ---------- */
  function sync() {
    document.querySelectorAll('[data-pref=theme]').forEach(b => {
      const dark = root.classList.contains('dark');
      b.setAttribute('aria-pressed', dark);
      b.setAttribute('aria-label', dark ? (lang === 'ar' ? 'الوضع الفاتح' : 'Light mode') : (lang === 'ar' ? 'الوضع الداكن' : 'Dark mode'));
      b.title = b.getAttribute('aria-label');
    });
    document.querySelectorAll('[data-pref=lang]').forEach(b => {
      const lab = b.querySelector('.lbl-lang') || b;
      lab.textContent = lang === 'ar' ? 'EN' : 'ع';
      b.setAttribute('aria-label', lang === 'ar' ? 'English' : 'العربية');
      b.title = b.getAttribute('aria-label');
    });
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pref]'); if (!b) return;
    if (b.dataset.pref === 'theme') setTheme(root.classList.contains('dark') ? 'light' : 'dark');
    if (b.dataset.pref === 'lang') setLang(lang === 'ar' ? 'en' : 'ar');
  });
  window.naraPrefs = { setTheme, setLang, sync };
})();
