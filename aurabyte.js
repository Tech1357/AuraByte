const cursorDot = document.getElementById('cursor-dot');
const cursorRing = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

function animateCursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  cursorDot.style.left = mx + 'px';
  cursorDot.style.top = my + 'px';
  cursorRing.style.left = rx + 'px';
  cursorRing.style.top = ry + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .menu-card, .gallery-item, .special-item, .exp-card').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
});

// ── NAV SCROLL ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── MENU DATA ──
const menuData = {
  pizzas: [
    { emoji: '🍕', tag: 'Classic', name: 'Margherita Classica', desc: 'San Marzano tomato, fior di latte, fresh basil, extra virgin olive oil, sea salt flakes.', price: '₹820', featured: false },
    { emoji: '🫒', tag: 'Signature', name: 'Truffle Bianca', desc: 'White base, stracciatella, black truffle, wild mushrooms, thyme, roasted garlic.', price: '₹1,380', featured: true },
    { emoji: '🌶️', tag: 'Spicy', name: 'Diavola Inferno', desc: 'Spicy Calabrian salami, nduja spread, chilli oil, smoked mozzarella, honey drizzle.', price: '₹1,060', featured: false },
    { emoji: '🧀', tag: 'Cheese', name: 'Quattro Formaggi', desc: 'Four-cheese blend: gorgonzola, parmigiano, taleggio, fresh ricotta, walnut oil.', price: '₹980', featured: false },
    { emoji: '🥬', tag: 'Veggie', name: 'Garden Verde', desc: 'Pesto base, artichoke hearts, courgette ribbons, sundried tomatoes, arugula.', price: '₹860', featured: false },
    { emoji: '🦐', tag: 'Premium', name: 'Mare Aperto', desc: 'Gamberi, squid, cherry tomato, white wine reduction, lemon zest, parsley oil.', price: '₹1,480', featured: false },
  ],
  pasta: [
    { emoji: '🍝', tag: 'Classic', name: 'Cacio e Pepe', desc: 'Tonnarelli pasta, aged pecorino romano, tellicherry black pepper, pecorino foam.', price: '₹920', featured: false },
    { emoji: '🥩', tag: 'Signature', name: 'Tagliatelle al Ragù', desc: 'Slow-braised wagyu bolognese, handmade egg pasta, parmigiano reggiano.', price: '₹1,260', featured: true },
    { emoji: '🦞', tag: 'Luxe', name: 'Lobster Linguine', desc: 'Boston lobster, cherry tomato, white wine, chilli, garlic, bisque reduction.', price: '₹2,100', featured: false },
    { emoji: '🍄', tag: 'Veggie', name: 'Funghi Porcini', desc: 'Hand-rolled pappardelle, porcini cream, roasted chestnuts, truffle oil, parsley.', price: '₹1,040', featured: false },
    { emoji: '🧆', tag: 'Baked', name: 'Ricotta Gnudi', desc: 'Ricotta dumplings, sage butter, crispy breadcrumbs, heirloom tomato coulis.', price: '₹880', featured: false },
    { emoji: '🫙', tag: 'Comfort', name: 'Lasagne Nonna', desc: 'Layered beef & pork ragù, béchamel, three cheeses, oven-baked in cast iron.', price: '₹1,140', featured: false },
  ],
  drinks: [
    { emoji: '🍸', tag: 'Cocktail', name: 'Aura Negroni', desc: 'Gin, Campari, sweet vermouth, charred orange peel, smoked rosemary atomizer.', price: '₹680', featured: false },
    { emoji: '🍷', tag: 'Wine', name: 'Barolo DOCG 2018', desc: 'La Spinetta single-vineyard Barolo, violet and tar notes, perfect tannic structure.', price: '₹1,800', featured: true },
    { emoji: '🫧', tag: 'Sparkling', name: 'Byte Fizz', desc: 'Prosecco DOC, elderflower cordial, cucumber ribbon, lime, edible gold leaf.', price: '₹580', featured: false },
    { emoji: '☕', tag: 'Hot', name: 'Affogato al Bar', desc: 'Single origin espresso poured over Madagascar vanilla gelato, almond biscotti.', price: '₹420', featured: false },
    { emoji: '🧊', tag: 'Mocktail', name: 'Garden Mist', desc: 'Pressed cucumber, yuzu soda, shiso leaf, lychee, mint, activated charcoal ice.', price: '₹360', featured: false },
    { emoji: '🍹', tag: 'Tropical', name: 'Capri Spritz', desc: 'Aperol, blood orange, basil, sparkling water, Sicilian lemon, dehydrated citrus.', price: '₹620', featured: false },
  ]
};

function renderMenu(category) {
  const grid = document.getElementById('menu-grid');
  grid.innerHTML = '';
  menuData[category].forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'menu-card' + (item.featured ? ' featured' : '') + ' reveal';
    card.style.transitionDelay = (i * 0.08) + 's';
    card.innerHTML = `
      <span class="menu-card-emoji">${item.emoji}</span>
      <div class="menu-card-tag">${item.tag}</div>
      <div class="menu-card-name">${item.name}</div>
      <div class="menu-card-desc">${item.desc}</div>
      <div class="menu-card-footer">
        <span class="menu-card-price">${item.price}</span>
        <button class="menu-card-btn" data-name="${item.name}" aria-label="Add to order">+</button>
      </div>
    `;
    grid.appendChild(card);
    requestAnimationFrame(() => requestAnimationFrame(() => card.classList.add('visible')));
  });

  grid.querySelectorAll('.menu-card-btn').forEach(btn => {
    btn.addEventListener('click', () => showToast(`${btn.dataset.name} added to order`));
  });
  grid.querySelectorAll('button, .menu-card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
  });
}

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    renderMenu(this.dataset.tab);
  });
});

renderMenu('pizzas');

// ── TOAST ──
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// ── RESERVATION ──
document.getElementById('reserve-btn').addEventListener('click', () => {
  showToast('Reservation request sent! We\'ll confirm shortly.');
});

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── COUNTER ANIMATION ──
function animateCount(el, target) {
  let current = 0;
  const step = target / 50;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current) + (target > 20 ? '' : '');
    if (current >= target) clearInterval(timer);
  }, 30);
}

const countObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      animateCount(el, parseInt(el.dataset.count));
      countObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el));

// ── MOBILE MENU ──
const ham = document.getElementById('ham');
const navLinks = document.querySelector('.nav-links');
ham.addEventListener('click', () => {
  const open = navLinks.style.display === 'flex';
  navLinks.style.cssText = open ? '' : 'display:flex;flex-direction:column;position:fixed;top:70px;left:0;right:0;background:rgba(10,10,8,0.97);padding:2rem;gap:1.6rem;border-bottom:1px solid rgba(200,118,42,0.15);z-index:99;';
});
