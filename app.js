var state = {
 sandwiches: [],
 options: {
 size: [
 { value: '15см', priceModifier: 0 },
 { value: '30см', priceModifier: 100 }
 ],
 bread: [
 { value: 'white-italian', label: 'Белый итальянский', priceModifier: 0 },
 { value: 'wheat', label: 'Пшеничный', priceModifier: 0 },
 { value: 'rye', label: 'Ржаной', priceModifier: 10 },
 { value: 'cheese', label: 'Сырный', priceModifier: 20 }
 ],
 vegetables: [
 { value: 'tomato', label: 'Помидор', priceModifier: 0 },
 { value: 'cucumber', label: 'Огурец', priceModifier: 0 },
 { value: 'lettuce', label: 'Салат', priceModifier: 0 },
 { value: 'onion', label: 'Лук', priceModifier: 0 },
 { value: 'pepper', label: 'Перец', priceModifier: 10 }
 ],
 sauces: [
 { value: 'mayo', label: 'Майонез', priceModifier: 0 },
 { value: 'mustard', label: 'Горчица', priceModifier: 0 },
 { value: 'bbq', label: 'BBQ', priceModifier: 10 },
 { value: 'ranch', label: 'Ранч', priceModifier: 15 }
 ],
 fillings: [
 { value: 'bacon', label: 'Бекон', priceModifier: 50 },
 { value: 'cheese', label: 'Сыр', priceModifier: 30 },
 { value: 'avocado', label: 'Авокадо', priceModifier: 60 }
 ]
 },
 currentSandwich: null,
 selectedOptions: null,
 currentStep: 'menu',
 cart: []
};

console.log('[INIT] State создан:', state);

// === ИНИЦИАЛИЗАЦИЯ ДАННЫХ ИЗ МЕНЮ
function initMenuData() {

 
 if (typeof menuData !== 'undefined' && menuData.menu) {
 state.sandwiches = menuData.menu.map(function(item) {
 return {
 name: item.name,
 description: item.description,
 image: item.image,
 basePrice: item.price,
 category: item.category
 };
 });
 console.log('[initMenuData] Сэндвичи загружены:', state.sandwiches.length, 'штук');
 } else {
 console.error('[initMenuData] ОШИБКА: menuData не найден или пустой!');
 console.log('[initMenuData] Проверь, что файл menuData.json подключен ПЕРЕД app.js');
 }
}

//  ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ 
function findSandwichByName(name) {
 var result = state.sandwiches.find(function(s) {
 return s.name === name;
 });
 return result;
}

function formatPrice(price) {
 return price + ' ₽';
}

function calculatePrice(sandwich, options) {
 var total = sandwich.basePrice;
 var i;
 
 var sizeOption = state.options.size.find(function(s) {
 return s.value === options.size;
 });
 if (sizeOption) {
 total += sizeOption.priceModifier;
 console.log('[calculatePrice] Размер +' + sizeOption.priceModifier);
 }
 
 var breadOption = state.options.bread.find(function(b) {
 return b.value === options.bread;
 });
 if (breadOption) {
 total += breadOption.priceModifier;
 }
 
 for (i = 0; i < options.vegetables.length; i++) {
 var veg = state.options.vegetables.find(function(opt) {
 return opt.value === options.vegetables[i];
 });
 if (veg) {
 total += veg.priceModifier;
 }
 }
 
 for (i = 0; i < options.sauces.length; i++) {
 var sauce = state.options.sauces.find(function(opt) {
 return opt.value === options.sauces[i];
 });
 if (sauce) {
 total += sauce.priceModifier;
 }
 }
 
 for (i = 0; i < options.fillings.length; i++) {
 var filling = state.options.fillings.find(function(opt) {
 return opt.value === options.fillings[i];
 });
 if (filling) {
 total += filling.priceModifier;
 }
 }
 
 return total;
}

// === ФУНКЦИИ КОНСТРУКТОРА ===
function selectSandwich(name) {
 state.currentSandwich = findSandwichByName(name);
 state.selectedOptions = {
 size: '15см',
 bread: 'white-italian',
 vegetables: [],
 sauces: [],
 fillings: []
 };
 state.currentStep = 'size';
 render();
}

function selectOption(type, value) {
 state.selectedOptions[type] = value;
 render();
}

function toggleOption(type, value) {
 console.log('[toggleOption]', type, '=', value);
 var arr = state.selectedOptions[type];
 var index = arr.indexOf(value);
 if (index > -1) {
 arr.splice(index, 1);
 } else {
 arr.push(value);
 }
 render();
}

function nextStep() {

 var steps = ['size', 'bread', 'vegetables', 'sauces', 'fillings'];
 var currentIndex = steps.indexOf(state.currentStep);
 
 if (currentIndex === steps.length - 1) {
 addToCart();
 return;
 }
 
 state.currentStep = steps[currentIndex + 1];

 render();
}

function prevStep() {

 var steps = ['size', 'bread', 'vegetables', 'sauces', 'fillings'];
 var currentIndex = steps.indexOf(state.currentStep);
 if (currentIndex > 0) {
 state.currentStep = steps[currentIndex - 1];
 render();
 }
}

function addToCart() {

 state.cart.push({
 sandwichName: state.currentSandwich.name,
 sandwichImage: state.currentSandwich.image,
 options: {
 size: state.selectedOptions.size,
 bread: state.selectedOptions.bread,
 vegetables: state.selectedOptions.vegetables.slice(),
 sauces: state.selectedOptions.sauces.slice(),
 fillings: state.selectedOptions.fillings.slice()
 },
 totalPrice: calculatePrice(state.currentSandwich, state.selectedOptions)
 });
 state.currentSandwich = null;
 state.currentStep = 'menu';
 render();
}

function removeFromCart(index) {
 state.cart.splice(index, 1);
 closeCartModal();
 if (state.cart.length > 0) {
 renderCartModal();
 }
}

function closeConstructor(event) {
 if (event && event.target !== event.currentTarget) {
 return;
 }
 state.currentSandwich = null;
 state.currentStep = 'menu';
 render();
}

function closeCartModal(event) {
 if (event && event.target !== event.currentTarget) {
 return;
 }

 var cartContainer = document.querySelector('.cart-container');
 if (cartContainer) {
 cartContainer.remove();
 }
}

function checkout() {
 var total = state.cart.reduce(function(sum, item) {
 return sum + item.totalPrice;
 }, 0);
 alert('Заказ оформлен!\nСумма: ' + formatPrice(total) + '\nСпасибо за покупку!');
 state.cart = [];
 closeCartModal();
 render();
}

// =РЕНДЕР ФУНКЦИИ=
function createElement(tag, attrs, children) {
 var el = document.createElement(tag);
 var key;
 
 if (attrs) {
 for (key in attrs) {
 if (attrs.hasOwnProperty(key)) {
 if (key === 'style') {
 el.style.cssText = attrs[key];
 } else if (key.indexOf('on') === 0) {
 el.addEventListener(key.slice(2).toLowerCase(), attrs[key]);
 } else {
 el.setAttribute(key, attrs[key]);
 }
 }
 }
 }
 
 if (children) {
 if (typeof children === 'string') {
 el.textContent = children;
 } else if (Array.isArray(children)) {
 children.forEach(function(child) {
 if (typeof child === 'string') {
 el.appendChild(document.createTextNode(child));
 } else if (child) {
 el.appendChild(child);
 }
 });
 } else {
 el.appendChild(children);
 }
 }
 
 return el;
}

function renderHeader() {
 var cartTotal = state.cart.reduce(function(sum, item) {
 return sum + item.totalPrice;
 }, 0);
 
 var cartButton = createElement('button', {
 style: 'padding: 10px 20px; background: #e74c3c; border: none; color: white; cursor: pointer; border-radius: 5px; font-size: 14px;',
 onclick: renderCartModal
 }, 'Корзина (' + state.cart.length + ') - ' + formatPrice(cartTotal));
 
 return createElement('header', {
 style: 'display: flex; justify-content: space-between; align-items: center; padding: 20px; background: #2c3e50; color: white;'
 }, [
 createElement('h1', { style: 'margin: 0; font-size: 24px;' }, '🥪 PissWay'),
 cartButton
 ]);
}

function renderMenuGrid() {
 console.log('[renderMenuGrid] Рендерю меню, сэндвичей:', state.sandwiches.length);
 
 var title = createElement('h2', {
 style: 'text-align: center; margin-bottom: 30px; color: #2c3e50;'
 }, 'Выберите сэндвич');
 
 var grid = createElement('div', {
 style: 'display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px;'
 });
 
 if (state.sandwiches.length === 0) {
 console.warn('[renderMenuGrid] ВНИМАНИЕ: Нет сэндвичей для отображения!');
 var warning = createElement('p', {
 style: 'text-align: center; color: #e74c3c; padding: 40px;'
 }, 'Нет доступных сэндвичей. Проверьте файл menuData.json');
 grid.appendChild(warning);
 } else {
 state.sandwiches.forEach(function(s) {
 var card = createElement('div', {
 style: 'cursor: pointer; padding: 20px; background: white; border-radius: 12px; text-align: center; transition: transform 0.2s, box-shadow 0.2s; box-shadow: 0 2px 8px rgba(0,0,0,0.1);',
 onclick: function() { selectSandwich(s.name); }
 });
 
 card.onmouseover = function() { 
 this.style.transform = 'scale(1.03)'; 
 this.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)';
 };
 card.onmouseout = function() { 
 this.style.transform = 'scale(1)'; 
 this.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)';
 };
 
 var img = createElement('img', {
 src: s.image,
 alt: s.name,
 style: 'width: 120px; height: 120px; object-fit: contain; margin-bottom: 10px;'
 });
 
 img.onerror = function() {
 console.warn('[img] Ошибка загрузки:', s.image);
 this.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="50" x="50" text-anchor="middle" font-size="50">🥪</text></svg>';
 };
 
 var name = createElement('h3', { style: 'margin: 10px 0 5px 0; color: #2c3e50;' }, s.name);
 var desc = createElement('p', { style: 'font-size: 12px; color: #7f8c8d; margin: 5px 0; min-height: 32px;' }, s.description || '');
 var price = createElement('p', { style: 'color: #e74c3c; font-weight: bold; font-size: 18px; margin: 10px 0 0 0;' }, 'от ' + formatPrice(s.basePrice));
 
 card.appendChild(img);
 card.appendChild(name);
 card.appendChild(desc);
 card.appendChild(price);
 grid.appendChild(card);
 });
 }
 
 return createElement('main', { style: 'padding: 20px; max-width: 1200px; margin: 0 auto;' }, [title, grid]);
}

function renderConstructor() {
 console.log('[renderConstructor] Рендерю конструктор для:', state.currentSandwich.name);
 
 var img = createElement('img', {
 src: state.currentSandwich.image,
 alt: state.currentSandwich.name,
 style: 'width: 50px; height: 50px; object-fit: contain;'
 });
 
 img.onerror = function() {
 this.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="50" x="50" text-anchor="middle" font-size="50">🥪</text></svg>';
 };
 
 var headerTitle = createElement('div', {
 style: 'display: flex; align-items: center; gap: 10px;'
 }, [
 img,
 createElement('div', {}, [
 createElement('h2', { style: 'margin: 0; font-size: 20px;' }, state.currentSandwich.name),
 createElement('p', { style: 'margin: 5px 0 0 0; font-size: 12px; opacity: 0.8;' }, state.currentSandwich.description || '')
 ])
 ]);
 
 var closeButton = createElement('button', {
 style: 'background: none; border: none; color: white; font-size: 28px; cursor: pointer; padding: 0; line-height: 1;',
 onclick: closeConstructor
 }, '×');
 
 var header = createElement('div', {
 style: 'padding: 20px; background: #3498db; color: white; border-radius: 12px 12px 0 0; display: flex; justify-content: space-between; align-items: center;'
 }, [headerTitle, closeButton]);
 
 var stepContent = renderCurrentStep();
 
 var priceSpan = createElement('span', {
 style: 'font-weight: bold; color: #e74c3c; font-size: 18px;'
 }, 'Итого: ' + formatPrice(calculatePrice(state.currentSandwich, state.selectedOptions)));
 
 var prevButton = createElement('button', {
 style: 'padding: 12px 24px; background: #95a5a6; border: none; color: white; cursor: pointer; border-radius: 6px; font-size: 14px;',
 onclick: prevStep
 }, '← Назад');
 
 var nextButton = createElement('button', {
 style: 'padding: 12px 24px; background: #27ae60; border: none; color: white; cursor: pointer; border-radius: 6px; font-size: 14px; font-weight: bold;',
 onclick: nextStep
 }, 'Далее →');
 
 var footer = createElement('div', {
 style: 'padding: 20px; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #eee; background: #fafafa;'
 }, [prevButton, priceSpan, nextButton]);
 
 var container = createElement('div', {
 style: 'max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.15); overflow: hidden;'
 }, [header, stepContent, footer]);
 
 return createElement('main', { style: 'padding: 20px;' }, container);
}

function renderCurrentStep() {
 console.log('[renderCurrentStep] Шаг:', state.currentStep);
 
 var stepLabels = {
 size: 'Размер',
 bread: 'Хлеб',
 vegetables: 'Овощи',
 sauces: 'Соусы',
 fillings: 'Добавки'
 };
 
 var steps = ['size', 'bread', 'vegetables', 'sauces', 'fillings'];
 var currentIndex = steps.indexOf(state.currentStep);
 
 var progressContainer = createElement('div', {
 style: 'display: flex; padding: 15px 20px; background: #f8f9fa; border-bottom: 1px solid #eee;'
 });
 
 steps.forEach(function(step, index) {
 var isActive = step === state.currentStep;
 var isPast = index < currentIndex;
 
 var stepEl = createElement('div', {
 style: 'flex: 1; text-align: center; font-size: 12px; ' + (isActive ? 'color: #3498db; font-weight: bold;' : (isPast ? 'color: #27ae60;' : 'color: #bdc3c7;'))
 }, stepLabels[step]);
 
 progressContainer.appendChild(stepEl);
 
 if (index < steps.length - 1) {
 var arrow = createElement('span', {
 style: 'color: #bdc3c7; margin: 0 5px;'
 }, '›');
 progressContainer.appendChild(arrow);
 }
 });
 
 var title = createElement('h3', { style: 'margin: 20px 0 15px 0; color: #2c3e50;' }, stepLabels[state.currentStep]);
 
 var container = createElement('div', { style: 'padding: 0 20px 20px 20px;' }, [progressContainer, title]);
 
 var currentOptions = state.options[state.currentStep];
 
 var isMultiple = ['vegetables', 'sauces', 'fillings'].indexOf(state.currentStep) !== -1;
 
 currentOptions.forEach(function(opt) {
 var labelText = opt.label || opt.value;
 var priceText = opt.priceModifier > 0 ? ' (+' + formatPrice(opt.priceModifier) + ')' : '';
 
 var isSelected;
 if (isMultiple) {
 isSelected = state.selectedOptions[state.currentStep].indexOf(opt.value) !== -1;
 } else {
 isSelected = state.selectedOptions[state.currentStep] === opt.value;
 }
 
 var input;
 if (isMultiple) {
 input = createElement('input', {
 type: 'checkbox',
 style: 'margin-right: 10px; transform: scale(1.2);'
 });
 input.checked = isSelected;
 input.addEventListener('change', function() {
 toggleOption(state.currentStep, opt.value);
 });
 } else {
 input = createElement('input', {
 type: 'radio',
 name: state.currentStep,
 style: 'margin-right: 10px; transform: scale(1.2);'
 });
 input.checked = isSelected;
 input.addEventListener('change', function() {
 selectOption(state.currentStep, opt.value);
 });
 }
 
 var label = createElement('label', {
 style: 'display: flex; align-items: center; padding: 15px; border: 2px solid ' + (isSelected ? '#3498db' : '#ddd') + '; border-radius: 8px; margin-bottom: 10px; cursor: pointer; transition: all 0.2s;' + (isSelected ? ' background: #ebf5fb;' : ' background: white;')
 }, [input, document.createTextNode(labelText + priceText)]);
 
 label.onmouseover = function() {
 if (!isSelected) {
 this.style.borderColor = '#3498db';
 }
 };
 label.onmouseout = function() {
 if (!isSelected) {
 this.style.borderColor = '#ddd';
 }
 };
 
 container.appendChild(label);
 });
 
 return container;
}

function renderCartModal() {
 
 var total = state.cart.reduce(function(sum, item) {
 return sum + item.totalPrice;
 }, 0);
 
 var overlay = createElement('div', {
 class: 'cart-container',
 style: 'position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.6); display: flex; justify-content: center; align-items: center; z-index: 1000;'
 });
 
 overlay.addEventListener('click', function(e) {
 closeCartModal(e);
 });
 
 var modal = createElement('div', {
 style: 'background: white; border-radius: 12px; width: 90%; max-width: 500px; max-height: 80vh; overflow: hidden; display: flex; flex-direction: column;'
 });
 
 modal.addEventListener('click', function(e) {
 e.stopPropagation();
 });
 
 var headerTitle = createElement('h2', { style: 'margin: 0;' }, '🛒 Корзина');
 var closeButton = createElement('button', {
 style: 'background: none; border: none; color: white; font-size: 28px; cursor: pointer; padding: 0; line-height: 1;',
 onclick: closeCartModal
 }, '×');
 
 var header = createElement('div', {
 style: 'padding: 20px; background: #2c3e50; color: white; display: flex; justify-content: space-between; align-items: center;'
 }, [headerTitle, closeButton]);
 
 modal.appendChild(header);
 
 var content = createElement('div', { style: 'padding: 20px; overflow-y: auto; flex: 1;' });
 
 if (state.cart.length === 0) {
 var emptyText = createElement('p', {
 style: 'text-align: center; color: #7f8c8d; padding: 40px 0;'
 }, 'Корзина пуста');
 content.appendChild(emptyText);
 } else {
 state.cart.forEach(function(item, index) {
 var img = createElement('img', {
 src: item.sandwichImage,
 alt: item.sandwichName,
 style: 'width: 50px; height: 50px; object-fit: contain;'
 });
 
 img.onerror = function() {
 this.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="50" x="50" text-anchor="middle" font-size="50">🥪</text></svg>';
 };
 
 var breadLabel = item.options.bread;
 var breadOpt = state.options.bread.find(function(b) { return b.value === item.options.bread; });
 if (breadOpt) {
 breadLabel = breadOpt.label;
 }
 
 var itemInfo = createElement('div', { style: 'flex: 1;' }, [
 createElement('strong', { style: 'display: block; margin-bottom: 4px;' }, item.sandwichName),
 createElement('small', { style: 'color: #7f8c8d;' }, item.options.size + ', ' + breadLabel)
 ]);
 
 var removeButton = createElement('button', {
 style: 'background: #e74c3c; border: none; color: white; padding: 6px 12px; cursor: pointer; border-radius: 4px; font-size: 12px;',
 onclick: function() { removeFromCart(index); }
 }, 'Удалить');
 
 var itemRow = createElement('div', {
 style: 'display: flex; align-items: center; gap: 12px; padding: 15px; border-bottom: 1px solid #eee;'
 }, [
 img,
 itemInfo,
 createElement('div', { style: 'text-align: right;' }, [
 createElement('div', { style: 'font-weight: bold; color: #e74c3c;' }, formatPrice(item.totalPrice)),
 removeButton
 ])
 ]);
 
 content.appendChild(itemRow);
 });
 }
 
 modal.appendChild(content);
 
 if (state.cart.length > 0) {
 var footer = createElement('div', {
 style: 'padding: 20px; border-top: 2px solid #eee; background: #fafafa; display: flex; justify-content: space-between; align-items: center;'
 }, [
 createElement('strong', { style: 'font-size: 18px;' }, 'Итого: ' + formatPrice(total)),
 createElement('button', {
 style: 'padding: 14px 28px; background: #27ae60; border: none; color: white; cursor: pointer; border-radius: 6px; font-size: 16px; font-weight: bold;',
 onclick: checkout
 }, 'Оформить заказ')
 ]);
 
 modal.appendChild(footer);
 }
 
 overlay.appendChild(modal);
 document.body.appendChild(overlay);
}

// === ГЛАВНЫЙ РЕНДЕР=
function render() {
 console.log('[render] Начинаю рендер...');
 
 var app = document.querySelector('#app');
 
 if (!app) {
 console.error('[render] ОШИБКА: Элемент #app не найден!');
 return;
 }
 
 console.log('[render] Элемент #app найден, очищаю...');
 app.innerHTML = '';
 
 console.log('[render] Добавляю header...');
 app.appendChild(renderHeader());
 
 if (state.currentSandwich) {
 console.log('[render] Рендерю конструктор...');
 app.appendChild(renderConstructor());
 } else {
 console.log('[render] Рендерю меню...');
 app.appendChild(renderMenuGrid());
 }
 
 console.log('[render] Рендер завершён');
}

//ИНИЦИАЛИЗАЦИЯ
console.log('[APP] Начинаю инициализацию...');

initMenuData();

document.addEventListener('DOMContentLoaded', function() {
 console.log('[APP] DOM загружен, вызываю render...');
 render();
});

console.log('[APP] Скрипт загружен');