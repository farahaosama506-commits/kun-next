export const siteConfig = {
  name: 'Team كُن',
  description: 'منصة احترافية لإدارة المشاريع واستقبال طلبات العملاء وعرض أعمال فريقك بطريقة منظمة وجذابة.',
  url: 'https://conteam.kesug.com',
  ogImage: 'https://conteam.kesug.com/og-image.jpg',
  author: 'Team كُن',
  locale: 'ar',
  themeColor: '#14b8a6',
};

export const navLinks = [
  { name: 'الرئيسية', href: '/' },
  { name: 'المشاريع', href: '/projects' },
  { name: 'الخدمات', href: '/services' },
  { name: 'من نحن', href: '/about' },
  { name: 'تواصل', href: '/contact' },
];

export const stats = [
  {
    number: 'PDO',
    label: 'استعلامات آمنة',
    icon: 'shield',
  },
  {
    number: '+3',
    label: 'أعضاء فريق',
    icon: 'users',
  },
  {
    number: '+4',
    label: 'خدمات',
    icon: 'briefcase',
  },
  {
    number: '+3',
    label: 'مشاريع منشورة',
    icon: 'folder',
  },
];

export const services = [
  {
    title: 'تصميم UI/UX',
    description: 'نصمم واجهات مستخدم جذابة وتجربة استخدام سلسة تعكس هوية مشروعك وتلبي احتياجات المستخدمين.',
    icon: 'pen',
  },
  {
    title: 'أنظمة مخصصة',
    description: 'نبني أنظمة برمجية مخصصة تلائم متطلبات عملك وتساعدك في أتمتة العمليات وزيادة الإنتاجية.',
    icon: 'gear',
  },
  {
    title: 'تطبيقات الجوال',
    description: 'نطور تطبيقات جوال عالية الأداء لمنصتي iOS و Android باستخدام أحدث التقنيات والأطر البرمجية.',
    icon: 'mobile',
  },
  {
    title: 'تطوير الويب',
    description: 'ننشئ مواقع وتطبيقات ويب متكاملة باستخدام أحدث التقنيات لضمان أداء سريع وتجربة مستخدم ممتازة.',
    icon: 'monitor',
  },
];

export const projects = [
  {
    title: 'تطبيق توصيل طلبات',
    tags: ['تطبيق جوال', 'React Native'],
    isFeatured: true,
    description: 'مشروع متكامل تم تطويره بأحدث التقنيات لضمان أداء عالي وتجربة مستخدم ممتازة.',
  },
  {
    title: 'متجر إلكتروني متكامل',
    tags: ['تجارة إلكترونية', 'Next.js'],
    isFeatured: false,
    description: 'متجر إلكتروني متكامل مع نظام إدارة مخزون ودفع إلكتروني.',
  },
  {
    title: 'منصة إدارة المدارس',
    tags: ['نظام إداري', 'Laravel'],
    isFeatured: false,
    description: 'نظام متكامل لإدارة المدارس يشمل الطلاب والمعلمين والمناهج.',
  },
];

export const steps = [
  {
    step: 1,
    title: 'استقبال الطلب',
    description: 'يقدم العميل طلب المشروع مع تفاصيل المتطلبات والأهداف المرجوة من خلال منصتنا.',
    icon: 'chat',
  },
  {
    step: 2,
    title: 'تنظيم المشروع',
    description: 'نقوم بتحليل المتطلبات وتنظيم خطة العمل مع تحديد المراحل والجدول الزمني للتسليم.',
    icon: 'clipboard',
  },
  {
    step: 3,
    title: 'عرض النتيجة',
    description: 'نقدم المشروع النهائي للعميل مع إمكانية التعديل والمراجعة لضمان الرضا التام.',
    icon: 'folder-check',
  },
];