---
title: Async JavaScript Cheatsheet
description: Contekan Promise, async/await, dan operasi async paralel.
---

## Promise Dasar

```js
const p = new Promise((resolve, reject) => {
  if (ok) resolve(value);
  else reject(new Error('gagal'));
});

p.then((v) => console.log(v))
  .catch((e) => console.error(e))
  .finally(() => console.log('selesai'));
```

## async/await

```js
async function load() {
  try {
    const res = await fetch('/api/data');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error(err);
  }
}
```

## Paralel vs Berurutan

```js
// Paralel: semua jalan bareng, gagal satu = reject semua
const [a, b] = await Promise.all([fetchA(), fetchB()]);

// Paralel: tunggu semua selesai walau ada yang gagal
const results = await Promise.allSettled([fetchA(), fetchB()]);

// Ambil yang paling cepat
const fastest = await Promise.race([fetchA(), fetchB()]);

// Ambil yang pertama sukses
const firstOk = await Promise.any([fetchA(), fetchB()]);

// Berurutan: nunggu satu per satu
for (const id of ids) {
  await process(id);
}
```

## Utility

```js
// Delay
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Timeout manual
const withTimeout = (promise, ms) =>
  Promise.race([
    promise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('timeout')), ms)
    ),
  ]);

// Retry sederhana
async function retry(fn, attempts = 3) {
  let lastError;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}
```

## Jebakan Umum

```js
// forEach tidak menunggu async callback
items.forEach(async (item) => await save(item)); // salah

// pakai for...of
for (const item of items) {
  await save(item);
}

// atau Promise.all kalau boleh paralel
await Promise.all(items.map((item) => save(item)));
```

```js
// Lupa await di dalam try/catch
try {
  fetchData(); // error-nya tidak ketangkep
} catch (err) {
  console.error(err);
}
```
