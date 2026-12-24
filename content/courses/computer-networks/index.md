---
title: "Computer Networks"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-24T15:15:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Python"
  - "Google Colab"
description: "Layered architecture, IPv4 CIDR subnetting, TCP/UDP, sockets, Bellman–Ford routing, HTTP/DNS & AIMD."
schema: "course"
math: true
---

**Computer Networks** — Layered architecture, IPv4 CIDR subnetting, TCP/UDP, sockets, Bellman–Ford routing, HTTP/DNS & AIMD. Authored by **Wookjin Choi, Ph.D.** as a 100% original, copyright-clean open course *(historical curriculum reference: VSU CSCI 445 / 545, Fall 2020)*.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/computer-networks](https://github.com/choilab-jefferson/computer-networks)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter01_Layered_Architecture_and_Encapsulation.ipynb" target="_blank" rel="noopener">Open Chapter 1 in Colab</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/computer-networks" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Notebooks

<div class="mi-part">
  <div class="mi-part-eyebrow">Chapters 1–7</div>
  <h3 class="mi-part-title">Computer Networks</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter01_Layered_Architecture_and_Encapsulation.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 01</span>
      <span class="mi-chapter-title">Layered Architecture</span>
      <span class="mi-chapter-hook">PDU encapsulation &amp; header overhead</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter02_IP_Addressing_and_Subnetting.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 02</span>
      <span class="mi-chapter-title">IPv4 &amp; CIDR Subnetting</span>
      <span class="mi-chapter-hook">Network/broadcast, splitting /24 into /26</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter03_Transport_Layer_TCP_and_UDP.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 03</span>
      <span class="mi-chapter-title">TCP vs. UDP</span>
      <span class="mi-chapter-hook">16-bit checksum &amp; 3-way handshake state machine</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter04_Socket_Programming_Loopback.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 04</span>
      <span class="mi-chapter-title">Loopback Socket Echo</span>
      <span class="mi-chapter-hook">Real offline TCP client/server on 127.0.0.1</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter05_Routing_and_Distance_Vector.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 05</span>
      <span class="mi-chapter-title">Bellman–Ford Routing</span>
      <span class="mi-chapter-hook">Iterative distance-vector router convergence</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter06_Application_Layer_HTTP_and_DNS.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 06</span>
      <span class="mi-chapter-title">HTTP &amp; DNS Concepts</span>
      <span class="mi-chapter-hook">Raw HTTP/1.1 parser, TTL-aware DNS cache</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter07_Network_Security_and_Congestion.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">CH. 07</span>
      <span class="mi-chapter-title">AIMD &amp; HMAC Security</span>
      <span class="mi-chapter-hook">TCP cwnd plot &amp; HMAC-SHA256 verification</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Syllabus Topic Map

| Chapter | Core Topics |
|---|---|
| Chapter 1 | OSI vs. TCP/IP stack, framing overhead |
| Chapter 2 | IPv4 addressing &amp; subnet math |
| Chapter 3 | Checksums, TCP handshake |
| Chapter 4 | Python TCP socket programming |
| Chapter 5 | Distance-vector routing simulation |
| Chapter 6 | HTTP parsing, DNS caching |
| Chapter 7 | Congestion control, message integrity |


## Lecture Notes

Read the concise study notes for each chapter below, then open the matching **Colab notebook** to run and modify the code interactively.

### Chapter 1: Layered Architecture & Encapsulation

- **Why layer?** Separating responsibilities (Application → Transport → Network → Link → Physical) lets protocols evolve independently.
- **Encapsulation overhead:** Adding TCP (20B) + IPv4 (20B) + Ethernet (18B) = 58B of headers means tiny 2B payloads have only ~3% wire efficiency, whereas 1KB blocks reach ~95%.

[Open Chapter 1 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter01_Layered_Architecture_and_Encapsulation.ipynb)

### Chapter 2: IPv4 Addressing & CIDR Subnetting

- **CIDR notation:** `192.168.10.0/24` fixes the first 24 bits as the network prefix and leaves $32 - 24 = 8$ host bits ($2^8 = 256$ addresses, **254 usable** after reserving network and broadcast).
- **Subnetting:** Borrowing 2 host bits (`/24 → /26`) splits the block into $2^2 = 4$ equal subnets of 64 addresses (62 usable hosts each).

[Open Chapter 2 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter02_IP_Addressing_and_Subnetting.ipynb)

### Chapter 3: Transport Layer: TCP vs. UDP

- **TCP:** Connection-oriented, reliable, ordered byte stream with flow and congestion control (HTTP, SSH). Establishes sessions via the **3-way handshake** (`SYN` → `SYN-ACK` → `ACK`).
- **UDP:** Connectionless, minimal header, no retransmission — ideal for latency-sensitive traffic (DNS, video streaming).
- **Checksums:** The 16-bit one's complement checksum detects accidental bit flips in transit (but provides no protection against malicious tampering — use HMAC/TLS for security).

[Open Chapter 3 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter03_Transport_Layer_TCP_and_UDP.ipynb)

### Chapter 4: Socket Programming (Loopback Echo)

- **Socket lifecycle:** Server calls `socket()` → `bind()` → `listen()` → `accept()` → `recv()`/`sendall()`; client calls `connect()` → `sendall()`/`recv()`.
- **Ephemeral port `0`:** Binding to `("127.0.0.1", 0)` lets the OS pick a free local port so demos never collide with already-running services.
- **Common pitfall:** TCP is a *stream*, not a message protocol — large payloads may arrive split across multiple `recv()` calls.

[Open Chapter 4 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter04_Socket_Programming_Loopback.ipynb)

### Chapter 5: Routing: Bellman–Ford (Distance Vector)

- **Bellman–Ford relaxation:** Each router periodically shares its distance table with direct neighbors and updates $D_u(dst) = \min_v(c(u, v) + D_v(dst))$.
- **Distance-vector vs. link-state:** Distance vector (e.g., RIP) uses only local neighbor exchanges; link-state (e.g., OSPF) floods topology globally and runs Dijkstra.
- **Convergence caveat:** Classic distance vector reacts slowly to link failures (*count-to-infinity* problem), mitigated with split horizon or poison reverse.

[Open Chapter 5 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter05_Routing_and_Distance_Vector.ipynb)

### Chapter 6: Application Layer: HTTP & DNS Concepts

- **HTTP/1.1 framing:** Plain-text request line (`GET /courses/ HTTP/1.1`), `Key: Value` headers, blank line (`\r\n\r\n`), and optional body. Stateless by default.
- **DNS resolution & TTL caching:** Maps human hostnames to IP addresses. Caching responses for `TTL` seconds drastically reduces latency and load on authoritative servers while allowing eventual record updates.

[Open Chapter 6 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter06_Application_Layer_HTTP_and_DNS.ipynb)

### Chapter 7: Congestion Control (AIMD) & HMAC Security

- **TCP AIMD sawtooth:** *Slow start* doubles `cwnd` until `ssthresh`; *congestion avoidance* increases linearly (+1 MSS/RTT); packet loss halves `cwnd` (*multiplicative decrease*) so flows share bottleneck bandwidth fairly.
- **HMAC-SHA256:** Combines a shared secret key with SHA-256 to prove both **integrity** (unchanged) and **authenticity** (sent by someone holding the key). Always compare digests with `hmac.compare_digest` to prevent timing attacks.

[Open Chapter 7 in Google Colab](https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter07_Network_Security_and_Congestion.ipynb)

## Running the Notebooks

All notebooks run directly in **Google Colab** with zero local setup. For local execution:

```bash
git clone https://github.com/choilab-jefferson/computer-networks.git
cd computer-networks
pip install -r requirements.txt
jupyter lab
```

## Copyright Notice

All explanations, exercises, code cells, and plots are newly authored original works. No third-party textbook text, publisher figures, vendor lab manuals, or student records are redistributed.
