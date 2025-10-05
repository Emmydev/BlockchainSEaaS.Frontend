
var iti1;
window.onload = function () {
    selectBanks();

    var input1 = document.querySelector('#phoneNo');

    //$('#phoneNo').css('width', '319px'); 

    iti1 = window.intlTelInput(input1, {
        initialCountry: 'ng',
        nationalMode: true,
        utilsScript: 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.15/js/utils.js'
    });
}

function selectBanks() {
    var ddlBanks = $('#banks');

    // Clear existing options
    ddlBanks.empty();

    // Add default option
    ddlBanks.append($('<option>', {
        value: '0',
        text: 'Select Bank ...'
    }));


    // Populate dropdown with data

    $.ajax({
        type: 'Get',
        dataType: 'json',
        url: "Home/GetBanks",
        contentType: "application/json; charset=UTF-8",
        success: function (response) {
            if (response.status == "success") {
                $.each(response.result, function (index, item) {
                    ddlBanks.append($('<option>', {
                        value: item.bankCode,
                        text: item.bankName
                    }));
                });
            }

            //$("#divPreloader").hide();
        },
        error: function OnErrorCall(response) {
            console.log("Error: " + response)
        }
    })
}

function submit() {

    var phoneNo = $('#phoneNo').val();
    var accountNo = $('#accountNo').val();
    var bankCode = $('#banks').val();

    if (phoneNo == "") {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Input Phone Number',
            allowOutsideClick: false
        });
        return;
    }
    if (phoneNo.trim()) {
        if (!iti1.isValidNumber()) {
            Swal.fire({
                icon: 'error',
                title: '',
                text: 'Input a valid phone number',
                allowOutsideClick: false
            });
            return;
        }
    }
    if (accountNo == "") {

        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Input Salary Account Number',
            allowOutsideClick: false
        });
        return;
    }
    if (accountNo.length != 10) {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Invalid Account Number',
            allowOutsideClick: false
        });
        return;
    }

    if (bankCode == "0") {

        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Select Bank',
            allowOutsideClick: false
        });
        return;
    }
    if (!$('#terms').is(':checked')) {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Please consent to the terms and conditions',
            allowOutsideClick: false
        });
        return;
    }

    $("#divPreloader").show();

    var obj = { phoneNumber: phoneNo, accountNumber: accountNo, bankCode: bankCode }
    var jsonData = JSON.stringify(obj);

    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: "Home/RequestLoan",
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

            window.location.replace('Validate');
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

//function  validatePhoneNo() {
//    var input1 = document.querySelector('#phoneNo');
//    var submit = document.querySelector('#btnSubmit');

//    //$('#phoneNo').css('width', '319px'); 

//    var iti1 = window.intlTelInput(input1, {
//        initialCountry: 'ng',
//        nationalMode: true,
//        utilsScript: 'https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/17.0.15/js/utils.js'
//    });

//    submit.addEventListener('click', function () {
//        if (input1.value.trim()) {
//            if (!iti1.isValidNumber()) {
//                Swal.fire({
//                    icon: 'error',
//                    title: '',
//                    text: 'Input a valid phone number',
//                    allowOutsideClick: false
//                });
//                return;
//            }
//        }
//    });

//    $('#phoneNo').css('width', '319px');
//}