
const urlParams = new URLSearchParams(window.location.search);
var salaryHistoryId = urlParams.get('id');
fetchEligibilities(salaryHistoryId)
function fetchEligibilities(salaryHistoryId) {
    $("#divPreloader").show();
    var obj = { salaryHistoryId: salaryHistoryId };
    var jsonData = JSON.stringify(obj);

    $.ajax({
        url: "/Admin/GetEligibilityBySalaryHistory",
        method: "POST",
        contentType: "application/json; charset=UTF-8",
        data: jsonData,
        success: function (response) {
            populateTable(response.result);
            $("#divPreloader").hide();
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
    const tbody = $('#tbEligibility tbody');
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
            <td>${item.customerName}</td>
            <td>${item.loanAmount}</td>
            <td>${item.repaymentAmount}</td>
            <td>${item.tenor}</td>
            <td>${item.amountToDisburse}</td>
            <td>${item.totalRepaymentAmount}</td>
            <td>${item.selected}</td>
            <td>${item.createdOn}</td>
        </tr>`;
            tbody.append(row);
        });
    }
}