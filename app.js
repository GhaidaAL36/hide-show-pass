const passInput = document.getElementById("password-input");
const hideIcon = document.getElementById("hide");

hideIcon.addEventListener("click", () => {
  if (passInput.type == "password") {
    passInput.type = "text";
    hideIcon.classList.remove("fa-eye-slash");
    hideIcon.classList.add("fa-eye", "show");
  } else {
    passInput.type = "password";
    hideIcon.classList.remove("fa-eye" , "show");
    hideIcon.classList.add("fa-eye-slash");
  }
});
