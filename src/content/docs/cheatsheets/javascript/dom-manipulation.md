---
title: DOM Manipulation Cheatsheet
description: Contekan query, event, dan manipulasi DOM di browser.
---

## Query Element

```js
document.querySelector('.card');          // element pertama
document.querySelectorAll('.card');       // NodeList (iterable)
document.getElementById('app');
document.getElementsByClassName('card');
document.getElementsByTagName('li');
```

## Buat, Sisipkan, Hapus

```js
const el = document.createElement('div');
el.textContent = 'Halo';
el.classList.add('card');
el.dataset.id = '123';

parent.append(el);          // taruh di akhir
parent.prepend(el);         // taruh di awal
sibling.before(el);         // sebelum sibling
sibling.after(el);          // setelah sibling

el.remove();                // hapus diri sendiri
el.replaceWith(otherEl);    // ganti element
```

## Class, Style, dan Attribute

```js
el.classList.add('active');
el.classList.remove('active');
el.classList.toggle('active');
el.classList.contains('active');

el.style.display = 'none';
el.style.setProperty('--color', 'red');

el.setAttribute('aria-hidden', 'true');
el.getAttribute('href');
el.removeAttribute('disabled');
el.dataset.userId; // baca data-user-id
```

## Text dan HTML

```js
el.textContent = 'Aman dari XSS';
el.innerText = 'Teks yang dirender';

el.innerHTML = '<strong>Hati-hati dengan input user</strong>';
el.insertAdjacentHTML('beforeend', '<li>Item</li>');
```

## Event

```js
btn.addEventListener('click', (event) => {
  event.preventDefault();
  console.log(event.currentTarget);
});

// Hapus listener (butuh referensi function yang sama)
function onClick() {}
btn.addEventListener('click', onClick);
btn.removeEventListener('click', onClick);

// Delegation: satu listener untuk banyak anak
list.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  console.log(button.dataset.id);
});

// Custom event
el.addEventListener('item:added', (e) => console.log(e.detail));
el.dispatchEvent(new CustomEvent('item:added', { detail: { id: 1 } }));
```

## Traversal

```js
el.parentElement;
el.children;
el.firstElementChild;
el.lastElementChild;
el.nextElementSibling;
el.previousElementSibling;
el.closest('.card');
```

## Form

```js
const form = document.querySelector('form');
const data = Object.fromEntries(new FormData(form));
```

## Satu Hal Penting

Script yang akses DOM harus jalan setelah DOM siap, atau taruh di akhir `<body>`:

```html
<script defer src="/app.js"></script>
```

```js
document.addEventListener('DOMContentLoaded', () => {
  // DOM siap
});
```
