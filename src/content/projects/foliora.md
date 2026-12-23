---
title: "Foliora: Career Toolkit"
summary: "Foliora adalah career toolkit untuk bikin CV dan surat lamaran kerja yang rapi, relevan, dan siap dikirim—semua dalam satu tempat."
stack: [React, Express, MongoDB, Vercel]
featured: true
github: https://github.com/username-lo/project-satu
demo: https://project-satu.dev
image: ../../assets/projects/foliora.png
---

Melamar kerja seharusnya bukan proses yang bikin frustrasi. Tapi di praktiknya, banyak orang harus berpindah-pindah antara editor dokumen, template CV, catatan pengalaman, dan draft surat lamaran—lalu mengulang semuanya dari awal setiap kali menemukan lowongan baru.

**Foliora** hadir sebagai *career toolkit* yang menyatukan proses bikin CV dan surat lamaran kerja dalam satu tempat. Tujuannya sederhana: bikin pencari kerja lebih cepat menyiapkan dokumen lamaran yang rapi, relevan dengan posisi yang dilamar, dan siap dikirim.

## Masalahnya

## Anu

Bikin CV dan surat lamaran kerja sering terasa seperti pekerjaan administratif yang tidak ada habisnya. Format berantakan, isi tidak konsisten antarversi, dan surat lamaran sering ditulis ulang dari nol padahal lowongan yang dilamar masih di bidang yang sama.

Masalah lainnya, kandidat sering menyimpan banyak versi dokumen dengan nama seperti `cv-final-fix-revisi.pdf`. Saat ada lowongan baru, mereka harus mencari file yang paling benar, menyesuaikan isinya, lalu ekspor ulang. Prosesnya lambat, repetitif, dan gampang bikin detail penting terlewat.

## Solusinya

Foliora menyederhanakan alur tersebut menjadi satu tempat kerja untuk karier:

- **Bikin CV lebih terstruktur** — susun informasi pengalaman, pendidikan, dan skill dalam format yang konsisten dan mudah dibaca.
- **Surat lamaran yang lebih personal** — mulai dari kerangka yang jelas, lalu sesuaikan dengan posisi dan perusahaan yang dilamar.
- **Satu tempat untuk dokumen lamaran** — kurangi risiko kehilangan file atau memakai versi CV yang salah.
- **Alur yang fokus pada lowongan** — siapkan dokumen lamaran dengan lebih cepat setiap kali menemukan kesempatan baru.

Dengan begitu, waktu dan energi bisa lebih banyak dipakai untuk riset perusahaan, menyiapkan portofolio, dan latihan interview—bukan sekadar merapikan format dokumen.

## Keputusan Teknis

Foliora dibangun dengan **React** di sisi frontend untuk menghadirkan pengalaman editing yang interaktif dan responsif. **Express** dipakai sebagai backend API, sementara **MongoDB** menyimpan data pengguna dan dokumen lamaran secara fleksibel.

Stack ini dipilih karena cocok untuk aplikasi yang datanya terus berkembang: struktur CV dan surat lamaran bisa berbeda antarposisi, jadi model data yang fleksibel lebih praktis daripada skema yang terlalu kaku. Seluruh aplikasi di-deploy di **Vercel** supaya proses rilis cepat dan mudah dijangkau dari mana saja.

## Tantangan dan Hasil

Tantangan utama dalam membangun Foliora adalah menjaga alur tetap sederhana meskipun ada banyak komponen: data pengalaman kerja, preferensi format, isi surat lamaran, dan versi dokumen untuk tiap lowongan. Solusinya adalah memisahkan data inti dari tampilan akhir, sehingga pengguna bisa memperbarui satu sumber informasi tanpa harus menulis ulang semuanya.

Hasilnya adalah *career toolkit* yang membantu pengguna menyiapkan CV dan surat lamaran kerja dengan alur yang lebih rapi dan konsisten. Foliora cocok untuk fresh graduate yang baru mulai melamar kerja, profesional yang sedang ingin pindah karier, maupun siapa pun yang ingin lebih serius mengelola proses lamaran kerja.

## Kesimpulan

Foliora bukan sekadar pembuat CV online. Ini adalah ruang kerja untuk menyiapkan lamaran kerja: dari CV yang terstruktur, surat lamaran yang relevan, sampai pengelolaan dokumen dalam satu tempat. Kalau kamu sedang mencari cara bikin CV dan surat lamaran kerja yang lebih cepat dan terorganisir, Foliora adalah tempat yang tepat untuk memulai.
