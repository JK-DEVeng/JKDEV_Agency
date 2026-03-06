window.addEventListener("load", () => {
  const preloader = document.querySelector(".preloader");

  setTimeout(() => {
    preloader.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    preloader.style.opacity = "0";
    preloader.style.transform = "translateY(-100%)";
  }, 2200);
});

const serviceItems = document.querySelectorAll(".service-item");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

serviceItems.forEach(item => {
  item.style.opacity = "0";
  item.style.transform = "translateY(60px)";
  item.style.transition = "all 0.8s ease";
  observer.observe(item);
});

const projects = document.querySelectorAll(".project");

const projectObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

projects.forEach(project => {
  project.style.opacity = "0";
  project.style.transform = "translateY(60px)";
  project.style.transition = "all 0.8s ease";
  projectObserver.observe(project);
});

const aboutElements = document.querySelectorAll(".about-left, .about-right, .value");

aboutElements.forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(50px)";
  el.style.transition = "all 0.8s ease";
});

const aboutObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

aboutElements.forEach(el => aboutObserver.observe(el));


/*const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const button = form.querySelector(".send-btn");
  button.innerHTML = "Sending...";
  button.disabled = true;

  const formData = new FormData(form);

  fetch("/", {
    method: "POST",
    body: formData
  })
  .then(() => {
    status.innerHTML = "✅ Message sent successfully. We will contact you within 24 hours.";
    status.style.color = "#00ff88";

    button.innerHTML = "Sent ✔";
    form.reset();

    setTimeout(() => {
      button.innerHTML = "Send Query";
      button.disabled = false;
      status.innerHTML = "";
    }, 4000);
  })
  .catch(() => {
    status.innerHTML = "❌ Something went wrong. Please try again.";
    status.style.color = "red";
    button.innerHTML = "Send Query";
    button.disabled = false;
  });
});*/

const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const button = form.querySelector(".send-btn");
  button.innerHTML = "Sending...";
  button.disabled = true;

  // 1. Collect data into a simple Object
  const data = {
    email: form.querySelector('[name="email"]').value,
    phone: form.querySelector('[name="phone"]').value,
    social: form.querySelector('[name="social"]').value,
    message: form.querySelector('[name="message"]').value
  };

  // 2. Change the URL to "/api/send" and send as JSON
  fetch("/api/send", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
  .then(async (response) => {
    if (!response.ok) throw new Error("Server error");
    
    status.innerHTML = "✅ Message sent successfully. We will contact you within 24 hours.";
    status.style.color = "#00ff88";

    button.innerHTML = "Sent ✔";
    form.reset();

    setTimeout(() => {
      button.innerHTML = "Send Query";
      button.disabled = false;
      status.innerHTML = "";
    }, 4000);
  })
  .catch((error) => {
    console.error("Form Error:", error);
    status.innerHTML = "❌ Something went wrong. Please try again.";
    status.style.color = "red";
    button.innerHTML = "Send Query";
    button.disabled = false;
  });
});

/*const form = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = {
    email: form.email.value,
    phone: form.phone.value,
    social: form.social.value,
    message: form.message.value,
  };

  try {
    const response = await fetch("http://localhost:5000/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const data = await response.json();
    statusText.textContent = data.message;
    form.reset();

  } catch (error) {
    statusText.textContent = "Something went wrong.";
  }
});*/
