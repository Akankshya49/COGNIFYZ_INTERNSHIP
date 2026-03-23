document.getElementById("loadBtn").addEventListener("click", loadContent);

function loadContent() {

    const genZData = [
        {
            title: "Digital Natives 📱",
            body: "Gen Z grew up with smartphones, social media, and instant access to information. Technology is a natural part of their daily life."
        },
        {
            title: "Short Attention, Fast Content ⚡",
            body: "They prefer quick, engaging content like reels, shorts, and memes instead of long-form media."
        },
        {
            title: "Creative & Multi-Skilled 🎨",
            body: "From video editing to UI/UX design, Gen Z often learns multiple skills online and builds personal brands early."
        },
        {
            title: "Value Authenticity 💯",
            body: "They appreciate real, unfiltered content and are quick to reject anything that feels fake or overly polished."
        },
        {
            title: "Socially Aware 🌍",
            body: "Gen Z is more aware of social issues, mental health, and global trends, often using platforms to express opinions."
        }
    ];

    const postsDiv = document.getElementById("posts");
    postsDiv.innerHTML = "";

    genZData.forEach(item => {
        const postElement = document.createElement("div");
        postElement.classList.add("post");

        postElement.innerHTML = `
            <h3>${item.title}</h3>
            <p>${item.body}</p>
        `;

        postsDiv.appendChild(postElement);
    });
}