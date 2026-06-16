document.addEventListener('DOMContentLoaded', () => {

    const navLinks = document.querySelectorAll('nav ul li a');

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    const carouselBtns = document.querySelectorAll('.carousel-controls .btn-icon');
    const reviewText = document.querySelector('.review-text');

    const reviews = [
        "TasteHub is the best. Besides the many delicious meals, the service is also very good, especially very fast delivery. I highly recommend TasteHub to you.",
        "I love the variety of food options available. The delivery is always on time, and the food arrives hot and fresh. Five stars!",
        "Amazing experience. The app is so easy to use, and customer support is very responsive. Will definitely order again."
    ];

    let currentReviewIndex = 0;

    if (carouselBtns.length === 2 && reviewText) {

        carouselBtns[0].addEventListener('click', () => {
            currentReviewIndex = (currentReviewIndex - 1 + reviews.length) % reviews.length;
            updateReview();
        });

        carouselBtns[1].addEventListener('click', () => {
            currentReviewIndex = (currentReviewIndex + 1) % reviews.length;
            updateReview();
        });
    }

    function updateReview() {
        reviewText.style.opacity = 0;
        setTimeout(() => {
            reviewText.textContent = reviews[currentReviewIndex];
            reviewText.style.opacity = 1;
        }, 300);
    }

    if (reviewText) {
        reviewText.style.transition = 'opacity 0.3s ease';
    }

    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.menu-card');
            const title = card.querySelector('h3').textContent;
            const priceText = card.querySelector('.price').textContent;
            const price = parseFloat(priceText.replace(/Rs\.?\s*/i, '').replace(/,/g, ''));
            const img = card.querySelector('img').getAttribute('src');

            const cart = window.getCart();
            const existingItem = cart.find(item => item.title === title);

            if (existingItem) {
                existingItem.qty += 1;
            } else {
                cart.push({ title, price, img, qty: 1 });
            }

            window.saveCart(cart);

            const originalText = btn.textContent;
            btn.textContent = 'Added!';
            btn.style.backgroundColor = '#4CAF50'; 
            btn.style.boxShadow = '0 4px 15px rgba(76, 175, 80, 0.3)';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = ''; 
                btn.style.boxShadow = ''; 
            }, 1500);
        });
    });
});

window.getCart = function() {
    const cart = localStorage.getItem('tastehub_cart');
    return cart ? JSON.parse(cart) : [];
};

window.saveCart = function(cart) {
    localStorage.setItem('tastehub_cart', JSON.stringify(cart));
    window.updateCartBadge();
};

window.updateCartBadge = function() {
    const cart = window.getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const badges = document.querySelectorAll('#cart-badge');
    badges.forEach(badge => {
        badge.textContent = totalItems;
    });
};

document.addEventListener('DOMContentLoaded', () => {
    window.updateCartBadge();
});


document.addEventListener('DOMContentLoaded', () => {
    const filterCards = document.querySelectorAll('.filter-card');
    const menuItems = document.querySelectorAll('.menu-item');

    if (filterCards.length > 0) {
        filterCards.forEach(card => {
            card.addEventListener('click', () => {
                filterCards.forEach(b => b.classList.remove('active'));
                card.classList.add('active');

                const filterValue = card.getAttribute('data-filter');

                menuItems.forEach(item => {
                    if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                        item.classList.remove('hide');
                    } else {
                        item.classList.add('hide');
                    }
                });
            });
        });

        const initialActiveCard = document.querySelector('.filter-card.active');
        if (initialActiveCard) {
            initialActiveCard.click();
        }
    }
});
