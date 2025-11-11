// Product Data
const products = [{
        id: 1,
        name: "Wireless Bluetooth Headphones",
        description: "High-quality wireless headphones with noise cancellation",
        price: 99.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: true
    },
    {
        id: 2,
        name: "Smart Watch",
        description: "Feature-rich smartwatch with health monitoring",
        price: 199.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: true
    },
    {
        id: 3,
        name: "Running Shoes",
        description: "Comfortable running shoes for all terrains",
        price: 79.99,
        category: "sports",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: true
    },
    {
        id: 4,
        name: "Cotton T-Shirt",
        description: "Premium quality cotton t-shirt",
        price: 24.99,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: false
    },
    {
        id: 5,
        name: "Coffee Maker",
        description: "Automatic drip coffee maker",
        price: 49.99,
        category: "home",
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: true
    },
    {
        id: 6,
        name: "Yoga Mat",
        description: "Non-slip premium yoga mat",
        price: 29.99,
        category: "sports",
        image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: false
    },
    {
        id: 7,
        name: "Laptop Backpack",
        description: "Water-resistant laptop backpack",
        price: 39.99,
        category: "electronics",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: false
    },
    {
        id: 8,
        name: "Desk Lamp",
        description: "LED desk lamp with adjustable brightness",
        price: 34.99,
        category: "home",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        featured: false
    }
];

// Cart Management
class Cart {
    constructor() {
        this.items = this.loadCart();
        this.updateCartCount();
    }

    loadCart() {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.items));
        this.updateCartCount();
    }

    addItem(product) {
        // Create a clean product object without methods
        const productToAdd = {
            id: product.id,
            name: product.name,
            description: product.description,
            price: product.price,
            category: product.category,
            image: product.image,
            featured: product.featured
        };

        const existingItem = this.items.find(item => item.id === productToAdd.id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.items.push({
                ...productToAdd,
                quantity: 1
            });
        }

        this.saveCart();
        this.showAddedToCartMessage(productToAdd.name);
    }

    removeItem(productId) {
        this.items = this.items.filter(item => item.id !== productId);
        this.saveCart();
        this.renderCartItems();
    }

    updateQuantity(productId, quantity) {
        const item = this.items.find(item => item.id === productId);
        if (item) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                item.quantity = quantity;
                this.saveCart();
                this.renderCartItems();
            }
        }
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    getItemCount() {
        return this.items.reduce((count, item) => count + item.quantity, 0);
    }

    updateCartCount() {
        const cartCountElements = document.querySelectorAll('.cart-count');
        cartCountElements.forEach(element => {
            element.textContent = this.getItemCount();
        });
    }

    showAddedToCartMessage(productName) {
        // Create toast notification
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 1rem 2rem;
            border-radius: 5px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            animation: slideIn 0.3s ease;
        `;
        toast.textContent = `Added ${productName} to cart!`;

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, 3000);
    }

    renderCartItems() {
        const cartItemsContainer = document.getElementById('cart-items');
        const emptyCart = document.getElementById('empty-cart');
        const cartSummary = document.getElementById('cart-summary');

        if (!cartItemsContainer) return;

        if (this.items.length === 0) {
            if (emptyCart) emptyCart.style.display = 'block';
            if (cartSummary) cartSummary.style.display = 'none';
            return;
        }

        if (emptyCart) emptyCart.style.display = 'none';
        if (cartSummary) cartSummary.style.display = 'block';

        cartItemsContainer.innerHTML = this.items.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3 class="cart-item-title">${item.name}</h3>
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="cart.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                    <button class="remove-btn" onclick="cart.removeItem(${item.id})">Remove</button>
                </div>
            </div>
        `).join('');

        this.updateCartSummary();
    }

    updateCartSummary() {
        const subtotal = this.getTotal();
        const shipping = 5.99;
        const total = subtotal + shipping;

        const subtotalEl = document.getElementById('subtotal');
        const totalEl = document.getElementById('total');

        if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
        if (totalEl) totalEl.textContent = `$${total.toFixed(2)}`;
    }

    renderCheckoutItems() {
        const checkoutItems = document.getElementById('checkout-items');
        if (!checkoutItems) return;

        checkoutItems.innerHTML = this.items.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3 class="cart-item-title">${item.name}</h3>
                    <p class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</p>
                </div>
            </div>
        `).join('');

        const subtotal = this.getTotal();
        const shipping = 5.99;
        const total = subtotal + shipping;

        const checkoutSubtotal = document.getElementById('checkout-subtotal');
        const checkoutTotal = document.getElementById('checkout-total');

        if (checkoutSubtotal) checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
        if (checkoutTotal) checkoutTotal.textContent = `$${total.toFixed(2)}`;
    }

    clear() {
        this.items = [];
        this.saveCart();
        this.renderCartItems();
    }
}

// Initialize cart
const cart = new Cart();

// Authentication Management
class AuthManager {
    constructor() {
        this.currentUser = this.loadCurrentUser();
        this.updateAuthUI();
    }

    loadCurrentUser() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }

    saveCurrentUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUser = user;
        this.updateAuthUI();
    }

    logout() {
        localStorage.removeItem('currentUser');
        this.currentUser = null;
        this.updateAuthUI();
        this.showMessage('Logged out successfully', 'success');
    }

    register(userData) {
        // Get existing users or initialize empty array
        const users = JSON.parse(localStorage.getItem('users') || '[]');

        // Check if email already exists
        if (users.find(user => user.email === userData.email)) {
            return { success: false, message: 'Email already registered' };
        }

        // Add new user
        const newUser = {
            id: Date.now().toString(),
            name: userData.name,
            email: userData.email,
            password: userData.password,
            createdAt: new Date().toISOString()
        };

        users.push(newUser);

        // Save users
        localStorage.setItem('users', JSON.stringify(users));

        // Auto login after registration
        this.saveCurrentUser({
            id: newUser.id,
            name: newUser.name,
            email: newUser.email
        });

        return { success: true, message: 'Registration successful' };
    }

    login(email, password) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            this.saveCurrentUser({
                id: user.id,
                name: user.name,
                email: user.email
            });
            return { success: true, message: 'Login successful' };
        } else {
            return { success: false, message: 'Invalid email or password' };
        }
    }

    updateAuthUI() {
        const authLink = document.getElementById('auth-link');
        if (!authLink) return;

        if (this.currentUser) {
            // User is logged in
            authLink.textContent = this.currentUser.name.split(' ')[0]; // First name only
            authLink.href = "#";
            authLink.classList.add('user-profile');

            // Create avatar
            const avatar = document.createElement('div');
            avatar.className = 'user-avatar';
            avatar.textContent = this.currentUser.name.charAt(0).toUpperCase();

            // Remove existing avatar if any
            const existingAvatar = authLink.querySelector('.user-avatar');
            if (existingAvatar) {
                existingAvatar.remove();
            }

            authLink.insertBefore(avatar, authLink.firstChild);

            // Create dropdown if it doesn't exist
            let dropdown = authLink.querySelector('.user-dropdown');
            if (!dropdown) {
                dropdown = document.createElement('div');
                dropdown.className = 'user-dropdown';
                dropdown.innerHTML = `
                    <a href="#"><i class="fas fa-user"></i> Profile</a>
                    <a href="#"><i class="fas fa-shopping-bag"></i> Orders</a>
                    <a href="#"><i class="fas fa-cog"></i> Settings</a>
                    <a href="#" id="logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</a>
                `;
                authLink.appendChild(dropdown);

                // Add event listener for logout
                const logoutBtn = document.getElementById('logout-btn');
                if (logoutBtn) {
                    logoutBtn.addEventListener('click', (e) => {
                        e.preventDefault();
                        this.logout();
                    });
                }

                // Toggle dropdown
                authLink.addEventListener('click', (e) => {
                    e.preventDefault();
                    dropdown.classList.toggle('show');
                });

                // Close dropdown when clicking outside
                document.addEventListener('click', (e) => {
                    if (!authLink.contains(e.target)) {
                        dropdown.classList.remove('show');
                    }
                });
            }
        } else {
            // User is not logged in
            authLink.textContent = 'Login';
            authLink.href = "#";
            authLink.classList.remove('user-profile');

            // Remove avatar and dropdown if exists
            const avatar = authLink.querySelector('.user-avatar');
            if (avatar) {
                avatar.remove();
            }

            const dropdown = authLink.querySelector('.user-dropdown');
            if (dropdown) {
                dropdown.remove();
            }
        }
    }

    showMessage(message, type = 'error') {
        // Remove existing messages
        const existingMessage = document.querySelector('.auth-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create new message
        const messageEl = document.createElement('div');
        messageEl.className = `auth-message ${type === 'success' ? 'success-message' : 'error-message'}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            padding: 12px;
            border-radius: 6px;
            margin-bottom: 1rem;
            text-align: center;
            animation: fadeIn 0.3s ease;
        `;

        if (type === 'success') {
            messageEl.style.background = '#d4edda';
            messageEl.style.color = '#155724';
            messageEl.style.border = '1px solid #c3e6cb';
        } else {
            messageEl.style.background = '#f8d7da';
            messageEl.style.color = '#721c24';
            messageEl.style.border = '1px solid #f5c6cb';
        }

        // Insert message at the top of the active form
        const activeForm = document.querySelector('.auth-form.active');
        if (activeForm) {
            activeForm.insertBefore(messageEl, activeForm.firstChild);
        }

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (messageEl.parentNode) {
                messageEl.remove();
            }
        }, 5000);
    }
}

// Initialize Auth Manager
const authManager = new AuthManager();

// Password Strength Checker
function checkPasswordStrength(password) {
    let strength = 0;

    // Length check
    if (password.length >= 8) strength++;

    // Lowercase check
    if (/[a-z]/.test(password)) strength++;

    // Uppercase check
    if (/[A-Z]/.test(password)) strength++;

    // Number check
    if (/[0-9]/.test(password)) strength++;

    // Special character check
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    // Update strength meter
    const strengthBar = document.querySelector('.strength-bar');
    const strengthValue = document.getElementById('strength-value');

    if (strengthBar && strengthValue) {
        const width = (strength / 5) * 100;
        strengthBar.style.width = `${width}%`;

        if (strength <= 1) {
            strengthBar.style.backgroundColor = '#e74c3c';
            strengthValue.textContent = 'Weak';
        } else if (strength <= 3) {
            strengthBar.style.backgroundColor = '#f39c12';
            strengthValue.textContent = 'Medium';
        } else {
            strengthBar.style.backgroundColor = '#2ecc71';
            strengthValue.textContent = 'Strong';
        }
    }

    return strength;
}

// Form Validation
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    // At least 8 characters, one uppercase, one lowercase, one number
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return passwordRegex.test(password);
}

// Modal Management
function initAuthModal() {
    const modal = document.getElementById('auth-modal');
    const authLink = document.getElementById('auth-link');
    const closeBtn = document.querySelector('.close');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const authForms = document.querySelectorAll('.auth-form');
    const forgotPasswordLink = document.getElementById('forgot-password-link');
    const backToLogin = document.getElementById('back-to-login');

    if (!modal || !authLink) return;

    // Open modal when clicking auth link (only if not logged in)
    authLink.addEventListener('click', (e) => {
        if (!authManager.currentUser) {
            e.preventDefault();
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    });

    // Close modal
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Tab switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;

            // Update active tab
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Show corresponding form
            authForms.forEach(form => {
                form.classList.remove('active');
                if (form.id === `${tab}-form`) {
                    form.classList.add('active');
                }
            });
        });
    });

    // Forgot password link
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', (e) => {
            e.preventDefault();
            authForms.forEach(form => form.classList.remove('active'));
            const forgotForm = document.getElementById('forgot-password-form');
            if (forgotForm) forgotForm.classList.add('active');
        });
    }

    // Back to login
    if (backToLogin) {
        backToLogin.addEventListener('click', (e) => {
            e.preventDefault();
            authForms.forEach(form => form.classList.remove('active'));
            const loginForm = document.getElementById('login-form');
            if (loginForm) loginForm.classList.add('active');

            // Set login tab as active
            tabBtns.forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.tab === 'login') {
                    btn.classList.add('active');
                }
            });
        });
    }

    // Password strength indicator
    const passwordInput = document.getElementById('register-password');
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            checkPasswordStrength(this.value);
        });
    }

    // Form submissions
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const name = document.getElementById('register-name').value.trim();
            const email = document.getElementById('register-email').value.trim();
            const password = document.getElementById('register-password').value;
            const confirmPassword = document.getElementById('register-confirm-password').value;
            const acceptTerms = document.getElementById('accept-terms').checked;

            // Reset errors
            document.querySelectorAll('.error-message').forEach(el => {
                el.textContent = '';
            });

            let isValid = true;

            // Validate name
            if (name.length < 2) {
                const nameError = document.getElementById('register-name-error');
                if (nameError) nameError.textContent = 'Name must be at least 2 characters';
                isValid = false;
            }

            // Validate email
            if (!validateEmail(email)) {
                const emailError = document.getElementById('register-email-error');
                if (emailError) emailError.textContent = 'Please enter a valid email address';
                isValid = false;
            }

            // Validate password
            if (!validatePassword(password)) {
                const passwordError = document.getElementById('register-password-error');
                if (passwordError) passwordError.textContent = 'Password must be at least 8 characters with uppercase, lowercase, and number';
                isValid = false;
            }

            // Validate password confirmation
            if (password !== confirmPassword) {
                const confirmError = document.getElementById('register-confirm-password-error');
                if (confirmError) confirmError.textContent = 'Passwords do not match';
                isValid = false;
            }

            // Validate terms
            if (!acceptTerms) {
                const termsError = document.getElementById('terms-error');
                if (termsError) termsError.textContent = 'You must accept the terms and conditions';
                isValid = false;
            }

            if (isValid) {
                // Register user
                const result = authManager.register({
                    name,
                    email,
                    password
                });

                if (result.success) {
                    authManager.showMessage(result.message, 'success');
                    setTimeout(() => {
                        modal.style.display = 'none';
                        document.body.style.overflow = 'auto';
                    }, 1500);
                } else {
                    authManager.showMessage(result.message, 'error');
                }
            }
        });
    }

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value;

            // Reset errors
            const emailError = document.getElementById('login-email-error');
            const passwordError = document.getElementById('login-password-error');

            if (emailError) emailError.textContent = '';
            if (passwordError) passwordError.textContent = '';

            let isValid = true;

            // Validate email
            if (!validateEmail(email)) {
                if (emailError) emailError.textContent = 'Please enter a valid email address';
                isValid = false;
            }

            // Validate password
            if (password.length === 0) {
                if (passwordError) passwordError.textContent = 'Please enter your password';
                isValid = false;
            }

            if (isValid) {
                // Login user
                const result = authManager.login(email, password);

                if (result.success) {
                    authManager.showMessage(result.message, 'success');
                    setTimeout(() => {
                        modal.style.display = 'none';
                        document.body.style.overflow = 'auto';
                    }, 1500);
                } else {
                    authManager.showMessage(result.message, 'error');
                }
            }
        });
    }

    const forgotPasswordForm = document.getElementById('forgot-password-form');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('forgot-email').value.trim();

            // Reset error
            const emailError = document.getElementById('forgot-email-error');
            if (emailError) emailError.textContent = '';

            if (!validateEmail(email)) {
                if (emailError) emailError.textContent = 'Please enter a valid email address';
                return;
            }

            // In a real application, you would send a reset email here
            authManager.showMessage('Password reset link has been sent to your email', 'success');

            // Reset form
            this.reset();

            // Return to login after 3 seconds
            setTimeout(() => {
                authForms.forEach(form => form.classList.remove('active'));
                const loginForm = document.getElementById('login-form');
                if (loginForm) loginForm.classList.add('active');

                // Set login tab as active
                tabBtns.forEach(btn => {
                    btn.classList.remove('active');
                    if (btn.dataset.tab === 'login') {
                        btn.classList.add('active');
                    }
                });
            }, 3000);
        });
    }
}

// Product Rendering
function renderProducts(productsToRender, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = productsToRender.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <button class="btn btn-primary" onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `).join('');
}

// Add to cart function
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        cart.addItem(product);
    }
}

// Filter and Sort Functions
function filterProducts() {
    const categoryFilter = document.getElementById('category-filter');
    const sortBy = document.getElementById('sort-by');

    if (!categoryFilter || !sortBy) return products;

    let filtered = products;

    // Filter by category
    if (categoryFilter.value !== 'all') {
        filtered = filtered.filter(product => product.category === categoryFilter.value);
    }

    // Sort products
    switch (sortBy.value) {
        case 'price-low':
            filtered.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filtered.sort((a, b) => b.price - a.price);
            break;
        case 'name':
            filtered.sort((a, b) => a.name.localeCompare(b.name));
            break;
    }

    return filtered;
}

// Page Initialization
function initHomePage() {
    const featuredProducts = products.filter(product => product.featured);
    renderProducts(featuredProducts, 'featured-products');

    // Category click handlers
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            window.location.href = `products.html?category=${category}`;
        });
    });
}

function initProductsPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');

    const categoryFilter = document.getElementById('category-filter');
    if (category && categoryFilter) {
        categoryFilter.value = category;
    }

    const filteredProducts = filterProducts();
    renderProducts(filteredProducts, 'all-products');

    // Add event listeners for filters
    if (categoryFilter) {
        categoryFilter.addEventListener('change', () => {
            const filtered = filterProducts();
            renderProducts(filtered, 'all-products');
        });
    }

    const sortBy = document.getElementById('sort-by');
    if (sortBy) {
        sortBy.addEventListener('change', () => {
            const filtered = filterProducts();
            renderProducts(filtered, 'all-products');
        });
    }
}

function initCartPage() {
    cart.renderCartItems();
}

function initCheckoutPage() {
    cart.renderCheckoutItems();

    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            processOrder();
        });
    }
}

// Order Processing
function processOrder() {
    if (cart.items.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    // In a real application, you would send this data to a server
    const orderData = {
        items: cart.items,
        total: cart.getTotal() + 5.99,
        timestamp: new Date().toISOString()
    };

    // Save order to localStorage (simulating database)
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(orderData);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Clear cart and show success message
    cart.clear();

    alert('Order placed successfully! Thank you for your purchase.');
    window.location.href = 'index.html';
}

function proceedToCheckout() {
    if (cart.items.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    window.location.href = 'checkout.html';
}

// Mobile Menu Toggle
function initMobileMenu() {
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
}

// Update the DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop();

    switch (currentPage) {
        case 'index.html':
        case '':
            initHomePage();
            break;
        case 'products.html':
            initProductsPage();
            break;
        case 'cart.html':
            initCartPage();
            break;
        case 'checkout.html':
            initCheckoutPage();
            break;
    }

    // Update cart count on all pages
    cart.updateCartCount();

    // Initialize authentication modal
    initAuthModal();

    // Initialize mobile menu
    initMobileMenu();
});

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
`;
document.head.appendChild(style);