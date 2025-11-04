// script.js - Diagnosa Kesehatan Mental tanpa emoticon

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("diagnosaForm");
  const hasil = document.getElementById("hasil");
  const lihatHasilBtn = document.getElementById("lihatHasilBtn");

  if (form && hasil && lihatHasilBtn) {
    lihatHasilBtn.addEventListener("click", function () {
      const jawaban = Array.from(form.querySelectorAll("input[type='radio']:checked"));
      if (jawaban.length < 5) {
        hasil.textContent = "Harap jawab semua pertanyaan terlebih dahulu.";
        return;
      }

      let skor = 0;
      jawaban.forEach((j) => {
        if (j.value === "ya") skor++;
      });

      let hasilTes = "";

      if (skor <= 1) {
        hasilTes = "Kondisi mental kamu terlihat stabil. Pertahankan dan tetap jaga kesehatan mentalmu.";
      } else if (skor <= 3) {
        hasilTes = "Kamu menunjukkan tanda-tanda stres sedang. Cobalah untuk beristirahat, berbagi cerita, dan jaga pola tidur.";
      } else {
        hasilTes = "Kamu menunjukkan tanda-tanda stres atau depresi cukup berat. Pertimbangkan untuk berbicara dengan konselor atau tenaga profesional.";
      }

      hasil.textContent = hasilTes;
      simpanHasil(hasilTes);
    });
  }

  function simpanHasil(teks) {
    const riwayat = JSON.parse(localStorage.getItem("riwayatTes")) || [];
    const waktu = new Date().toLocaleString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    riwayat.unshift({
      tanggal: waktu,
      hasil: teks,
    });

    localStorage.setItem("riwayatTes", JSON.stringify(riwayat));
  }

  // Tampilkan riwayat di halaman riwayat.html
  const riwayatContainer = document.getElementById("riwayatContainer");
  if (riwayatContainer) {
    const riwayat = JSON.parse(localStorage.getItem("riwayatTes")) || [];

    if (riwayat.length === 0) {
      riwayatContainer.innerHTML = "<p>Belum ada hasil tes sebelumnya.</p>";
    } else {
      riwayatContainer.innerHTML = riwayat
        .map(
          (r) => `
          <div class="riwayat-box">
            <p><strong>Tanggal:</strong> ${r.tanggal}</p>
            <p><strong>Hasil:</strong> ${r.hasil}</p>
          </div>
        `
        )
        .join("");
    }
  }
});