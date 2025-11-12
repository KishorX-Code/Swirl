document.addEventListener('DOMContentLoaded', function() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartMessage = document.getElementById('cart-message');
    const cartBadge = document.getElementById('cart-badge');

    function updateCartBadge() {
        const cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
        cartBadge.textContent = cartItems.length;


        cartBadge.style.display = cartItems.length > 0 ? 'inline-block' : 'none';
    }

    function addToCart(item) {
        let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
        cartItems.push(item);
        localStorage.setItem('cartItems', JSON.stringify(cartItems));

        
        cartMessage.textContent = `${item.name} has been added to the cart!`;
        setTimeout(() => cartMessage.textContent = '', 2000);

        
        updateCartBadge();
    }

    addToCartButtons.forEach((button) => {
        button.addEventListener('click', function() {
            const box = button.parentElement;
            const itemName = box.querySelector('.box-text').textContent;
            const itemPrice = parseFloat(box.querySelector('.box-price').textContent.replace('Price: Rs.', ''));
            const itemImage = box.querySelector('.box-image').src;

            const item = {
                name: itemName,
                price: itemPrice,
                image: itemImage
            };

            addToCart(item);
        });
    });

 
    updateCartBadge();
});
