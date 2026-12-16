# Отчёт об использовании ИИ
Во время работы использовался ИИ DeepSeek, вопросы включали: 
1. Работу функций, тегов, библиотек
2. Проверки на ошибки в коде html, css
3. Вопросы о реализации JavaScript и интерактивно-декоративных объектах
   
Искусственный интеллект выводит объёмные ответы с учётом самой основной информации, так и указанием часто допускаемых ошибок и дополнительно выводит шпаргалки для повторения. Поэтому в отчёте будет указан по одному примеру из указанных  

# 1. Вопросы о функциях, тегах и функционале

**Вопрос:**\
Подскажи, пожалуйста, как работает и функционирует flexbox и как взаимодействовать с командами: \
display: flex и flex-direction, flex-wrap, justify-content, align-items, flex-grow, flex-shrink, flex-basis и вложенные контейнеры 

**Ответ:**\
Как работает Flexbox: полное руководство \
Flexbox — это модель раскладки в одном направлении (строка или колонка). Он решает три задачи: выровнять, распределить, растянуть. 
1. Главная идея: контейнер и элементы 
```
  html 
  <div class="container">   <!-- flex-контейнер --> 
    <div class="item">1</div>   <!-- flex-элемент --> 
    <div class="item">2</div> 
    <div class="item">3</div> 
  </div> \
'
.container { 
  display: flex;   /* ← включает Flexbox */ 
} \
```
Два уровня свойств: \
На контейнере — управляют всеми детьми сразу. \
На элементах — управляют отдельным элементом. 

2. display: flex — включить Flexbox css 
```
.container { 
  display: flex;           /* блочный flex-контейнер */ 
  /* display: inline-flex;    строчный (в строке с другими) */ 
} 
```
Значение	Поведение \
flex	Блочный (занимает всю ширину) \
inline-flex	Строчный (по ширине контента) \
Без display: flex — все остальные свойства игнорируются. 

3. flex-direction — направление главной оси css 
```
.container { 
  flex-direction: row;            /* → слева направо (по умолчанию) */ 
  /* flex-direction: row-reverse;    ← справа налево */ 
  /* flex-direction: column;         ↓ сверху вниз */ 
  /* flex-direction: column-reverse; ↑ снизу вверх */ 
} \
```
Влияет на всё: \
justify-content — по row = горизонталь, по column = вертикаль. \
align-items — наоборот. 

4. flex-wrap — перенос на новую строку css 
```
.container { \
  flex-wrap: nowrap;        /* не переносить (по умолчанию) */ 
  /* flex-wrap: wrap;          переносить */ 
  /* flex-wrap: wrap-reverse;  переносить снизу вверх */ 
} \
```
Без wrap элементы сжимаются (flex-shrink) или вылезают за контейнер. 

align-content — выравнивание строк (при wrap) css 
```
.container { 
  flex-wrap: wrap; 
  align-content: flex-start;   /* строки к верху */ 
  /* align-content: center;       строки по центру */ 
  /* align-content: space-between; */ 
  /* align-content: stretch;      растянуть строки */ 
} 
```
Работает только если элементов больше одной строки. 

5. justify-content — выравнивание по главной оси css
```
.container {
  justify-content: flex-start;    /* в начале (по умолчанию) */ 
  /* justify-content: flex-end;      в конце */ 
  /* justify-content: center;        по центру */ 
  /* justify-content: space-between; крайние у краёв */ 
  /* justify-content: space-around;  равные промежутки вокруг */ 
  /* justify-content: space-evenly;  абсолютно равные промежутки */ 
} 
```

Схема (row): \
text \
flex-start:     [1][2][3].......... \
flex-end:       ..........[1][2][3] \
center:         .....[1][2][3]..... \
space-between:  [1]....[2]....[3] \
space-around:   ..[1]..[2]..[3].. \
space-evenly:   ...[1]..[2]..[3]... 

6. align-items — выравнивание по поперечной оси css 
```
.container { 
  align-items: stretch;     /* растянуть (по умолчанию) */ 
  /* align-items: flex-start;  к началу */ 
  /* align-items: flex-end;    к концу */ 
  /* align-items: center;      по центру */ 
  /* align-items: baseline;    по базовой линии текста */ 
} 
```

7. flex-grow — «расти» \
Коэффициент роста при лишнем месте css 
```
.item-1 { flex-grow: 1; } 
.item-2 { flex-grow: 2; } 
.item-3 { flex-grow: 1; } 
```
Схема: \
text \
Свободное место: 400px \
Сумма grow: 1 + 2 + 1 = 4 \
item-1: 100px (1/4) \
item-2: 200px (2/4) \
item-3: 100px (1/4) 

8. flex-shrink — «сжимайся» \
Коэффициент сжатия при нехватке места css 
```
.item       { flex-shrink: 1; }   /* сжимается (по умолчанию) */ 
.item-fixed { flex-shrink: 0; }   /* НЕ сжимается */ 
```

9. flex-basis — базовая ширина \
Стартовый размер элемента до распределения свободного места css 
```
.item { 
  flex-basis: 200px;   /* стартовая ширина 200px */ 
  /* flex-basis: auto;    по контенту (по умолчанию) */ 
  /* flex-basis: 0;       с нуля, растёт от grow */ 
} 
```

10. flex — сокращение для grow / shrink / basis css 
```
.item { 
  flex: 0 1 auto;    /* по умолчанию */ 
  /* flex: 1;          = flex: 1 1 0% — растягивается поровну */ 
  /* flex: 2;          = в 2 раза больше */ 
  /* flex: none;       = flex: 0 0 auto — не растягивается, не сжимается */ 
  /* flex: 0 0 200px;  = фиксированные 200px */ 
} 
```

11. Вложенные контейнеры \
Flexbox вкладывается — элемент может быть одновременно flex-элементом (для родителя) и flex-контейнером (для своих детей) html 
```
<div class="outer">          <!-- flex-контейнер --> 
  <div class="item">         <!-- flex-элемент + flex-контейнер --> 
    <div class="sub">1</div> 
    <div class="sub">2</div> 
  </div> 
  <div class="item">3</div> 
</div> 
css 
.outer { 
  display: flex; 
  gap: 20px; 
} 

.item { 
  display: flex;              /* ← вложенный flex */ 
  flex-direction: column; 
  gap: 10px; 
} 
```

# 2. Проверки на ошибки в коде html, css
Вопрос: \
подскажи, пожалуйста, как сделать так чтобы текс "Лавка у андреа", был по середине выделенной области и был высотой в 144 пикселя в файле test_bs2? 

Ответ: \
В test_bs2.html у вас блок .zonef-1, в котором лежит html:
```
  <h1 class="h1_for48" style="padding: 20px; margin-top: 100px; margin-bottom: 50px; color: #FFC452; background-color: #514575;">Лавка “У Андреа”</h1> \
```
Проблема: вы задаёте padding: 20px и margin-top/bottom, но не центрируете текст по вертикали и горизонтали внутри 144px, и не задаёте саму высоту. \
Чтобы текст был по центру выделенной области (блока с фоном #514575) и высотой 144px, нужно: \
Задать height: 144px блоку с фоном (это h1). \
Центрировать текст по вертикали (display: flex; align-items: center; justify-content: center). \
Убрать лишние padding / margin, которые ломают высоту. 

🛠️ Как исправить \
В test_bs2.html замените строку с ```<h1>``` в ```.zonef-1``` на: html 
```
<h1 class="h1_lavka">Лавка “У Андреа”</h1> 
```
В style_bs.css добавьте класс ```.h1_lavka:``` css 
```
.h1_lavka { 
    width: 100%; 
    max-width: 1130px;      /* как было */ 
    height: 144px;          /* ← ровно 144px */ 
    background-color: #514575; 
    color: #FFC452; 
    border-radius: 64px;    /* если нужны скругления — как в .h1_for48 */ 
    margin: 100px auto 50px; /* ← по центру + отступы */ 

    display: flex;  
    justify-content: center;   ← центр по горизонтали 
    align-items: center;       ← центр по вертикали 
    text-align: center;        ← на случай переноса строки 
    padding: 0 20px;           ← только горизонтальные отступы 
    font-size: 48px; 
    font-family: 'Caslon_Becker', serif; 
    font-weight: 700; 
    box-sizing: border-box; 
} 
```
💡 Почему это сработает \
height: 144px — задаёт точно 144px (без padding, который бы увеличивал). \
display: flex; align-items: center; justify-content: center — центрирует текст по обоим осям внутри 144px. \
padding: 0 20px — только по бокам, чтобы не менять высоту. \
box-sizing: border-box — padding не увеличивает общую высоту. \
margin: 100px auto 50px — центрирует сам блок по горизонтали (auto), плюс отступы сверху/снизу. 

Если нужно оставить старый класс .h1_for48 \
Тогда можно дополнить его в CSS: 
```
.h1_for48 { 
    /* ... ваши текущие свойства ... */ 
    height: 144px; 
    padding: 0 20px; 
    display: flex; 
    justify-content: center; 
    align-items: center; 
    box-sizing: border-box; 
} \
```
Но лучше не смешивать стили заголовка для разных целей — создайте отдельный класс (.h1_lavka) и уберите инлайн-стили из HTML (padding: 20px; margin-top: 100px; margin-bottom: 50px; color: ...; \ background-color: ...) — перенесите их в CSS. \

Итог \
Замените инлайн-стили на класс .h1_lavka. \
Добавьте в CSS: height: 144px; display: flex; justify-content: center; align-items: center;. \
Уберите padding: 20px (он бы добавил к высоте 40px). \
Жёсткое обновление Ctrl + F5. 


# 3. Вопросы о реализации JavaScript и интерактивно-декоративных объектах

Вопрос: \
Можешь подсказать, пожалуйста, как для index сделать интерактивный элемент через js? Главная идея это будут звёзды, на которые можно навести мышку и они будут немного перемещаться в стороны и чуть-чуть подсвечиваться? 

Ответ: \ 
Чтобы сделать «звёзды», которые реагируют на наведение мыши (слегка перемещаются и подсвечиваются), проще всего: \
Создать контейнер .stars с несколькими ```<span class="star">. ```\
Через JS добавить обработчик mousemove на контейнер (или на документ). \
В обработчике вычислять положение курсора относительно звезды и задавать CSS-переменные (--dx, --dy) или напрямую transform. \
В CSS — плавный переход transition и подсветка box-shadow / filter. \
Ниже — готовый пример, который можно вставить в index.html и styles.css. 

1. HTML (в ```index.html```, например, в ```.zonef-1```) 
```
<div class="zonef-1"> 
    <!-- Звёзды --> 
    <div class="stars" id="stars"> 
        <span class="star" style="top: 15%; left: 10%;"></span> 
        <span class="star" style="top: 30%; left: 70%;"></span> 
        <span class="star" style="top: 50%; left: 25%;"></span> 
        <span class="star" style="top: 70%; left: 85%;"></span> 
        <span class="star" style="top: 85%; left: 45%;"></span> 
        <span class="star" style="top: 20%; left: 55%;"></span> 
        <span class="star" style="top: 60%; left: 5%;"></span> 
        <span class="star" style="top: 40%; left: 90%;"></span> 
    </div> 

    <!-- ваш текст --> 
    <h1 class="h1_for128">...</h1> 
    ... 
</div> 
```


2. CSS (в styles.css) 
```
/* Контейнер звёзд — поверх контента, но не мешает кликам */
.stars {
    position: absolute;
    inset: 0;
    pointer-events: none;   /* чтобы не мешать кликам по контенту */
    overflow: hidden;
    z-index: 0;
}

/* Сама звезда */
.star {
    position: absolute;
    width: 6px;
    height: 6px;
    background: #FAEBD6;
    border-radius: 50%;
    opacity: 0.8;
    transition: transform 0.3s ease, box-shadow 0.3s ease, opacity 0.3s ease;
    transform: translate(0, 0);
    box-shadow: 0 0 6px rgba(250, 235, 214, 0.6);
}

/* При наведении — лёгкое смещение и подсветка */
.star:hover {
    opacity: 1;
    box-shadow: 0 0 14px rgba(255, 255, 255, 0.9), 0 0 24px rgba(255, 200, 120, 0.6);
    transform: scale(1.4) translate(var(--dx, 0), var(--dy, 0));
}
transform: scale(1.4) translate(var(--dx), var(--dy)) — при наведении звезда чуть увеличится и сместится в сторону курсора.
```

3. JavaScript (в script.js или новый файл script_stars.js) 
```
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('stars');
    if (!container) return;

    const stars = container.querySelectorAll('.star');

    // При движении мыши по контейнеру — вычисляем смещение для каждой звезды
    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        stars.forEach(star => {
            const starRect = star.getBoundingClientRect();
            // центр звезды относительно контейнера
            const starX = starRect.left + starRect.width / 2 - rect.left;
            const starY = starRect.top + starRect.height / 2 - rect.top;

            // расстояние до курсора
            const dx = mouseX - starX;
            const dy = mouseY - starY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            // если курсор рядом (например, < 150px) — звезда слегка сдвигается
            const maxDist = 150;
            if (dist < maxDist) {
                // чем ближе курсор, тем сильнее сдвиг
                const strength = (1 - dist / maxDist) * 12; // максимум 12px
                const angle = Math.atan2(dy, dx);
                const offsetX = Math.cos(angle) * strength;
                const offsetY = Math.sin(angle) * strength;

                star.style.setProperty('--dx', `${offsetX}px`);
                star.style.setProperty('--dy', `${offsetY}px`);
            } else {
                // далеко — сброс
                star.style.setProperty('--dx', '0px');
                star.style.setProperty('--dy', '0px');
            }
        });
    });

    // При уходе мыши — сброс
    container.addEventListener('mouseleave', () => {
        stars.forEach(star => {
            star.style.setProperty('--dx', '0px');
            star.style.setProperty('--dy', '0px');
        });
    });
});
```

Что делает скрипт: \
Для каждой звезды вычисляет расстояние до курсора. \
Если курсор рядом (< 150px) — звезда слегка сдвигается в сторону от курсора (или к нему — можно поменять знак). \
Если далеко — сбрасывает смещение. \
Плавность — за счёт transition: transform 0.3s ease в CSS. 

4. Подключение \
В index.html перед </body>: 
```
<script src="script_stars.js"></script>
```
Если вы положили JS в общий script.js — просто добавьте код туда (внутри DOMContentLoaded). \
💡 Варианты улучшения \
Мерцание: добавить @keyframes twinkle и animation на .star. \
Разные размеры: задать width/height индивидуально через style или nth-child. \
Звёзды по всему экрану: сделать .stars position: fixed; inset: 0; и pointer-events: none. \
Не мешать тексту: z-index: -1 или pointer-events: none. \
Плавнее: увеличить transition до 0.5s. 

Итог
Добавьте контейнер .stars со звёздами ```<span class="star">.``` \
В CSS — transition и transform для плавного сдвига/подсветки. \
В JS — mousemove на контейнере, вычисление смещения, запись в --dx/--dy. \
Если хотите, могу подстроить под ваш конкретный zonef-1 (например, звёзды только в верхней части) или добавить анимацию мерцания. 
