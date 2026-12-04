# Modul 4 - Database & Autentikasi (Codelab 1 - 5)

Proyek ini telah dikonfigurasi dan diimplementasikan secara lengkap sesuai panduan **Modul 4 - Pemrograman Mobile (Universitas Muhammadiyah Malang)**.

---

## 📋 Ringkasan Implementasi Codelab

### 1. Codelab 1: Brankas Terenkripsi (Penyimpanan Token Persisten)
- **File Lokasi:** `asset/SecureVaultDemo.tsx` dan `components/SecureVaultDemo.tsx`
- **Rute Test:** `/(app)/codelab1`
- **Fungsi yang Diimplementasikan:**
  - `saveToken()`: Menyimpan token ke `SecureStore.setItemAsync('hero_license_token', ...)` (atau `localStorage` saat di web browser).
  - `loadToken()`: Membaca token dengan `SecureStore.getItemAsync('hero_license_token')`.
  - `wipeToken()`: Menghapus token dengan `SecureStore.deleteItemAsync('hero_license_token')`.

### 2. Codelab 2: Cloud Bridge & Pemeriksaan Kesehatan Sistem
- **File Lokasi:** `lib/supabase.ts`, `.env`, `.env.example`, `components/CloudHealthScreen.tsx`
- **Rute Test:** `/(app)/codelab2`
- **Fungsi yang Diimplementasikan:**
  - Singleton `supabase` client menggunakan `createClient()` dengan adapter hardware-encrypted `ExpoSecureStoreAdapter`.
  - Fungsi `testCloudBridge()` untuk memverifikasi koneksi ke Supabase.
  - Interface visual pemeriksaan kesehatan: `Supabase Health Check`.

### 3. Codelab 3: Perekrutan Pahlawan (Alur Pendaftaran & Masuk)
- **File Lokasi:** `app/(auth)/login.tsx`
- **Fungsi yang Diimplementasikan:**
  - `handleAuth()`:
    - **Pendaftaran (Enlist as Hero / Sign Up):**
      Memanggil `supabase.auth.signUp({ email, password, options: { data: { callsign, role: 'hero' } } })`.
    - **Masuk (Authenticate & Enter HQ / Sign In):**
      Memanggil `supabase.auth.signInWithPassword({ email, password })`.
    - Sanitasi input menggunakan `.trim()`.
    - Proteksi UX: State loading (`ActivityIndicator`) dan pencegahan multi-submission.

### 4. Codelab 4: Penjaga Gerbang (AuthContext & Tata Letak Akar yang Dilindungi)
- **File Lokasi:** `context/AuthContext.tsx` dan `app/_layout.tsx`
- **Fungsi yang Diimplementasikan:**
  - `AuthProvider`:
    - Memulihkan sesi saat startup: `supabase.auth.getSession()`.
    - Mendengarkan event real-time sesi: `supabase.auth.onAuthStateChange()`.
    - Fungsi `signOut()`: `supabase.auth.signOut()`.
  - `RootLayout` Navigation Guard:
    - Memeriksa segmen rute menggunakan `useSegments()`.
    - Jika tamu belum login (`!session`) mencoba mengakses rute dalam, otomatis diarahkan ke `/(auth)/login`.
    - Jika user sudah terautentikasi (`session`) membuka halaman login, otomatis diarahkan ke `/(app)`.
    - Menghilangkan flicker tata letak dengan splash loading screen.

### 5. Codelab 5: Papan Misi Taktis (Mengambil & Membuat Misi Cloud)
- **File Lokasi:**
  - `supabase/schema.sql` (atau `code4.sql`): Skrip SQL pembuatan tabel `missions` dan kebijakan Row Level Security (RLS).
  - `app/(app)/index.tsx`: Komponen dasbor taktis misi.
- **Fungsi CRUD yang Diimplementasikan:**
  - **READ:** `supabase.from('missions').select('*').order('created_at', { ascending: false })`
  - **CREATE:** `supabase.from('missions').insert([{ title, reward_points, user_id }])`
  - **UPDATE:** `supabase.from('missions').update({ status: nextStatus }).eq('id', item.id)` (Optimistic UI)
  - **DELETE:** `supabase.from('missions').delete().eq('id', id)` (Optimistic UI)

---

## 🚀 Cara Menjalankan Proyek

### Langkah 1: Konfigurasi Supabase
1. Buka [https://supabase.com](https://supabase.com) dan buat proyek baru.
2. Buka menu **Project Settings -> API** lalu salin:
   - **Project URL**
   - **anon / public key**
3. Buka file `.env` di direktori proyek ini dan isi kredensial Anda:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxxx.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
4. Buka menu **Authentication -> Providers -> Email** di dashboard Supabase:
   - Matikan (uncheck) **"Confirm email"** lalu klik **Save** (agar user yang baru didaftarkan bisa langsung login tanpa verifikasi email).
5. Buka menu **SQL Editor** di dashboard Supabase:
   - Buka file `supabase/schema.sql`, salin seluruh isinya, tempel ke SQL Editor Supabase, lalu klik **Run**.

### Langkah 2: Menjalankan Aplikasi
Jalankan salah satu perintah berikut di terminal:
```bash
# Menjalankan untuk Expo Go (Android / iOS):
npx expo start

# Atau menjalankan di Web Browser:
npm run web
```
