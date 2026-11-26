// Object literal
let salon = {
    name: "Drew's Pet Salon",
    hours: {
        open: "9:00 AM",
        close: "4:30 PM"
    },
    phone: "111-555-1234",
    address: {
        street: "123 Main Street",
        city: "San Diego",
        state: "CA",
        zip: "92101"
    }
};

// Display the salon info in one line using concatenation
function displaySalonInfo() {
    let info = "Welcome to " + salon.name + "! " +
        "We are located at " + salon.address.street + ", " +
        salon.address.city + ", " + salon.address.state + " " + salon.address.zip + ". " +
        "Our hours of operation are from " + salon.hours.open + " to " + salon.hours.close + ". " +
        "You can contact us at " + salon.phone + ".";

    document.getElementById("salonInfo").innerHTML = info;
}

displaySalonInfo();