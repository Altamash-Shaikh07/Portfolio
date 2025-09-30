// Wait for the DOM to be fully loaded before running scripts
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. DYNAMIC TYPING EFFECT (JavaScript Objects, DHTML) ---
    const typingElement = document.getElementById('typing-effect');
    const words = ["Front End Developer", "Back End Enthusiast", "Full Stack Learner"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];
        let displayText;

        if (isDeleting) {
            displayText = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            displayText = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        typingElement.textContent = displayText;

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(type, 2000); // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, 500); // Pause before new word
        } else {
            const typeSpeed = isDeleting ? 100 : 200;
            setTimeout(type, typeSpeed);
        }
    }
    type();


    // --- 2. ACTIVE NAV LINK ON SCROLL (Event Handling, DOM) ---
    const sections = document.querySelectorAll('.content-section, .hero');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });

    
    // --- 3. FORM VALIDATION (Validation, Regular Expressions, DOM) ---
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent the default form submission
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        
        let isValid = true;

        // Reset errors
        clearError(name);
        clearError(email);
        clearError(message);

        // Name validation
        if (name.value.trim() === '') {
            showError(name, 'Name is required.');
            isValid = false;
        }

        // Email validation (using a simple regex)
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === '') {
            showError(email, 'Email is required.');
            isValid = false;
        } else if (!emailRegex.test(email.value.trim())) {
            showError(email, 'Please enter a valid email address.');
            isValid = false;
        }

        // Message validation
        if (message.value.trim() === '') {
            showError(message, 'Message cannot be empty.');
            isValid = false;
        }

        if (isValid) {
            alert('Form submitted successfully! (This is a demo)');
            contactForm.reset();
        }
    });
    
    function showError(inputElement, message) {
        const errorElement = inputElement.nextElementSibling;
        errorElement.textContent = message;
        errorElement.style.display = 'block';
        inputElement.style.borderColor = '#ff5555';
    }

    function clearError(inputElement) {
        const errorElement = inputElement.nextElementSibling;
        errorElement.textContent = '';
        errorElement.style.display = 'none';
        inputElement.style.borderColor = '#444';
    }


    // --- 4. FADE-IN SECTIONS ON SCROLL (Modern DHTML with Intersection Observer) ---
    const faders = document.querySelectorAll('.content-section');
    const appearOptions = {
        threshold: 0.2, // Trigger when 20% of the element is visible
    };
    
    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // --- 5. DYNAMIC YEAR IN FOOTER (Built-in Date Object) ---
    document.getElementById('current-year').textContent = new Date().getFullYear();

});