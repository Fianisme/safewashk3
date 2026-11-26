export const sopSteps = [
  {
    id: 1,
    number: "01",
    title: "Persiapan",
    bg: "#F59E0B",
    description:
      "Sebelum menyalakan mesin apa pun, lakukan inspeksi menyeluruh pada area kerja dan kelengkapan diri. Pastikan lantai bebas dari genangan oli atau hambatan, saluran drainase lancar, serta seluruh kabel dan sambungan listrik berada di titik kering yang aman dari percikan air.",
    highlights: [
      "Cek fisik kabel, steker, selang, dan kelancaran saluran air.",
      "Pastikan seluruh APD wajib terpasang sebelum menyentuh sakelar listrik.",
    ],
  },
  {
    id: 2,
    number: "02",
    title: "Pembilasan",
    bg: "#0284C7",
    description:
      "Pastikan mesin kendaraan dalam keadaan mati total dan komponen knalpot maupun blok mesin tidak terlalu panas untuk mencegah semburan uap serta risiko korsleting. Pegang spray lance dengan dua tangan secara stabil dan jaga jarak aman nozzle sekitar 30–50 cm dari bodi.",
    highlights: [
      "Wajib matikan mesin kendaraan sebelum penyemprotan dimulai.",
      "Dilarang mengarahkan semprotan bertekanan tinggi ke tubuh atau rekan kerja.",
    ],
  },
  {
    id: 3,
    number: "03",
    title: "Penyabunan",
    bg: "#7C3AED",
    description:
      "Gunakan sampo kendaraan, snow wash, atau cairan pembersih khusus sesuai takaran pengenceran pada label kemasan produsen—jangan mencampur bahan kimia secara sembarangan. Periksa pengunci tutup dan katup tabung foam sprayer sebelum memberi tekanan.",
    highlights: [
      "Ikuti rasio campuran pada label dan simpan cairan di wadah aslinya.",
      "Gunakan sarung tangan dan kacamata pelindung dari cipratan bahan kimia.",
    ],
  },
  {
    id: 4,
    number: "04",
    title: "Pembersihan & Pengeringan",
    bg: "#0D9488",
    description:
      "Gunakan spons, sikat, dan kain microfiber sesuai zonanya—pisahkan alat untuk area kolong dan mesin yang berpasir dari kain khusus bodi atas. Terapkan postur ergonomis dengan menekuk lutut saat menjangkau bagian bawah kendaraan agar punggung tidak cedera.",
    highlights: [
      "Pisahkan alat area kotor/kolong dengan kain microfiber khusus bodi.",
      "Jangan arahkan semburan angin kompresor ke kulit atau pakaian.",
    ],
  },
  {
    id: 5,
    number: "05",
    title: "Penutupan",
    bg: "#00AA13",
    description:
      "Setelah pencucian selesai, matikan sakelar utama high pressure cleaner dan kompresor terlebih dahulu. Buang sisa tekanan air maupun udara di dalam selang sesuai prosedur, lalu cabut steker listrik dalam kondisi tangan yang benar-benar kering.",
    highlights: [
      "Matikan mesin, buang sisa tekanan selang, dan cabut listrik dengan tangan kering.",
      "Gulung kabel serta selang dengan rapi agar tidak menjadi jebakan tersandung.",
    ],
  },
];

export const toolsData = [
  {
    id: "hpc",
    badge: "Tekanan Tinggi",
    title: "High Pressure Cleaner",
    subtitle:
      "Mesin penyemprot air bertekanan tinggi untuk merontokkan kotoran membandel.",
    icon: "spray",
    points: [
      "Periksa kabel, selang, nozzle, dan sambungan sebelum digunakan.",
      "Pastikan tangan dan area sambungan listrik dalam keadaan kering.",
      "Jangan pernah mengarahkan semprotan ke tubuh sendiri atau rekan kerja.",
      "Matikan dan lepaskan sumber listrik sebelum memeriksa komponen alat.",
    ],
  },
  {
    id: "foam",
    badge: "Bahan Kimia",
    title: "Foam Sprayer",
    subtitle:
      "Tabung aplikasi cairan pembersih berbusa untuk mengangkat minyak dan debu.",
    icon: "bottle",
    points: [
      "Periksa kondisi botol, pengunci tutup, dan katup sambungan.",
      "Campur cairan pembersih sesuai rasio yang tertera pada label produsen.",
      "Gunakan sarung tangan nitril/karet dan kacamata pelindung.",
      "Simpan cairan pembersih di dalam wadah asli yang memiliki label jelas.",
    ],
  },
  {
    id: "compressor",
    badge: "Udara Bertekanan",
    title: "Kompresor & Air Gun",
    subtitle:
      "Peralatan udara bertekanan untuk membantu mengeringkan sela-sela kendaraan.",
    icon: "wind",
    points: [
      "Periksa indikator tekanan (manometer), selang, dan sambungan coupler.",
      "Operasikan sesuai batas tekanan kerja maksimal dari produsen.",
      "Dilarang mengarahkan udara bertekanan ke kulit atau membersihkan pakaian.",
      "Matikan alat dan buang sisa tekanan angin sesuai prosedur setelah selesai.",
    ],
  },
  {
    id: "manual",
    badge: "Alat Manual",
    title: "Spons, Sikat & Microfiber",
    subtitle:
      "Peralatan manual untuk menggosok kotoran dan mengeringkan bodi kendaraan.",
    icon: "sponge",
    points: [
      "Pilih tekstur spons atau sikat sesuai bagian kendaraan yang dibersihkan.",
      "Pastikan tidak ada kerikil atau bagian tajam yang dapat melukai tangan.",
      "Bilas bersih dan keringkan seluruh kain setelah selesai digunakan.",
      "Pisahkan alat untuk area kolong/mesin dari alat untuk bodi atas.",
    ],
  },
];

export const hazardsData = [
  {
    id: 1,
    category: "tekanan",
    activity: "Pembilasan",
    riskLabel: "RISIKO TINGGI",
    riskLevel: "high",
    hazard: "Semprotan bertekanan tinggi dapat melukai kulit dan mata.",
    control:
      "Pelatihan operator, pemeriksaan kondisi nozzle, dan teknik memegang lance dengan stabil.",
  },
  {
    id: 2,
    category: "lingkungan",
    activity: "Bekerja di Area Basah",
    riskLabel: "RISIKO SEDANG",
    riskLevel: "med",
    hazard: "Terpeleset, tersandung selang, atau jatuh di lantai licin.",
    control:
      "Drainase lancar, housekeeping rutin, penggunaan sepatu anti-selip, dan rambu lantai basah.",
  },
  {
    id: 3,
    category: "tekanan",
    activity: "Menggunakan Alat Listrik",
    riskLabel: "RISIKO KRITIS",
    riskLevel: "high",
    hazard:
      "Sengatan listrik akibat kabel terkelupas atau sambungan terkena percikan air.",
    control:
      "Instalasi sesuai standar, pemeriksaan berkala, proteksi arus bocor (ELCB), dan jauhkan sambungan dari genangan.",
  },
  {
    id: 4,
    category: "lingkungan",
    activity: "Penyabunan",
    riskLabel: "RISIKO SEDANG",
    riskLevel: "med",
    hazard:
      "Iritasi kulit atau mata akibat paparan bahan pembersih kimia.",
    control:
      "Baca label dan Lembar Data Keselamatan (MSDS), gunakan APD sesuai risiko, dan sediakan titik bilas air bersih.",
  },
  {
    id: 5,
    category: "ergonomi",
    activity: "Pengeringan",
    riskLabel: "RISIKO ERGONOMI",
    riskLevel: "med",
    hazard:
      "Keluhan otot dan nyeri punggung akibat postur membungkuk berulang.",
    control:
      "Atur posisi kerja yang nyaman, variasikan gerakan tubuh, dan lakukan peregangan singkat di sela kerja.",
  },
];

export const apdData = [
  {
    id: "boots",
    zone: "Proteksi Kaki",
    title: "Sepatu Anti-Selip",
    description:
      "Membantu mengurangi risiko terpeleset saat bekerja di lantai yang basah dan berbusa.",
    image:
      "https://www.inservicesafety.com/uploads/footwear-matters/1745379810.jpg",
  },
  {
    id: "gloves",
    zone: "Proteksi Tangan",
    title: "Sarung Tangan",
    description:
      "Pilih bahan karet atau nitril yang tahan terhadap cairan sampo dan pembersih kimia.",
    image:
      "https://d3rbxgeqn1ye9j.cloudfront.net/images/P1DVXi2wS0zAHF4i1zZxLaEcX63CGAyfqzWrG1BJf4o/w:1920/h:1280/fn:Y3NtX3V2ZXgtc2NodXR6aGFuZHNjaHVoZS1oYW5kc2NodXR6LXBzYS1tb2JpbGVfM2VmYjJkMWU0ZQ:t/cb:b646b249785c1e67f19d9fe3f9141b32c6e899d5/el:1/fq:jpeg:85:avif:70:webp:80/aHR0cHM6Ly9kM3JieGdlcW4xeWU5ai5jbG91ZGZyb250Lm5ldC9maWxlYWRtaW4vd3d3LnV2ZXgtc2FmZXR5LmNvbS9Qcm9kdWN0X0dyb3Vwcy9Qcm9kdWt0aGF1cHRrYXRlZ29yaWVuL3V2ZXgtc2NodXR6aGFuZHNjaHVoZS1oYW5kc2NodXR6LXBzYS1tb2JpbGUuanBnPzE3Nzc0NDkwMjQ",
  },
  {
    id: "goggles",
    zone: "Proteksi Mata",
    title: "Kacamata Pelindung",
    description:
      "Melindungi mata dari percikan air bertekanan tinggi dan cipratan bahan kimia.",
    image:
      "https://static.vecteezy.com/system/resources/thumbnails/047/384/770/small/clear-safety-glasses-on-a-workbench-in-a-modern-workshop-emphasizing-protection-and-clarity-in-an-industrial-setting-free-photo.jpg",
  },
{
    id: "apron",
    zone: "Proteksi Tubuh",
    title: "Apron Tahan Air",
    description:
      "Mengurangi paparan langsung air dan cairan pembersih ke pakaian maupun kulit tubuh.",
    image:
      "https://img.magnific.com/free-photo/professional-washer-blue-uniform-washing-luxury-car-with-water-gun-open-air-car-wash_496169-333.jpg?semt=ais_hybrid&w=740&q=80",
    imagePosition: "75% center",
  },
];

export const checklistItems = [
  "Area kerja bersih, tidak ada genangan berlebihan, dan jalur berjalan tidak terhalang.",
  "Kabel, steker, selang, nozzle, dan sambungan alat tidak rusak.",
  "Sumber listrik dan sambungan terlindung dari air sesuai ketentuan instalasi.",
  "Bahan pembersih memiliki label dan digunakan sesuai petunjuk.",
  "APD yang sesuai tersedia dan digunakan.",
  "Pekerja memahami cara menghentikan alat dan melaporkan kondisi tidak aman.",
];

export const quizQuestions = [
  {
    question:
      "Apa yang harus dilakukan sebelum menyalakan mesin high pressure cleaner?",
    options: [
      "Langsung menarik pelatuk spray gun untuk mengetes tekanan.",
      "Memeriksa kondisi fisik kabel, steker, selang, nozzle, dan sambungan.",
      "Mengarahkan semprotan ke lantai dekat stopkontak.",
    ],
    correct: 1,
    explanation:
      "Inspeksi kabel, selang, nozzle, dan sambungan sebelum alat menyala mencegah risiko sengatan listrik serta semburan tidak terkendali.",
  },
  {
    question:
      "Apa tindakan pertama jika menemukan kabel mesin cuci terkelupas di area basah?",
    options: [
      "Menghentikan penggunaan alat segera dan melaporkannya kepada penanggung jawab.",
      "Melilitnya sendiri dengan lakban biasa sambil alat tetap terhubung listrik.",
      "Tetap bekerja selama sudah memakai sepatu anti-selip.",
    ],
    correct: 0,
    explanation:
      "Jangan memperbaiki instalasi listrik sendiri. Segera hentikan pemakaian alat dan laporkan ke penanggung jawab.",
  },
  {
    question:
      "Mengapa udara bertekanan dari air gun kompresor dilarang diarahkan ke kulit atau pakaian?",
    options: [
      "Karena membuat tekanan angin di dalam tabung cepat habis.",
      "Karena dapat merusak serat kain seragam kerja.",
      "Karena tekanan udara tinggi dapat menembus pori kulit dan melukai mata.",
    ],
    correct: 2,
    explanation:
      "Semburan udara bertekanan tinggi berbahaya bagi jaringan kulit serta berisiko menerbangkan partikel kotoran ke mata.",
  },
  {
    question:
      "Bagaimana aturan penyimpanan cairan pembersih (sampo/degreaser) yang sesuai standar K3?",
    options: [
      "Dipindahkan ke botol air mineral bekas tanpa tulisan agar mudah digenggam.",
      "Disimpan di dalam wadah asli yang memiliki label jelas dan aturan pakai.",
      "Dicampur semua jenis cairan pembersih ke dalam satu jeriken besar.",
    ],
    correct: 1,
    explanation:
      "Wadah asli berlabel mencegah kesalahan takaran pengenceran maupun risiko tertukar dengan cairan lain.",
  },
  {
    question:
      "Bagaimana teknik memegang dan menjaga jarak nozzle high pressure cleaner saat membilas bodi kendaraan?",
    options: [
      "Pegang spray lance dengan dua tangan secara stabil pada jarak aman sekitar 30–50 cm.",
      "Pegang dengan satu tangan sambil menempelkan ujung nozzle tepat di permukaan cat.",
      "Kunci pelatuk dengan tali agar tangan tidak pegal saat menyemprot.",
    ],
    correct: 0,
    explanation:
      "Genggaman dua tangan menjaga kestabilan dari hentakan balik tekanan air, sementara jarak 30–50 cm mencegah pantulan air bertekanan ke wajah.",
  },
  {
    question:
      "Mengapa mesin kendaraan wajib dimatikan dan dibiarkan agak dingin sebelum proses pembilasan dimulai?",
    options: [
      "Agar bahan bakar kendaraan tidak cepat menguap saat dicuci.",
      "Supaya busa sampo dapat menempel lebih tebal di permukaan bodi.",
      "Mencegah semburan uap panas mendadak serta risiko korsleting kelistrikan.",
    ],
    correct: 2,
    explanation:
      "Air dingin yang mengenai blok mesin atau knalpot panas memicu uap panas berisiko luka bakar dan berpotensi menyebabkan korsleting.",
  },
  {
    question:
      "Bagaimana posisi tubuh yang aman secara ergonomi saat membersihkan bagian bawah atau kolong kendaraan?",
    options: [
      "Menekuk lutut (jongkok bertumpu) dan menjaga punggung tetap tegak.",
      "Membungkukkan punggung penuh secara berulang dengan kaki lurus.",
      "Memutar pinggang secara mendadak sambil menahan beban selang.",
    ],
    correct: 0,
    explanation:
      "Menekuk lutut memindahkan beban tumpuan ke otot paha sehingga mencegah cedera otot dan nyeri punggung bawah.",
  },
  {
    question:
      "Urutan langkah penutupan yang benar setelah seluruh pencucian selesai adalah...",
    options: [
      "Langsung menarik kabel steker dari stopkontak saat mesin masih menyala.",
      "Membiarkan tekanan air di selang tetap penuh untuk shift berikutnya.",
      "Matikan sakelar mesin, buang sisa tekanan selang, lalu cabut steker dengan tangan kering.",
    ],
    correct: 2,
    explanation:
      "Membuang sisa tekanan selang mencegah hentakan saat disimpan, dan tangan kering mencegah risiko tersetrum saat mencabut steker.",
  },
  {
    question:
      "Mengapa spons atau sikat untuk area kolong dan mesin harus dipisahkan dari kain microfiber khusus bodi atas?",
    options: [
      "Agar warna kain pembersih terlihat seragam di rak penyimpanan.",
      "Menghindari kerikil tajam terbawa ke tangan dan mencegah baret pada bodi.",
      "Supaya sabun di spons lebih hemat saat dipakai ulang.",
    ],
    correct: 1,
    explanation:
      "Sisa kerikil atau serpihan logam dari area kolong dapat melukai telapak tangan operator saat menggosok bodi kendaraan.",
  },
  {
    question:
      "Kombinasi APD dasar apa yang wajib dipakai operator sebelum memulai shift di area cuci basah dan berbusa?",
    options: [
      "Sepatu anti-selip, sarung tangan karet/nitril, kacamata pelindung, dan apron tahan air.",
      "Sandal jepit karet, sarung tangan kain rajut, dan topi biasa.",
      "Sepatu kanvas, masker kain, dan kacamata hitam anti-silau.",
    ],
    correct: 0,
    explanation:
      "Keempat APD tersebut melindungi kaki dari lantai licin, tangan dan tubuh dari bahan kimia, serta mata dari cipratan tekanan tinggi.",
  },
];
export const institutionLogos = [
  {
    id: "instansi-1",
    name: "Instansi 1",
    logoUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Logo_of_Ministry_of_Education_and_Culture_of_Republic_of_Indonesia.svg/1280px-Logo_of_Ministry_of_Education_and_Culture_of_Republic_of_Indonesia.svg.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=thumbnail",
  },
  {
    id: "instansi-2",
    name: "Instansi 2",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/6/65/Logo-Branding-UNAIR-biru.png?utm_source=id.wikipedia.org&utm_campaign=index&utm_content=original",
  },
  {
    id: "instansi-3",
    name: "Instansi 3",
    logoUrl: "https://lldikti10.kemdiktisaintek.go.id/public/img/informasi/berita/MASTER.png",
  },
  {
    id: "instansi-4",
    name: "Instansi 4",
    logoUrl: "https://vokasi.unair.ac.id/wp-content/uploads/2025/05/logo-sigap-copy.png",
  },
  {
    id: "instansi-5",
    name: "Instansi 5",
    logoUrl: "https://mediak3.com/wp-content/uploads/2025/08/LOGO-K3-TRANSPARANT.png",
  },
];