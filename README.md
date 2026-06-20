# 🚀 Team كُن - منصة المشاريع الاحترافية

## ⚠️ مهم - نظام الفروع
main (محمي - لا تعدل عليه مباشرة)
└── develop (فرع التطوير - اسحب منه واشتغل)
└── feature/... (فروع الميزات)

text

**ممنوع منعاً باتاً التعديل المباشر على `main`**  
كل التعديلات تكون عبر Pull Request من `develop` أو `feature/*`



## 🛠️ تشغيل المشروع

```bash
# 1. نسخ المشروع
git clone https://github.com/farahaosama506-commits/kun-next.git

# 2. الدخول للمجلد
cd kun-next

# 3. تثبيت المكتبات
npm install

# 4. التشغيل
npm run dev
يفتح على: http://localhost:3000

📋 المهام - المرحلة الأولى: الصفحات
المطلوب إنشاء الصفحات التالية:

الصفحة	المسار	الأولوية
🏠 الرئيسية	/	✅ مكتملة
📁 المشاريع	/projects	🔴 عاجل
⚙️ الخدمات	/services	🔴 عاجل
👥 من نحن	/about	🟡 مهم
📞 تواصل	/contact	🟡 مهم
كل صفحة يتم العمل عليها في فرع منفصل من develop

📂 طريقة العمل
bash
# 1. حدث نسختك
git checkout develop
git pull origin develop

# 2. أنشئ فرع للميزة
git checkout -b feature/projects-page

# 3. اشتغل وأضف تغييراتك
git add .
git commit -m "إضافة صفحة المشاريع"

# 4. ارفع الفرع
git push origin feature/projects-page

# 5. على GitHub: اعمل Pull Request إلى develop
🧱 التقنيات
Next.js 14

TypeScript

Tailwind CSS

Framer Motion