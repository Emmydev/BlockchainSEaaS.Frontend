
GetAllUsers();

function GetAllUsers() {
    $("#divPreloader").show();

    $.ajax({
        url: "/Admin/GetAllUsers",
        method: "GET",
        contentType: "application/json; charset=UTF-8",
        success: function (response) {
            if (response.status == "success") {
                populateTable(response.result);
                $("#divPreloader").hide();
            }
        },
        error: function () {
            $("#divPreloader").hide();
            Swal.fire({
                icon: 'error',
                title: '',
                text: 'Failed to fetch data'
            });
        }
    });
}

function populateTable(data) {
    const tbody = $('#tbUsers tbody');
    tbody.empty();
    let sn = 0;
    data.forEach(item => {
        sn += 1;
        const row = `<tr>
                <td>${sn}</td>
                <td>${item.name}</td>
                <td>${item.email}</td>
                <td>${item.role}</td>
                <td>${item.createdAt}</td>
                <td>
                <a class="btn btn-primary" id="editBtn"><i class="fa fa-edit"></i> Edit</a>
                <a class="btn btn-danger" id="deleteBtn"><i class="fa fa-trash"></i> Delete</a></td>
            </tr>`;
        tbody.append(row);
    });
}

$('#refreshBtn').click(function () {
    window.location.reload()
});