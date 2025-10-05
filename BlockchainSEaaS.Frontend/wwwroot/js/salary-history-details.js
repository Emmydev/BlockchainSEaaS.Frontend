
const urlParams = new URLSearchParams(window.location.search);
var loanAttemptId = urlParams.get('id');
fetchSalaryHistories(loanAttemptId)
function fetchSalaryHistories(loanAttemptId) {
    $("#divPreloader").show();
    var obj = { loanAttemptId: loanAttemptId};
    var jsonData = JSON.stringify(obj);

    $.ajax({
        url: "/Admin/GetSalaryHistoryByLoanAttempt",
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
    const tbody = $('#tbSalaryDetails tbody');
    tbody.empty();

    const dropdown = `
        <div class="dropdown">
            <button class="btn btn-sm btn-primary-stem dropdown-toggle" type="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                Select
            </button>
            <div class="dropdown-menu">
                <a class="dropdown-item" href="#" onclick="getEligibility('${data.salaryId}')">Eligibility</a>
                <a class="dropdown-item" href="#" onclick="getPaymentDetails('${data.salaryId}')">Payments</a>
                <a class="dropdown-item" href="#" onclick="getLoanHistories('${data.salaryId}')">Loans</a>
            </div>
        </div>
    `;

    const row = `<tr>
            <td>${data.customerId}</td>
            <td>${data.customerName}</td>
            <td>${data.accountNo}</td>
            <td>${data.bankName}</td>
            <td>${data.category}</td>
            <td>${data.salaryCount}</td>
            <td>${data.companyName}</td>
            <td>${data.pendingLoanAmount}</td>
            <td>${data.firstPaymentDate}</td>
            <td>${data.firstPaymentAmount}</td>
            <td>${data.lastPaymentDate}</td>
            <td>${data.lastPaymentAmount}</td>
            <td>${dropdown}</td>
            <td>${data.createdOn}</td>
        </tr>`;
    tbody.append(row);
    
}
function getEligibility(id) {
    window.location.replace("/Admin/Eligibility?id=" + id)
}

function getPaymentDetails(salaryId) {
    $("#divPreloader").show();
    var obj = { salaryHistoryId: salaryId };
    var jsonData = JSON.stringify(obj);

    $.ajax({
        url: "/Admin/GetSalaryPaymentBySalaryId",
        method: "POST",
        contentType: "application/json; charset=UTF-8",
        data: jsonData,
        success: function (response) {
            populatePaymentsTable(response.result);

            $('#paymentsModal').modal({
                backdrop: 'static',
                keyboard: false
            });
            $('#paymentsModal').modal('show');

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

function populatePaymentsTable(data) {
    const tbody = $('#tbPaymentDetails tbody');
    tbody.empty();

    if (data.length == 0) {
        const row = `<tr>
                <td colspan="4" class="text-center">No record found!</td>
            </tr>`;
        tbody.append(row);
    }
    else {
        data.forEach(item => {
            const row = `<tr>
                <td>${item.accountNumber}</td>
                <td>${item.bankName}</td>
                <td>${item.amount}</td>
                <td>${item.paymentDate}</td>
            </tr>`;
            tbody.append(row);
        });
    }
}

function getLoanHistories(salaryId) {
    $("#divPreloader").show();
    var obj = { salaryHistoryId: salaryId };
    var jsonData = JSON.stringify(obj);

    $.ajax({
        url: "/Admin/GetLoanHistoryBySalaryId",
        method: "POST",
        contentType: "application/json; charset=UTF-8",
        data: jsonData,
        success: function (response) {
            populateLoansTable(response.result);

            $('#loansModal').modal({
                backdrop: 'static',
                keyboard: false
            });
            $('#loansModal').modal('show');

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

function populateLoansTable(data) {
    const tbody = $('#tbLoans tbody');
    tbody.empty();

    if (data.length == 0) {
        const row = `<tr>
                <td colspan="6" class="text-center">No record found!</td>
            </tr>`;
        tbody.append(row);
    }
    else {
        data.forEach(item => {
            const row = `<tr>
                <td>${item.loanAmount}</td>
                <td>${item.repaymentAmount}</td>
                <td>${item.outstandingAmount}</td>
                <td>${item.loanDisbursementDate}</td>
                <td>${item.status}</td>
                <td>${item.repaymentFreq}</td>
            </tr>`;
            tbody.append(row);
        });
    }
}