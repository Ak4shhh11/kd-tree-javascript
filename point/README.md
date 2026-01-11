SLIDE 1 — JUDUL

Implementasi K-D Tree untuk Penyelesaian Permasalahan Nearest Neighbor

Poin:

Mata Kuliah: Kompleksitas Algoritma

Topik: K-D Tree

Nama Kelompok & Anggota

SLIDE 2 — LATAR BELAKANG

Poin:

Banyak permasalahan membutuhkan pencarian data terdekat

Contoh: pencarian lokasi terdekat, data spasial, clustering

Jika memakai pencarian biasa (brute force), waktu eksekusi tidak efisien

Diperlukan struktur data yang lebih optimal

SLIDE 3 — PERMASALAHAN

Poin:

Diberikan sekumpulan titik dua dimensi (x, y)

Diberikan satu titik target

Tujuan: mencari titik yang jaraknya paling dekat dengan target

Tantangan: bagaimana membuat pencarian lebih cepat

SLIDE 4 — SOLUSI YANG DIGUNAKAN

Poin:

Menggunakan struktur data K-D Tree (K-Dimensional Tree)

K-D Tree menyimpan data berdasarkan dimensi tertentu

Pada implementasi ini digunakan 2 dimensi (x dan y)

SLIDE 5 — APA ITU K-D TREE?

Poin:

K-D Tree adalah binary tree untuk data multidimensi

Setiap level pohon membagi data berdasarkan satu dimensi

Pembagian dimensi dilakukan secara bergantian

Level 0 → sumbu X

Level 1 → sumbu Y

Membantu memperkecil ruang pencarian

SLIDE 6 — ALUR PEMBENTUKAN K-D TREE

Poin:

Tentukan dimensi (axis) berdasarkan depth

Urutkan titik berdasarkan axis tersebut

Ambil titik tengah sebagai root

Ulangi proses ke subtree kiri dan kanan

Proses berhenti saat data habis

SLIDE 7 — ALGORITMA NEAREST NEIGHBOR

Poin:

Mulai dari root K-D Tree

Bandingkan jarak titik saat ini dengan target

Tentukan cabang yang lebih dekat

Cek kemungkinan cabang lain jika masih berpotensi lebih dekat

Simpan titik dengan jarak minimum

SLIDE 8 — IMPLEMENTASI (JAVA SCRIPT)

Poin:

Implementasi menggunakan JavaScript murni

Tidak menggunakan library tambahan

Terdiri dari:

Node K-D Tree

Fungsi build K-D Tree

Fungsi hitung jarak Euclidean

Fungsi Nearest Neighbor Search

Dijalankan menggunakan Node.js

(di slide ini kamu bisa taruh potongan kode pendek, jangan full code)

SLIDE 9 — CONTOH DATA & OUTPUT

Poin:

Data titik:

(2,3), (5,4), (9,6), (4,7), (8,1), (7,2)

Titik target: (9,2)

Hasil:

Titik terdekat: (8,1)

Hasil sesuai perhitungan jarak terpendek

SLIDE 10 — ANALISIS KOMPLEKSITAS

Poin:

Pembuatan K-D Tree: O(n log n)

Pencarian nearest neighbor (rata-rata): O(log n)

Lebih efisien dibanding brute force: O(n)

Cocok untuk data besar

SLIDE 11 — KELEBIHAN & KEKURANGAN

Kelebihan:

Pencarian lebih cepat

Efisien untuk data multidimensi

Struktur data terorganisir

Kekurangan:

Performa menurun jika data tidak seimbang

Lebih kompleks dibanding array biasa

SLIDE 12 — KESIMPULAN

Poin:

K-D Tree efektif untuk pencarian nearest neighbor

Mampu mengurangi kompleksitas pencarian

Cocok diterapkan pada permasalahan spasial

Implementasi sederhana tetap memberikan hasil optimal

SLIDE 13 — PENUTUP

Poin:

Terima kasih

Tanya jawab