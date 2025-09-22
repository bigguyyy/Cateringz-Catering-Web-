document.addEventListener("DOMContentLoaded", function() {
    const form = document.forms["registration-form"];
    
    form.addEventListener("submit", function(event) {
        event.preventDefault();

        let isValid = true;
        let messages = [];

        // Validate Full Name
        const name = form["name"].value.trim();
        if (name === "") {
            messages.push("Full Name is required.");
            isValid = false;
        }

        // Validate Email
        const email = form["email"].value.trim();
        if (email === "" || !email.includes('@') || !email.includes('.')) {
            messages.push("Please enter a valid email address.");
            isValid = false;
        }

        // Validate Address
        const address = form["address"].value.trim();
        if (name === "") {
            messages.push("Address is required.");
            isValid = false;
        }

        // Validate Gender
        const gender = form["gender"].value;
        if (gender === "") {
            messages.push("Gender is required.");
            isValid = false;
        }

        // Validate Date of Birth
        const dob = form["dob"].value;
        if (dob === "") {
            messages.push("Date of Birth is required.");
            isValid = false;
        }

        const privacyCheckbox = form.elements['privacyCheckbox'];
         if (!privacyCheckbox.checked) {
        event.preventDefault(); 
         alert('Please agree to the privacy policy.');
         isValid = false;
        }

        if (isValid) {
            alert("Thanks for Registering, Account has been created... Happy Ordering!");
            form.reset();
        } else {
            alert(messages.join("\n"));
        }
    });
});

function toggleMenu() {
    const nav = document.querySelector('.main-nav');
    nav.classList.toggle('active');
}

function hideSidebar() {
    const nav = document.querySelector('.main-nav');
    nav.classList.remove('active');
}
