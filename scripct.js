function sendMail() {

    let params = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    };

    emailjs.send("service_fhuz5xp", "template_n24vkvm", params)
        .then(function () {
            alert("Email Sent Successfully!");

            document.getElementById("contact-form").reset();
        })
        .catch(function (error) {
            alert("Failed to send email!");
            console.log(error);
        });
}