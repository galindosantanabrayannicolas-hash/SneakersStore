
// ===================================
// PRODUCTOS DE LA TIENDA
// ===================================

const products = [
    {
        id: 1,
        name: "Air Jordan 1 Retro High",
        brand: "Jordan",
        price: 850000,
        image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600",
        sizes: [38, 39, 40, 41, 42, 43]
    },
    {
        id: 2,
        name: "Nike Dunk Low Panda",
        brand: "Nike",
        price: 620000,
        image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600",
        sizes: [37, 38, 39, 40, 41, 42]
    },
    {
        id: 3,
        name: "Air Jordan 4 Retro",
        brand: "Jordan",
        price: 980000,
        image: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?w=600",
        sizes: [38, 39, 40, 41, 42, 43]
    },
    {
        id: 4,
        name: "Nike Air Max 90",
        brand: "Nike",
        price: 580000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
        sizes: [37, 38, 39, 40, 41, 42]
    },
    {
        id: 5,
        name: "Adidas Forum Low",
        brand: "Adidas",
        price: 490000,
        image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600",
        sizes: [38, 39, 40, 41, 42, 43]
    },
    {
        id: 6,
        name: "Air Jordan 1 Low",
        brand: "Jordan",
        price: 650000,
        image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600",
        sizes: [38, 39, 40, 41, 42, 43]
    },
    {
        id: 7,
        name: "Nike Air Force 1",
        brand: "Nike",
        price: 550000,
        image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600",
        sizes: [37, 38, 39, 40, 41, 42]
    },
    {
        id: 8,
        name: "Adidas Superstar",
        brand: "Adidas",
        price: 430000,
        image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600",
        sizes: [38, 39, 40, 41, 42, 43]
    }
];

// ===================================
// VARIABLES
// ===================================

let cart = (JSON.parse(localStorage.getItem("sneakerCart")) || [])
    .map(item => ({
        ...item,
        size: item.size || 40
    }));

const productsContainer = document.getElementById("products-container");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const searchInput = document.getElementById("search");
const brandFilter = document.getElementById("brand-filter");

// ===================================
// FORMATO DE PRECIOS
// ===================================

function formatPrice(price) {
    return "$" + price.toLocaleString("es-CO");
}

// ===================================
// NOTIFICACIONES
// ===================================

let toastTimer;

function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}

// ===================================
// MOSTRAR PRODUCTOS
// ===================================

function displayProducts(list) {
    productsContainer.innerHTML = "";

    if (list.length === 0) {
        productsContainer.textContent =
            "No encontramos sneakers con esa búsqueda.";
        return;
    }

    list.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;
        image.loading = "lazy";

        const info = document.createElement("div");
        info.className = "product-info";

        const brand = document.createElement("small");
        brand.textContent = product.brand.toUpperCase();

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");
        price.className = "product-price";
        price.textContent = formatPrice(product.price);

        const sizeSelect = document.createElement("select");
        sizeSelect.className = "size-select";
        sizeSelect.setAttribute("aria-label", "Seleccionar talla");

        const defaultOption = document.createElement("option");
        defaultOption.value = "";
        defaultOption.textContent = "Selecciona una talla";
        sizeSelect.appendChild(defaultOption);

        product.sizes.forEach(size => {
            const option = document.createElement("option");
            option.value = size;
            option.textContent = "Talla " + size;
            sizeSelect.appendChild(option);
        });

        const button = document.createElement("button");
        button.className = "add-button";
        button.textContent = "AGREGAR AL CARRITO";

        button.addEventListener("click", () => {
            if (!sizeSelect.value) {
                showToast("Por favor, selecciona una talla.");
                return;
            }

            addToCart(product.id, Number(sizeSelect.value));
        });

        info.append(
            brand,
            name,
            price,
            sizeSelect,
            button
        );

        card.append(image, info);
        productsContainer.appendChild(card);
    });
}

// ===================================
// BUSCADOR Y FILTROS
// ===================================

function filterProducts() {
    const searchText = searchInput.value.toLowerCase();
    const selectedBrand = brandFilter.value;

    const filtered = products.filter(product => {
        const matchesName =
            product.name.toLowerCase().includes(searchText);

        const matchesBrand =
            selectedBrand === "Todos" ||
            product.brand === selectedBrand;

        return matchesName && matchesBrand;
    });

    displayProducts(filtered);
}

searchInput.addEventListener("input", filterProducts);
brandFilter.addEventListener("change", filterProducts);

// ===================================
// AGREGAR PRODUCTO Y TALLA
// ===================================

function addToCart(productId, size) {
    const product = products.find(item => item.id === productId);

    if (!product || !product.sizes.includes(size)) return;

    const existingProduct = cart.find(item =>
        item.id === productId && item.size === size
    );

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            size: size,
            quantity: 1
        });
    }

    renderCart();
    toggleCart(true);

    showToast("¡Sneaker agregado correctamente!");
}

// ===================================
// GUARDAR CARRITO
// ===================================

function saveCart() {
    localStorage.setItem("sneakerCart", JSON.stringify(cart));
}

// ===================================
// MOSTRAR CARRITO
// ===================================

function renderCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Tu carrito está vacío.</p>';
    }

    let total = 0;
    let totalQuantity = 0;

    cart.forEach(product => {
        total += product.price * product.quantity;
        totalQuantity += product.quantity;

        const item = document.createElement("div");
        item.className = "cart-item";

        const image = document.createElement("img");
        image.src = product.image;
        image.alt = product.name;

        const info = document.createElement("div");
        info.className = "cart-item-info";

        const name = document.createElement("h4");
        name.textContent = product.name;

        const size = document.createElement("p");
        size.className = "cart-size";
        size.textContent = "Talla: " + product.size;

        const price = document.createElement("p");
        price.textContent = formatPrice(product.price);

        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const decrease = document.createElement("button");
        decrease.textContent = "−";
        decrease.addEventListener("click", () =>
            changeQuantity(product.id, product.size, -1)
        );

        const quantity = document.createElement("span");
        quantity.textContent = product.quantity;

        const increase = document.createElement("button");
        increase.textContent = "+";
        increase.addEventListener("click", () =>
            changeQuantity(product.id, product.size, 1)
        );

        const remove = document.createElement("button");
        remove.className = "remove-button";
        remove.textContent = "Eliminar";

        remove.addEventListener("click", () =>
            removeFromCart(product.id, product.size)
        );

        controls.append(decrease, quantity, increase);
        info.append(name, size, price, controls);
        item.append(image, info, remove);

        cartItems.appendChild(item);
    });

    cartCount.textContent = totalQuantity;
    cartTotal.textContent = formatPrice(total);

    saveCart();
}

// ===================================
// CAMBIAR CANTIDAD
// ===================================

function changeQuantity(productId, size, amount) {
    const product = cart.find(item =>
        item.id === productId && item.size === size
    );

    if (!product) return;

    product.quantity += amount;

    if (product.quantity <= 0) {
        removeFromCart(productId, size);
        return;
    }

    renderCart();
}

// ===================================
// ELIMINAR PRODUCTO
// ===================================

function removeFromCart(productId, size) {
    cart = cart.filter(item =>
        !(item.id === productId && item.size === size)
    );

    renderCart();
    showToast("Producto eliminado del carrito.");
}

// ===================================
// ABRIR Y CERRAR CARRITO
// ===================================

function toggleCart(forceOpen = null) {
    const panel = document.getElementById("cart-panel");
    const overlay = document.getElementById("cart-overlay");

    const shouldOpen = forceOpen === null
        ? !panel.classList.contains("active")
        : forceOpen;

    panel.classList.toggle("active", shouldOpen);
    overlay.classList.toggle("active", shouldOpen);
}

// ===================================
// FINALIZAR PEDIDO
// ===================================

function checkout() {
    if (cart.length === 0) {
        showToast("Tu carrito está vacío.");
        return;
    }

    const total = cart.reduce(
        (sum, product) =>
            sum + product.price * product.quantity,
        0
    );

    const order = cart.map(product =>
        `${product.name} | Talla ${product.size} | Cantidad: ${product.quantity}`
    ).join("\n");

    alert(
        "RESUMEN DE TU PEDIDO\n\n" +
        order +
        "\n\nTOTAL: " + formatPrice(total) +
        "\n\nEsta es una demostración. No se ha realizado ningún pago."
    );
}

// ===================================
// INICIAR TIENDA
// ===================================

displayProducts(products);
renderCart();
