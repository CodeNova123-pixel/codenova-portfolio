

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const submitButton = contactForm.querySelector("button");

        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            const result = await response.json();

            console.log("Formspree response:", result);
            console.log("HTTP status:", response.status);

            if (response.ok) {
                alert("Message sent successfully!");
                contactForm.reset();
            } else {
                alert("Formspree error: " +
                    (result.errors?.map(error => error.message).join(", ")
                    || "Please check your form settings."));
            }

        } catch (error) {
            console.error("Submission error:", error);
            alert("Network error. Check the browser console.");
        }

        submitButton.disabled = false;
        submitButton.textContent = "Send Message →";

    });
} else {
    console.error("Contact form not found!");
}


