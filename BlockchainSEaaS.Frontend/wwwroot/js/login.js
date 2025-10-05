
$('#btnLogin').click(function () {
    var email = $('#email').val();
    var password = $('#password').val();

    if (email == "") {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Please input Email address',
            allowOutsideClick: false
        });
        return;
    }
    if (password == "") {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Please input Password',
            allowOutsideClick: false
        });
        return;
    }
    $("#divPreloader").show();

    var obj = { email: email, password: password }
    var jsonData = JSON.stringify(obj);

    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: "/Admin/ValidateUser",
        contentType: "application/json; charset=UTF-8",
        data: jsonData,
        success: function (response) {
            if (response.status == "success") {
                if (response.message == "New User") {
                    $("#divPreloader").hide();
                    window.location.replace('/Admin/ResetPassword');
                    return;
                }
                else {
                    $("#divPreloader").hide();
                    window.location.replace('/Admin/Dashboard');
                }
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