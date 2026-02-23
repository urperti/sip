
const dishes = [
  { name: "Midye", ingredients: ["su", "zeytinyağı", "limon", "pirinç", "su"] },
  { name: "Kavurmalı pilav", ingredients: ["pirinç", "biftek", "su"] },
  { name: "Karışık pizza", ingredients: ["hamur", "peynir", "sucuk"] },
  { name: "İtalyan pizza", ingredients: ["hamur", "peynir", "biber"] },
  { name: "Sütlaç", ingredients: ["pirinç", "şeker", "süt"] },
  { name: "Balık ekmek", ingredients: ["balık", "ekmek", "soğan"] },
  { name: "Hamburger", ingredients: ["domates", "burger ekmek", "burger köfte"] },
  { name: "Humus", ingredients: ["nohut", "limon suyu", "tahin"] },
  { name: "Oreo’s", ingredients: ["şeker", "süt", "krema", "çikolata"] },
  { name: "Kaşarlı pide", ingredients: ["peynir", "hamur"] },
  { name: "Şam tatlısı", ingredients: ["yoğurt", "şeker", "fıstık", "irmik"] },
  { name: "Falafel", ingredients: ["zeytinyağı", "hamur", "soğan", "maydanoz", "nohut"] },
  { name: "Kase pilav", ingredients: ["pirinç", "su", "zeytinyağı"] },
  { name: "Lokma", ingredients: ["şeker", "su", "maya"] },
  { name: "Karpuz-peynir", ingredients: ["karpuz", "peynir"] },
  { name: "Sucuklu pide", ingredients: ["sucuk", "hamur"] },
  { name: "Çilekli dondurma", ingredients: ["çilek", "vanilyalı dondurma"] },
  { name: "Kavunda dondurma", ingredients: ["karadut", "vanilyalı dondurma", "şeker", "kavun"] },
  { name: "Patlamış mısır", ingredients: ["mısır", "zeytinyağı"] },
  { name: "Cacıklı arap köftesi", ingredients: ["yoğurt", "kıyma", "bulgur", "zeytinyağı", "un"] },
  { name: "Gözleme", ingredients: ["hamur", "peynir", "maydanoz"] },
  { name: "Menemen", ingredients: ["yumurta", "zeytinyağı", "domates", "biber"] },
  { name: "Peynirli pizza", ingredients: ["hamur", "peynir", "domates"] },
  { name: "Sushi", ingredients: ["pirinç", "su", "balık"] },
  { name: "Patates kızartması", ingredients: ["patates"] },
  { name: "Cheese burger", ingredients: ["peynir", "burger ekmek", "burger köfte"] },
  { name: "Tavuk şiş", ingredients: ["tavuk eti", "pirinç", "biber", "zeytinyağı"] },
  { name: "Tavuklu salata", ingredients: ["tavuk eti", "domates", "marul", "maydanoz"] },
  { name: "Izgara balık", ingredients: ["balık", "soğan", "zeytinyağı"] },
  { name: "Izgara biftek", ingredients: ["biftek", "patates", "zeytinyağı"] },
  { name: "Çikolatalı donut", ingredients: ["hamur", "yumurta", "çikolata"] },
  { name: "Balık ekmek", ingredients: ["balık", "ekmek", "soğan"] },
  { name: "Ayran", ingredients: ["yoğurt", "su"] },
  { name: "Cappucino", ingredients: ["cappucino"] },
  { name: "Kremalı Filtre Kahve", ingredients: ["kahve kreması"] },
  { name: "Filtre Kahve (mor)", ingredients: ["filtre kahve", "(mor not) "] },
  { name: "Meyve suyu kokteyli", ingredients: ["su", "karadut", "buz", "çilek"] },
  { name: "Limonata", ingredients: ["2", "buz", "şeker", "nane", "limon"] },
  { name: "Americano Kahve", ingredients: ["kahve", "(kırmızı)"] },
  { name: "Sütlü Kahve", ingredients: ["süt", "kahve", "(kırmızı)"] },
  { name: "Çikolatalı milkshake", ingredients: ["4 buz", "süt", "çikolata", "krema"] },
  { name: "Çay", ingredients: ["çay"] },
  { name: "Meyve suyu", ingredients: ["su", "karadut", "buz", "çilek"] }
];

// sort dishes alphabetically using Turkish locale
dishes.sort((a, b) => a.name.localeCompare(b.name, 'tr'));


const dishListEl = document.getElementById('dishList');
const ordersEl = document.getElementById('orders');
const shoppingEl = document.getElementById('shopping');
const clearBtn = document.getElementById('clearBtn');

let orders = [];
// shoppingCounts maps ingredient -> count
let shoppingCounts = new Map();

function renderDishes() {
  // Group dishes by first letter (Turkish-aware)
  dishListEl.innerHTML = '';
  const groups = new Map();
  dishes.forEach((d, i) => {
    const first = d.name.trim().charAt(0).toUpperCase();
    if (!groups.has(first)) groups.set(first, []);
    groups.get(first).push({ dish: d, index: i });
  });

  // ensure groups are in alphabetical order
  const sortedKeys = Array.from(groups.keys()).sort((a,b) => a.localeCompare(b,'tr'));
  sortedKeys.forEach(letter => {
    const section = document.createElement('section');
    section.className = 'letter-group';

    const h = document.createElement('h3');
    h.textContent = letter;
    section.appendChild(h);

    const ul = document.createElement('ul');
    ul.className = 'dish-list';

    groups.get(letter).forEach(({ dish, index }) => {
      const li = document.createElement('li');
      li.className = 'dish';
      li.tabIndex = 0;
      li.setAttribute('data-index', index);

      li.innerHTML = `<div class="name">${dish.name}</div>` +
                     `<div class="ingredients">${dish.ingredients.slice(0,3).join(', ')}${dish.ingredients.length>3? '...':''}</div>`;

      li.addEventListener('click', () => orderDish(index));
      li.addEventListener('keypress', (e) => { if (e.key === 'Enter') orderDish(index); });

      ul.appendChild(li);
    });

    section.appendChild(ul);
    dishListEl.appendChild(section);
  });
}

function orderDish(index) {
  const dish = dishes[index];
  orders.push(dish.name);
  // increment count for each ingredient (count duplicates if present)
  dish.ingredients.forEach(rawIng => {
    const ing = String(rawIng).trim();
    const prev = shoppingCounts.get(ing) || 0;
    shoppingCounts.set(ing, prev + 1);
  });
  updateUIForOrder(dish);
}

function updateUIForOrder(dish) {
  // add order item
  const li = document.createElement('li');
  li.textContent = `${dish.name} - Sipariş alındı`;
  ordersEl.appendChild(li);

  // show shopping list with counts
  renderShopping();

  // brief highlight animation
  li.style.background = '#6d1ea1ff';
  setTimeout(() => { li.style.background = ''; }, 800);
}

function renderShopping() {
  shoppingEl.innerHTML = '';
  const arr = Array.from(shoppingCounts.entries()).sort((a,b)=> a[0].localeCompare(b[0],'tr'));
  arr.forEach(([item, count]) => {
    const li = document.createElement('li');
    li.textContent = count > 1 ? `${item} (${count})` : item;
    shoppingEl.appendChild(li);
  });
}

clearBtn.addEventListener('click', () => {
  orders = [];
  shoppingCounts.clear();
  ordersEl.innerHTML = '';
  shoppingEl.innerHTML = '';
});

renderDishes();
