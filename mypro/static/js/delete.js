document.addEventListener('DOMContentLoaded', function(){
    // alert("Edit page loaded...!")
    if(sessionStorage.getItem("empId") == null){
        window.location.href = '/'
    }

    var deptDropdown = document.getElementById('ddlDeptNo');
    deptDropdown.innerHTML = '<option value="">Select Department</option>';
    // get-all-departments Api call using fetch
    fetch('http://localhost:8000/api/alldepartments/')
        .then(response => response.json())
        .then(data => {
            // Handle the fetched data
            console.log(data);
            data.forEach(department => {
                deptDropdown.innerHTML += '<option value="' + department.DeptNo + '">' + department.DeptNo + ' - ' + department.Dname + ' - ' + department.Location + '</option>';
            });
        });

    empId = sessionStorage.getItem("empId")
    fetch('http://localhost:8000/api/employeebyid/'+empId+'/')
        .then(response => response.json())
        .then(data => {
            // Handle the fetched data
            console.log(data);
            document.getElementById("txtEmpId").value = data.EmpId
            document.getElementById("txtEmpId").value = data.EmpId;
            document.getElementById("txtEname").value = data.Ename;
            document.getElementById("txtPwd").value = data.Password;
            document.getElementById("txtPhone").value = data.Phone;
            document.getElementById("txtEmail").value = data.Email;
            document.getElementById("txtDOB").value = data.DOB;
            document.getElementById("txtSalary").value = data.Salary;
            document.getElementById("txtAddress").value = data.Address;
            document.querySelectorAll('input[name="Gender"]').forEach(function(radio) {
                radio.checked = radio.value === data.Gender;
            });
            document.getElementById("ddlDeptNo").value = data.DeptNo;
        });

    // Cancel Button click event
    var cancelButton = document.getElementById('btnCancel');
    cancelButton.addEventListener('click', function() {
        // Redirect to the home page
        window.location.href = '/';
    });

    // Update form click event
    var btnDelete = document.getElementById('btnDelete');
    btnDelete.addEventListener('click', function() {
            // Call the create-employee/ API using fetch
            fetch('http://localhost:8000/api/deleteemployee/'+empId+'/', {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            .then(response => response.json())
            .then(data => {
                // Handle the response from the API
                alert('Employee deleted successfully...!');
                // Redirect to the home page or display a success message
                window.location.href = '/';
            })
            .catch(error => {
                // Handle any errors
                console.error('Error:', error);
                alert('Error deleteing employee...');
            }); 
        });
})