feather.replace();

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.querySelector('[data-feather="menu"]').closest('button');
    const navLinks = document.querySelector('.hidden.md\\:block');
    
    mobileMenuButton.addEventListener('click', function() {
        navLinks.classList.toggle('hidden');
        navLinks.classList.toggle('block');
        
        // Change icon
        const icon = mobileMenuButton.querySelector('i');
        if (navLinks.classList.contains('block')) {
            icon.setAttribute('data-feather', 'x');
        } else {
            icon.setAttribute('data-feather', 'menu');
        }
        feather.replace();
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navLinks.classList.contains('block')) {
                    navLinks.classList.remove('block');
                    navLinks.classList.add('hidden');
                    const icon = mobileMenuButton.querySelector('i');
                    icon.setAttribute('data-feather', 'menu');
                    feather.replace();
                }
            }
        });
    });

    // === Cookie banner ===
    const acceptBtn = document.getElementById("accept-btn");
    const cookieBanner = document.getElementById("cookie-banner");

    if (acceptBtn && cookieBanner) {
        // Fecha quando clica em "Aceito"
        acceptBtn.addEventListener("click", () => {
            cookieBanner.style.display = "none";
            localStorage.setItem("cookieAccepted", "true");
        });

        // Se já aceitou antes, não mostra
        if (localStorage.getItem("cookieAccepted") === "true") {
            cookieBanner.style.display = "none";
        }
    }
});
