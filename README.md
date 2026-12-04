<div align="center">
<img width="1402" height="1122" alt="image" src="https://github.com/user-attachments/assets/02c219c8-60e3-4c24-9b4e-5dadad70625d" />
</div>

K4 Store merupakan sebuah toko minimarket yang menyediakan berbagai kebutuhan sehari-hari bagi masyarakat. Toko ini memiliki tampilan yang bersih, rapi, dan menarik dengan warna merah, biru, serta kuning sebagai identitas tokonya. Di dalam toko tersedia berbagai produk seperti makanan, minuman, sembako, perlengkapan rumah tangga, dan kebutuhan pribadi. Penataan barang dilakukan secara teratur pada rak-rak sehingga pelanggan dapat menemukan barang yang dibutuhkan dengan mudah. K4 Store juga menyediakan area kasir untuk memudahkan proses pembayaran pelanggan. Dengan konsep yang praktis dan lengkap, K4 Store menjadi tempat yang nyaman untuk memenuhi kebutuhan sehari-hari.

## Menjalankan K4STORE

Gunakan Node.js 24 LTS. Dari folder repositori, jalankan:

```bash
npm ci
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) untuk mencoba aplikasi. Mode demo menyimpan data di browser. Katalog dan transaksi pada akun Google menggunakan Firestore.

```bash
npm run lint
npm run build
```

Untuk menjalankan sinkronisasi cloud, aktifkan Google Sign-In di Firebase Authentication, tambahkan domain aplikasi sebagai domain resmi, dan terapkan `firestore.rules` pada database yang tercantum di `firebase-applet-config.json`. Admin dapat menambahkan produk lewat Inventaris atau mengimpor katalog dari Google Sheets. Hubungkan Google Workspace dari menu sinkronisasi untuk memberi izin Drive dan Sheets. Metode pembayaran digital di proyek ini masih berupa simulasi.

## Deploy ke Vercel

1. Push kode proyek ke GitHub, lalu di Vercel pilih **Add New → Project** dan impor repositori K4STORE.
2. Gunakan root repositori yang berisi `package.json` dan `vercel.json`. Pilih **Deploy**. Proyek menggunakan Node.js 24.x, preset Vite, instalasi `npm ci`, dan build `npm run build`.
3. Setelah deploy selesai, buka domain yang diberikan Vercel. Untuk mengaktifkan login Google, tambahkan hostname tersebut ke **Firebase Console → Authentication → Settings → Authorized domains**. Tambahkan hostname preview juga jika ingin menguji login di URL preview.

File `index.html` di root adalah titik masuk Vite. Hasil build berada di `dist/index.html` dan `dist/assets/`. Vercel menggunakan folder `dist` sebagai situs statis. Autentikasi dan database tetap menggunakan Firebase yang dikonfigurasi di `firebase-applet-config.json`.
