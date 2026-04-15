// Product Database
const products = [
    // Beauty and Body Care
    { id: 1, name: 'Face Cream (200g)', category: 'beauty', price: 85, emoji: '✨', description: 'Moisturizing face cream' },
    { id: 2, name: 'Body Lotion (500ml)', category: 'beauty', price: 95, emoji: '🧴', description: 'Premium body lotion' },
    { id: 3, name: 'Face Wash (150ml)', category: 'beauty', price: 45, emoji: '🧼', description: 'Gentle facial cleanser' },
    { id: 4, name: 'Serum (30ml)', category: 'beauty', price: 125, emoji: '💧', description: 'Anti-aging serum' },
    { id: 5, name: 'Sunscreen (200ml)', category: 'beauty', price: 75, emoji: '☀️', description: 'UV Protection SPF 50' },
    { id: 6, name: 'Lip Balm (10g)', category: 'beauty', price: 25, emoji: '💄', description: 'Moisturing lip care' },
    
    // Toiletries
    { id: 7, name: 'Toothpaste (100ml)', category: 'toiletries', price: 35, emoji: '🪥', description: 'Whitening toothpaste' },
    { id: 8, name: 'Deodorant (150ml)', category: 'toiletries', price: 55, emoji: '🧴', description: '24-hour protection' },
    { id: 9, name: 'Hair Shampoo (250ml)', category: 'toiletries', price: 65, emoji: '🧴', description: 'Nourishing shampoo' },
    { id: 10, name: 'Hair Conditioner (250ml)', category: 'toiletries', price: 65, emoji: '🧴', description: 'Moisturing conditioner' },
    { id: 11, name: 'Soap Bar (100g)', category: 'toiletries', price: 25, emoji: '🧼', description: 'Organic bath soap' },
    { id: 12, name: 'Toothbrush Pack (3pcs)', category: 'toiletries', price: 45, emoji: '🪥', description: 'Soft bristle brushes' },
    
    // Alcohol
    { id: 13, name: 'Whiskey (750ml)', category: 'alcohol', price: 95, emoji: '🥃', description: 'Premium whiskey' },
    { id: 14, name: 'Vodka (750ml)', category: 'alcohol', price: 85, emoji: '🥃', description: 'Pure vodka' },
    { id: 15, name: 'Wine (750ml)', category: 'alcohol', price: 65, emoji: '🍷', description: 'Red wine selection' },
    { id: 16, name: 'Gin (750ml)', category: 'alcohol', price: 75, emoji: '🥃', description: 'London dry gin' },
    { id: 17, name: 'Beer Pack (6-pack)', category: 'alcohol', price: 45, emoji: '🍺', description: 'Premium beer set' },
    { id: 18, name: 'Rum (750ml)', category: 'alcohol', price: 85, emoji: '🥃', description: 'Spiced rum' },
    
    // Groceries
    { id: 19, name: 'Rice (2kg)', category: 'groceries', price: 135, emoji: '🍚', description: 'Basmati rice' },
    { id: 20, name: 'Flour (2kg)', category: 'groceries', price: 85, emoji: '🌾', description: 'All-purpose flour' },
    { id: 21, name: 'Cooking Oil (1L)', category: 'groceries', price: 165, emoji: '🫒', description: 'Vegetable oil' },
    { id: 22, name: 'Salt (500g)', category: 'groceries', price: 35, emoji: '🧂', description: 'Iodized salt' },
    { id: 23, name: 'Sugar (1kg)', category: 'groceries', price: 65, emoji: '🍬', description: 'White sugar' },
    { id: 24, name: 'Spice Mix (100g)', category: 'groceries', price: 55, emoji: '🌶️', description: 'Mixed spices' },
    
    // Ladies Wear
    { id: 25, name: 'Summer Dress', category: 'ladies_wear', price: 245, emoji: '👗', description: 'Elegant summer dress' },
    { id: 26, name: 'Blouse (S-XL)', category: 'ladies_wear', price: 165, emoji: '👔', description: 'Casual office blouse' },
    { id: 27, name: 'Jeans (30-36)', category: 'ladies_wear', price: 285, emoji: '👖', description: 'Slim fit jeans' },
    { id: 28, name: 'Skirt', category: 'ladies_wear', price: 195, emoji: '👗', description: 'Midi skirt' },
    { id: 29, name: 'Leggings', category: 'ladies_wear', price: 125, emoji: '👖', description: 'Stretchy leggings' },
    { id: 30, name: 'Cardigan', category: 'ladies_wear', price: 215, emoji: '🧥', description: 'Cozy cardigan' },
    
    // Chest Coolers
    { id: 31, name: 'Cooler Box 45L', category: 'coolers', price: 385, emoji: '🧊', description: 'Hard cooler box' },
    { id: 32, name: 'Cooler Bag 25L', category: 'coolers', price: 245, emoji: '🧊', description: 'Insulated cooler bag' },
    { id: 33, name: 'Ice Pack Set (4pcs)', category: 'coolers', price: 95, emoji: '❄️', description: 'Reusable ice packs' },
    { id: 34, name: 'Cooler Box 60L', category: 'coolers', price: 485, emoji: '🧊', description: 'Large cooler box' },
    { id: 35, name: 'Portable Cooler 15L', category: 'coolers', price: 165, emoji: '🧊', description: 'Mini cooler box' },
    { id: 36, name: 'Thermos Flask (2L)', category: 'coolers', price: 145, emoji: '🫖', description: 'Insulated flask' },
    
    // Building Materials
    { id: 37, name: 'Paint (5L)', category: 'building', price: 285, emoji: '🎨', description: 'Interior wall paint' },
    { id: 38, name: 'Cement (50kg)', category: 'building', price: 125, emoji: '🏗️', description: 'Portland cement' },
    { id: 39, name: 'Sand (50kg)', category: 'building', price: 95, emoji: '🏗️', description: 'Sharp sand' },
    { id: 40, name: 'Nails Pack (1kg)', category: 'building', price: 45, emoji: '🔨', description: 'Assorted nails' },
    { id: 41, name: 'Wood Plank (6ft)', category: 'building', price: 185, emoji: '🪵', description: 'Quality timber' },
    { id: 42, name: 'Blocks (100pcs)', category: 'building', price: 325, emoji: '🧱', description: 'Concrete blocks' },
    
    // Wig Specialist
    { id: 43, name: 'Human Hair Wig 24"', category: 'wigs', price: 485, emoji: '👩', description: 'Premium straight wig' },
    { id: 44, name: 'Curly Wig 22"', category: 'wigs', price: 445, emoji: '👩', description: 'Bouncy curls wig' },
    { id: 45, name: 'Lace Front Wig 26"', category: 'wigs', price: 565, emoji: '👩', description: 'Lace front closure wig' },
    { id: 46, name: 'Braided Wig Style', category: 'wigs', price: 395, emoji: '👩', description: 'Braided synthetic wig' },
    { id: 47, name: 'Bob Wig 14"', category: 'wigs', price: 325, emoji: '👩', description: 'Short bob wig' },
    { id: 48, name: 'Wig Care Kit', category: 'wigs', price: 135, emoji: '🧴', description: 'Shampoo and conditioner' }
];

// Render Products
function renderProducts(productsToRender = products) {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';
    
    productsToRender.forEach(product => {
        const productHTML = `
            <div class="product-card">
                <div class="product-image">
                    ${product.emoji}
                </div>
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-footer">
                        <div class="product-price">
                            ₵ ${product.price.toLocaleString('en-US')}
                        </div>
                        <button class="btn-add-cart" onclick="addToCart({id: ${product.id}, name: '${product.name.replace(/'/g, "\\'")}', price: ${product.price}, emoji: '${product.emoji}'})">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
        productsGrid.innerHTML += productHTML;
    });
}

// Cart Management
function getCart() {
    return JSON.parse(localStorage.getItem('groceryCart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('groceryCart', JSON.stringify(cart));
    updateCartCount();
}

function addToCart(item) {
    openAddToCartModal(item);
}

function openAddToCartModal(product) {
    // Create modal HTML
    const modalHTML = `
        <div class="modal-overlay" id="addToCartModalOverlay">
            <div class="modal-content-chat">
                <span class="close-chat-modal" onclick="closeAddToCartModal()">&times;</span>
                <h2>Add to Cart: ${product.name}</h2>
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
                            <input type="radio" name="cartPackageType" value="entire" checked>
                            <span class="option-label">Entire Package</span>
                        </label>
                        <div class="quantity-control" id="cartEntirePackageQty">
                            <button class="qty-btn" onclick="decreaseCartQty('entire')">−</button>
                            <input type="number" id="cartEntireQty" value="1" min="1">
                            <button class="qty-btn" onclick="increaseCartQty('entire')">+</button>
                        </div>
                    </div>
                    
                    <div class="option-group">
                        <label class="package-option">
                            <input type="radio" name="cartPackageType" value="pieces">
                            <span class="option-label">Pieces</span>
                        </label>
                        <div class="quantity-control hidden" id="cartPiecesQty">
                            <button class="qty-btn" onclick="decreaseCartQty('pieces')">−</button>
                            <input type="number" id="cartPiecesQtyInput" value="1" min="1">
                            <button class="qty-btn" onclick="increaseCartQty('pieces')">+</button>
                        </div>
                    </div>
                </div>
                
                <div class="chat-actions">
                    <button class="btn-confirm-chat" onclick="confirmAddToCart('${product.id}', '${product.name.replace(/'/g, "\\'")}', ${product.price}, '${product.emoji}')">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                    <button class="btn-cancel-chat" onclick="closeAddToCartModal()">Cancel</button>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to page
    const existingModal = document.getElementById('addToCartModalOverlay');
    if (existingModal) existingModal.remove();
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Add event listeners for package type radio buttons
    document.querySelectorAll('input[name="cartPackageType"]').forEach(radio => {
        radio.addEventListener('change', function() {
            const entireQtyDiv = document.getElementById('cartEntirePackageQty');
            const piecesQtyDiv = document.getElementById('cartPiecesQty');
            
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
    const qtyInputs = document.querySelectorAll('#addToCartModalOverlay .quantity-control input[type="number"]');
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
    document.getElementById('addToCartModalOverlay').addEventListener('click', function(e) {
        if (e.target === this) {
            closeAddToCartModal();
        }
    });
}



function confirmAddToCart(id, name, price, emoji) {
    const selectedType = document.querySelector('input[name="cartPackageType"]:checked').value;
    const quantity = selectedType === 'entire' 
        ? parseInt(document.getElementById('cartEntireQty').value)
        : parseInt(document.getElementById('cartPiecesQtyInput').value);
    
    const cart = getCart();
    const existingItem = cart.find(i => i.id === parseInt(id) && i.packageType === selectedType);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: parseInt(id), 
            name: name,
            price: price, 
            emoji: emoji, 
            quantity: quantity,
            packageType: selectedType
        });
    }
    
    saveCart(cart);
    showNotification(`${quantity} ${selectedType === 'entire' ? 'package(s)' : 'piece(s)'} of ${name} added to cart!`);
    closeAddToCartModal();
}

function closeAddToCartModal() {
    const modal = document.getElementById('addToCartModalOverlay');
    if (modal) {
        modal.remove();
    }
}

function increaseCartQty(type) {
    const inputId = type === 'entire' ? 'cartEntireQty' : 'cartPiecesQtyInput';
    const input = document.getElementById(inputId);
    if (input) {
        input.value = parseInt(input.value) + 1;
    }
}

function decreaseCartQty(type) {
    const inputId = type === 'entire' ? 'cartEntireQty' : 'cartPiecesQtyInput';
    const input = document.getElementById(inputId);
    if (input && parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = count;
    }
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #00ff00;
        color: white;
        padding: 15px 20px;
        border-radius: 6px;
        z-index: 9999;
        animation: slideInUp 0.3s ease-out;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Filter Functions
function filterProducts() {
    const category = document.getElementById('categoryFilter')?.value || '';
    const sort = document.getElementById('sortFilter')?.value || 'popular';
    
    let filtered = products.filter(p => {
        const categoryMatch = !category || p.category === category;
        return categoryMatch;
    });
    
    // Sort
    switch(sort) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'newest':
            filtered.sort((a, b) => b.id - a.id);
            break;
        default:
            filtered.sort((a, b) => a.id - b.id);
    }
    
    renderProducts(filtered);
}

function resetFilters() {
    if (document.getElementById('categoryFilter')) {
        document.getElementById('categoryFilter').value = '';
    }
    if (document.getElementById('sortFilter')) {
        document.getElementById('sortFilter').value = 'popular';
    }
    renderProducts(products);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCartCount();
    
    // Category click handlers
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.cat;
            const categoryFilter = document.getElementById('categoryFilter');
            if (categoryFilter) {
                categoryFilter.value = category;
                filterProducts();
            }
        });
    });
});
