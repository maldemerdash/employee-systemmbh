// assets/js/login.js
// تسجيل الدخول بالاعتماد على usersData فقط

document.addEventListener("DOMContentLoaded", function () {
    const form     = document.getElementById("loginForm");
    const userInp  = document.getElementById("login-username");
    const passInp  = document.getElementById("login-password");
    const errorBox = document.getElementById("login-error");

    if (!form || !userInp || !passInp || !errorBox) return;

    // لو فيه مستخدم مسجل فعلاً → ادخله مباشرة
    try {
        const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
        if (currentUser && currentUser.username) {
            window.location.href = "home.html";
            return;
        }
    } catch {
        // تجاهل
    }

    function loadUsers() {
        try {
            const raw = localStorage.getItem("usersData") || "[]";
            const arr = JSON.parse(raw);
            if (Array.isArray(arr)) return arr;
            return [];
        } catch {
            return [];
        }
    }

    form.addEventListener("submit", function (e) {
        e.preventDefault();
        errorBox.textContent = "";

        const username = (userInp.value || "").trim();
        const password = (passInp.value || "").trim();

        if (!username || !password) {
            errorBox.textContent = "يرجى إدخال اسم المستخدم وكلمة المرور.";
            return;
        }

        const users = loadUsers();

        if (!users.length) {
            errorBox.textContent = "لا توجد حسابات مستخدمين مسجَّلة في النظام. يرجى إضافة مستخدم من لوحة التحكم أولاً.";
            return;
        }

        const found = users.find(
            u => u.username === username && u.password === password
        );

        if (!found) {
            errorBox.textContent = "بيانات الدخول غير صحيحة. يرجى التحقق من اسم المستخدم أو كلمة المرور.";
            return;
        }

        // حفظ المستخدم الحالي
        const currentUser = {
            id: found.id,
            username: found.username,
            employeeNumber: found.employeeNumber || null
        };
        localStorage.setItem("currentUser", JSON.stringify(currentUser));

        // تحويل بعد الدخول الناجح
        window.location.href = "home.html";
    });
});
