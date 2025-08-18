// Menu data
const menuData = {
  hot: [
    {
      name: "Classic Espresso",
      description: "Rich and bold espresso shot, perfect for coffee purists",
      price: "$3.50",
      image:
        "https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Cappuccino Supreme",
      description: "Creamy steamed milk with a perfect foam art on top",
      price: "$4.75",
      image:
        "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Caramel Macchiato",
      description:
        "Espresso with vanilla syrup, steamed milk, and caramel drizzle",
      price: "$5.25",
      image:
        "https://images.pexels.com/photos/1458671/pexels-photo-1458671.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Vanilla Latte",
      description: "Smooth espresso with steamed milk and vanilla syrup",
      price: "$4.95",
      image:
        "https://images.pexels.com/photos/851555/pexels-photo-851555.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
  ],
  cold: [
    {
      name: "Iced Cold Brew",
      description: "Smooth cold brew coffee served over ice",
      price: "$4.25",
      image:
        "https://images.pexels.com/photos/13514053/pexels-photo-13514053.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Frappé Delight",
      description: "Blended coffee with ice and whipped cream",
      price: "$5.50",
      image:
        "https://images.pexels.com/photos/1414651/pexels-photo-1414651.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Iced Caramel Latte",
      description: "Cold espresso with milk and caramel syrup over ice",
      price: "$5.75",
      image:
        "https://images.pexels.com/photos/33152970/pexels-photo-33152970.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Cold Brew Float",
      description: "Cold brew coffee with vanilla ice cream",
      price: "$6.25",
      image:
        "https://images.pexels.com/photos/1458672/pexels-photo-1458672.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
  ],
  specialty: [
    {
      name: "Mocha Madness",
      description: "Rich chocolate and espresso with whipped cream",
      price: "$5.95",
      image:
        "https://images.pexels.com/photos/1187317/pexels-photo-1187317.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Golden Turmeric Latte",
      description: "Warming turmeric blend with steamed milk and honey",
      price: "$4.50",
      image:
        "https://images.pexels.com/photos/1793037/pexels-photo-1793037.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Lavender Honey Latte",
      description: "Soothing lavender with honey and steamed milk",
      price: "$5.25",
      image:
        "https://images.pexels.com/photos/1458682/pexels-photo-1458682.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
    {
      name: "Maple Pecan Brew",
      description: "Seasonal blend with maple syrup and pecan flavoring",
      price: "$5.75",
      image:
        "https://images.pexels.com/photos/1458671/pexels-photo-1458671.jpeg?auto=compress&cs=tinysrgb&w=400",
    },
  ],
};

// DOM Elements
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const navbar = document.getElementById("navbar");
const ctaButton = document.getElementById("cta-button");
const categoryButtons = document.querySelectorAll(".category-btn");
const menuGrid = document.getElementById("menu-grid");
const contactForm = document.getElementById("contact-form");
const newsletterForm = document.getElementById("newsletter-form");

// Mobile Navivation Toogle
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking on nav links
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// Navbar Scroll Effect
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Smooth scrolling for CTA button
ctaButton.addEventListener("click", () => {
  document.getElementById("menu").scrollIntoView({
    behavior: "smooth",
  });
});

// Menu category on category button click
function displayMenuItems(category) {
  const items = menuData[category];
  menuGrid.innerHTML = "";

  items.forEach((item, index) => {
    const menuItem = document.createElement("div");
    menuItem.className = "menu-item";
    menuItem.innerHTML = `
          <img src="${item.image}" alt="${item.name}" class="menu-item-image">
          <div class="menu-item-content">
              <h3 class="menu-item-name">${item.name}</h3>
              <p class="menu-item-description">${item.description}</p>
              <div class="menu-item-price">${item.price}</div>
          </div>
      `;
    menuGrid.appendChild(menuItem);

    // Animate menu items
    setTimeout(() => {
      menuItem.classList.add("show");
    }, index * 100);
  });
}

// Category button event listeners
categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    categoryButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    const category = button.getAttribute("data-category");
    displayMenuItems(category);
  });
});

// Initialize menu with hot coffee
displayMenuItems("hot");

// Animate elements on scroll
const observerOptions = {
  threshold: 0.5,
  rootMargin: "0px 0px -50px 0px",
};
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements for animation
document.addEventListener("DOMContentLoaded", () => {
  const animateElements = document.querySelectorAll(
    ".stat-item, .about-img, .contact-form, .contact-info, .service-card, .blog-card, .gallery-item"
  );
  animateElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
    observer.observe(el);
  });
});

// Parallax effect for hero section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector(".hero");
  if (hero) {
    hero.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

// Gallery hover effects
document.addEventListener("DOMContentLoaded", () => {
  const galleryItems = document.querySelectorAll(".gallery-item");

  galleryItems.forEach((item) => {
    item.addEventListener("mouseenter", () => {
      item.style.transform = "scale(1.05)";
    });

    item.addEventListener("mouseleave", () => {
      item.style.transform = "scale(1)";
    });
  });
});

// Testimonials slider
let currentTestimonial = 0;
const testimonials = document.querySelectorAll(".testimonial-card");
const dots = document.querySelectorAll(".dot");

function showTestimonial(index) {
  testimonials.forEach((testimonial) => {
    testimonial.classList.remove("active");
  });

  // Remove active class from all dots
  dots.forEach((dot) => {
    dot.classList.remove("active");
  });

  // Show current testimonial and activate dot
  testimonials[index].classList.add("active");
  dots[index].classList.add("active");
}

// Auto slide testimonials
function autoSlideTestimonials() {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  showTestimonial(currentTestimonial);
}

setInterval(autoSlideTestimonials, 5000);

// Event listeners for dots
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    currentTestimonial = index;
    showTestimonial(currentTestimonial);
  });
});

// Contact form handling
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  // Simple form validation
  if (name && email && message) {
    // Simulate form submission
    alert("Thank you for your message! We'll get back to you soon.");
    contactForm.reset();
  } else {
    alert("Please fill in all fields.");
  }
});

// Newsletter form handling
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = e.target.querySelector(".newsletter-input").value;

  if (email) {
    alert("Thank you for subscribing to our newsletter!");
    newsletterForm.reset();
  } else {
    alert("Please enter a valid email address.");
  }
});

// Service cards hover animation
document.addEventListener("DOMContentLoaded", () => {
  const serviceCards = document.querySelectorAll(".service-card");

  serviceCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0) scale(1)";
    });
  });
});

// Add smooth reveal animation for section titles
const sectionTitles = document.querySelectorAll(".section-title");
sectionTitles.forEach((title) => {
  title.style.opacity = "0";
  title.style.transform = "translateY(20px)";
  title.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
  observer.observe(title);
});

// Initialize all animations and effects
document.addEventListener("DOMContentLoaded", () => {
  // Add entrance animation to hero content
  setTimeout(() => {
    const heroContent = document.querySelector(".hero-content");
    if (heroContent) {
      heroContent.style.opacity = "1";
      heroContent.style.transform = "translateY(0)";
    }
  }, 300);

  // Initialize testimonials
  showTestimonial(0);
});
