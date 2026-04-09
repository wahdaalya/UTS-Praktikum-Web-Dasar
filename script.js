function formatRupiah(angka) {
  return 'Rp ' + angka.toLocaleString('id-ID');
}

let cart = [];

const addCartButtons = document.querySelectorAll('.add-cart-btn');
const produkPilihan = document.getElementById('produkPilihan');

const orderForm = document.getElementById('orderForm');
const successMessage = document.getElementById('successMessage');

const nama = document.getElementById('nama');
const email = document.getElementById('email');
const telepon = document.getElementById('telepon');
const password = document.getElementById('password');
const alamat = document.getElementById('alamat');
const persetujuan = document.getElementById('persetujuan');

const summaryProduk = document.getElementById('summaryProduk');
const summaryUkuran = document.getElementById('summaryUkuran');
const summaryHarga = document.getElementById('summaryHarga');

function updateProdukSelect() {
  produkPilihan.innerHTML = `<option value="">-- Pilih Produk dari Keranjang --</option>`;

  cart.forEach((item) => {
    const option = document.createElement('option');
    option.value = item.name;
    option.textContent = `${item.name} (${item.qty}x)`;
    produkPilihan.appendChild(option);
  });
}

function updateOrderSummary() {
  const produkTerpilih = cart.find((item) => item.name === produkPilihan.value);
  const ukuranDipilih = document.querySelector('input[name="ukuran"]:checked');

  if (produkTerpilih) {
    summaryProduk.textContent = `Produk: ${produkTerpilih.name} (${produkTerpilih.qty}x)`;
    summaryHarga.textContent = `Harga: ${formatRupiah(produkTerpilih.price * produkTerpilih.qty)}`;
  } else {
    summaryProduk.textContent = 'Produk: -';
    summaryHarga.textContent = 'Harga: Rp 0';
  }

  if (ukuranDipilih) {
    summaryUkuran.textContent = `Ukuran: ${ukuranDipilih.value}`;
  } else {
    summaryUkuran.textContent = 'Ukuran: -';
  }
}

function addToCart(name, price) {
  const existingItem = cart.find((item) => item.name === name);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      name: name,
      price: Number(price),
      qty: 1,
    });
  }

  updateProdukSelect();
  updateOrderSummary();
}

addCartButtons.forEach((button) => {
  button.addEventListener('click', function () {
    const name = this.getAttribute('data-name');
    const price = this.getAttribute('data-price');
    addToCart(name, price);
  });
});

produkPilihan.addEventListener('change', updateOrderSummary);

const ukuranRadio = document.querySelectorAll('input[name="ukuran"]');
ukuranRadio.forEach((radio) => {
  radio.addEventListener('change', updateOrderSummary);
});

function setError(id, message) {
  document.getElementById(id).textContent = message;
}

function clearErrors() {
  const errors = document.querySelectorAll('.error');
  errors.forEach((error) => {
    error.textContent = '';
  });
  successMessage.textContent = '';
}

function validateEmail(emailValue) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(emailValue);
}

function validateForm() {
  clearErrors();
  let isValid = true;

  if (nama.value.trim() === '') {
    setError('namaError', 'Nama lengkap wajib diisi.');
    isValid = false;
  }

  if (email.value.trim() === '') {
    setError('emailError', 'Email wajib diisi.');
    isValid = false;
  } else if (!validateEmail(email.value.trim())) {
    setError('emailError', 'Format email tidak valid.');
    isValid = false;
  }

  if (telepon.value.trim() === '') {
    setError('teleponError', 'Nomor telepon wajib diisi.');
    isValid = false;
  } else if (Number(telepon.value) <= 0) {
    setError('teleponError', 'Nomor telepon harus bernilai positif.');
    isValid = false;
  }

  if (password.value.trim() === '') {
    setError('passwordError', 'Kode pesanan wajib diisi.');
    isValid = false;
  } else if (password.value.trim().length < 6) {
    setError('passwordError', 'Kode pesanan minimal 6 karakter.');
    isValid = false;
  }

  if (produkPilihan.value === '') {
    setError('produkError', 'Pilih produk dari keranjang terlebih dahulu.');
    isValid = false;
  }

  const ukuranDipilih = document.querySelector('input[name="ukuran"]:checked');
  if (!ukuranDipilih) {
    setError('ukuranError', 'Silakan pilih ukuran.');
    isValid = false;
  }

  const pembayaranDipilih = document.querySelector('input[name="pembayaran"]:checked');
  if (!pembayaranDipilih) {
    setError('pembayaranError', 'Silakan pilih metode pembayaran.');
    isValid = false;
  }

  if (alamat.value.trim() === '') {
    setError('alamatError', 'Alamat pengiriman wajib diisi.');
    isValid = false;
  }

  if (!persetujuan.checked) {
    setError('persetujuanError', 'Anda harus menyetujui data pesanan.');
    isValid = false;
  }

  return isValid;
}

orderForm.addEventListener('submit', function (event) {
  event.preventDefault();

  if (cart.length === 0) {
    clearErrors();
    setError('produkError', 'Keranjang masih kosong. Tambahkan produk terlebih dahulu.');
    return;
  }

  if (validateForm()) {
    successMessage.textContent =
      "Pesanan berhasil dikirim. Terima kasih telah berbelanja di Wahda's Collection!";
    orderForm.reset();
    cart = [];
    updateProdukSelect();
    updateOrderSummary();
  }
});

let items = [
  { nama: 'Cardigan Knitwear', kategori: 'Outer', harga: 300000 },
  { nama: 'Ivory Bow Blazer', kategori: 'Blazer', harga: 400000 },
  { nama: 'Lace Crop Top', kategori: 'Top', harga: 200000 },
  { nama: 'High Waist Jeans', kategori: 'Denim', harga: 300000 },
];

const dynamicList = document.getElementById('dynamicList');
const namaItem = document.getElementById('namaItem');
const kategoriItem = document.getElementById('kategoriItem');
const hargaItem = document.getElementById('hargaItem');
const tambahItemBtn = document.getElementById('tambahItemBtn');
const dynamicError = document.getElementById('dynamicError');

function renderItems() {
  dynamicList.innerHTML = '';

  items.forEach((item, index) => {
    const card = document.createElement('article');
    card.classList.add('dynamic-card');

    card.innerHTML = `
      <h3>${item.nama}</h3>
      <p>Kategori: ${item.kategori}</p>
      <p class="harga">Harga: ${formatRupiah(item.harga)}</p>
      <button class="delete-btn" data-index="${index}">Hapus</button>
    `;

    dynamicList.appendChild(card);
  });

  const deleteButtons = document.querySelectorAll('.dynamic-card .delete-btn');
  deleteButtons.forEach((button) => {
    button.addEventListener('click', function () {
      const index = this.getAttribute('data-index');
      hapusItem(index);
    });
  });
}

function tambahItem() {
  dynamicError.textContent = '';

  const namaBaru = namaItem.value.trim();
  const kategoriBaru = kategoriItem.value.trim();
  const hargaBaru = hargaItem.value.trim();

  if (namaBaru === '' || kategoriBaru === '' || hargaBaru === '') {
    dynamicError.textContent = 'Semua field item harus diisi.';
    return;
  }

  if (Number(hargaBaru) <= 0) {
    dynamicError.textContent = 'Harga item harus bernilai positif.';
    return;
  }

  items.push({
    nama: namaBaru,
    kategori: kategoriBaru,
    harga: Number(hargaBaru),
  });

  renderItems();

  namaItem.value = '';
  kategoriItem.value = '';
  hargaItem.value = '';
}

function hapusItem(index) {
  items.splice(index, 1);
  renderItems();
}

tambahItemBtn.addEventListener('click', tambahItem);

updateProdukSelect();
updateOrderSummary();
renderItems();
