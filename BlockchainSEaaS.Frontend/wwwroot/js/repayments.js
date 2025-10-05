let currentPage = 1;
const pageSize = 10;
var searchInput = "";

fetchRepayments(currentPage, searchInput);

function fetchRepayments(page, filter) {
    $("#divPreloader").show();
    var obj = { pageNumber: page, pageSize: pageSize, filter: filter };
    var jsonData = JSON.stringify(obj);

    $.ajax({
        url: "/Admin/GetLoanRepayments",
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
    const tbody = $('#tbRepayments tbody');
    tbody.empty();

    data.forEach(item => {
        const row = `<tr>
                <td>${item.id}</td>
                <td>${item.amount}</td>
                <td>${item.netSalary}</td>
                <td>${item.totalCredit}</td>
                <td>${item.mandateRef}</td>
                <td>${item.balanceDue}</td>
                <td>${item.customer_id}</td>
                <td>${item.payment_date}</td>
                <td>${item.payment_status}</td>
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
        fetchRepayments(currentPage);
    }
});

$('#nextPage').click(function () {
    currentPage++;
    fetchRepayments(currentPage);
});

$('#searchBtn').click(function () {
    currentPage = 1;
    searchInput = $('#searchInput').val();
    if (searchInput == "") {
        Swal.fire({
            icon: 'error',
            title: '',
            text: 'Please input Mandate Id',
            allowOutsideClick: false
        });
        return;
    }
    fetchRepayments(currentPage, searchInput);
});


$('#refreshBtn').click(function () {
    window.location.reload()
});