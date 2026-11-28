document.addEventListener('DOMContentLoaded', function() {
    // alert('DOM fully loaded and parsed');
    empTable = document.getElementById('empTable');
    empTable.innerHTML = '';
    empTable.innerHTML = '<thead>' +
        '<tr>' +
            '<th>EmpId</th>' +
            '<th>Name</th>' +
            '<th>Password</th>' +
            '<th>Gender</th>' +
            '<th>Phone</th>' +
            '<th>Email</th>' +
            '<th>Date of Birth</th>' +
            '<th>Salary</th>' +
            '<th>Address</th>' +
            '<th>DeptNo</th>' +
            '<th>Edit/Delete</th>' +
        '</tr>'+
    '</thead>';

    empTable.addEventListener('click', function(event) {
        var button = event.target.closest('button[data-action]');
        if (!button || !empTable.contains(button)) return;

        var page = button.dataset.action === 'edit' ? 'edit' : 'delete';
        sessionStorage.setItem("empId", encodeURIComponent(button.dataset.empId))
        window.location.href = '/' + page + '/';
    });

    // Api Call : using fetch
    fetch('http://localhost:8000/api/allemployees/')
    .then(response => response.json())
    .then(data => {
        // Process the retrieved employee data
        // console.log(data);
        var rows = '';
        data.forEach(employee => {
            rows += '<tr>' +
                '<td>' + employee.EmpId + '</td>' +
                '<td>' + employee.Ename + '</td>' +
                '<td>' + employee.Password + '</td>' +
                '<td>' + employee.Gender + '</td>' +
                '<td>' + employee.Phone + '</td>' +
                '<td>' + employee.Email + '</td>' +
                '<td>' + employee.DOB + '</td>' +
                '<td>' + employee.Salary + '</td>' +
                '<td>' + employee.Address + '</td>' +
                '<td>' + employee.DeptNo + '</td>' +
                '<td>' +
                    '<button type="button" class="btn btn-primary" data-action="edit" data-emp-id="' + employee.EmpId + '">Edit</button> ' +
                    '<button type="button" class="btn btn-danger" data-action="delete" data-emp-id="' + employee.EmpId + '">Delete</button>' +
                '</td>' +
            '</tr>';
        });
        empTable.innerHTML += '<tbody>' + rows + '</tbody>';
    })
    .catch(error => {
        alert('Error fetching employee data: ' + error);
    });

});