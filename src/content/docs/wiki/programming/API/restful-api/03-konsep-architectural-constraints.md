---
title: Konsep Architectural Constraints
description: Konsep Architectural Constraints
sidebar:
  order: 3
---

REST (REpresentational State Transfer) merupakan architecture pattern yang dikenalkan oleh Roy Fielding tahun 2000
REST di desain berjalan menggunakan HTTP, dan sering digunakan sebagai *Web Services*. 

## Design Principal RESTful API

- Client-Server
- Stateless
- Cacheable
- Uniform Interface
- Layered System
- Code on demand

### Client Server

Design principal pertama adalah Client Server

> RESTful API haruslah memisahkan antara kompleksitas data internal dengan yang akan diekspose ke client

Oleh karena ini, RESTful API haruslah menggunakan arsitektur Client Server, sehingga Client tidak perlu tahu kompleksitas logic yang terjadi di Server

### Stateless

Interaksi antar client dan server dalam RESTful haruslah stateless.

Salah satu kegunaan stateless adalah sehingga mudah untuk di scaling, baik itu jumlah client juga server karena server atau client tidak perlu peduli harus berinteraksi dengan client atau server manapun.

**Diagram Stateless**
```mermaid
flowchart LR
    A[Client] --> S[Server]
    B[Client] --> S
    C[Client] --> S

    style A fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style B fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style C fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style S fill:#d1fae5,stroke:#059669,color:#065f46
```
- Client bisa lebih dari satu aplikasi begitupula server
- Server gak peduli mau request apapun dan dimanapun atau mulai dari mana, begitu pula client

### Cacheable

Untuk menghemat komunikasi, RESTful API bisa mengimplementasikan Cache

Mirip seperti Cache di HTTP, **baca ini:** [[Konsep HTTP Caching]]

Namun, cara implementasi Cache di RESTful API tidak sesederhana seperti di HTTP.

**Diagram Cacheable**
