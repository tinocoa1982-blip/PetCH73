// Function to register Services using jquery and the button id
$("#registerService").click(function(event){

    // Prevent the browser from being refreshed
    event.preventDefault();

    // Get the values from the input fields (using jQuery)
    let serviceName = $("#serviceName").val().trim();
    let serviceDescription = $("#serviceDescription").val().trim();
    let servicePrice = $("#servicePrice").val().trim();

    // Validate the fields
    if(serviceName == ""){
        //alert("Service Name is required");

        $("#serviceName").css("border", "solid red 1px");
    } else {
        // Assignment 3 - We will work on this later in class 3
    }

    // Service constructor
    function Service(name, description, price){
    this.name = name;
    this.description = description;
    this.price = price;
    }

    // Function to register Services using jquery and the button id
    $("#registerService").click(function(event){

    // Prevent the browser from being refreshed
    event.preventDefault();

    // Get the values from the input fields (using jQuery)
    let serviceName = $("#serviceName").val().trim();
    let serviceDescription = $("#serviceDescription").val().trim();
    let servicePrice = $("#servicePrice").val().trim();

    // Remove old red borders before checking again
    $("#serviceName, #serviceDescription, #servicePrice").css("border", "");

    // Validate the fields (highlight only, no alerts)
    let isValid = true;

    if(serviceName == ""){
        $("#serviceName").css("border", "solid red 1px");
        isValid = false;
    }

    if(serviceDescription == ""){
        $("#serviceDescription").css("border", "solid red 1px");
        isValid = false;
    }

    if(servicePrice == ""){
        $("#servicePrice").css("border", "solid red 1px");
        isValid = false;
    }

    // Successful registration
    if(isValid){
        // Create a new Service object using the constructor
        let newService = new Service(serviceName, serviceDescription, servicePrice);
        console.log(newService);

        // Clear the form
        $("form")[0].reset();

        // Remove all red borders
        $("#serviceName, #serviceDescription, #servicePrice").css("border", "");
    }

});
    
});