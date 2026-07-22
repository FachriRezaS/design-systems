# Design System Monorepo

Sebuah ekosistem pustaka (library) terskala yang dibangun menggunakan **Turborepo** dan **PNPM Workspaces**. Proyek ini menyediakan fondasi untuk komponen Antarmuka Pengguna (UI), pengelolaan API, dan sistem Autentikasi yang dirancang untuk dapat digunakan ulang di berbagai aplikasi.

## 📦 Struktur Packages

Proyek ini menggunakan arsitektur monorepo untuk memisahkan tanggung jawab menjadi tiga *packages* utama:

> 💡 **Info Detail:** Untuk spesifikasi teknis dan desain arsitektur mendalam (beserta struktur folder dan daftar komponen), silakan baca [Design Docs](docs/) di direktori `docs/` (terdiri dari `api.md`, `auth.md`, dan `ui.md`).

### 1. `@design-system/ui`
Pustaka komponen antarmuka yang mengadopsi pedoman **Material Design 3 (M3)**.
- **Teknologi**: React, Tailwind CSS v4, Radix UI, Framer Motion (jika ada).
- **Fitur Utama**: Menyediakan komponen dasar atomik (Button, Input, dll), *layout* kompleks (Dashboard Template), dan template *Auth* (Login, Register).
- **Dokumentasi Visual**: Didukung sepenuhnya oleh **Storybook**.

### 2. `@design-system/api`
Pustaka utilitas untuk komunikasi data dan jaringan.
- **Fitur Utama**: Fungsi *fetcher* modular untuk REST/GraphQL, *error handling*, dan pencegatan (*interceptors*). Bebas dari kebergantungan komponen UI.

### 3. `@design-system/auth`
Pustaka manajemen sesi pengguna.
- **Fitur Utama**: Fungsi penyimpan token, *login/logout handler*, pengelolaan sesi aplikasi, dan *hooks* (jika menggunakan React) yang dapat di-*plug-and-play*.

---

## 🚀 Panduan Memulai (Quick Start)

### Prasyarat
Pastikan Anda telah menginstal **Node.js** (v20+) dan **PNPM** (v9+) di mesin Anda.

### Instalasi Dependensi
Jalankan perintah ini di *root directory* untuk mengunduh semua kebutuhan proyek:
```bash
pnpm install
```

### Menjalankan Storybook (UI Documentation)
Untuk melihat interaksi dan dokumentasi komponen UI secara langsung:
```bash
pnpm run storybook
```
Perintah ini otomatis dijalankan oleh Turborepo dan akan membuka portal Storybook di browser lokal Anda.

### Membangun Proyek (Build)
Untuk melakukan kompilasi produksi pada semua *packages* sekaligus:
```bash
pnpm run build
```

---

## 📖 Cara Penggunaan (How to Use)

Setelah Anda mem-build proyek atau menginstalnya sebagai *dependencies* di proyek lain, Anda dapat mengimpor fungsi dan komponen dari *packages* ini ke dalam aplikasi utama Anda layaknya pustaka biasa.

### 1. Menggunakan UI Components (`@design-system/ui`)
Pastikan Anda telah mengimpor *stylesheet* utama di *entry point* aplikasi Anda agar gaya CSS terterapkan.

```tsx
import '@design-system/ui/dist/ui.css'; // Sesuaikan dengan output build
import { Button, Badge, DashboardTemplate } from '@design-system/ui';

function App() {
  return (
    <DashboardTemplate />
  );
}
```

### 2. Menggunakan API (`@design-system/api`)
Gunakan utilitas *fetcher* untuk melakukan panggilan jaringan standar secara konsisten.

```ts
import { createHttpClient, createRequestSignal } from '@design-system/api';
import { sessionStore } from '@design-system/auth';

// Inisialisasi API klien terpusat (otomatis mengurus header Authorization & Retry)
const api = createHttpClient({
  baseURL: 'https://api.example.com/v1',
  getToken: () => sessionStore.get('auth_token')
});

async function getData() {
  const { signal } = createRequestSignal();
  try {
    const { data } = await api.get('/users', { signal });
    console.log(data);
  } catch (error) {
    // Error sudah ditangani dan di-translate otomatis
    console.error(error.message);
  }
}
```

### 3. Menggunakan Auth (`@design-system/auth`)
Panggil fungsi manajemen *session* untuk menangani token autentikasi secara modular.

```ts
import { OAuthClient, sessionStore } from '@design-system/auth';

// 1. Inisialisasi Klien OAuth (PKCE)
const authClient = new OAuthClient({
  clientId: 'my-app',
  redirectUri: 'http://localhost:3000/callback',
  issuerUrl: 'https://sso.example.com'
});

// 2. Menyimpan token secara universal (via Cookie aman)
sessionStore.set('auth_token', 'eyJhbGci...', { secure: true, maxAge: 3600 });

// 3. Mengambil token saat ini
const currentToken = sessionStore.get('auth_token');

// 4. Logout / Hapus sesi
sessionStore.remove('auth_token');
```

---

## 🛠 Teknologi Utama

- **[Turborepo](https://turbo.build/repo)**: *Build system* super cepat untuk JavaScript/TypeScript.
- **[PNPM Workspaces](https://pnpm.io/workspaces)**: Manajemen dependensi yang ketat dan hemat ruang penyimpanan.
- **[Tailwind CSS v4](https://tailwindcss.com/)**: *Utility-first* CSS *framework* generasi terbaru.
- **[Radix UI](https://www.radix-ui.com/)**: Komponen *headless* untuk memastikan aksesibilitas (a11y) tingkat tinggi.
- **[Storybook](https://storybook.js.org/)**: Lingkungan pengembangan terisolasi untuk menguji komponen UI.
- **[Vite](https://vitejs.dev/)**: *Bundler* modern yang sangat cepat.

---

## 🎨 Konvensi Desain (Material Design 3)
Semua komponen UI di dalam repositori ini dibangun berdasarkan pedoman **M3**. Konvensi yang harus diikuti:
- **Varian Tombol**: Menggunakan `filled`, `outlined`, `text`, `elevated`, dan `tonal`.
- **Intensi Warna**: Dikelompokkan dengan tipe `intent` (`primary`, `error`, `success`, `warning`, `neutral`).
- **Komposisi**: Kami mendorong Pola Komposisi (*Composition Pattern*) seperti penggunaan `children`, `Header`, `Content`, dan `Footer` alih-alih prop tunggal yang kaku.

---
*Dibuat untuk menjaga konsistensi ekosistem perangkat lunak yang andal dan estetis.*
