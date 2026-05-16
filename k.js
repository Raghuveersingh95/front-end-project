<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Flipkart Clone | Fully Functional</title>
    <!-- Google Fonts for Flipkart look -->
    <link href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">
    
    <style>
        /* CSS YAHI PAR HAI */
        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Roboto', sans-serif; }
        body { background-color: #f1f3f6; }

        /* Header */
        .main-header { background: #2874f0; color: white; padding: 12px 0; position: sticky; top: 0; z-index: 1000; }
        .header-content { width: 85%; margin: auto; display: flex; align-items: center; justify-content: space-between; }
        .logo { cursor: pointer; }
        .search-container input { width: 450px; padding: 10px 15px; border: none; border-radius: 2px; outline: none; font-size: 14px; }
        .top-nav { display: flex; align-items: center; gap: 30px; }
        .login-btn { background: white; color: #2874f0; border: 1px solid white; padding: 6px 40px; font-weight: bold; cursor: pointer; border-radius: 2px; }
        .cart-link { font-weight: 500; cursor: pointer; }
        #cart-count { background: #ff6161; padding: 2px 6px; border-radius: 50%; font-size: 12px; }

        /* Category Nav */
        .category-nav { background: white; display: flex; justify-content: center; gap: 50px; padding: 15px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .category-nav div { cursor: pointer; font-weight: 500; color: #212121; transition: 0.3s; }
        .category-nav div:hover { color: #2874f0; }

        /* Main Content */
        .content-wrapper { width: 85%; margin: 25px auto; }
        .section-title { margin-bottom: 20px; font-size: 22px; color: #212121; }
        .product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 15px; }

        /* Product Card */
        .product-card { background: white; padding: 20px; text-align: center; border-radius: 4px; transition: 0.3s; cursor: pointer; border: 1px solid #f0f0f0; }
        .product-card:hover { box-shadow: 0 5px 15px rgba(0,0,0,0.1); }
        .product-card img { height: 180px; max-width: 100%; object-fit: contain; margin-bottom: 15px; }
        .product-card h3 { font-size: 15px; margin-bottom: 8px; color: #212121; height: 40px; overflow: hidden; }
        .product-card p { color: #388e3c; font-weight: bold; font-size: 16px; margin-bottom: 12px; }
        .add-btn { background: #ff9f00; border: none; color: white; padding: 10px 20px; border-radius: 2px; cursor: pointer; font-weight: 500; width: 100%; }
        .add-btn:hover { background: #f39700; }

        /* Modal Styles */
        .modal { display: none; position: fixed; z-index: 2000; left: 0; top: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.6); }
        .modal-content { background: white; margin: 5% auto; width: 400px; border-radius: 4px; position: relative; overflow: hidden; }
        .close { position: absolute; right: 15px; top: 10px; font-size: 25px; cursor: pointer; color: #666; }
        
        /* Cart Modal Specific */
        .cart-box { padding: 20px; }
        .cart-item { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; border-bottom: 1px solid #eee; }
        .remove-btn { background: #fb641b; color: white; border: none; padding: 4px 8px; cursor: pointer; font-size: 12px; border-radius: 2px; }
        .total-price { margin-top: 15px; font-size: 18px; font-weight: bold; text-align: right; }
    </style>
</head>
<body>

    <!-- Header -->
    <header class="main-header">
        <div class="header-content">
            <div class="logo" onclick="location.reload()">
                <img src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/flipkart-plus_8d85f4.png" width="75" alt="Flipkart">
            </div>

            <div class="search-container">
                <input type="text" id="searchInput" placeholder="Search for products, brands and more" onkeyup="searchProduct()">
            </div>

            <nav class="top-nav">
                <button class="login-btn" onclick="openLogin()">Login</button>
                <div class="cart-link" onclick="openCart()">🛒 Cart <span id="cart-count">0</span></div>
            </nav>
        </div>
    </header>

    <!-- Category Nav (Ab Ye Clickable Hai) -->
    <nav class="category-nav">
        <div onclick="filterCategory('Mobile')">Mobiles</div>
        <div onclick="filterCategory('Laptop')">Laptops</div>
        <div onclick="filterCategory('Fashion')">Fashion</div>
        <div onclick="filterCategory('Electronics')">Electronics</div>
        <div onclick="filterCategory('Home')">Home</div>
    </nav>

    <!-- Main Content -->
    <main class="content-wrapper">
        <h2 class="section-title" id="display-title">Trending Offers</h2>
        <div class="product-grid" id="product-grid">
            <!-- JS will load products here -->
        </div>
    </main>

    <!-- LOGIN MODAL -->
    <div id="loginModal" class="modal">
        <div class="modal-content">
            <span class="close" onclick="closeLogin()">&times;</span>
            <div style="padding: 30px;">
                <h2 style="margin-bottom: 15px; color: #2874f0;">Login</h2>
                <input type="text" placeholder="Email/Mobile" style="width:100%; padding:10px; margin-bottom:10px; border:1px solid #ccc;">
                <input type="password" placeholder="Password" style="width:100%; padding:10px; margin-bottom:20px; border:1px solid #ccc;">
                <button class="add-btn" style="background:#fb641b">Login</button>
            </div>
        </div>
    </div>

    <!-- CART MODAL -->
    <div id="cartModal" class="modal">
        <div class="modal-content" style="width: 500px;">
            <span class="close" onclick="closeCart()">&times;</span>
            <div class="cart-box">
                <h2 style="margin-bottom: 15px; border-bottom: 2px solid #2874f0; padding-bottom: 10px;">My Cart</h2>
                <div id="cart-items-list">
                    <!-- Items appear here -->
                </div>
                <div class="total-price" id="cart-total-price">Total: ₹0</div>
                <button class="add-btn" style="margin-top:20px;">Checkout</button>
            </div>
        </div>
    </div>

    <script>
        // JS BHI YAHI PAR HAI
        const products = [
            { id: 1, name: "Bose SoundLink Wireless Speaker", price: 15900, category: "Electronics", image: "https://m.media-amazon.com/images/I/71uS728-EKL._AC_SL1500_.jpg" },
            { id: 2, name: "Nike Air Jordan 1 Retro High", price: 11495, category: "Fashion", image: "https://m.media-amazon.com/images/I/61Vv58t1q6L._AC_UY1000_.jpg" },
            { id: 3, name: "Dyson V15 Detect Cordless Vacuum", price: 65900, category: "Home", image: "https://m.media-amazon.com/images/I/51vI67Q3k7L._SL1000_.jpg" },
            { id: 4, name: "Kindle Paperwhite (16 GB)", price: 13999, category: "Electronics", image: "https://m.media-amazon.com/images/I/517m7mC0n8L._AC_SL1000_.jpg" },
            { id: 5, name: "GoPro HERO 12 Black Bundle", price: 45000, category: "Electronics", image: "https://m.media-amazon.com/images/I/61S8Uo8T0tL._AC_SL1500_.jpg" },
            { id: 6, name: "Apple iPhone 15 (128 GB) Blue", price: 71290, category: "Mobile", image: "https://m.media-amazon.com/images/I/71xb2xkN5qL._AC_SL1500_.jpg" },
            { id: 7, name: "Dell XPS 13 Laptop", price: 110000, category: "Laptop", image: "https://m.media-amazon.com/images/I/61+9E-z199L._AC_SL1000_.jpg" },
            { id: 8, name: "Samsung Galaxy S24 Ultra", price: 129999, category: "Mobile", image: "https://m.media-amazon.com/images/I/71R3L4m9bBL._AC_SL1500_.jpg" },
            { id: 9, name: "MacBook Air M2 Chip", price: 99900, category: "Laptop", image: "https://m.media-amazon.com/images/I/719C6bJv8jL._AC_SL1500_.jpg" },
            { id: 10, name: "Levi's Men's Trucker Jacket", price: 3499, category: "Fashion", image: "https://m.media-amazon.com/images/I/81uF+2E09DL._AC_UX679_.jpg" }
        ];

        let cart = [];

        // Products dikhane ke liye function
        function displayProducts(items) {
            const grid = document.getElementById('product-grid');
            grid.innerHTML = items.map(p => `
                <div class="product-card">
                    <img src="${p.image}" alt="${p.name}">
                    <h3>${p.name}</h3>
                    <p>₹${p.price.toLocaleString()}</p>
                    <button class="add-btn" onclick="addToCart(${p.id})">Add to Cart</button>
                </div>
            `).join('');
        }

        // Cart me add karne ke liye
        function addToCart(id) {
            const product = products.find(p => p.id === id);
            cart.push(product);
            document.getElementById('cart-count').innerText = cart.length;
            alert(product.name + " added to cart!");
        }

        // Category Filter logic
        function filterCategory(cat) {
            document.getElementById('display-title').innerText = cat + " Section";
            const filtered = products.filter(p => p.category === cat);
            displayProducts(filtered);
        }

        // Cart Modal logic (Open/Close/Remove)
        function openCart() {
            const cartList = document.getElementById('cart-items-list');
            const cartTotal = document.getElementById('cart-total-price');
            document.getElementById('cartModal').style.display = 'block';

            if (cart.length === 0) {
                cartList.innerHTML = "<p style='text-align:center; padding:20px;'>Oops! Your cart is empty.</p>";
                cartTotal.innerText = "Total: ₹0";
                return;
            }

            let total = 0;
            cartList.innerHTML = cart.map((item, index) => {
                total += item.price;
                return `
                    <div class="cart-item">
                        <span><strong>${item.name}</strong><br><small>₹${item.price.toLocaleString()}</small></span>
                        <button class="remove-btn" onclick="removeFromCart(${index})">Remove</button>
                    </div>
                `;
            }).join('');
            cartTotal.innerText = "Total: ₹" + total.toLocaleString();
        }

        function removeFromCart(index) {
            cart.splice(index, 1);
            document.getElementById('cart-count').innerText = cart.length;
            openCart(); // UI refresh
        }

        // Search Filter
        function searchProduct() {
            const query = document.getElementById('searchInput').value.toLowerCase();
            const filtered = products.filter(p => p.name.toLowerCase().includes(query));
            displayProducts(filtered);
        }

        function closeCart() { document.getElementById('cartModal').style.display = 'none'; }
        function openLogin() { document.getElementById('loginModal').style.display = 'block'; }
        function closeLogin() { document.getElementById('loginModal').style.display = 'none'; }

        // Initial Load
        window.onload = () => displayProducts(products);
    </script>
</body>
</html>