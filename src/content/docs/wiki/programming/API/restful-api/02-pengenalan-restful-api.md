---
title: Pengenalan RESTful API
description: Pengenalan RESTful API
sidebar:
  order: 2
---

REST singkatan dari **RE**presentational **S**tate **T**ransfer
REST dikenalkan tahun 2000 oleh *Roy Fielding* dalam disertasinya: https://www.ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm

RESTful API merupakan salah satu implementasi API yang memanfaatkan HTTP sebagai protokol komunikasinya

Sebelum ada RESTful API, sudah dikenalkan implementasi API bernama SOAP (Simple Object Access Protocol)
Walaupun SOAP juga berjalan diatas HTTP, namun RESTful API sangat sederhana dibanding SOAP.  

RESTful API sangat mudah digunakan, dan bisa diadaptasi di semua bahasa pemrograman secara mudah
Saat ini RESTful API sudah menjadi standard API yang banyak digunakan ketika membuat sistem yang butuh menyediakan API untuk pihak lain

## Diagram RESTful API

```mermaid
flowchart LR
    A[Client] -->|HTTP Request| B

    subgraph Web
        direction TB
        B[RESTful API] <--> C[(Database)]
    end

    style A fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style B fill:#d1fae5,stroke:#059669,color:#065f46
    style C fill:#fef3c7,stroke:#d97706,color:#92400e
    style Web fill:none,stroke:#64748b
```
Dari client, apabila ingin mengakses data atau mengirim data ke aplikasi kita, kita cukup membuat RESTful API yang berjalan di web

## Kenapa RESTful API?

- Menggunakan HTTP sebagai protokol komunikasi, dimana sudah sangat populer saat ini dengan banyaknya pengguna internet
- Pembuatan RESTful API sangat mudah karena seperti membuat web pada umumnya
- Mudah digunakan oleh client baik itu berupa aplikasi web atau aplikasi non web seperti aplikasi desktop atau aplikasi mobile
- Ringan dan mudah dimengerti oleh manusia
