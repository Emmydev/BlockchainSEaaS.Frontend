window.onload = function () {
    selectBanks();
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
        url: "/Home/GetBanks",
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

$('#icnClose').click(function () {
    $('#outstandingModal').modal('hide');
})

$('#btnClose').click(function () {
    $('#outstandingModal').modal('hide');
})

$('#btnContinue').click(function () {
    var accountNo = $('#accountNo').val();
    var bank = $('#banks').val();
    var phoneNo = $('#phoneNo').val();

    if (accountNo == "") {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Please input account number',
            allowOutsideClick: false
        });
        return;
    }
    if (bank == "0") {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Please select bank',
            allowOutsideClick: false
        });
        return;
    }
    if (phoneNo == "") {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Please input phone number',
            allowOutsideClick: false
        });
        return;
    }

    $("#divPreloader").show();

    var obj = { phoneNo: phoneNo, accountNo: accountNo, bankCode: bank }
    var jsonData = JSON.stringify(obj);

    $.ajax({
        type: 'POST',
        dataType: 'json',
        url: "GetCustomerOutstanding",
        contentType: "application/json; charset=UTF-8",
        data: jsonData,
        success: function (response) {
            if (response.status != "success") {
                $("#divPreloader").hide();
                Swal.fire({
                    icon: 'error',
                    title: '',
                    text: response.message,
                    allowOutsideClick: false
                });
                return;
            }

            populateTable(response.result)
            $('#outstandingModal').modal({
                backdrop: 'static',
                keyboard: false
            });
            $('#outstandingModal').modal('show');
            $("#divPreloader").hide();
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

})

function populateTable(data) {
    const tbody = $('#tbOutStanding tbody');
    tbody.empty();


    if (data.length == 0) {
        const row = `<tr>
                <td colspan="9" class="text-center">No record found!</td>
            </tr>`;
        tbody.append(row);
    }
    else {
        data.forEach(item => {
            const row = `<tr>
            <td>${item.accountNo}</td>
            <td>${item.accountName}</td>
            <td>${item.mandateReference}</td>
            <td>${item.loanAmount}</td>
            <td>${item.outstandingAmount}</td>
            <td>${item.status}</td>
            <td>${item.loanCollectionDate}</td>
        </tr>`;
            tbody.append(row);
        });
    }
}