// Ждем загрузки DOM, чтобы форма точно существовала
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('orderForm'); 

    // Если формы нет на странице, прекращаем выполнение
    if (!form) return; 

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Останавливаем стандартную перезагрузку

        // Очистить предыдущие ошибки
        form.querySelectorAll('.is-invalid').forEach(el => {
            el.classList.remove('is-invalid');
        });

        let valid = true;

        // Проверить текстовые поля
        const textFields = ['fio', 'city', 'address', 'email', 'social'];
        textFields.forEach(id => {
            const field = document.getElementById(id);
            if (!field.value.trim()) {
                field.classList.add('is-invalid'); // Красная рамка
                valid = false;
            }
        });

        // Проверить email
        const email = document.getElementById('email');
        if (email.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
            email.classList.add('is-invalid');
            valid = false;
        }

        // Проверить доставку
        const delivery = form.querySelector('input[name="delivery"]:checked');
        if (!delivery) {
            form.querySelector('.delivery_box').classList.add('is-invalid');
            valid = false;
        }

        // Проверить согласие
        const agree = document.getElementById('agree');
        if (!agree.checked) {
            agree.classList.add('is-invalid');
            valid = false;
        }

        // ЕСЛИ ВСЁ ХОРОШО - ПЕРЕХОДИМ НА ДРУГУЮ СТРАНИЦУ
        if (valid) {
            localStorage.removeItem('cart');
            window.location.href = 'succsess.html';
        }
    });

    // Убирать красную рамку при вводе
    form.querySelectorAll('input').forEach(input => {
        input.addEventListener('input', () => {
            input.classList.remove('is-invalid');
        });
    });


    

        // 2. Логика отрисовки корзины (только для страницы оплаты)
    const cartContainer = document.getElementById('cartItemsContainer');
    
    if (cartContainer) {
        // Получаем корзину
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        let total = 0;

        // Очищаем контейнер
        cartContainer.innerHTML = '';

        // Если корзина пуста
        if (cart.length === 0) {
            cartContainer.innerHTML = '<p class="text-center">Корзина пуста</p>';
        } else {
            // Отрисовываем каждый товар
            cart.forEach((item, index) => {
                total += item.price;
                
                // Создаем HTML для строки товара (используем классы Bootstrap d-flex)
                const itemHTML = `
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <!-- Название товара. flex-grow-1 дает ему занять всё место, а pe-2 добавляет отступ справа -->
                        <span class="flex-grow-1 pe-2" style="word-break: break-word;">${item.name}</span>

                        <!-- Блок с ценой и кнопкой. flex-shrink-0 запрещает им сжиматься -->
                        <div class="d-flex align-items-center flex-shrink-0">
                            <span class="me-3">${item.price} руб.</span>
                            <button type="button" class="btn btn-sm btn-danger delete-item" data-index="${index}">Х</button>
                        </div>
                    </div>
                `;
                cartContainer.insertAdjacentHTML('beforeend', itemHTML);
            });
        }

        // Выводим итоговую сумму
        document.getElementById('totalPrice').textContent = total + ' руб.';

        // Логика удаления товара из корзины
        cartContainer.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-item')) {
                const index = e.target.getAttribute('data-index');
                cart.splice(index, 1); // Удаляем 1 элемент по индексу
                localStorage.setItem('cart', JSON.stringify(cart));
                location.reload(); // Перезагружаем страницу, чтобы обновить список и сумму
            }
        });
    }

});


