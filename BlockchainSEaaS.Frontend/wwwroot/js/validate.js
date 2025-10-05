
function validate() {

    var otp = $('#otp').val();

    if (otp == "") {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Input OTP',
            allowOutsideClick: false
        });
        return;
    }
    $("#divPreloader").show();

    var obj = { authorizationCode: otp}
    var jsonData = JSON.stringify(obj);

    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: "Home/ValidateOTP",
        contentType: "application/json; charset=UTF-8",
        data: jsonData,
        success: function (response) {
            if (response.status != "success") {
                $("#divPreloader").hide();
                Swal.fire({
                    icon: 'info',
                    title: '',
                    text: response.message,
                    allowOutsideClick: false
                });
                return;
            }

            $("#divPreloader").hide();

            window.location.replace('LoanDetails');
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
}