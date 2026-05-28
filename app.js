 emailjs.init("U2yypkuz6T8m9OTQs");

    const form = document.getElementById("contact-form");
    const msg = document.getElementById("message");

    form.addEventListener("submit", function(e){
      e.preventDefault();

      emailjs.sendForm(
        "service_5jqfqqw",
        "template_d8yzf7b",
        this
      )
      .then(() => {
        msg.innerHTML = "Message Sent Successfully ✅";
        msg.style.color = "green";
        form.reset();
      })
      .catch((error) => {
        msg.innerHTML = "Failed to Send Message ❌";
        msg.style.color = "red";
        console.log(error);
      });
    });