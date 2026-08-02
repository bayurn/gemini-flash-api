# Gemini Flash API

API Service berbasis Node.js dan Express untuk berinteraksi dengan Google Gemini AI (`gemini-3.6-flash`). Layanan ini menyediakan endpoint untuk pemrosesan teks, analisis gambar, dan perangkuman dokumen.

---

## 🚀 Fitur Utama

- **Generate Text**: Menghasilkan respons teks berdasarkan prompt yang diberikan.
- **Generate from Image**: Menganalisis dan merespons gambar yang diunggah beserta prompt teks.
- **Generate from Document**: Memproses dokumen (misal PDF/file dokumen lain) untuk dibuatkan ringkasan atau dijawab berdasarkan prompt.

---

## 🛠️ Teknologi & Dependensi

- **Node.js** (ES Modules)
- **Express.js** (`^5.2.1`) - Framework web server
- **@google/genai** (`^2.15.0`) - SDK resmi Google Gen AI
- **Multer** (`^2.2.0`) - Middleware penanganan unggahan file (`multipart/form-data`)
- **Dotenv** (`^17.4.2`) - Pengelolaan environment variable

---

## 📦 Instalasi & Konfigurasi

### 1. Prasyarat
Pastikan Anda sudah menginstal:
- [Node.js](https://nodejs.org/) (versi LTS direkomendasikan)
- Gemini API Key dari [Google AI Studio](https://aistudio.google.com/)

### 2. Install Dependensi
Jalankan perintah berikut di terminal:
```bash
npm install
```

### 3. Konfigurasi Environment Variable
Buat file `.env` di direktori utama proyek (root) dan tambahkan variabel berikut:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=3000
```

> **Catatan:** Ganti `your_gemini_api_key_here` dengan API Key Gemini Anda.

---

## 🏃 Cara Menjalankan

Jalankan server dengan perintah:

```bash
node index.js
```

Server akan berjalan pada port yang ditentukan (default: `http://localhost:3000`).

---

## 📑 Dokumentasi Endpoint API

### 1. Generate Text
Menghasilkan respons teks dari prompt yang dikirim.

- **URL:** `/generate-text`
- **Method:** `POST`
- **Headers:** `Content-Type: application/json`
- **Request Body:**
  ```json
  {
    "prompt": "Jelaskan konsep dasar Machine Learning secara singkat."
  }
  ```
- **Response Success (200 OK):**
  ```json
  {
    "result": "Machine Learning adalah cabang dari kecerdasan buatan..."
  }
  ```

#### Contoh cURL:
```bash
curl -X POST http://localhost:3000/generate-text \
  -H "Content-Type: application/json" \
  -d '{"prompt": "Ceritakan lelucon singkat tentang programmer."}'
```

---

### 2. Generate from Image
Menganalisis file gambar yang diunggah bersamaan dengan prompt teks.

- **URL:** `/generate-from-image`
- **Method:** `POST`
- **Headers:** `Content-Type: multipart/form-data`
- **Form Data:**
  - `image` *(File, wajib)*: File gambar yang diunggah.
  - `prompt` *(Text, wajib)*: Insttruksi atau pertanyaan terkait gambar.
- **Response Success (200 OK):**
  ```json
  {
    "result": "Gambar ini menunjukkan sebuah kucing berwarna oranye..."
  }
  ```

#### Contoh cURL:
```bash
curl -X POST http://localhost:3000/generate-from-image \
  -F "image=@/path/to/image.jpg" \
  -F "prompt=Deskripsikan apa yang ada pada gambar ini"
```

---

### 3. Generate from Document
Menganalisis file dokumen yang diunggah dan membuat ringkasan atau menjawab prompt.

- **URL:** `/generate-from-document`
- **Method:** `POST`
- **Headers:** `Content-Type: multipart/form-data`
- **Form Data:**
  - `document` *(File, wajib)*: File dokumen yang diunggah.
  - `prompt` *(Text, opsional)*: Instruksi khusus. Jika tidak diisi, default instruksi adalah `"Buatkan ringkasan dari dokumen ini."`.
- **Response Success (200 OK):**
  ```json
  {
    "result": "Berikut adalah ringkasan dari dokumen..."
  }
  ```

#### Contoh cURL:
```bash
curl -X POST http://localhost:3000/generate-from-document \
  -F "document=@/path/to/document.pdf" \
  -F "prompt=Rangkum poin-poin utama dokumen ini"
```

---

## 📄 Lisensi

Proyek ini menggunakan lisensi ISC.
