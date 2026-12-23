
// ======================================
// SD STUDIO — MOTION SYSTEM
// ======================================

// 1. ANIMAÇÕES AO ROLAR A PÁGINA

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
});

const animatedElements = document.querySelectorAll(`
    .hero .tag,
    .hero h1,
    .hero .description,
    .hero .hero-btn,
    .services,
    .about-content,
    .portfolio-header,
    .portfolio-item,
    .process-step,
    .differentials-heading,
    .differential,
    .faq-heading,
    .faq-list details,
    .contact,
    .final-cta,
    footer
`);

animatedElements.forEach((element, index) => {
    element.classList.add("motion-ready");

    if (element.matches(".portfolio-item, .process-step, .differential, .faq-list details")) {
        element.style.setProperty("--motion-delay", `${(index % 4) * 100}ms`);
    }

    observer.observe(element);
});

// 2. ANIMAÇÃO DOS TÍTULOS DO HERO

const heroTitle = document.querySelector(".hero h1");

if (heroTitle) {
    heroTitle.classList.add("hero-animate");
}

// 3. BARRA DE PROGRESSO DA PÁGINA

const progressBar = document.createElement("div");

progressBar.className = "scroll-progress";

document.body.appendChild(progressBar);

let ticking = false;

window.addEventListener("scroll", () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            const progress = scrollable > 0
                ? (window.scrollY / scrollable) * 100
                : 0;

            progressBar.style.width = `${progress}%`;
            ticking = false;
        });

        ticking = true;
    }
}, { passive: true });

// 4. ANIMAÇÃO DO MENU AO ROLAR

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (header) {
        header.classList.toggle("header-scrolled", window.scrollY > 40);
    }
}, { passive: true });

// 5. FAQ — APENAS UMA RESPOSTA ABERTA

const faqItems = document.querySelectorAll(".faq-list details");

faqItems.forEach((item) => {
    item.addEventListener("toggle", () => {
        if (item.open) {
            faqItems.forEach((other) => {
                if (other !== item) other.open = false;
            });
        }
    });
});

// 6. RESPEITAR MOVIMENTO REDUZIDO

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("reduce-motion");
}
