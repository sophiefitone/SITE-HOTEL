document.addEventListener('DOMContentLoaded', () => {

    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.nav-links');

    // Menu qui se revele au click de l'icone
    menuToggle.addEventListener('click', () => {
        // Ajoute ou supprime la classe 'active' sur le bouton de menu
        menuToggle.classList.toggle('active');
        // Ajoute ou supprime la classe 'active' sur le menu de navigation
        mainNav.classList.toggle('active');
    });

    // Enleve la classe active au click d'un lien
    mainNav.addEventListener('click', () => {
        // supprime la classe 'active' sur le bouton de menu
        menuToggle.classList.remove('active');
        // supprime la classe 'active' sur le menu de navigation
        mainNav.classList.remove('active');
    });


    // carousel
    const slidesContainer = document.getElementById('carousel-slides');
    const dotsContainer = document.getElementById('carousel-dots');
    const slides = document.querySelectorAll('.carousel-slides img');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    let currentSlide = 0;
    const totalSlides = slides.length;
    let carouselInterval;

    // Crée les points de navigation
    function createDots() {
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            dot.dataset.index = i;
            dotsContainer.appendChild(dot);

            dot.addEventListener('click', () => {
                goToSlide(i);
            });
        }
    }

    // Affiche la diapositive et met à jour les points de navigation
    function updateCarousel() {
        slidesContainer.style.transform = `translateX(${-currentSlide * 100}%)`;
        
        // Met à jour les points actifs
        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    // Passe à la diapositive suivante
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }

    // Passe à la diapositive precedente
    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }

    // Écouteurs d'événements pour les flèches
    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetInterval();
    });

    prevBtn.addEventListener('click', () => {
        prevSlide();
        resetInterval();
    });

    // Navigue vers une diapositive spécifique
    function goToSlide(index) {
        currentSlide = index;
        updateCarousel();
        resetInterval();
    }

    // Démarre le défilement automatique
    function startAutoSlide() {
        carouselInterval = setInterval(nextSlide, 20000);
    }

    // Réinitialise le défilement automatique
    function resetInterval() {
        clearInterval(carouselInterval);
        startAutoSlide();
    }

    // Initialisation
    createDots();
    updateCarousel();
    startAutoSlide();

    // Booking

    const bookingForm = document.getElementById('booking-form');
    const bookingMessage = document.getElementById('booking-message');

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Empêche l'envoi du formulaire par défaut

        const checkInDate = new Date(document.getElementById('check-in').value);
        const checkOutDate = new Date(document.getElementById('check-out').value);

        // Simple validation des dates
        if (checkInDate >= checkOutDate) {
            bookingMessage.textContent = 'La date de départ doit être postérieure à la date d\'arrivée.';
            bookingMessage.className = 'message error';
            return;
        }

        // Simule une réservation réussie
        setTimeout(() => {
            const guests = document.getElementById('guests').value;
            const roomType = document.getElementById('room-type').value;

            bookingMessage.textContent = `Réservation confirmée ! Vous avez réservé une ${roomType} pour ${guests} personne(s). Un email de confirmation a été envoyé.`;
            bookingMessage.className = 'message success';
            bookingForm.reset(); // Réinitialise le formulaire
        }, 1000); // Délai de 1 seconde pour simuler un envoi
    });
});