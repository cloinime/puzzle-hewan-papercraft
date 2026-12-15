# Dokumen Perancangan Game: **Kertas Ria — Puzzle Hewan Interaktif**

Dokumen ini merangkum perancangan lengkap game edukasi **Puzzle Hewan Interaktif** bergaya **Papercraft** yang dirancang khusus untuk anak usia **2–3 tahun** pada platform **Website** dengan orientasi **Landscape (Horizontal)**.

---

## 1. Konsep Umum & Tujuan Edukasi

- **Judul Game**: *Kertas Ria — Puzzle Hewan Interaktif*
- **Target Pengguna**: Anak usia 2–3 tahun (PAUD / Balita) dengan pendampingan ringan orang tua atau guru.
- **Platform & Orientasi**: Website (HTML5/CSS3/JS responsif, dapat dibuka langsung di browser laptop, tablet, maupun papan interaktif) dalam orientasi **Landscape (Horizontal)**.
- **Filosofi Bermain**:
  - **Belajar Sambil Bermain Tanpa Tekanan**: Tidak ada timer/hitung mundur, tidak ada sistem "kalah" atau "nyawa habis".
  - **Antarmuka Ramah Balita**: Minim teks, mengandalkan ikon visual yang jelas, tombol berukuran besar (minimal 64–84 px), kontras tinggi, dan respons sentuhan yang empuk.
  - **Stimulasi Multisensori**: Menggabungkan visual papercraft cerah, gerak motorik halus (geser potongan), efek suara khas hewan, dan narasi edukatif ramah berbahasa Indonesia.

---

## 2. Tampilan Visual & Gaya Desain (Papercraft)

- **Gaya Seni**: **Papercraft (Kerajinan Kertas Berlapis)**
  - Setiap hewan disusun dari potongan kertas warna-warni berlapis (*layered paper cutout*) dengan garis tepi putih seperti stiker potong (*die-cut*), efek lipatan tengah halus (*fold crease*), dan bayangan lembut bertingkat (*drop shadow*).
  - Tekstur kertas halus (*paper grain*) melapisi papan permainan, tombol, dan potongan puzzle agar terasa nyata seperti bermain kerajinan kertas di meja prakarya.
- **Palet Warna & Suasana**:
  - Warna **cerah, mencolok, dan kontras tinggi** (biru langit cerah, kuning matahari, hijau rumput segar, oranye hangat, merah koral, ungu ceria) agar mudah menarik fokus visual balita.
  - Latar belakang diorama menyesuaikan **4 habitat kategori hewan**:
    1. **Hewan Ternak**: Langit cerah, awan kertas, perbukitan hijau, lumbung merah.
    2. **Hewan Darat**: Matahari keemasan, bukit sabana, pepohonan daun kertas rimbun.
    3. **Hewan Laut**: Gelombang laut biru-toska berlapis, terumbu karang warna-warni, gelembung kertas.
    4. **Hewan Burung**: Langit biru cerah, pelangi kertas pastel-cerah, awan lembut, ranting pohon.

---

## 3. Mekanisme Permainan (Gameplay)

### A. Model Puzzle: Drag and Drop (Geser Potongan)
1. **Papan Puzzle (Sisi Kiri–Tengah)**: Menampilkan siluet cekung (*recessed paper slot*) berbentuk bagian-bagian tubuh hewan lengkap dengan garis putus-putus lembut dan bayangan warna tipis sebagai panduan visual balita.
2. **Baki Potongan (Sisi Kanan)**: Menampilkan potongan-potongan tubuh hewan (kepala, badan, sayap, ekor, telinga, dll.) berukuran besar dan mudah digenggam/digeser memakai mouse maupun jari (*touchscreen*).
3. **Magnetic Snap Ramah Balita**:
   - Saat potongan digeser, ukurannya membesar lembut dengan bayangan terangkat seperti kertas yang diangkat dari meja.
   - Saat mendekati area target yang benar, slot target akan bersinar dan berdenyut hangat.
   - Radius tempel (*snap radius*) dibuat luas sehingga motorik halus anak 2–3 tahun tetap merasa mudah dan berhasil.
4. **Umpan Balik Interaktif**:
   - **Saat Berhasil Menempel**: Efek bunyi *chime* ceria, percikan bintang kertas, potongan memantul empuk, dan pujian singkat narator (*"Hebat!"*, *"Pintar!"*, *"Yey, pas!"*).
   - **Saat Salah Posisi**: Potongan bergoyang lucu (*wiggle*) dengan bunyi *boing* lembut (tanpa tanda silang merah yang menakutkan), lalu kembali mulus ke baki disertai suara ramah (*"Ups, coba lagi ya!"*).
5. **Petunjuk Otomatis (Auto-Hint)**:
   - Jika anak diam selama ±8 detik (atau menekan tombol **Lampu Petunjuk**), animasi tangan kertas bergerak lembut menunjukkan potongan yang harus digeser menuju slot tujuannya, sambil menyorot slot tersebut dengan cahaya berkedip halus.
6. **Tombol Kontrol Besar**:
   - **Beranda / Peta Level**, **Ulangi Level**, **Petunjuk (Lampu)**, **Dengarkan Suara Hewan**, **Mode Audio**, dan **Album Koleksi**.

---

## 4. Opsi 3 Tingkat Kesulitan & Daftar Lengkap 30 Hewan (Level 1–30)

Game ini mencakup **30 karakter hewan papercraft** lintas **8 kategori** (Ternak, Laut, Darat, Burung + 20 hewan tambahan kategori **Karnivora, Omnivora, Herbivora, dan Amfibi**) dengan **3 Tingkat Kesulitan**:

- **🟢 Mudah Banget**: 2–5 potongan besar & panduan siluet warna jelas, *magnetic snap* ekstra luas, petunjuk otomatis cepat (7 detik).
- **🟡 Lumayan *(Standar Progres)***: Mengikuti pola peningkatan bertahap: **L1 = 2**, **L2–L3 = 3**, **L4–L5 = 4 potong**, **L6–L7 = 5 potong**, **L8 = 6 potong**, **L9–L10 = 8 potong**, lalu berlanjut bertahap **4 → 5 → 6 → 8 potong** pada kategori Karnivora, Omnivora, Herbivora, dan Amfibi.
- **🔴 Susah Banget**: 6–15 potongan **jigsaw papercraft** saling mengunci (*interlocking*), panduan siluet minimalis, *snap* presisi, tanpa petunjuk otomatis (tombol `💡` manual tetap aktif).

### A. Level 1–10 (Kategori Dasar)

| Level | Hewan | Kategori | 🟢 Mudah Banget | 🟡 Lumayan | 🔴 Susah Banget |
| :---: | :--- | :--- | :---: | :---: | :---: |
| **1** | Sapi | Hewan Ternak | 2 potong | 2 potong | 6 potong |
| **2** | Ikan | Hewan Laut | 2 potong | 3 potong | 6 potong |
| **3** | Bebek | Hewan Burung | 2 potong | 3 potong | 6 potong |
| **4** | Ayam | Hewan Ternak | 3 potong | **4 potong** | 8 potong |
| **5** | Gajah | Hewan Darat | 3 potong | **4 potong** | 8 potong |
| **6** | Kura-kura | Hewan Laut | 4 potong | **5 potong** | 9 potong |
| **7** | Singa | Hewan Darat | 4 potong | **5 potong** | 9 potong |
| **8** | Burung Hantu | Hewan Burung | 4 potong | **6 potong** | 12 potong |
| **9** | Paus | Hewan Laut | 5 potong | **8 potong** | 12 potong |
| **10** | Jerapah | Hewan Darat | 5 potong | **8 potong** | 12 potong |

### B. Level 11–30 (20 Hewan Tambahan: Karnivora, Omnivora, Herbivora, & Amfibi)

| Level | Kategori | Daftar 5 Hewan | 🟢 Mudah Banget | 🟡 Lumayan | 🔴 Susah Banget |
| :---: | :--- | :--- | :---: | :---: | :---: |
| **11–15** | **🐯 Karnivora** | Harimau, Buaya, Hiu, Serigala, Elang | 2 potong | **4 potong** | 8 potong |
| **16–20** | **🐻 Omnivora** | Beruang, Monyet, Babi, Landak, Rakun | 3 potong | **5 potong** | 9 potong |
| **21–25** | **🐼 Herbivora** | Panda, Kelinci, Rusa, Zebra, Koala | 4 potong | **6 potong** | 12 potong |
| **26–30** | **🐸 Amfibi** | Katak, Kodok, Salamander, Axolotl, Kadal Air | 5 potong | **8 potong** | 15 potong |

---

## 4B. Mode Multiplayer — Adu Cepat Dapat Poin!

Selain Mode Solo (santai tanpa timer), tersedia **Mode Multiplayer (👥 Adu Cepat)** di mana pemain yang paling cepat menyelesaikan puzzle mendapatkan poin tertinggi:

1. **⚡ Balapan Layar Belah (2 Pemain Bersamaan — Multi-Touch)**:
   - Layar mendatar terbelah dua sisi (**Tim Biru vs Tim Oranye**), mendukung sentuhan bersamaan (*multi-touch*) untuk tablet/papan interaktif!
   - Pemain pertama yang menuntaskan puzzle ronde langsung mendapat stempel **⚡ TERCEPAT!** dan **+100 Poin + Bonus Kecepatan**, sementara pemain kedua tetap mendapat poin partisipasi dari potongan yang sudah terpasang.
2. **⏱️ Adu Cepat Bergiliran (2–4 Pemain)**:
   - Cocok untuk laptop dengan 1 mouse atau bermain berkelompok di kelas (2, 3, atau 4 pemain dengan avatar hewan lucu dan nama yang bisa diedit).
   - Setiap pemain mendapat giliran menyelesaikan hewan yang sama sambil dicatat waktunya. Setelah semua selesai, urutan waktu tercepat mendapat poin tertinggi (**#1: +100 + bonus cepat**, **#2: +65**, **#3: +45**, **#4: +30**).
3. **Pilihan Ronde & Podium Juara**:
   - Tersedia pilihan **1 Ronde, 3 Ronde, atau 5 Ronde** dengan hewan bertahap, diakhiri perayaan **Podium Juara**, hujan konfeti, narasi pengumuman pemenang Bahasa Indonesia, serta **+25 Bonus Koin** ke koleksi!

---

## 5. Audio, Musik, & Narasi Bahasa Indonesia

Tersedia **3 Mode Audio** yang dapat dipilih melalui tombol audio besar (ditambah opsi senyap):
1. **Musik Ceria + Narator Bahasa Indonesia** *(Default)*: Melodi marimba/xilofon ceria bertempo santai + suara narator ramah berbahasa Indonesia (`Web Speech API id-ID`) + efek suara hewan & interaksi.
2. **Musik Ceria Saja**: Melodi latar ceria + efek suara hewan & interaksi tanpa suara narator.
3. **Suara Hewan Saja**: Fokus penuh pada efek suara hewan dan suara klik/tempel tanpa musik latar.

---

## 6. Animasi & Umpan Balik Visual

- **Animasi Idle**: Awan kertas melayang perlahan, gelembung laut naik, hewan di layar menu bergoyang lembut (*paper bob*).
- **Animasi Drag**: Potongan terangkat dengan bayangan lebih dalam dan sedikit miring dinamis (*tilt*).
- **Animasi Berhasil Menempel**: Efek pantulan elastis (*pop-bounce*) dan semburan partikel bintang kertas.
- **Animasi Salah**: Goyangan lembut kiri-kanan (*gentle wiggle*) lalu meluncur halus kembali ke baki.
- **Animasi Kemenangan**: Hewan yang sudah utuh melompat ceria dan hidup (berkedip/bergoyang), hujan konfeti kertas warna-warni, 3 bintang besar muncul satu per satu, koin meluncur ke tabungan, serta lencana baru jika terbuka.

---

## 7. Sistem Penilaian & Hadiah (Gabungan Semuanya)

Karena pengguna adalah anak usia 2–3 tahun, penilaian bersifat **positif, apresiatif, dan bebas stres**:
1. **Bintang & Animasi Kemenangan**: Setiap puzzle yang berhasil diselesaikan memberikan **3 Bintang Emas Papercraft** beserta selebrasi konfeti agar anak merasa bangga dan percaya diri.
2. **Koin & Koleksi Hewan (Album Papercraft)**:
   - Setiap menyelesaikan level, anak mendapat **Koin Bintang** (+10 koin, +5 bonus pertama kali).
   - Hewan yang telah diselesaikan langsung masuk ke **Album Koleksi Hewan**. Anak dapat mengetuk hewan di album kapan saja untuk mendengarkan nama, efek suara hewan, dan narasi edukasinya lagi, serta menukar koin dengan **Stiker Hiasan Lucu** (mahkota, pita, bintang, balon, pelangi) untuk hewan kesukaannya.
3. **Badge / Medali Pencapaian (6 Medali)**:
   - **Pemula Hebat**: Menyelesaikan Level 1.
   - **Sahabat Peternakan**: Menyelesaikan semua Hewan Ternak (Sapi & Ayam).
   - **Penjelajah Laut**: Menyelesaikan semua Hewan Laut (Ikan, Kura-kura, & Paus).
   - **Petualang Darat**: Menyelesaikan semua Hewan Darat (Gajah, Singa, & Jerapah).
   - **Teman Burung**: Menyelesaikan semua Hewan Burung (Bebek & Burung Hantu).
   - **Juara Puzzle Hewan**: Menyelesaikan seluruh 10 Level.
4. **Membuka Level Baru**:
   - Level terbuka secara bertahap (Level 1 -> Level 2 -> ... -> Level 10) dengan animasi gembok terbuka.
   - Disertakan pula tombol **Mode Guru / Orang Tua** di peta level untuk membuka semua level sekaligus bila guru/orang tua ingin langsung memilih hewan tertentu.

---

## 8. Struktur File Game Website

| File | Fungsi |
| :--- | :--- |
| `index.html` | Halaman utama game (Layar Judul, Peta Level, Arena Puzzle, Layar Kemenangan, Album Koleksi & Medali). |
| `styles.css` | Gaya visual papercraft, tekstur kertas, tata letak landscape responsif, tombol besar, dan animasi CSS. |
| `animals.js` | Data 10 karakter hewan papercraft SVG berlapis, koordinat potongan puzzle, habitat, narasi edukasi, dan daftar medali. |
| `audio.js` | Mesin audio Web Audio API (musik latar marimba ceria, sintesis efek suara 10 hewan, SFX) & narator Bahasa Indonesia. |
| `game.js` | Logika permainan Drag-and-Drop ramah balita, petunjuk otomatis, penyimpanan progres (`localStorage`), hadiah, dan album. |
