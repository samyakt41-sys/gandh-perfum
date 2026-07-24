// L'ÉLIXIR D'OR - Core Application Logic

// Scent Database
const PRODUCTS = [
    {
        id: "or-signature",
        name: "Gandh Essence",
        tagline: "The Whisper of Sovereignty",
        price: 19500,
        image: "signature.jpg",
        glowColor: "var(--color-gold)",
        family: "Oriental",
        description: "A majestic, sensory-rich masterpiece where warm amber meets dark honeyed oud. A whisper of Italian bergamot unfolds into a warm heart of damask rose, sinking into a rich, long-lasting bed of rare sandalwood, white musk, and golden amber resins.",
        notes: {
            top: ["Italian Bergamot", "Saffron Flower"],
            heart: ["Damask Rose", "Oud Wood", "Honey"],
            base: ["Warm Amber", "Sandalwood", "White Musk"]
        },
        longevity: 90,
        longevityText: "Extraordinaire (10-12h)",
        sillage: 85,
        sillageText: "Intense & Enveloping",
        familyKey: "oriental"
    },
    {
        id: "floral-romance",
        name: "Jardin Impérial",
        tagline: "A Midnight Floral Symphony",
        price: 17200,
        image: "floral.jpg",
        glowColor: "var(--jewel-floral)",
        family: "Floral",
        description: "An elegant, luxurious interpretation of a nocturnal garden. Velvet jasmine blossoms and hand-picked rose petals are bathed in the cool morning dew, layered with base notes of patchouli and vanilla orchid to ground its light, romantic headiness.",
        notes: {
            top: ["Dewy Pear", "White Peach"],
            heart: ["Night-blooming Jasmine", "Damask Rose", "Tuberose"],
            base: ["Indonesian Patchouli", "Vanilla Orchid", "White Cedar"]
        },
        longevity: 80,
        longevityText: "Longue Durée (8-10h)",
        sillage: 70,
        sillageText: "Sophisticated Trail",
        familyKey: "floral"
    },
    {
        id: "woody-forest",
        name: "Sylvestre Noir",
        tagline: "Deep Woods, Sacred Silence",
        price: 18400,
        image: "woody.jpg",
        glowColor: "var(--jewel-woody)",
        family: "Woody",
        description: "A dark, contemplative walk through damp earth and ancient towering forests. Smoked cedarwood and earthy vetiver are enlivened by green cardamom and black pepper, leaving a clean, highly structured, masculine-leaning unisex finish.",
        notes: {
            top: ["Green Cardamom", "Black Pepper"],
            heart: ["Smoked Cedar", "Cypress", "Atlas Cedarwood"],
            base: ["Earthy Vetiver", "Oakmoss", "Dark Patchouli"]
        },
        longevity: 85,
        longevityText: "Robuste (8-10h)",
        sillage: 75,
        sillageText: "Warm & Grounded",
        familyKey: "woody"
    },
    {
        id: "oriental-amber",
        name: "Rouge Velours",
        tagline: "Sensual Shadows and Velvet Spices",
        price: 20800,
        image: "oriental.jpg",
        glowColor: "var(--jewel-oriental)",
        family: "Oriental",
        description: "Intense, mysterious, and unapologetically sensual. A beautiful clash of sweet vanilla bean and bitter almond, rounded by a fiery heart of red spices, cardamom, and soft tobacco leaf. Made for late nights and grand entryways.",
        notes: {
            top: ["Bitter Almond", "Cinnamon Bark"],
            heart: ["Red Spices", "Tobacco Leaf", "Helichrysum"],
            base: ["Madagascar Vanilla", "Tonka Bean", "Benzoin Resin"]
        },
        longevity: 95,
        longevityText: "Éternel (12h+)",
        sillage: 90,
        sillageText: "Powerful & Magnetic",
        familyKey: "oriental"
    },
    {
        id: "fresh-citrus",
        name: "Vert de Céleste",
        tagline: "A Breath of Sunlit Bergamot",
        price: 15600,
        image: "fresh.jpg",
        glowColor: "var(--jewel-fresh)",
        family: "Citrus",
        description: "Crisp, energizing, and absolutely pure. A bright splash of Calabrian bergamot, green mandarin, and marine accord, giving way to a heart of crushed mint and white tea leaves. It dries down to a subtle musk, clean like linen in the summer sun.",
        notes: {
            top: ["Calabrian Bergamot", "Green Mandarin"],
            heart: ["Crushed Mint", "White Tea Leaves", "Neroli"],
            base: ["Clean Musk", "Ambrette Seeds", "Light Vetiver"]
        },
        longevity: 70,
        longevityText: "Frais (5-7h)",
        sillage: 60,
        sillageText: "Intimate & Breezy",
        familyKey: "citrus"
    }
];

// Helper to format currency in Indian Rupees
function formatPrice(amount) {
    return '₹' + amount.toLocaleString('en-IN');
}

// Boutique Locator Database
const BOUTIQUES = [
    { name: "La Maison Place Vendôme", address: "12 Place Vendôme, Paris, France", hours: "Mon-Sat: 10:00 - 19:00", phone: "+33 1 42 68 53 00" },
    { name: "The Fifth Avenue Salon", address: "730 Fifth Ave, New York, NY, USA", hours: "Mon-Sat: 10:00 - 20:00, Sun: 12:00 - 18:00", phone: "+1 212 555 8921" },
    { name: "Ginza Sanctuary", address: "5-1 Ginza, Chuo-ku, Tokyo, Japan", hours: "Daily: 11:00 - 20:00", phone: "+81 3 5562 8900" },
    { name: "Via Montenapoleone Boutique", address: "8 Via Montenapoleone, Milan, Italy", hours: "Mon-Sat: 10:00 - 19:30", phone: "+39 02 7600 8912" },
    { name: "Bond Street Studio", address: "145 New Bond St, London, UK", hours: "Mon-Sat: 10:00 - 19:00, Sun: 12:00 - 18:00", phone: "+44 20 7493 8922" }
];

// Quiz Database
const QUIZ_QUESTIONS = [
    {
        id: 1,
        question: "How would you describe your perfect sanctuary?",
        options: [
            { text: "A vibrant blooming garden at dawn", family: "floral" },
            { text: "A quiet wooden cabin surrounded by pine trees", family: "woody" },
            { text: "A dimly lit spice market full of warm mystery", family: "oriental" },
            { text: "A sun-drenched cliff overlooking the Mediterranean sea", family: "citrus" }
        ]
    },
    {
        id: 2,
        question: "Select the texture that speaks to your senses:",
        options: [
            { text: "Soft, delicate pink silk", family: "floral" },
            { text: "Textured, rustic oak bark", family: "woody" },
            { text: "Heavy, dark burgundy velvet", family: "oriental" },
            { text: "Crisp, cool white linen", family: "citrus" }
        ]
    },
    {
        id: 3,
        question: "Which time of day holds your favorite memories?",
        options: [
            { text: "The fresh, golden morning dew", family: "citrus" },
            { text: "A warm, sunlit afternoon stroll", family: "floral" },
            { text: "The peaceful, quiet twilight", family: "woody" },
            { text: "The mysterious, midnight hours", family: "oriental" }
        ]
    },
    {
        id: 4,
        question: "What is your drink of choice on a special evening?",
        options: [
            { text: "A delicate rose-infused cocktail", family: "floral" },
            { text: "A smoky, aged peat single malt whiskey", family: "woody" },
            { text: "A spiced, warm mulled wine", family: "oriental" },
            { text: "A fresh, chilled glass of dry champagne with lime", family: "citrus" }
        ]
    }
];

// Application State
let cart = [];
let quizAnswers = [];
let currentQuizStep = 0;

// Initialize Application
document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initShop();
    initProductDetail(PRODUCTS[0].id); // Load default signature scent first
    initQuiz();
    initLocator();
    initNewsletterAndContact();
    initCart();
    setupScrollAnimations();
    setupHeaderScroll();
});

// 1. Header scroll effect
function setupHeaderScroll() {
    const header = document.querySelector("header");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

// 2. Navigation Routing (SPA Router)
function initNavigation() {
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("main section");
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    // Hamburger Menu Toggle
    if (menuToggle) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            menuToggle.innerHTML = navMenu.classList.contains("active") 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });
    }

    navLinks.forEach(link => {
        link.addEventListener("click", (e) => {
            const targetSectionId = link.getAttribute("data-section");
            
            // Close mobile menu if open
            if (navMenu.classList.contains("active")) {
                navMenu.classList.remove("active");
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }

            if (targetSectionId) {
                e.preventDefault();
                showSection(targetSectionId);
            }
        });
    });

    // Check URL Hash for direct linking
    if (window.location.hash) {
        const hash = window.location.hash.substring(1);
        const sectionExists = document.getElementById(hash);
        if (sectionExists) {
            showSection(hash);
        }
    }
}

function showSection(sectionId) {
    const sections = document.querySelectorAll("main section");
    const navLinks = document.querySelectorAll(".nav-link");

    sections.forEach(sec => {
        if (sec.id === sectionId) {
            sec.style.display = "flex";
            sec.classList.remove("section-slide-enter");
            void sec.offsetWidth; // Trigger reflow
            sec.classList.add("section-slide-enter");
            setTimeout(() => sec.classList.add("active"), 50);
            
            // Scroll to the top of the section
            window.scrollTo({
                top: sec.offsetTop - 80,
                behavior: "smooth"
            });
        } else {
            sec.classList.remove("section-slide-enter");
            // Keep home/teaser active/visible initially
            if (sectionId === "home") {
                sec.style.display = "flex";
            } else if (sec.id !== "teaser") {
                sec.style.display = "none";
            }
        }
    });

    // Update Nav active indicator
    navLinks.forEach(link => {
        if (link.getAttribute("data-section") === sectionId) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    // Special trigger for product detail sillage metric load
    if (sectionId === "product") {
        setTimeout(animateDetailMetrics, 300);
    }
}

// 3. Shop & Filter Render
function initShop() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const grid = document.getElementById("productGrid");

    if (!grid) return;

    // Render Products initially
    renderProducts("all");

    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const filterValue = btn.getAttribute("data-filter");
            renderProducts(filterValue);
        });
    });
}

function renderProducts(filter) {
    const grid = document.getElementById("productGrid");
    grid.innerHTML = "";

    const filtered = filter === "all" 
        ? PRODUCTS 
        : PRODUCTS.filter(p => p.familyKey === filter);

    filtered.forEach((p, idx) => {
        const card = document.createElement("div");
        card.className = "product-card " + (idx % 2 === 0 ? "slide-in-left-trigger" : "slide-in-right-trigger");
        card.innerHTML = `
            <div class="product-card-img-wrapper">
                <img src="${p.image}" alt="${p.name}" class="product-card-img">
                <div class="product-jewel-glow" style="background: radial-gradient(circle, ${p.glowColor} 0%, transparent 70%);"></div>
                <div class="product-hover-overlay">
                    <div class="product-hover-notes">
                        <h4>Top Notes</h4>
                        <p>${p.notes.top.join(", ")}</p>
                    </div>
                    <div class="product-hover-notes">
                        <h4>Heart Notes</h4>
                        <p>${p.notes.heart.join(", ")}</p>
                    </div>
                    <div class="product-hover-notes">
                        <h4>Base Notes</h4>
                        <p>${p.notes.base.join(", ")}</p>
                    </div>
                    <button class="btn-gold view-details-btn" data-id="${p.id}">Discover</button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${p.family} Scent</span>
                <h3 class="product-name">${p.name}</h3>
                <span class="product-price">${formatPrice(p.price)}</span>
            </div>
        `;
        grid.appendChild(card);
    });

    // Attach listeners to discover buttons
    document.querySelectorAll(".view-details-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-id");
            initProductDetail(id);
            showSection("product");
        });
    });

    // Refresh scroll triggers
    setupScrollAnimations();
}

// 4. Product Detail Render & Interactions
function initProductDetail(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    // Fill textual details
    document.getElementById("detailTagline").innerText = product.tagline;
    document.getElementById("detailTitle").innerText = product.name;
    document.getElementById("detailPrice").innerText = formatPrice(product.price);
    document.getElementById("detailDesc").innerText = product.description;

    // Fill notes pyramid
    const renderNotes = (notesArray) => {
        return notesArray.map(note => `<span class="pyramid-note-tag">${note}</span>`).join("");
    };
    document.getElementById("topNotesContainer").innerHTML = renderNotes(product.notes.top);
    document.getElementById("heartNotesContainer").innerHTML = renderNotes(product.notes.heart);
    document.getElementById("baseNotesContainer").innerHTML = renderNotes(product.notes.base);

    // Set metrics
    document.getElementById("longevityFill").style.width = "0%";
    document.getElementById("longevityText").innerText = product.longevityText;
    document.getElementById("longevityFill").setAttribute("data-target-width", product.longevity + "%");

    document.getElementById("sillageFill").style.width = "0%";
    document.getElementById("sillageText").innerText = product.sillageText;
    document.getElementById("sillageFill").setAttribute("data-target-width", product.sillage + "%");

    // Set Images
    const mainImg = document.getElementById("detailMainImg");
    mainImg.src = product.image;
    mainImg.alt = product.name;

    // Setup thumbnails
    const thumbnailsContainer = document.getElementById("detailThumbnails");
    thumbnailsContainer.innerHTML = `
        <button class="thumb-btn active" data-img="${product.image}">
            <img src="${product.image}" alt="Front View">
        </button>
        <button class="thumb-btn" data-img="${product.image}">
            <img src="${product.image}" style="filter: brightness(0.6) contrast(1.2);" alt="Atmospheric angle">
        </button>
    `;

    // Add click triggers on thumbnails
    document.querySelectorAll(".thumb-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".thumb-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            mainImg.src = btn.getAttribute("data-img");
            // Add subtle flash transition
            mainImg.style.opacity = 0.5;
            setTimeout(() => mainImg.style.opacity = 1, 150);
        });
    });

    // Configure Add To Cart Action
    const addToCartBtn = document.getElementById("detailAddToCartBtn");
    // Clear old event listener by replacing the node
    const newBtn = addToCartBtn.cloneNode(true);
    addToCartBtn.parentNode.replaceChild(newBtn, addToCartBtn);
    newBtn.addEventListener("click", () => {
        addToCart(product.id, 1);
        openCartDrawer();
    });
}

function animateDetailMetrics() {
    const longFill = document.getElementById("longevityFill");
    const sillFill = document.getElementById("sillageFill");
    if (longFill && sillFill) {
        longFill.style.width = longFill.getAttribute("data-target-width");
        sillFill.style.width = sillFill.getAttribute("data-target-width");
    }
}

// 5. Scent Quiz Manager
function initQuiz() {
    const startBtn = document.getElementById("quizStartBtn");
    const introSection = document.getElementById("quizIntro");
    const activeSection = document.getElementById("quizActive");
    const resultSection = document.getElementById("quizResult");

    if (!startBtn) return;

    startBtn.addEventListener("click", () => {
        introSection.style.display = "none";
        activeSection.classList.add("active");
        currentQuizStep = 0;
        quizAnswers = [];
        loadQuizStep();
    });
}

function loadQuizStep() {
    const q = QUIZ_QUESTIONS[currentQuizStep];
    const questionText = document.getElementById("quizQuestion");
    const optionsContainer = document.getElementById("quizOptions");
    const progressFill = document.getElementById("quizProgressFill");

    if (!q) {
        finishQuiz();
        return;
    }

    // Update progress bar
    const progressPercent = ((currentQuizStep) / QUIZ_QUESTIONS.length) * 100;
    progressFill.style.width = `${progressPercent}%`;

    questionText.innerText = q.question;
    optionsContainer.innerHTML = "";

    q.options.forEach(opt => {
        const btn = document.createElement("button");
        btn.className = "quiz-opt-btn";
        btn.innerText = opt.text;
        btn.addEventListener("click", () => {
            quizAnswers.push(opt.family);
            currentQuizStep++;
            
            // Fade-out transition effect
            optionsContainer.style.opacity = 0;
            questionText.style.opacity = 0;
            setTimeout(() => {
                loadQuizStep();
                optionsContainer.style.opacity = 1;
                questionText.style.opacity = 1;
            }, 300);
        });
    });
}

function finishQuiz() {
    const activeSection = document.getElementById("quizActive");
    const resultSection = document.getElementById("quizResult");
    const progressFill = document.getElementById("quizProgressFill");

    progressFill.style.width = "100%";
    activeSection.classList.remove("active");
    resultSection.style.display = "flex";

    // Calculate most frequent family answer
    const counts = {};
    let maxFamily = "oriental"; // default
    let maxCount = 0;

    quizAnswers.forEach(family => {
        counts[family] = (counts[family] || 0) + 1;
        if (counts[family] > maxCount) {
            maxCount = counts[family];
            maxFamily = family;
        }
    });

    // Match maxFamily to a product
    const recommended = PRODUCTS.find(p => p.familyKey === maxFamily) || PRODUCTS[0];

    document.getElementById("quizResultLabel").innerText = `Your signature family: ${recommended.family}`;
    document.getElementById("quizResultName").innerText = recommended.name;
    document.getElementById("quizResultDesc").innerText = `Based on your choices, the exquisite notes of ${recommended.name} will harmonize perfectly with your skin and aura. ${recommended.description}`;
    
    const resultImg = document.getElementById("quizResultImg");
    resultImg.src = recommended.image;
    resultImg.alt = recommended.name;

    const actionBtn = document.getElementById("quizResultAction");
    // Clear listeners
    const newActionBtn = actionBtn.cloneNode(true);
    actionBtn.parentNode.replaceChild(newActionBtn, actionBtn);
    newActionBtn.addEventListener("click", () => {
        initProductDetail(recommended.id);
        showSection("product");
        // Reset quiz screen back to intro
        resultSection.style.display = "none";
        document.getElementById("quizIntro").style.display = "block";
    });
}

// 6. Boutique Locator Logic
function initLocator() {
    const searchInput = document.getElementById("locatorSearchInput");
    const listContainer = document.getElementById("locatorList");

    if (!listContainer) return;

    renderBoutiques(BOUTIQUES);

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const query = e.target.value.toLowerCase();
            const filtered = BOUTIQUES.filter(b => 
                b.name.toLowerCase().includes(query) || 
                b.address.toLowerCase().includes(query)
            );
            renderBoutiques(filtered);
        });
    }
}

function renderBoutiques(list) {
    const container = document.getElementById("locatorList");
    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding: 2rem; color: var(--color-text-muted);">No boutiques match your search.</p>';
        return;
    }

    list.forEach((b, index) => {
        const card = document.createElement("div");
        card.className = `boutique-card ${index === 0 ? 'active' : ''}`;
        card.innerHTML = `
            <h4 class="boutique-name">${b.name}</h4>
            <div class="boutique-details">
                <p><i class="fas fa-map-marker-alt gold-text"></i> ${b.address}</p>
                <p><i class="far fa-clock gold-text"></i> ${b.hours}</p>
                <p><i class="fas fa-phone gold-text"></i> ${b.phone}</p>
            </div>
        `;

        card.addEventListener("click", () => {
            document.querySelectorAll(".boutique-card").forEach(c => c.classList.remove("active"));
            card.classList.add("active");
        });

        container.appendChild(card);
    });
}

// 7. Cart Drawer State & Event Handlers
function initCart() {
    const cartBtn = document.getElementById("cartIconBtn");
    const closeBtn = document.getElementById("closeCartBtn");
    const overlay = document.getElementById("cartDrawerOverlay");
    const checkoutBtn = document.getElementById("checkoutBtn");

    if (cartBtn) cartBtn.addEventListener("click", openCartDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeCartDrawer);
    if (overlay) overlay.addEventListener("click", (e) => {
        if (e.target === overlay) closeCartDrawer();
    });

    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", () => {
            if (cart.length === 0) return;
            showNotification("Your signature order is being prepared by our concierge.");
            cart = [];
            updateCartUI();
            closeCartDrawer();
        });
    }

    // Load cart from local storage if existing
    const localCart = localStorage.getItem("lelisir_cart");
    if (localCart) {
        try {
            cart = JSON.parse(localCart);
            updateCartUI();
        } catch(e) {
            cart = [];
        }
    }
}

function openCartDrawer() {
    document.getElementById("cartDrawerOverlay").classList.add("active");
    document.body.style.overflow = "hidden"; // Lock scroll
}

function closeCartDrawer() {
    document.getElementById("cartDrawerOverlay").classList.remove("active");
    document.body.style.overflow = ""; // Unlock scroll
}

function addToCart(productId, quantity = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = cart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
        cart[existingIndex].quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }

    updateCartUI();
    showNotification(`${product.name} added to your selection.`);
}

function updateCartUI() {
    const container = document.getElementById("cartItemsContainer");
    const subtotalText = document.getElementById("cartSubtotal");
    const badge = document.getElementById("cartBadge");

    if (!container) return;

    container.innerHTML = "";
    let subtotal = 0;
    let itemCount = 0;

    if (cart.length === 0) {
        container.innerHTML = '<p class="cart-empty-msg">Your selection chest is empty.</p>';
        subtotalText.innerText = "₹0";
        badge.style.display = "none";
    } else {
        cart.forEach(item => {
            subtotal += item.price * item.quantity;
            itemCount += item.quantity;

            const itemNode = document.createElement("div");
            itemNode.className = "cart-item";
            itemNode.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <span class="cart-item-price">${formatPrice(item.price)}</span>
                    <div class="cart-item-qty">
                        <button class="qty-btn dec-qty" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn inc-qty" data-id="${item.id}">+</button>
                    </div>
                </div>
                <button class="remove-cart-item" data-id="${item.id}">Remove</button>
            `;
            container.appendChild(itemNode);
        });

        subtotalText.innerText = formatPrice(subtotal);
        badge.innerText = itemCount;
        badge.style.display = "flex";
    }

    // Save cart
    localStorage.setItem("lelisir_cart", JSON.stringify(cart));

    // Rebind quantity actions
    document.querySelectorAll(".dec-qty").forEach(btn => {
        btn.addEventListener("click", () => {
            changeQuantity(btn.getAttribute("data-id"), -1);
        });
    });

    document.querySelectorAll(".inc-qty").forEach(btn => {
        btn.addEventListener("click", () => {
            changeQuantity(btn.getAttribute("data-id"), 1);
        });
    });

    document.querySelectorAll(".remove-cart-item").forEach(btn => {
        btn.addEventListener("click", () => {
            removeFromCart(btn.getAttribute("data-id"));
        });
    });
}

function changeQuantity(productId, delta) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex > -1) {
        cart[itemIndex].quantity += delta;
        if (cart[itemIndex].quantity <= 0) {
            cart.splice(itemIndex, 1);
        }
        updateCartUI();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// 8. Newsletter and Contact Dialogs
function initNewsletterAndContact() {
    const newsForm = document.getElementById("newsletterForm");
    const contactForm = document.getElementById("contactForm");

    if (newsForm) {
        newsForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const emailInput = newsForm.querySelector(".newsletter-input");
            if (emailInput.value) {
                showNotification("Welcome. Early boutique privileges have been sent to your inbox.");
                emailInput.value = "";
            }
        });
    }

    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            showNotification("Your request has been received. Our concierge will contact you shortly.");
            contactForm.reset();
        });
    }
}

// Global Banner Notification
function showNotification(message) {
    let container = document.getElementById("notificationContainer");
    if (!container) {
        container = document.createElement("div");
        container.id = "notificationContainer";
        container.style.position = "fixed";
        container.style.bottom = "30px";
        container.style.left = "50%";
        container.style.transform = "translateX(-50%)";
        container.style.zIndex = "1000";
        container.style.pointerEvents = "none";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.style.backgroundColor = "var(--color-bg-card)";
    toast.style.color = "var(--color-text-light)";
    toast.style.border = "1px solid var(--color-gold)";
    toast.style.padding = "1rem 2rem";
    toast.style.marginBottom = "10px";
    toast.style.fontSize = "0.85rem";
    toast.style.textTransform = "uppercase";
    toast.style.letterSpacing = "0.1em";
    toast.style.boxShadow = "0 10px 30px rgba(0,0,0,0.6)";
    toast.style.opacity = "0";
    toast.style.transform = "translateY(20px)";
    toast.style.transition = "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
    toast.innerText = message;

    container.appendChild(toast);

    // Trigger animate in
    setTimeout(() => {
        toast.style.opacity = "1";
        toast.style.transform = "translateY(0)";
    }, 50);

    // Trigger animate out
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(-20px)";
        setTimeout(() => toast.remove(), 500);
    }, 4000);
}

// 9. Scroll triggered fade-in-up animations
function setupScrollAnimations() {
    const items = document.querySelectorAll(".fade-in-up-trigger, .slide-in-left-trigger, .slide-in-right-trigger");
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    // Optionally unobserve after transition
                    // observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: "0px 0px -50px 0px"
        });

        items.forEach(item => observer.observe(item));
    } else {
        // Fallback for older browsers
        items.forEach(item => item.classList.add("active"));
    }
}
