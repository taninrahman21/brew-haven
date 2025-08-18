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
    ".stat-item, .about-img, .service-card"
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
