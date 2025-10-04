
const DELIVERY_PRICE = 350;
const FREE_DELIVERY_THRESHOLD = 4999;
let products = [];
let cart = JSON.parse(localStorage.getItem('flower_cart')||'{}');

function formatRub(n){ return n.toLocaleString('ru-RU') + ' ₽'; }
function updateCartCount(){ const count = Object.values(cart).reduce((s,i)=>s+i.qty,0); const el = document.getElementById('cart-count'); if(el) el.innerText = count; }
function saveCart(){ localStorage.setItem('flower_cart', JSON.stringify(cart)); updateCartCount(); renderCart(); }

function addToCart(id){
  const p = products.find(x=>x.id===id);
  if(!p) return;
  if(!cart[id]) cart[id] = { ...p, qty:0 };
  cart[id].qty += 1;
  // animation
  const img = document.querySelector(`#prod-img-${id}`);
  if(img){
    const flyer = img.cloneNode(true);
    flyer.style.position='fixed';
    const rect = img.getBoundingClientRect();
    flyer.style.left = rect.left+'px';
    flyer.style.top = rect.top+'px';
    flyer.style.width = rect.width+'px';
    flyer.style.zIndex = 9999;
    document.body.appendChild(flyer);
    const cartBtn = document.getElementById('open-cart') || document.getElementById('cart-count');
    const dest = cartBtn ? cartBtn.getBoundingClientRect() : {left:window.innerWidth-60, top:window.innerHeight-60};
    flyer.animate([
      { transform: 'translate(0,0) scale(1)', opacity:1 },
      { transform: `translate(${dest.left-rect.left}px, ${dest.top-rect.top}px) scale(0.2)`, opacity:0.2 }
    ], { duration: 700, easing:'ease-in-out' }).onfinish = ()=> flyer.remove();
  }
  saveCart();
}

function renderProducts(list){
  const container = document.getElementById('products');
  container.innerHTML = '';
  list.forEach(p=>{
    const div = document.createElement('div'); div.className='product';
    div.innerHTML = `
      <img id="prod-img-${p.id}" src="${p.image}" alt="${p.name}" loading="lazy">
      <div class="product-body">
        <h4>${p.name}</h4>
        <div class="meta">${p.type} • ${p.category}</div>
        <div class="actions">
          <div class="price">${p.price.toLocaleString('ru-RU')} ₽</div>
          <button class="btn add-btn primary" onclick="addToCart('${p.id}')">Добавить в корзину</button>
        </div>
      </div>
    `;
    container.appendChild(div);
  });
}

function renderCart(){
  const panel = document.getElementById('cart-panel');
  if(!panel) {
    // create panel
    const p = document.createElement('div'); p.id='cart-panel'; p.className='cart-panel hidden';
    p.innerHTML = `
      <div class="cart-header"><h3>Ваша корзина</h3><button id="close-cart" class="btn">Закрыть</button></div>
      <div id="cart-items" class="cart-items"></div>
      <div class="cart-footer">
        <div>Сумма товаров: <span id="cart-subtotal">0</span> ₽</div>
        <div>Доставка: <span id="cart-delivery">350</span> ₽</div>
        <div><strong>Итого: <span id="cart-total">0</span> ₽</strong></div>
        <button id="checkout" class="btn primary">Оформить заказ</button>
      </div>
    `;
    document.body.appendChild(p);
    document.getElementById('open-cart')?.addEventListener('click', ()=> p.classList.remove('hidden'));
    p.querySelector('#close-cart')?.addEventListener('click', ()=> p.classList.add('hidden'));
    p.querySelector('#checkout')?.addEventListener('click', ()=> alert('Спасибо! Это демо — подключите серверную часть для оформления.'));
  }
  const itemsWrap = document.getElementById('cart-items');
  const subtotalEl = document.getElementById('cart-subtotal');
  const deliveryEl = document.getElementById('cart-delivery');
  const totalEl = document.getElementById('cart-total');
  itemsWrap.innerHTML = '';
  let subtotal = 0;
  Object.values(cart).forEach(item=>{
    if(item.qty<=0) return;
    subtotal += item.price * item.qty;
    const row = document.createElement('div'); row.className='cart-item';
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div style="flex:1">
        <div style="font-weight:600">${item.name}</div>
        <div style="font-size:13px;color:#666">${item.qty} × ${item.price.toLocaleString('ru-RU')} ₽</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px">
        <button class="btn" onclick="changeQty('${item.id}',1)">+</button>
        <button class="btn" onclick="changeQty('${item.id}',-1)">−</button>
      </div>
    `;
    itemsWrap.appendChild(row);
  });
  subtotalEl.innerText = subtotal.toLocaleString('ru-RU');
  const delivery = subtotal > FREE_DELIVERY_THRESHOLD ? 0 : (subtotal===0?0:DELIVERY_PRICE);
  deliveryEl.innerText = delivery.toLocaleString('ru-RU');
  totalEl.innerText = (subtotal + delivery).toLocaleString('ru-RU');
}

function changeQty(id, delta){
  if(!cart[id]) return;
  cart[id].qty += delta;
  if(cart[id].qty<=0) delete cart[id];
  saveCart();
}

window.addEventListener('load', ()=>{
  products = window.__PRODUCTS || [];
  renderProducts(products);
  updateCartCount();
  renderCart();
  const sort = document.getElementById('sort-select');
  if(sort) sort.addEventListener('change', ()=>{
    let list = [...products];
    if(sort.value==='price-asc') list.sort((a,b)=>a.price-b.price);
    else if(sort.value==='price-desc') list.sort((a,b)=>b.price-a.price);
    renderProducts(list);
  });
  document.getElementById('open-cart')?.addEventListener('click', ()=> document.getElementById('cart-panel')?.classList.remove('hidden'));
});
