
    const addDeptBtn = document.getElementById("add-dept-btn");
    const modal = document.getElementById("dept-modal");
    const closeModal = document.getElementById("close-modal");
    const saveDept = document.getElementById("save-dept");
    const deptList = document.getElementById("departments-list");

    // فتح المودال
    addDeptBtn.addEventListener("click", () => {
        modal.style.display = "flex";
    });

    // إغلاق المودال
    closeModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    // إضافة الإدارة إلى القائمة
    saveDept.addEventListener("click", () => {
        const name = document.getElementById("dept-name").value.trim();
        const manager = document.getElementById("dept-manager").value;

        if (name === "") {
            alert("يرجى كتابة اسم الإدارة");
            return;
        }

        // إنشاء عنصر جديد
        const li = document.createElement("li");
        li.innerHTML = `
            <span class="item-name">${name}</span>
            <span class="item-meta">${manager ? "المدير المباشر: " + document.querySelector("#dept-manager option[value='" + manager + "']").textContent : ""}</span>
        `;

        deptList.appendChild(li);

        // تفريغ الحقول
        document.getElementById("dept-name").value = "";
        document.getElementById("dept-manager").value = "";

        // إغلاق المودال
        modal.style.display = "none";
    });

