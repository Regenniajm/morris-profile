function showPage(page) {
    const content = document.getElementById("content");

    if (page === "home") {
        content.innerHTML = `
            <section class="hero">
                <div class="hero-text">
                    <h1>Hello, I'm Morris.</h1>
                    <p>
                        Engineering student passionate about robotics,
                        coding, and creating innovative projects.
                    </p>

                    <a href="#" class="text-button" onclick="showPage('projects')">
                        VIEW PROJECTS
                    </a>
                </div>

                <div class="hero-image">
                    <img src="https://via.placeholder.com/400x500" alt="Profile">
                </div>
            </section>
        `;
    }

    if (page === "resume") {
        content.innerHTML = `
            <section class="page">
                <h1>My Resume</h1>
                <p>This is my resume section.</p>
            </section>
        `;
    }

    if (page === "projects") {
        content.innerHTML = `
            <section class="page">
                <h1>My Projects</h1>
                <p>This is my projects section.</p>
            </section>
        `;
    }

    if (page === "contact") {
        content.innerHTML = `
            <section class="page">
                <h1>Contact Me</h1>
                <p>Email: morris@example.com</p>
            </section>
        `;
    }
}