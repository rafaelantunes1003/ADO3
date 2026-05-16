document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const foodCards = document.querySelectorAll('.food-card');
    const navLinks = document.querySelectorAll('.nav-link');

    // 1. SISTEMA INTERATIVO DE FILTRAGEM (Vitrine de Alimentos)
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            foodCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'todos' || category === filterValue) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 2. ALTERAÇÃO ATIVA DO LINK DE NAVEGAÇÃO AO SCROLLAR
    window.addEventListener('scroll', () => {
        let currentSection = 'inicio';
        const sections = document.querySelectorAll('section, header');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= (sectionTop - 120)) {
                currentSection = section.getAttribute('id') || currentSection;
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });
});