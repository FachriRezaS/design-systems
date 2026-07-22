# @design-system/auth

## Deskripsi
Paket `@design-system/auth` adalah modul utilitas otentikasi agnostik yang dirancang untuk mendukung alur OAuth2 menggunakan teknik modern **PKCE (Proof Key for Code Exchange)**. Modul ini dibangun murni menggunakan fungsi kriptografi bawaan *browser* (*Web Crypto API*) sehingga sangat ringan dan tidak terikat pada *framework* UI tertentu (dapat digunakan di React, Vue, Vanilla JS, dll).

## Detail Teknikal
- **Dependensi Utama**: Tidak ada dependensi pihak ketiga berat. (Memanfaatkan `document.cookie` dan `crypto.subtle`).
- **Tingkat Keamanan**: 
  - Mendukung enkripsi SHA-256 untuk memverifikasi keaslian otorisasi lintas-klien (PKCE).
  - Mendorong penggunaan *Cookies* daripada `localStorage` untuk meminimalisasi celah XSS (Cross-Site Scripting).
- **Desain Filosofi**: Agnostik (universal). Terdapat *wrapper* React Hooks untuk kenyamanan ekosistem React, namun fondasi dasarnya berupa *class* TypeScript murni (`OAuthClient` dan `CookieStore`).

## Struktur Direktori
```text
packages/auth/
├── package.json
├── tsconfig.json
└── src/
    ├── index.ts           // Entry point (menggabungkan semua ekspor)
    ├── core/
    │   ├── crypto.ts      // Fungsi generator acak & hash SHA-256 (PKCE)
    │   ├── oauth-client.ts// Class interaksi utama dengan Authorization Server
    │   └── types.ts       // Deklarasi tipe (AuthConfig, TokenResponse, dll)
    ├── session/
    │   └── cookie-store.ts// Wrapper document.cookie (pengganti localStorage)
    └── react/
        └── hooks.ts       // Integrasi React Hooks (useAuth)
```

## Daftar Fungsi & Modul Utama

### 1. Core Crypto (`crypto.ts`)
- `generateState()`: Membentuk *string* acak 32-*byte* berformat base64url. Berfungsi untuk menghindari CSRF selama alur pengalihan (redirect).
- `generateCodeVerifier()`: Membentuk rahasia panjang acak (*Code Verifier*) yang hanya diketahui oleh *browser* saat ini.
- `generateCodeChallenge(verifier)`: Melakukan *hashing* asinkron SHA-256 terhadap *verifier*. Hasil dari nilai ini yang dikirim ke server otorisasi pertama kali.

### 2. `OAuthClient` (`oauth-client.ts`)
*Class* yang diinstansiasi dengan URL *Endpoint* SSO Anda.
- `buildAuthorizeUrl(state, challenge)`: Menyusun URL tujuan *login* ke peladen SSO lengkap dengan sisipan parameter OAuth2.
- `exchangeCodeForTokens(code, verifier)`: Menukar *Authorization Code* yang didapat dari balasan SSO dengan *Access Token*.
- `refreshToken(refreshToken)`: Mendapatkan *Access Token* baru tanpa harus me-*redirect* pengguna untuk *login* ulang.
- `getLogoutUrl()`: Menyusun URL invalidasi sesi pusat (SSO).

### 3. `CookieStore` (`cookie-store.ts`)
Pengelola sesi agnostik yang dapat dibaca-tulis dari sisi klien. Fungsi intinya:
- `set(name, value, config)`
- `get(name)`
- `remove(name)`

### 4. `useAuth` (`hooks.ts`)
Bantuan eksklusif untuk React. Mengembalikan *state* komponen yang reaktif terhadap perubahan otentikasi.

## Contoh Penggunaan (Di dalam Lingkungan React)

```tsx
import { useAuth, OAuthClient, generateState, generateCodeVerifier, generateCodeChallenge } from '@design-system/auth';

// Inisialisasi klien (lakukan di luar komponen agar tidak dirender berulang)
const authClient = new OAuthClient({
  clientId: 'front-end-app-client',
  redirectUri: 'http://localhost:3000/callback',
  issuerUrl: 'https://sso.mycompany.com'
});

export function AuthButton() {
  const { isAuthenticated, isLoading, login, logout } = useAuth({ client: authClient });

  if (isLoading) return <span>Memeriksa sesi...</span>;

  const handleLogin = async () => {
    // 1. Buat parameter PKCE
    const state = generateState();
    const verifier = generateCodeVerifier();
    const challenge = await generateCodeChallenge(verifier);

    // 2. Simpan verifier & state sementara (misal di sessionStorage/Cookie)
    sessionStorage.setItem('pkce_verifier', verifier);

    // 3. Eksekusi pengalihan login (Redirects browser)
    login(state, challenge);
  };

  return isAuthenticated ? (
    <button onClick={() => logout()}>Logout</button>
  ) : (
    <button onClick={handleLogin}>Login dengan SSO</button>
  );
}
```
