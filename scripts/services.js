$(document).ready(function () {

    // Service constructor
    function Service(name, description, price) {
        this.name = name;
        this.description = description;
        this.price = price;
    }

    // Register Services
    $("#registerService").click(function (event) {

        // Prevent browser refresh
        event.preventDefault();

        // Get values from input fields
        let serviceName = $("#serviceName").val().trim();
        let serviceDescription = $("#serviceDescription").val().trim();
        let servicePrice = $("#servicePrice").val().trim();

        // Remove old red borders
        $("#serviceName, #serviceDescription, #servicePrice").css("border", "");

        // Validate fields
        let isValid = true;

        if (serviceName === "") {
            $("#serviceName").css("border", "solid red 1px");
            isValid = false;
        }

        if (serviceDescription === "") {
            $("#serviceDescription").css("border", "solid red 1px");
            isValid = false;
        }

        if (servicePrice === "" || Number(servicePrice) <= 0) {
            $("#servicePrice").css("border", "solid red 1px");
            isValid = false;
        }

        // Successful registration
        if (isValid) {

            // Create new Service object
            let newService = new Service(
                serviceName,
                serviceDescription,
                servicePrice
            );

            // Display object in console
            console.log(newService);

            // Clear form
            $("form")[0].reset();

            // Remove red borders
            $("#serviceName, #serviceDescription, #servicePrice").css("border", "");
        }

    });

    // Dark Mode Toggle
    $("#changeModeBtn").click(function () {

        const isDark = $("html").attr("data-bs-theme") === "dark";

        $("html").attr("data-bs-theme", isDark ? "light" : "dark");

        $(this).text(isDark ? "🌙" : "☀️");

    });

});