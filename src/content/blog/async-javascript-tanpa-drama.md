---
title: Async JavaScript Tanpa Drama
description: Pahami event loop, Promise, dan async/await dengan contoh yang gampang diingat.
date: 2026-12-20
category: JavaScript
---

JavaScript itu single-threaded, tapi kok bisa nunggu data tanpa bikin halaman freeze? Jawabannya ada di event loop. Gue rangkum di sini biar nggak lupa.

## Event Loop Singkat

Bayangin ada tiga tempat:

- **Call Stack** — tempat kode dieksekusi sekarang
- **Web APIs** — tempat kerjaan async (timer, fetch) jalan di luar thread utama
- **Callback Queue / Microtask Queue** — antrean yang nunggu stack kosong

Kalau stack kosong, event loop bakal ambil antrean. Microtask (hasil `Promise.then`, `queueMicrotask`) selalu didahulukan sebelum macrotask (timer, event).

```js
console.log('1');

setTimeout(() => console.log('4'), 0);

Promise.resolve().then(() => console.log('3'));

console.log('2');

// Output: 1, 2, 3, 4
```

## Promise

Promise itu representasi nilai yang belum ada di masa sekarang. Isinya cuma tiga state:

- `pending`
- `fulfilled`
- `rejected`

```js
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

delay(1000).then(() => console.log('muncul setelah 1 detik'));
```

Selalu ide bagus buat nanganin error di promise:

```js
fetch('/api/users')
  .then((res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  })
  .catch((err) => console.error('Gagal:', err));
```

## async/await

`async/await` itu cuma gula sintaks dari Promise. Fungsi `async` selalu mengembalikan Promise, dan `await` bisa dipakai di dalamnya.

```js
async function getUser(id) {
  const res = await fetch(`/api/users/${id}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

try {
  const user = await getUser(1);
  console.log(user);
} catch (err) {
  console.error('Gagal:', err);
}
```

## Jalanin Paralel

Jangan `await` berurutan kalau kerjaannya nggak saling tergantung. Pakai `Promise.all`.

```js
// Lambat: berurutan
const a = await fetchA();
const b = await fetchB();

// Cepat: paralel
const [a, b] = await Promise.all([fetchA(), fetchB()]);
```

Kalau mau semua hasil tetap dapet walau ada yang gagal, pakai `Promise.allSettled`.

```js
const results = await Promise.allSettled([fetchA(), fetchB()]);

for (const result of results) {
  if (result.status === 'fulfilled') {
    console.log(result.value);
  } else {
    console.error(result.reason);
  }
}
```

## Hal yang Sering Lupa

- `await` di top-level module itu valid di ES module, nggak perlu bungkus fungsi lagi.
- `async function` yang lupa di-`await` bakal jalan sendiri dan errornya nggak ketangkep `try/catch`.
- `forEach` nggak nunggu `async` callback. Pakai `for...of` kalau butuh urutan.

```js
// Salah: forEach tetap lanjut tanpa nunggu
items.forEach(async (item) => {
  await process(item);
});

// Benar
for (const item of items) {
  await process(item);
}
```

Itu inti-intinya. Sisanya latihan dan baca dokumentasi MDN kalau butuh detail.
