class CustomNavbar extends HTMLElement {
    constructor() {
        super();
        // Vi skapar en Shadow DOM för att isolera stylingen helt
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const currentPage = window.location.pathname.split("/").pop();

        // Här är din exakta CSS, anpassad för Shadow DOM
        const style = `
            <style>
                .navbar {
                    background-color: #000000;
                    color: #ffffff;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding: 20px 8%;
                    font-family: 'Inter', sans-serif;
                    box-sizing: border-box;
                }

                .logo {
                    font-weight: 900;
                    font-size: 1.5rem;
                    font-style: italic;
                    color: #FFDE00;
                    display: flex;
                    align-items: center;
                    gap: 4px;
                }

                a {
                    text-decoration: none;
                }

                .logo img {
                    width: 30px;
                    margin-top: 4px;
                    display: block;
                }

                .nav-links a {
                    color: #ffffff;
                    text-decoration: none;
                    margin-left: 30px;
                    font-weight: 700;
                    font-size: 1rem;
                    transition: color 0.1s ease;
                }

                .nav-links a:hover,
                .nav-links a.active {
                    color: #FFDE00;
                }
            </style>
        `;

        // Skjut in din HTML-struktur tillsammans med stilen
        this.shadowRoot.innerHTML = `
            ${style}
            <header class="navbar">
                <a href="index.html">
                    <div class="logo">
                        <span class="logo-text">CV DIREKT</span> 
                        <span class="logo-icon"><img src="./assets/Vector.svg" alt=""></span>
                    </div>
                </a>
                <nav class="nav-links">
                    <a href="bygg.html" id="nav-bygg">Bygg CV</a>
                </nav>
            </header>
        `;

        // Sätt den gula "active"-klassen på rätt länk baserat på url
        if (currentPage === "mallar.html") {
            this.shadowRoot.querySelector('#nav-mallar')?.classList.add('active');
        } else if (currentPage === "granska.html") {
            this.shadowRoot.querySelector('#nav-granska')?.classList.add('active');
        } else if (currentPage === "bygg.html") {
            this.shadowRoot.querySelector('#nav-bygg')?.classList.add('active');
        }
    }
}

customElements.define('custom-navbar', CustomNavbar);