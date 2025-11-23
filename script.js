document.addEventListener("DOMContentLoaded", () => {
  const formLogin = document.getElementById("loginForm");
  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");

  formLogin.addEventListener("submit", (e) => {
    e.preventDefault();

    if (firstName.value.trim() === "" || lastName.value.trim() === "") {
      Swal.fire({
        icon: "warning",
        title: "Missing Information",
        text: "Please enter both first name and last name.",
      });
      return;
    }

    const email = formLogin.querySelector('input[type="email"]').value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!validEmail.test(email)) {
      Swal.fire({
        icon: "error",
        title: "Invalid Email",
        text: "Please enter a valid email address.",
      });
      return;
    }

    const password = formLogin
      .querySelector('input[type="password"]')
      .value.trim();
    const finalPassword = /^(?=.*[A-Za-z])(?=.*[^A-Za-z0-9]).{8,}$/;

    if (!finalPassword.test(password)) {
      Swal.fire({
        icon: "error",
        title: "Weak Password",
        text: "Password must be at least 8 characters long, contain at least 1 letter and 1 symbol.",
      });
      return;
    }

    Swal.fire({
      icon: "success",
      title: "Account Created!",
      text: "Your account has been created successfully.",
    }).then(() => {
      formLogin.submit();
      window.location.href = "home.html";
    });
  });
});
