import { CaseStudy } from "@/types";

export const caseStudies: CaseStudy[] = [
  {
    id: "cs-1",
    slug: "stuxnet",
    title: "Stuxnet: Senjata Siber Pertama Dunia",
    year: 2010,
    sector: "Nuclear",
    severity: "critical",
    summary: "Worm pertama yang secara khusus dirancang untuk menyabotase infrastruktur industri fisik — menargetkan sentrifus pengayaan uranium Iran.",
    tags: ["PLC", "SCADA", "Siemens", "Nation-State", "APT"],
    body: `## Latar Belakang

Stuxnet ditemukan pada Juni 2010 dan dipercaya dikembangkan oleh Amerika Serikat dan Israel sebagai bagian dari operasi bernama **Operation Olympic Games**. Target utamanya adalah fasilitas pengayaan uranium Natanz milik Iran.

## Cara Kerja

Stuxnet menggunakan **4 zero-day Windows** secara bersamaan — rekor yang belum pernah terjadi sebelumnya. Penyebarannya melalui USB drive, kemudian menyebar via jaringan ke engineering workstation Siemens STEP 7.

### Attack Chain:
1. **Initial Access** — USB drive terinfeksi di dalam fasilitas
2. **Propagation** — Spread via Windows LNK vulnerability, Print Spooler, WMI, Siemens STEP 7 project files
3. **Reconnaissance** — Cari Siemens S7-315 dan S7-417 PLC
4. **Payload** — Modifikasi frekuensi Variable Frequency Drive (VFD) pada sentrifus
5. **Deception** — Kirim data normal ke HMI sementara sentrifus berputar di kecepatan berbahaya

## Dampak

- ~1.000 sentrifus IR-1 rusak (sekitar 20% dari total)
- Program nuklir Iran mundur 1-2 tahun
- Pertama kalinya cyberattack menyebabkan kerusakan fisik nyata

## Lesson Learned

- Air-gap tidak cukup jika USB diizinkan
- Vendor EWS harus diaudit secara berkala
- Monitor anomali frekuensi pada peralatan rotating
- Prinsip least privilege pada akses PLC programming

## Referensi
- Langner Communications Analysis (2010)
- Symantec W32.Stuxnet Dossier v1.4
- CISA ICS-CERT Advisory`,
  },
  {
    id: "cs-2",
    slug: "industroyer",
    title: "Industroyer / Crashoverride: Blackout Kyiv",
    year: 2016,
    sector: "Energy / Power Grid",
    severity: "critical",
    summary: "Malware pertama yang secara native berbicara protokol ICS — mematikan 1/5 kapasitas listrik Kyiv selama 1 jam pada Desember 2016.",
    tags: ["IEC 104", "SCADA", "Power Grid", "Sandworm", "APT"],
    body: `## Latar Belakang

Pada 17 Desember 2016, sekitar 230.000 rumah di Kyiv kehilangan listrik selama ~1 jam. Ini merupakan serangan kedua terhadap grid listrik Ukraina (pertama terjadi Desember 2015 menggunakan BlackEnergy).

## Inovasi Teknis

Industroyer (alias CRASHOVERRIDE) adalah malware ICS pertama yang **built-in protocol modules** untuk protokol listrik:
- IEC 60870-5-101 (serial)
- IEC 60870-5-104 (TCP/IP)
- IEC 61850
- OPC DA

### Komponen Malware:
- **Main backdoor** — Command & Control via Tor
- **Protocol payloads** — Kirim perintah open/close ke circuit breakers
- **Wiper** — Hapus sistem file MBR setelah serangan
- **DoS tool** — Flooding relay Siemens SIPROTEC (CVE-2015-5374)

## Dampak

- 1 jam blackout untuk ~230.000 pelanggan
- Potensi kerusakan peralatan (relay protection disabled)
- Demonstrasi kapabilitas yang mengkhawatirkan seluruh industri

## Lesson Learned

- Industrial protocols tidak punya autentikasi bawaan
- Monitoring traffic IEC 104 dari host yang tidak diharapkan sangat kritis
- Network segmentasi antara IT dan OT harus ketat
- Jump server dengan MFA wajib untuk semua akses EWS

## Referensi
- ESET Industroyer Analysis
- Dragos CRASHOVERRIDE Report
- CISA Alert TA17-293A`,
  },
  {
    id: "cs-3",
    slug: "triton",
    title: "TRITON/TRISIS: Serangan pada Safety System",
    year: 2017,
    sector: "Oil & Gas / Petrochemical",
    severity: "critical",
    summary: "Satu-satunya malware yang secara eksplisit menargetkan Safety Instrumented System (SIS) — dirancang untuk disable perlindungan keselamatan fisik manusia.",
    tags: ["SIS", "Triconex", "Safety", "Xenotime", "APT"],
    body: `## Latar Belakang

Pada akhir 2017, sebuah fasilitas petrochemical di Timur Tengah (diduga Arab Saudi) mengalami shutdown darurat dua kali. Investigasi menemukan malware bernama TRITON yang menargetkan **Schneider Electric Triconex Safety Instrumented System**.

## Mengapa Ini Berbeda

Semua serangan ICS sebelumnya menargetkan control systems. TRITON menargetkan **safety systems** — lapisan terakhir perlindungan sebelum bencana fisik. Tujuannya bukan sekadar shutdown, melainkan **membiarkan proses berbahaya terjadi tanpa perlindungan**.

## Attack Chain

1. **Initial compromise** — IT network via spearphishing (1+ tahun sebelum aksi)
2. **Lateral movement** — Dari IT ke OT network
3. **SIS reconnaissance** — Pelajari Triconex TRICON hardware
4. **TRITON deployment** — Engineering workstation SIS
5. **Payload** — Modifikasi firmware controller untuk disable SIF
6. **Failed execution** — Controller masuk ke safe state secara tidak sengaja, memicu investigasi

## Dampak

- Dua kali unscheduled shutdown (potensi kerugian jutaan USD/hari)
- Hampir menyebabkan bencana fisik (ledakan, kebakaran, atau pelepasan bahan kimia berbahaya)
- Atribusi ke Rusia (TEMP.Veles / Xenotime)

## Lesson Learned

- SIS harus diisolasi secara fisik dari OT dan IT network
- Engineering workstation SIS jangan pernah terkoneksi internet
- Monitor koneksi ke port serial/USB pada SIS controller
- Lakukan integrity checking pada SIS firmware secara berkala

## Referensi
- FireEye/Mandiant TRITON Report
- Dragos Xenotime Activity Group
- Schneider Electric Security Notification`,
  },
  {
    id: "cs-4",
    slug: "colonial-pipeline",
    title: "Colonial Pipeline: Ransomware yang Membekukan BBM",
    year: 2021,
    sector: "Oil & Gas / Pipeline",
    severity: "high",
    summary: "Serangan ransomware DarkSide yang memaksa penutupan pipeline BBM terbesar AS selama 5 hari, menyebabkan kepanikan pembelian dan shortage di 17 negara bagian.",
    tags: ["Ransomware", "DarkSide", "Pipeline", "IT/OT"],
    body: `## Latar Belakang

Pada 7 Mei 2021, Colonial Pipeline — operator 8.850 km pipeline yang memasok ~45% BBM East Coast AS — menghentikan semua operasi setelah ditemukan ransomware DarkSide di jaringan IT mereka.

## Kronologi

- **7 Mei, 05:00** — Ransomware ditemukan di jaringan IT
- **7 Mei, 06:00** — Keputusan shutdown pipeline untuk mencegah penyebaran ke OT
- **8 Mei** — Pemerintah AS deklarasi state of emergency
- **12 Mei** — Pipeline mulai kembali beroperasi bertahap
- **13 Mei** — Operasi penuh kembali
- **Tebusan** — $4.4 juta dalam Bitcoin dibayar (75 BTC)

## Root Cause

- **Vector awal**: VPN legacy yang tidak menggunakan MFA
- **Kredensial**: Ditemukan di dark web dari breach sebelumnya
- **IT compromise** → tidak ada bukti OT ter-compromise
- **Shutdown keputusan bisnis** bukan karena OT terdampak

## Dampak Berantai

- Shortage bensin, solar, dan jet fuel di Southeast AS
- Panic buying → antrian panjang di SPBU
- Harga BBM naik ke tertinggi sejak 2014
- 13 airport mengajukan waiver penggunaan BBM berbeda

## Lesson Learned

- **MFA wajib** untuk semua akses remote, termasuk legacy VPN
- Monitoring darkweb untuk credential leakage
- Incident response plan harus cover skenario "shutdown manual"
- Separation IT/OT bukan hanya teknis tapi juga prosedural

## Referensi
- CISA/FBI Joint Advisory AA21-131A
- US Senate Hearing Testimony (June 2021)
- Mandiant DarkSide Attribution`,
  },
  {
    id: "cs-5",
    slug: "blackenergy",
    title: "BlackEnergy: Serangan Grid Listrik Ukraina 2015",
    year: 2015,
    sector: "Energy / Power Grid",
    severity: "critical",
    summary: "Serangan siber pertama yang berhasil mematikan grid listrik. 225.000 rumah di Ukraina kehilangan listrik pada malam Natal 2015.",
    tags: ["BlackEnergy", "Spearphishing", "Power Grid", "Sandworm"],
    body: `## Latar Belakang

Pada 23 Desember 2015, tiga distribusi listrik di Ukraina (Kyivoblenergo, Prykarpattyaoblenergo, Chernivtsioblenergo) secara bersamaan mengalami blackout. 225.000 rumah kehilangan listrik selama 1-6 jam.

## Attack Vector

- **Spearphishing email** dengan attachment Microsoft Word berisi macro BlackEnergy
- **Persistence** selama 6+ bulan di jaringan IT
- **Lateral movement** ke OT network (SCADA)
- **Aksi**: Operator workstations diambil alih, CB (circuit breakers) dibuka manual via SCADA
- **KillDisk** deployed untuk wipe workstations setelah serangan
- **Telepon helpdesk dibanjiri** panggilan palsu untuk hambat respons

## Dampak

- 225.000 pelanggan tanpa listrik (1-6 jam)
- 3 operator listrik terdampak
- Respons dilakukan secara manual di substation

## Lesson Learned

- Macro Office harus didisable di workstation OT
- Segmentasi IT/OT yang ketat
- Prosedur manual fallback untuk operasi substation
- Monitoring lateral movement di OT network

## Referensi
- E-ISAC/SANS ICS report (March 2016)
- US-CERT Alert TA16-091A`,
  },
  {
    id: "cs-6",
    slug: "oldsmar-water",
    title: "Oldsmar Water Plant: Remote Access Attack",
    year: 2021,
    sector: "Water / Utilities",
    severity: "high",
    summary: "Penyerang mengakses sistem SCADA water treatment plant Florida dan mencoba menaikkan kadar NaOH (natrium hidroksida) 111x di atas batas aman.",
    tags: ["Water", "SCADA", "Remote Access", "TeamViewer"],
    body: `## Latar Belakang

Pada 5 Februari 2021, seorang operator di Oldsmar Water Treatment Plant, Florida melihat kursor mouse bergerak sendiri di layarnya. Seseorang dari remote sedang mengakses sistem dan mencoba mengubah level sodium hydroxide (NaOH/lye) dari 111 ppm menjadi **11.100 ppm** — tingkat yang dapat mematikan jika dikonsumsi.

## Cara Masuk

- **TeamViewer** terpasang di SCADA workstation tanpa autentikasi yang kuat
- Workstation semua operator menggunakan **password yang sama**
- **Remote Desktop** aktif dan tidak terlindungi
- Sistem menggunakan **Windows 7** yang sudah end-of-life

## Respons

Operator mendeteksi perubahan dan membatalkannya secara manual dalam hitungan menit. Tidak ada air berbahaya yang sampai ke distribusi.

## Lesson Learned

- Hapus remote access tool yang tidak diperlukan (TeamViewer, VNC, dll.)
- Jika diperlukan, gunakan jump server + MFA
- Password unik per workstation
- Update OS — Windows 7 sudah tidak aman
- Implementasi rate limiting pada perubahan nilai proses

## Referensi
- Pinellas County Sheriff's Office Statement
- CISA Water Sector Advisory
- WaterISAC TLP:WHITE Advisory`,
  },
  {
    id: "cs-7",
    slug: "pipedream",
    title: "PIPEDREAM/INCONTROLLER: Swiss Army Knife ICS",
    year: 2022,
    sector: "Multi-sector",
    severity: "critical",
    summary: "Framework serangan ICS paling canggih yang pernah ditemukan — mampu menyerang PLC Schneider, Omron, OPC UA server, dan ASRock industrial PC.",
    tags: ["PIPEDREAM", "INCONTROLLER", "APT", "PLC", "OPC UA"],
    body: `## Latar Belakang

Pada April 2022, CISA dan FBI mengeluarkan advisory tentang PIPEDREAM (nama Dragos) / INCONTROLLER (nama Mandiant) — framework ICS attack paling kompleks yang pernah teridentifikasi. Diyakini dikembangkan oleh nation-state (diduga Rusia).

## Kapabilitas

Framework ini terdiri dari beberapa modul:
- **EVILSCHOLAR** — Atack Schneider Electric Modicon PLCs via Modbus/UMAS protocol
- **BADOMEN** — Attack OMRON PLCs via vendor-specific protocol
- **MOUSEHOLE** — Attack OPC UA servers
- **DUSTTUNNEL** — Custom C2 agent
- **LAZYCARGO** — Exploit ASRock industrial PC driver

## Yang Membuatnya Unik

- Tidak memerlukan keahlian ICS khusus dari operator — **automated dan dikemas**
- Mencakup protokol ICS yang sangat spesifik (bukan generic scanner)
- Memiliki kemampuan **living-off-the-land** di lingkungan OT

## Status

Framework berhasil **dicegat sebelum deployment** berkat intelligence sharing. Tidak ada insiden yang dikonfirmasi akibat PIPEDREAM.

## Lesson Learned

- Patch Schneider Modicon dan Omron secara prioritas
- Monitor traffic UMAS dan protokol vendor proprietary
- OPC UA server harus diconfig dengan authentication
- Threat intelligence sharing lintas sektor sangat krusial

## Referensi
- CISA/FBI/NSA/DOE Joint Advisory (April 2022)
- Dragos PIPEDREAM Analysis
- Mandiant INCONTROLLER Report`,
  },
];
