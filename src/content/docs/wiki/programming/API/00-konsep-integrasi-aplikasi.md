---
title: Konsep Integrasi Aplikasi
description: Pengenalan REST API
sidebar:
  order: 1
---

Saat membuat aplikasi / web, sering sekali kita akan melakukan integrasi dengan aplikasi lain, misal:
Saat kita membuat toko online, sistem akan terintegrasi dengan sistem logistic untuk mengelola pengiriman barangnya dan sistem juga akan terintegrasi dengan payment gateway untuk menyediakan layanan pembayaran secara online.

## Cara Integrasi Aplikasi

Secara garis besar, terdapat 4 cara integrasi antar aplikasi, yaitu:

### File Sharing

**File sharing** merupakan integrasi aplikasi dengan cara berbagi file. Biasanya aplikasi yang memiliki data akan membuat file (misal excel, csv, json) dan aplikasi yang membutuhkan data akan membaca data tersebut dari file.

> File sharing sangat bermanfaat ketika integrasi dilakukan antar aplikasi yang tidak terhubung secara langsung

**Diagram File Sharing**
```mermaid
flowchart LR
    Client[Client] -->|membuat| File[File]
    File -->|dibaca oleh| Server[Server]

    classDef biru stroke:#3b9ab2,stroke-width:2px
    classDef kuning stroke:#e0a526,stroke-width:2px
    class Client,Server biru
    class File kuning
```
Dari aplikasi client akan membuat file, nah file tersebut akan dibawa ke server, lalu server akan membaca file tersebut

### Database Sharing

**Database sharing** merupakan integrasi antar aplikasi yang memanfaatkan database untuk berbagi data.

> Database sharing sangat mudah dilakukan ketika aplikasi berada di tempat yang sama dan bisa mengakses database yang sama

Aplikasi hanya perlu menyimpan data ke database, dan secara otomatis aplikasi lain bisa membaca data tersebut dari database secara langsung.

**Diagram Database Sharing**
```mermaid
flowchart LR
    A[Client] -->|Menyimpan data| B[(Database)]
    B -->|Data dibaca| C[Server]

    style A fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style B fill:#fef3c7,stroke:#d97706,color:#92400e
    style C fill:#d1fae5,stroke:#059669,color:#065f46
```
Alur prosesnya hampir sama dengan file sharing, bedanya media kali ini berupa database

kekurangan dari database sharing:
Client dan Server menggunakan database yang sama, sehingga apabila ada perubahan keduanya harus diberi tahu supaya sistem nya tidak error

### Remote Procedure Invocation

**Remote Procedure Invocation** merupakan mekanisme integrasi aplikasi dengan cara membuat API yang bisa digunakan oleh aplikasi lain

Aplikasi yang memiliki data akan membuat API, dan aplikasi yang membutuhkan akan menggunakan API tersebut untuk mendapatkan data dari aplikasi tersebut

Remote Procedure Invocation merupakan *cara sulit*, namun sangat populer dilakukan saat ini, Hal ini karena dengan menggunakan Remote Procedure Invocation integrasi bisa dilakukan dengan cara real time, dan kompleksitas internal data aplikasi tidak perlu di expose ke aplikasi lain.

**Diagram Remote Procedure Invocation**
```mermaid
flowchart LR
    A[Client] -->|Memanggil API| C[Server]

    style A fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style C fill:#d1fae5,stroke:#059669,color:#065f46
```
Proses dilakukan secara langsung tanpa media perantara dari client langsung menembak ke server dengan API  
Sekompleks apapun server memanage data, client tidak perlu tau

### Message Sharing

**Messaging** merupakan cara integrasi aplikasi yang memanfaatkan aplikasi message broker atau message bus

Aplikasi yang memiliki data akan mengirim data ke aplikasi message broker, dan aplikasi yang membutuhkan data akan mengambil data dari message broker

Messaging sekilas mirip dengan **Remote Procedure Invocation**, namun yang membedakan adalah, Messaging tidak real time, kadang butuh waktu sampai data sampai ke aplikasi yang menerima data, sederhananya proses di Messaging adalah Asynchronous, sedangkan proses di Remote Procedure Invocation adalah Synchronous

**Diagram Message Sharing**
```mermaid
flowchart LR
    A[Client] -->|Mengirim pesan| B@{ shape: h-cyl, label: "Message Bus" }
    B -->|Meneruskan pesan| C[Server]

    style A fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style B fill:#fef3c7,stroke:#d97706,color:#92400e
    style C fill:#d1fae5,stroke:#059669,color:#065f46
```
Alur prosesnya mirip gabungan antara Remote Procedure Invocation dan Database  

## References
referensi: buku enterprise integration pattern
