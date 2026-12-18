# Cinta Glass Hall: Laman Jemputan

Laman jemputan majlis digital untuk Cinta Glass Hall. Satu fail HTML (`index.html`), tiada pemasangan, boleh dibuka terus di telefon.

## Kandungan laman

- **Hero** dengan tajuk majlis dan kiraan detik ke hari majlis
- **Tentang** dengan ruang untuk perkenalan
- **Butiran majlis**: tarikh, masa, tempat dan pakaian
- **Karya Saya**: galeri gambar dan video, dipaparkan dalam satu baris yang boleh diluncur
- **Lokasi**: peta Google Maps yang dibenamkan
- **RSVP**: borang yang membuka WhatsApp dengan mesej yang sudah diisi

## Cara tukar butiran

Buka `index.html` dan cari objek `MAJLIS` di bahagian atas skrip:

```js
const MAJLIS = {
  tajuk: "Cinta Glass Hall",
  tarikh: "2027-03-14T20:00:00+08:00",   // format: YYYY-MM-DDTHH:MM:SS+08:00
  tarikhPaparan: "Sabtu, 14 Mac 2027",
  masa: "8.00 malam – 11.00 malam",
  tempat: "Dewan Contoh, Jalan Contoh 1, Kuala Lumpur",
  pakaian: "Smart casual",
  peta: "https://maps.google.com/?q=Kuala+Lumpur"
};
```

Gambar dimasukkan terus dalam `index.html` sebagai data URI, jadi fail ini boleh dikongsi sebagai satu fail sahaja. Video **tidak** dimasukkan kerana saiznya besar. Ia perlu dimuat naik ke tempat lain dan pautannya ditukar dalam HTML.

## Nota

- Folder `media/` dikecualikan melalui `.gitignore`.
- Kesan kelopak bunga dimatikan secara automatik jika telefon menetapkan "kurangkan pergerakan".

## Deploy ke Vercel

Repositori ini boleh dideploy terus dengan Vercel. `/api/rsvp` menerima dan mengesahkan RSVP, dan boleh menghantar notifikasi opsyenal jika pembolehubah `RSVP_WEBHOOK_URL` ditetapkan.
