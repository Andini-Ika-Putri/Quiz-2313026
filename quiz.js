// Kelas induk (Parent Class)
class Karyawan {
  constructor(nama, gaji) {
    this.nama = nama;
    this.gaji = gaji;
  }

  // Method yang akan dioverride di subclass
  hitungBonus() {
    return 0;
  }
}

// Kelas turunan untuk Karyawan Tetap
class KaryawanTetap extends Karyawan {
  hitungBonus() {
    return this.gaji * 0.10; // Bonus 10%
  }
}

// Kelas turunan untuk Karyawan Kontrak
class KaryawanKontrak extends Karyawan {
  hitungBonus() {
    return this.gaji * 0.05; // Bonus 5%
  }
}

// Membuat daftar karyawan (menggunakan polymorphism)
const daftarKaryawan = [
  new KaryawanTetap("Budi", 8000000),
  new KaryawanKontrak("Sita", 6000000)
];

// Menampilkan bonus masing-masing dan menghitung total bonus
let totalBonus = 0;

console.log("=== Daftar Bonus Karyawan ===");
daftarKaryawan.forEach((karyawan) => {
  const Bonus = karyawan.hitungBonus();
  console.log(`${karyawan.nama} (${karyawan.constructor.name}): Rp ${Bonus.toLocaleString()}`);
  totalBonus += Bonus;
});

console.log("==============================");
console.log(`Total Bonus Seluruh Karyawan: Rp ${totalBonus.toLocaleString()}`);