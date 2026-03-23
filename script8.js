// Load content
document.getElementById("loadBtn").addEventListener("click", () => {
    const data = [
        { title: "Gen Z ⚡", body: "Fast, creative, and digital-first generation." },
        { title: "Content Creators 🎬", body: "Short videos and editing skills dominate." },
        { title: "Tech Savvy 💻", body: "Quick learners of new tools and platforms." }
    ];

    const posts = document.getElementById("posts");
    posts.innerHTML = "";

    data.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("card");

        card.innerHTML = `
            <h3>${item.title}</h3>
            <p>${item.body}</p>
        `;

        posts.appendChild(card);
    });
});


// Form validation
document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let isValid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const password = document.getElementById("password");

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("passwordError").innerText = "";

    if (name.value.trim() === "") {
        document.getElementById("nameError").innerText = "Name required";
        isValid = false;
    }

    if (!email.value.includes("@")) {
        document.getElementById("emailError").innerText = "Invalid email";
        isValid = false;
    }

    if (password.value.length < 6) {
        document.getElementById("passwordError").innerText = "Minimum 6 characters";
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted successfully 🎉");
    }
});