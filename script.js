// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Contact form validation (client-side)
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const message = document.getElementById('message');
        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const messageError = document.getElementById('messageError');
        
        // Clear previous errors
        nameError.textContent = '';
        emailError.textContent = '';
        messageError.textContent = '';
        
        // Validate name
        if (name.value.trim() === '') {
            nameError.textContent = 'Name is required';
            isValid = false;
        }
        
        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email.value.trim() === '') {
            emailError.textContent = 'Email is required';
            isValid = false;
        } else if (!emailPattern.test(email.value.trim())) {
            emailError.textContent = 'Please enter a valid email address';
            isValid = false;
        }
        
        // Validate message
        if (message.value.trim() === '') {
            messageError.textContent = 'Message is required';
            isValid = false;
        }
        
        if (isValid) {
            // Show success message (demo – no backend)
            document.getElementById('formSuccess').style.display = 'block';
            contactForm.reset();
            setTimeout(() => {
                document.getElementById('formSuccess').style.display = 'none';
            }, 3000);
        }
    });
}

// Modal functionality for projects page
const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close');

// Project data
const projectDetails = {
    ecommerce: {
        title: 'E‑commerce Product Card',
        description: 'A fully responsive product card component that displays product image, title, price, and an "Add to Cart" button. Includes a simple JavaScript simulation that shows the cart count updating. Built with HTML5, CSS3 (Flexbox), and vanilla JavaScript.',
        tech: ['HTML5', 'CSS3', 'JavaScript'],
        link: '#'
    },
    weather: {
        title: 'Weather Dashboard',
        description: 'Real-time weather application using the OpenWeatherMap API. Users can search for any city and receive current temperature, humidity, wind speed, and a 5-day forecast. The app handles API errors gracefully and stores recent searches in localStorage.',
        tech: ['JavaScript (ES6)', 'Fetch API', 'OpenWeatherMap API'],
        link: '#'
    },
    portfolio: {
        title: 'Portfolio 2025',
        description: 'This professional e-portfolio website you are viewing now. Designed with accessibility and responsiveness in mind. Features include a mobile hamburger menu, project modals, contact form validation, and a skills progress bar. Hand-coded from scratch without any CSS frameworks.',
        tech: ['HTML5', 'CSS3 (Grid, Flexbox)', 'JavaScript', 'Font Awesome'],
        link: '#'
    }
};

// Add event listeners to modal buttons
const modalBtns = document.querySelectorAll('.modal-btn');
if (modalBtns.length) {
    modalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectId = btn.getAttribute('data-project');
            const project = projectDetails[projectId];
            if (project) {
                modalBody.innerHTML = `
                    <h2>${project.title}</h2>
                    <p>${project.description}</p>
                    <h3>Technologies used:</h3>
                    <ul>${project.tech.map(t => `<li>${t}</li>`).join('')}</ul>
                    <a href="${project.link}" target="_blank" class="btn btn-primary">View on GitHub (Demo)</a>
                `;
                modal.style.display = 'block';
            }
        });
    });
}

// Close modal
if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// CV download button simulation
const downloadBtn = document.getElementById('downloadCVBtn');
if (downloadBtn) {
    downloadBtn.addEventListener('click', (e) => {
        e.preventDefault();
        alert('CV download would start here. In a real deployment, link to a PDF file.');
        // In a real site: window.location.href = 'cv.pdf';
    });
}