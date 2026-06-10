/**
 * Translations dictionary for the NexGen IT Algeria application.
 * Supports English ('en') and Arabic ('ar') versions.
 */

export type Language = 'en' | 'ar';

export interface TranslationSet {
  // Navigation / Header
  ourEquipment: string;
  b2bQuickQuote: string;
  ourExpertise: string;
  supportHotline: string;
  call: string;
  quoteBasket: string;
  brandSub: string;

  // Hero Section
  heroLocationBadge: string;
  heroHeadline1: string;
  heroHeadlineHighlight: string;
  heroHeadline2: string;
  heroSubtext: string;
  nationwideDelivery: string;
  hardwareWarranty: string;
  technicalSupport: string;
  certifiedGenuine: string;
  exploreCatalog: string;
  activeBackbone: string;
  synced: string;
  active4g: string;
  powerInjection: string;
  securedConnection: string;
  telemetryMainframe: string;

  // Catalog / Filter
  catalogTitle: string;
  catalogTitleHighlight: string;
  catalogSubtitle: string;
  searchPlaceholder: string;
  resultsCount: string;
  fastSupport: string;
  noEquipmentFound: string;
  adjustFilters: string;
  resetFilters: string;
  viewSpecs: string;
  addToB2BQuote: string;
  addedToQuote: string;

  // Categories
  catAll: string;
  catOptics: string;
  catRouters: string;
  catFiber: string;
  catPoe: string;

  // Logistics / Sidebar Section
  logisticsSubtitle: string;
  logisticsTitle: string;
  logisticsDesc: string;
  qaTitle: string;
  qaDesc: string;
  compatibilityTitle: string;
  compatibilityDesc: string;
  hotlineTitle: string;
  hotlineDesc: string;
  urgentCallingTitle: string;
  urgentCallingAction: string;

  // Form
  formTitle: string;
  formSubtitle: string;
  labelFullName: string;
  placeholderFullName: string;
  labelCompany: string;
  placeholderCompany: string;
  labelEmail: string;
  placeholderEmail: string;
  labelPhone: string;
  placeholderPhone: string;
  labelWilaya: string;
  labelMessage: string;
  placeholderMessage: string;
  btnSubmitForm: string;
  btnWhatsAppForm: string;
  formSuccessTitle: string;
  formSuccessDesc: string;
  formSuccessReturning: string;

  // Modal / Product Details
  specsTitle: string;
  ledSimulation: string;
  ledScramble: string;
  ledStable: string;
  ledNoLink: string;
  ledExplanationTitle: string;
  ledExplanationDesc: string;
  poeSequencerTitle: string;
  poeSequencerDesc: string;
  poeKeyAdvantage: string;
  poeKeyAdvantageDesc: string;
  tableHeaderParam: string;
  tableHeaderVal: string;
  wholsalePricingTitle: string;
  wholsalePricingDesc: string;

  // Cart Drawer
  drawerTitle: string;
  drawerSubtitle: string;
  drawerEmpty: string;
  drawerSelectEquipment: string;
  drawerEstimatedTitle: string;
  drawerEstimatedDesc: string;
  drawerAssignedEngineer: string;
  drawerRefName: string;
  drawerWhatsApp: string;
  drawerSubmitForm: string;
  drawerReturn: string;

  // Footer
  footerAbout: string;
  footerDirectSupport: string;
  footerQuickNav: string;
  footerConnect: string;
  footerMediaSub: string;
  footerAddress: string;
  footerOfficeText: string;
  footerCopyright: string;
  footerCompliance: string;

  // New missing keys
  supportServices: string;
  aboutCertifications: string;
  consultingTitle: string;
  consultingDesc: string;
  urgentDeploymentText: string;
  submitQuoteRequest: string;
  getInTouchText: string;
  quoteSuccessTitle: string;
  quoteSuccessDesc: string;
  returningToForm: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  companyNameLabel: string;
  companyNamePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  destinationLabel: string;
  requirementsLabel: string;
  requirementsPlaceholder: string;
  submitQuoteBtn: string;
  whatsappContact: string;
  aboutTitle: string;
  aboutSubtitle: string;
  aboutPillar1Title: string;
  aboutPillar1Desc: string;
  aboutPillar2Title: string;
  aboutPillar2Desc: string;
  aboutPillar3Title: string;
  aboutPillar3Desc: string;
  footerDesc: string;
  directSupport: string;
  quickNav: string;
  fnSfp: string;
  fnRouter: string;
  fnConverter: string;
  fnPoe: string;
  connectWithUs: string;
  socialDesc: string;
  mainOffice: string;
  copyright: string;
  certifiedFulfillment: string;
  closeModal?: string;
  summaryOverview?: string;
  modelLabel?: string;
  engineeringSpec?: string;
}

export const uiTranslations: Record<Language, TranslationSet> = {
  en: {
    ourEquipment: "Our Equipment",
    b2bQuickQuote: "B2B Quick Quote",
    ourExpertise: "Our Expertise",
    supportHotline: "Support Hotline",
    call: "Call",
    quoteBasket: "Quote Basket",
    brandSub: "Algeria Infrastructure",

    heroLocationBadge: "Enterprise Network Solutions — Algeria (Algiers Hub)",
    heroHeadline1: "NexGen IT",
    heroHeadlineHighlight: "Infrastructure",
    heroHeadline2: "",
    heroSubtext: "NexGen IT delivers premier fiber optics interconnection, Gigabit transmission, and active PoE solutions. We empower Algerian enterprises to scale their network backbone with 100% certified reliability.",
    nationwideDelivery: "Nationwide Delivery",
    hardwareWarranty: "Hardware Warranty",
    technicalSupport: "Technical Support",
    certifiedGenuine: "Certified Genuine",
    exploreCatalog: "Explore B2B Catalog",
    activeBackbone: "SFP+ Backbone 10G",
    synced: "Synced",
    active4g: "4G Active",
    powerInjection: "Active PoE Smart",
    securedConnection: "Secured Connection",
    telemetryMainframe: "NEXGEN_MAIN_FRAME",

    catalogTitle: "NexGen Certified",
    catalogTitleHighlight: "Network Hardware & Solutions",
    catalogSubtitle: "Filter our enterprise telecom and IT hardware portfolio. Add modules to your interactive quote basket to get customized wholesale pricing.",
    searchPlaceholder: "Search by Cisco, TCL, 10G, PoE, Fiber...",
    resultsCount: "Results: {count} of {total} hardware item(s)",
    fastSupport: "Fast Technical Support: 0784864016",
    noEquipmentFound: "No equipment found",
    adjustFilters: "Try adjusting your filters or resetting the search bar.",
    resetFilters: "Reset filters",
    viewSpecs: "Specifications",
    addToB2BQuote: "Add to Quote",
    addedToQuote: "Added to Quote Box",

    catAll: "All",
    catOptics: "Optics & Transceivers",
    catRouters: "Enterprise Routers",
    catFiber: "Fiber Transmission",
    catPoe: "Power over Ethernet",

    logisticsSubtitle: "NexGen Support Services",
    logisticsTitle: "Network Logistics Across Algeria",
    logisticsDesc: "Our local logistics hub based in Algeria guarantees record delivery times and streamlined direct supply chains for all 58 Wilayas (Algiers, Oran, Constantine, Hassi Messaoud, and more).",
    qaTitle: "Pre-shipment System Testing & QA",
    qaDesc: "Every single SFP module and active fiber converter is flashed, DOM-diagnosed, and local-loop stress-tested prior to hardware fulfillment.",
    compatibilityTitle: "100% Guaranteed Compatibility",
    compatibilityDesc: "Complete protocol matching and origin recognition authentication with your chassis switches (Cisco Catalyst, TP-Link, Huawei, Mikrotik, or Juniper).",
    hotlineTitle: "Technical Consulting & Support Hotline",
    hotlineDesc: "Full pre-sales and post-sales solution matching with our CCNA/CCNP engineers to optimize wire structures or active PoE budgets.",
    urgentCallingTitle: "Need hardware consulting for an urgent deployment?",
    urgentCallingAction: "Call our senior accounts engineer at",
    
    formTitle: "Submit B2B Quote Request",
    formSubtitle: "Get in touch directly with our logistics team in Algiers. Response guaranteed within 2 business hours.",
    labelFullName: "Your Full Name *",
    placeholderFullName: "e.g., Rezki Belkacem",
    labelCompany: "Company / Institution Name *",
    placeholderCompany: "e.g., NexGen IT",
    labelEmail: "Corporate Email Address *",
    placeholderEmail: "e.g., contact@company.dz",
    labelPhone: "Corporate Business Phone *",
    placeholderPhone: "e.g., 0784864016",
    labelWilaya: "Shipping Destination (Wilaya)",
    labelMessage: "Detailed technical requirements or specs",
    placeholderMessage: "Specify hardware models, expected quantities, or on-site deployment consultation needs...",
    btnSubmitForm: "Submit Quote Request",
    btnWhatsAppForm: "Contact via WhatsApp",
    formSuccessTitle: "Quote Request Submitted!",
    formSuccessDesc: "Your inquiry has been successfully transmitted. Our logistics engineers will contact you to finalize quotation specifications. For immediate assistance, call",
    formSuccessReturning: "Returning to form view in a few seconds...",

    specsTitle: "Exhaustive Specification Matrix",
    ledSimulation: "Active Diagnostic LEDs Simulation",
    ledScramble: "Toggle States",
    ledStable: "STABLE",
    ledNoLink: "NO LINK",
    ledExplanationTitle: "Explanation:",
    ledExplanationDesc: "Physical LEDs allow you to run at-a-glance diagnostic checks on site without needing a serial console. For instance, a slowly fading fiber green indicator alerts you to a physical break or excessive bending in the single-mode patch cable.",
    poeSequencerTitle: "Active PoE Safety Sequencer (TL-POE150S)",
    poeSequencerDesc: "Every time you bridge an RJ45 endpoint, the injector automatically processes this microsecond validation routine.",
    poeKeyAdvantage: "Key Premium Advantage:",
    poeKeyAdvantageDesc: "Unlike passive PoE blocks injecting raw 48V current indiscriminately, this active TP-Link injection mechanism detects load faults and eliminates over-saturations or networking port damage on legacy standard client devices.",
    tableHeaderParam: "Technical Parameter",
    tableHeaderVal: "Specification Value",
    wholsalePricingTitle: "Need a specialized bundle or custom wholesale volume pricing?",
    wholsalePricingDesc: "Consult with our accounts engineer via direct line",

    drawerTitle: "B2B Request for Quotation",
    drawerSubtitle: "Configure your equipment volumes. We will send you a customized B2B quotation with wholesale volume discounts mapped to your Wilaya.",
    drawerEmpty: "Your quote list is currently empty.",
    drawerSelectEquipment: "Select hardware components from the inventory",
    drawerEstimatedTitle: "SIMULATED ESTIMATED PRICE",
    drawerEstimatedDesc: "Standard B2B commercial estimates for these volumes are computed. Contact our local accounts manager to finalize wholesale trade discounts.",
    drawerAssignedEngineer: "Assigned Engineer:",
    drawerRefName: "REZKI B. (ALGIERS)",
    drawerWhatsApp: "Negotiate on WhatsApp (0784864016)",
    drawerSubmitForm: "Submit Corporate Inquiry Form",
    drawerReturn: "Return to hardware catalog",

    footerAbout: "Certified distributor of premier telecom and network hardware in Algeria. We guarantee the certified quality and operational compliance of our entire Cisco and TCL portfolio.",
    footerDirectSupport: "DIRECT ENGINEER SUPPORT",
    footerQuickNav: "QUICK NAVIGATION",
    footerConnect: "CONNECT WITH US",
    footerMediaSub: "Follow the NexGen IT technical community on social media to keep up with our latest hardware arrivals.",
    footerAddress: "Boulevard Mouloud Feraoun, Dar El Beïda 16033, Algiers, Algeria",
    footerOfficeText: "Main Office:",
    footerCopyright: "© 2026 NexGen IT. All rights reserved.",
    footerCompliance: "Certified Enterprise Network Equipment",

    // New missing keys
    supportServices: "Support Services",
    aboutCertifications: "NexGen IT Certifications",
    consultingTitle: "Pre-shipment System Testing & QA",
    consultingDesc: "Every single SFP module and active fiber converter is flashed, DOM-diagnosed, and local-loop stress-tested prior to hardware fulfillment.",
    urgentDeploymentText: "Need hardware consulting for an urgent deployment? Call our senior accounts engineer at 0784864016",
    submitQuoteRequest: "Submit B2B Quote Request",
    getInTouchText: "Get in touch directly with our logistics team in Algiers. Response guaranteed within 2 business hours.",
    quoteSuccessTitle: "Quote Request Submitted!",
    quoteSuccessDesc: "Your inquiry has been successfully transmitted. Our logistics engineers will contact you to finalize quotation specifications.",
    returningToForm: "Returning to form view in a few seconds...",
    fullNameLabel: "Your Full Name *",
    fullNamePlaceholder: "e.g., Rezki Belkacem",
    companyNameLabel: "Company / Institution Name *",
    companyNamePlaceholder: "e.g., NexGen IT",
    emailLabel: "Corporate Email Address *",
    emailPlaceholder: "e.g., contact@nexgen-it.dz",
    phoneLabel: "Corporate Business Phone *",
    phonePlaceholder: "e.g., 0784864016",
    destinationLabel: "Shipping Destination (Wilaya)",
    requirementsLabel: "Detailed technical requirements or specs",
    requirementsPlaceholder: "Specify hardware models, expected quantities, or on-site deployment consultation needs...",
    submitQuoteBtn: "Submit Quote Request",
    whatsappContact: "Contact via WhatsApp",
    aboutTitle: "Algerian Enterprise Connectivity Architect",
    aboutSubtitle: "With deep local engineering presence in Algiers and direct commercial wholesale agreements, NexGen IT is Algeria's leading hardware procurement pipeline.",
    aboutPillar1Title: "Pre-sales Solution Validation",
    aboutPillar1Desc: "Our CCNA/CCNP accounts engineers map your chassis specifications and power budgets to ensure error-free topology setups.",
    aboutPillar2Title: "Algeria Nationwide Carrier Logistics",
    aboutPillar2Desc: "Direct, express transit to your warehouses and data hubs in Algiers, Oran, Constantine, Hassi Messaoud, and all 58 Wilayas.",
    aboutPillar3Title: "Hardware Reliability Guarantees",
    aboutPillar3Desc: "All fiber components and SFP configurations carry a full hardware replacement warranty, directly registered at our Algiers center.",
    footerDesc: "Certified distributor of premier telecom and network hardware in Algeria. We guarantee the certified quality and operational compliance of our entire portfolio.",
    directSupport: "DIRECT ENGINEER SUPPORT",
    quickNav: "QUICK NAVIGATION",
    fnSfp: "Cisco SFP Modules",
    fnRouter: "TCL 4G Cat.6 Routers",
    fnConverter: "Fiber Optical Converters",
    fnPoe: "Active TP-Link PoE Injectors",
    connectWithUs: "CONNECT WITH US",
    socialDesc: "Follow the NexGen IT technical community on social media to keep up with our latest hardware arrivals.",
    mainOffice: "Main Office: Boulevard Mouloud Feraoun, Dar El Beïda 16033, Algiers, Algeria",
    copyright: "© 2026 NexGen IT. All rights reserved.",
    certifiedFulfillment: "Certified Enterprise Network Equipment",
    closeModal: "Close",
    summaryOverview: "SUMMARY DESCRIPTION",
    modelLabel: "Model",
    engineeringSpec: "B2B Engineering Specification"
  },
  ar: {
    ourEquipment: "أجهزتنا",
    b2bQuickQuote: "طلب تسعير B2B وسيع",
    ourExpertise: "خبراتنا",
    supportHotline: "الخط الساخن للدعم",
    call: "اتصـل",
    quoteBasket: "سلة عروض الأسعار",
    brandSub: "البنية التحتية بالجزائر",

    heroLocationBadge: "حلول شبكات المؤسسات — الجزائر (مركز العاصمة)",
    heroHeadline1: "نيكس جين IT",
    heroHeadlineHighlight: "البنية التحتية والاتصالات",
    heroHeadline2: "",
    heroSubtext: "تقدم نيكس جين IT حلول ترابط متطورة للألياف الضوئية، ونقل جيجابت، وحلول PoE النشطة الذكية. نحن نمكن الشركات الجزائرية من توسيع نطاق شبكاتها بمستويات اعتماد وموثوقية مضمونة 100%.",
    nationwideDelivery: "توصيل لجميع الولايات",
    hardwareWarranty: "ضمان على الأجهزة",
    technicalSupport: "دعم فني متخصص",
    certifiedGenuine: "أجهزة أصلية معتمدة",
    exploreCatalog: "استكشف كتالوج الأجهزة B2B",
    activeBackbone: "العمود الفقري SFP+ 10G",
    synced: "متزامن",
    active4g: "شبكة 4G نشطة",
    powerInjection: "حاقن PoE نشط وذكي",
    securedConnection: "اتصال مؤمّن بالكامل",
    telemetryMainframe: "NEXGEN_MAIN_FRAME_AR",

    catalogTitle: "أجهزة شبكات معتمدة",
    catalogTitleHighlight: "من نيكس جين IT",
    catalogSubtitle: "تصفح محفظتنا من أجهزة تكنولوجيا المعلومات والاتصالات الخاصة بالمؤسسات. أضف الوحدات إلى سلة التسعير التفاعلية للحصول على عروض أسعار تنافسية ومخصصة.",
    searchPlaceholder: "ابحث عن Cisco، TCL، 10G، PoE، ألياف ضوئية...",
    resultsCount: "النتائج: {count} من {total} قطعة من الأجهزة الأساسية",
    fastSupport: "الدعم الفني السريع: 0784864016",
    noEquipmentFound: "لم يتم العثور على أجهزة مطابقة",
    adjustFilters: "يرجى تعديل معايير البحث أو اختيار تصنيف آخر.",
    resetFilters: "إعادة ضبط الاختيارات",
    viewSpecs: "المواصفات الفنية",
    addToB2BQuote: "أضف لعرض السعر",
    addedToQuote: "مضاف إلى السلة",

    catAll: "الكل",
    catOptics: "البصريات وأجهزة الإرسال والاستقبال",
    catRouters: "أجهزة توجيه للمؤسسات",
    catFiber: "نقل الألياف الضوئية",
    catPoe: "الطاقة عبر الإيثرنت (PoE)",

    logisticsSubtitle: "خدمات دعم نيكس جين IT",
    logisticsTitle: "الخدمات اللوجستية للشبكات عبر كافة أنحاء الجزائر",
    logisticsDesc: "يضمن مركزنا اللوجستي المحلي القائم بالجزائر أوقات تسليم قياسية وسلاسل إمداد مباشرة مبسطة لجميع الـ 58 ولاية (الجزائر العاصمة، وهران، قسنطينة، حاسي مسعود، وغيرها).",
    qaTitle: "فحص الأنظمة والاختبار الفني قبل الشحن",
    qaDesc: "يتم تفليش كل وحدة SFP ومحول ألياف نشط، وتشخيص DOM واختبار الإجهاد في بيئة محلية للتأكد من السلامة التامة قبل الشحن للعملاء.",
    compatibilityTitle: "توافق فني مضمون بنسبة 100%",
    compatibilityDesc: "مطابقة تامة للبروتوكولات والمصادقة مع منصات ومفاتيح الشبكات الخاصة بك (Cisco Catalyst، TP-Link، Huawei، Mikrotik أو Juniper).",
    hotlineTitle: "الاستشارات الفنية والخط الساخن للدعم",
    hotlineDesc: "تنسيق متكامل للحلول قبل البيع وبعده مع مهندسينا الحاصلين على شهادات CCNA/CCNP لتحسين هياكل التوصيل وميزانيات الطاقة PoE النشطة.",
    urgentCallingTitle: "هل تحتاج إلى استشارة فنية في أجهزة الشبكات لتعجيل النشر؟",
    urgentCallingAction: "اتصل بمهندس الحسابات الأقدم مباشرة على الرقم",

    formTitle: "إرسال طلب تسعير مخصص B2B",
    formSubtitle: "تواصل مباشرة مع فريق الخدمات اللوجستية لدينا في الجزائر العاصمة. الاستجابة مضمونة خلال ساعتي عمل.",
    labelFullName: "اسمك الكامل بالكامل *",
    placeholderFullName: "مثال: رزقي بلقاسم",
    labelCompany: "اسم الشركة / المؤسسة *",
    placeholderCompany: "مثال: نيكس جين IT",
    labelEmail: "عنوان البريد الإلكتروني للمؤسسة *",
    placeholderEmail: "مثال: contact@nexgen-it.dz",
    labelPhone: "الهاتف المهني للاتصال الكلي *",
    placeholderPhone: "مثال: 0784864016",
    labelWilaya: "ولاية التوصيل والشحن",
    labelMessage: "تفاصيل الاحتياجات والمواصفات الفنية المطلوبة",
    placeholderMessage: "حدد طرازات الأجهزة، الكميات المتوقعة، أو متطلبات الاستشارات الخاصة بعمليات التثبيت الميداني...",
    btnSubmitForm: "إرسال طلب عرض السعر",
    btnWhatsAppForm: "للتواصل الفوري عبر الواتساب",
    formSuccessTitle: "تم تسجيل طلب عرض السعر بنجاح!",
    formSuccessDesc: "لقد تم نقل استفسارك بنجاح. سيتواصل مهندسو الخدمات اللوجستية لدينا معك لوضع اللمسات الأخيرة وتخصيص الأسعار. للمساعدة العاجلة، اتصل بنا على",
    formSuccessReturning: "العودة لعرض النموذج الأصلي في ثوانٍ معدودة...",

    specsTitle: "جدول المواصفات والخصائص المتكامل",
    ledSimulation: "محاكاة تفاعلية لمؤشرات التشخيص النشطة (LEDs)",
    ledScramble: "تغيير الحالات عشوائياً لمعاينة الاختلاف",
    ledStable: "مستقر (STABLE)",
    ledNoLink: "لا يوجد اتصال",
    ledExplanationTitle: "شرح توضيحي:",
    ledExplanationDesc: "تتيح لك مؤشرات LED المادية إجراء تشخيصات بصرية فورية في الموقع دون الحاجة لوصل كابل كونسول. على سبيل المثال، التلاشي البطيء للمؤشر الأخضر للألياف يعني قطعًا ميكانيكيًا أو انحناء شديدًا في الكابل أحادي الوضع.",
    poeSequencerTitle: "منظم الحماية PoE النشط ذو الأمان الفائق (TL-POE150S)",
    poeSequencerDesc: "في كل مرة تقوم فيها بربط جهاز طرفي RJ45، يقوم الحاقن تلقائيًا بتنفيذ بروتوكول التحقق الفوري ذي الميكروثانية لضمان السلامة الكهربائية.",
    poeKeyAdvantage: "الميزة والميزة المتميزة الكبرى:",
    poeKeyAdvantageDesc: "على عكس كتل PoE السلبية التي تضخ تيارًا مستمرًا عشوائيًا بقوة 48 فولت، يكتشف نظام حاقن TP-Link النشط أخطاء التحميل ويقضي على التوترات غير المناسبة، مانعاً الأضرار للأجهزة القديمة غير المتوافقة.",
    tableHeaderParam: "المعلمة الفنية للشبكة",
    tableHeaderVal: "قيمة المواصفات الفنية",
    wholsalePricingTitle: "هل تحتاج إلى تجميعة خاصة لولاية معينة أو تسعير جملة مخصص؟",
    wholsalePricingDesc: "تواصل وتناقش مع مهندسينا الاستشاريين عبر الاتصال الهاتفي المباشر والآمن",

    drawerTitle: "طلب تسعير B2B تفاعلي للمؤسسات",
    drawerSubtitle: "حدد كميات المعدات وأحجامها. وسنرسل لك عرض أسعار B2B مخصص مع خصومات الموزعين ومستويات تسعير الجملة حسب ولايتك.",
    drawerEmpty: "سلة عروض الأسعار تبدو فارغة حالياً.",
    drawerSelectEquipment: "يرجى تصفح المعدات وإضافة العناصر المطلوبة من كتالوج المنتجات",
    drawerEstimatedTitle: "محاكاة تقدير السعر القياسي لطلبك",
    drawerEstimatedDesc: "تم حساب تقديرات أسعار الفئة التجارية الأساسية لهذه الأحجام وتخصيصها. تواصل مع مدير الحسابات المحلي لوضع اللمسات الأخيرة وتفعيل الخصومات الإضافية.",
    drawerAssignedEngineer: "المهندس المختص بحسابك:",
    drawerRefName: "رزقي بلقاسم (الجزائر العاصمة)",
    drawerWhatsApp: "التفاوض المباشر في السعر عبر الواتساب (0784864016)",
    drawerSubmitForm: "تعبئة نموذج تفاصيل طلب المؤسسة",
    drawerReturn: "الرجوع لتصفح مستودع المعدات",

    footerAbout: "موزع رسمي معتمد لمعدات اتصالات شبكية عالية الجودة للمؤسسات عبر ربوع الجزائر. نحن نوائم ونضمن الجودة والفعالية الدائمة لكامل منتجاتنا.",
    footerDirectSupport: "الاتصال المباشر بمهندس الدعم الفني",
    footerQuickNav: "روابط التنقل السريع",
    footerConnect: "تواصل معنا مباشرة عبر الإنترنت",
    footerMediaSub: "انضم إلى مجتمع نيكس جين IT الفني على المنصات الرسمية لمتابعة دفعات المعدات الجديدة ومخزوننا الحالي.",
    footerAddress: "نهج مولود فرعون، الدار البيضاء 16033، الجزائر العاصمة، الجزائر",
    footerOfficeText: "المكتب الرئيسي:",
    footerCopyright: "© 2026 نيكس جين تكنولوجي الجزائر. جميع الحقوق محفوظة.",
    footerCompliance: "معدات شبكات مخصصة للمؤسسات معتمدة ومضمونة بنسبة 100%",

    // New missing keys
    supportServices: "خدمات الدعم واللوجستيات",
    aboutCertifications: "شهادات ومؤشرات الموثوقية نيكس جين IT",
    consultingTitle: "فحوصات الجودة الفنية قبل الشحن",
    consultingDesc: "يتم تفليش كل وحدة SFP ومحول ألياف نشط، وتشخيص DOM واختبار الإجهاد في بيئة محلية للتأكد من السلامة التامة قبل الشحن.",
    urgentDeploymentText: "هل تحتاج إلى استشارة عاجلة لتركيب ونشر الأجهزة؟ اتصل بمهندس الحسابات الأقدم على الرقم 0784864016",
    submitQuoteRequest: "تقديم طلب تسعير مخصص للمؤسسات (B2B)",
    getInTouchText: "تواصل مباشرة مع فريق الخدمات اللوجستية في الجزائر العاصمة، وسيتم الرد عليك في غضون ساعتي عمل.",
    quoteSuccessTitle: "تم تسجيل طلب عرض السعر بنجاح!",
    quoteSuccessDesc: "لقد تم نقل استفسارك بنجاح. سيتواصل مهندسو الخدمات اللوجستية لدينا معك لوضع اللمسات الأخيرة وتخصيص الأسعار.",
    returningToForm: "العودة لعرض النموذج الأصلي في ثوانٍ معدودة...",
    fullNameLabel: "الاسم الكامل بالكامل *",
    fullNamePlaceholder: "مثال: رزقي بلقاسم",
    companyNameLabel: "اسم الشركة / المؤسسة *",
    companyNamePlaceholder: "مثال: نيكس جين IT",
    emailLabel: "عنوان البريد الإلكتروني للمؤسسة *",
    emailPlaceholder: "مثال: contact@nexgen-it.dz",
    phoneLabel: "الهاتف المهني للاتصال الكلي *",
    phonePlaceholder: "مثال: 0784864016",
    destinationLabel: "ولاية التوصيل والشحن",
    requirementsLabel: "تفاصيل الاحتياجات والمواصفات الفنية المطلوبة",
    requirementsPlaceholder: "حدد طرازات الأجهزة، الكميات المتوقعة، أو متطلبات الاستشارات الخاصة بعمليات التثبيت الميداني...",
    submitQuoteBtn: "إرسال طلب عرض السعر",
    whatsappContact: "للتواصل الفوري عبر الواتساب",
    aboutTitle: "شريك البنية التحتية والاتصالات المعتمد بالجزائر",
    aboutSubtitle: "بفضل حضورنا الهندسي المحلي القوي في الجزائر العاصمة واتفاقيات الشراكة الكبرى، تعد نيكس جين IT الداعم الرئيسي لإمداد الشركات بالأجهزة والمعدات المعتمدة.",
    aboutPillar1Title: "دعم استشاري قبل البيع والتركيب",
    aboutPillar1Desc: "يقوم مهندسو شبكاتنا المعتمدون بدراسة مواصفات المحولات الخاصة بك وتحديد ميزانية الطاقة الدقيقة لضمان تركيب سليم وآمن ومطابق للمواصفات المعمول بها.",
    aboutPillar2Title: "لوجستيات نقل سريعة لكافة الولايات",
    aboutPillar2Desc: "شحن بري سريع ومضمون للشركات ومراكز البيانات في الجزائر العاصمة، وهران، قسنطينة، حاسي مسعود وكافة الولايات الـ 58.",
    aboutPillar3Title: "ضمانات ممتدة للأجهزة",
    aboutPillar3Desc: "تحمل جميع منتجات الألياف الضوئية وSFP ضمان استبدال مادي كامل مسجل مباشرة في مركزنا بالجزائر لتأمين استمرارية أعمالكم وضمان جاهزيتها المستمرة.",
    footerDesc: "موزع رسمي معتمد لمعدات اتصالات شبكية عالية الجودة للمؤسسات عبر ربوع الجزائر. نحن نوائم ونصادق على الفعالية الدائمة لكافة أجهزتنا ومعداتنا.",
    directSupport: "الاتصال المباشر بمهندس الدعم الفني",
    quickNav: "روابط التنقل السريع",
    fnSfp: "وحدات Cisco SFP",
    fnRouter: "رواتر TCL 4G اللاسلكية",
    fnConverter: "محولات الألياف الضوئية",
    fnPoe: "حاقنات PoE النشطة",
    connectWithUs: "تواصل معنا مباشرة عبر الإنترنت",
    socialDesc: "انضم إلى مجتمع نيكس جين IT الفني على المنصات الرسمية لمتابعة دفعات المعدات الجديدة ومخزوننا الحالي.",
    mainOffice: "المكتب الرئيسي: نهج مولود فرعون، الدار البيضاء 16033، الجزائر العاصمة",
    copyright: "© 2026 نيكس جين تكنولوجي الجزائر. جميع الحقوق محفوظة.",
    certifiedFulfillment: "معدات شبكات مخصصة للمؤسسات معتمدة ومضمونة بنسبة 100%",
    closeModal: "إغلاق",
    summaryOverview: "شرح مختصر للمنتج",
    modelLabel: "الموديل",
    engineeringSpec: "المواصفات الهندسية الأساسية"
  }
};

// Define Arabic versions of product fields dynamically to preserve full context if language is Arabic.
export const getLocalizedProduct = (product: any, lang: Language) => {
  if (lang === 'en') return product;
  
  // Custom high precision manual translations for our exactly 5 products
  const db: Record<string, any> = {
    "cisco-glc-lh-smd": {
      title: "Cisco GLC-LH-SMD 1G SFP Transceiver",
      tagline: "وحدة SFP بصرية طويلة المدى متميزة وعالية الأداء بالتشخيص الرقمي المتكامل",
      category: "البصريات وأجهزة الإرسال والاستقبال",
      origin: "صنع في الصين (معتمد درجة أولى)",
      badges: ["1 جيجا بالثانية", "مدى 10 كم", "أحادي / متعدد الأوضاع"],
      overview: "وحدة الإرسال والاستقبال Cisco 1000BASE-LX/LH SFP محسنة وجاهزة للعمل على الألياف أحادية الوضع (SMF) ومتوافقة مع الألياف متعددة الأوضاع (MMF). تدعم بروتوكولات التشخيص الرقمي المباشر (DOM) لمراقبة وتحليل سلامة الإشارة عن بعد.",
      specs: {
        "عامل الحجم والمنفذ": "SFP (منفذ صغير قابل للتوصيل والتبديل السريع)",
        "معدل نقل البيانات": "1 جيجابايت في الثانية (التردد الثنائي)",
        "الطول الموجي للضوء": "1310 نانومتر",
        "المسافة القصوى المدعومة": "10 كيلومتر (أحادي الوضع) / 550 متر (متعدد الأوضاع)",
        "كود بروتوكول الخط": "1000BASE-LX/LH",
        "نوع مأخذ التوصيل": "Duplex LC قياسي ثنائي",
        "المراقبة التشخيصية": "مراقبة بصرية رقمية مدمجة (DOM / DDM) للتيار ودرجة الحرارة والإشعاع",
        "ميزة التوصيل والتبديل الساخن": "نعم، مدعومة دون الحاجة لإيقاف نظام التشغيل أو السويتش",
        "الامتثال للمعايير المهنية": "IEEE 802.3z وموافق لمعايير MSA الصناعية"
      }
    },
    "cisco-10g-sfpp-series": {
      title: "Cisco 10G SFP+ Transceiver Modules",
      tagline: "الجيل المتقدم من الألياف الضوئية المترابطة فائقة السرعة بقوة 10 جيجابت",
      category: "البصريات وأجهزة الإرسال والاستقبال",
      origin: "صنع في الصين (توزيع المؤسسات)",
      badges: ["10 جيجا بالثانية", "فئة 10GBASE", "نطاق ترددي هائل"],
      overview: "سلسلة محولات سيسكو SFP+ 10 جيجابت الرائدة لتوفير اتصالات منخفضة الاستجابة ومثالية لتوسيع العمود الفقري للشبكة بالمؤسسات الكبرى في الجزائر، ودعم مراكز البيانات والخوادم المركزية.",
      variants: [
        {
          name: "SFP-10G-LR (قياسي متميز)",
          type: "ألياف أحادية الوضع (SMF - G.652)",
          range: "10 كم",
          wavelength: "1310 نانومتر",
          protocols: "Ethernet, OTN, WAN PHY (درجات حرارة تشغيل ممتدة)",
          fiber: "SMF ذو صلة مأخذ Duplex LC"
        },
        {
          name: "SFP-10G-LR-S (المؤسسات الناشئة)",
          type: "ألياف أحادية الوضع (SMF)",
          range: "10 كم",
          wavelength: "1310 نانومتر",
          protocols: "بروتوكول إيثرنت محلي مبسط (مثالي للشركات المتوسطة والبلدية)",
          fiber: "SMF ذو صلة مأخذ Duplex LC"
        },
        {
          name: "SFP-10G-SR-S (المدى القصير للمراكز)",
          type: "متعدد الأوضاع (MMF - OM3/OM4)",
          range: "300 م (OM3) / 400 م (OM4)",
          wavelength: "850 نانومتر",
          protocols: "منفذ خادم ومفتاح اتصالات محلي داخل نفس الحجرة",
          fiber: "MMF ذو صلة مأخذ Duplex LC"
        }
      ],
      specs: {
        "عامل الشكل والاتصال": "SFP+ (منفذ صغير محسن للسرعات الفائقة 10G)",
        "معدل نقل البيانات الاسمي": "10 جيجا بايت في الثانية اسمي",
        "الواجهة الضوئية للألياف": "مأخذ Duplex LC معزز بالكامل",
        "دعم التشخيص والقياس المستمر": "نعم، تشخيص فني مباشر للإشارة على مستوى المزود والشركة",
        "آلية القفل الميكانيكي": "قفل معدني صلب مدمج للتبديل الساخن بنقرة واضحة",
        "معايير توافق الشبكات": "SFF-8431, SFF-8472, IEEE 802.3ae"
      }
    },
    "tcl-4g-router-cat6": {
      title: "TCL 4G/LTE Advanced Cat. 6 Router",
      tagline: "روتر اتصالات لاسلكي احترافي يدعم تقنية Wi-Fi 6 AX1500 لأكثر من 64 مستخدماً مع شريحة eSIM",
      category: "أجهزة توجيه للمؤسسات",
      origin: "تجميع متميز معتمد",
      badges: ["4G/LTE فئة Cat. 6", "تقنية Wi-Fi 6 AX1500", "لأكثر من 64 مستخدماً"],
      overview: "روتر اتصالات ثنائي التردد عالي الأداء للمؤسسات، يربط الاتصالات الخلوية للجيل الرابع فئة Cat. 6 المتطورة مع معيار Wi-Fi 6 (802.11ax). الخيار الأمثل لضمان استمرارية الاتصال وتفادي الانقطاعات (Failover Backup) لمكاتب الشركات في الجزائر وفروعها الموزعة.",
      specs: {
        "تكنولوجيا الشبكة اللاسلكية الخلوية": "4G/LTE الفئة 6 مع تجميع النطاقات والناقلين المتقدم (CA)",
        "السرعة القصوى المدعومة خلوياً": "تنزيل حتى 300 ميجابت / رفع حتى 50 ميجابت بالثانية",
        "التوافق مع الشبكات الوطنية": "مفتوح على كافة الشبكات (موبيليس، جيزي، أوريدو) - مجرب وموافق عليه في الجزائر مع eSIM",
        "تكنولوجيا ومستشعرات الواي فاي": "تردد مزدوج Wi-Fi 6 AX1500 (802.11ax) فائق السرعة بترددين 2.4 جيجاهرتز و 5 جيجاهرتز",
        "القدرة الاستيعابية للعملاء": "يتحمل حتى 64 مستخدماً أو جهاز إنترنت الأشياء الذكي بكامل الكفاءة",
        "المنافذ السلكية المادية": "منفذ جيجابت RJ45 WAN/LAN مدمج + 3 منافذ جيجابت RJ45 LAN مخصصة للمكتب",
        "منفذ الهاتف التناظري الأرضي": "منفذ رئيسي RJ11 لتوصيل الهواتف والفاكسات وتسيير المكالمات التناظرية"
      }
    },
    "fiber-media-converter-gigabit": {
      title: "Gigabit SM Dual-Fiber Optic Media Converter",
      tagline: "محول وسائط اتصالات صناعي من نحاس إلى ألياف ضوئية بمأخذ SC Duplex ومطابقة تلقائية",
      category: "نقل الألياف الضوئية",
      origin: "تصميم وهندسة نكس جين IT",
      badges: ["جيجابت 1000M", "منفذ SC ثنائي الألياف", "مدى شاسع 20 كم"],
      overview: "محول ألياف ضوئية احترافي وصناعي مصمم لتمديد وزيادة نطاق شبكات الإيثرنت النحاسية متجاوزاً الحدود الضيقة للكابل النحاسي، ليرسل البيانات بأمان عبر كابل الألياف أحادي الوضع لمسافة تصل إلى 20 كم كاملة.",
      specs: {
        "سرعة منفذ الإيثرنت النحاسي": "10/100/1000 ميجابت في الثانية متكيف تلقائيًا (Auto-MDI/MDI-X)",
        "الوسط الضوئي المدعوم": "ألياف ضوئية أحادية الوضع (SMF) ثنائية الشعيرات الدقيقة",
        "نوع مأخذ التوصيل البصري": "مأخذ SC Duplex قياسي ومحكم تماماً من الغبار",
        "النطاق التشغيلي الأقصى": "مسافة 20 كيلومتر بالكامل من كابلات الألياف الضوئية المباشرة والمكشوفة",
        "الطول الموجي والتردد البصري": "شعاع مستقر ليزري بطول 1310 نانومتر",
        "التوافق والامتثال للبروتوكولات": "IEEE 802.3, IEEE 802.3u, IEEE 802.3ab, IEEE 802.3z",
        "دعم حزم البيانات الضخمة وفلان": "يدعم إطارات جمبو (حتى 9K بايت) وتوسيع فلان 802.1Q وميزات أولويات QoS الدائمة",
        "الهيكل المعدني الخارجي": "هيكل من الفولاذ الصلب الثقيل لمقاومة التداخلات الكهرومغناطيسية وحماية الدوائر"
      }
    },
    "tplink-gigabit-poe-injector": {
      title: "TP-Link Active Gigabit PoE Injector",
      tagline: "حاقن PoE نشط ذكي ومستشعر تلقائي لسرعة جيجابت لتسهيل تمديد الكاميرات والاتصالات",
      category: "الطاقة عبر الإيثرنت (PoE)",
      origin: "الوكيل والموزع المعتمد بالجزائر",
      badges: ["PoE نشط بالكامل", "منافذ جيجابت LAN", "طاقة مستمرة 15.4 واط"],
      overview: "حاقن PoE جيجابت نشط فئة IEEE 802.3af بالكامل، يدمج التغذية الكهربائية بالتيار مع البيانات فائقة الجودة في كابل إيثرنت واحد لتسهيل تركيب أجهزة مراقبة الأمان أو نقاط الاتصال دون الحاجة لمصادر كهربائية قريبة.",
      specs: {
        "سرعة نقل البيانات عبر الخط": "إنتاجية وكفاءة تامة بسرعة جيجابت إيثرنت (10/100/1000 ميجابت بالثانية)",
        "نوع وتكنولوجيا نقل الكهرباء": "تقنية PoE نشطة ذكية فئة IEEE 802.3af (بميزة الكشف التلقائي وحماية مدمجة من التماس)",
        "حدود طاقة الإمداد بالواط": "يضخ ما يصل إلى 15.4 واط من الكهرباء المستمرة بشكل مستقر وصحي",
        "المدى والمسافة القصوى للكابل": "تغطية تصل إلى 100 متر كاملة على كابلات إيثرنت فئات Cat5e / Cat6 / Cat7",
        "المنافذ الفيزيائية المتاحة": "1 منفذ إيثرنت RJ45 لاستقبال البيانات، 1 منفذ RJ45 لإرسال الكهرباء والبيانات معاً",
        "طريقة التجهيز والتكوين": "تشغيل فوري بمجرد التوصيل اليدوي، بدون برامج أو تهيئة إضافية غامضة للأنظمة",
        "التطبيقات الشائعة المهنية": "مثالي لكاميرات المراقبة IP الدوارة والفاخرة، ونقاط الواي فاي للمكاتب، وأنظمة السيرفر والهواتف VoIP"
      }
    }
  };

  const localized = db[product.id];
  if (!localized) return product;

  return {
    ...product,
    title: localized.title || product.title,
    tagline: localized.tagline || product.tagline,
    category: localized.category || product.category,
    origin: localized.origin || product.origin,
    badges: localized.badges || product.badges,
    overview: localized.overview || product.overview,
    specs: localized.specs || product.specs,
    variants: localized.variants || product.variants,
  };
};

export const getLocalizedWilayas = (lang: Language) => {
  if (lang === 'en') {
    return [
      { code: "Adrar", label: "01 - Adrar" },
      { code: "Chlef", label: "02 - Chlef" },
      { code: "Laghouat", label: "03 - Laghouat" },
      { code: "Oum El Bouaghi", label: "04 - Oum El Bouaghi" },
      { code: "Batna", label: "05 - Batna" },
      { code: "Bejaia", label: "06 - Béjaïa" },
      { code: "Biskra", label: "07 - Biskra" },
      { code: "Bechar", label: "08 - Béchar" },
      { code: "Blida", label: "09 - Blida" },
      { code: "Bouira", label: "10 - Bouira" },
      { code: "Tamanrasset", label: "11 - Tamanrasset" },
      { code: "Tebessa", label: "12 - Tébessa" },
      { code: "Tlemcen", label: "13 - Tlemcen" },
      { code: "Tiaret", label: "14 - Tiaret" },
      { code: "Tizi Ouzou", label: "15 - Tizi Ouzou" },
      { code: "Algiers", label: "16 - Algiers" },
      { code: "Djelfa", label: "17 - Djelfa" },
      { code: "Jijel", label: "18 - Jijel" },
      { code: "Setif", label: "19 - Sétif" },
      { code: "Saida", label: "20 - Saïda" },
      { code: "Skikda", label: "21 - Skikda" },
      { code: "Sidi Bel Abbes", label: "22 - Sidi Bel Abbès" },
      { code: "Annaba", label: "23 - Annaba" },
      { code: "Guelma", label: "24 - Guelma" },
      { code: "Constantine", label: "25 - Constantine" },
      { code: "Medea", label: "26 - Médéa" },
      { code: "Mostaganem", label: "27 - Mostaganem" },
      { code: "M'Sila", label: "28 - M'Sila" },
      { code: "Mascara", label: "29 - Mascara" },
      { code: "Ouargla", label: "30 - Ouargla" },
      { code: "Oran", label: "31 - Oran" },
      { code: "El Bayadh", label: "32 - El Bayadh" },
      { code: "Illizi", label: "33 - Illizi" },
      { code: "Bordj Bou Arreridj", label: "34 - Bordj Bou Arréridj" },
      { code: "Boumerdes", label: "35 - Boumerdès" },
      { code: "El Tarf", label: "36 - El Tarf" },
      { code: "Tindouf", label: "37 - Tindouf" },
      { code: "Tissemsilt", label: "38 - Tissemsilt" },
      { code: "El Oued", label: "39 - El Oued" },
      { code: "Khenchela", label: "40 - Khenchela" },
      { code: "Souk Ahras", label: "41 - Souk Ahras" },
      { code: "Tipaza", label: "42 - Tipaza" },
      { code: "Mila", label: "43 - Mila" },
      { code: "Ain Defla", label: "44 - Aïn Defla" },
      { code: "Naama", label: "45 - Naâma" },
      { code: "Ain Temouchent", label: "46 - Aïn Témouchent" },
      { code: "Ghardaia", label: "47 - Ghardaïa" },
      { code: "Relizane", label: "48 - Relizane" },
      { code: "Timimoun", label: "49 - Timimoun" },
      { code: "Bordj Badji Mokhtar", label: "50 - Bordj Badji Mokhtar" },
      { code: "Ouled Djellal", label: "51 - Ouled Djellal" },
      { code: "Beni Abbes", label: "52 - Béni Abbès" },
      { code: "In Salah", label: "53 - In Salah" },
      { code: "In Guezzam", label: "54 - In Guezzam" },
      { code: "Touggourt", label: "55 - Touggourt" },
      { code: "Djanet", label: "56 - Djanet" },
      { code: "El M'Ghair", label: "57 - El M'Ghair" },
      { code: "El Meniaa", label: "58 - El Meniaa" }
    ];
  } else {
    return [
      { code: "Adrar", label: "01 - أدرار" },
      { code: "Chlef", label: "02 - الشلف" },
      { code: "Laghouat", label: "03 - الأغواط" },
      { code: "Oum El Bouaghi", label: "04 - أم البواقي" },
      { code: "Batna", label: "05 - باتنة" },
      { code: "Bejaia", label: "06 - بجاية" },
      { code: "Biskra", label: "07 - بسكرة" },
      { code: "Bechar", label: "08 - بشار" },
      { code: "Blida", label: "09 - البليدة" },
      { code: "Bouira", label: "10 - البويرة" },
      { code: "Tamanrasset", label: "11 - تمنراست" },
      { code: "Tebessa", label: "12 - تبسة" },
      { code: "Tlemcen", label: "13 - تلمسان" },
      { code: "Tiaret", label: "14 - تيارت" },
      { code: "Tizi Ouzou", label: "15 - تيزي وزو" },
      { code: "Algiers", label: "16 - الجزائر العاصمة" },
      { code: "Djelfa", label: "17 - الجلفة" },
      { code: "Jijel", label: "18 - جيجل" },
      { code: "Setif", label: "19 - سطيف" },
      { code: "Saida", label: "20 - سعيدة" },
      { code: "Skikda", label: "21 - سكيكدة" },
      { code: "Sidi Bel Abbes", label: "22 - سيدي بلعباس" },
      { code: "Annaba", label: "23 - عنابة" },
      { code: "Guelma", label: "24 - قالمة" },
      { code: "Constantine", label: "25 - قسنطينة" },
      { code: "Medea", label: "26 - المدية" },
      { code: "Mostaganem", label: "27 - مستغانم" },
      { code: "M'Sila", label: "28 - المسيلة" },
      { code: "Mascara", label: "29 - معسكر" },
      { code: "Ouargla", label: "30 - ورقلة" },
      { code: "Oran", label: "31 - وهران" },
      { code: "El Bayadh", label: "32 - البيض" },
      { code: "Illizi", label: "33 - إليزي" },
      { code: "Bordj Bou Arreridj", label: "34 - برج بوعريريج" },
      { code: "Boumerdes", label: "35 - بومرداس" },
      { code: "El Tarf", label: "36 - الطارف" },
      { code: "Tindouf", label: "37 - تندوف" },
      { code: "Tissemsilt", label: "38 - تيسمسيلت" },
      { code: "El Oued", label: "39 - الوادي" },
      { code: "Khenchela", label: "40 - خنشلة" },
      { code: "Souk Ahras", label: "41 - سوق أهراس" },
      { code: "Tipaza", label: "42 - تيبازة" },
      { code: "Mila", label: "43 - ميلة" },
      { code: "Ain Defla", label: "44 - عين الدفلى" },
      { code: "Naama", label: "45 - النعامة" },
      { code: "Ain Temouchent", label: "46 - عين تموشنت" },
      { code: "Ghardaia", label: "47 - غرداية" },
      { code: "Relizane", label: "48 - غليزان" },
      { code: "Timimoun", label: "49 - تيميمون" },
      { code: "Bordj Badji Mokhtar", label: "50 - برج باجي مختار" },
      { code: "Ouled Djellal", label: "51 - أولاد جلال" },
      { code: "Beni Abbes", label: "52 - بني عباس" },
      { code: "In Salah", label: "53 - عين صالح" },
      { code: "In Guezzam", label: "54 - عين قزام" },
      { code: "Touggourt", label: "55 - تقرت" },
      { code: "Djanet", label: "56 - جانت" },
      { code: "El M'Ghair", label: "57 - المغير" },
      { code: "El Meniaa", label: "58 - المنيعة" }
    ];
  }
};
