# Desain startup-skills v1

Status dokumen — disetujui pengguna. Root proyek di Codex adalah `D:\Documents\skills\startup-skills`.

## Tujuan dan batas rilis

startup-skills membantu coding agent membangun dan memelihara aplikasi web dan mobile dari brief sampai hasil terintegrasi yang bisa dijalankan, direview, dan diuji. Targetnya adalah mengurangi pekerjaan ulang, durasi agent, dan token sambil memenuhi kriteria penerimaan. Workflow memberi perhatian khusus pada alur pengguna, kualitas visual, kontrak antarlapisan, dan bukti perilaku aplikasi.

V1 mencakup fresh build, fitur baru, bug fix, refactor, onboarding aplikasi existing, dan melanjutkan pekerjaan lintas sesi. Dukungan distribusi dan pengujian mencakup Codex, Claude Code, Antigravity, dan OpenCode. DevOps, provisioning cloud, deployment produksi, serta distribusi aplikasi ke app store ditunda. Scaffold boleh mencakup tooling pengembangan dan CI dasar untuk build dan pengujian.

Hindari onboarding menyeluruh untuk perubahan lokal, dokumen yang menyalin satu sama lain, pemilihan stack berdasarkan kebiasaan, approval berulang untuk keputusan yang sama, dan pembagian kerja yang menunda integrasi.

## Pendekatan yang dipilih

| Pendekatan | Trade-off |
|---|---|
| Workflow menyeluruh yang aktif otomatis | Memberi cakupan proses konsisten. Biaya startup, konteks, dan langkah ekstra meningkat pada tugas kecil. |
| Kumpulan skill yang sebagian besar dipanggil manual | Mudah diadaptasi dan dipasang satuan. Pengguna perlu menyusun urutan dan menjaga handoff sendiri. |
| Orkestrasi adaptif dengan skill mandiri | Satu titik masuk bisa memilih jalur yang sesuai, sementara skill individual tetap berguna. Routing dan referensi perlu diuji pada setiap platform. |

Pendekatan ketiga dipilih. Superpowers menjadi acuan untuk orkestrasi dan disiplin verifikasi. Matt Pocock Skills menjadi acuan untuk komposisi, vertical slices, dan dependensi eksplisit. startup-skills menambahkan handoff desain aplikasi, UI yang bisa diteruskan FE, kontrak antarlapisan, dan QA web/mobile.

## Skill dan hasil kerjanya

| Skill | Pemilik dan output |
|---|---|
| `start` | Orchestrator. Memilih jalur, scope, approval yang berlaku, dan pekerjaan siap jalan. Mengoordinasikan integrasi dan penyelesaian. |
| `onboarding` | Orchestrator. Memetakan repo secara ringkas lalu menelusuri domain terdampak dan dependensinya. Memakai dokumen yang sudah ada. |
| `product-discovery` | PM. Menggali kebutuhan yang belum terjawab, menyusun PRD dan modul produk, serta memeriksa kesiapan untuk Principal, Design, dan QA dalam satu skill. |
| `architecture` | Principal Engineer. Menentukan stack, batas modul, desain data, kontrak integrasi, dan keputusan teknis yang diperlukan. |
| `scaffold` | Principal Engineer. Menyiapkan fondasi bersama dan membuktikan aplikasi serta dependensi lokal bisa dijalankan. BE dan FE melengkapi kebutuhan spesifik modul. |
| `ui-ux-design` | Design Engineer. Menyusun arah desain, alur dan screen, design tokens, UI presentasional, serta preview yang dapat direview. |
| `planning` | Principal Engineer. Menyusun vertical slices, dependensi, ruang lingkup perubahan, referensi, dan cara memverifikasi setiap slice. |
| `backend-engineering` | Backend Engineer. Mengimplementasikan aturan domain, persistence, API, dan unit, integration, serta contract tests yang relevan. |
| `frontend-engineering` | Frontend Engineer. Menghubungkan UI dengan data nyata, routing, state, dan perilaku aplikasi. Memiliki unit, component, dan integration tests yang relevan. |
| `code-review` | Reviewer. Memeriksa diff serta kesesuaian dengan spesifikasi. Melaporkan temuan dengan lokasi, dampak, dan severity. Review independen untuk perubahan signifikan jika platform mendukung. |
| `qa-engineering` | QA Engineer. Menurunkan skenario dari perilaku produk, mengotomatisasi alur penting, melakukan exploratory testing sesuai risiko, dan melaporkan bukti. |
| `debugging` | Lintas role. Mengumpulkan bukti, mengisolasi penyebab, memperbaiki secara terukur, dan menguji regresi. |

## Fresh build dan handoff

1. **Produk.** PM merekam tujuan, aktor dan akses, scope rilis, platform, aturan dan skenario bisnis, hasil yang dapat diuji, dan batasan yang relevan. PRD memuat keputusan global. Dokumen domain memuat detail fitur, skenario gagal beserta hasilnya, state bisnis jika relevan, dan dependensi. PM menilai apakah Principal dapat merancang sistem, Design dapat merancang interaksi, dan QA dapat menentukan hasil yang benar. Persetujuan produk menetapkan acuan untuk ketiganya.
2. **Arsitektur, UX, dan QA.** Principal dan Design bekerja paralel dari baseline produk. QA bisa mulai menilai testability dan menyiapkan skenario. Principal memilih stack paling sederhana yang memenuhi kebutuhan aplikasi dan batasan operasional. Preferensi stack adalah masukan opsional. PM memiliki proses dan aturan bisnis, Design memiliki user flows dan navigasi, Principal memiliki system flows dan kontrak. Mereka menyelaraskan kebutuhan data, aksi, state, error, izin, dan batasan performa pada bagian yang saling bergantung.
3. **Fondasi dan rencana.** Setelah keputusan relevan disetujui, Principal menyiapkan fondasi lokal dan CI dasar sesuai kebutuhan. Verifikasi mencakup build, test dasar, dan sambungan antarlapisan jika relevan. Rencana bisa dimulai saat kontrak dan kebutuhan UX cukup stabil. Setiap slice menghasilkan perilaku yang dapat didemokan atau diuji. Plan mencatat dependensi, cakupan edit, tautan sumber, kriteria penerimaan, dan bukti penyelesaian.
4. **Desain lengkap.** Design memprioritaskan desain, URL, screenshot, brand guidelines, dan aset pengguna. Jika ada celah, cari secara paralel lewat galeri seperti Dribbble, Behance, Pinterest, dan aplikasi live yang relevan. Saring dengan metadata dan thumbnail, lalu periksa kandidat terkuat. Tampilkan maksimal sekitar tiga arah yang berbeda dengan preview, sumber, alasan, dan rekomendasi. Lewati sumber yang terblokir dan laporkan keterbatasannya jika diminta spesifik. Periksa izin aset sebelum reuse. Target awal 30–60 detik untuk riset standar adalah sasaran pengujian. Setelah arah dipilih, review screen kunci lebih awal, lalu lengkapi semua screen dalam scope dan state penting.
5. **UI dan implementasi.** Design Engineer membangun presentation layer menggunakan stack dan standar proyek. Preview interaktif memakai komponen yang sama dengan aplikasi serta fixtures yang terisolasi. Review render aktual pada layar dan state relevan, termasuk hierarki visual, konsistensi, aksesibilitas, dan responsivitas. Feedback pengguna diterapkan pada komponen yang terdampak dan dirender ulang. Perubahan aturan atau kontrak dikembalikan ke pemiliknya. FE menyambungkan komponen yang telah disetujui ke perilaku produksi. BE bisa memulai bagian yang kontraknya siap sewaktu desain visual dilengkapi. Sumber kontrak menyesuaikan stack, misalnya OpenAPI untuk REST. Generator dipakai jika tersedia untuk tipe, client, dan validasi schema.
6. **Integrasi dan QA.** Integrasikan slice segera setelah siap. Engineer membuktikan pekerjaannya dengan pengecekan pada lapisan yang tepat. QA memakai Playwright untuk web dan Maestro untuk mobile sebagai default, dengan tooling existing sebagai pilihan pertama untuk maintenance. Kriteria penerimaan PM menentukan hasil, UX flow menentukan rute interaksi. Gunakan data uji terisolasi, smoke untuk alur kritis, regresi sesuai dampak, dan exploratory testing selektif. Code review memblokir temuan kritis atau tinggi. Debugging membedakan defect produk, test, environment, dan ambiguitas requirement. Retry yang berhasil tetap dilaporkan sebagai flaky. Laporkan pemeriksaan yang lulus, gagal, atau belum bisa dijalankan.

## Maintenance, konteks, dan eksekusi

- **Existing dengan dokumentasi.** Validasi bagian relevan terhadap repo. Jika dokumen dan implementasi berbeda, bedakan perilaku yang diamati dari kebijakan yang dikonfirmasi. Tanyakan konflik yang mengubah keputusan produk bila sumber yang tersedia belum menjawabnya.
- **Existing tanpa dokumentasi lengkap.** Gunakan onboarding progresif dengan pemeriksaan global singkat dan pendalaman modul sesuai tugas. Untuk fix kecil, baca jalur kode, instruksi, dan tes terkait. Pertahankan stack, pola, dan tooling existing selama cocok.
- **Jalur perubahan.** Fitur baru dimulai dengan analisis dampak. Bug dimulai dengan reproduksi dan tes regresi bila memungkinkan. Refactor menjaga perilaku lewat verifikasi yang relevan. Gunakan test-first untuk logika yang bisa diuji dan verifikasi visual untuk perubahan styling. Tambah planning, review, dan pengujian sesuai risiko.
- **Sumber konteks.** Simpan informasi global di PRD, arsitektur, atau desain. Kelompokkan detail per domain dan pecah jika terlalu besar. Dokumen pendamping dibuat ketika ada kegunaan nyata. Gunakan kontrak, kode, tes, dan design tokens sebagai sumber masing-masing. `.startup-skills/config.yaml` serta `.startup-skills/project.md` bersifat opsional. Pakai `AGENTS.md` atau dokumentasi existing bila sudah berfungsi sebagai peta. Plan menyimpan status dan blocker. Saat resume, cocokkan plan dengan Git dan bukti verifikasi.
- **Penjadwalan.** Prioritaskan pekerjaan yang membuka dependensi. Kerjakan tugas kecil langsung. Delegasikan pekerjaan independen jika dukungan platform serta penghematan waktu membenarkannya. Beri setiap pelaksana cakupan file, input, dan hasil yang diminta. Kalau terblokir, lanjutkan tugas independen dan ganti hipotesis berdasarkan bukti sebelum mencoba lagi.
- **Status slice.** Slice siap dikerjakan ketika dependensi dan approval yang berlaku terpenuhi. Slice selesai ketika kode terintegrasi dan pemeriksaan yang diwajibkan oleh rencananya lulus. Simpan alasan dan tindakan berikutnya untuk slice yang masih terblokir.
- **Otonomi.** Balanced adalah default. User menyetujui baseline produk, arah dan hasil visual yang relevan, serta keputusan arsitektur besar. Approval plan bergantung pada risiko. Guided memperluas kesempatan review dan Autonomous menyerahkan lebih banyak keputusan rutin kepada agent. Pertanyaan bisnis yang tidak bisa diputuskan dari konteks dan tindakan yang membutuhkan otorisasi tetap dibawa ke pengguna.
- **Git.** Ikuti aturan repo. Pakai branch kerja yang sesuai dan worktree selektif untuk isolasi pekerjaan paralel. Tentukan satu pemilik file bersama, lindungi perubahan user, dan integrasikan bertahap. Saat commit diizinkan, buat commit atomik dengan konvensi repo atau Conventional Commits sebagai default. Penggabungan ke main, push, dan pembuatan PR mengikuti otorisasi pengguna.

## Distribusi

Pelihara satu sumber untuk 12 skill. Simpan instruksi inti di `SKILL.md` dan muat pengetahuan spesialis sesuai kebutuhan. Specialist skills dan dokumentasi resmi bersifat opsional sesuai stack dan tugas. Paket rilis memuat referensi dan template yang ditunjuk, termasuk pada distribusi skill satuan.

Codex dan Claude Code memakai plugin melalui marketplace repo dengan manifest masing-masing. Antigravity dan OpenCode memakai paket rilis yang bisa dipasang di `.agents/skills/`. OpenCode juga dapat memakai `.opencode/skills/`. Paket native Antigravity dapat ditambahkan bila ada kebutuhan distribusi. `start` adalah entry point otomatis yang diutamakan. Semua skill dapat dipanggil eksplisit sesuai dukungan platform. Gunakan discovery bawaan sebelum mempertimbangkan startup hook. Fallback untuk host tanpa subagent adalah eksekusi langsung atau berurutan.

## Bukti kesiapan v1

| Pengujian | Bukti |
|---|---|
| Distribusi pada empat platform | Instalasi bersih, invocation eksplisit, routing natural-language, referensi dapat dibuka, dan satu perubahan maintenance kecil dapat diselesaikan. |
| Fresh build web dan mobile | Web booking bekerja end-to-end dengan backend nyata dan UI yang disetujui. Satu alur mobile terverifikasi di perangkat atau emulator. |
| Maintenance dan resume | Reschedule pada repo terdokumentasi, fix format harga pada repo existing, serta perbaikan perebutan slot dan resume dari sesi baru. |
| Benchmark | Mulai dari agent tanpa skill tambahan, kemudian bandingkan Superpowers dan Matt Pocock Skills dengan input, model, tooling, dan kriteria yang sebanding. Ukur kualitas, durasi aktif, waktu menunggu pengguna, token yang tersedia, dan rework. Pisahkan biaya setup. |

V1 siap untuk diuji pengguna jika alur kritis lulus, temuan kritis dan tinggi tertutup, dan batasan pengujian terlihat jelas. Keunggulan waktu dan token baru dapat diklaim berdasarkan hasil perbandingan. Deployment dibahas kembali setelah workflow inti memenuhi ekspektasi.

Setiap platform harus bisa menjalankan workflow lewat pemanggilan eksplisit. Uji dan laporkan routing dari permintaan biasa per platform. Jika discovery bawaan kurang andal, dokumentasikan cara memanggil `start` secara eksplisit. Integrasi tambahan layak dipertimbangkan jika hasil uji menunjukkan kebutuhan yang sepadan dengan biaya startup dan pemeliharaan.

## Keputusan yang didelegasikan untuk implementasi

Builder memilih scaffolding dan format checks termudah yang memenuhi proses distribusi, struktur template, fixtures benchmark yang dapat diulang, nama pengaturan konfigurasi, dan teknik validasi tiap platform. Ambang durasi absolut belum ditetapkan. Tetapkan baseline dari percobaan awal serta laporkan keterbatasannya sebelum membuat target performa tetap.
