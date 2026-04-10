const form = document.getElementById('borrowForm');

form.addEventListener('submit', function(event) {
  event.preventDefault();

  document.querySelectorAll('.error').forEach(item => item.textContent = '');

  let isValid = true;

  const fullname = document.getElementById('fullname').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const book = document.getElementById('book').value;
  const member = document.querySelector('input[name="member"]:checked');
  const agree = document.getElementById('agree').checked;

  if (fullname === '') {
    document.getElementById('fullnameError').textContent = 'Nama lengkap wajib diisi';
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === '') {
    document.getElementById('emailError').textContent = 'Email wajib diisi';
    isValid = false;
  } else if (!emailPattern.test(email)) {
    document.getElementById('emailError').textContent = 'Format email tidak valid';
    isValid = false;
  }

  if (phone === '') {
    document.getElementById('phoneError').textContent = 'Nomor telepon wajib diisi';
    isValid = false;
  } else if (parseInt(phone) <= 0) {
    document.getElementById('phoneError').textContent = 'Nomor telepon harus lebih dari 0';
    isValid = false;
  }

  if (book === '') {
    document.getElementById('bookError').textContent = 'Silakan pilih buku';
    isValid = false;
  }

  if (!member) {
    document.getElementById('memberError').textContent = 'Pilih jenis keanggotaan';
    isValid = false;
  }

  if (!agree) {
    document.getElementById('agreeError').textContent = 'Anda harus menyetujui syarat';
    isValid = false;
  }

  if (isValid) {
    alert('Peminjaman berhasil diajukan');
    form.reset();
  }
});

const items = [
  { title: 'Artikel HTML Dasar' },
  { title: 'Belajar CSS Flexbox' },
  { title: 'Dasar JavaScript DOM' },
  { title: 'Panduan UI/UX Website' }
];

function renderItems() {
  const container = document.getElementById('itemContainer');
  container.innerHTML = '';

  items.forEach((item, index) => {
    container.innerHTML += `
      <div class="item-card">
        <h3>${item.title}</h3>
        <button onclick="deleteItem(${index})">Hapus</button>
      </div>
    `;
  });
}

function addItem() {
  const input = document.getElementById('newItem');

  if (input.value.trim() !== '') {
    items.push({ title: input.value.trim() });
    input.value = '';
    renderItems();
  }
}

function deleteItem(index) {
  items.splice(index, 1);
  renderItems();
}

renderItems();

