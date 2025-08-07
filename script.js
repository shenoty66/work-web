var item = ''
var item2 = ''
var item3 = ''

// ...existing code...

const plusButton = document.querySelector('.plus');
const itemsDiv = document.getElementById('items');
const itemInput = document.getElementById('itemInput');
const priceInput = document.getElementById('priceInput');

plusButton.addEventListener('click', () => {
    const itemName = itemInput.value.trim() || 'Item';
    const price = priceInput.value.trim() || '0.00';

    const item = document.createElement('div');
    item.className = 'item';
    item.textContent = `${itemName} - $${parseFloat(price).toFixed(2)}`;
    itemsDiv.appendChild(item);

    itemInput.value = '';
    priceInput.value = '';
});

// ...existing code...
// ...existing code...

const pressedItemsUl = document.getElementById('pressedItems');
let pressedHistory = [];

itemsDiv.addEventListener('click', function(e) {
    if (e.target.classList.contains('item')) {
        // Add pressed item to history (max 5)
        pressedHistory.unshift(e.target.textContent);
        if (pressedHistory.length > 5) pressedHistory.pop();

        // Update the pressed items list
        pressedItemsUl.innerHTML = '';
        pressedHistory.forEach(text => {
            const li = document.createElement('li');
            li.textContent = text;
            pressedItemsUl.appendChild(li);
        });
    }
});

// ...existing code...

// ...existing code...

function detectLanguage(text) {
    if (/[\u0600-\u06FF]/.test(text)) return 'Arabic';
    if (/[\u0400-\u04FF]/.test(text)) return 'Russian';
    if (/[\u0041-\u007A]/i.test(text)) return 'English';
    return 'Unknown';
}

function showLanguage(inputElem, langElemId) {
    let langElem = document.getElementById(langElemId);
    if (!langElem) {
        langElem = document.createElement('div');
        langElem.id = langElemId;
        inputElem.parentNode.insertBefore(langElem, inputElem.nextSibling);
    }
    langElem.style.fontSize = '0.9em';
    langElem.style.color = '#888';
    langElem.textContent = 'Detected language: ' + detectLanguage(inputElem.value);
}

itemInput.addEventListener('input', () => showLanguage(itemInput, 'itemLang'));
priceInput.addEventListener('input', () => showLanguage(priceInput, 'priceLang'));

// ...existing code...
// ...existing code...

const printPillBtn = document.getElementById('printPillBtn');
const pillsDiv = document.getElementById('pills');
let orderNumber = 1;

printPillBtn.addEventListener('click', () => {
    // Get the last item added
    const lastItem = itemsDiv.lastElementChild;
    if (!lastItem) return;

    // Extract price from the item's text (expects format: "name - $price")
    const match = lastItem.textContent.match(/\$\s*([\d.,]+)/);
    const price = match ? parseFloat(match[1].replace(',', '')) : 0;

    // Create pill
    const pill = document.createElement('div');
    pill.className = 'pill';
    pill.textContent = `Order #${orderNumber++} - $${price.toFixed(2)}`;
    pillsDiv.appendChild(pill);
});

// ...existing code...

