---
title: Array Methods JavaScript
description: Contekan method array yang paling sering dipakai.
---

## Transformasi

```js
const nums = [1, 2, 3, 4, 5];

nums.map((n) => n * 2);            // [2, 4, 6, 8, 10]
nums.filter((n) => n % 2 === 0);   // [2, 4]
nums.reduce((sum, n) => sum + n, 0); // 15
nums.flatMap((n) => [n, n * 2]);   // [1, 2, 2, 4, ...]
```

## Pencarian dan Pengecekan

```js
const users = [
  { id: 1, name: 'Rando', active: true },
  { id: 2, name: 'Budi', active: false },
];

users.find((u) => u.id === 2);          // { id: 2, ... }
users.findIndex((u) => u.id === 2);     // 1
users.filter((u) => u.active);          // [{ id: 1, ... }]
users.some((u) => u.active);            // true
users.every((u) => u.active);           // false
users.includes(users[0]);               // true (by reference)
```

## Sorting

```js
// sort mutasi array asli!
const nums = [10, 2, 1];
[...nums].sort((a, b) => a - b);        // [1, 2, 10] ascending
[...nums].sort((a, b) => b - a);        // [10, 2, 1] descending

const byName = [...users].sort((a, b) =>
  a.name.localeCompare(b.name)
);
```

## Mutasi vs Non-Mutasi

```js
// Mutasi array asli
arr.push(x);
arr.pop();
arr.shift();
arr.unshift(x);
arr.splice(start, deleteCount, ...items);
arr.reverse();
arr.sort();

// Non-mutasi (balikin array baru)
arr.map(fn);
arr.filter(fn);
arr.slice(start, end);
arr.concat(other);
arr.toSorted((a, b) => a - b);
arr.toReversed();
arr.toSpliced(start, deleteCount, ...items);
```

## Konversi

```js
Array.from('abc');               // ['a', 'b', 'c']
Array.from({ length: 3 }, (_, i) => i); // [0, 1, 2]
[...new Set([1, 1, 2])];         // [1, 2]
[1, [2, [3]]].flat(Infinity);    // [1, 2, 3]
Object.entries({ a: 1, b: 2 });  // [['a', 1], ['b', 2]]
Object.fromEntries([['a', 1]]);  // { a: 1 }
```
