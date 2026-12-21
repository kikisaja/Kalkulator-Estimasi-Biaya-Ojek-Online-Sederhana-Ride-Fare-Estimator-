# 🛵 Ride Fare Estimator (Kalkulator Estimasi Biaya Ojek Online Sederhana)

Aplikasi kalkulator perkiraan tarif perjalanan transportasi daring (*Ride Fare Estimator*) berbasis JavaScript murni untuk menghitung biaya ongkos berdasarkan pilihan armada (Motor/Mobil), jarak tempuh (km), serta faktor jam sibuk secara *real-time*.

---

## 🎯 Konsep Pembelajaran RPL / Pemrograman Web

1. **Object Lookup Configuration:**
   Menyimpan parameter tarif dasar (*base fare*) dan tarif per kilometer ke dalam objek konfigurasi (`tariffRates`) guna mempermudah pemilihan aturan harga berdasarkan tipe armada.
2. **Conditional Surcharge Calculation:**
   Menerapkan pengali persentase tambahan (`× 1.2`) ketika kotak centang kondisi jam sibuk atau hujan diaktifkan oleh pengguna.
3. **Currency Formatting (`Intl.NumberFormat`):**
   Memformat hasil kalkulasi biaya ke dalam standar mata uang Rupiah (`IDR`) secara otomatis tanpa angka desimal.

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Pemilih armada motor/mobil, input jarak km, & struk rincian biaya
├── style.css        # Desain Neobrutalism hijau-pop, kartu tombol armada, & struk tarif
└── script.js        # Konfigurasi tarif kendaraan, kalkulator jarak, & formatter Rupiah
