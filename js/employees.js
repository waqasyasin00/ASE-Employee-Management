const dummyEmployees = [
    { id: "ASE-0011", name: "Muhammad Waqas Yasin", dept: "Web Development", post: "Junior MERN Stack Developer", status: "Active" },
    { id: "ASE-0012", name: "Zain Ali Khan", dept: "DevOps Engineering", post: "Cloud Infrastructure Intern", status: "Active" },
    { id: "ASE-0013", name: "Ayesha Siddiqua", dept: "Mobile App Development", post: "Flutter Core Engineer", status: "Active" },
    { id: "ASE-0014", name: "Hamza Bin Tariq", dept: "Web Development", post: "Full Stack Engineer", status: "On Leave" },
    { id: "ASE-0015", name: "Fatima Noor", dept: "Human Resources", post: "Talent Acquisition Lead", status: "Active" },
    { id: "ASE-0016", name: "Bilal Ahmed", dept: "DevOps Engineering", post: "CI/CD Pipeline Specialist", status: "Active" },
    { id: "ASE-0017", name: "Sana Mustafa", dept: "Mobile App Development", post: "React Native UI Designer", status: "On Leave" },
    { id: "ASE-0018", name: "Usman Raza", dept: "Web Development", post: "Backend API Associate", status: "Active" },
    { id: "ASE-0019", name: "Mariam Shakeel", dept: "Human Resources", post: "Operations Coordinator", status: "Active" },
    { id: "ASE-0020", name: "Ali Raza Shah", dept: "DevOps Engineering", post: "Kubernetes Systems Auditor", status: "On Leave" }
];

const gridContainer = document.getElementById('employee-grid');
const searchInput = document.getElementById('search-name');
const filterSelect = document.getElementById('filter-dept');
const noDataAlert = document.getElementById('no-data-alert');

function renderEmployeeCards(employeesList) {
    gridContainer.innerHTML = "";

    if (employeesList.length === 0) {
        gridContainer.classList.add('hidden');
        noDataAlert.classList.remove('hidden');
        return;
    }

    noDataAlert.classList.add('hidden');
    gridContainer.classList.remove('hidden');

    employeesList.forEach(emp => {
        const statusClass = emp.status === "Active" 
            ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
            : "bg-amber-50 text-amber-700 border-amber-200";

        const cardHTML = `
            <div class="stat-card card-animate bg-white rounded-3xl p-6 shadow-sm border border-zinc-100 flex flex-col justify-between">
                <div>
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-xs font-mono font-bold px-2.5 py-1 bg-zinc-100 text-zinc-600 rounded-md border border-zinc-200">${emp.id}</span>
                        <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full border ${statusClass}">${emp.status}</span>
                    </div>

                    <h3 class="text-xl font-bold text-zinc-900 tracking-tight mb-1">${emp.name}</h3>
                    <p class="text-sm text-zinc-500 font-medium mb-4">${emp.post}</p>
                </div>

                <div class="border-t border-zinc-100 pt-4 flex items-center gap-2 text-xs text-sky-600 font-semibold uppercase tracking-wider">
                    <i class="fas fa-network-wired text-sm"></i>
                    <span>${emp.dept}</span>
                </div>
            </div>
        `;
        gridContainer.insertAdjacentHTML('beforeend', cardHTML);
    });
}

function filterDirectoryData() {
    const searchVal = searchInput.value.toLowerCase().trim();
    const filterVal = filterSelect.value;

    const filteredResult = dummyEmployees.filter(emp => {
        const matchesName = emp.name.toLowerCase().includes(searchVal);
        const matchesDept = filterVal === "" || emp.dept === filterVal;
        return matchesName && matchesDept;
    });

    renderEmployeeCards(filteredResult);
}

searchInput.addEventListener('input', filterDirectoryData);
filterSelect.addEventListener('change', filterDirectoryData);

renderEmployeeCards(dummyEmployees);