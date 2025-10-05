
GetAllReadings();

function GetAllReadings() {
    $("#divPreloader").show();

    $.ajax({
        url: "/Admin/GetAllReadings",
        method: "GET",
        contentType: "application/json; charset=UTF-8",
        success: function (response) {
            if (response.status == "success") {
                populateTable(response.result);
                $("#divPreloader").hide();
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
    const tbody = $('#tbReadings tbody');
    tbody.empty();
    let sn = 0;
    data.forEach(item => {
        sn += 1;
        const row = `<tr>
                <td>${sn}</td>
                <td>${item.sensorType}</td>
                <td>${item.value}</td>
                <td>${item.sensorLocation}</td>
                <td>${item.sensorName}</td>
                <td>${item.txHash}</td>
                <td>${item.blockNumber}</td>
                <td>${item.isAuthentic}</td>
                <td>${item.timestamp}</td>
            </tr>`;
        tbody.append(row);
    });
}

$('#refreshBtn').click(function () {
    window.location.reload()
});