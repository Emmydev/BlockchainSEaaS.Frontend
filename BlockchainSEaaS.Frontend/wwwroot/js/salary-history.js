let currentPage = 1;
const pageSize = 10;
var searchInput = "";

fetchSalaryHistories(currentPage, searchInput);

function fetchSalaryHistories(page, filter) {
    $("#divPreloader").show();
    var obj = { pageNumber: page, pageSize: pageSize, filter: filter };
    var jsonData = JSON.stringify(obj);

    $.ajax({
        url: "/Admin/GetSalaryHistories",
        method: "POST",
        contentType: "application/json; charset=UTF-8",
        data: jsonData,
        success: function (response) {
            populateTable(response.result.list);
            updatePagination(response.result);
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

    data.forEach(item => {

        const dropdown = `
        <div class="dropdown">
            <button class="btn btn-sm btn-primary-stem dropdown-toggle" type="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                Select
            </button>
            <div class="dropdown-menu">
                <a class="dropdown-item" href="#" onclick="getEligibility('${item.salaryId}')">Eligibility</a>
                <a class="dropdown-item" href="#" onclick="getPaymentDetails('${item.salaryId}')">Payments</a>
                <a class="dropdown-item" href="#" onclick="getLoanHistories('${item.salaryId}')">Loans</a>
            </div>
        </div>
    `;


        const row = `<tr>
                <td>${item.customerId}</td>
                <td>${item.customerName}</td>
                <td>${item.accountNo}</td>
                <td>${item.bankName}</td>
                <td>${item.category}</td>
                <td>${item.salaryCount}</td>
                <td>${item.companyName}</td>
                <td>${item.pendingLoanAmount}</td>
                <td>${item.firstPaymentDate}</td>
                <td>${item.firstPaymentAmount}</td>
                <td>${item.lastPaymentDate}</td>
                <td>${item.lastPaymentAmount}</td>
                <td>${dropdown}</td>
                <td>${item.createdOn}</td>
            </tr>`;
        tbody.append(row);
    });
}

function updatePagination(result) {
    $('#currentPage').text(result.currentPage);
    $('#totalRecords').text(result.totalPages);
    $('#prevPage').prop('disabled', result.currentPage === 1);
    $('#nextPage').prop('disabled', result.currentPage === result.totalPages);
}

$('#prevPage').click(function () {
    if (currentPage > 1) {
        currentPage--;
        fetchSalaryHistories(currentPage);
    }
});

$('#nextPage').click(function () {
    currentPage++;
    fetchSalaryHistories(currentPage);
});

$('#searchBtn').click(function () {
    currentPage = 1;
    searchInput = $('#searchInput').val();
    if (searchInput == "") {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Please input account number',
            allowOutsideClick: false
        });
        return;
    }
    fetchSalaryHistories(currentPage, searchInput);
});


$('#refreshBtn').click(function () {
    window.location.reload()
});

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
