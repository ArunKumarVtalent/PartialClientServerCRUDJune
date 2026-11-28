document.addEventListener('DOMContentLoaded', function() {
    // alert("Hello, World!");
    var ddlDeptNo = document.getElementById("ddlDeptNo");
    ddlDeptNo.innerHTML = "";
    ddlDeptNo.innerHTML += "<option value='0'>-Select Department-</option>";

    fetch('http://localhost:8000/api/alldepartments/')
        .then(response => response.json())
        .then(data => {
            data.forEach(department => {
                ddlDeptNo.innerHTML += `<option value='${department.DeptNo}'>${department.DeptNo} - ${department.Dname} - ${department.Location}</option>`;
            });
        })
        .catch(error => console.error('Error fetching departments:', error));

    // Cancel Button click event
    var cancelButton = document.getElementById('btnCancel');
    cancelButton.addEventListener('click', function() {
        // Redirect to the home page
        window.location.href = '/';
    });

    function Validation(){
        if (document.getElementById('txtEname').value == ""){
            alert("Please enter name...!")
            document.getElementById("errorEname").innerHTML = "* Please enter name...!"
            return false;
        }else{
            document.getElementById("errorEname").innerHTML = ""
        }
        return true;
    }

    // Register form click event
    var btnRegister = document.getElementById('btnRegister');
    btnRegister.addEventListener('click', function() {
        // Validations are required :
        if(Validation()){
            // Get page control values and create a JSON object
            var empData = {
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
            fetch('http://localhost:8000/api/createemployee/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(empData)
            })
            .then(response => response.json())
            .then(data => {
                // Handle the response from the API
                alert('Employee created successfully...!');
                console.log(data);
                // Redirect to the home page or display a success message
                window.location.href = '/';
            })
            .catch(error => {
                // Handle any errors
                console.error('Error:', error);
                alert('Error creating employee...');
            });
        }
        else{
           alert("Validation failed...!") 
        }
    });
});