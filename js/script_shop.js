document.addEventListener('DOMContentLoaded', () => {
    // 1. Проверка при загрузке страницы (если корзина не пуста, меняем иконку)
    const cartIcon = document.getElementById('cartIcon');
    const savedCart = JSON.parse(localStorage.getItem('cart')) || [];
    
    if (cartIcon && savedCart.length > 0) {
        cartIcon.src = 'images/корзина_заполнена.svg'; // Укажите правильное имя файла!
    }

    // 2. Логика добавления в корзину при клике
    const addBtns = document.querySelectorAll('.add-to-cart-btn');
    
    if (addBtns.length > 0) {
        addBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const name = this.getAttribute('data-name');
                const price = parseInt(this.getAttribute('data-price'));
                
                let cart = JSON.parse(localStorage.getItem('cart')) || [];
                cart.push({ name: name, price: price });
                localStorage.setItem('cart', JSON.stringify(cart));

                if (cartIcon) {
                    cartIcon.src = 'images/корзина_заполнена.svg'; // Укажите правильное имя файла!
                }
                
            });
        });
    }
});