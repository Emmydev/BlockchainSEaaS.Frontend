let currentPage = 1;
const pageSize = 10;
var searchInput = "";

fetchAllLoans(currentPage, searchInput);

function fetchAllLoans(page, filter) {
    $("#divPreloader").show();
    var obj = { pageNumber: page, pageSize: pageSize, filter: filter };
    var jsonData = JSON.stringify(obj);

    $.ajax({
        url: "/Admin/GetLoans",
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
    const tbody = $('#tbLoans tbody');
    tbody.empty();

    data.forEach(item => {
        const row = `<tr>
                <td>${item.customerId}</td>
                <td>${item.customerName}</td>
                <td>${item.accountNo}</td>
                <td>${item.bankName}</td>
                <td>${item.disbursedAmount}</td>
                <td>${item.loanAmount}</td>
                <td>${item.collectionAmount}</td>
                <td>${item.totalCollectionAmount}</td>
                <td>${item.collectionDate}</td>
                <td>${item.disbursementDate}</td>
                <td>${item.numberOfRepayments}</td>
                <td>${item.mandateReference}</td>
                <td>${item.transactionRef}</td>
                <td>${item.transactionDescription}</td>
                <td>${item.status}</td>
                <td>${item.message}</td>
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
        fetchAllLoans(currentPage);
    }
});

$('#nextPage').click(function () {
    currentPage++;
    fetchAllLoans(currentPage);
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
    fetchAllLoans(currentPage, searchInput);
});


$('#refreshBtn').click(function () {
    window.location.reload()
});