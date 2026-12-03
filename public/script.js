const API_URL = '/api/employees';
let allEmployees = [];
let employeeToDeleteId = null;

// DOM Elements
const tableBody = document.getElementById('employeeTableBody');
const loadingIndicator = document.getElementById('loadingIndicator');
const alertBanner = document.getElementById('alertBanner');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');

// Show temporary alert banner
function showAlert(message, type = 'success') {
  alertBanner.textContent = message;
  alertBanner.className = `alert alert-${type}`;
  setTimeout(() => alertBanner.classList.add('hidden'), 3500);
}

// 1. Fetch & Render Employees
async function fetchEmployees() {
  loadingIndicator.classList.remove('hidden');
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Failed to load employee records');
    allEmployees = await res.json();
    renderTable();
  } catch (err) {
    showAlert(err.message, 'error');
  } finally {
    loadingIndicator.classList.add('hidden');
  }
}

function renderTable() {
  const query = searchInput.value.toLowerCase();
  const sortBy = sortSelect.value;

  // Filter by search text
  let filtered = allEmployees.filter(emp =>
    emp.name.toLowerCase().includes(query) ||
    emp.department.toLowerCase().includes(query) ||
    emp.role.toLowerCase().includes(query)
  );

  // Sort results
  if (sortBy === 'name-asc') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === 'salary-high') {
    filtered.sort((a, b) => Number(b.salary) - Number(a.salary));
  } else if (sortBy === 'salary-low') {
    filtered.sort((a, b) => Number(a.salary) - Number(b.salary));
  }

  tableBody.innerHTML = '';
  if (filtered.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="7" style="text-align:center;">No matching employees found.</td></tr>';
    return;
  }

  filtered.forEach(emp => {
    const formattedDate = emp.join_date.split('T')[0];
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>#${emp.id}</td>
      <td><strong>${emp.name}</strong></td>
      <td>${emp.department}</td>
      <td>${emp.role}</td>
      <td>₹${Number(emp.salary).toLocaleString()}</td>
      <td>${formattedDate}</td>
      <td>
        <button class="btn btn-edit" onclick="openEditModal(${emp.id})">Edit</button>
        <button class="btn btn-danger" onclick="openDeleteModal(${emp.id}, '${emp.name}')">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// 2. Create Employee
document.getElementById('addForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    name: document.getElementById('name').value,
    department: document.getElementById('department').value,
    role: document.getElementById('role').value,
    salary: document.getElementById('salary').value,
    join_date: document.getElementById('joinDate').value
  };

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Error adding employee');

    e.target.reset();
    showAlert('Employee added successfully!');
    fetchEmployees();
  } catch (err) {
    showAlert(err.message, 'error');
  }
});

// 3. Edit Employee Modal Logic
function openEditModal(id) {
  const emp = allEmployees.find(e => e.id === id);
  if (!emp) return;

  document.getElementById('editId').value = emp.id;
  document.getElementById('editName').value = emp.name;
  document.getElementById('editDepartment').value = emp.department;
  document.getElementById('editRole').value = emp.role;
  document.getElementById('editSalary').value = emp.salary;
  document.getElementById('editJoinDate').value = emp.join_date.split('T')[0];

  document.getElementById('editModal').classList.remove('hidden');
}

function closeEditModal() {
  document.getElementById('editModal').classList.add('hidden');
}

document.getElementById('editForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = document.getElementById('editId').value;
  const payload = {
    name: document.getElementById('editName').value,
    department: document.getElementById('editDepartment').value,
    role: document.getElementById('editRole').value,
    salary: document.getElementById('editSalary').value,
    join_date: document.getElementById('editJoinDate').value
  };

  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to update employee');

    closeEditModal();
    showAlert('Employee record updated!');
    fetchEmployees();
  } catch (err) {
    showAlert(err.message, 'error');
  }
});

// 4. Delete Confirmation Modal Logic
function openDeleteModal(id, name) {
  employeeToDeleteId = id;
  document.getElementById('deleteMessage').textContent = `Are you sure you want to delete "${name}"? This action cannot be undone.`;
  document.getElementById('deleteModal').classList.remove('hidden');
}

function closeDeleteModal() {
  employeeToDeleteId = null;
  document.getElementById('deleteModal').classList.add('hidden');
}

document.getElementById('confirmDeleteBtn').addEventListener('click', async () => {
  if (!employeeToDeleteId) return;

  try {
    const res = await fetch(`${API_URL}/${employeeToDeleteId}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to delete employee');

    closeDeleteModal();
    showAlert('Employee deleted successfully.');
    fetchEmployees();
  } catch (err) {
    showAlert(err.message, 'error');
  }
});

// Live Search & Sort Listeners
searchInput.addEventListener('input', renderTable);
sortSelect.addEventListener('change', renderTable);

// Initial Load
fetchEmployees();
