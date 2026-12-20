---
title: JavaScript
description: "Catatan inti JavaScript: scope, closure, equality, this, dan event loop."
sidebar:
  order: 2
---

## Scope dan Hoisting

`var` punya function scope dan di-hoist dalam keadaan `undefined`. `let` dan `const` punya block scope dan berada di temporal dead zone sampai deklarasinya dieksekusi.

```js
console.log(x); // undefined
var x = 1;

// ReferenceError
console.log(y);
let y = 1;
```

## Closure

Function ingat lexical scope tempat dia dibuat, walaupun outer function sudah selesai dijalankan.

```js
function counter() {
  let count = 0;
  return {
    increment: () => ++count,
    get: () => count,
  };
}

const c = counter();
c.increment();
c.get(); // 1
```

## Equality

- `===` membandingkan nilai dan tipe tanpa konversi.
- `==` melakukan type coercion dan hampir selalu bikin kaget.
- `Object.is` beda sedikit dari `===`: `Object.is(NaN, NaN)` true, `Object.is(+0, -0)` false.

```js
'1' == 1;   // true
'1' === 1;  // false
null == undefined; // true
NaN === NaN; // false
```

Selalu pakai `===` kecuali ada alasan kuat.

## this

Nilai `this` tergantung cara function dipanggil:

- Method object → object-nya
- Function biasa tanpa pemilik → `undefined` di strict mode
- Arrow function → ikut scope luar (nggak punya `this` sendiri)
- `new` → instance baru
- `call` / `apply` / `bind` → bisa ditentukan manual

```js
const user = {
  name: 'Rando',
  greet() {
    return `Hai, ${this.name}`;
  },
};

const greet = user.greet;
greet(); // TypeError di strict mode karena this undefined

const bound = user.greet.bind(user);
bound(); // 'Hai, Rando'
```

## Event Loop

Microtask queue (Promise, `queueMicrotask`) diproses sebelum macrotask queue (timer, event DOM).

```js
console.log('A');
setTimeout(() => console.log('D'), 0);
Promise.resolve().then(() => console.log('C'));
console.log('B');
// A, B, C, D
```

## Tipe, Nilai, dan Copy

Primitive (string, number, boolean, null, undefined, symbol, bigint) disalin by value. Object dan array disalin by reference.

```js
const a = [1, 2];
const b = a;      // referensi sama
const c = [...a]; // shallow copy

b.push(3);
a; // [1, 2, 3]
c; // [1, 2]
```

## Array Methods yang Wajib Hafal

| Method | Kegunaan | Mutasi? |
| --- | --- | --- |
| `map` | transformasi tiap item | tidak |
| `filter` | saring item | tidak |
| `reduce` | akumulasi jadi satu nilai | tidak |
| `find` | ambil item pertama yang cocok | tidak |
| `some` / `every` | cek kondisi | tidak |
| `sort` | urutkan | ya |
| `push` / `pop` | tambah / ambil akhir | ya |

```js
const nums = [1, 2, 3, 4];
const total = nums.reduce((sum, n) => sum + n, 0); // 10

// sort mutasi array asli dan default-nya string sort
const numsCopy = [...nums].sort((a, b) => a - b);
```

## Error Handling

`try/catch/finally` cuma nangkep error sinkron. Error dari Promise harus di-`await` atau di-`.catch`.

```js
try {
  JSON.parse('{invalid}');
} catch (err) {
  console.error(err instanceof SyntaxError); // true
}
```
