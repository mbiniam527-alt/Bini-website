// ================================
// 1. EXISTING BUTTON FUNCTION
// ================================

const myButton = document.getElementById("myButton");
const message = document.getElementById("message");

if (myButton && message) {

    myButton.addEventListener("click", function() {

        message.textContent =
            "Welcome! Your website is working!";

    });

}


// ================================
// 2. CONTACT FORM FUNCTIONALITY
// ================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;
        const response = document.getElementById("form-response");

        if (response) {

            response.textContent =
                "Thank you, " + name +
                "! Your enquiry has been validated. However, message delivery is not yet connected.";

        }

        contactForm.reset();

    });

}