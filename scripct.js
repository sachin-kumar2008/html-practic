function sendMail() {

    let params = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    };

    emailjs.send("service_fhuz5xp", "template_n24vkvm", params)
        .then(function () {
            document.getElementById("contact-form").reset();
        })
        .catch(function (error) {
            console.log(error);
        });
}

document.addEventListener("DOMContentLoaded", () => {
    const loader = document.getElementById('page-loader');

    const hideLoader = () => {
        if (loader) {
            loader.classList.add('hidden');
        }
        document.body.classList.add('page-loaded');
    };

    if (document.readyState === 'complete') {
        hideLoader();
    } else {
        window.addEventListener('load', hideLoader, { once: true });
    }

    // ===== Menu Toggle =====
    const menuToggles = document.querySelectorAll('.menu-toggle');

    menuToggles.forEach((menuToggle) => {
        const navMenu = menuToggle.closest('.brand-row')?.querySelector('.nav-menu') || document.querySelector('.nav-menu');

        if (!navMenu) {
            return;
        }

        menuToggle.addEventListener('click', (event) => {
            event.preventDefault();
            const isActive = navMenu.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', String(isActive));
        });

        navMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    });

    // ===== Theme Toggle (Dark/Light Mode) =====
    const themeBtns = document.querySelectorAll('.theme-toggle');

    if (themeBtns.length > 0) {
        // Initialize from localStorage
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-mode');
            themeBtns.forEach(b => b.textContent = '☀️');
        }

        // Attach listener to each toggle button
        themeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                document.body.classList.toggle('dark-mode');
                const isDark = document.body.classList.contains('dark-mode');
                // Update all toggles on the page
                themeBtns.forEach(b => b.textContent = isDark ? '☀️' : '🌙');
                localStorage.setItem('theme', isDark ? 'dark' : 'light');
            });
        });
    }

});