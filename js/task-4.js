const form = document.querySelector(".login-form");

form.addEventListener("submit", onSubmit);

function onSubmit(event) {
  event.preventDefault();
  const formEl = event.target;
  const email = form.elements.email;
  const password = form.elements.password;

  const emailValue = email.value.trim();
  const passwordValue = password.value.trim();

  if (email.value.trim() === "" || password.value.trim() === "") {
    alert("All form fields must be filled in");
    return;
  }
  const user = {
    email: emailValue,
    password: passwordValue
  };
  console.log(user);
  form.reset();
  
}
