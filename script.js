$(document).ready(function () {
    // Print button functionality
    $("#printBtn").on("click", function () {
        window.print();
    });

    // Toggle Technical Skills list on Resume page
    $("#toggleSkillsBtn").on("click", function () {
        $("#skillsList").slideToggle(200);
        const currentText = $(this).text();
        $(this).text(currentText === "Hide" ? "Show" : "Hide");
    });
});
