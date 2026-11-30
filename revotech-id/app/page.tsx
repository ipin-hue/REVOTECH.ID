'use client';

import { useState } from 'react';

const services = [
  { icon: '▣', title: 'Servis Laptop', desc: 'Pemeriksaan, perawatan, instalasi software, dan penanganan masalah laptop.', tags: ['Hardware', 'Software'] },
  { icon: '▤', title: 'Servis Printer', desc: 'Pengecekan printer, penanganan hasil cetak, dan perawatan berkala.', tags: ['Troubleshooting', 'Maintenance'] },
  { icon: '⌘', title: 'Instalasi & Optimasi', desc: 'Instalasi sistem operasi, aplikasi, driver, serta optimasi performa perangkat.', tags: ['OS', 'Aplikasi'] },
];

const steps = [
  ['01', 'Ceritakan kendala', 'Sampaikan jenis perangkat dan masalah yang sedang dialami.'],
  ['02', 'Pemeriksaan perangkat', 'Perangkat diperiksa untuk mengetahui kemungkinan penyebab masalah.'],
  ['03', 'Konfirmasi pengerjaan', 'Kami menginformasikan tindakan servis sebelum pengerjaan dilanjutkan.'],
  ['04', 'Selesai & pengambilan', 'Perangkat dikembalikan setelah proses servis selesai.'],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [device, setDevice] = useState('Laptop');
  const [problem, setProblem] = useState('');
  const [name, setName] = useState('');

  function sendWhatsApp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;
    if (!number) {
      alert('Nomor WhatsApp belum diatur. Tambahkan NEXT_PUBLIC_WHATSAPP_NUMBER pada Environment Variables Vercel atau file .env.local.');
      return;
    }
    const message = `Halo Revotech ID, saya ${name}. Saya ingin konsultasi servis ${device}. Keluhan: ${problem}`;
    window.open(`https://wa.me/${+6285392169904}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <main>
      <div className="topbar"><div className="container topbar-inner"><span>◷ Senin – Sabtu · Dengan janji terlebih dahulu</span><span>Solusi perangkat digital Anda</span></div></div>
      <header className="header">
        <div className="container nav-wrap">
          <a className="brand" href="#beranda" aria-label="Revotech ID beranda"><span className="brand-mark">R<span>.</span></span><span className="brand-name">REVO<span>TECH</span><small>ID · DEVICE CARE</small></span></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka navigasi">☰</button>
          <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
            <a href="#beranda" onClick={() => setMenuOpen(false)}>Beranda</a><a href="#layanan" onClick={() => setMenuOpen(false)}>Layanan</a><a href="#proses" onClick={() => setMenuOpen(false)}>Alur Servis</a><a href="#tentang" onClick={() => setMenuOpen(false)}>Tentang</a>
            <a className="nav-cta" href="#kontak" onClick={() => setMenuOpen(false)}>Konsultasi <span>↗</span></a>
          </nav>
        </div>
      </header>

      <section className="hero" id="beranda">
        <div className="hero-grid"></div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line"></span> YOUR DEVICE, OUR PRIORITY</div>
            <h1>Perangkat bermasalah?<br/><em>Kami bantu</em> temukan<br/>solusinya.</h1>
            <p className="hero-desc">Layanan servis laptop dan printer dengan pendekatan yang praktis, komunikatif, dan berorientasi pada kebutuhan perangkat Anda.</p>
            <div className="hero-actions"><a className="btn btn-primary" href="#kontak">Konsultasi sekarang <span>↗</span></a><a className="btn btn-ghost" href="#layanan">Jelajahi layanan <span>↓</span></a></div>
            <div className="hero-note"><span className="note-dot"></span> Pemeriksaan dan konsultasi sebelum pengerjaan</div>
          </div>
          <div className="hero-art" aria-label="Ilustrasi laptop dan printer">
            <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
            <div className="floating-label label-top"><span className="label-icon">✓</span><span><b>Device care</b><small>Detail-oriented service</small></span></div>
            <div className="laptop"><div className="laptop-screen"><div className="screen-top"><i></i><i></i><i></i><span>REVOTECH / DIAGNOSTIC</span></div><div className="screen-content"><div className="screen-logo">R<span>.</span></div><div className="screen-line long"></div><div className="screen-line"></div><div className="screen-bars"><i></i><i></i><i></i><i></i><i></i><i></i></div><div className="screen-status"><b></b> SYSTEM CHECK</div></div></div><div className="laptop-base"><div className="trackpad"></div></div></div>
            <div className="printer"><div className="printer-top"><span></span><i></i></div><div className="printer-body"><div className="printer-slot"></div><div className="printer-light"></div><div className="printer-paper"><div></div><div></div><div></div></div></div><div className="printer-foot"></div></div>
            <div className="floating-label label-bottom"><span className="pulse"></span><span><b>Ready to help</b><small>Laptop & printer service</small></span></div>
            <div className="art-caption">TECHNOLOGY <span>·</span> CARE <span>·</span> SOLUTION</div>
          </div>
        </div>
        <div className="hero-bottom container"><span>01 / 04</span><span className="bottom-line"></span><span>REVOTECH ID — DEVICE SERVICE</span></div>
      </section>

      <section className="trust-strip"><div className="container trust-inner"><div><b>01</b><span>Konsultasi kebutuhan</span></div><div><b>02</b><span>Pemeriksaan perangkat</span></div><div><b>03</b><span>Konfirmasi sebelum servis</span></div><div><b>04</b><span>Informasi progres</span></div></div></section>

      <section className="section services-section" id="layanan"><div className="container"><div className="section-head"><div><div className="eyebrow dark"><span className="eyebrow-line"></span> WHAT WE DO</div><h2>Perawatan tepat untuk<br/><em>perangkat andalanmu.</em></h2></div><p>Kami membantu menangani kebutuhan perangkat agar aktivitas belajar, bekerja, dan bisnismu dapat berjalan lebih lancar.</p></div><div className="service-grid">{services.map((service, i) => <article className="service-card" key={service.title}><div className="service-card-top"><span className="service-icon">{service.icon}</span><span className="service-number">0{i + 1}</span></div><h3>{service.title}</h3><p>{service.desc}</p><div className="tag-row">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div><a href="#kontak" className="card-link">Diskusikan kebutuhan <span>↗</span></a></article>)}</div></div></section>

      <section className="dark-section" id="tentang"><div className="container about-grid"><div className="about-visual"><div className="about-big">R<span>.</span></div><div className="about-stamp">REVO<br/>TECH<br/><small>DEVICE CARE</small></div><div className="about-index">EST. WITH PURPOSE / 01</div></div><div className="about-copy"><div className="eyebrow"><span className="eyebrow-line"></span> ABOUT REVOTECH</div><h2>Teknologi seharusnya<br/>membantu, bukan<br/><em>menghambat.</em></h2><p>Revotech ID hadir sebagai layanan servis perangkat laptop dan printer yang mengutamakan komunikasi yang jelas dan proses pengerjaan yang terarah.</p><p>Kami percaya setiap perangkat memiliki cerita masalah yang berbeda. Karena itu, proses dimulai dengan mendengarkan kebutuhan dan memeriksa kendala perangkat.</p><a href="#kontak" className="text-link">Kenali layanan kami <span>↗</span></a></div></div></section>

      <section className="section process-section" id="proses"><div className="container"><div className="section-head"><div><div className="eyebrow dark"><span className="eyebrow-line"></span> HOW IT WORKS</div><h2>Servis dengan alur<br/><em>yang lebih jelas.</em></h2></div><p>Kami ingin kamu mengetahui apa yang terjadi pada perangkatmu. Berikut gambaran alur layanan Revotech ID.</p></div><div className="process-grid">{steps.map(([num, title, desc]) => <div className="process-item" key={num}><span className="process-num">{num}</span><div className="process-arrow">↗</div><h3>{title}</h3><p>{desc}</p></div>)}</div></div></section>

      <section className="contact-section" id="kontak"><div className="container contact-grid"><div className="contact-copy"><div className="eyebrow"><span className="eyebrow-line"></span> LET'S TALK</div><h2>Ceritakan kendala<br/>perangkatmu.</h2><p>Isi informasi singkat berikut. Kami akan bantu arahkan konsultasi melalui WhatsApp setelah nomor layanan dikonfigurasi.</p><div className="contact-detail"><span className="contact-detail-icon">↗</span><span><small>LAYANAN</small><b>Laptop · Printer · Software</b></span></div><div className="contact-detail"><span className="contact-detail-icon">⌖</span><span><small>AREA LAYANAN</small><b>Informasi lokasi dapat dikonfirmasi saat konsultasi</b></span></div></div>
        <form className="contact-form" onSubmit={sendWhatsApp}><div className="form-title"><span>01 — SERVICE REQUEST</span><b>Mulai konsultasi</b></div><label>Nama kamu<input required value={name} onChange={e => setName(e.target.value)} placeholder="Masukkan nama"/></label><label>Jenis perangkat<select value={device} onChange={e => setDevice(e.target.value)}><option>Laptop</option><option>Printer</option><option>Lainnya</option></select></label><label>Ceritakan kendalanya<textarea required rows={4} value={problem} onChange={e => setProblem(e.target.value)} placeholder="Contoh: laptop lambat, printer tidak bisa mencetak..."/></label><button className="btn btn-primary submit-btn" type="submit">Kirim konsultasi <span>↗</span></button><small className="form-footnote">*Pengiriman WhatsApp aktif setelah nomor layanan diatur.</small></form></div></section>

      <footer className="footer"><div className="container footer-main"><a className="brand footer-brand" href="#beranda"><span className="brand-mark">R<span>.</span></span><span className="brand-name">REVO<span>TECH</span><small>ID · DEVICE CARE</small></span></a><p>Care for your device.<br/>Support for your everyday.</p><a href="#beranda" className="back-top">Kembali ke atas ↑</a></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Revotech ID. All rights reserved.</span><span>BUILT WITH CARE <b>●</b></span></div></footer>
    </main>
  );
}
