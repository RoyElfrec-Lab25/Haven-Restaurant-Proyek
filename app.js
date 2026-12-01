// 1. Registrasi Service Worker PWA
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('js/sw.js')
      .then((reg) => console.log('PWA Service Worker Terdaftar:', reg.scope))
      .catch((err) => console.log('PWA Service Worker Gagal:', err));
  });
}

// 2. Logika Generator Nomor Antrean Otomatis & Reservasi / Pesanan
document.addEventListener('DOMContentLoaded', () => {
  
  // Penanganan Form Reservasi Meja
  const resForm = document.getElementById('reservation-form');
  if (resForm) {
    resForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('res-name').value.trim();
      const phone = document.getElementById('res-phone').value.trim();
      const guests = document.getElementById('res-guests').value;
      const date = document.getElementById('res-date').value;

      // Hasilkan Nomor Antrean Kombinasi "HAVEN-R-xxx"
      const queueNum = 'HAVEN-R-' + Math.floor(100 + Math.random() * 900);

      // Tampilkan Tiket Antrean 3D
      document.getElementById('ticket-name').innerText = name;
      document.getElementById('ticket-phone').innerText = phone;
      document.getElementById('ticket-details').innerText = `Jumlah: ${guests} Tamu | Tanggal: ${date}`;
      document.getElementById('ticket-number').innerText = queueNum;

      document.getElementById('queue-ticket').style.display = 'block';
      resForm.reset();
    });
  }

  // Penanganan Form Pemesanan Makanan/Minuman
  const orderForm = document.getElementById('order-form');
  if (orderForm) {
    orderForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('ord-name').value.trim();
      const phone = document.getElementById('ord-phone').value.trim();
      const items = document.getElementById('ord-items').value;

      // Hasilkan Nomor Antrean Kombinasi "HAVEN-O-xxx"
      const queueNum = 'HAVEN-O-' + Math.floor(100 + Math.random() * 900);

      // Tampilkan Tiket Antrean Pemesanan 3D
      document.getElementById('ticket-name').innerText = name;
      document.getElementById('ticket-phone').innerText = phone;
      document.getElementById('ticket-details').innerText = `Pesanan: ${items}`;
      document.getElementById('ticket-number').innerText = queueNum;

      document.getElementById('queue-ticket').style.display = 'block';
      orderForm.reset();
    });
  }
});