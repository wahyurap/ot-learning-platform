export const level2Content: Record<string, string> = {

"iec-61131": `## IEC 61131-3 Standard Overview

IEC 61131-3 adalah standar internasional yang mendefinisikan lima bahasa pemrograman untuk PLC. Sebelum standar ini, setiap vendor PLC memiliki bahasa pemrograman sendiri yang tidak kompatibel.

### Sejarah & Tujuan

Diterbitkan pertama kali pada 1993 oleh IEC (International Electrotechnical Commission). Tujuannya: **vendor-neutral programming standard** sehingga engineer bisa berpindah platform PLC tanpa harus belajar dari nol.

Versi terbaru: IEC 61131-3 Edition 3 (2013) — menambahkan object-oriented programming.

### Lima Bahasa IEC 61131-3

**1. Ladder Diagram (LD)**
- Grafis, menyerupai diagram relay
- Paling populer di Amerika Utara dan Asia
- Intuitif bagi teknisi dengan latar belakang electrical
- Baik untuk logika diskrit (on/off)

**2. Function Block Diagram (FBD)**
- Grafis, menyerupai diagram blok sinyal
- Populer di Eropa dan process industry
- Baik untuk kontrol kontinu (PID, signal processing)
- Visual flow data antar fungsi

**3. Structured Text (ST)**
- Teks, mirip Pascal/C
- Paling ekspresif untuk algoritma kompleks
- Butuh programming background
- Makin populer di PLC modern

**4. Instruction List (IL)**
- Teks, mirip assembly language
- Hampir tidak digunakan lagi di sistem modern
- Edition 3 menyatakan sebagai deprecated

**5. Sequential Function Chart (SFC)**
- Grafis, berbasis state machine
- Ideal untuk proses sequential (batch, startup/shutdown)
- Terinspirasi dari Grafcet (standar Perancis)

### Program Organization Units (POUs)

IEC 61131-3 mendefinisikan tiga jenis "blok" kode:

| POU | Analogi | Karakteristik |
|-----|---------|---------------|
| **Program** | Main program | Dipanggil dari task, akses ke I/O |
| **Function Block (FB)** | Class dengan state | Punya memory, instance bisa dibuat banyak |
| **Function (FC)** | Pure function | Stateless, sama input = sama output |

### Contoh Sederhana: Kontrol Motor

**Ladder Logic (LD):**
\`\`\`
   Start_PB   Stop_PB    Motor_OL   Motor_Run
     ──[/]──────[NC]──────[NC]──────(  )──
         |
     Motor_Run
     ──[/]──
\`\`\`

**Structured Text (ST):**
\`\`\`pascal
IF (Start_PB OR Motor_Run) AND NOT Stop_PB AND NOT Motor_OL THEN
    Motor_Run := TRUE;
ELSE
    Motor_Run := FALSE;
END_IF;
\`\`\`

Keduanya menghasilkan logika yang sama: motor jalan jika tombol start ditekan (atau sudah jalan), tidak ada stop, dan tidak ada overload.

### Software Populer per Platform

| Platform | Software | Bahasa Didukung |
|----------|---------|-----------------|
| **Siemens** | TIA Portal | LD, FBD, ST, SCL, SFC |
| **Rockwell** | Studio 5000 | LD, FBD, ST, SFC |
| **Schneider** | Unity Pro | LD, FBD, ST, IL, SFC |
| **Beckhoff** | TwinCAT | LD, FBD, ST, IL, SFC (IEC lengkap) |
| **Open Source** | OpenPLC | LD, FBD, ST, IL, SFC |`,

"ladder-logic": `## Ladder Logic: Contacts, Coils, Timers, Counters

Ladder Logic (LD) adalah bahasa pemrograman PLC paling populer di dunia. Namanya berasal dari tampilannya yang menyerupai anak tangga (ladder) — dua rel vertikal di kiri dan kanan, dengan "rungs" (anak tangga) horizontal di antaranya.

### Konsep Dasar: Power Flow

Ladder logic terinspirasi dari **relay logic** — sirkuit listrik dengan contact dan coil. Logika "arus mengalir dari kiri ke kanan melalui contact, menyalakan coil."

\`\`\`
Left Rail (Power) ──┬──[Contact A]──[Contact B]──(Coil Y)── Right Rail (Ground)
                    │
                    └──[Contact C]──────────────(Coil Z)──
\`\`\`

### Instruksi Dasar

**Contact (Input)**

| Simbol | Nama | Logika |
|--------|------|--------|
| ──[ ]── | Normally Open (XIC) | ON jika bit = 1 |
| ──[/]── | Normally Closed (XIO) | ON jika bit = 0 |
| ──[P]── | Positive Transition | ON hanya di rising edge |
| ──[N]── | Negative Transition | ON hanya di falling edge |

**Coil (Output)**

| Simbol | Nama | Logika |
|--------|------|--------|
| ──( )── | Output Coil (OTE) | Set bit = rung condition |
| ──(L)── | Latch (OTL) | Set bit = 1, tidak reset otomatis |
| ──(U)── | Unlatch (OTU) | Reset bit = 0 |

---

### Contoh: Motor Start-Stop dengan Seal-In

Ini adalah rangkaian paling klasik di ladder logic industri:

\`\`\`
Rung 1:
 START_PB   STOP_PB   MOTOR_OL   MOTOR_RUN
  ──[ ]──────[/]────────[/]────────( )──
     │
  MOTOR_RUN
  ──[ ]──

Penjelasan:
- Tekan START_PB: arus mengalir → MOTOR_RUN ON
- MOTOR_RUN meng-seal-in dirinya sendiri (latch)
- Tekan STOP_PB: arus putus → MOTOR_RUN OFF
- MOTOR_OL trip: arus putus → MOTOR_RUN OFF (safety)
\`\`\`

---

### Timer Instructions

**TON (Timer On Delay)** — paling sering digunakan
\`\`\`
   Enable_Signal        Timer_Done
    ──[ ]────[TON]────────[ ]──── (aksi setelah delay)
              PT: 5000ms

TON aktif saat Enable_Signal ON.
Setelah 5 detik, Timer_Done bit = 1.
Jika Enable_Signal OFF sebelum selesai: timer reset.
\`\`\`

**TOF (Timer Off Delay)**
\`\`\`
Timer aktif saat input ON.
Saat input OFF, timer mulai hitung mundur.
Output tetap ON selama timer berjalan.
Contoh: cooling fan tetap jalan 30 detik setelah motor berhenti.
\`\`\`

**RTO (Retentive Timer)**
\`\`\`
Seperti TON, tapi nilai timer dipertahankan meski input OFF.
Berguna untuk akumulasi waktu operasi (runtime hours).
\`\`\`

---

### Counter Instructions

**CTU (Count Up)**
\`\`\`
    Pulse_Signal        Counter_Done
     ──[P]────[CTU]────────[ ]──── (aksi saat sudah mencapai preset)
               PV: 0
               PRE: 100
\`\`\`

**CTD (Count Down)**
Counter mulai dari preset, hitung turun.

**Contoh Aplikasi Counter:**
- Menghitung produk yang lewat di konveyor
- Menghitung siklus operasi pompa
- Menghitung jumlah botol per batch

---

### Instruksi Compare & Math

\`\`\`
──[EQU  Nilai_A  Nilai_B]──  True jika A = B
──[NEQ  Nilai_A  Nilai_B]──  True jika A ≠ B
──[LES  Nilai_A  Nilai_B]──  True jika A < B
──[GEQ  Nilai_A  Nilai_B]──  True jika A ≥ B

──[MOV  Source  Dest]──     Copy nilai
──[ADD  SourceA  SourceB  Dest]──  Penjumlahan
\`\`\`

---

### Best Practices Ladder Logic Industri

1. **Satu output per koil** — jangan drive koil yang sama di banyak rung
2. **Normally Closed untuk safety** — kondisi normal = circuit closed, trip = open
3. **Naming convention yang jelas** — jangan pakai nama seperti "B3:0/1", gunakan "PUMP101_RUN"
4. **Dokumentasi rung** — setiap rung harus ada komentar
5. **Master Control Reset (MCR)** — untuk emergency stop yang mematikan semua output sekaligus`,

"modbus": `## Modbus RTU & TCP: Frame Structure & Function Codes

Modbus adalah protokol komunikasi industri paling tua yang masih aktif digunakan — pertama kali dipublikasikan oleh Modicon pada 1979. Kesederhanaannya membuatnya tetap relevan hingga hari ini.

### Varian Modbus

| Varian | Medium | Frame | Topologi |
|--------|--------|-------|---------|
| **Modbus RTU** | RS-232, RS-485 | Binary compact | Multi-drop serial (max 32 device) |
| **Modbus ASCII** | RS-232, RS-485 | ASCII text | Multi-drop serial |
| **Modbus TCP/IP** | Ethernet | Binary over TCP | IP network |
| **Modbus RTU over TCP** | Ethernet | RTU binary in TCP | IP network (hybrid) |

---

### Model Data Modbus

Modbus mendefinisikan empat tipe data register:

| Data Type | Alamat | Akses | Ukuran | Contoh Penggunaan |
|-----------|--------|-------|--------|-------------------|
| **Coil** | 00001–09999 | Read/Write | 1 bit | Output digital (valve buka/tutup) |
| **Discrete Input** | 10001–19999 | Read Only | 1 bit | Input digital (limit switch, sensor) |
| **Input Register** | 30001–39999 | Read Only | 16 bit | Nilai sensor dari ADC |
| **Holding Register** | 40001–49999 | Read/Write | 16 bit | Setpoint, parameter, nilai terukur |

> Catatan: Alamat "40001" dalam notasi user = alamat register 0 dalam protokol (ada offset 1). Ini sering menyebabkan kebingungan.

---

### Function Codes (FC)

Function code menentukan operasi yang dilakukan:

| FC | Hex | Nama | Operasi |
|----|-----|------|---------|
| **01** | 0x01 | Read Coils | Baca status coil (output bit) |
| **02** | 0x02 | Read Discrete Inputs | Baca status input bit |
| **03** | 0x03 | Read Holding Registers | Baca register 40001+ |
| **04** | 0x04 | Read Input Registers | Baca register 30001+ |
| **05** | 0x05 | Write Single Coil | Tulis 1 coil (0x0000=OFF, 0xFF00=ON) |
| **06** | 0x06 | Write Single Register | Tulis 1 holding register |
| **15** | 0x0F | Write Multiple Coils | Tulis banyak coil sekaligus |
| **16** | 0x10 | Write Multiple Registers | Tulis banyak register sekaligus |

---

### Struktur Frame Modbus RTU

\`\`\`
[Address][Function Code][Data][CRC16]
 1 byte      1 byte     N byte  2 byte

Contoh — Read Holding Registers:
Request:
 01    03    00 6B    00 03    76 87
 ↑     ↑      ↑        ↑       ↑
DevID  FC=3  Reg:107  Count:3  CRC

Response:
 01    03    06    02 2B    00 00    00 64    6E 6D
 ↑     ↑     ↑     ↑         ↑         ↑       ↑
DevID FC=3 Bytes  Reg107=555  Reg108=0  Reg109=100  CRC
\`\`\`

---

### Struktur Frame Modbus TCP

\`\`\`
[MBAP Header (7 bytes)][Function Code][Data]

MBAP Header:
  Transaction ID : 2 bytes (matching request-response)
  Protocol ID    : 2 bytes (selalu 0x0000 untuk Modbus)
  Length         : 2 bytes (byte count berikutnya)
  Unit ID        : 1 byte (device address, analog ke RTU address)

Port TCP standar: 502
\`\`\`

---

### Kelemahan Keamanan Modbus

**Tidak ada autentikasi**: Siapa saja yang bisa akses port 502 bisa baca dan tulis register.

**Tidak ada enkripsi**: Seluruh data plaintext, mudah di-sniff.

**Tidak ada otorisasi**: Tidak ada mekanisme "user A boleh read, tidak boleh write."

**Implikasi keamanan:**
\`\`\`python
# Contoh: Siapapun bisa kirim Write Single Coil via Python
from pymodbus.client import ModbusTcpClient
client = ModbusTcpClient('10.0.0.5', port=502)
client.connect()
# FC 05: matikan pump - tidak butuh password
client.write_coil(address=0, value=False, slave=1)
\`\`\`

**Solusi:**
- Network segmentation (Modbus hanya bisa diakses dari HMI tertentu)
- Firewall rules yang membatasi siapa yang boleh akses port 502
- Modbus TCP diblok dari semua host kecuali yang diizinkan
- Untuk security level lebih tinggi: gunakan OPC UA (ada built-in security)`,

"dnp3": `## DNP3: Outstation/Master & Secure Authentication

DNP3 (Distributed Network Protocol 3) adalah protokol komunikasi yang dikembangkan khusus untuk sektor energi (listrik, gas, air). Lebih canggih dari Modbus, dengan fitur yang dirancang untuk keandalan di kondisi jaringan yang buruk.

### Sejarah & Penggunaan

Dikembangkan oleh Westronic (sekarang GE) sekitar 1990 berdasarkan standar IEC 60870-5. Distandarisasi oleh IEEE (IEEE 1815) dan sangat dominan di:
- **Listrik**: substation automation, smart grid
- **Air**: water utility SCADA
- **Gas**: pipeline SCADA, compressor station

### Arsitektur DNP3

DNP3 menggunakan model **Master-Outstation**:

\`\`\`
SCADA Master ←──── DNP3 ────→ Outstation (RTU/IED)
(Control Center)              (Field Device)

- Master: inisiates requests, menerima responses dan unsolicited
- Outstation: menjawab request, bisa kirim data tanpa diminta
\`\`\`

### Fitur Unggulan DNP3 vs Modbus

| Fitur | Modbus | DNP3 |
|-------|--------|------|
| **Unsolicited reporting** | Tidak | Ya (outstation push data tanpa diminta) |
| **Time synchronization** | Tidak | Ya (timestamp di setiap measurement) |
| **Data quality** | Tidak | Ya (flags: online, restart, comm lost) |
| **Integrity poll** | Tidak | Ya (full data refresh) |
| **Event-based reporting** | Tidak | Ya (hanya kirim saat ada perubahan) |
| **File transfer** | Tidak | Ya |
| **Multiple data types** | Terbatas | Lengkap (analog, binary, counter, time) |

---

### Data Objects DNP3

Berbeda dari Modbus yang menggunakan 4 tipe register, DNP3 memiliki banyak **object type**:

| Object | Group | Contoh Penggunaan |
|--------|-------|-------------------|
| Binary Input | 1, 2 | Status breaker, switch position |
| Binary Output | 10, 12 | Remote operate command |
| Counter | 20, 22 | Accumulated energy (kWh) |
| Analog Input | 30, 32 | Voltage, current, power |
| Analog Output | 40, 41 | Setpoint kirim ke device |
| Time | 50, 51 | Timestamp sinkronisasi |

---

### DNP3 Operate Sequence (CROB)

Untuk menulis output (operate breaker, valve), DNP3 menggunakan **Control Relay Output Block (CROB)** dengan sequence:
1. **SELECT** — reservasi kontrol, verifikasi device siap
2. **OPERATE** — eksekusi command dalam waktu timeout
3. **DIRECT OPERATE** — tanpa select (lebih cepat, kurang aman)

Sequence SELECT-OPERATE mengurangi risiko kontrol yang tidak disengaja.

---

### DNP3 Secure Authentication (SAv5)

Ini adalah perbedaan besar antara Modbus dan DNP3 modern. **SAv5 (Secure Authentication version 5)** menambahkan autentikasi berbasis kriptografi.

**Masalah yang diselesaikan:** Tanpa autentikasi, siapa pun yang bisa kirim frame DNP3 ke outstation bisa mengontrol peralatan.

**Cara kerja SAv5:**
\`\`\`
Master                          Outstation
  |                                |
  |--- Challenge Request ------→   |
  |                                | (generate challenge + HMAC)
  |←-- Challenge ---------------   |
  |                                |
  | (hitung HMAC dengan shared key)|
  |--- Challenge Reply --------→   |
  |                                | (verify HMAC)
  |←-- Auth Success -----------    |
  |--- Operate Command --------→   |
\`\`\`

**Kunci kriptografi:**
- Update Key: digunakan untuk mendistribusikan session key
- Session Key: HMAC untuk autentikasi setiap pesan kritis
- Algoritma: AES-GMAC (256-bit)

**Deployment SAv5 masih rendah** di industri karena:
- Legacy RTU tidak mendukung SAv5
- Butuh manajemen kunci (PKI atau pre-shared)
- Kompleksitas konfigurasi`,

"opc-ua": `## OPC Classic vs OPC UA: Security Model

OPC UA (Open Platform Communications Unified Architecture) adalah standar interoperabilitas untuk pertukaran data industri yang paling modern dan komprehensif. Ini adalah evolusi besar dari OPC Classic.

### OPC Classic (OPC DA, OPC HDA, OPC AE)

OPC Classic dikembangkan pada 1996 berbasis teknologi Microsoft COM/DCOM.

**Keterbatasan OPC Classic:**
- **Windows-only**: bergantung pada Windows COM/DCOM
- **DCOM security nightmare**: konfigurasi firewall sangat kompleks
- **Tidak ada enkripsi bawaan**: data plaintext
- **Tidak ada autentikasi modern**: bergantung pada Windows authentication
- **Tidak bisa lintas platform**: tidak bisa di Linux, embedded
- **Multiple specs tidak terintegrasi**: DA (real-time data), HDA (historical), AE (alarms) terpisah

---

### OPC UA: Arsitektur Baru

OPC UA (2008) adalah rewrite total:
- **Platform independent**: Linux, Windows, macOS, embedded, mobile
- **Built-in security**: enkripsi dan autentikasi adalah bagian dari protokol
- **Unified information model**: semua aspek (data, historical, alarm) dalam satu spec
- **Service-oriented**: berbasis service model yang terstandarisasi
- **Scalable**: dari embedded microcontroller hingga cloud enterprise

---

### OPC UA Information Model

OPC UA menggunakan **address space** yang berbasis graf berorientasi objek:

\`\`\`
Root
  └── Objects
       ├── Server (OPC UA Server info)
       └── MyPlant
            ├── Boiler1
            │    ├── Temperature (Variable: current temp)
            │    ├── Pressure (Variable: current pressure)
            │    └── StartStop (Method: start/stop boiler)
            └── Pump1
                 ├── FlowRate (Variable)
                 └── MotorStatus (Variable)
\`\`\`

Setiap node memiliki:
- **NodeId**: identifier unik
- **BrowseName**: nama yang bisa di-browse
- **DataType**: Float, Int, String, dll.
- **AccessLevel**: read, write, executable

---

### OPC UA Security Model

Ini adalah keunggulan utama OPC UA:

**Three security levels:**

1. **None** — tidak ada keamanan (hanya untuk testing!)
2. **Sign** — pesan ditandatangani (integritas), tidak dienkripsi
3. **Sign & Encrypt** — pesan ditandatangani dan dienkripsi (production standard)

**Authentication:**
- **Anonymous**: tidak direkomendasikan untuk production
- **Username/Password**: enkripsi dengan server certificate
- **Certificate**: X.509 certificate-based (paling aman)

**Sertifikat OPC UA:**
\`\`\`
Client Certificate ──validates──→ Server Trust List
Server Certificate ──validates──→ Client Trust List
\`\`\`

Setiap OPC UA client dan server memiliki X.509 certificate. Trust harus dikonfigurasi secara eksplisit di kedua sisi — tidak ada trust otomatis.

---

### OPC UA Protocols

OPC UA bisa berjalan di atas beberapa transport:
- **OPC UA TCP** (port 4840): binary, paling efisien
- **HTTPS** (port 443): untuk web integration, lebih lambat
- **WebSockets**: untuk browser-based clients
- **MQTT + OPC UA PubSub**: untuk IIoT, cloud integration

---

### OPC UA di Ekosistem OT

**OPC UA sebagai lingua franca IIoT:**
\`\`\`
Sensor/PLC → OPC UA → Edge Gateway → Cloud (Azure/AWS)
DCS        → OPC UA → Historian    → Analytics
Robot      → OPC UA → MES          → ERP
\`\`\`

Hampir semua vendor OT sekarang mendukung OPC UA:
- Siemens: PLC S7-1500 built-in OPC UA server
- Rockwell: ControlLogix dengan add-on OPC UA
- Emerson: DeltaV OPC UA Gateway
- Historian: AVEVA PI, Ignition native OPC UA`,

"profinet": `## Profinet & Profibus

Profibus dan Profinet adalah dua standar fieldbus utama dari dunia Siemens/German industry — keduanya sangat dominan di Eropa dan sektor manufaktur global.

### Profibus

Profibus (Process Field Bus) dikembangkan 1989 oleh konsorsium German (Siemens, dll.) dan distandarisasi sebagai IEC 61158.

**Dua varian utama:**

**Profibus DP (Decentralized Periphery)**
- Untuk komunikasi antara PLC/DCS dan I/O remote, drive, HMI
- Kecepatan: hingga 12 Mbit/s
- Topologi: RS-485 bus (multi-drop)
- Max 125 slaves per segment, max 126 node total
- Deterministik: cycle time terprediksi
- Masih sangat banyak digunakan di instalasi existing

**Profibus PA (Process Automation)**
- Untuk instrumen proses di area berbahaya (Ex zone)
- Kecepatan lebih lambat (31.25 kbit/s) tapi catu daya via kabel yang sama
- Intrinsically safe (aman di area gas/debu berbahaya)
- Digunakan untuk: transmitter tekanan, suhu, flow, valve positioner
- Terhubung ke Profibus DP melalui coupler/link

**Profibus PA Topology:**
\`\`\`
PLC/DCS ──[Profibus DP]──[DP/PA Coupler]──[Profibus PA Trunk]
                                                   │
                               ┌────────────────────┤
                               │                    │
                           [TT-101]              [PT-201]
                        (Temp transmitter)   (Press transmitter)
\`\`\`

---

### Profinet

Profinet (Process Field Network) adalah evolusi Profibus ke Ethernet — dikembangkan awal 2000an, sekarang menjadi standar dominant untuk OT modern.

**Mengapa pindah dari Profibus ke Profinet:**
- Bandwidth jauh lebih tinggi
- Standar Ethernet (infrastructure bisa shared)
- Mudah integrasi ke jaringan IP
- Mendukung topologi yang lebih fleksibel (star, ring, daisy-chain)

**Tiga kelas Profinet (berdasarkan performance):**

| Kelas | Cycle Time | Penggunaan |
|-------|-----------|-----------|
| **RT (Real-Time)** | 1–10 ms | Standard automation |
| **IRT (Isochronous RT)** | 250 µs–1 ms | Motion control, sinkronisasi presisi |
| **Standard TCP/IP** | >10 ms | Commissioning, diagnostik |

**Profinet IRT** menggunakan TDMA (Time Division Multiple Access) untuk memberikan time slot deterministik — memungkinkan sinkronisasi sumbu robot hingga microsecond.

---

### Profinet vs Profibus: Perbandingan

| Aspek | Profibus DP | Profinet RT |
|-------|-------------|-------------|
| **Medium** | RS-485 (kabel shielded) | Ethernet (RJ45/fiber) |
| **Speed** | Max 12 Mbit/s | 100 Mbit/s / 1 Gbit/s |
| **Cycle time** | 1–10 ms | < 1 ms (IRT) |
| **Topologi** | Linear bus | Flexible (star, ring, line) |
| **Max distance** | 1200 m (9.6 kbps) | 100 m per segment (copper) |
| **Device count** | 125 per segment | Per switch port |
| **IP address** | Tidak ada | Ya (setiap device punya IP) |
| **Security** | Tidak ada | PROFINET Security (ISO 15745-5) |

---

### Keamanan Profibus/Profinet

**Profibus DP**: tidak ada mekanisme keamanan — siapa yang bisa akses bus bisa mengirim perintah.

**Profinet**: karena berbasis Ethernet, lebih rentan:
- Bisa discan dengan network scanner
- Bisa di-sniff (Wireshark memiliki Profinet dissector)
- LLDP (Link Layer Discovery Protocol) mengekspos informasi device
- **PROFINET Security** (baru): autentikasi dan enkripsi (masih dalam adopsi awal)

**Praktik keamanan:**
- Profinet network harus di-isolated di VLAN tersendiri
- Tidak boleh ada perangkat IT di jaringan Profinet
- Firmware update harus dari trusted source
- Monitor untuk unauthorized LLDP advertisements`,

"ethernet-ip": `## EtherNet/IP & CIP

EtherNet/IP (Ethernet Industrial Protocol) adalah protokol jaringan industri yang dikembangkan oleh Rockwell Automation dan distandarisasi oleh ODVA. Ini adalah protokol dominan di Amerika Utara, terutama di sektor manufaktur.

### Apa itu CIP?

**CIP (Common Industrial Protocol)** adalah protokol aplikasi yang menjadi fondasi keluarga besar protokol industri:

\`\`\`
EtherNet/IP = CIP di atas Ethernet TCP/UDP
DeviceNet   = CIP di atas CAN bus
ControlNet  = CIP di atas ControlNet physical layer
CompoNet    = CIP di atas RS-485
\`\`\`

Keunggulan: device yang sama bisa berkomunikasi via media yang berbeda dengan stack protokol yang sama di level aplikasi.

---

### Arsitektur EtherNet/IP

**Dua tipe koneksi:**

**1. Explicit Messaging (TCP, port 44818)**
- Request-Response, mirip HTTP
- Untuk konfigurasi, diagnostik, non-time-critical data
- Cocok untuk: parameter upload/download, troubleshooting

**2. Implicit Messaging / I/O Messaging (UDP, port 2222)**
- Cyclic, real-time data exchange
- Producer-Consumer model: device "produce" data, controller "consume"
- Cycle time bisa < 1 ms
- Untuk: I/O data exchange, motion control

---

### EDS File & Electronic Data Sheet

Setiap EtherNet/IP device memiliki **EDS (Electronic Data Sheet)** file — seperti "driver" yang mendeskripsikan:
- Parameter yang tersedia
- Objek CIP yang didukung
- Connection point
- I/O Assembly size

Engineer download EDS file dari vendor website dan import ke Studio 5000 atau engineering tool lain.

---

### CIP Object Model

CIP menggunakan model berorientasi objek:

**Objek Standar CIP (setiap device harus punya):**
- **Identity Object** (Class 0x01): vendor ID, device type, serial number
- **Message Router Object** (0x02): routing pesan ke object lain
- **Assembly Object** (0x04): packaging I/O data untuk transport
- **Connection Manager** (0x06): manage koneksi

**Class Codes Umum:**
\`\`\`
0x01 Identity
0x04 Assembly
0x06 Connection Manager
0x0A DLR (Device Level Ring) — untuk ring topology
0xAC EtherNet/IP Link
\`\`\`

---

### Device Level Ring (DLR)

Salah satu fitur unggulan EtherNet/IP adalah **DLR** — ring topology untuk fault tolerance:

\`\`\`
PLC ──────────────────────────────────────────── PLC
  │                                              │
Drive1 ── Drive2 ── Drive3 ── IO1 ── IO2 ── IO3
                                              (Ring)
\`\`\`

Jika satu kabel putus, traffic dialihkan via jalur ring lain. Recovery time < 3ms.

---

### Perbandingan dengan Profinet

| Aspek | EtherNet/IP | Profinet |
|-------|-------------|---------|
| **Asal** | Rockwell/ODVA (US) | Siemens/PI (EU) |
| **Standard body** | ODVA | PROFIBUS International |
| **Market dominance** | Amerika Utara | Eropa, Asia |
| **Sync precision** | CIPsync (IEEE 1588) | IRT (sangat presisi) |
| **Safety version** | CIP Safety | PROFIsafe |
| **Motion** | CIP Motion | PROFIdrive |
| **Protocol transport** | TCP/UDP | Ethernet frame direct |`,

"topologies": `## Plant Network Topologies: Star, Ring, Redundant

Desain topologi jaringan di OT environment bukan hanya soal performa — ini tentang **keandalan**, **determinisme**, dan **ketersediaan** yang tidak bisa berkompromi dengan downtime.

### Star Topology

\`\`\`
         [Switch Pusat]
        /   |   |    \\
       /    |   |     \\
    PLC1  PLC2 HMI  Historian
\`\`\`

**Kelebihan:**
- Sederhana, mudah di-troubleshoot
- Fault isolation: masalah satu device tidak memengaruhi lain
- Mudah di-expand (tambah port switch)
- Kinerja tinggi (setiap device punya dedicated bandwidth)

**Kelemahan:**
- **Single point of failure**: jika switch pusat mati, semua terputus
- Untuk OT mission-critical, butuh redundant switch

**Penggunaan:** Area control lokal (Level 1-2), workstation network (Level 2)

---

### Ring Topology

\`\`\`
[Switch A] ── [Switch B] ── [Switch C]
     │                           │
     └───────────────────────────┘
              (ring closure)
\`\`\`

Ring memberikan **redundant path** — jika satu link putus, traffic mengalir via arah sebaliknya.

**MRP (Media Redundancy Protocol):**
Standar ring redundancy untuk Profinet/Ethernet industri:
- Satu switch menjadi **MRM (Media Redundancy Manager)**
- MRM memblok salah satu port untuk mencegah loop
- Saat link putus, MRM membuka port yang diblok
- Reconfiguration time: < 200ms (MRP) atau < 30ms (Fast MRP)

**RSTP (Rapid Spanning Tree Protocol):**
IEEE 802.1w — digunakan di IT network dan beberapa OT:
- Convergence time: < 1 detik
- Kurang deterministik dari MRP untuk OT

---

### Redundant Switch Architecture (HIPER-Ring)

Untuk keandalan lebih tinggi, digunakan **redundant switch pairs**:

\`\`\`
[Switch A1] ────────── [Switch A2]  ← Redundant pair
   │    │                │    │
  PLC1  │              PLC2   │
        │                     │
[Switch B1] ────────── [Switch B2]  ← Redundant pair
   │    │                │    │
  HMI   └────────────────┘  Historian
\`\`\`

Setiap critical device terhubung ke dua switch yang berbeda.

---

### Parallel Redundancy Protocol (PRP)

PRP adalah standar IEC 62439-3 untuk jaringan **zero-downtime** — tidak ada switchover, tidak ada packet loss saat link failure.

\`\`\`
Device dengan dual NIC:
          ┌──────┐
          │ Node │
          └──┬───┘
          ↙     ↘
   LAN A          LAN B
   (Network A)    (Network B)
\`\`\`

**Cara kerja:**
- Device mengirim **setiap frame dua kali** — satu ke LAN A, satu ke LAN B
- Penerima menerima kedua frame, duplicate discarded
- Jika LAN A gagal: traffic tetap mengalir via LAN B
- **Zero recovery time** — tidak ada paket yang hilang

**Penggunaan:** Substation protection (IEC 61850), safety-critical OT

---

### HSR (High-availability Seamless Redundancy)

Versi ring dari PRP — IEC 62439-3:
- Device dalam ring, setiap frame dikirim dua arah
- Zero-time failover seperti PRP tapi untuk topologi ring
- Digunakan di power grid automation

---

### Panduan Desain Topologi OT

| Level | Rekomendasi Topologi |
|-------|---------------------|
| Level 0-1 (Field) | Profibus/Profinet ring, DeviceNet |
| Level 1-2 (Control) | Redundant switch + MRP ring |
| Level 2-3 (Supervisory) | Redundant star dengan PRP/HSR untuk kritikal |
| Level 3 (Site) | Dual-path fiber, redundant core switch |`,

"segmentation": `## Segmentasi: Zones & Conduits (IEC 62443)

Segmentasi jaringan adalah kontrol keamanan paling fundamental di OT environment. IEC 62443 memberikan model konseptual yang kuat: **Zones dan Conduits**.

### Mengapa Segmentasi OT Berbeda dari IT?

Di IT, segmentasi relatif mudah: VLAN, firewall, microsegmentation.

Di OT, segmentasi lebih kompleks karena:
- Protokol OT (Modbus, Profinet) tidak dirancang untuk firewall
- Latency firewall bisa mengganggu real-time control
- Legacy device tidak support VLAN
- Vendor support requirements sering membutuhkan "wide open" akses

---

### IEC 62443: Zone Model

**Security Zone** adalah pengelompokan logical aset berdasarkan:
- Fungsi yang sama
- Requirement keamanan yang sama
- Kepercayaan yang sama (trust level)

**Prinsip pembentukan zone:**
\`\`\`
1. Identifikasi semua aset
2. Kelompokkan berdasarkan fungsi dan kepercayaan
3. Definisikan Security Level (SL) target per zone
4. Tentukan komunikasi yang diperlukan antar zone
5. Implementasi kontrol di "conduit"
\`\`\`

**Contoh Zone di pabrik:**
\`\`\`
Zone 1: Safety Zone (SIS controller) — SL 4
Zone 2: Process Control Zone (DCS, PLC) — SL 3
Zone 3: Supervisory Zone (SCADA, HMI) — SL 2
Zone 4: Manufacturing Zone (MES, Engineering) — SL 2
Zone 5: Enterprise Zone (ERP, IT) — SL 1
\`\`\`

---

### Conduit

**Conduit** adalah "jalur" komunikasi yang terkontrol antara dua atau lebih zone. Conduit bukan hanya firewall — ini mencakup semua mekanisme kontrol komunikasi:

- Network firewall dengan rule spesifik
- Application-layer gateway (protocol-aware firewall)
- Data diode (untuk one-way transfer)
- VPN tunnel (untuk remote access)

**Aturan conduit IEC 62443:**
- Conduit harus memiliki SL minimal sama dengan zone terendah yang dihubungkan
- Setiap communication path harus melalui conduit
- Tidak ada direct connection antara zone berbeda tanpa conduit

---

### Security Level (SL) IEC 62443

SL mendefinisikan target ketahanan terhadap ancaman:

| SL | Deskripsi | Target Attacker |
|----|-----------|----------------|
| **SL 1** | Perlindungan dasar | Kesalahan tidak sengaja |
| **SL 2** | Perlindungan dari serangan tidak targeted | Hacker umum, malware generic |
| **SL 3** | Perlindungan dari serangan targeted | Attacker dengan resource & kemampuan |
| **SL 4** | Perlindungan tertinggi | Nation-state, APT dengan resource sangat besar |

---

### Implementasi Segmentasi: Firewall Rules

**Prinsip "Default Deny"** — semua traffic diblok kecuali yang secara eksplisit diizinkan:

\`\`\`
# Contoh firewall rules antara Level 3 dan Level 2:

ALLOW  10.3.0.0/24  →  10.2.1.5:502   (SCADA server baca Modbus dari PLC1)
ALLOW  10.3.0.0/24  →  10.2.1.6:102   (S7 communication ke PLC2)
ALLOW  10.2.0.0/24  →  10.3.0.10:4840 (OPC UA dari Level 2 ke Historian Level 3)
DENY   ALL          →  ALL             (semua lain diblok)
\`\`\`

---

### Industrial DMZ (IDMZ) sebagai Conduit

Sudah dibahas di Level 1, tapi dalam konteks IEC 62443:
- IDMZ adalah **conduit zone** antara Enterprise Zone dan Site Zone
- Firewall A dan B adalah control di conduit
- Historian relay di IDMZ adalah **unidirectional conduit implementation**

---

### Common Segmentation Mistakes di OT

❌ **Flat network**: semua PLC, HMI, server di satu VLAN
❌ **IT-OT same domain**: OT devices di domain AD yang sama dengan laptops
❌ **Unrestricted historian access**: business user bisa query OT historian langsung
❌ **Remote vendor VPN**: vendor bisa akses tanpa batas semua device setelah VPN connect
❌ **Segmentasi hanya di firewall**: lupa bahwa USB, serial, dan WiFi juga perlu dikendalikan`,

"remote-access": `## Remote Access: Jump Host, Vendor VPN, ZTNA

Remote access adalah salah satu risiko terbesar di OT environment. Hampir semua insiden OT besar melibatkan remote access yang tidak aman — dari Colonial Pipeline hingga Oldsmar Water Plant.

### Mengapa Remote Access Berisiko Tinggi di OT

1. **Vendor perlu akses rutin** — setiap vendor peralatan (Siemens, ABB, Schneider) perlu support dan update
2. **Engineer jarak jauh** — untuk monitoring dan troubleshooting 24/7
3. **Legacy tools** — TeamViewer, VNC, RDP sering dipasang tanpa security yang memadai
4. **No MFA** — satu credential cukup untuk masuk ke sistem kritis

---

### Anti-Pattern yang Harus Dihindari

❌ **TeamViewer/AnyDesk langsung ke HMI**
- Tidak ada audit trail
- Password sering di-share ke banyak pihak
- Tidak ada time-limited access

❌ **VPN tanpa MFA**
- Credential bisa dicuri (phishing, dark web)
- Colonial Pipeline dibobol via legacy VPN tanpa MFA

❌ **Vendor VPN dengan akses tak terbatas**
- Vendor ABC bisa akses semua device, bukan hanya device mereka
- Tidak ada segregasi per vendor

❌ **RDP ke EWS/HMI dari internet**
- RDP sering punya vulnerability (BlueKeep, DejaBlue)
- Brute force attack sangat umum di port 3389

---

### Jump Server / Bastion Host

Jump server (bastion host) adalah server perantara yang harus dilewati sebelum mengakses OT internal:

\`\`\`
External User → [Internet] → [Firewall] → [Jump Server di IDMZ] → [OT Network]
                                              │
                                    Session recording
                                    MFA enforcement
                                    Access approval workflow
                                    Time-limited sessions
\`\`\`

**Fitur jump server yang baik:**
- **MFA wajib** (TOTP, hardware token, SmartCard)
- **Session recording** — semua keystrokes, screen direkam
- **Privileged Access Management (PAM)** — password vault, check-in/check-out
- **Just-in-time access** — akses hanya saat dibutuhkan, expire otomatis
- **Dual approval** — akses kritis butuh approval dari dua orang
- **Asset scope** — vendor X hanya bisa akses asset vendor X, tidak yang lain

**Produk PAM/Jump server:**
- CyberArk Privileged Access Manager
- BeyondTrust Privileged Remote Access
- Delinea Secret Server
- Open source: Apache Guacamole (HTML5 RDP/VNC/SSH)

---

### Vendor Remote Access Framework

**Best practice untuk vendor akses:**
\`\`\`
1. Vendor request akses → Approval workflow
2. OT engineer approve → Session key generated (time-limited)
3. Vendor connect ke jump server (MFA)
4. Jump server connects ke specific device only
5. Session recorded, audited
6. Session auto-expire setelah waktu yang disetujui
7. Vendor bisa di-kick kapan saja oleh OT engineer
\`\`\`

---

### Zero Trust Network Access (ZTNA) di OT

**Traditional VPN**: "setelah masuk jaringan, percaya sepenuhnya"
**ZTNA**: "verifikasi identitas dan konteks SETIAP akses, tidak ada implicit trust"

Prinsip Zero Trust:
- **Never trust, always verify** — verifikasi identitas, device health, lokasi
- **Least privilege** — akses minimal yang diperlukan
- **Assume breach** — desain seolah sudah ada penyerang di dalam
- **Microsegmentation** — batas kepercayaan sekecil mungkin

**Implementasi ZTNA di OT (masih emerging):**
- **Software-defined perimeter**: akses ke device spesifik, bukan ke jaringan
- **Continuous verification**: tidak hanya saat login tapi sepanjang sesi
- **Device posture check**: pastikan device yang akses memenuhi policy (patch level, AV)

---

### Checklist Keamanan Remote Access OT

✅ Tidak ada VPN tanpa MFA
✅ Semua remote session direcord
✅ Jump server wajib untuk akses ke Level 2 ke bawah
✅ Akses vendor dibatasi ke device vendor tersebut
✅ Time-limited access dengan expiry otomatis
✅ Review dan revoke akses vendor yang tidak aktif
✅ Monitoring anomali: akses di luar jam kerja, transfer data besar`,

// MODULE 2-5
"passive-vs-active": `## Passive vs Active Discovery di OT

Asset discovery adalah fondasi keamanan OT — kamu tidak bisa melindungi apa yang tidak kamu ketahui. Namun pendekatan discovery di OT harus sangat berbeda dari IT.

### Mengapa Active Scanning Berbahaya di OT

Active scanning (seperti Nmap) mengirim probe packets ke setiap device untuk mendapatkan respons. Di IT network, ini aman. Di OT network, ini bisa **mematikan peralatan**.

**Alasan:**
- PLC lama dirancang saat "jaringan aman" — tidak ada proteksi terhadap flood packets
- Scan Nmap bisa mengakibatkan PLC **buffer overflow** atau **CPU overload**
- Beberapa PLC model lama reboot ketika menerima paket yang tidak dikenali
- **Siemens S7-300**: ping flood bisa menyebabkan CPU stop
- **Allen-Bradley Micro850**: beberapa scan type menyebabkan freeze

**Insiden nyata:** Pada beberapa assessment OT, tim security tidak sengaja menghentikan proses produksi karena melakukan Nmap scan di jaringan PLC.

---

### Passive Network Monitoring

Passive discovery hanya **mendengarkan** traffic yang sudah ada — tidak mengirim paket baru:

\`\`\`
OT Network ──[Mirror Port / TAP]──→ Passive Sensor
                                      │
                     (hanya mendengar, tidak berbicara)
\`\`\`

**Teknik passive discovery:**
1. **Port mirroring (SPAN)**: switch menduplikasi traffic ke port monitoring
2. **Network TAP (Test Access Point)**: hardware device di inline kabel, passive copy
3. **Passive ARP monitoring**: observe ARP requests/replies untuk temukan IP-MAC mapping
4. **Protocol dissection**: decode Modbus, Profinet, EtherNet/IP traffic untuk identify devices

**Apa yang bisa ditemukan secara pasif:**
- IP dan MAC address setiap device
- Vendor (dari MAC OUI prefix)
- Protokol yang digunakan (Modbus, EtherNet/IP, Profinet)
- Komunikasi pattern (siapa bicara dengan siapa)
- Firmware versi (dari protocol responses yang normal)
- Anomali traffic

---

### Tools Passive OT Discovery

**Zeek (Bro)**
- Framework network analysis open source
- Memiliki plugin untuk protocol OT (Modbus, DNP3, EtherNet/IP)
- Output: log files yang bisa di-analyze
- Digunakan di Dragos dan Claroty sebagai basis

**Wireshark**
- Packet capture dan analysis
- Mendukung dissector Modbus, DNP3, Profinet, EtherNet/IP, BACnet
- Manual analysis, tidak otomatis untuk asset inventory

**Vendor OT Security Platforms (baca detail di modul berikutnya):**
- Claroty, Nozomi, Dragos — semua berbasis passive monitoring

---

### Kapan Active Discovery Boleh Dilakukan?

Jika active discovery benar-benar diperlukan di OT:

1. **Izin tertulis** dari pemilik sistem
2. **Jadwal maintenance window** — saat proses sedang shutdown
3. **Test di environment staging** terlebih dahulu
4. **Scan ringan** — bukan Nmap default, tapi ping sweep + banner grab saja
5. **Dimulai dari device yang baru dan diketahui aman** untuk di-scan
6. **Engineering team standby** untuk respons cepat jika ada masalah
7. **Vendor-approved tools** — beberapa vendor menyediakan asset discovery tool khusus`,

"why-hard": `## Mengapa Asset Inventory Sulit di OT

"Anda tidak bisa melindungi apa yang tidak Anda tahu ada" — ini klise di keamanan siber. Di OT, masalah ini jauh lebih dalam dari yang terlihat.

### Alasan 1: Tidak Ada "Register" Aset yang Akurat

Di IT, kamu bisa query Active Directory untuk daftar semua komputer. Di OT:
- Device lama tidak punya management interface
- PLC tidak "announce" dirinya ke network
- Banyak device terhubung via serial (RS-485), tidak via Ethernet
- Dokumen as-built sering tidak diupdate sejak commissioning 20 tahun lalu

### Alasan 2: Heterogenitas Vendor dan Protokol yang Ekstrem

Satu pabrik bisa punya:
- Siemens PLC di satu lini
- Allen-Bradley di lini lain
- Omron di area packing
- Schneider DCS di utility
- Masing-masing vendor punya tool sendiri, tidak ada unified view

### Alasan 3: Legacy Device Tidak Bisa Di-query Secara Aman

Seperti dibahas di lesson sebelumnya — active scan bisa crash legacy device.

### Alasan 4: Koneksi Serial (Non-Ethernet)

Banyak RTU dan sensor masih terhubung via RS-485 Modbus serial, yang tidak terlihat oleh network scanner berbasis Ethernet sama sekali.

### Alasan 5: Vendor Shadow IT

Vendor memasang laptop atau panel sendiri untuk remote access:
- "Temporary" yang jadi permanent
- Tidak dilaporkan ke tim OT security
- Sering punya koneksi cellular (4G) yang bypass semua network control

### Alasan 6: Operational Constraints

- Tidak bisa shutdown sistem untuk audit
- Engineer produksi tidak punya waktu untuk dokumentasi
- Security budget terbatas

---

### Pendekatan Praktis untuk OT Asset Inventory

**Phase 1: Document Review**
- Kumpulkan P&ID, network diagram, PLC list dari engineering
- Review as-built documentation
- Wawancara engineer dan teknisi
- Cari network diagram lama (bahkan yang di kertas)

**Phase 2: Passive Network Discovery**
- Pasang TAP/mirror port di semua switch
- Deploy passive monitoring tool (Nozomi, Claroty, atau Zeek)
- Biarkan berjalan 1–2 minggu untuk capture semua communication pattern

**Phase 3: Physical Walkthrough**
- Masuk ke setiap panel kontrol, catat semua device
- Foto label name plate (vendor, model, serial number, firmware)
- Dokumentasikan koneksi serial yang tidak terlihat di network

**Phase 4: Reconciliation**
- Bandingkan hasil document review, passive discovery, physical walkthrough
- Identifikasi "unknown" device yang tidak ada di dokumen
- Identifikasi device di dokumen yang tidak ditemukan (sudah diganti?)

**Phase 5: Maintain (Ongoing)**
- Update inventory setiap ada perubahan (change management process)
- Alert untuk new device yang tidak dikenal di jaringan
- Review berkala (quarterly)`,
};
