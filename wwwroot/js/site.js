// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
// Sayfa aşağı kaydırıldıkça hero başlığını yukarı hareket ettirir.
(() => {
    const hero = document.querySelector(".home-hero");
    const heroCopy = document.querySelector(".hero-copy");

    if (!hero || !heroCopy) return;

    let ticking = false;

    function updateHeroOnScroll() {
        const heroBottom = hero.getBoundingClientRect().bottom;
        const movement = Math.max(0, Math.min(180, (window.innerHeight - heroBottom) * 0.35));

        heroCopy.style.transform = `translateY(-${movement}px)`;
        heroCopy.style.opacity = String(Math.max(0.35, 1 - movement / 260));

        ticking = false;
    }

    window.addEventListener("scroll", () => {
        if (!ticking) {
            window.requestAnimationFrame(updateHeroOnScroll);
            ticking = true;
        }
    }, { passive: true });

    updateHeroOnScroll();
})();