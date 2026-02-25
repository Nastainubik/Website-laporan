// ================= HELPER =================
function val(id) {
  return Number(document.getElementById(id)?.value) || 0;
}

function setText(id, value) {
  document.getElementById(id).innerText =
    value.toLocaleString("id-ID");
}

// ================= LABA RUGI =================
function hitungLabaRugi() {
  const pendapatan = val("pendapatan");
  const cogs = val("cogs");
  const beban = val("beban");

  const labaKotor = pendapatan - cogs;
  const labaBersih = labaKotor - beban;

  setText("labaKotor", labaKotor);
  setText("labaBersih", labaBersih);
  setText("labaBersihNeraca", labaBersih);

  return labaBersih;
}

// ================= ARUS KAS =================
function hitungArusKas() {
  const modalMasuk = val("modalMasuk");
  const kasMasuk = val("kasMasuk");
  const kasKeluar = val("kasKeluar");
  const capex = val("capex");

  const kasAkhir =
    modalMasuk +
    kasMasuk -
    kasKeluar -
    capex;

  setText("freeCashFlow", kasAkhir);
  setText("kasNeraca", kasAkhir);

  return kasAkhir;
}

// ================= PIUTANG =================
function hitungPiutang() {
  let total = 0;
  document.querySelectorAll(".piutang").forEach(i => {
    total += Number(i.value) || 0;
  });
  setText("totalPiutang", total);
  return total;
}

// ================= NERACA =================
function hitungNeraca(kas, labaBersih, piutang) {
  const persediaan = val("persediaan");
  const peralatan = val("peralatan");

  const totalAset =
    kas +
    persediaan +
    peralatan +
    piutang;

  const utang = val("utang");
  const modalAwal = val("modalAwal");
  const totalEkuitas = modalAwal + labaBersih;

  setText("totalAset", totalAset);
  setText("totalLiabilitas", utang);
  setText("totalEkuitas", totalEkuitas);

  const status = document.getElementById("statusNeraca");

  if (totalAset === utang + totalEkuitas) {
    status.innerText = "NERACA SEIMBANG ✔";
    status.className = "balance-ok";
  } else {
    status.innerText = "NERACA TIDAK SEIMBANG ⚠";
    status.className = "balance-error";
  }
}

// ================= UPDATE SEMUA =================
function updateAll() {
  const labaBersih = hitungLabaRugi();
  const kas = hitungArusKas();
  const piutang = hitungPiutang();

  hitungNeraca(kas, labaBersih, piutang);
}

document.addEventListener("input", updateAll);

// ================= TAMBAH PIUTANG =================
document.getElementById("tambahPiutang").addEventListener("click", () => {
  const row = document.getElementById("tabelPiutang").insertRow();
  row.innerHTML = `
    <td><input type="text"></td>
    <td><input type="text"></td>
    <td><input type="number" class="piutang"></td>
  `;
});

const tanggalInput = document.getElementById("tanggalLaporan");

if (tanggalInput && !tanggalInput.value) {
  const today = new Date().toISOString().split("T")[0];
  tanggalInput.value = today;
}
