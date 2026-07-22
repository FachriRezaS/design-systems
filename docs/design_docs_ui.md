# @design-system/ui

## Deskripsi
Paket `@design-system/ui` adalah kumpulan komponen antarmuka pengguna (UI) reaktif dan *reusable* yang dibangun menggunakan **React** dan disandingkan dengan **Tailwind CSS v4**. Paket ini sepenuhnya menganut asas *Headless UI/Composition Pattern* sehingga memberikan kebebasan merangkai bagi para pengembang (*developer*), dihiasi dengan prinsip desain Material Design 3 (M3) untuk memberikan nuansa premium, bersih, dan modern.

## Detail Teknikal
- **Dependensi Utama**: `react`, `react-dom`, `lucide-react` (untuk ikonografi), `clsx` & `tailwind-merge` (untuk penggabungan gaya adaptif kelas Tailwind).
- **Pendekatan Styling**: Utilitas murni Tailwind CSS v4. Kami menghindari dependensi gaya eksternal seperti CSS-in-JS (Styled-Components) untuk memastikan performa (SSR-ready) dan kompilasi (*build-time*) tercepat.
- **Lingkungan Pengembangan (Dev Env)**: Didukung penuh oleh **Storybook** (berjalan pada port 6006) sebagai medium demonstrasi, pengujian kontrol *props*, dan penyusunan dokumentasi secara visual.
- **Sistem Layout**: Dilengkapi *Dashboard Layout* yang sepenuhnya responsif (mendukung tumpukan horizontal menjadi vertikal pada layar *mobile*, manajemen lebar adaptif, dan navigasi laci/sidebar tersembunyi).

## Struktur Direktori
```text
packages/ui/
├── package.json
├── tsconfig.json
├── index.css            // Root CSS System (Variabel Tailwind, Color Palette M3)
├── tailwind.config.js   // Konfigurasi token Tailwind kustom
└── src/
    ├── index.ts         // Entry point untuk mengekspor semua komponen
    ├── utils/
    │   └── cn.ts        // Fungsi utilitas tailwind-merge (menggabungkan string className)
    └── components/      // Komponen UI yang dapat digunakan kembali
        ├── Avatar/
        ├── Button/
        ├── Calendar/
        ├── Card/
        ├── Checkbox/
        ├── DashboardLayout/ // (Header, Sidebar, Content, Template)
        ├── DataTable/
        ├── DatePicker/
        ├── Drawer/
        ├── DropdownMenu/
        ├── ErrorState/
        ├── Input/
        ├── Pagination/
        ├── Skeleton/
        ├── Tabs/
        ├── Textarea/
        ├── Toast/
        └── Tooltip/
```

## Daftar Komponen Utama

- **Basic Inputs**: `Button`, `Input`, `Textarea`, `Checkbox`, `Select`, `TagInput`.
- **Date & Time**: `Calendar`, `DatePicker`, `DateRangePicker`, `DateTimePicker`, `TimePicker`. Menggunakan kontrol *state* internal dan pemformatan tanggal modern.
- **Data Display**: `Card` (fleksibel dengan CardHeader, CardTitle, CardContent), `DataTable` (dilengkapi fungsi *sort*, pencarian, *pagination*, dan penyeleksi baris majemuk/jamak), `Badge`, `Avatar`, `Progress`.
- **Overlays & Feedback**: `Drawer`, `DropdownMenu`, `Tooltip`, `Toast`, `Skeleton` (untuk efek *loading skeleton* halus), `ErrorState`.
- **Layouting**: `DashboardLayout` beserta anak-anaknya (`Sidebar`, `Header`, `NotificationPanel`, `DashboardTemplate`). Dirancang responsif (Otomatis *collapse* pada tablet, tampilan *overlay* di *mobile*).

## Contoh Penggunaan (Composition Pattern)

Polanya tidak kaku. Kami mengedepankan pembagian blok UI (*composition*) ketimbang meneruskan ratusan *props* ke dalam satu komponen (misal: menghindari `<Card title="..." content="..." footer="..." />`).

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@design-system/ui';
import { Button } from '@design-system/ui';

export function RevenueCard() {
  return (
    <Card className="w-full max-w-sm hover:shadow-lg transition-shadow">
      <CardHeader>
        <CardTitle>Total Pendapatan</CardTitle>
        <CardDescription>Pendapatan bulan ini dari seluruh toko.</CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="flex justify-between items-end">
          <h2 className="text-4xl font-bold text-gray-900">Rp 45.500.000</h2>
          <Button variant="outlined" size="sm">
            Lihat Detail
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
```
