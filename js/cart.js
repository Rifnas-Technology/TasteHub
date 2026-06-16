document.addEventListener('DOMContentLoaded', () => {
    const cartItemsContainer = document.querySelector('.cart-items');
    const subtotalEl = document.getElementById('subtotal');
    const totalEl = document.getElementById('total');

    const deliveryFee = 200.00;

    const formatPrice = (num) => 'Rs. ' + num.toFixed(2);

    const renderCart = () => {
        const cart = window.getCart ? window.getCart() : [];
        
        if (!cartItemsContainer) return;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <h3>Your cart is empty</h3>
                    <p>Looks like you haven't added anything to your cart yet.</p>
                    <a href="menu.html" class="btn btn-primary">Browse Menu</a>
                </div>
            `;
            
            if(subtotalEl) subtotalEl.textContent = 'Rs. 0.00';
            if(totalEl) totalEl.textContent = 'Rs. 0.00';

            const checkoutBtn = document.querySelector('.checkout-btn');
            if(checkoutBtn) {
                checkoutBtn.disabled = true;
                checkoutBtn.style.opacity = '0.5';
                checkoutBtn.style.cursor = 'not-allowed';
            }
            return;
        }

        let html = '';
        let subtotal = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.qty;
            subtotal += itemTotal;

            html += `
                <div class="cart-item" data-index="${index}">
                    <img src="${item.img}" alt="${item.title}">
                    <div class="item-details">
                        <h4>${item.title}</h4>
                        <p class="item-price">${formatPrice(item.price)}</p>
                    </div>
                    <div class="item-quantity">
                        <button class="qty-btn minus">-</button>
                        <input type="text" value="${item.qty}" readonly>
                        <button class="qty-btn plus">+</button>
                    </div>
                    <div class="item-total">${formatPrice(itemTotal)}</div>
                    <button class="remove-btn"><i class="fas fa-trash"></i></button>
                </div>
            `;
        });

        cartItemsContainer.innerHTML = html;

        const total = subtotal + deliveryFee;

        if(subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
        if(totalEl) totalEl.textContent = formatPrice(total);
        
        const checkoutBtn = document.querySelector('.checkout-btn');
        if(checkoutBtn) {
            checkoutBtn.disabled = false;
            checkoutBtn.style.opacity = '1';
            checkoutBtn.style.cursor = 'pointer';
        }
    };

    if (cartItemsContainer) {
        cartItemsContainer.addEventListener('click', (e) => {
            const cart = window.getCart ? window.getCart() : [];

            if (e.target.closest('.remove-btn')) {
                const itemEl = e.target.closest('.cart-item');
                const index = parseInt(itemEl.getAttribute('data-index'));
                
                itemEl.style.transform = 'scale(0.9)';
                itemEl.style.opacity = '0';

                setTimeout(() => {
                    cart.splice(index, 1);
                    if(window.saveCart) window.saveCart(cart);
                    renderCart();
                }, 300);
            }

            if (e.target.classList.contains('plus')) {
                const itemEl = e.target.closest('.cart-item');
                const index = parseInt(itemEl.getAttribute('data-index'));
                cart[index].qty += 1;
                if(window.saveCart) window.saveCart(cart);
                renderCart();
            }

            if (e.target.classList.contains('minus')) {
                const itemEl = e.target.closest('.cart-item');
                const index = parseInt(itemEl.getAttribute('data-index'));
                if (cart[index].qty > 1) {
                    cart[index].qty -= 1;
                    if(window.saveCart) window.saveCart(cart);
                    renderCart();
                }
            }
        });
    }

    const checkoutBtn = document.querySelector('.checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (!checkoutBtn.disabled) {
                if (window.saveCart) {
                    window.saveCart([]);
                }
                window.location.href = 'success.html';
            }
        });
    }

    renderCart();
});
