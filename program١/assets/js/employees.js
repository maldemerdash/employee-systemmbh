// عرض سريع (Quick View)
const quickViewModal = document.getElementById('quickViewModal');
const closeQuickViewBtn = document.getElementById('closeQuickView');

if (quickViewModal && closeQuickViewBtn) {
    document.querySelectorAll('.btn-quick-view').forEach(btn => {
        btn.addEventListener('click', function () {
            const row = this.closest('tr');
            if (!row) return;

            const id = row.dataset.id || '';
            const name = row.dataset.name || '';
            const nationality = row.dataset.nationality || '';
            const department = row.dataset.department || '';
            const job = row.dataset.job || '';
            const phone = row.dataset.phone || '';
            const status = row.dataset.status || '';
            const hireDate = row.dataset.hiredate || '';
            const residencyEnd = row.dataset.residencyEnd || '';

            document.getElementById('qvId').textContent = id;
            document.getElementById('qvNameTop').textContent = name;
            document.getElementById('qvNationality').textContent = nationality;
            document.getElementById('qvDepartment').textContent = department;
            document.getElementById('qvJob').textContent = job;
            document.getElementById('qvPhone').textContent = phone;
            document.getElementById('qvStatus').textContent = status;
            document.getElementById('qvHireDate').textContent = formatDateDisplay(hireDate);
            document.getElementById('qvResidencyEnd').textContent = formatDateDisplay(residencyEnd);

            // الحرف الأول من الاسم في الدائرة
            const firstChar = name.trim().charAt(0) || 'م';
            document.getElementById('qvAvatar').textContent = firstChar;

            quickViewModal.style.display = 'flex';
        });
    });

    closeQuickViewBtn.addEventListener('click', () => {
        quickViewModal.style.display = 'none';
    });

    quickViewModal.addEventListener('click', (e) => {
        if (e.target === quickViewModal) {
            quickViewModal.style.display = 'none';
        }
    });
}

function formatDateDisplay(dateStr) {
    if (!dateStr) return '-';
    const parts = dateStr.split('-'); // yyyy-mm-dd
    if (parts.length !== 3) return dateStr;
    return parts[2] + '-' + parts[1] + '-' + parts[0];
}

// البحث والفلترة
const searchInput = document.getElementById('searchInput');
const filterDepartment = document.getElementById('filterDepartment');
const filterStatus = document.getElementById('filterStatus');
const filterNationality = document.getElementById('filterNationality');
const table = document.getElementById('employeesTable');

let rows = [];
if (table) {
    rows = Array.from(table.querySelectorAll('tbody tr'));
}

function applyFilters() {
    const searchTerm = (searchInput?.value || '').trim().toLowerCase();
    const depVal = filterDepartment?.value || '';
    const statusVal = filterStatus?.value || '';
    const natVal = filterNationality?.value || '';

    rows.forEach(row => {
        const id = (row.dataset.id || '').toLowerCase();
        const name = (row.dataset.name || '').toLowerCase();
        const department = row.dataset.department || '';
        const status = row.dataset.status || '';
        const nationality = row.dataset.nationality || '';

        let visible = true;

        // بحث بالاسم أو رقم الموظف
        if (searchTerm &&
            !id.includes(searchTerm) &&
            !name.includes(searchTerm)) {
            visible = false;
        }

        // فلترة القسم
        if (depVal && department !== depVal) {
            visible = false;
        }

        // فلترة الحالة
        if (statusVal && status !== statusVal) {
            visible = false;
        }

        // فلترة الجنسية
        if (natVal && nationality !== natVal) {
            visible = false;
        }

        row.style.display = visible ? '' : 'none';
    });
}

if (searchInput) searchInput.addEventListener('input', applyFilters);
if (filterDepartment) filterDepartment.addEventListener('change', applyFilters);
if (filterStatus) filterStatus.addEventListener('change', applyFilters);
if (filterNationality) filterNationality.addEventListener('change', applyFilters);

// فرز الأعمدة
if (table) {
    const headers = table.querySelectorAll('thead th.sortable');
    let currentSort = { column: null, asc: true };

    headers.forEach(th => {
        th.addEventListener('click', () => {
            const col = th.dataset.column;
            const asc = currentSort.column === col ? !currentSort.asc : true;
            currentSort = { column: col, asc };

            const sortedRows = [...rows].sort((a, b) => {
                const aVal = getCellValue(a, col);
                const bVal = getCellValue(b, col);

                const aNum = parseFloat(aVal);
                const bNum = parseFloat(bVal);

                if (!isNaN(aNum) && !isNaN(bNum)) {
                    return asc ? aNum - bNum : bNum - aNum;
                }

                return asc
                    ? aVal.localeCompare(bVal, 'ar')
                    : bVal.localeCompare(aVal, 'ar');
            });

            const tbody = table.querySelector('tbody');
            tbody.innerHTML = '';
            sortedRows.forEach(r => tbody.appendChild(r));
            rows = sortedRows;
            applyFilters();
        });
    });
}

function getCellValue(row, col) {
    switch (col) {
        case 'id': return (row.dataset.id || '').toLowerCase();
        case 'name': return (row.dataset.name || '').toLowerCase();
        case 'nationality': return (row.dataset.nationality || '').toLowerCase();
        case 'department': return (row.dataset.department || '').toLowerCase();
        case 'job': return (row.dataset.job || '').toLowerCase();
        case 'phone': return (row.dataset.phone || '').toLowerCase();
        case 'status': return (row.dataset.status || '').toLowerCase();
        case 'hiredate': return row.dataset.hiredate || '';
        default: return '';
    }
}
