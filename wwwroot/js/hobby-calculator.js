$(function () {
    var hourlyRate = 25;

    function formatCurrency(amount) {
        return "$" + amount.toFixed(2);
    }

    $("#calculateBtn").on("click", function () {
        var hoursValue = $("#hoursInput").val();
        var hours = parseFloat(hoursValue);

        if (isNaN(hours) || hours <= 0) {
            $("#hoursError").removeClass("d-none");
            $("#totalOutput").val(formatCurrency(0));
            return;
        }

        $("#hoursError").addClass("d-none");
        var total = hours * hourlyRate;
        $("#totalOutput").val(formatCurrency(total));
    });
});
