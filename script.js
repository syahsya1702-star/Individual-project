// Simulated login: not real security.
const form = document.getElementById('loginForm');
if (form) form.addEventListener('submit', function(event) {
  event.preventDefault();
  if (document.getElementById('username').value === 'admin' && document.getElementById('password').value === '12345') {
    window.location.href = 'dashboard.html';
  } else document.getElementById('error').textContent = 'Invalid username or password.';
});

// Filter table rows.

const search = document.getElementById('search');
if (search) search.addEventListener('input', function() {
  document.querySelectorAll('tbody tr').forEach(row => {
    row.hidden = !row.textContent.toLowerCase().includes(search.value.toLowerCase());
  });
});

// Draw dashboard chart.

const canvas = document.getElementById('salesChart');
if (canvas && typeof Chart !== 'undefined') new Chart(canvas, {
  type: 'bar', data: { labels: ['Jan','Feb','Mar', 'April', 'May'], datasets: [{label:'Completed sales (RM)',data:[45,72,398,65,154],backgroundColor:'#be9b7b'}]},
  options: {responsive:true,maintainAspectRatio:false,scales:{y:{beginAtZero:true}}}
});

// Show / hide password.
const togglePassword = document.getElementById('togglePassword');
const passwordInput = document.getElementById('password');

//Default icon : eye with slash
document.getElementById('eyeIcon').innerHTML =
'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/><line x1="3" y1="3" x2="21" y2="21"/>';

if (togglePassword && passwordInput) {
togglePassword.addEventListener('click', function() {
const show = passwordInput.type === 'password';

passwordInput.type = show ? 'text' : 'password';
togglePassword.setAttribute('aria-pressed', show);
togglePassword.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
togglePassword.title = show ? 'Hide password' : 'Show password';

document.getElementById('eyeIcon').innerHTML = show
? '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>'
: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/><line x1="3" y1="3" x2="21" y2="21"/>';

passwordInput.focus();
});
}

// Placeholder if a product picture is missing.
const placeholder = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='60' height='60'><rect width='60' height='60' fill='#e9dcc9'/><text x='30' y='36' font-size='10' text-anchor='middle' fill='#4B3832'>No image</text></svg>");
document.querySelectorAll('.product-img').forEach(img => {
  const fallback = () => { img.onerror = null; img.src = placeholder; };
  img.addEventListener('error', fallback);
  if (img.complete && img.naturalWidth === 0) fallback();
});

// Product detail page data (edit these details to match your real products).
const PRODUCTS = {
  P001: { name: 'Suhaila Pants', category: 'Pants', price: 16.90, stock: 50,
          description: 'Comfortable everyday pants with a relaxed fit, suitable for casual and daily wear.',
          sizes: ['S', 'M', 'L', 'XL'], colours: ['Black', 'Brown'], material: 'Cotton blend',
          images: ['pictures/p001.jpg'] },
  P002: { name: 'Hanabi Kemeja', category: 'Shirts', price: 16.90, stock: 25,
          description: 'A light kemeja with a floral-inspired look, easy to pair with pants or skirts.',
          sizes: ['S', 'M', 'L'], colours: ['Cream', 'Pink'], material: 'Soft cotton',
          images: ['pictures/p002.jpg'] },
  P003: { name: 'Sunset Pants', category: 'Pants', price: 16.06, stock: 0,
          description: 'Flowy pants in warm sunset tones, light and comfortable to wear.',
          sizes: ['S', 'M', 'L'], colours: ['Orange', 'Rust'], material: 'Light crepe',
          images: ['pictures/p003.jpg'] },
  P004: { name: 'Arsha Pants', category: 'Pants', price: 18.96, stock: 30,
          description: 'Smart-casual pants with a clean cut, good for work or outings.',
          sizes: ['S', 'M', 'L', 'XL'], colours: ['Black', 'Navy'], material: 'Polyester blend',
          images: ['pictures/p004.jpg'] },
  P005: { name: 'Makaila kemeja labuh', category: 'Shirts', price: 25.41, stock: 40,
          description: 'A long-length kemeja offering extra coverage with a modest, elegant look.',
          sizes: ['M', 'L', 'XL'], colours: ['Beige', 'Sage'], material: 'Cotton',
          images: ['pictures/p005.jpg'] },
  P006: { name: 'Alisya Kemeja', category: 'Shirts', price: 19.79, stock: 0,
          description: 'A classic kemeja with a neat collar and comfortable fit.',
          sizes: ['S', 'M', 'L'], colours: ['White', 'Blue'], material: 'Cotton blend',
          images: ['pictures/p006.jpg'] },
  P007: { name: 'Jina Shirt', category: 'Shirts', price: 16.48, stock: 60,
          description: 'A simple, breathable shirt that works for everyday outfits.',
          sizes: ['S', 'M', 'L', 'XL'], colours: ['White', 'Grey'], material: 'Cotton',
          images: ['pictures/p007.jpg'] }
};

const detail = document.getElementById('productDetail');
if (detail) {
  const bigPlaceholder = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><rect width='400' height='400' fill='#e9dcc9'/><text x='200' y='210' font-size='22' text-anchor='middle' fill='#4B3832'>No image yet</text></svg>");
  const id = (new URLSearchParams(window.location.search).get('id') || '').toUpperCase();
  const p = PRODUCTS[id];

  if (!p) {
    detail.innerHTML = '<div class="alert alert-warning">Product not found. <a href="products.html">Back to products</a></div>';
  } else {
    document.title = p.name + ' | PandaEyes';
    const inStock = p.stock > 0;
    detail.innerHTML = `
      <a href="products.html" class="text-dark">&larr; Back to products</a>
      <div class="card p-4 shadow-sm mt-3">
        <div class="row g-4">
          <div class="col-12 col-md-5">
            <img id="mainImg" class="detail-main-img" src="${p.images[0]}" alt="${p.name}">
            <div class="d-flex gap-2 mt-3 flex-wrap" id="thumbs"></div>
          </div>
          <div class="col-12 col-md-7">
            <span class="text-secondary">${p.category} &middot; ${id}</span>
            <h1 class="h2 mt-1">${p.name}</h1>
            <h2 class="h3 text-dark">RM${p.price.toFixed(2)}</h2>
            <span class="badge ${inStock ? 'bg-success' : 'bg-danger'} mb-3">${inStock ? 'In stock' : 'Out of stock'}</span>
            <p>${p.description}</p>
            <table class="table table-sm align-middle">
              <tbody>
                <tr><th scope="row" style="width:35%">Stock amount</th><td>${p.stock} unit${p.stock === 1 ? '' : 's'}</td></tr>
                <tr><th scope="row">Category</th><td>${p.category}</td></tr>
                <tr><th scope="row">Sizes</th><td>${p.sizes.join(', ')}</td></tr>
                <tr><th scope="row">Colours</th><td>${p.colours.join(', ')}</td></tr>
                <tr><th scope="row">Material</th><td>${p.material}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>`;

    const main = document.getElementById('mainImg');
    main.addEventListener('error', () => { main.onerror = null; main.src = bigPlaceholder; });

    // Thumbnails (only shown when a product has more than one picture).
    const thumbs = document.getElementById('thumbs');
    if (p.images.length > 1) p.images.forEach((src, i) => {
      const t = document.createElement('img');
      t.src = src; t.alt = p.name + ' picture ' + (i + 1);
      t.className = 'detail-thumb' + (i === 0 ? ' active' : '');
      t.addEventListener('error', () => { t.onerror = null; t.src = bigPlaceholder; });
      t.addEventListener('click', () => {
        main.src = src;
        thumbs.querySelectorAll('.detail-thumb').forEach(x => x.classList.remove('active'));
        t.classList.add('active');
      });
      thumbs.appendChild(t);
    });
  }
}
