
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const submitButton = contactForm.querySelector("button");
        const formStatus = document.getElementById("formStatus");

        // Show sending state
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";

        formStatus.className = "form-status";
        formStatus.textContent = "";

        try {

            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            const result = await response.json();

            if (response.ok) {

                formStatus.textContent =
                    "✓ Your message has been sent successfully! We'll get back to you soon.";

                formStatus.className = "form-status success";

                contactForm.reset();

            } else {

                throw new Error(
                    result.errors?.map(error => error.message).join(", ")
                    || "Something went wrong. Please try again."
                );

            }

        } catch (error) {

            console.error("Submission error:", error);

            formStatus.textContent =
                "✕ " + (error.message === "Failed to fetch"
                    ? "Network error. Please check your internet connection and try again."
                    : error.message);

            formStatus.className = "form-status error";

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "Send Message →";

        }

    });

} else {

    console.error("Contact form not found!");

}



