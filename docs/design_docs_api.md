# @design-system/api

## Deskripsi
Paket `@design-system/api` adalah *library* klien HTTP tingkat lanjut yang dibangun di atas `axios`. Paket ini dirancang untuk menyederhanakan komunikasi antara aplikasi klien dan server (API) secara seragam, lengkap dengan penanganan *error* otomatis, dukungan injeksi token dinamis (interceptor), serta kapabilitas percobaan ulang (*auto-retry*) jika sesi otentikasi kedaluwarsa.

## Detail Teknikal
- **Dependensi Utama**: `axios`
- **Konsep Inti**:
  - **Interceptors**: Mencegat *request* untuk menyematkan *header Authorization* secara dinamis, dan mencegat *response* untuk melakukan *formatting error* sentral.
  - **Sinyal Pembatalan (Abort Controller)**: Menyediakan fungsi pabrikan untuk menghasilkan *AbortSignal* guna mencegah *memory leaks* dan membatalkan *request* ganda.
  - **Manajemen Error Modular**: Menerjemahkan status kode HTTP menjadi pesan kesalahan (*AppError*) dalam Bahasa Indonesia yang siap ditampilkan langsung ke antarmuka pengguna (UI).

## Struktur Direktori
```text
packages/api/
├── package.json
├── tsconfig.json
└── src/
    ├── index.ts           // Entry point (eksport modul)
    ├── types.ts           // Deklarasi antarmuka (interface), tipe data response & konfig
    ├── error-handler.ts   // Pemetakan (mapping) kode status HTTP ke pesan human-readable
    └── http-client.ts     // Logika pembuatan instance Axios (createHttpClient)
```

## Daftar Fungsi & Modul Utama

### 1. `createHttpClient(config)`
**File:** `src/http-client.ts`
Fungsi utama untuk menginisiasi klien API.
- **Parameter `config`**:
  - `baseURL` (wajib): URL dasar server API.
  - `timeout`: Batas waktu tunggu *request* (opsional, default: 10000ms).
  - `getToken`: *Callback function* yang akan dipanggil setiap kali *request* dikirimkan. Berguna untuk mengambil token dari *cookie* atau *localStorage* tanpa harus menyuntikkan ulang dependensi.
  - `onUnauthorized`: *Callback function* yang dipanggil jika server merespons dengan 401. Dapat disematkan fungsi pembaharuan token (*refresh token*) di sini. Jika fungsi ini mengembalikan token baru, klien akan mencoba ulang *request* awal yang gagal (otomatis *retry*).

### 2. `createRequestSignal()`
**File:** `src/http-client.ts`
Menghasilkan objek pembatal *request* (*Abort Controller*) yang dikemas sederhana. Mengembalikan `signal` dan fungsi `cancel()`.

### 3. `AppError`
**File:** `src/error-handler.ts`
Sebuah sub-kelas `Error` bawaan JavaScript yang disesuaikan untuk menyimpan:
- `statusCode`: Angka status HTTP (misal: 404, 500).
- `originalError`: Data utuh dari respon *axios* (untuk pelacakan *bug* lebih dalam).

## Contoh Penggunaan

```typescript
import { createHttpClient, createRequestSignal } from '@design-system/api';
import { sessionStore } from '@design-system/auth';

// 1. Inisialisasi API
const api = createHttpClient({
  baseURL: 'https://api.myapp.com/v1',
  getToken: () => sessionStore.get('auth_token'),
  onUnauthorized: async () => {
    // Logika refresh token, atau redirect ke login
    console.warn("Sesi habis!");
    window.location.href = '/login';
    return null;
  }
});

// 2. Melakukan panggilan data dengan pembatalan request
const { signal, cancel } = createRequestSignal();

async function fetchData() {
  try {
    const { data } = await api.get('/users/profile', { signal });
    console.log(data);
  } catch (error) {
    // Error sudah ditangani dan diterjemahkan oleh error-handler.ts
    console.error(error.message); // Contoh: "Data tidak ditemukan." (404)
  }
}

// 3. Batalkan request jika komponen unmount
// cancel();
```
