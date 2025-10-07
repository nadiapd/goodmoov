# goodmoov: Movie Discovery App 🎬


## Live Demo

Aplikasi ini sudah di-deploy dan dapat diakses melalui link berikut:

**[https://gmvbynad.vercel.app/](https://gmvbynad.vercel.app/)**

---

## Teknologi yang Digunakan

Nuxt3, Vue3, Tailwind CSS, TMDB API


---

## Setup dan Penggunaan

Berikut adalah langkah-langkah untuk menjalankan proyek ini di lingkungan lokal.

### 1. Kebutuhan Awal

-   [Node.js](https://nodejs.org/) (Versi 18.x atau lebih baru direkomendasikan)
-   Clone repository ini ke mesin lokal.

### 2. Install Dependencies

Setelah clone, lanjutkan dengan instalasi dependencies. Pilih package manager yang akan digunakan:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

### 3. Setup Environment Variables

Proyek ini membutuhkan API key dari TMDB.

1.  Salin file `.env-example` menjadi file baru bernama `.env`.
2.  Buka file `.env` dan isi nilai `API_KEY` dengan API Read Access Token yang didapat dari TMDB.
    ```env
    # Ganti API_TOKEN dengan API Read Access Token dari TMDB
    API_TOKEN="YOUR_API_ACCESS_TOKEN_HERE"
    ```

### 4. Menjalankan Development Server

Setelah setup selesai, jalankan server pengembangan di `http://localhost:3000` dengan perintah:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

### 5. Proses Build untuk Produksi

Untuk membangun aplikasi versi produksi, jalankan perintah:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Setelah proses build selesai, preview versi produksi dapat dilihat secara lokal dengan perintah:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```