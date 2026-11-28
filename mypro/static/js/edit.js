document.addEventListener("DOMContentLoaded", function(){
    // alert("Edit page loaded...!")
    if(sessionStorage.getItem("empId") == null){
        window.location.href = '/'
    }

    var deptDropdown = document.getElementById('ddlDeptNo');
    deptDropdown.innerHTML = '<option value="">Select Department</option>';

    empId = sessionStorage.getItem("empId")
    Promise.all([
        fetch('http://localhost:8000/api/alldepartments/'),
        fetch('http://localhost:8000/api/employeebyid/'+empId+'/')
    ])
        .then(responses => Promise.all(responses.map(response => {
            if (!response.ok) {
                throw new Error('Request failed: ' + response.status);
            }
            return response.json();
        })))
        .then(([departments, employee]) => {
            departments.forEach(department => {
                deptDropdown.innerHTML += '<option value="' + department.DeptNo + '">' + department.DeptNo + ' - ' + department.Dname + ' - ' + department.Location + '</option>';
            });

            // Handle the fetched data
            console.log(employee);
            document.getElementById("txtEmpId").value = employee.EmpId;
            document.getElementById("txtEname").value = employee.Ename;
            document.getElementById("txtPwd").value = employee.Password;
            document.getElementById("txtPhone").value = employee.Phone;
            document.getElementById("txtEmail").value = employee.Email;
            document.getElementById("txtDOB").value = employee.DOB;
            document.getElementById("txtSalary").value = employee.Salary;
            document.getElementById("txtAddress").value = employee.Address;
            document.querySelectorAll('input[name="Gender"]').forEach(function(radio) {
                radio.checked = radio.value === employee.Gender;
            });
            deptDropdown.value = String(employee.DeptNo);
        })
        .catch(error => {
            console.error('Error loading employee details:', error);
            alert('Error loading employee details.');
        });

    // Cancel Button click event
    var cancelButton = document.getElementById('btnCancel');
    cancelButton.addEventListener('click', function() {
        // Redirect to the home page
        window.location.href = '/';
    });

    function Validation(){
        return true
    }

    // Update form click event
    var btnUpdate = document.getElementById('btnUpdate');
    btnUpdate.addEventListener('click', function() {
        // Validations are required :
        if(Validation()){
            // Get page control values and create a JSON object
            var empData = {
                EmpId: document.getElementById("txtEmpId").value,
                Ename: document.getElementById('txtEname').value,
                Gender: document.querySelector('input[name="Gender"]:checked') ? document.querySelector('input[name="Gender"]:checked').value : '',
                Password: document.getElementById('txtPwd').value,
                Phone: document.getElementById('txtPhone').value,
                Email: document.getElementById('txtEmail').value,
                DOB: document.getElementById('txtDOB').value,
                Salary: parseInt(document.getElementById('txtSalary').value) || 0,
                Address: document.getElementById('txtAddress').value,
                DeptNo: parseInt(document.getElementById('ddlDeptNo').value) || 0
            };
            // Call the create-employee/ API using fetch
            fetch('http://localhost:8000/api/updateemployee/'+empId+'/', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(empData)
            })
            .then(response => response.json())
            .then(data => {
                // Handle the response from the API
                alert('Employee updated successfully...!');
                // Redirect to the home page or display a success message
                window.location.href = '/';
            })
            .catch(error => {
                // Handle any errors
                console.error('Error:', error);
                alert('Error updating employee...');
            });
        }
        else{
            
        }
    });

})