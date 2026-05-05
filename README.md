# Frontend Konsultasi

Proyek ini terdiri dari dua bagian: Frontend (React + Vite) dan Backend (Go).

## Persiapan
Pastikan Anda sudah menginstal:
- [Node.js](https://nodejs.org/)
- [Go](https://go.dev/)
- [MySQL](https://www.mysql.com/)

## Cara Menjalankan

### 1. Database
- Buat database baru bernama `konsultasi` di MySQL Anda.
- Impor file `backend/seed.sql` ke dalam database tersebut.

### 2. Backend (Go)
- Masuk ke folder `backend`.
- Salin `.env.example` menjadi `.env`.
- Sesuaikan konfigurasi database di file `.env` jika diperlukan.
- Jalankan perintah:
  ```bash
  go run main.go
  ```

### 3. Frontend (React)
- Kembali ke root folder.
- Instal dependensi:
  ```bash
  npm install
  ```
- Jalankan aplikasi:
  ```bash
  npm run dev
  ```
- Buka browser di [http://localhost:5173](http://localhost:5173).
