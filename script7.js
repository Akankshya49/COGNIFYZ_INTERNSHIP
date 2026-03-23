// Load Gen Z content as Bootstrap cards
function loadContent() {
    const data = [
        { title: "Digital Natives 📱", body: "Born into tech, Gen Z adapts quickly to new tools and platforms." },
        { title: "Fast Content ⚡", body: "Short-form content dominates attention spans." },
        { title: "Creative Minds 🎨", body: "They explore design, editing, and content creation early." }
    ];

    const postsDiv = document.getElementById("posts");
    postsDiv.innerHTML = "";

    data.forEach(item => {
        const col = document.createElement("div");
        col.classList.add("col-md-4");

        col.innerHTML = `
            <div class="card shadow mb-4">
                <div class="card-body">
                    <h5 class="card-title">${item.title}</h5>
                    <p class="card-text">${item.body}</p>
                </div>
            </div>
        `;

        postsDiv.appendChild(col);
    });
}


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
        document.getElementById("passwordError").innerText = "Min 6 characters";
        isValid = false;
    }

    if (isValid) {
        alert("Form submitted successfully 🎉");
    }
});