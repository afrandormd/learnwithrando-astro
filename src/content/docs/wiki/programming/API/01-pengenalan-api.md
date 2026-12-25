---
title: Pengenalan API
description: Pengenalan API
sidebar:
  order: 2
---

**API (Application Programming Interface)** adalah perantara yang menghubungkan satu pihak dengan pihak lain agar bisa saling berkomunikasi

API berisi kumpulan prosedur, fungsi, cara berkomunikasi atau peralatan untuk komunikasi.
Pihak yang terlibat dalam API bisa dalam bentuk perangkat lunak ataupun perangkat keras

**Diagram API**
```mermaid
flowchart LR
    A[Client] -->|Memanggil API| C[Server]

    style A fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style C fill:#d1fae5,stroke:#059669,color:#065f46
```

## Contoh Penggunaan API

Saat kita menggunakan sistem operasi, sistem operasi tidak bisa langsung berkomunikasi dengan perangkat keras, sistem operasi membutuhkan API berupa *driver* yang perlu dipasang terlebih dahulu agar perangkat keras bisa terdeteksi oleh sistem operasi

Contoh lain, Saat kita berkomunikasi dengan aplikasi Facebook, kita membutuhkan API dari Facebook agar aplikasi kita bisa berinteraksi dengan aplikasi Facebook.

## Contoh Implementasi API

Ada banyak sekali implementasi API yang terdapat di dunia nyata ketika kita membuat aplikasi, misalnya:

- Driver Perangkat Keras, sebagai API untuk sistem operasi
- SOAP (Simple Object Access Protocol)
- CORBA (Common Object Request Broker Architecture)
- RESTful API
- Apache Thrift
- Protocol Buffer
- GRPC,
- Dan lain-lain
