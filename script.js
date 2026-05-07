function addToCart(productName) {

    const cartList = document.getElementById('cart-list');

    const li = document.createElement('li');

    li.textContent = productName + ' added to cart';

    cartList.appendChild(li);

    alert(productName + ' added successfully!');
}
