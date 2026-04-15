// Main JavaScript for CEMOVIK ENTERPRISE

// Filter Functions
document.addEventListener('DOMContentLoaded', function() {
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterProducts);
    }
    if (sortFilter) {
        sortFilter.addEventListener('change', filterProducts);
    }
});

// Slideshow functionality
let slideIndex = 1;

function changeSlide(n) {
    showSlide(slideIndex += n);
}

function currentSlide(n) {
    showSlide(slideIndex = n);
}

function showSlide(n) {
    const slides = document.getElementsByClassName('slide');
    const dots = document.getElementsByClassName('dot');
    
    if (!slides.length) return;
    
    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = 'none';
    }
    
    if (dots.length === slides.length) {
        for (let i = 0; i < dots.length; i++) {
            dots[i].className = dots[i].className.replace(' active', '');
        }
    }
    
    if (slides.length > 0) {
        slides[slideIndex - 1].style.display = 'block';
    }
    
    if (dots.length > 0 && slideIndex - 1 < dots.length) {
        dots[slideIndex - 1].className += ' active';
    }
}

// Auto-advance slideshow
document.addEventListener('DOMContentLoaded', function() {
    const slideshowContainer = document.querySelector('.slideshow-container');
    if (slideshowContainer) {
        setInterval(() => {
            changeSlide(1);
        }, 5000);
        showSlide(slideIndex);
    }
});

// Search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInputs = document.querySelectorAll('.search-bar');
    const searchButtons = document.querySelectorAll('.search-btn');
    
    searchInputs.forEach((input, index) => {
        const button = searchButtons[index];
        if (button) {
            button.addEventListener('click', () => performSearch(input.value));
        }
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch(input.value);
            }
        });
    });
});

// Render products on page load
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCartCount();
});

function performSearch(query) {
    if (!query.trim()) {
        alert('Please enter a product name');
        return;
    }
    
    // Search in products
    const results = products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
    );
    
    if (results.length > 0) {
        renderProducts(results);
        document.querySelector('.products-section').scrollIntoView({ behavior: 'smooth' });
    } else {
        alert('No products found matching your search');
    }
}

// Smooth scrolling for navbar links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// Mobile menu toggle
function toggleMobileMenu() {
    const navbar = document.querySelector('.navbar-container');
    navbar.classList.toggle('mobile-active');
}

// Responsive navbar
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        const navbar = document.querySelector('.navbar-container');
        if (navbar) {
            navbar.classList.remove('mobile-active');
        }
    }
});

// Add to cart with animation
function addToCartAnimated(button) {
    button.textContent = '✓ Added!';
    button.disabled = true;
    button.style.background = '#00dd00';
    
    setTimeout(() => {
        button.textContent = 'Add to Cart';
        button.disabled = false;
        button.style.background = '#00ff00';
    }, 1500);
}

// Quantity input validation
document.addEventListener('DOMContentLoaded', function() {
    const quantityInputs = document.querySelectorAll('input[type="number"]');
    quantityInputs.forEach(input => {
        input.addEventListener('change', function() {
            if (this.value < 1) this.value = 1;
            if (this.value > 999) this.value = 999;
        });
    });
});

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-GB', {
        style: 'currency',
        currency: 'GHS'
    }).format(amount);
}

// Calculate totals
function calculateCartTotal() {
    const cart = getCart();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function calculateItemsCount() {
    const cart = getCart();
    return cart.reduce((count, item) => count + item.quantity, 0);
}

// Local storage management
function clearCart() {
    if (confirm('Are you sure you want to remove all items from cart?')) {
        localStorage.removeItem('groceryCart');
        updateCartCount();
        alert('Cart cleared');
    }
}

// User authentication check
function isUserLoggedIn() {
    return localStorage.getItem('userToken') !== null;
}

function logout() {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userData');
    window.location.href = 'Signup/login.html';
}

// Track user activity
function trackPageView(pageName) {
    const event = {
        page: pageName,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent
    };
    
    let events = JSON.parse(localStorage.getItem('pageViews')) || [];
    events.push(event);
    if (events.length > 100) events.shift();
    localStorage.setItem('pageViews', JSON.stringify(events));
}

// Page view tracking
document.addEventListener('DOMContentLoaded', function() {
    trackPageView(document.title);
});

// Handle visibility change
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Page is hidden
        console.log('User left the page');
    } else {
        // Page is visible
        console.log('User returned to the page');
    }
});

// Error handling
window.addEventListener('error', function(event) {
    console.error('Error:', event.error);
});

// Prevent form double submission
document.addEventListener('submit', function(e) {
    const form = e.target;
    const submit = form.querySelector('button[type="submit"]');
    
    if (submit && submit.dataset.submitted === 'true') {
        e.preventDefault();
        return false;
    }
    
    submit.dataset.submitted = 'true';
    submit.disabled = true;
    
    setTimeout(() => {
        submit.dataset.submitted = 'false';
        submit.disabled = false;
    }, 2000);
});

// Accessibility enhancements
document.addEventListener('DOMContentLoaded', function() {
    // Add skip to main content link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 0;
        background: #000;
        color: #fff;
        padding: 8px;
        z-index: 100;
    `;
    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '0';
    });
    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });
    document.body.prepend(skipLink);
});

// Chat Modal for Product Options
function openChatModal(product) {
    // Create modal HTML
    const modalHTML = `
        <div class="modal-overlay" id="chatModalOverlay">
            <div class="modal-content-chat">
                <span class="close-chat-modal" onclick="closeChatModal()">&times;</span>
                <h2>Product Inquiry: ${product.name}</h2>
                <div class="product-info-chat">
                    <div class="product-emoji-chat">${product.emoji}</div>
                    <div class="product-details-chat">
                        <p><strong>Price:</strong> ₵${product.price}</p>
                    </div>
                </div>
                
                <div class="package-options">
                    <h3>Choose Package Type:</h3>
                    <div class="option-group">
                        <label class="package-option">
                            <input type="radio" name="packageType" value="entire" checked>
                            <span class="option-label">Entire Package</span>
                        </label>
                        <div class="quantity-control" id="entirePackageQty">
                            <button class="qty-btn" onclick="decreaseQty('entire')">−</button>
                            <input type="number" id="entireQty" value="1" min="1">
                            <button class="qty-btn" onclick="increaseQty('entire')">+</button>
                        </div>
                    </div>
                    
                    <div class="option-group">
                        <label class="package-option">
                            <input type="radio" name="packageType" value="pieces">
                            <span class="option-label">Pieces</span>
                        </label>
                        <div class="quantity-control hidden" id="piecesQty">
                            <button class="qty-btn" onclick="decreaseQty('pieces')">−</button>
                            <input type="number" id="piecesQtyInput" value="1" min="1">
                            <button class="qty-btn" onclick="increaseQty('pieces')">+</button>
                        </div>
                    </div>
                </div>
                
                <div class="chat-actions">
                    <button class="btn-confirm-chat" onclick="confirmChatOrder('${product.id}', '${product.name}', ${product.price}, '${product.emoji}')">
                        <i class="fab fa-whatsapp"></i> Confirm on WhatsApp
                    </button>
                    <button class="btn-cancel-chat" onclick="closeChatModal()">Cancel</button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to page
    const existingModal = document.getElementById('chatModalOverlay');
    if (existingModal) existingModal.remove();
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Add event listeners for package type radio buttons
    document.querySelectorAll('input[name="packageType"]').forEach(radio => {
        radio.addEventListener('change', function() {
            const entireQtyDiv = document.getElementById('entirePackageQty');
            const piecesQtyDiv = document.getElementById('piecesQty');
            
            if (this.value === 'entire') {
                entireQtyDiv.classList.remove('hidden');
                piecesQtyDiv.classList.add('hidden');
            } else {
                entireQtyDiv.classList.add('hidden');
                piecesQtyDiv.classList.remove('hidden');
            }
        });
    });
    
    // Add validation to quantity inputs
    const qtyInputs = document.querySelectorAll('.quantity-control input[type="number"]');
    qtyInputs.forEach(input => {
        input.addEventListener('change', function() {
            if (this.value < 1 || this.value === '') {
                this.value = 1;
            }
        });
        input.addEventListener('blur', function() {
            if (this.value < 1 || this.value === '') {
                this.value = 1;
            }
        });
    });
    
    // Close modal when clicking outside
    document.getElementById('chatModalOverlay').addEventListener('click', function(e) {
        if (e.target === this) {
            closeChatModal();
        }
    });
}

function closeChatModal() {
    const modal = document.getElementById('chatModalOverlay');
    if (modal) {
        modal.remove();
    }
}

function increaseQty(type) {
    const inputId = type === 'entire' ? 'entireQty' : 'piecesQtyInput';
    const input = document.getElementById(inputId);
    if (input) {
        input.value = parseInt(input.value) + 1;
    }
}

function decreaseQty(type) {
    const inputId = type === 'entire' ? 'entireQty' : 'piecesQtyInput';
    const input = document.getElementById(inputId);
    if (input && parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

function confirmChatOrder(productId, productName, productPrice, emoji) {
    const packageTypeRadio = document.querySelector('input[name="packageType"]:checked');
    if (!packageTypeRadio) {
        alert('Please select a package type');
        return;
    }
    
    const packageType = packageTypeRadio.value;
    const packageLabel = packageType === 'entire' ? 'Entire package' : 'Pieces';
    const quantityInputId = packageType === 'entire' ? 'entireQty' : 'piecesQtyInput';
    const quantityInput = document.getElementById(quantityInputId);
    
    if (!quantityInput) {
        alert('Error: Quantity input not found');
        return;
    }
    
    const quantity = quantityInput.value;
    
    if (!quantity || quantity < 1) {
        alert('Please enter a valid quantity');
        return;
    }
    
    // Create order summary for WhatsApp
    const orderMessage = `1. ${productName}, ${packageLabel}, ${quantity}`;
    
    // Encode message for WhatsApp URL
    const encodedMessage = encodeURIComponent(orderMessage);
    const whatsappURL = `https://wa.me/233598868299?text=${encodedMessage}`;
    
    // Close modal and open WhatsApp
    closeChatModal();
    window.open(whatsappURL, '_blank');
}

// Add styles for chat modal
document.addEventListener('DOMContentLoaded', function() {
    // Check if styles already exist
    if (!document.getElementById('chatModalStyles')) {
        const style = document.createElement('style');
        style.id = 'chatModalStyles';
        style.textContent = `
            .modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.6);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
            }
            
            .modal-content-chat {
                background: white;
                border-radius: 12px;
                padding: 2rem;
                max-width: 500px;
                width: 90%;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
                position: relative;
            }
            
            .close-chat-modal {
                position: absolute;
                top: 1rem;
                right: 1rem;
                font-size: 1.5rem;
                cursor: pointer;
                color: #666;
                transition: color 0.3s;
            }
            
            .close-chat-modal:hover {
                color: #000;
            }
            
            .modal-content-chat h2 {
                margin-top: 0;
                color: var(--text-color);
                font-size: 1.5rem;
            }
            
            .product-info-chat {
                display: flex;
                align-items: center;
                gap: 1rem;
                background: var(--light-color);
                padding: 1rem;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }
            
            .product-emoji-chat {
                font-size: 3rem;
            }
            
            .product-details-chat {
                flex: 1;
            }
            
            .product-details-chat p {
                margin: 0;
                color: var(--text-color);
            }
            
            .package-options {
                margin-bottom: 2rem;
            }
            
            .package-options h3 {
                color: var(--text-color);
                margin-bottom: 1rem;
                font-size: 1.1rem;
            }
            
            .option-group {
                margin-bottom: 1.5rem;
                padding: 1rem;
                border: 1px solid var(--border-color);
                border-radius: 8px;
                transition: all 0.3s;
            }
            
            .option-group:hover {
                border-color: var(--primary-color);
                background: rgba(0, 255, 0, 0.05);
            }
            
            .package-option {
                display: flex;
                align-items: center;
                cursor: pointer;
                margin-bottom: 0.5rem;
            }
            
            .package-option input[type="radio"] {
                margin-right: 0.75rem;
                cursor: pointer;
                width: 18px;
                height: 18px;
            }
            
            .option-label {
                font-weight: 600;
                color: var(--text-color);
                cursor: pointer;
            }
            
            .quantity-control {
                display: flex;
                align-items: center;
                gap: 0.5rem;
                margin-top: 0.75rem;
                margin-left: 2rem;
            }
            
            .quantity-control.hidden {
                display: none;
            }
            
            .qty-btn {
                background: var(--primary-color);
                color: white;
                border: none;
                width: 32px;
                height: 32px;
                border-radius: 4px;
                cursor: pointer;
                font-weight: bold;
                font-size: 1.1rem;
                transition: background 0.3s;
            }
            
            .qty-btn:hover {
                background: var(--secondary-color);
            }
            
            .quantity-control input {
                width: 60px;
                text-align: center;
                padding: 0.5rem;
                border: 1px solid var(--border-color);
                border-radius: 4px;
                font-weight: 600;
                font-size: 1rem;
            }
            
            .chat-actions {
                display: flex;
                gap: 1rem;
                margin-top: 2rem;
            }
            
            .btn-confirm-chat {
                flex: 1;
                padding: 0.75rem 1.5rem;
                background: #25D366;
                color: white;
                border: none;
                border-radius: 6px;
                font-weight: 600;
                cursor: pointer;
                transition: background 0.3s;
                font-size: 1rem;
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 0.5rem;
            }
            
            .btn-confirm-chat:hover {
                background: #1eaa50;
            }
            
            .btn-cancel-chat {
                flex: 1;
                padding: 0.75rem 1.5rem;
                background: var(--light-color);
                color: var(--text-color);
                border: 2px solid var(--border-color);
                border-radius: 6px;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s;
                font-size: 1rem;
            }
            
            .btn-cancel-chat:hover {
                background: var(--border-color);
            }
            
            @media (max-width: 600px) {
                .modal-content-chat {
                    padding: 1.5rem;
                }
                
                .chat-actions {
                    flex-direction: column;
                }
            }
        `;
        document.head.appendChild(style);
    }
});

// Console message
console.log('%cWelcome to CEMOVIK ENTERPRISE!', 'color: #00ff00; font-size: 20px; font-weight: bold;');
console.log('%cYour premium marketplace for quality products', 'color: #00dd00; font-size: 14px;');
