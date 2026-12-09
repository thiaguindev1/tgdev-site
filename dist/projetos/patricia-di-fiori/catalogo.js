import {categories, products} from './menu.js';
import {byId, lineKey, lineTotal, missingMinimum, restore, unitPrice} from './cart.js';

const shopPhone = '5561984408157';
const destination = '5WF6+HG5 Taguatinga, Brasília - DF';
const route = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(destination);
const storageKey = 'di-fiori-natal-v1';
const money = new Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'});
const decimal = new Intl.NumberFormat('pt-BR',{maximumFractionDigits:2});
const $ = selector => document.querySelector(selector);
const brl = cents => money.format(cents / 100);
const order = $('#order');
const notes = $('#notes');
const orderLink = $('#order-link');
const cartItems = $('#cart-items');

let lines = [];
let toastTimer;
try { lines = restore(JSON.parse(localStorage.getItem(storageKey))); } catch {}

function el(tag, value, className) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function persist() {
  try { localStorage.setItem(storageKey, JSON.stringify(lines)); } catch {}
}

function save() {
  persist();
  renderCart();
}

function announce(message) {
  $('#toast').textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('#toast').textContent = ''; }, 2100);
}

function addProduct(product, variant, extra) {
  const line = {id:product.id, variant, extra, quantity:product.groupMinimum ?? product.minimum ?? 1};
  const existing = lines.find(item => lineKey(item) === lineKey(line));
  if (existing) {
    existing.quantity = Math.min(999, Math.round((existing.quantity + (product.kg ? product.minimum : 1)) * 100) / 100);
  } else {
    if (product.groupMinimum && lines.some(item => item.id === product.id)) line.quantity = 1;
    lines.push(line);
  }
  save();
  announce(product.name + ' na encomenda');
}

function productDetails(product) {
  const details = [];
  if (product.desc) details.push(product.desc);
  if (['travessas','paves','tacas','torteletes','banoffe'].includes(product.id)) {
    details.push('Venda por unidade. A partir de 1,5 kg. Serve aproximadamente 10 a 12 pessoas.');
  }
  if (product.kg) details.push('Pedido mínimo: ' + decimal.format(product.minimum) + ' kg.');
  if (product.option) details.push(product.option + ': ' + product.variants.map(([name]) => name).join(', ') + '.');
  return details;
}

function makeCard(product, index) {
  const card = el('article',undefined,'catalog-card');
  const photo = el('img');
  photo.src = 'assets/' + product.photo + '.webp';
  photo.alt = product.contain || product.id === 'tortas' ? 'Foto da categoria ' + product.name : product.name;
  if (index >= 3) photo.loading = 'lazy';
  if (product.contain) photo.className = 'contain';
  const body = el('div',undefined,'card-body');
  body.append(el('h3',product.name));
  const details = el('details');
  details.append(el('summary','Detalhes do produto'));
  const facts = productDetails(product);
  if (facts.length) body.append(el('p',facts[0],'product-intro'));
  for (const fact of facts.slice(1)) details.append(el('p',fact));
  if (!facts.length) details.append(el('p','Venda por unidade.'));
  if (facts.length > 1) body.append(details);
  const variant = el('select');
  for (const [index,[name, price]] of product.variants.entries()) {
    const option = el('option', name + (product.price ? '' : ' · ' + brl(price)));
    option.value = index;
    variant.append(option);
  }
  if (product.option) {
    const label = el('label',product.option);
    label.append(variant);
    body.append(label);
  }
  const extra = el('input');
  extra.type = 'checkbox';
  if (product.extra) {
    const label = el('label',undefined,'order-option');
    label.append(extra,'Tema e topo +' + brl(product.extra));
    body.append(label);
  }
  const price = el('strong',undefined,'price');
  const updatePrice = () => {
    price.textContent = brl(unitPrice(product,variant.selectedIndex,extra.checked,1));
    if (product.kg) price.append(' ',el('small','/ kg'));
  };
  variant.addEventListener('change',updatePrice);
  extra.addEventListener('change',updatePrice);
  updatePrice();
  const add = el('button','Adicionar');
  add.type = 'button';
  add.setAttribute('aria-label','Adicionar ' + product.name);
  add.addEventListener('click',() => addProduct(product,variant.selectedIndex,extra.checked));
  const bottom = el('div',undefined,'card-bottom');
  bottom.append(price,add);
  body.append(bottom);
  card.dataset.product = product.id;
  card.append(photo,body);
  return card;
}

const filters = ['Todos', ...categories].map(category => {
  const button = el('button',category);
  button.type = 'button';
  button.addEventListener('click',() => displayCategory(category));
  return button;
});
$('#filters').append(...filters);
function displayCategory(category) {
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.textContent === category)));
  const list = category === 'Todos' ? products : products.filter(product => product.category === category);
  $('#products').replaceChildren(...list.map(makeCard));
}
displayCategory('Todos');

function describeLine(line) {
  const product = byId.get(line.id);
  const variant = product.variants[line.variant][0];
  return product.name + (variant ? ' (' + variant + ')' : '') + (line.extra ? ' com tema e topo' : '');
}

function updateOrderLink() {
  const blocked = products.find(product => missingMinimum(lines,product) > 0);
  if (blocked || !lines.length) {
    orderLink.removeAttribute('href');
    orderLink.setAttribute('aria-disabled','true');
    orderLink.textContent = blocked ? 'Adicione ' + missingMinimum(lines,blocked) + ' un. de chocotone trufado P' : 'Enviar encomenda pelo WhatsApp';
    return;
  }
  const items = lines.map(line => {
    const unit = byId.get(line.id).kg ? ' kg' : ' un.';
    return '• ' + decimal.format(line.quantity) + unit + ' — ' + describeLine(line) + ' — ' + brl(lineTotal(line));
  });
  const summary = ['Olá! Gostaria de consultar a disponibilidade desta encomenda de Natal:', '', ...items, '', 'Subtotal: ' + $('#total').textContent];
  if (notes.value.trim()) summary.push('Observações: ' + notes.value.trim());
  orderLink.href = 'https://wa.me/' + shopPhone + '?text=' + encodeURIComponent(summary.join('\n'));
  orderLink.removeAttribute('aria-disabled');
  orderLink.textContent = 'Enviar encomenda pelo WhatsApp';
}

function cartRow(line) {
  const product = byId.get(line.id);
  const row = el('article',undefined,'cart-line');
  const heading = el('div',undefined,'line-top');
  const amount = el('strong',brl(lineTotal(line)));
  heading.append(el('strong',describeLine(line)),amount);
  const controls = el('div',undefined,'line-controls');
  const label = el('label',product.kg ? 'Peso (kg)' : 'Quantidade');
  const quantity = el('input');
  quantity.type = 'number';
  quantity.min = product.minimum ?? 1;
  quantity.max = 999;
  quantity.step = product.kg ? '.01' : '1';
  quantity.value = line.quantity;
  quantity.setAttribute('aria-label',(product.kg ? 'Peso de ' : 'Quantidade de ') + describeLine(line));
  quantity.addEventListener('input',() => {
    if (!quantity.value || !quantity.validity.valid) return;
    line.quantity = quantity.valueAsNumber;
    amount.textContent = brl(lineTotal(line));
    persist();
    updateTotal();
  });
  quantity.addEventListener('change',() => { quantity.value = line.quantity; });
  const remove = el('button','Remover');
  remove.type = 'button';
  remove.addEventListener('click',() => {
    const index = lines.indexOf(line);
    lines.splice(index,1);
    save();
    const buttons = cartItems.querySelectorAll('button');
    (buttons[Math.min(index,buttons.length-1)] ?? order.querySelector('.close')).focus();
  });
  controls.append(label,quantity,remove);
  row.append(heading);
  const facts = productDetails(product).filter(fact => !product.option || !fact.startsWith(product.option + ':'));
  for (const fact of facts) row.append(el('p',fact));
  row.append(el('p',brl(unitPrice(product,line.variant,line.extra,line.quantity)) + (product.kg ? ' por kg' : ' por unidade')),controls);
  return row;
}

function renderCart() {
  document.querySelectorAll('[data-count]').forEach(node => { node.textContent = lines.length; });
  $('.mobile-basket').hidden = !lines.length;
  $('#checkout').hidden = !lines.length;
  cartItems.replaceChildren(...(lines.length ? lines.map(cartRow) : [el('p','Sua encomenda está vazia. Adicione produtos pelo cardápio.')]));
  updateTotal();
}

function updateTotal() {
  $('#total').textContent = brl(lines.reduce((sum,line) => sum + lineTotal(line),0));
  updateOrderLink();
}

document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click',() => order.showModal()));
document.querySelectorAll('[data-route]').forEach(link => { link.href = route; });
notes.addEventListener('input',updateOrderLink);
renderCart();
