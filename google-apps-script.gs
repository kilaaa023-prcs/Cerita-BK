/**
 * ============================================================================
 * GOOGLE APPS SCRIPT — PENERIMA DATA JANJI TEMU RUANG BK (UNINDRA)
 * ============================================================================
 * CARA PASANG (4 LANGKAH):
 * 1. Buka Google Sheets baru (https://sheets.new), beri nama misal: "Data Janji Temu Ruang BK".
 * 2. Klik menu: Ekstensi (Extensions) -> Apps Script.
 * 3. Hapus kode bawaan, lalu copy-paste seluruh kode di file ini dan klik Simpan (Ctrl+S).
 * 4. Klik "Terapkan" (Deploy) -> "Deployment baru" (New deployment):
 *    - Pilih jenis: Aplikasi web (Web app)
 *    - Jalankan sebagai (Execute as): Saya (Me)
 *    - Yang memiliki akses (Who has access): Siapa saja (Anyone)
 *    - Klik "Terapkan" (Deploy), izinkan akses jika diminta, lalu salin URL Web App
 *      (berakhiran /exec) dan tempel ke variabel GOOGLE_SHEET_URL di file script.js.
 * ============================================================================
 */

const SHEET_NAME = 'Janji Temu BK';

function sanitizeCell(value) {
  const text = String(value || '').trim();
  // Cegah injeksi formula spreadsheet jika diawali =, +, -, atau @
  if (/^[=+\-@]/.test(text)) {
    return "'" + text;
  }
  return text;
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.getActiveSheet();
    sheet.setName(SHEET_NAME);
  }

  // Buat baris judul kolom otomatis jika sheet masih kosong
  if (sheet.getLastRow() === 0) {
    const headers = [
      'Waktu Kirim (WIB)',
      'Nama Lengkap',
      'Prodi & Semester',
      'Jenis Layanan',
      'Metode Sesi',
      'Rencana Tanggal',
      'Slot Waktu',
      'No. WhatsApp',
      'Catatan'
    ];
    sheet.appendRow(headers);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function doPost(e) {
  try {
    const sheet = getOrCreateSheet();
    const p = (e && e.parameter) ? e.parameter : {};

    const timestamp = Utilities.formatDate(
      new Date(),
      'Asia/Jakarta',
      'dd/MM/yyyy HH:mm:ss'
    );

    const waRaw = String(p.whatsapp || '').trim();
    const waText = waRaw ? "'" + waRaw : '-';

    sheet.appendRow([
      timestamp,
      sanitizeCell(p.nama),
      sanitizeCell(p.kelas),
      sanitizeCell(p.layanan),
      sanitizeCell(p.metode),
      sanitizeCell(p.tanggalIndonesia || p.tanggal),
      sanitizeCell(p.jam),
      waText,
      sanitizeCell(p.catatan || '-')
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', service: 'Ruang BK Unindra Booking API' }))
    .setMimeType(ContentService.MimeType.JSON);
}
