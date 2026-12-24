---
title: "Computer Networks"
date: "2026-12-24T12:00:00.000-05:00"
lastmod: "2026-12-24T15:30:00.000-05:00"
categories:
  - "open-source"
tags:
  - "Education"
  - "Python"
  - "Google Colab"
description: "Layered architecture, IPv4 CIDR subnetting, TCP/UDP, sockets, routing, HTTP/DNS, AIMD, and HMAC."
schema: "course"
math: true
---

**Computer Networks**. Layered architecture, IPv4 CIDR subnetting, TCP/UDP, sockets, routing, HTTP/DNS, AIMD, and HMAC. Organized into **4 modules (8 focused single-topic Colab labs)** with matching theory notes below *(historical curriculum reference: VSU CSCI 445 / 545 (Fall 2020))*.

**License:** MIT (code) / CC BY 4.0 (text) · **Course Hub:** [All Courses](/courses/) · **Repo:** [choilab-jefferson/computer-networks](https://github.com/choilab-jefferson/computer-networks)

<div class="q-actions">
  <a class="q-btn q-btn--primary" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter01_Layered_Architecture_and_Encapsulation.ipynb" target="_blank" rel="noopener">Start First Lab in Colab</a>
  <a class="q-btn" href="#lecture-notes">Read Lecture Notes</a>
  <a class="q-btn" href="https://github.com/choilab-jefferson/computer-networks" target="_blank" rel="noopener">GitHub Repo</a>
</div>

## Modules &amp; Colab Labs

<div class="mi-part">
  <div class="mi-part-eyebrow">Module 1</div>
  <h3 class="mi-part-title">Architecture &amp; Addressing</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter01_Layered_Architecture_and_Encapsulation.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 1</span>
      <span class="mi-chapter-title">Layered Architecture</span>
      <span class="mi-chapter-hook">PDU encapsulation &amp; header overhead</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter02_IP_Addressing_and_Subnetting.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 1 · 2</span>
      <span class="mi-chapter-title">IPv4 &amp; CIDR Subnetting</span>
      <span class="mi-chapter-hook">`ipaddress` module, splitting `/24` into `/26`</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>
<div class="mi-part">
  <div class="mi-part-eyebrow">Module 2</div>
  <h3 class="mi-part-title">Transport &amp; Sockets</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter03_Transport_Layer_TCP_and_UDP.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 2 · 1</span>
      <span class="mi-chapter-title">TCP vs. UDP</span>
      <span class="mi-chapter-hook">16-bit checksum, 3-way handshake</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter04_Socket_Programming_Loopback.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 2 · 2</span>
      <span class="mi-chapter-title">Loopback Socket Echo</span>
      <span class="mi-chapter-hook">Real offline TCP server/client on `127.0.0.1`</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>
<div class="mi-part">
  <div class="mi-part-eyebrow">Module 3</div>
  <h3 class="mi-part-title">Routing &amp; Application Layer</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter05_Routing_and_Distance_Vector.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 3 · 1</span>
      <span class="mi-chapter-title">Bellman–Ford Routing</span>
      <span class="mi-chapter-hook">Iterative distance-vector convergence</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter06_Application_Layer_HTTP_and_DNS.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 3 · 2</span>
      <span class="mi-chapter-title">HTTP &amp; DNS Concepts</span>
      <span class="mi-chapter-hook">HTTP/1.1 parser &amp; TTL-aware DNS cache</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>
<div class="mi-part">
  <div class="mi-part-eyebrow">Module 4</div>
  <h3 class="mi-part-title">Congestion Control &amp; Security</h3>
  <div class="mi-chapter-grid">
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter07_Congestion_Control_AIMD.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 4 · 1</span>
      <span class="mi-chapter-title">Congestion Control (AIMD)</span>
      <span class="mi-chapter-hook">TCP slow start &amp; sawtooth `cwnd` plot</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
    <a class="mi-chapter" href="https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter08_Message_Authentication_HMAC.ipynb" target="_blank" rel="noopener">
      <span class="mi-chapter-num">Module 4 · 2</span>
      <span class="mi-chapter-title">Message Authentication (HMAC)</span>
      <span class="mi-chapter-hook">HMAC-SHA256 &amp; constant-time compare</span>
      <span class="mi-chapter-cta">Open in Colab</span>
    </a>
  </div>
</div>

## Quick Reference: TCP 3-Way Handshake &amp; Transport Comparison

![TCP 3-way handshake](images/tcp-handshake.svg)

| Property | TCP | UDP |
|---|---|---|
| Connection | Connection-oriented (3-way handshake) | Connectionless |
| Reliability | Ordered, retransmitted delivery | Best effort |
| Header Size | 20 bytes (min) | 8 bytes |
| Typical Uses | HTTP, SSH, file transfer | DNS, streaming, VoIP |

## Lecture Notes

### Module 1: Architecture &amp; Addressing

#### Layered Architecture

Adding TCP (20B) + IPv4 (20B) + Ethernet (18B) = 58B means tiny 2B payloads are ~3% efficient while 1KB blocks reach ~95%.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter01_Layered_Architecture_and_Encapsulation.ipynb)

#### IPv4 &amp; CIDR Subnetting

A `/24` leaves $32 - 24 = 8$ host bits ($2^8 - 2 = 254$ usable hosts). Borrowing 2 bits yields four `/26` subnets of 62 usable hosts each.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter02_IP_Addressing_and_Subnetting.ipynb)

### Module 2: Transport &amp; Sockets

#### TCP vs. UDP

TCP provides reliable ordered byte streams via `SYN → SYN-ACK → ACK`; UDP trades reliability for minimal latency. Checksums detect accidental bit flips.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter03_Transport_Layer_TCP_and_UDP.ipynb)

#### Loopback Socket Echo

Binding to ephemeral port `0` avoids port collisions. TCP is a byte stream, so large messages may arrive across multiple `recv()` calls.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter04_Socket_Programming_Loopback.ipynb)

### Module 3: Routing &amp; Application Layer

#### Bellman–Ford Routing

Routers relax paths with neighbors via $D\_u(d) = \min\_v (c(u,v) + D\_v(d))$. Link-state routing (OSPF) instead floods topology and runs Dijkstra.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter05_Routing_and_Distance_Vector.ipynb)

#### HTTP &amp; DNS Concepts

HTTP/1.1 frames request line, headers, blank line, and body. DNS TTL caching cuts latency and authoritative server load.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter06_Application_Layer_HTTP_and_DNS.ipynb)

### Module 4: Congestion Control &amp; Security

#### Congestion Control (AIMD)

Slow start doubles `cwnd` until `ssthresh`; congestion avoidance adds +1 MSS/RTT; packet loss halves `cwnd` for fair bandwidth sharing.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter07_Congestion_Control_AIMD.ipynb)

#### Message Authentication (HMAC)

HMAC combines a secret key with SHA-256 to guarantee integrity and authenticity. Always compare with `hmac.compare_digest`.

[Open in Google Colab](https://colab.research.google.com/github/choilab-jefferson/computer-networks/blob/main/Chapter08_Message_Authentication_HMAC.ipynb)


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
