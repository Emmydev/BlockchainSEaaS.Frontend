var searchInput = "";

function fetchMandate(mandate) {
    $("#divPreloader").show();
    var obj = { mandate: mandate };
    var jsonData = JSON.stringify(obj);

    $.ajax({
        url: "/Admin/GetMandate",
        method: "POST",
        contentType: "application/json; charset=UTF-8",
        data: jsonData,
        success: function (response) {

            if (response.status == "success") {
                populateTable(response.result);
                $("#divPreloader").hide();
            }
            else {
                $("#divPreloader").hide();
                Swal.fire({
                    icon: 'error',
                    title: '',
                    text: response.message
                });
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
    const tbody = $('#tbMandate tbody');
    tbody.empty();

        const row = `<tr>
                <td>${data.customerId}</td>
                <td>${data.firstName} ${data.lastName}</td>
                <td>${data.salaryAccount}</td>
                <td>${data.salaryBankCode}</td>
                <td>${data.loanMandateReference}</td>
                <td>${data.status}</td>
                <td>${data.outstandingLoanBal}</td>
                <td>${data.collectionStartDate}</td>
                <td>${data.createdOn}</td>
                <td>${data.status.toLowerCase() != "close" ? '<a class="btn-sm btn-primary-stem" href="#" onclick="closeLoan(\'' + data.loanMandateReference + '\')">Close</a>' : 'N/A'}</td>
            </tr>`;
        tbody.append(row);
   
}

$('#searchBtn').click(function () {
    searchInput = $('#searchInput').val();
    if (searchInput == "") {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Please input mandate',
            allowOutsideClick: false
        });
        return;
    }
    fetchMandate(searchInput);
});


$('#refreshBtn').click(function () {
    window.location.reload()
});

function closeLoan(id) {
    $("#divPreloader").show();
    var obj = { mandate: id };
    var jsonData = JSON.stringify(obj);

    $.ajax({
        url: "/Admin/CloseMandate",
        method: "POST",
        contentType: "application/json; charset=UTF-8",
        data: jsonData,
        success: function (response) {

            if (response.status == "success") {
                $("#divPreloader").hide();
                Swal.fire({
                    icon: 'success',
                    title: '',
                    text: response.message
                });
            }
            else {
                $("#divPreloader").hide();
                Swal.fire({
                    icon: 'error',
                    title: '',
                    text: response.message
                });
            }


        },
        error: function () {
            $("#divPreloader").hide();
            Swal.fire({
                icon: 'error',
                title: '',
                text: 'Error encountered!'
            });
        }
    });  
}


