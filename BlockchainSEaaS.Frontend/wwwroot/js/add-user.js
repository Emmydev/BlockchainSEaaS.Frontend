

$('#btnSubmit').click(function () {
    let name = $('#name').val();
    let role = $('#role').val();
    let email = $('#email').val();

    if (name == "") {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Please input name',
            allowOutsideClick: false
        });
        return;
    }
    if (role == "") {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Please select role',
            allowOutsideClick: false
        });
        return;
    }
    if (email == "") {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Please input email',
            allowOutsideClick: false
        });
        return;
    }
    $("#divPreloader").show();

    var obj = { name: name, role: role, email: email }
    var jsonData = JSON.stringify(obj);

    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: "/Admin/AddUser",
        contentType: "application/json; charset=UTF-8",
        data: jsonData,
        success: function (response) {
            if (response.status == "success") {
                $("#divPreloader").hide();
                Swal.fire({
                    icon: 'success',
                    title: '',
                    text: response.message,
                    allowOutsideClick: false
                }).then((result) => {
                    if (result.isConfirmed) {
                        window.location.reload();
                    }
                });
            }
            else {
                $("#divPreloader").hide();
                Swal.fire({
                    icon: 'error',
                    title: '',
                    text: response.message,
                    allowOutsideClick: false
                });
                return;
            }
        },
        error: function OnErrorCall(response) {
            $("#divPreloader").hide();
            Swal.fire({
                icon: 'error',
                title: '',
                text: 'Error encountered!',
                allowOutsideClick: false
            });
        }
    })
});