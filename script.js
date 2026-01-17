 const API_URL = "http://localhost:8080/api/employees";

// Load employees when page loads
window.onload = loadEmployees;

/* ==============================
   LOAD ALL EMPLOYEES (GET)
   ============================== */
function loadEmployees() {
    fetch(API_URL)
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch employees");
            }
            return response.json();
        })
        .then(data => {
            const table = document.getElementById("employeeTable");
            table.innerHTML = "";

            if (data.length === 0) {
                table.innerHTML = `
                    <tr>
                        <td colspan="6">No employees found</td>
                    </tr>
                `;
                return;
            }

            data.forEach(emp => {
                table.innerHTML += `
                    <tr>
                        <td>${emp.id}</td>
                        <td>${emp.name}</td>
                        <td>${emp.email}</td>
                        <td>${emp.department}</td>
                        <td>${emp.salary}</td>
                        <td>
                            <button class="delete-btn" onclick="deleteEmployee(${emp.id})">
                                Delete
                            </button>
                        </td>
                    </tr>
                `;
            });
        })
        .catch(error => {
            console.error(error);
            alert("Error loading employees");
        });
}

/* ==============================
   ADD EMPLOYEE (POST)
   ============================== */
function addEmployee() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const department = document.getElementById("department").value.trim();
    const salary = document.getElementById("salary").value;

    // Frontend validation
    if (!name || !email || !department || !salary) {
        alert("All fields are required");
        return;
    }

    const employee = {
        name: name,
        email: email,
        department: department,
        salary: salary
    };

    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(employee)
    })
    .then(response => {
        if (!response.ok) {
            return response.text().then(text => {
                throw new Error(text);
            });
        }
        return response.json();
    })
    .then(() => {
        clearForm();
        loadEmployees();
        alert("Employee added successfully");
    })
    .catch(error => {
        console.error(error);
        alert("Failed to add employee:\n" + error.message);
    });
}

/* ==============================
   DELETE EMPLOYEE (DELETE)
   ============================== */
function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete this employee?")) {
        return;
    }

    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to delete employee");
        }
        loadEmployees();
        alert("Employee deleted successfully");
    })
    .catch(error => {
        console.error(error);
        alert("Error deleting employee");
    });
}

/* ==============================
   CLEAR FORM
   ============================== */
function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("department").value = "";
    document.getElementById("salary").value = "";
}
