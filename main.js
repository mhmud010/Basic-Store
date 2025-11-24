let cart = JSON.parse(localStorage.getItem('SHOPLY_CART')) || [];
let USERS = {
    "mahmoud": "12345",
    "admin": "admin"
};

let elements = {
    basketBtn: document.getElementById("basketbtn"),
    shopingBasket: document.getElementById("shoping-basket"),
    overlay: document.getElementById("overlay"),
    closeBasket: document.getElementById("close-basket"),
    userBtn: document.getElementById("userbtn"),
    accBox: document.getElementById("account-box"),
    closeAcc: document.getElementById("close-acc"),
    loginBtn: document.getElementById("login-btn"),
    signupBtn: document.getElementById("signup-btn"),
    loginForm: document.getElementById("login-form"),
    signupForm: document.getElementById("signup-form"),
    itemList: document.getElementById("item-list"),
    totalPriceEl: document.getElementById("cart-total-price"),
    moneyEl: document.getElementById("money"),
    cartCountEl: document.getElementById("cart-count"),
    menuBtn: document.getElementById("open-menu-btn"),
    closeMenuBtn: document.getElementById("close-menu-btn"),
    navMenu: document.getElementById("nav-menu"),
    addToCartBtns: document.querySelectorAll(".add-to-cart"),
    loginSubmit: document.getElementById("login")
};

AOS.init({
    duration: 800,
    offset: 100,
    once: true
});

elements.basketBtn.addEventListener("click", toggleBasket);
elements.closeBasket.addEventListener("click", toggleBasket);
elements.overlay.addEventListener("click", closeAllModals);

elements.userBtn.addEventListener("click", () => {
    elements.accBox.classList.add("active");
    elements.overlay.classList.add("active");
});

elements.closeAcc.addEventListener("click", closeAllModals);

elements.loginBtn.addEventListener("click", () => switchAuthTab('login'));
elements.signupBtn.addEventListener("click", () => switchAuthTab('signup'));

elements.menuBtn.addEventListener("click", () => {
    elements.navMenu.classList.add("active");
});

elements.closeMenuBtn.addEventListener("click", () => {
    elements.navMenu.classList.remove("active");
    elements.overlay.classList.remove("active");
});

elements.loginSubmit.addEventListener("click", handleLogin);

elements.addToCartBtns.forEach(btn => {
    btn.addEventListener("click", function() {
        let product = {
            id: this.dataset.id,
            name: this.dataset.name,
            price: parseFloat(this.dataset.price),
            img: this.dataset.img,
            qty: 1
        };
        addToCart(product);
    });
});

elements.itemList.addEventListener("click", (e) => {
    let id = e.target.closest("[data-id]")?.dataset.id;
    if (!id) return;

    if (e.target.closest(".increase")) {
        updateQuantity(id, 1);
    } else if (e.target.closest(".decrease")) {
        updateQuantity(id, -1);
    } else if (e.target.closest(".delete-item")) {
        removeFromCart(id);
    }
});

function toggleBasket() {
    elements.shopingBasket.classList.toggle("active");
    elements.overlay.classList.toggle("active");
}

function closeAllModals() {
    elements.shopingBasket.classList.remove("active");
    elements.accBox.classList.remove("active");
    elements.navMenu.classList.remove("active");
    elements.overlay.classList.remove("active");
}

function switchAuthTab(type) {
    if (type === 'login') {
        elements.signupForm.classList.remove("active-form");
        elements.loginForm.classList.add("active-form");
        elements.loginBtn.classList.add("active");
        elements.signupBtn.classList.remove("active");
    } else {
        elements.loginForm.classList.remove("active-form");
        elements.signupForm.classList.add("active-form");
        elements.signupBtn.classList.add("active");
        elements.loginBtn.classList.remove("active");
    }
}

function handleLogin(e) {
    e.preventDefault();
    let username = document.getElementById("user-name").value;
    let password = document.getElementById("pass-word").value;

    if (USERS[username] && USERS[username] === password) {
        Swal.fire({
            icon: 'success',
            title: 'Welcome back!',
            text: `Logged in as ${username}`,
            timer: 2000,
            showConfirmButton: false
        });
        closeAllModals();
    } else {
        Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Invalid username or password',
        });
    }
}

function addToCart(product) {
    let existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.qty++;
        Swal.fire({
            icon: 'success',
            title: 'Updated!',
            text: 'Item quantity increased',
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 1500
        });
    } else {
        cart.push(product);
        Swal.fire({
            icon: 'success',
            title: 'Added!',
            text: 'Item added to cart',
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 1500
        });
    }

    updateCartUI();
    saveCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartUI();
    saveCart();
}

function updateQuantity(id, change) {
    let item = cart.find(item => item.id === id);
    if (!item) return;

    item.qty += change;

    if (item.qty <= 0) {
        removeFromCart(id);
    } else {
        updateCartUI();
        saveCart();
    }
}

function updateCartUI() {
    elements.itemList.innerHTML = "";
    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.qty;
        count += item.qty;

        let itemEl = document.createElement("div");
        itemEl.classList.add("item");
        itemEl.innerHTML = `
            <div class="item-image">
                <img src="${item.img}" alt="${item.name}">
            </div>
            <div class="item-details">
                <div class="item-data">
                    <h3>${item.name}</h3>
                    <span class="item-price">$${item.price.toFixed(2)}</span>
                    <div class="item-quantity">
                        <button class="decrease" data-id="${item.id}">-</button>
                        <span>${item.qty}</span>
                        <button class="increase" data-id="${item.id}">+</button>
                    </div>
                </div>
            </div>
            <div class="delete-item" data-id="${item.id}">
                <i class="fa-solid fa-trash"></i>
            </div>
        `;
        elements.itemList.appendChild(itemEl);
    });

    let formattedTotal = `$${total.toFixed(2)}`;
    elements.totalPriceEl.textContent = formattedTotal;
    elements.moneyEl.textContent = formattedTotal;
    elements.cartCountEl.textContent = count;
}

function saveCart() {
    localStorage.setItem('SHOPLY_CART', JSON.stringify(cart));
}

updateCartUI();