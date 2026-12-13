OUR WEDDING JEWELRY — PAKET PEMASANGAN ANDROID
================================================

PENTING
-------
Paket ini menggunakan Google Apps Script sebagai tempat menjalankan website,
dan Google Sheets pribadi untuk menyimpan jawaban. Dengan cara ini, password
admin diperiksa di server, bukan ditulis di halaman publik.

File:
- Code.gs     : backend, setup spreadsheet, simpan pilihan, login admin
- Index.html  : halaman pilihan desain
- Admin.html  : halaman admin
- README_SETUP.txt : panduan ini

A. BUAT PROJECT GOOGLE APPS SCRIPT
----------------------------------
1. Buka Chrome Android dan aktifkan "Situs desktop" jika tampilan terlalu sempit.
2. Buka https://script.google.com/
3. Login ke akun Google milikmu.
4. Tekan New project / Projek baru.
5. Ubah nama project menjadi OUR WEDDING JEWELRY.
6. Buka file Code.gs, hapus isi contoh, lalu salin seluruh isi Code.gs dari paket ini.
7. Tekan tombol + di samping Files, pilih HTML.
8. Buat file HTML bernama Index (tanpa .html), lalu salin isi Index.html.
9. Buat satu file HTML lagi bernama Admin, lalu salin isi Admin.html.
10. Tekan Save.

B. BUAT DATABASE PRIBADI
------------------------
1. Di daftar fungsi bagian atas, pilih initialize.
2. Tekan Run / Jalankan.
3. Setujui izin Google yang diminta.
4. Fungsi ini membuat Google Sheet pribadi bernama
   "OUR WEDDING JEWELRY - Private Responses".
5. Di Apps Script, buka Project Settings / Setelan project (ikon roda gigi).
6. Cari Script Properties / Properti skrip lalu tekan Add script property.
7. Isi:
   Property: ADMIN_PASSWORD
   Value: buat password panjang yang tidak mudah ditebak.
8. Simpan. Jangan membagikan password ini kepada orang lain.

C. TERBITKAN WEBSITE
--------------------
1. Tekan Deploy > New deployment.
2. Pilih jenis deployment: Web app.
3. Description: OUR WEDDING JEWELRY.
4. Execute as: Me.
5. Who has access: Anyone.
6. Tekan Deploy dan setujui izin yang diminta.
7. Salin URL Web app yang berakhiran /exec. Itulah alamat website.
8. Halaman utama: buka URL /exec.
9. Halaman admin: tambahkan ?page=admin di belakang URL /exec.
   Contoh: https://script.google.com/macros/s/DEPLOYMENT_ID/exec?page=admin

D. UJI COBA
------------
1. Buka URL utama dari browser lain atau mode samaran.
2. Pilih 1 sampai 3 desain dan kirim.
3. Buka URL admin dengan ?page=admin.
4. Masukkan password admin.
5. Pastikan kiriman muncul di halaman admin dan Google Sheet pribadi.

E. JIKA ADA PERUBAHAN KODE
--------------------------
1. Simpan perubahan.
2. Buka Deploy > Manage deployments.
3. Tekan ikon pensil pada deployment aktif.
4. Pada Version, pilih New version.
5. Tekan Deploy. URL web app biasanya tetap sama.

CATATAN PENTING
---------------
- Pilihan desain pada paket ini adalah contoh visual sementara, bukan foto cincin
  yang pernah kamu unggah sebelumnya. Foto-foto tersebut tidak tersedia di
  paket kerja ini. Kamu bisa mengganti kartu desain dengan foto milikmu nanti.
- Google Sheet berisi hasil pilihan dan sebaiknya tetap Private. Jangan ubah
  akses Sheet menjadi Anyone.
- Web app harus diatur Execute as: Me agar Apps Script dapat menulis ke Sheet.
- Karena akses web app dipilih Anyone, siapa pun yang memiliki URL utama dapat
  mengirim pilihan. Hanya halaman admin yang memerlukan password untuk membaca
  hasil melalui fungsi server.
- Simpan password admin dan URL deployment dengan aman.
- Jika akun Google atau kebijakan organisasi membatasi pilihan "Anyone", gunakan
  akun Google pribadi yang mengizinkan deployment web app.
- Paket ini tidak memerlukan GitHub Pages. Repository GitHub yang sebelumnya
  dibuat boleh dibiarkan; website ini berjalan dari URL Apps Script.
