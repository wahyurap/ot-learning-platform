export const level1Content: Record<string, string> = {

"what-is-ot": `## Apa itu Operational Technology?

**Operational Technology (OT)** adalah hardware dan software yang mendeteksi atau menyebabkan perubahan melalui monitoring dan kontrol langsung terhadap peralatan fisik, proses, dan kejadian industri.

Berbeda dari IT yang mengelola *informasi*, OT mengelola *dunia fisik* — menggerakkan valve, menyalakan motor, mengatur suhu reaktor, dan menjaga keamanan seluruh proses industri.

### Definisi Resmi

> "Operational Technology is hardware and software that detects or causes a change through the direct monitoring and/or control of physical devices, processes and events in the enterprise."
> — Gartner

### OT Ada di Mana-mana

OT menjalankan infrastruktur kritis yang kita andalkan setiap hari:

| Sektor | Contoh Penggunaan OT |
|--------|----------------------|
| **Energi** | Kontrol turbin, proteksi grid listrik, SCADA substation |
| **Manufaktur** | Lini produksi otomatis, robot assembly, quality control |
| **Oil & Gas** | Kontrol pipeline, platform offshore, kilang minyak |
| **Air & Sanitasi** | Pengolahan air minum, distribusi, wastewater treatment |
| **Transportasi** | Manajemen sinyal kereta, kontrol bandara, port automation |
| **Farmasi** | Batch processing, clean room control, sterilisasi |
| **Gedung** | HVAC, lift, sistem keamanan fisik (BAS/BMS) |

### Komponen Utama OT

\`\`\`
Field Level    → Sensor, Aktuator, Motor, Valve
Control Level  → PLC, RTU, DCS Controller
Supervisory    → SCADA Server, HMI, Historian
Enterprise     → MES, ERP, Business Intelligence
\`\`\`

### Kenapa OT Penting Dipahami?

1. **Skala dampak fisik** — kesalahan di OT bisa menyebabkan ledakan, tumpahan bahan kimia, atau blackout massal
2. **Nilai aset** — satu pabrik bisa bernilai triliunan rupiah, semua dikendalikan OT
3. **Keamanan siber** — serangan siber terhadap OT semakin meningkat (Stuxnet, Colonial Pipeline, TRITON)
4. **Konvergensi IT/OT** — perusahaan modern menggabungkan kedua domain ini

### Sejarah Singkat

OT sudah ada jauh sebelum komputer. Sistem kontrol mekanis dan pneumatik sudah digunakan sejak era industrialisasi abad 19. Transisi ke digital dimulai tahun 1970-an dengan munculnya PLC pertama (Modicon 084, 1968).

---
**Key Takeaway:** OT bukan versi "kuno" dari IT — ini adalah domain teknis yang berbeda dengan prioritas, protokol, dan risiko yang berbeda pula.`,

"ot-vs-it": `## OT vs IT: Perbandingan Mendalam

Memahami perbedaan antara OT dan IT adalah fondasi terpenting sebelum bekerja di lingkungan industri. Keduanya menggunakan komputer dan jaringan, tetapi tujuan, prioritas, dan implikasinya sangat berbeda.

### CIA Triad vs AIC Triad

**IT Security** mengutamakan:
1. **C**onfidentiality — data tidak boleh bocor
2. **I**ntegrity — data tidak boleh diubah sembarangan
3. **A**vailability — sistem harus bisa diakses

**OT Security** membalik urutannya:
1. **A**vailability — sistem HARUS terus berjalan (downtime = kerugian / bahaya)
2. **I**ntegrity — data dan perintah kontrol harus akurat
3. **C**onfidentiality — kerahasiaan data proses (penting, tapi bukan prioritas utama)

> Di pembangkit listrik, lebih baik seorang penyerang *membaca* data sensor daripada *menghentikan* operasi yang menyuplai listrik ke 500.000 rumah.

### Perbandingan Lengkap

| Aspek | IT | OT |
|-------|----|----|
| **Prioritas keamanan** | CIA | AIC |
| **Toleransi downtime** | Menit hingga jam | Nol (atau sangat terbatas) |
| **Update & patch** | Rutin, otomatis | Jarang, harus direncanakan |
| **Lifecycle sistem** | 3–5 tahun | 15–30+ tahun |
| **Protokol jaringan** | TCP/IP, HTTP, TLS | Modbus, DNP3, Profinet, OPC |
| **Sistem operasi** | Windows modern, Linux | Windows XP/7, embedded RTOS |
| **Antivirus** | Standar | Sering tidak kompatibel |
| **Testing keamanan** | Penetration test rutin | Sangat terbatas (takut ganggu proses) |
| **Vendor** | Multi-vendor, open | Proprietary, vendor-lock-in tinggi |
| **Respons insiden** | Isolasi & remediate cepat | Hati-hati, safety first |
| **Akses remote** | VPN umum digunakan | Sangat dibatasi / dilarang |

### Implikasi Praktis untuk Security Engineer

Seorang IT security engineer yang pindah ke OT sering membuat kesalahan berikut:

❌ **Salah**: "Kita scan port semua device untuk asset inventory"
✅ **Benar**: Gunakan passive network monitoring — active scan bisa crash PLC lama

❌ **Salah**: "Kita patch semua Windows karena ada vulnerability kritis"
✅ **Benar**: Patch harus ditest di environment staging, dijadwalkan saat planned shutdown

❌ **Salah**: "Kita install EDR di semua workstation"
✅ **Benar**: Verifikasi kompatibilitas dengan vendor sistem kontrol terlebih dahulu

### Real-time vs Best-effort

Sistem OT seringkali memiliki **hard real-time requirements**:
- PLC scan cycle: 1–100 milliseconds
- Process control loop: harus deterministik
- Safety system response: < 100ms untuk TRIP action

Jaringan IT dirancang untuk **best-effort** — packet bisa terlambat atau di-retry. Di OT, keterlambatan perintah kontrol bisa berarti kecelakaan.

### Konvergensi: Dunia yang Berubah

Sebelumnya OT dan IT terpisah sepenuhnya (air-gap). Kini:
- Perusahaan butuh data OT untuk analytics & optimasi
- IIoT menghubungkan sensor ke cloud
- Remote monitoring vendor menjadi umum

Konvergensi ini membawa **manfaat bisnis** sekaligus **risiko keamanan baru** yang harus dikelola dengan hati-hati.`,

"ot-sectors": `## Sektor Industri yang Menggunakan OT

OT hadir di hampir semua sektor industri. Memahami konteks masing-masing sektor penting karena setiap industri memiliki protokol, regulasi, dan risiko yang unik.

### 1. Energi & Utilitas

**Power Generation (Pembangkit Listrik)**
- Kontrol turbin gas/uap, generator, dan sistem eksitasi
- Energy Management System (EMS) untuk grid balancing
- Sistem proteksi: relay, circuit breaker, busbar protection
- Protokol utama: IEC 61850, DNP3, IEC 60870-5-104

**Transmisi & Distribusi**
- SCADA untuk monitoring substation tersebar
- Automatic Generation Control (AGC)
- Distribution Automation (DA) dengan smart grid
- NERC CIP compliance (Amerika) / regulasi PLN (Indonesia)

**Renewable Energy**
- Wind farm SCADA (mengontrol yaw, pitch, brake ratusan turbin)
- Solar farm inverter monitoring
- Battery Energy Storage System (BESS) management

### 2. Oil & Gas

**Upstream (Eksplorasi & Produksi)**
- Drilling control system (mudlogging, MWD/LWD)
- Wellhead control panels
- FPSO (Floating Production) automation
- Gas lift control

**Midstream (Transportasi)**
- Pipeline SCADA — monitoring tekanan, flow, temperature ratusan km
- Compressor station control
- LACT (Lease Automatic Custody Transfer) metering

**Downstream (Refinery & Petrochemical)**
- DCS untuk crude distillation unit, cracking, blending
- SIS (Safety Instrumented System) untuk emergency shutdown
- Flare management system
- Tank farm automation (ATMS)

### 3. Manufaktur

**Discrete Manufacturing** (produk individual — mobil, elektronik)
- Robot assembly lines (KUKA, ABB, Fanuc)
- CNC machine control
- PLC-based conveyor systems
- Vision inspection systems

**Process Manufacturing** (produk bulk — kimia, makanan, farmasi)
- Batch control system (ISA-88)
- Continuous process control (DCS)
- Recipe management
- CIP (Clean-in-Place) automation

### 4. Air & Wastewater

- Pompa intake, koagulasi, filtrasi, klorinasi
- SCADA untuk distribusi air lintas kota
- Wastewater treatment (biological, chemical)
- Level monitoring reservoir dan menara air
- Regulasi ketat: kualitas air langsung memengaruhi kesehatan publik

### 5. Transportasi

**Perkeretaapian**
- Train Control Management System (TCMS)
- Interlocking (sinyal kereta)
- SCADA untuk traction power
- ETCS/ERTMS (European Train Control)

**Port & Logistik**
- Crane automation (STS, RTG crane)
- Terminal Operating System
- Conveyor belt & sorting system

### 6. Bangunan & Infrastruktur (BAS/BMS)

- HVAC control (gedung bertingkat, data center)
- Lift & escalator control
- Fire alarm & suppression system
- Access control terintegrasi
- Protokol utama: BACnet, LonWorks, Modbus

### Regulasi per Sektor

| Sektor | Regulasi/Standar Utama |
|--------|------------------------|
| Energi (AS) | NERC CIP |
| Energi (EU) | NIS2 Directive |
| Nuklir | IEC 62645, IAEA NSS |
| Oil & Gas | IEC 61511, API 1164 |
| Umum | IEC 62443, NIST SP 800-82 |
| Farmasi | FDA 21 CFR Part 11, GAMP 5 |`,

"ot-importance": `## Mengapa OT Penting bagi Perusahaan Besar

### Nilai Ekonomi yang Sangat Besar

OT bukan sekedar "kontrol mesin" — ini adalah tulang punggung operasional perusahaan industri. Kegagalan OT berarti kegagalan bisnis:

**Biaya downtime yang riil:**
- Pabrik otomotif: **$22.000–$50.000 per menit** downtime lini produksi
- Kilang minyak: **$1–5 juta per hari** unplanned shutdown
- Data center (cooling failure): potensi kerusakan hardware miliaran rupiah
- Power plant: denda regulasi + kompensasi pelanggan

### Keselamatan Manusia (Safety)

Ini yang membedakan OT dari semua domain IT lainnya:

> **Kegagalan OT bisa membunuh orang.**

Contoh nyata:
- **Texas City Refinery (2005)**: kegagalan level indicator → ledakan → 15 orang meninggal
- **Piper Alpha (1988)**: kegagalan permit-to-work system + OT → 167 orang meninggal
- **Bhopal (1984)**: kegagalan sistem pengaman → kebocoran gas → 15.000+ korban jiwa

Itulah mengapa OT engineer selalu didorong untuk **"Safety First"** bukan **"Security First"**.

### Infrastruktur Kritis Nasional

OT mengoperasikan apa yang disebut **Critical Infrastructure** — infrastruktur yang jika gagal akan berdampak pada keamanan nasional atau kehidupan masyarakat luas.

Di Indonesia, sektor infrastruktur kritis mencakup:
- Pembangkit & distribusi listrik (PLN)
- Pengolahan & distribusi air bersih (PDAM)
- Refinery & distribusi BBM (Pertamina)
- Telekomunikasi
- Transportasi (KAI, Bandara)

**Konsekuensi serangan siber pada OT:**
- Colonial Pipeline (2021): 17 negara bagian AS kekurangan bensin 5 hari
- Ukraine Power Grid (2015): 230.000 rumah blackout
- Oldsmar Water (2021): hampir meracuni air minum kota Florida

### Transformasi Digital & OT

Perusahaan besar saat ini menginvestasikan miliaran untuk **Industri 4.0**:

\`\`\`
OT Data → Edge Computing → Cloud Analytics → AI/ML Optimization
   ↓
Predictive Maintenance (hemat 30-40% biaya maintenance)
Process Optimization (hemat 5-15% konsumsi energi)
Quality Control otomatis (reduce defect rate)
\`\`\`

Semua inisiatif ini bergantung pada **integritas dan ketersediaan data OT**.

### Talent Gap yang Besar

Ada shortage besar profesional yang memahami keduanya:

| Profil | Kebutuhan Industri |
|--------|--------------------|
| OT Security Engineer | Sangat tinggi, supply sangat terbatas |
| ICS/SCADA Engineer | Tinggi, banyak senior engineer akan pensiun |
| OT/IT Integration Architect | Tinggi, domain baru |
| Digital Twin Engineer | Meningkat pesat |

> **Rata-rata gaji OT Security Engineer** di perusahaan multinasional: $80.000–$150.000/tahun (global) atau setara Rp 150–400 juta/tahun di Indonesia untuk perusahaan energi besar.

### Bottom Line untuk Anda

Dengan mempelajari OT:
1. Anda masuk ke domain dengan **kompetitor yang sangat sedikit**
2. Anda relevan di **era digitalisasi industri**
3. Anda bekerja pada sistem yang **benar-benar penting** bagi masyarakat
4. Anda memiliki **nilai tambah unik** yang tidak dimiliki IT engineer biasa`,

// MODULE 1-2: Industrial Process Basics
"process-types": `## Continuous, Batch, dan Discrete Process

Sebelum memahami cara kerja PLC dan SCADA, kita harus memahami *apa yang mereka kontrol* — jenis-jenis proses industri. Ada tiga kategori utama.

### 1. Continuous Process (Proses Kontinu)

Proses yang **berjalan terus-menerus tanpa henti**, menghasilkan output yang mengalir (fluida, gas, listrik).

**Karakteristik:**
- Input dan output mengalir terus-menerus
- Tidak ada "produk individual" yang diskrit
- Shutdown = kerugian besar atau bahaya
- Kontrol menggunakan feedback loop (PID)

**Contoh industri:**
- Kilang minyak (crude oil → bensin, diesel, LPG mengalir terus)
- Pembangkit listrik (uap → turbin → listrik)
- Pabrik kertas (pulp → kertas mengalir di mesin)
- Pabrik semen (raw material → klinker → semen)
- Pabrik kimia (ethylene cracking, ammonia synthesis)

**Sistem kontrol:** DCS (Distributed Control System) paling umum karena mampu menangani ribuan loop kontrol simultan.

---

### 2. Batch Process (Proses Batch)

Proses yang memproduksi **sejumlah tertentu produk dalam satu "batch"**, kemudian dibersihkan/reset sebelum batch berikutnya.

**Karakteristik:**
- Ada awal dan akhir yang jelas per batch
- Recipe-driven (mengikuti resep/formula)
- Traceability penting (batch ID, lot number)
- Fleksibel untuk multi-produk

**Contoh industri:**
- Pabrik farmasi (obat-obatan — satu batch = ribuan tablet)
- Pabrik makanan (saus, minuman, roti)
- Pabrik cat dan coating
- Pengolahan air (satu siklus koagulasi)
- Bioreaktor (fermentasi bir, antibiotik)

**Standar kontrol:** ISA-88 (ANSI/ISA-88) mendefinisikan model batch control yang banyak digunakan industri farmasi dan makanan.

**Struktur ISA-88:**
\`\`\`
Procedure (seluruh proses)
  └── Unit Procedure (per equipment)
        └── Operation (tahap: isi, panaskan, aduk, kuras)
              └── Phase (langkah atomik: buka valve V-101)
\`\`\`

---

### 3. Discrete Manufacturing (Manufaktur Diskrit)

Proses yang menghasilkan **produk individual yang dapat dihitung** — unit demi unit.

**Karakteristik:**
- Produk memiliki identitas unik
- Dapat dihentikan dan dilanjutkan dengan mudah
- Kecepatan line (unit per menit/jam) adalah KPI utama
- Kompleksitas: bisa ribuan komponen per produk

**Contoh industri:**
- Pabrik otomotif (satu mobil = satu unit)
- Elektronik (PCB assembly, chip packaging)
- Aerospace (satu pesawat = satu unit)
- Pabrik botol, kemasan
- Manufaktur alat berat

**Sistem kontrol:** PLC sangat dominan karena cocok untuk logika sequential dan timing presisi.

---

### Perbandingan Ringkas

| Aspek | Continuous | Batch | Discrete |
|-------|-----------|-------|---------|
| **Output** | Aliran kontinu | Lot tertentu | Unit individual |
| **Shutdown** | Sangat mahal | Terencana per batch | Relatif mudah |
| **Kontrol utama** | PID loops | Recipe sequencing | Sequential logic |
| **Sistem umum** | DCS | DCS + Batch mgmt | PLC |
| **KPI** | Throughput, yield | Batch time, yield | OEE, cycle time |
| **Contoh** | Kilang, power plant | Farmasi, food | Otomotif, elektronik |

### Mixed Process

Banyak fasilitas industri menggabungkan ketiganya. Misalnya pabrik minuman:
- **Batch**: pembuatan sirup konsentrat
- **Continuous**: filling line (botol terus mengalir)
- **Discrete**: packaging (per karton)`,

"sensors-transducers": `## Sensor & Transducer: Suhu, Tekanan, Flow

Sensor adalah "mata dan telinga" sistem OT — tanpa data dari lapangan, tidak ada kontrol yang bisa dilakukan. Memahami sensor adalah dasar untuk memahami seluruh sistem kontrol.

### Perbedaan Sensor vs Transducer

- **Sensor**: mendeteksi besaran fisik
- **Transducer**: mengkonversi besaran fisik menjadi sinyal listrik
- **Transmitter**: menguatkan & mengkondisi sinyal untuk transmisi jarak jauh

Dalam praktik sehari-hari, ketiga istilah ini sering digunakan bergantian.

---

### Sinyal Output Standar Industri

Sebelum membahas jenis sensor, pahami dahulu sinyal standar:

| Sinyal | Range | Kegunaan |
|--------|-------|---------|
| **4–20 mA** | 4mA=0%, 20mA=100% | Paling umum, tahan noise, deteksi kabel putus (0mA=fault) |
| **0–10 VDC** | 0V=0%, 10V=100% | Jarak pendek, rentan noise |
| **0–5 VDC** | 0V=0%, 5V=100% | Umum di sensor modern |
| **HART** | Digital overlay di 4-20mA | Smart instrument, diagnostik |
| **Digital/Fieldbus** | Profibus, FOUNDATION Fieldbus | Sensor cerdas, komunikasi dua arah |

> **Kenapa 4mA dan bukan 0mA sebagai titik nol?** Karena 0mA = kabel putus/fault. Dengan minimum 4mA, sistem dapat membedakan "nilai nol" dan "sensor mati".

---

### Sensor Suhu (Temperature)

**Thermocouple (TC)**
- Prinsip: Seebeck effect — dua logam berbeda menghasilkan tegangan saat dipanaskan
- Range: −200°C hingga +1750°C (tergantung tipe)
- Tipe umum: K (paling populer), J, T, E, S, R, B
- Output: milivolt (butuh cold junction compensation)
- Keunggulan: murah, range luas, tahan keras

**RTD (Resistance Temperature Detector)**
- Prinsip: resistansi logam berubah sesuai suhu
- Tipe paling umum: **PT100** (100 Ω pada 0°C), PT1000
- Range: −200°C hingga +850°C
- Akurasi lebih baik dari TC, lebih stabil
- Keunggulan: akurasi tinggi, repeatability baik

**Perbedaan TC vs RTD:**
\`\`\`
TC  → lebih murah, range lebih luas, respons lebih cepat
RTD → lebih akurat, lebih stabil, lebih mahal
\`\`\`

---

### Sensor Tekanan (Pressure)

**Tipe pengukuran:**
- **Gauge pressure**: relatif terhadap atmosfer (bar g, psi g)
- **Absolute pressure**: relatif terhadap vacuum (bar a, psi a)
- **Differential pressure (DP)**: selisih dua titik tekanan

**Teknologi utama:**
- **Piezoresistive**: paling umum, membrane berubah resistansi saat ditekan
- **Capacitive**: akurat untuk tekanan rendah
- **Piezoelectric**: untuk tekanan dinamis/impuls

**Aplikasi DP Transmitter:**
DP transmitter sangat serbaguna — selain mengukur tekanan, digunakan untuk:
- **Flow measurement** (via orifice plate, venturi)
- **Level measurement** (via hydrostatic head)
- **Filter monitoring** (DP tinggi = filter kotor)

---

### Sensor Flow (Laju Alir)

| Tipe | Prinsip | Aplikasi |
|------|---------|---------|
| **Orifice Plate** | DP across restriction | Paling umum, murah, gas & cair |
| **Vortex** | Vortex shedding frequency | Steam, gas, cair bersih |
| **Electromagnetic** | Faraday's law | Cairan konduktif (air, slurry) |
| **Coriolis** | Coriolis effect | Akurasi sangat tinggi, mass flow |
| **Ultrasonic** | Transit time / Doppler | Non-invasive, clean liquid |
| **Turbine** | Rotor speed | Cair bersih, viscositas rendah |

---

### Sensor Level (Ketinggian)

- **Differential Pressure (DP)**: paling umum untuk tangki tertutup
- **Radar (guided/non-contact)**: akurasi tinggi, tidak terpengaruh foam/vapor
- **Ultrasonic**: non-contact, untuk tangki terbuka
- **Float**: sederhana, untuk on/off level switch
- **Capacitance**: untuk powder, granular, cairan

---

### P&ID — Cara Membaca Diagram Instrumen

Di industri, sensor digambarkan dalam **P&ID (Piping & Instrumentation Diagram)**:

\`\`\`
FT-101  = Flow Transmitter tag 101
PT-201  = Pressure Transmitter tag 201
TT-301  = Temperature Transmitter tag 301
LT-401  = Level Transmitter tag 401
AT-501  = Analyzer Transmitter tag 501
\`\`\`

Format tag: **[Measured Variable][Function]-[Loop Number]**`,

"actuators": `## Aktuator: Valve, Motor, Drive

Jika sensor adalah "indra" sistem OT, maka **aktuator adalah "otot"** — komponen yang mengeksekusi perintah kontrol dan mengubah dunia fisik.

### Kategori Aktuator

1. **Control Valves** — mengatur aliran fluida
2. **On/Off Valves** — buka/tutup penuh (block valve)
3. **Electric Motors** — menggerakkan pompa, kompresor, konveyor
4. **Variable Frequency Drive (VFD)** — mengatur kecepatan motor
5. **Actuated Dampers** — mengatur aliran udara/gas di duct

---

### Control Valve

Control valve adalah komponen paling kritis di proses kontinu. Fungsinya mengatur **laju alir** berdasarkan sinyal dari controller.

**Komponen utama:**
\`\`\`
Signal input (4-20mA) → Positioner → Actuator (pneumatic/electric)
                                              ↓
                                      Valve body (trim bergerak)
                                              ↓
                               Flow output (0-100% terkontrol)
\`\`\`

**Tipe aktuator valve:**
- **Pneumatic** (paling umum): udara tekan menggerakkan diafragma/piston
  - Fail-safe: Spring-to-open (SO) atau Spring-to-close (SC)
  - Butuh compressed air supply (instrument air)
- **Electric motor**: untuk valve besar atau lokasi tanpa udara tekan
- **Hydraulic**: untuk torsi sangat tinggi (valve besar pipeline)

**Karakteristik aliran valve:**
- **Linear**: perubahan Cv proporsional dengan travel
- **Equal percentage**: perubahan Cv proporsional dengan Cv saat itu (paling umum di proses)
- **Quick opening**: digunakan untuk on/off cepat

**Fail-safe position** sangat penting di safety design:
- Fail-open (FO): valve buka saat kehilangan sinyal/udara
- Fail-close (FC): valve tutup saat kehilangan sinyal/udara
- Fail-last (FL): tetap di posisi terakhir

---

### Motor Listrik

Motor adalah aktuator paling umum di industri — menggerakkan pompa, kompresor, fan, konveyor, mixer.

**Tipe utama:**
| Tipe | Karakteristik | Aplikasi Umum |
|------|--------------|---------------|
| **Induction Motor (AC)** | Robust, murah, low maintenance | Pompa, fan, konveyor |
| **Synchronous Motor** | Kecepatan konstan, power factor baik | Kompresor besar |
| **DC Motor** | Kontrol kecepatan mudah | Aplikasi lama, traction |
| **Servo Motor** | Presisi posisi tinggi | Robot, CNC, valve actuator |
| **Stepper Motor** | Kontrol sudut diskrit | Dosing pump, positioner |

**Proteksi motor yang umum di PLC/DCS:**
- Overload (thermal protection)
- Undervoltage / Overvoltage
- Phase loss / Phase imbalance
- Overtemperature (PTC thermistor)
- Vibration (accelerometer)

---

### Variable Frequency Drive (VFD) / Inverter

VFD adalah salah satu teknologi paling impactful di dunia OT modern. Fungsi: mengontrol **kecepatan motor AC** dengan mengubah frekuensi listrik.

**Prinsip kerja:**
\`\`\`
AC Grid (50Hz) → Rectifier → DC Bus → Inverter (IGBT) → Motor (0–100Hz)
                                                  ↑
                                    PLC signal (0-10V / 4-20mA / Profibus)
\`\`\`

**Mengapa VFD sangat penting:**

Hukum Afinitas untuk pompa/fan:
- Flow ∝ Speed (N)
- Pressure ∝ N²
- **Power ∝ N³**

Artinya: mengurangi kecepatan pompa **20% saja** menghemat **49% energi!**

**Aplikasi umum VFD:**
- Pompa air (variable flow demand)
- Fan/blower HVAC (modulasi sesuai beban)
- Konveyor (start/stop smooth, anti-jolt)
- Centrifuge (ramp up/down terkontrol)
- Kompresor (kapasitas modulation)

---

### Signal Output dari PLC/DCS ke Aktuator

| Output Type | Range | Digunakan untuk |
|-------------|-------|-----------------|
| **Analog 4–20mA** | Kontinu | Control valve, VFD setpoint |
| **Digital (DO) 24VDC** | ON/OFF | Solenoid valve, motor starter |
| **Relay output** | ON/OFF, contact | Kontaktor motor, alarm |
| **Pulse output** | Frekuensi variabel | Stepper motor, dosing pump |
| **Fieldbus** | Digital | Smart valve positioner, intelligent drive |`,

"pid-control": `## Closed-loop Control & Konsep PID

PID controller adalah jantung dari hampir semua sistem kontrol proses. Memahami PID adalah fondasi untuk memahami bagaimana DCS dan PLC menjaga proses pada setpoint yang diinginkan.

### Open-loop vs Closed-loop Control

**Open-loop (tanpa feedback):**
\`\`\`
Setpoint → Controller → Actuator → Process → Output
(tidak ada koreksi otomatis jika ada gangguan)
\`\`\`
Contoh: oven dengan timer — tidak peduli apakah makanan sudah matang atau belum.

**Closed-loop (dengan feedback):**
\`\`\`
Setpoint → [+] → Controller → Actuator → Process → Output
           [-]                                          ↑
           └──────── Sensor (measurement) ─────────────┘
(controller terus mengoreksi berdasarkan selisih setpoint vs aktual)
\`\`\`

### Error, Setpoint, dan Process Variable

\`\`\`
e(t) = SP - PV

SP  = Setpoint (nilai yang diinginkan, misal suhu 80°C)
PV  = Process Variable (nilai aktual dari sensor)
e(t)= Error (selisih yang harus diminimalkan controller)
MV  = Manipulated Variable (output ke aktuator, 0-100%)
\`\`\`

### PID: Tiga Aksi Kontrol

**P — Proportional (Proporsional)**

Output = Kp × e(t)

- Respons **langsung proporsional** terhadap error saat ini
- Kp besar = respons cepat tapi cenderung overshoot dan osilasi
- Kp kecil = respons lambat tapi stabil
- Masalah: **offset steady-state** — tidak bisa eliminasi error permanen

**I — Integral (Integral)**

Output = Ki × ∫e(t)dt

- Menjumlahkan error dari waktu ke waktu
- Fungsi: **eliminasi steady-state error** (mengejar setpoint hingga tepat)
- Ki besar = eliminasi cepat tapi bisa windup dan osilasi
- **Integral windup**: masalah saat output saturasi — harus ada anti-windup

**D — Derivative (Diferensial)**

Output = Kd × de(t)/dt

- Bereaksi terhadap **laju perubahan** error
- Fungsi: **meredam overshoot**, prediktif
- Kd besar = redam kuat tapi sangat sensitif terhadap noise sensor
- Sering dinonaktifkan di proses bising (kimia, flow)

**Output PID total:**
\`\`\`
MV(t) = Kp·e(t) + Ki·∫e(t)dt + Kd·de(t)/dt
\`\`\`

### Tuning PID

Proses menentukan nilai Kp, Ki, Kd yang optimal disebut **PID tuning**.

**Metode Ziegler-Nichols (klasik):**
1. Set Ki = 0, Kd = 0
2. Naikkan Kp hingga osilasi berkelanjutan → catat Ku (ultimate gain) dan Tu (period)
3. Hitung: Kp = 0.6·Ku, Ti = Tu/2, Td = Tu/8

**Metode modern:** Auto-tuning di DCS/PLC modern sudah built-in.

### Contoh Aplikasi PID di Industri

**Temperature Control (TIC):**
\`\`\`
TT-101 (sensor suhu) → TIC-101 (PID controller) → TV-101 (control valve steam)
SP: 80°C
PV: 75°C → error = +5°C → valve steam dibuka lebih
PV: 82°C → error = -2°C → valve steam dikurangi
\`\`\`

**Level Control (LIC):**
\`\`\`
LT-201 (level transmitter) → LIC-201 → LV-201 (outlet valve)
SP: 60%
PV: 70% (terlalu tinggi) → outlet valve dibuka lebih lebar
\`\`\`

### Cascade Control

Untuk proses yang kompleks, digunakan **cascade control** — dua PID loop bersarang:

\`\`\`
Primary loop (outer): Temperature → setpoint untuk flow
Secondary loop (inner): Flow → kontrol valve langsung
\`\`\`

Loop inner (flow) lebih cepat dan kompensasi gangguan sebelum memengaruhi temperatur.

### P, PI, PD, PID — Kapan Digunakan?

| Konfigurasi | Kapan Digunakan |
|-------------|----------------|
| **P only** | Simple processes, offset tidak masalah |
| **PI** | Paling umum — eliminasi offset, cukup untuk kebanyakan proses |
| **PD** | Proses dengan dead time, perlu respons cepat |
| **PID** | Proses lambat dengan dead time, butuh akurasi tinggi |`,

// MODULE 1-3: Core OT Components
"plc-anatomy": `## PLC: Anatomi, Scan Cycle, I/O Module

Programmable Logic Controller (PLC) adalah komputer industri yang menjadi fondasi otomasi modern. Memahami arsitektur internalnya penting untuk engineer OT di semua level.

### Sejarah Singkat

PLC pertama, **Modicon 084**, dikembangkan oleh Dick Morley pada 1968 untuk menggantikan panel relay yang rumit di pabrik General Motors. Inovasi utamanya: logika kontrol bisa diprogram dan diubah tanpa rewiring hardware.

### Arsitektur Hardware PLC

\`\`\`
┌─────────────────────────────────────────────────────┐
│                      PLC Rack                       │
├──────────┬───────────┬──────────┬───────────────────┤
│  Power   │    CPU    │  Comm    │   I/O Modules     │
│  Supply  │  Module   │  Module  │ DI DO AI AO ...   │
└──────────┴───────────┴──────────┴───────────────────┘
\`\`\`

**1. Power Supply Module**
- Mengkonversi AC 230V → DC 24V atau DC 5V untuk internal PLC
- Beberapa sistem menggunakan redundant power supply (1+1)

**2. CPU (Central Processing Unit)**
- Menjalankan program ladder/ST/FBD
- Memory: Program memory, Data memory, Retentive memory
- Processor: dari 8-bit lama hingga 32-bit modern
- Real-time clock (RTC) untuk timestamp

**3. Communication Module**
- Ethernet (Modbus TCP, EtherNet/IP, Profinet)
- Serial (Modbus RTU, RS-232, RS-485)
- Fieldbus (Profibus DP, FOUNDATION Fieldbus)
- OPC UA Server built-in (PLC modern)

**4. I/O Modules — Jenis dan Fungsi**

| Modul | Singkatan | Fungsi | Contoh |
|-------|-----------|--------|--------|
| Digital Input | DI | Baca status ON/OFF | Pushbutton, limit switch, proximity sensor |
| Digital Output | DO | Keluarkan ON/OFF | Relay, solenoid valve, lampu indikator |
| Analog Input | AI | Baca sinyal 4-20mA / 0-10V | Transmitter suhu, tekanan, flow |
| Analog Output | AO | Kirim 4-20mA / 0-10V | Control valve positioner, VFD setpoint |
| Pulse Input | | Hitung pulsa frekuensi tinggi | Encoder, flowmeter turbine |
| RTD/TC Input | | Langsung baca sensor suhu | PT100, Thermocouple |

---

### Scan Cycle PLC

Ini adalah konsep paling fundamental yang membedakan PLC dari komputer biasa. PLC bekerja dalam **siklus berulang** (scan cycle):

\`\`\`
┌─────────────────────────────────────────────────────────┐
│                    PLC Scan Cycle                       │
│                                                         │
│  1. READ INPUT ──→ 2. EXECUTE PROGRAM ──→ 3. WRITE OUTPUT│
│         ↑                                        │       │
│         └────────────────────────────────────────┘       │
│                    (berulang terus)                      │
└─────────────────────────────────────────────────────────┘
\`\`\`

**Step 1: READ INPUT IMAGE**
- PLC membaca semua status input (DI, AI) dan menyimpan ke **input image table**
- Nilai ini "frozen" selama satu scan cycle

**Step 2: EXECUTE USER PROGRAM**
- CPU mengeksekusi program dari rung pertama hingga terakhir
- Menggunakan nilai dari input image, menulis ke **output image table**
- Durasi tergantung ukuran program

**Step 3: WRITE OUTPUT IMAGE**
- Nilai output image dikirim ke modul fisik (DO, AO)
- Aktuator diupdate serentak di akhir scan

**Step 4: INTERNAL HOUSEKEEPING**
- Diagnostics, komunikasi background, watchdog timer reset

**Scan Time Typical:**
- Simple PLC: 1–10 ms per scan
- Complex PLC dengan banyak I/O: 10–100 ms
- Safety PLC (SIL): bisa lebih cepat karena deterministic requirements

> **Implikasi keamanan:** Jika scan time terlalu lama (karena program terlalu besar atau komunikasi overload), PLC bisa trigger **watchdog timeout** dan masuk ke safe state. Inilah yang dieksploitasi beberapa malware OT.

---

### Vendor PLC Utama

| Vendor | Seri Populer | Software |
|--------|-------------|---------|
| **Siemens** | S7-1200, S7-1500, S7-300/400 | TIA Portal |
| **Allen-Bradley (Rockwell)** | ControlLogix, CompactLogix, MicroLogix | Studio 5000 |
| **Schneider Electric** | Modicon M340, M580, Premium | Unity Pro / EcoStruxure |
| **Mitsubishi** | MELSEC iQ-R, Q, F | GX Works |
| **Omron** | NX, NJ, CJ2 | Sysmac Studio |
| **Beckhoff** | CX series | TwinCAT |
| **Open Source** | OpenPLC (simulasi/edukasi) | OpenPLC Runtime |`,

"rtu-vs-plc": `## RTU vs PLC: Kapan Menggunakan Mana

RTU dan PLC sering membingungkan karena keduanya adalah komputer industri yang melakukan kontrol dan komunikasi. Namun keduanya dirancang untuk use case yang berbeda.

### RTU (Remote Terminal Unit)

RTU dirancang khusus untuk **monitoring dan kontrol aset yang tersebar secara geografis** — pipeline ratusan kilometer, substation listrik yang jauh, sumur minyak terpencil.

**Karakteristik RTU:**
- **Dirancang untuk komunikasi jarak jauh** (serial, radio, satellite, cellular)
- Protokol bawaan: DNP3, IEC 60870-5-101/104, Modbus (khusus SCADA)
- Konsumsi daya sangat rendah (bisa battery/solar powered)
- Tahan kondisi ekstrem: -40°C hingga +70°C operating temp
- Built-in data logging dengan timestamp
- Kemampuan operasi **standalone** (tanpa koneksi ke master)

**Kapan pakai RTU:**
- Monitoring stasiun pompa pipeline di lokasi terpencil
- Substation SCADA (remote breaker control)
- Wellhead monitoring (sumur minyak/gas)
- Water level monitoring reservoar terpencil
- Environmental monitoring (cuaca, banjir)

### PLC (Programmable Logic Controller)

PLC dirancang untuk **kontrol proses lokal** dengan logika yang kompleks, kecepatan tinggi, dan integrasi I/O yang kaya.

**Karakteristik PLC:**
- **Scan cycle cepat**: 1–100ms (deterministic)
- Ekosistem I/O modul yang kaya dan fleksibel
- Bahasa pemrograman lengkap: IEC 61131-3 (LD, FBD, ST, SFC, IL)
- Cocok untuk logika sequential yang kompleks
- Umumnya dipasang di panel kontrol dekat proses
- Komunikasi fieldbus ke instrumen (Profibus, EtherNet/IP)

**Kapan pakai PLC:**
- Lini produksi manufaktur
- Sistem kontrol kompressor/pompa lokal
- Robot cell controller
- Conveyor dan material handling
- Packaging machine

### Perbandingan Head-to-Head

| Aspek | RTU | PLC |
|-------|-----|-----|
| **Lokasi** | Remote, tersebar | Lokal, panel kontrol |
| **Komunikasi** | SCADA protocol (DNP3, IEC 104) | Fieldbus, industrial Ethernet |
| **Daya** | Ultra-low (solar/battery OK) | Butuh power supply stabil |
| **I/O** | Terbatas, generik | Banyak tipe, modular |
| **Bahasa program** | Terbatas | IEC 61131-3 lengkap |
| **Scan time** | Lebih lambat (OK untuk aset remote) | Cepat, deterministik |
| **Harga** | Lebih mahal per unit | Lebih murah per unit |
| **Logging** | Built-in (penting saat koneksi putus) | Butuh modul tambahan |
| **Standar komunikasi** | DNP3, IEC 104 | Modbus, EtherNet/IP, Profinet |

### Tren Modern: RTU Berfitur PLC

Garis antara RTU dan PLC semakin blur. Vendor modern menawarkan perangkat hybrid:
- **Siemens SICAM RTU**: RTU dengan kemampuan IEC 61131 programming
- **GE/Emerson ROC800**: RTU untuk oil & gas dengan logic capability
- **ABB RTU560**: power sector RTU dengan IEC 61850

### Diagram Arsitektur Umum

\`\`\`
SCADA Master (Control Center)
         │
    [WAN/Radio]
    /    |    \\
RTU-1  RTU-2  RTU-3     ← monitoring remote assets
(sumur) (pump) (valve)

PLC-A → PLC-B → PLC-C   ← local process control
(mixer) (filler)(capper)   dalam satu fasilitas
         │
      [Ethernet]
         │
    DCS / SCADA Local
\`\`\``,

"hmi": `## HMI: Perspektif Operator & Alarm Management

HMI (Human-Machine Interface) adalah jendela utama operator untuk melihat dan mengontrol proses industri. Desain HMI yang baik bisa menyelamatkan nyawa; desain yang buruk bisa menyebabkan kecelakaan.

### Apa itu HMI?

HMI adalah antarmuka visual yang menampilkan **status real-time proses industri** dan memungkinkan operator untuk berinteraksi dengan sistem kontrol.

**Evolusi HMI:**
\`\`\`
1960s: Panel fisik dengan lampu, meter, dan switch analog
1980s: Video Display Unit (VDU) berbasis karakter
1990s: Graphical HMI (Windows-based, SCADA graphics)
2000s: Web-based HMI, thin client
2010s: Mobile HMI, tablet, responsive
Kini:  AR/VR overlay, AI-assisted anomaly detection
\`\`\`

### Komponen HMI Tipikal

**1. Process Graphics (Mimics)**
Tampilan visual yang merepresentasikan proses secara grafis — pipa, tangki, valve, pompa dalam bentuk skematik yang mudah dipahami operator.

**Prinsip desain grafis yang baik:**
- Gunakan warna secara konsisten dan bermakna (standar ISA-101)
- Latar belakang abu-abu untuk mengurangi kelelahan mata
- Highlight hanya ketika ada kondisi abnormal
- Hindari terlalu banyak animasi dan warna terang (cognitive overload)

**2. Trending (Historian View)**
- Tampilan grafik nilai tag dari waktu ke waktu
- Operator bisa komparasi kondisi sekarang vs historical
- Tools: zoom, annotation, export data

**3. Alarm Management**

Ini adalah fungsi **paling kritis dan paling sering dikelola dengan buruk** di HMI industri.

### Alarm Management — ISA-18.2

Standar ISA-18.2 adalah panduan utama untuk alarm management di industri proses. Latar belakangnya: banyak kecelakaan industri (Three Mile Island, Texas City) melibatkan **alarm flood** yang membuat operator kewalahan.

**Hirarki Alarm (Priority):**
| Priority | Respons yang dibutuhkan | Contoh |
|----------|------------------------|--------|
| **Critical** | Segera, dalam detik | High-high level (overflow imminent) |
| **High** | Cepat, dalam menit | High temperature |
| **Medium** | Dalam beberapa menit | Low flow |
| **Low** | Segera saat sempat | Routine advisory |

**Alarm Flood:**
Kondisi di mana puluhan hingga ratusan alarm aktif bersamaan, sehingga operator tidak bisa memproses informasi. Solusi:
- **Alarm rationalization**: setiap alarm harus punya cause, consequence, action
- **Alarm suppression**: nonaktifkan alarm yang tidak relevan dalam kondisi tertentu
- **Alarm shelving**: temporary disable selama maintenance
- **State-based alarming**: alarm berbeda tergantung mode operasi

**Metrik kinerja alarm (ISA-18.2):**
- Target: < 1 alarm per 10 menit per operator (steady state)
- Acceptable: < 6 alarm per 10 menit
- Overloaded: > 10 alarm per 10 menit

**4. Faceplates**
Pop-up detail untuk satu instrument/controller:
- Nilai PV, SP, MV saat ini
- Mode: Auto/Manual/Cascade
- Alarm setpoints
- Trend mini

**5. Event Log**
Rekam semua aksi operator, alarm, dan perubahan nilai — penting untuk audit dan investigasi insiden.

### Standar HMI: ISA-101

ISA-101 (2015) adalah standar komprehensif untuk HMI design philosophy:
- **High Performance HMI**: gunakan grayscale, minimal warna, data density tinggi
- **Situational awareness**: operator harus langsung tahu status abnormal
- **Consistency**: semua display menggunakan konvensi yang sama

### Keamanan HMI

HMI sering menjadi attack surface karena:
- Sering menjalankan Windows dengan akses luas ke jaringan OT
- Butuh akses ke banyak PLC/DCS
- Operator butuh internet atau email (risiko phishing)
- Legacy software yang tidak ter-patch

**Kontrol keamanan HMI:**
- Dedicated workstation (jangan dual-use)
- Whitelist aplikasi
- Disable USB port
- Network segmentation (HMI hanya akses ke sistem yang diperlukan)
- Screen lock otomatis`,

"scada": `## SCADA System Architecture

SCADA (Supervisory Control and Data Acquisition) adalah sistem yang memungkinkan monitoring dan kontrol terpusat atas proses yang tersebar secara geografis. Ini adalah salah satu teknologi OT paling fundamental.

### Definisi dan Fungsi

SCADA bukan satu perangkat — ini adalah **arsitektur sistem** yang terdiri dari beberapa komponen yang bekerja bersama untuk:
1. **Data Acquisition**: mengumpulkan data dari field device (sensor, RTU, PLC)
2. **Data Processing**: mengolah dan menyimpan data
3. **Supervisory Control**: memungkinkan operator mengirim perintah ke field
4. **Visualization**: menampilkan status proses secara real-time
5. **Alarming**: memberitahu operator kondisi abnormal
6. **Historical data**: menyimpan data untuk analisis

### Arsitektur SCADA Klasik

\`\`\`
[Field Level]
Sensor → RTU/PLC → (komunikasi serial/radio/fiber)
                          ↓
[Communication Network]
          WAN / Leased Line / Radio / MPLS
                          ↓
[Control Center]
┌─────────────────────────────────────────────┐
│  SCADA Master Station                        │
│  ┌──────────────┐  ┌──────────────────────┐ │
│  │ Front-End    │  │   SCADA Server       │ │
│  │ Processor    │  │   (Database, Engine) │ │
│  │ (FEP/Comm    │  │                      │ │
│  │  Server)     │  │                      │ │
│  └──────────────┘  └──────────────────────┘ │
│  ┌──────────────────────────────────────────┐│
│  │      Operator Workstations (HMI)         ││
│  └──────────────────────────────────────────┘│
│  ┌──────────────┐  ┌──────────────┐          │
│  │  Historian   │  │  Engineer    │          │
│  │  Server      │  │  Workstation │          │
│  └──────────────┘  └──────────────┘          │
└─────────────────────────────────────────────┘
\`\`\`

### Komponen SCADA

**1. Field Devices (RTU/PLC)**
- Mengumpulkan data sensor secara lokal
- Melakukan kontrol lokal tanpa SCADA (autonomous fallback)
- Mengirim data ke master station secara periodik atau event-triggered

**2. Communication Infrastructure**
Berbagai media komunikasi digunakan sesuai kebutuhan:

| Media | Bandwidth | Latency | Keunggulan |
|-------|-----------|---------|-----------|
| Fiber Optic | Tinggi | Rendah | Bandwidth besar, immune interference |
| Leased Line (E1/T1) | Sedang | Rendah | Dedicated, reliability tinggi |
| Radio (VHF/UHF) | Rendah | Sedang | Untuk lokasi terpencil |
| MPLS | Tinggi | Rendah | WAN enterprise |
| Cellular (4G/5G) | Tinggi | Sedang | Flexible, tapi tergantung operator |
| Satellite | Rendah | Tinggi | Last resort, very remote |

**3. SCADA Master Station**
- **Front-End Processor (FEP)**: menangani komunikasi dengan banyak RTU, protocol conversion
- **SCADA Engine**: database real-time, alarm processing, event logging
- **Historian**: long-term data storage (time-series database)

**4. Human-Machine Interface (HMI)**
Sudah dibahas di lesson sebelumnya — layar visualisasi untuk operator.

### SCADA Software Populer

| Vendor | Produk | Pasar Utama |
|--------|--------|-------------|
| **Wonderware (AVEVA)** | InTouch, System Platform | Manufaktur, Oil & Gas |
| **Inductive Automation** | Ignition | Modern, web-based, banyak sektor |
| **Siemens** | WinCC, PCS 7 | Otomasi pabrik |
| **Schneider Electric** | Citect SCADA, EcoStruxure | Energi, industri |
| **GE (Emerson)** | iFIX, CIMPLICITY | Manufaktur |
| **OSIsoft (AVEVA)** | PI System | Historian khusus, oil & gas |

### SCADA untuk Berbagai Sektor

**Water SCADA:**
- Monitoring level reservoir, tekanan pipa distribusi
- Control pompa booster secara otomatis
- Leak detection dari pola flow anomali
- Kualitas air: chlorine residual, turbidity, pH

**Power Utility SCADA (EMS/DMS):**
- Energy Management System (EMS): transmission grid
- Distribution Management System (DMS): distribution
- SCADA substation (RTU di setiap substation)
- State estimation, load flow, fault location

**Pipeline SCADA:**
- Leak detection (mass balance, computational pipeline monitoring)
- Pig tracking (intelligent pig di dalam pipa)
- Batch tracking (produk berbeda dalam satu pipa)
- Emergency shutdown coordination

### Keamanan SCADA

SCADA menjadi target utama serangan OT karena:
- Terhubung ke banyak field device sekaligus
- Seringkali memiliki koneksi ke jaringan korporat
- Software legacy dengan vulnerability lama

**Prinsip keamanan SCADA:**
- Network segmentation (SCADA network ≠ Corporate network)
- Least privilege (operator tidak butuh akses admin)
- Encrypted communication (TLS untuk koneksi HMI)
- Audit logging semua aksi operator
- Regular backup konfigurasi`,

"dcs": `## DCS vs SCADA: Perbedaan dan Use Case

DCS dan SCADA sering membingungkan karena keduanya digunakan untuk kontrol proses industri skala besar. Namun filosofi desain dan domain aplikasinya berbeda secara fundamental.

### DCS (Distributed Control System)

DCS adalah sistem kontrol yang **mendistribusikan fungsi kontrol** ke beberapa controller yang terletak di dekat proses, sambil mempertahankan koordinasi terpusat dan tampilan operator yang terintegrasi.

**Filosofi DCS:** "Control is distributed, supervision is centralized"

**Karakteristik DCS:**
- Semua komponen (controller, I/O, HMI, historian) dari **satu vendor** (integrated system)
- Controller berlokasi di **field cabinet** dekat proses
- Komunikasi internal menggunakan **proprietary fieldbus** yang deterministic
- Dirancang untuk **ribuan loop kontrol** (PID) yang bekerja simultan
- **Redundancy built-in** di semua level (controller, I/O card, power supply)
- Konfigurasi (bukan pemrograman) — engineer mengkonfigurasi loop, bukan menulis kode

**Kapan DCS digunakan:**
- Kilang minyak dan petrokimia
- Pabrik kimia proses
- Pembangkit listrik (boiler, turbin kontrol)
- Pabrik pulp & kertas
- Pabrik semen
- Proses farmasi (batch besar)

**Vendor DCS utama:**
| Vendor | Sistem |
|--------|--------|
| **Emerson** | DeltaV, Ovation (power) |
| **ABB** | System 800xA |
| **Siemens** | PCS 7, SIMATIC PCS neo |
| **Honeywell** | Experion PKS, TDC 3000 |
| **Yokogawa** | CENTUM VP |
| **Schneider** | EcoStruxure Foxboro DCS |

---

### Perbandingan DCS vs SCADA

| Aspek | DCS | SCADA |
|-------|-----|-------|
| **Filosofi** | Distributed control, tight integration | Supervisory, loosely coupled |
| **Cakupan geografis** | Satu fasilitas / plant | Tersebar (km hingga ribuan km) |
| **Jumlah control loop** | Ribuan (tightly controlled) | Sedikit (supervisory) |
| **Latency kontrol** | <100ms (real-time) | Detik (acceptable) |
| **Vendor** | Single vendor (integrated) | Multi-vendor, open protocol |
| **Protokol lapangan** | Proprietary (FOUNDATION Fieldbus, Profibus PA) | Modbus, DNP3, IEC 104 |
| **Aplikasi utama** | Proses kontinu (kilang, kimia) | Infrastruktur tersebar (gas, air, listrik) |
| **Biaya** | Sangat tinggi (enterprise) | Lebih fleksibel |
| **Engineering** | Konfigurasi (vendor tool) | Programming + konfigurasi |

---

### Hybrid Approach

Banyak fasilitas modern menggunakan kombinasi:

\`\`\`
Level 4 (Enterprise): ERP, MES
Level 3.5 (SCADA): Plant-wide SCADA / Manufacturing Intelligence
Level 3 (Control): DCS untuk unit proses utama
Level 2 (Supervisory): PLC untuk utility, packaging
Level 1 (Control): Local controllers, VFD
Level 0 (Field): Sensor, aktuator
\`\`\`

Misalnya kilang minyak besar:
- **DCS** untuk unit proses (CDU, VDU, cracker)
- **PLC** untuk utility (cooling water, compressed air)
- **SIS** (Safety Instrumented System) terpisah dari DCS
- **SCADA** untuk pipeline incoming crude oil

---

### Evolusi: DCS Modern vs Traditional

DCS tradisional (1980-2000an): proprietary bus, closed architecture

DCS modern (2010an-sekarang):
- Ethernet sebagai backplane communication
- OPC UA untuk interoperabilitas
- **Virtualization**: controller software di VM (Emerson DeltaV virtual I/O)
- **Cloud connectivity**: data ke cloud analytics
- **Open process automation**: ISA-95, NOA (NAMUR Open Architecture)

> **NOA (NAMUR Open Architecture)** adalah inisiatif industri kimia Eropa untuk memisahkan M+O (Monitoring & Optimization) layer dari core DCS — memungkinkan inovasi digital tanpa mengganggu proses kontrol yang kritikal.`,

"historian": `## Historian: Time-Series Data di OT

Historian adalah database khusus yang dirancang untuk menyimpan **data time-series dari proses industri** dengan efisiensi dan kinerja tinggi. Ini adalah fondasi dari analitik operasional dan predictive maintenance.

### Kenapa Butuh Historian Khusus?

Database relasional biasa (MySQL, PostgreSQL) tidak efisien untuk data OT karena:
- **Volume**: ribuan tag, setiap tag ditulis setiap 1 detik = jutaan record per jam
- **Pattern**: setiap record selalu punya timestamp + nilai (beda dari relational data)
- **Query pattern**: hampir selalu "range query" berdasarkan waktu
- **Compression**: nilai sensor sering tidak berubah — bisa dikompresi agresif

Historian menggunakan **algoritma kompresi khusus**:
- **Swinging door compression**: hanya simpan titik ketika nilai berubah signifikan
- **Dead band**: perubahan < threshold tidak disimpan
- Rasio kompresi bisa mencapai 10:1 hingga 100:1

### Arsitektur Historian

\`\`\`
Data Sources:
PLC → OPC DA/UA → Historian Interface → Historian Server → Client
DCS → DCS API                               │
RTU → Modbus                         ┌──────┴──────┐
                                     │  Snapshot   │
                                     │  Database   │
                                     │  (real-time)│
                                     │             │
                                     │  Historical │
                                     │  Archive    │
                                     │  (long-term)│
                                     └─────────────┘
\`\`\`

### Produk Historian Utama

**OSIsoft PI System (sekarang AVEVA PI)**
- Standar de facto di Oil & Gas, Power, Chemical
- PI Data Archive: inti historian
- PI Asset Framework (PI AF): aset hierarchy & calculations
- PI Vision: web-based visualization
- PI Processbook: engineering client (legacy)
- Digunakan di 1.000+ perusahaan Fortune 500

**Other Historians:**
| Produk | Vendor | Kelebihan |
|--------|--------|-----------|
| **Ignition Historian** | Inductive Automation | Modern, SQL-compatible, murah |
| **eDNA** | InStep Software | Power utility, real-time |
| **IP21 (AVEVA)** | AVEVA | Banyak di refinery |
| **Wonderware Historian** | AVEVA | Terintegrasi dengan InTouch |
| **TimescaleDB** | Open source | SQL + time-series, modern |
| **InfluxDB** | Open source | Cloud-native, developer-friendly |

### Konsep Kunci Historian

**Tag / Point**
Identifier unik untuk satu data series. Konvensi penamaan:
\`\`\`
AREA.UNIT.EQUIPMENT.MEASUREMENT
Contoh: BOILER1.FW.PUMP101.FLOW
        UNIT5.COLUMN.T-501.TEMP_TOP
\`\`\`

**Snapshot vs Archive**
- **Snapshot**: nilai terkini setiap tag (real-time database)
- **Archive**: data historis jangka panjang (bisa bertahun-tahun)

**Interpolation**
Ketika query data pada timestamp yang tidak ada di database (karena kompresi), historian melakukan interpolasi:
- **Linear interpolation**: nilai di antara dua titik yang tersimpan
- **Stepped interpolation**: gunakan nilai terakhir yang tersimpan

**Calculation & Rollup**
- Average per jam, per hari (untuk reporting)
- Total (flow → volume kumulatif)
- Min/Max/StdDev untuk periode tertentu

### Historian untuk OT Analytics

Data historian adalah bahan baku untuk:

**Operational Reporting:**
- OEE (Overall Equipment Effectiveness)
- Energy consumption per unit produksi
- Yield dan kualitas produk

**Predictive Maintenance:**
- Vibration trend motor → prediksi bearing failure
- Temperature trend heat exchanger → deteksi fouling
- Power consumption compressor → efisiensi degradation

**Process Optimization:**
- Identifikasi bottleneck produksi
- Optimasi setpoint (model predictive control)
- Energy optimization

**Regulatory Compliance:**
- Rekam continuous emission monitoring (CEMS)
- Batch record untuk farmasi (FDA 21 CFR Part 11)
- Environmental reporting

### Keamanan Historian

Historian sering jadi target karena:
- Berisi data produksi yang sangat valuable (trade secret)
- Biasanya terhubung ke jaringan IT (untuk reporting)
- Butuh akses dari banyak user

**Kontrol keamanan:**
- Role-based access control per tag
- Encrypted communication (PI over HTTPS)
- Audit trail: siapa, kapan, baca/tulis apa
- Pisahkan interface node (di OT network) dari server (di IT/DMZ)`,

// MODULE 1-4: Purdue Reference Model
"purdue-origin": `## Asal Usul & Tujuan Purdue Model

Purdue Reference Model adalah kerangka arsitektur yang paling banyak digunakan untuk mendeskripsikan struktur sistem kontrol industri. Namun, banyak engineer yang menggunakannya tanpa tahu latar belakang dan keterbatasannya.

### Sejarah

Model ini dikembangkan oleh **Theodore J. Williams** dari **Purdue University** pada akhir 1980an dan dipublikasikan dalam buku "A Reference Model for Computer Integrated Manufacturing (CIM)" pada 1989.

Awalnya dibuat sebagai panduan integrasi komputer di manufaktur (CIM — Computer Integrated Manufacturing), bukan secara spesifik untuk keamanan. Namun seiring berkembangnya OT security, model ini diadopsi sebagai **referensi arsitektur jaringan** untuk memisahkan sistem berdasarkan fungsi dan kepercayaan.

### Mengapa Model ini Bertahan?

Meskipun sudah 30+ tahun, Purdue Model tetap relevan karena:

1. **Sederhana dan intuitif** — mudah dikomunikasikan ke berbagai stakeholder
2. **Vendor-neutral** — tidak spesifik ke satu teknologi
3. **Diadopsi standar** — IEC 62443, NIST SP 800-82, ISA-99 merujuk ke model ini
4. **Common language** — engineer OT di seluruh dunia menggunakan terminologi yang sama

### Tujuan Penggunaan Model

**1. Sebagai referensi arsitektur**
Membantu engineer merencanakan bagaimana sistem OT distrukturkan — mana yang di level bawah (dekat proses fisik) dan mana di level atas (bisnis).

**2. Sebagai kerangka keamanan**
Setiap level memiliki karakteristik keamanan yang berbeda. Komunikasi antar level harus dikontrol dengan ketat, terutama antara Level 3 dan Level 4 (batas IT/OT).

**3. Sebagai panduan segmentasi jaringan**
Network zone dan conduit didefinisikan berdasarkan level Purdue. Komunikasi antar zona melalui firewall/DMZ.

**4. Sebagai tools komunikasi**
Ketika tim OT berbicara dengan tim IT atau management, Purdue Model menjadi "bahasa bersama" untuk mendeskripsikan di mana suatu sistem berada.

### Keterbatasan Model

Model Purdue dibuat sebelum era IIoT dan cloud. Beberapa keterbatasan yang perlu diketahui:

❌ **Asumsi air-gap** antara Level 3 dan Level 4 semakin tidak realistis
❌ **Tidak mengakomodasi edge computing** dan IIoT sensor langsung ke cloud
❌ **Hierarki kaku** tidak merepresentasikan arsitektur flat modern
❌ **Tidak ada guidance explicit** untuk cloud connectivity

### Model Evolusi

Beberapa inisiatif modern mengembangkan Purdue:
- **ISA/IEC 62443**: Zone & Conduit model yang lebih fleksibel
- **NAMUR Open Architecture (NOA)**: overlay untuk monitoring tanpa mengubah core
- **IACS security reference architecture**: cloud-aware Purdue derivative`,

"purdue-levels": `## Walkthrough Level 0–5 Purdue Model

Mari kita jelajahi setiap level Purdue Reference Model secara detail — dari sensor fisik hingga sistem ERP perusahaan.

### Gambaran Umum

\`\`\`
Level 5 │ Enterprise Network (Internet, Cloud, Partners)
─────────┤─────────── Firewall ────────────────────────
Level 4 │ Business Planning & Logistics (ERP, MES)
─────────┤─────────── Firewall ────────────────────────
Level 3.5│ Industrial DMZ (IDMZ) — buffer zone
─────────┤─────────── Firewall ────────────────────────
Level 3 │ Site Operations (SCADA, Historian, DMS)
─────────┤─────────── Firewall ────────────────────────
Level 2 │ Area Supervisory Control (HMI, Engineering WS)
─────────┤
Level 1 │ Basic Control (PLC, DCS, RTU)
─────────┤
Level 0 │ Process (Sensor, Aktuator, Field Device)
\`\`\`

---

### Level 0 — Process (Proses Fisik)

**Apa ini:**
Dunia fisik yang dikendalikan — bukan komputer, bukan jaringan, tapi peralatan mekanik dan instrument nyata.

**Komponen:**
- Sensor: thermocouple, RTD, pressure transmitter, flow meter, level transmitter
- Aktuator: control valve, on/off valve, motor starter
- Final control elements: setiap sesuatu yang berinteraksi langsung dengan proses

**Karakteristik keamanan:**
- Hardware yang tidak bisa di-"patch"
- Manipulation bisa menyebabkan dampak fisik langsung
- Physical access control sangat penting

---

### Level 1 — Basic Control (Kontrol Dasar)

**Apa ini:**
Sistem yang membaca sensor di Level 0 dan mengirim perintah ke aktuator.

**Komponen:**
- PLC (Programmable Logic Controller)
- DCS controller (field controller)
- RTU (Remote Terminal Unit)
- Drive controller (VFD, servo)
- Safety controller (SIS)

**Karakteristik:**
- Real-time, deterministik (scan cycle 1-100ms)
- Beroperasi standalone (tanpa koneksi ke level atas)
- Protokol lapangan: Modbus, Profibus, FOUNDATION Fieldbus, EtherNet/IP

**Keamanan:**
- Isolasi dari semua jaringan di atas jika tidak perlu
- Program PLC harus diproteksi dengan password
- Perubahan program harus melalui change management

---

### Level 2 — Area Supervisory Control

**Apa ini:**
Supervisi dan kontrol untuk satu area atau unit proses.

**Komponen:**
- HMI (Operator Workstation) — untuk satu area proses
- Engineering Workstation (EWS) — untuk pemrograman PLC/DCS
- Historian lokal (beberapa instalasi)
- Batch Management System
- Advanced Process Control (APC)

**Karakteristik:**
- Biasanya satu jaringan dedicated per area (tidak flat dengan Level 1)
- Windows-based (rentan terhadap malware)
- Operator bekerja di sini sehari-hari

---

### Level 3 — Site Operations

**Apa ini:**
Supervisi seluruh site atau fasilitas, koordinasi antar area, dan data collection untuk laporan operasional.

**Komponen:**
- SCADA Server (site-wide supervisory)
- Historian Server (OSIsoft PI, Wonderware)
- DCS System Server
- MES (Manufacturing Execution System)
- Laboratory Information Management (LIMS)
- Patch Management Server (untuk update OT)
- Antivirus Server

**Karakteristik:**
- Ini adalah batas paling kritis: **Level 3 ke Level 4 adalah batas OT/IT**
- Komunikasi ke Level 4 harus melalui IDMZ
- Server di sini sering jadi target utama penyerang

---

### Level 3.5 — Industrial DMZ (IDMZ)

**Apa ini:**
Zona buffer antara jaringan OT (Level 3 ke bawah) dan jaringan IT/Enterprise (Level 4 ke atas). Bukan level di model asli Purdue — ditambahkan kemudian.

**Komponen:**
- Historian Mirror/Relay (satu arah dari OT ke IT)
- Application Proxy (Web Application Firewall)
- Remote Access Gateway (jump server, VPN concentrator)
- Data Diode (untuk one-way data transfer yang terverifikasi)
- Identity & Access Management (IAM) proxy

**Prinsip:**
- Tidak ada direct routing antara Level 3 dan Level 4
- Semua traffic harus melalui IDMZ
- Idealnya: data hanya mengalir **satu arah** (OT → IT) untuk monitoring

---

### Level 4 — Business Planning & Logistics

**Apa ini:**
Sistem bisnis yang menggunakan data dari OT untuk perencanaan dan operasional bisnis.

**Komponen:**
- ERP (SAP, Oracle, Microsoft Dynamics)
- Business Intelligence (Power BI, Tableau)
- Document Management
- Email dan komunikasi
- IT Security tools (SIEM, SOC)

**Karakteristik:**
- Domain IT standar
- Tim IT yang mengelola
- Update dan patch rutin
- Internet-connected

---

### Level 5 — Enterprise Network

**Apa ini:**
Koneksi ke dunia luar — internet, cloud, mitra bisnis, remote users.

**Komponen:**
- Internet gateway
- Cloud connectivity (Azure, AWS)
- Partner B2B connections
- Remote worker VPN

**Implikasi keamanan:**
- Semua ancaman dari internet masuk dari level ini
- Harus ada perlindungan kuat sebelum bisa mencapai Level 4, apalagi Level 3`,

"idmz": `## Konsep IDMZ (Industrial DMZ)

IDMZ (Industrial Demilitarized Zone) adalah zona jaringan yang menjadi buffer antara jaringan OT (Level 3 ke bawah) dan jaringan IT enterprise (Level 4 ke atas). Ini adalah konsep paling penting dalam arsitektur keamanan OT modern.

### Mengapa IDMZ Diperlukan?

Tanpa IDMZ, ada dua pilihan ekstrem yang keduanya berbahaya:

**Pilihan 1: Air-gap total**
- OT dan IT benar-benar terpisah
- Tidak ada transfer data otomatis
- Bisnis tidak bisa mendapat insight dari data OT
- Operator harus entry data manual → error prone
- Kenyataannya: selalu ada "informal" koneksi yang dibuat operator

**Pilihan 2: Koneksi langsung OT-IT**
- Data mengalir bebas antara kedua jaringan
- Ancaman dari IT network bisa langsung menembus OT
- Satu workstation IT yang terinfeksi ransomware bisa menyebar ke DCS
- Ini yang menyebabkan banyak insiden OT (Colonial Pipeline model)

**IDMZ adalah jalan tengah:** memungkinkan pertukaran data yang dibutuhkan bisnis sambil menjaga isolation yang aman.

### Arsitektur IDMZ

\`\`\`
[OT Network - Level 3]
         │
    [Firewall A]  ← hanya allow traffic spesifik ke IDMZ
         │
   [IDMZ Zone]
   ┌─────────────────────────────────┐
   │  Historian Mirror/Relay         │
   │  Remote Access Jump Server      │
   │  Application Proxy              │
   │  File Transfer Server           │
   │  Patch Distribution Server      │
   └─────────────────────────────────┘
         │
    [Firewall B]  ← hanya allow traffic spesifik ke IT
         │
[IT Network - Level 4]
\`\`\`

**Kunci: dua firewall terpisah** (dual-firewall architecture), bukan satu firewall dengan multiple interface. Jika satu firewall dicompromise, masih ada lapisan berikutnya.

### Komponen Umum di IDMZ

**1. Historian Mirror / Data Relay**
- Historian OT (Level 3) mengirim data ke replica di IDMZ
- Business user di Level 4 membaca dari replica, bukan langsung dari OT
- Data mengalir **satu arah**: OT → IDMZ (push, bukan pull)
- Contoh: OSIsoft PI Relay, OSIsoft PI Buffer Subsystem

**2. Remote Access Jump Server**
- Vendor dan engineer remote harus melewati jump server ini
- Multi-factor authentication (MFA) wajib
- Session recording (semua aksi direkam)
- Time-limited access (tidak permanent)
- Privilege just-in-time

**3. Application Proxy / Reverse Proxy**
- Web-based HMI diakses via proxy, bukan langsung
- Web Application Firewall (WAF) untuk inspeksi
- Hides topology OT dari IT user

**4. File Transfer Server**
- Patch, update, software harus diperiksa di sini sebelum masuk OT
- AV scan, integrity check
- Quarantine zone sebelum distribusi ke OT

**5. Data Diode (One-way Gateway)**
- Hardware yang secara fisik hanya bisa mentransmit data satu arah
- Tidak ada kemungkinan data mengalir balik (fisik, bukan hanya config)
- Digunakan untuk infrastruktur kritis tinggi (nuklir, pertahanan)
- Vendor: Waterfall Security, Owl Cyber Defense

### Aturan Firewall IDMZ

**Firewall A (OT → IDMZ) — allow:**
- Historian push (OT historian → IDMZ relay): port Historian spesifik
- IDMZ patch server pull update dari OT patch distribution
- ❌ Block semua inisiate dari IDMZ ke OT

**Firewall B (IDMZ → IT) — allow:**
- Business user baca historian dari IDMZ relay
- IT user akses jump server untuk remote OT access
- ❌ Block semua akses langsung dari IT ke OT network

### Anti-pattern yang Harus Dihindari

❌ **Single firewall** dengan multiple interface (bukan true DMZ)
❌ **Bidirectional** historian (IT bisa query langsung ke OT historian)
❌ **Domain trust** antara OT dan IT Active Directory
❌ **Shared credentials** antara IT dan OT systems
❌ **Email server** di IDMZ yang bisa jadi pivot point`,

"purdue-mapping": `## Mapping Plant Nyata ke Purdue Model

Memahami teori Purdue model penting, tapi kemampuan memetakan infrastruktur nyata ke model ini adalah skill praktis yang sangat berharga.

### Contoh 1: Kilang Minyak

\`\`\`
Level 5 │ Internet, koneksi ke kantor pusat Jakarta
────────│──── Firewall Korporat ────────────────────
Level 4 │ SAP ERP (production planning, inventory)
        │ Business Intelligence dashboard (Power BI)
        │ Email, Office 365
────────│──── Firewall Plant + IDMZ ─────────────────
Level 3.5│ IDMZ: PI Relay Server, Citrix Jump Server
────────│──── Firewall OT ────────────────────────────
Level 3 │ PI Historian Server
        │ Advanced Process Control (APC) server
        │ MES (SAP MII)
        │ Plant SCADA server
────────│──── Process Network ─────────────────────────
Level 2 │ DCS Engineering Workstation
        │ Operator Workstation (HMI) per unit proses
        │ (CDU, VDU, CCR, Utility)
────────│──── Controller Network ────────────────────
Level 1 │ DCS Controller (Emerson DeltaV)
        │ PLC untuk utility (pompa, kompresor)
        │ SIS Controller (Triconex) — TERPISAH dari DCS
Level 0 │ Thermocouple, PT, FT, LT di seluruh unit proses
        │ Control valve, motor starter, solenoid valve
\`\`\`

### Contoh 2: Pembangkit Listrik (PLTU)

\`\`\`
Level 4 │ ERP, Finance, HR system
────────│──── Firewall + IDMZ ───────────────────────
Level 3 │ Plant Information System
        │ SCADA (monitoring seluruh pembangkit)
        │ Energy Management System (EMS)
Level 2 │ Operator workstation per unit
        │ (Boiler, Turbine, BOP, Auxiliaries)
Level 1 │ DCS Boiler Controller (control pembakaran)
        │ Turbine Control System (TCS) — vendor specific
        │ Excitation & Governor system
        │ BOP PLC (Balance of Plant)
Level 0 │ Sensor suhu, tekanan, level, flow, vibration
        │ Control valve steam, damper, burner management
\`\`\`

### Contoh 3: Water Treatment Plant (PDAM)

\`\`\`
Level 4 │ Billing system, GIS, Asset management
────────│──── Firewall ──────────────────────────────
Level 3 │ SCADA Server (monitoring seluruh jaringan distribusi)
        │ Historian (data kualitas & kuantitas air)
Level 2 │ Operator Workstation di Control Room
Level 1 │ PLC di setiap stasiun pompa (10-20 lokasi)
        │ RTU di reservoir terpencil
        │ Chlorinator controller
Level 0 │ Level sensor reservoir, flow meter, pressure
        │ Pompa intake, pompa distribusi, dosing pump chlorine
        │ pH meter, turbidity meter, chlorine analyzer
\`\`\`

### Tips Mapping di Lapangan

**1. Mulai dari Level 0**
Tanyakan: "Apa yang dikendalikan secara fisik?" Valve, motor, heater — itu Level 0.

**2. Siapa yang mengendalikan Level 0?**
PLC atau DCS controller = Level 1. Temukan controller dan cabang I/O card-nya.

**3. Siapa yang memonitor Level 1?**
HMI yang digunakan operator = Level 2. Sering kali Windows workstation di control room.

**4. Apakah ada server pusat?**
SCADA server, Historian = Level 3. Biasanya di server room di dalam fasilitas.

**5. Koneksi ke sistem bisnis?**
ERP, email, HR = Level 4. Biasanya di kantor, bukan di plant.

### Latihan Penilaian

Ketika melakukan **OT Security Assessment**, selalu buat network diagram yang dipetakan ke Purdue:

1. ✅ Identifikasi semua perangkat dan levelnya
2. ✅ Gambar koneksi jaringan antar level
3. ✅ Tandai di mana ada **cross-level connection yang tidak sesuai**
4. ✅ Identifikasi apakah IDMZ ada atau tidak
5. ✅ Catat semua koneksi dari Level 4+ ke Level 3 ke bawah sebagai **risiko**

**Red flags yang sering ditemukan:**
- Laptop IT/korporat terhubung langsung ke switch Level 2
- Historian di Level 3 bisa diquery langsung dari workstation Level 4
- Remote access vendor langsung ke Level 1 tanpa melalui jump server
- Active Directory yang sama untuk IT dan OT`,

// MODULE 1-5: Industry Walkthrough
"power-grid": `## Power Generation & Distribution

Sektor energi listrik adalah salah satu infrastruktur kritis paling penting dan paling kompleks dari perspektif OT. Blackout listrik dapat melumpuhkan seluruh sektor lain dalam hitungan menit.

### Struktur Sistem Tenaga Listrik

\`\`\`
Generation → Transmission → Distribution → Customer
(PLN Pusat) (150-500 kV)   (20 kV - 380V)  (220V)
\`\`\`

**Generation (Pembangkitan)**
Mengubah energi primer (batu bara, gas, air, panas bumi, angin) menjadi listrik.

Sistem kontrol di pembangkit:
- **Distributed Control System (DCS)**: kontrol proses boiler (suhu, tekanan, level drum)
- **Turbine Control System (TCS)**: Governor, speed control, load control
- **Excitation System (AVR)**: kontrol tegangan generator
- **Burner Management System (BMS)**: safety logic pembakaran
- **Balance of Plant (BOP) PLC**: cooling water, compressed air, fuel system

**Transmission (Transmisi)**
Jaringan tegangan tinggi yang menghubungkan pembangkit ke pusat beban kota.

- **Energy Management System (EMS)**: kontrol dan monitoring grid transmission
- **Substation Automation**: relay proteksi, remote control circuit breaker
- **SCADA Transmission**: monitoring aliran daya, tegangan, frekuensi
- Protokol: IEC 61850 (substation), IEC 60870-5-104, DNP3

**Distribution (Distribusi)**
Jaringan menengah (20kV) yang mendistribusikan ke pelanggan industri dan rumah tangga.

- **Distribution Management System (DMS)**: monitoring & kontrol jaringan distribusi
- **Advanced Metering Infrastructure (AMI)**: smart meter
- **FDIR (Fault Detection, Isolation, Restoration)**: otomasi saat gangguan

---

### Grid Frequency: Parameter Kritikal

Frekuensi grid adalah indikator keseimbangan supply-demand:
- **Nominal**: 50 Hz (Indonesia/Eropa) atau 60 Hz (AS)
- **Turun** (< 49.8 Hz): beban melebihi supply — generator harus ditambah
- **Naik** (> 50.2 Hz): supply melebihi beban — generator harus dikurangi

Deviasi frekuensi > 0.5 Hz memicu **automatic underfrequency load shedding** — pemadaman bergilir otomatis untuk proteksi grid.

---

### NERC CIP & Regulasi Keamanan

Di Amerika, NERC CIP (Critical Infrastructure Protection) mengatur keamanan siber untuk sektor listrik. Standard utama:
- **CIP-002**: Identifikasi aset kritikal
- **CIP-005**: Electronic Security Perimeter
- **CIP-006**: Physical Security
- **CIP-007**: System Security Management (patch, antivirus)
- **CIP-010**: Configuration Change Management
- **CIP-011**: Information Protection

Di Indonesia, PLN memiliki regulasi keamanan siber internal dan mengacu ke standar internasional IEC 62443.

---

### Insiden Terkenal di Power Sector

**Ukraine 2015 (BlackEnergy):** spearphishing → IT compromise → lateral movement ke OT → remote open circuit breakers → 230.000 rumah blackout

**Northeast Blackout 2003 (USA/Canada):** bukan serangan, tapi kegagalan software alarm di EMS (alarm tidak berbunyi karena bug) → cascading failure → 55 juta orang tanpa listrik 2 hari

**Pelajaran**: Integritas software OT dan alarm management sama pentingnya dengan keamanan siber.`,

"water-treatment": `## Water/Wastewater Treatment Plant

Fasilitas pengolahan air adalah infrastruktur kritis yang paling rentan — attack surface yang luas, banyak fasilitas kecil dengan resource keamanan terbatas, dan dampak langsung pada kesehatan publik.

### Proses Water Treatment (Air Minum)

\`\`\`
Raw Water → Screening → Koagulasi → Flokulasi → Sedimentasi
                                                       ↓
Distribution ← Reservoir ← Filtrasi ← Klorinasi ← Clarifier
\`\`\`

**Sistem OT per tahap:**

**1. Intake & Raw Water Pumping**
- Pompa intake (PLC control)
- Level sensor di bak pengumpul
- Flow measurement (total water intake)
- Kualitas sensor: turbidity (kekeruhan), pH

**2. Koagulasi & Flokulasi**
- Dosing pump koagulan (alum/PAC): flow-paced dosing control
- Jar test correlator
- Mixer speed control (VFD)
- Turbidity monitoring continuous

**3. Sedimentasi & Clarifier**
- Level kontrol di clarifier
- Sludge blanket level detector
- Sludge withdrawal automation
- Overflow rate calculation

**4. Filtrasi**
- Differential pressure monitoring (filter loading)
- Automatic backwash trigger (saat DP tinggi)
- Backwash sequence control (PLC)
- Turbidity monitoring post-filter

**5. Disinfeksi (Klorinasi)**
- Chlorine dosing pump (paced ke flow)
- Residual chlorine analyzer (4-20mA ke PLC)
- **Setpoint kritis**: Klorin residu > 0.2 mg/L di titik distribusi
- Over-dosis NaOCl: berbahaya (insiden Oldsmar 2021 — penyerang coba naikkan 111x)

**6. Distribution Pumping & Reservoir**
- Booster pump station (remote via RTU/SCADA)
- Level control di elevated storage tank
- Pressure management zone (PRV control)

---

### Sistem OT di Water Plant

**SCADA Pusat:**
- Monitoring seluruh intake, produksi, reservoir, distribusi
- Operator di control room memonitor ratusan parameter
- Alarm untuk kondisi abnormal kualitas & kuantitas

**RTU di Remote Location:**
- Booster station 30 km dari plant — RTU dengan cellular/radio
- Reservoir terpencil — level monitoring via SCADA
- PRV (Pressure Reducing Valve) station

**Protokol umum:** Modbus RTU, DNP3, IEC 60870-5-101/104

---

### Insiden & Lesson Learned

**Oldsmar, Florida (2021)**
- Penyerang akses HMI via TeamViewer
- Coba set sodium hydroxide dari 111 ppm → 11.100 ppm (111x lipat)
- Operator melihat cursor bergerak dan batalkan manual
- **Lesson**: Remote access tanpa MFA adalah risiko kritis, bahkan di fasilitas kecil

**Threats spesifik water sector:**
1. **Chemical overdose attack**: manipulasi dosing pump
2. **Pump damage**: cavitation dari kontrol yang salah
3. **False sensor data**: menyembunyikan kontaminasi
4. **Reservoir depletion**: non-stop pumping tanpa level check

**Kontrol keamanan water sector:**
- MFA untuk semua remote access (hapus TeamViewer/VNC)
- Physical disconnect untuk critical dosing systems
- Manual override selalu tersedia dan terkunci
- Automatic shutoff jika nilai di luar range absolute`,

"manufacturing-line": `## Discrete Manufacturing Line

Manufaktur diskrit adalah domain OT yang paling dinamis — lini produksi yang menghasilkan unit demi unit, dari mobil hingga smartphone, semuanya dikendalikan oleh jaringan PLC dan robot yang kompleks.

### Struktur Lini Produksi Diskrit

\`\`\`
Raw Material → Machining → Assembly → Testing → Packaging → Warehouse
     ↑                                                           ↑
  Material                                                   Finished
  Handling                                                   Goods
  (AGV/Conveyor)
\`\`\`

### Komponen OT di Lini Produksi

**1. PLC (Programmable Logic Controller)**
- Jantung lini produksi
- Mengontrol sequence operasi: maju, mundur, clamp, drill, unclamp
- Interlock safety: pintu terbuka → robot stop
- Tipikal: Siemens S7-1500, Allen-Bradley ControlLogix

**2. Robot Industrial**
- 6-axis articulated robot (KUKA, ABB, Fanuc, Yaskawa)
- Aplikasi: welding, painting, assembly, pick & place
- Komunikasi dengan PLC via Profinet/EtherNet/IP
- Robot controller terpisah dari PLC, tapi terintegrasi

**3. Vision System (Kamera Industri)**
- Inspeksi kualitas otomatis: dimensi, cacat, label
- Barcode/QR code reader untuk traceability
- 3D scanning untuk fit & finish inspection
- Komunikasi: Ethernet ke MES

**4. CNC Machine**
- Computer Numerical Control: mesin bubut, milling, grinding
- Program G-code yang dikirim dari CAM system
- MTConnect protocol untuk monitoring ke MES
- Kondisi tool, spindle load, cycle time

**5. Conveyor & Material Handling**
- Conveyor belt: VFD control, speed regulation
- AGV (Automated Guided Vehicle): navigasi otomatis
- ASRS (Automated Storage Retrieval System): gudang otomatis

---

### OEE: Metrik Utama Manufaktur

**OEE (Overall Equipment Effectiveness)** adalah KPI standar untuk mengukur efektivitas lini produksi:

\`\`\`
OEE = Availability × Performance × Quality

Availability = Actual Runtime / Planned Production Time
Performance  = Actual Output / Theoretical Maximum Output
Quality      = Good Parts / Total Parts Produced
\`\`\`

**Target world-class: OEE ≥ 85%**

| OEE | Interpretasi |
|-----|-------------|
| < 65% | Rendah, perlu perbaikan serius |
| 65–75% | Typical manufacturing |
| 75–85% | Good |
| > 85% | World-class |

---

### ISA-88 & ISA-95 di Manufaktur

**ISA-88** (batch control) digunakan di hybrid manufacturing (batch + discrete)
**ISA-95** mendefinisikan interface antara ERP, MES, dan sistem kontrol:

\`\`\`
ERP (SAP): production order → MES
MES: job schedule, material → PLC/SCADA
PLC: actual production data → MES
MES: actual vs plan → ERP
\`\`\`

---

### Keamanan OT di Manufaktur

**Attack surface khusus manufaktur:**
- **USB**: operator sering colok USB ke HMI atau EWS untuk transfer program
- **Remote vendor access**: mesin CNC, robot selalu punya remote access vendor
- **Engineering laptop**: sering dibawa dari site ke site, bisa jadi carrier malware
- **Supply chain**: software update dari vendor bisa terinfeksi

**Insiden nyata:**
- **Norsk Hydro (2019)**: ransomware LockerGoga lumpuhkan pabrik aluminium global, kerugian $71 juta
- **Honda (2020)**: ransomware EKANS (SNAKE) yang secara khusus menghentikan proses OT, produksi terhenti 11 pabrik`,

"oil-gas": `## Oil & Gas: Upstream, Midstream, Downstream

Sektor oil & gas memiliki sistem OT paling kompleks dan risiko kegagalan paling tinggi — kesalahan bisa berarti ledakan, kebakaran, atau pencemaran lingkungan berskala besar.

### Upstream: Eksplorasi & Produksi

**Drilling Operations**
- Mudlogging system: monitoring cutting, gas, formasi
- MWD/LWD (Measurement/Logging While Drilling): sensor di drillbit
- Top drive control, drawworks control
- BOP (Blowout Preventer) control — sistem keselamatan paling kritis

**Well Production**
- Wellhead control panel (WHCP): choke control, ESV (Emergency Shutdown Valve)
- SCADA sumur: production monitoring, artificial lift control
- Gas lift valve control
- ESP (Electric Submersible Pump) monitoring via SCADA

**FPSO (Floating Production, Storage, Offloading)**
- Topsides process: separation, compression, metering
- DCS terpusat untuk process control
- F&G (Fire & Gas) system
- ESD (Emergency Shutdown) system hierarki

---

### Midstream: Transportasi & Storage

**Pipeline System**
- SCADA pipeline: monitoring tekanan, flow, suhu di sepanjang rute
- Compressor station: kontrol kompresor untuk maintain tekanan
- Valve station: remote operated valve (ROV) di setiap titik kritis
- **Leak detection system (LDS)**: computational pipeline monitoring (CPM) — mass balance
- Pig launcher/receiver: untuk intelligent pigging

**Tank Farm**
- ATMS (Automatic Tank Measurement System): level, temperature, density
- Custody transfer metering (LACT): sangat akurat untuk serah terima minyak
- Blending control: pencampuran produk ke spesifikasi

---

### Downstream: Refinery & Petrochemical

Kilang minyak adalah salah satu fasilitas dengan OT paling kompleks di dunia:

**Unit Proses Utama:**
| Unit | Fungsi | Sistem Kontrol |
|------|--------|----------------|
| **CDU** (Crude Distillation) | Distilasi awal crude | DCS (ribuan loop PID) |
| **VDU** (Vacuum Distillation) | Distilasi residu | DCS |
| **FCC** (Fluid Catalytic Cracker) | Konversi heavy oil | DCS + PLC |
| **Reformer** | Naikkan octane | DCS |
| **Hydrodesulfurizer** | Kurangi sulfur | DCS |
| **Blending** | Mix produk final | Blend control system |

**Safety Layers di Refinery:**
\`\`\`
Layer 1: Process Design (inherently safe)
Layer 2: Basic Process Control (DCS, PID loops)
Layer 3: Alarms (HMI, operator action)
Layer 4: Safety Instrumented System (SIS, automatic trip)
Layer 5: Physical relief valves, rupture discs
Layer 6: Containment (dike, drain system)
Layer 7: Emergency response (fire, evacuation)
\`\`\`

---

### Safety Instrumented System (SIS) di Oil & Gas

SIS adalah lapisan keamanan tersendiri, **terpisah** dari DCS:
- IEC 61511 mengatur SIS untuk oil & gas
- SIL 1–4 menentukan level integritas keselamatan
- ESD (Emergency Shutdown), F&G system
- Vendor utama: Triconex (Schneider), HIMA, ABB, Yokogawa

**Insiden TRITON (2017):** penyerang berhasil mengakses EWS SIS di fasilitas petrokimia Timur Tengah dan mencoba memodifikasi firmware SIS controller untuk disable safety function — serangan paling berbahaya yang pernah diketahui publik dalam sejarah OT security.

---

### Regulasi Oil & Gas

| Standar | Cakupan |
|---------|---------|
| **IEC 61511** | Safety Instrumented Systems |
| **API RP 554** | Process Control Systems |
| **API 1164** | Pipeline SCADA Security |
| **NORSOK I-002** | Safety and Automation Systems (offshore) |
| **IEC 62443** | General IACS security |`,
};
