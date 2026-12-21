// --- AMBIL ELEMEN DOM ---
const btnMotor = document.getElementById("btn-motor");
const btnMobil = document.getElementById("btn-mobil");
const inputDistance = document.getElementById("input-distance");
const checkRush = document.getElementById("check-rush");

const valBase = document.getElementById("val-base");
const valDistanceCost = document.getElementById("val-distance-cost");
const valTotal = document.getElementById("val-total");

// Konfigurasi Tarif per Jenis Kendaraan
const tariffRates = {
    motor: { base: 5000, perKm: 2500 },
    mobil: { base: 10000, perKm: 5000 }
};

let selectedVehicle = "motor";

// --- 1. FORMAT MATA UANG RUPIAH ---
function formatRupiah(amount) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(amount);
}

// --- 2. PILIH KENDARAAN ---
window.selectVehicle = function(type) {
    selectedVehicle = type;

    if (type === "motor") {
        btnMotor.classList.add("active");
        btnMobil.classList.remove("active");
    } else {
        btnMobil.classList.add("active");
        btnMotor.classList.remove("active");
    }

    calculateFare();
};

// --- 3. PILIH JARAK CEPAT ---
window.setDistance = function(km) {
    inputDistance.value = km;
    calculateFare();
};

// --- 4. HITUNG ESTIMASI TARIF ---
function calculateFare() {
    const distance = Math.max(0, parseFloat(inputDistance.value) || 0);
    const rate = tariffRates[selectedVehicle];

    const baseCost = rate.base;
    const distanceCost = distance * rate.perKm;
    let totalCost = baseCost + distanceCost;

    // Tambahan 20% jika mode jam sibuk aktif
    if (checkRush.checked && distance > 0) {
        totalCost = totalCost * 1.2;
    }

    // Tampilkan ke struk rincian
    valBase.textContent = formatRupiah(baseCost);
    valDistanceCost.textContent = formatRupiah(distanceCost);
    valTotal.textContent = formatRupiah(distance > 0 ? totalCost : 0);
}

// --- EVENT LISTENERS ---
inputDistance.addEventListener("input", calculateFare);
checkRush.addEventListener("change", calculateFare);

// Inisialisasi awal saat halaman dibuka
calculateFare();
