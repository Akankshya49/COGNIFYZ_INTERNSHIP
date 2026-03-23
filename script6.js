document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault(); 


    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");

    let isValid = true;

  
    document.querySelectorAll(".error").forEach(el => el.innerText = "");
    document.querySelectorAll("input").forEach(el => {
        el.classList.remove("input-error", "success");
    });

   
    if (name.value.trim() === "") {
        document.getElementById("nameError").innerText = "Name is required";
        name.classList.add("input-error");
        isValid = false;
    } else {
        name.classList.add("success");
    }

   
    if (!email.value.includes("@")) {
        document.getElementById("emailError").innerText = "Enter a valid email";
        email.classList.add("input-error");
        isValid = false;
    } else {
        email.classList.add("success");
    }

  
    if (password.value.length < 6) {
        document.getElementById("passwordError").innerText = "Password must be at least 6 characters";
        password.classList.add("input-error");
        isValid = false;
    } else {
        password.classList.add("success");
    }

    
    if (isValid) {
        alert("Form submitted successfully 🎉");
    }
});