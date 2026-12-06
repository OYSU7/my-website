
const express = require("express");
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send(`
    <html dir="rtl">
    <meta charset="UTF-8">
    <body style="font-family:Arial;text-align:center;padding:50px">
      <h1>أهلاً بك 👋</h1>
      <p>هذه صفحة تجريبية لإحصائيات الزيارات.</p>
      <p>يتم تسجيل معلومات الاتصال التقنية بعد توضيح ذلك للزائر.</p>
      <button onclick="visit()">متابعة</button>
      <script>
        async function visit() {
          const r = await fetch('/visit', {method:'POST'});
          alert(r.ok ? 'تم تسجيل الزيارة' : 'حدث خطأ');
        }
      </script>
    </body>
    </html>
  `);
});

app.post("/visit", (req, res) => {
  console.log("زيارة جديدة:", {
    ip: req.ip,
    browser: req.headers["user-agent"]
  });
  res.json({success:true});
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
