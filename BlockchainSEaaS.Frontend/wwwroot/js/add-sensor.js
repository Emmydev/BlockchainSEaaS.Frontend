

$('#btnSubmit').click(function () {
    let name = $('#name').val();
    let sensorType = $('#sensorType').val();
    let location = $('#location').val();

    if (name == "") {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Please input name',
            allowOutsideClick: false
        });
        return;
    }
    if (sensorType == "") {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Please select type',
            allowOutsideClick: false
        });
        return;
    }
    if (location == "") {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Please input location',
            allowOutsideClick: false
        });
        return;
    }
    $("#divPreloader").show();

    var obj = { name: name, type: sensorType, location: location }
    var jsonData = JSON.stringify(obj);

    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: "/Admin/AddSensor",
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