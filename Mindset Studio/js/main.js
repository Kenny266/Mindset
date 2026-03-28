// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // Pause video on mobile devices to save bandwidth
document.addEventListener('DOMContentLoaded', function() {
    const video = document.getElementById('hero-video');
    
    if ('matchMedia' in window) {
        const mobileQuery = window.matchMedia('(max-width: 768px)');
        
        if (mobileQuery.matches) {
            video.pause();
        } else {
            video.play();
        }
    }
});


// Simpler Scroll Animation
document.addEventListener('DOMContentLoaded', function() {
    // Initialize animations
    function initScrollAnimations() {
        const animateElements = document.querySelectorAll('.service-card, .gallery-item, .blog-post');
        
        animateElements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
    }
    
    // Check if elements are in viewport
    function checkViewport() {
        const elements = document.querySelectorAll('.service-card, .gallery-item, .blog-post');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Initialize
    initScrollAnimations();
    
    // Run on scroll
    window.addEventListener('scroll', checkViewport);
    
    // Run once on load
    checkViewport();
});

   // Gallery Data (update with your actual images)
const galleryImages = [
    { id: 1, src: 'Assets/Portfolio/wedding Portrait.jpg', alt: 'Wedding Ceremony' },
    { id: 2, src: 'Assets/Portfolio/oldwoman.jpg', alt: 'Birthday Portrait' },
    { id: 3, src: 'Assets/Portfolio/lydia.jpg', alt: 'induction Photography' },
    { id: 4, src: 'Assets/Portfolio/red.jpg', alt: 'Portrait Session' },
    { id: 5, src: 'Assets/Portfolio/Cultural.jpg', alt: 'Cultural' },
     { id: 5, src: 'Assets/Portfolio/brown.jpg', alt: 'Beauty' },
      { id: 5, src: 'Assets/Portfolio/iyawo.jpg', alt: 'Portrait' },
       { id: 5, src: 'Assets/Portfolio/began.jpg', alt: 'baby' },
        { id: 5, src: 'Assets/Portfolio/field.jpg', alt: 'Portrait' },
         { id: 5, src: 'Assets/Portfolio/click.jpg', alt: 'Baby' },
    { id: 6, src: 'Assets/Portfolio/her.jpg', alt: 'Product Photography' },
    { id: 6, src: 'Assets/Portfolio/laugh.jpg', alt: 'Product Photography' }
];


    // Blog Data
    const blogPosts = [
        {
            id: 1,
            title: 'Tips for Your Wedding Day',
            excerpt: 'Essential photography tips to make your wedding day unforgettable...',
            image: 'Assets/Portfolio/hearts.jpg'
        },
        {
            id: 2,
            title: 'Natural Light Portraits',
            excerpt: 'Learn how to use natural lighting for stunning portrait photography...',
            image: 'Assets/Portfolio/IMG_1379.jpg'
        },
        {
            id: 3,
            title: 'Composition Techniques',
            excerpt: 'Master composition techniques that will elevate your photography...',
            image: 'Assets/Portfolio/Mindset Logo.png'
        }
    ];

    // Populate Gallery
    const galleryGrid = document.querySelector('.gallery-grid');
    galleryImages.forEach(image => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `<img src="${image.src}" alt="${image.alt}">`;
        galleryItem.addEventListener('click', () => openModal(image.src, image.alt));
        galleryGrid.appendChild(galleryItem);
    });

    // Populate Blog
    const blogGrid = document.querySelector('.blog-grid');
    blogPosts.forEach(post => {
        const blogPost = document.createElement('div');
        blogPost.className = 'blog-post';
        blogPost.innerHTML = `
            <img src="${post.image}" alt="${post.title}">
            <div class="blog-content">
                <h3>${post.title}</h3>
                <p>${post.excerpt}</p>
                <a href="wedding-tips.html" class="read-more">Read More</a>
            </div>
        `;
        blogGrid.appendChild(blogPost);
    });

    // Modal Functionality
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modal-img');
    const captionText = document.querySelector('.caption');
    const closeBtn = document.querySelector('.close');

    function openModal(src, alt) {
        modal.style.display = 'block';
        modalImg.src = src;
        captionText.innerHTML = alt;
    }

    closeBtn.onclick = function() {
        modal.style.display = 'none';
    }

    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = 'none';
        }
    }

    // Form Submission
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Form validation
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        
        if (name && email) {
            // In a real implementation, you would send the form data to a server
            alert('Thank you for your message! We will contact you soon.');
            contactForm.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        });
    });
});
