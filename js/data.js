/* Data kandungan. Tambah/ubah haiwan di sini sahaja.
   Gambar haiwan: assets/animals/<id>.png
   label/line/dot = kedudukan dalam unit stage 180x300 (asal usul kiri atas).
   label  = kotak teks. line = garisan penunjuk. dot = titik pada bahagian badan. */
window.APP_DATA = {
  habitats: {
    darat:  { name: 'Dunia Darat',  title: 'DUNIA DARAT',  colors: ['#cdeeb0', '#7cc65a'], animals: ['burung', 'kerbau', 'rusa'],
              desc: 'Hutan lebat dan tanah subur di sekitar sungai.' },
    laut:   { name: 'Dunia Air',   title: 'DUNIA AIR',   colors: ['#a8e0ff', '#3b9be0'], animals: ['ikan', 'kura-kura', 'buaya'],
              desc: 'Lautan luas dengan arus tenang dan perairan dalam.' },
    padang: { name: 'Dunia Padang', title: 'DUNIA PADANG', colors: ['#ffe49a', '#f2a65a'], animals: ['singa', 'kuda-belang', 'zirafah'],
              desc: 'Dataran berpasir dan bukit gersang di bawah matahari terik.' },
    kutub:  { name: 'Dunia Kutub',  title: 'DUNIA KUTUB',  colors: ['#e8f6ff', '#9fd2f0'], animals: ['beruang-kutub', 'penguin', 'anjing-laut'],
              desc: 'Padang beku, glasier dan salji yang tidak pernah cair.' }
  },

  animals: {
    /* ---------- DUNIA DARAT ---------- */
    'burung': {
          name: 'Burung', habitat: 'darat', img: { x: 44, y: 34, w: 85, h: 120 },
          parts: [{ name: 'Sayap', text: 'Sayap membantu kebanyakan burung terbang tinggi di udara untuk mencari makanan.',
          label: { x: 12.3, y: 81.5, w: 19.5 }, line: { x: 36, y: 84.45, w: 24 }, dot: { x: 60, y: 85 } },
        { name: 'Paruh', text: 'Paruh digunakan untuk mematuk dan mengambil makanan. Bentuk paruh berbeza mengikut jenis burung.',
          label: { x: 134, y: 74.5, w: 20 }, line: { x: 113, y: 77.45, w: 20 }, dot: { x: 113, y: 78 } },
        { name: 'Badan', text: 'Bulu yang menutupi badan membantu melindungi kulit dan mengekalkan suhu badan.',
          label: { x: 134, y: 108.5, w: 19.5 }, line: { x: 102, y: 111.45, w: 31 }, dot: { x: 102, y: 112 } }] },

    'kerbau': {
          name: 'Kerbau', habitat: 'darat', img: { x: 44, y: 34, w: 85, h: 120 },
          parts: [{ name: 'Tanduk', text: 'Tanduk yang kuat dan melengkung digunakan untuk mempertahankan diri daripada ancaman.',
          label: { x: 11, y: 60.5, w: 22 }, line: { x: 39.7, y: 63.45, w: 13.3 }, dot: { x: 53, y: 64 } },
        { name: 'Badan', text: 'Badan yang besar dan tegap menjadikan kerbau antara haiwan ternakan yang kuat.',
          label: { x: 134, y: 92.5, w: 19.5 }, line: { x: 120, y: 95.45, w: 13 }, dot: { x: 120, y: 96 } },
        { name: 'Kaki', text: 'Kaki yang kukuh serta kuku yang lebar membantu kerbau bergerak di kawasan berlumpur.',
          label: { x: 18.5, y: 124.5, w: 16 }, line: { x: 36, y: 127.45, w: 38 }, dot: { x: 74, y: 128 } }] },

    'rusa': {
          name: 'Rusa', habitat: 'darat', img: { x: 44, y: 34, w: 85, h: 120 },
          parts: [{ name: 'Kaki', text: 'Kaki yang panjang dan kuat membolehkan rusa berlari pantas untuk melarikan diri daripada pemangsa.',
          label: { x: 18.5, y: 124.5, w: 16 }, line: { x: 36, y: 127.45, w: 40 }, dot: { x: 76, y: 128 } },
        { name: 'Telinga', text: 'Telinga yang besar dan peka membantu rusa mengesan bunyi serta ancaman di sekelilingnya.',
          label: { x: 134, y: 68.5, w: 25 }, line: { x: 98, y: 71.45, w: 35 }, dot: { x: 98, y: 72 } },
        { name: 'Tanduk', text: 'Kebanyakan rusa jantan tumbuh tanduk bercabang yang digunakan ketika bersaing dengan rusa jantan lain.',
          label: { x: 11, y: 52.5, w: 22 }, line: { x: 39.7, y: 55.45, w: 23.3 }, dot: { x: 63, y: 56 } }] },

    /* ---------- DUNIA LAUT ---------- */
    'ikan': {
          name: 'Ikan', habitat: 'laut', img: { x: 44, y: 34, w: 85, h: 120 },
          parts: [{ name: 'Insang', text: 'Insang membolehkan ikan bernafas dengan menyerap oksigen yang terlarut di dalam air.',
          label: { x: 134, y: 90.5, w: 20 }, line: { x: 106, y: 93.45, w: 27 }, dot: { x: 106, y: 94 } },
        { name: 'Sirip', text: 'Sirip membantu ikan berenang, mengekalkan keseimbangan dan mengawal arah pergerakan.',
          label: { x: 17.5, y: 97.5, w: 16 }, line: { x: 36, y: 100.45, w: 18 }, dot: { x: 54, y: 101 } },
        { name: 'Sisik', text: 'Sisik yang melapisi badan membantu melindungi kulit ikan daripada kecederaan.',
          label: { x: 17.2, y: 79.5, w: 16 }, line: { x: 36, y: 82.45, w: 32 }, dot: { x: 68, y: 83 } }] },

    'kura-kura': {
          name: 'Kura-kura', habitat: 'laut', img: { x: 44, y: 34, w: 85, h: 120 },
          parts: [{ name: 'Cangkerang', text: 'Cangkerang yang keras berfungsi sebagai perisai semula jadi untuk melindungi tubuh daripada ancaman.',
          label: { x: 11, y: 84.5, w: 37 }, line: { x: 56.5, y: 87.45, w: 1.5 }, dot: { x: 58, y: 88 } },
        { name: 'Kaki', text: 'Empat kaki membantu kura-kura bergerak dan mencari makanan.',
          label: { x: 134, y: 106.5, w: 16 }, line: { x: 118, y: 109.45, w: 15 }, dot: { x: 118, y: 110 } },
        { name: 'Leher', text: 'Kebanyakan kura-kura boleh menarik kepala dan leher ke dalam cangkerang apabila berasa terancam.',
          label: { x: 134, y: 83.5, w: 19 }, line: { x: 108, y: 86.45, w: 25 }, dot: { x: 108, y: 87 } }] },

    'buaya': {
          name: 'Buaya', habitat: 'laut', img: { x: 44, y: 34, w: 85, h: 120 },
          parts: [{ name: 'Gigi', text: 'Gigi yang tajam dan rahang yang kuat membantu buaya menangkap serta mencengkam mangsa.',
          label: { x: 20.1, y: 92.5, w: 13 }, line: { x: 36, y: 95.45, w: 22 }, dot: { x: 58, y: 96 } },
        { name: 'Ekor', text: 'Ekor yang panjang dan kuat membantu buaya berenang dan menggerakkan badannya di dalam air.',
          label: { x: 134, y: 80.5, w: 15 }, line: { x: 124, y: 83.45, w: 9 }, dot: { x: 124, y: 84 } },
        { name: 'Badan', text: 'Kulit yang tebal dan bersisik keras bertindak sebagai perlindungan semula jadi pada tubuh buaya.',
          label: { x: 134, y: 96.5, w: 19.5 }, line: { x: 100, y: 99.45, w: 33 }, dot: { x: 100, y: 100 } }] },

    /* ---------- DUNIA PADANG ---------- */
    'singa': {
          name: 'Singa', habitat: 'padang', img: { x: 44, y: 34, w: 85, h: 120 },
          parts: [{ name: 'Kuku', text: 'Kuku yang tajam membantu singa mencengkam dan menahan mangsanya ketika memburu.',
          label: { x: 134, y: 123.5, w: 16 }, line: { x: 106, y: 126.45, w: 27 }, dot: { x: 106, y: 127 } },
        { name: 'Gigi', text: 'Gigi yang kuat dan tajam digunakan untuk mengoyakkan daging.',
          label: { x: 20.1, y: 85.5, w: 13 }, line: { x: 36, y: 88.45, w: 30 }, dot: { x: 66, y: 89 } },
        { name: 'Surai', text: 'Singa jantan biasanya ditumbuhi surai yang lebat di sekeliling kepala dan leher, menjadikannya mudah dikenali.',
          label: { x: 15.5, y: 66.5, w: 18.5 }, line: { x: 36, y: 69.45, w: 14 }, dot: { x: 50, y: 70 } }] },

    'kuda-belang': {
          name: 'Kuda Belang', habitat: 'padang', img: { x: 44, y: 34, w: 85, h: 120 },
          parts: [{ name: 'Badan', text: 'Corak belang hitam dan putih pada badan menjadi ciri istimewa yang membezakan setiap kuda belang.',
          label: { x: 134, y: 91.5, w: 19.5 }, line: { x: 117, y: 94.45, w: 16 }, dot: { x: 117, y: 95 } },
        { name: 'Kaki', text: 'Kaki yang kuat membolehkan kuda belang berlari pantas untuk mengelakkan diri daripada pemangsa.',
          label: { x: 18.5, y: 124.5, w: 16 }, line: { x: 36, y: 127.45, w: 36 }, dot: { x: 72, y: 128 } },
        { name: 'Telinga', text: 'Telinga yang tegak dan boleh bergerak membantu kuda belang mengesan bunyi dari pelbagai arah.',
          label: { x: 10.5, y: 56.5, w: 25 }, line: { x: 38.6, y: 59.45, w: 25.4 }, dot: { x: 64, y: 60 } }] },

    'zirafah': {
          name: 'Zirafah', habitat: 'padang', img: { x: 44, y: 34, w: 85, h: 120 },
          parts: [{ name: 'Leher', text: 'Leher yang panjang membolehkan zirafah mencapai daun di bahagian atas pokok yang tinggi.',
          label: { x: 13.5, y: 86.5, w: 19 }, line: { x: 36, y: 89.45, w: 44 }, dot: { x: 80, y: 90 } },
        { name: 'Kaki', text: 'Kaki yang panjang membantu zirafah berjalan dan bergerak dengan langkah yang luas.',
          label: { x: 134, y: 126.5, w: 16 }, line: { x: 106, y: 129.45, w: 27 }, dot: { x: 106, y: 130 } },
        { name: 'Lidah', text: 'Lidah yang panjang dan kuat digunakan untuk menarik daun daripada ranting pokok.',
          label: { x: 14.2, y: 72.5, w: 17.5 }, line: { x: 36, y: 75.45, w: 28 }, dot: { x: 64, y: 76 } }] },

    /* ---------- DUNIA KUTUB ---------- */
    'beruang-kutub': {
          name: 'Beruang Kutub', habitat: 'kutub', img: { x: 44, y: 34, w: 85, h: 120 },
          parts: [{ name: 'Badan', text: 'Badan yang besar dan kuat membantu beruang kutub bergerak serta memburu makanan di kawasan Artik.',
          label: { x: 11.3, y: 78.5, w: 19.5 }, line: { x: 36, y: 81.45, w: 36 }, dot: { x: 72, y: 82 } },
        { name: 'Bulu', text: 'Bulu yang tebal dan lapisan lemak di bawah kulit membantu mengekalkan haba badan dalam persekitaran yang sangat sejuk.',
          label: { x: 134, y: 96.5, w: 20 }, line: { x: 112, y: 99.45, w: 21 }, dot: { x: 112, y: 100 } },
        { name: 'Kaki', text: 'Tapak kaki yang lebar membantu beruang kutub berjalan di atas salji dan ais serta berenang di dalam air.',
          label: { x: 134, y: 123.5, w: 16 }, line: { x: 114, y: 126.45, w: 19 }, dot: { x: 114, y: 127 } }] },

    'penguin': {
          name: 'Penguin', habitat: 'kutub', img: { x: 44, y: 34, w: 85, h: 120 },
          parts: [{ name: 'Sayap', text: 'Sayap yang berbentuk seperti sirip membantu penguin berenang dengan cekap walaupun tidak boleh terbang di udara.',
          label: { x: 12.3, y: 96.5, w: 19.5 }, line: { x: 36, y: 99.45, w: 24 }, dot: { x: 60, y: 100 } },
        { name: 'Badan', text: 'Bulu yang padat membantu melindungi badan daripada kesejukan dan mengurangkan kehilangan haba.',
          label: { x: 134, y: 112.5, w: 19.5 }, line: { x: 100, y: 115.45, w: 33 }, dot: { x: 100, y: 116 } },
        { name: 'Kaki', text: 'Kaki yang berselaput membantu penguin mengawal arah ketika berenang di dalam air.',
          label: { x: 18.5, y: 123.5, w: 16 }, line: { x: 36, y: 126.45, w: 32 }, dot: { x: 68, y: 127 } }] },

    'anjing-laut': {
        name: 'Anjing Laut', habitat: 'kutub', img: { x: 44, y: 34, w: 85, h: 120 },
        parts: [{ name: 'Sirip', text: 'Sirip membantu anjing laut berenang, mengawal arah dan bergerak di dalam air.',
          label: { x: 17.5, y: 108.5, w: 16 }, line: { x: 36, y: 111.45, w: 26 }, dot: { x: 62, y: 112 } },
        { name: 'Badan', text: 'Lapisan lemak yang tebal di bawah kulit membantu mengekalkan suhu badan ketika berada di dalam air yang sejuk.',
          label: { x: 134, y: 94.5, w: 19.5 }, line: { x: 117, y: 97.45, w: 16 }, dot: { x: 117, y: 98 } },
        { name: 'Misai', text: 'Misai yang sensitif membantu anjing laut mengesan pergerakan dan getaran di dalam air untuk mencari mangsa.',
          label: { x: 15.1, y: 82.5, w: 20 }, line: { x: 36, y: 85.45, w: 16 }, dot: { x: 52, y: 86 } }] }
  }
};

/* Kuiz: 3 tahap (Mudah, Sederhana, Susah), 10 soalan setiap tahap.
   Gambar dalam assets/quiz/<folder>/Soalan_<nn>/:
     soalan.png   -> kotak soalan
     gambar.png   -> gambar haiwan
     A.png..D.png -> gambar pilihan jawapan
   q / options = teks untuk pembaca skrin & paparan ganti jika gambar tiada.
   answer = indeks pilihan betul (0=A, 1=B, 2=C, 3=D).
   Tukar soalan: ganti fail gambar dalam folder itu, atau edit senarai di bawah. */
window.QUIZ = {
  levels: [
    { id: 'mudah', name: 'Mudah', desc: 'Nama haiwan', folder: 'Mudah', qs: [
      { q: 'Apakah nama haiwan ini?', options: ['Singa', 'Rusa', 'Kerbau', 'Buaya'], answer: 0 },
      { q: 'Apakah nama haiwan ini?', options: ['Zirafah', 'Kerbau', 'Kuda belang', 'Rusa'], answer: 2 },
      { q: 'Apakah nama haiwan ini?', options: ['Singa', 'Zirafah', 'Burung', 'Kuda belang'], answer: 1 },
      { q: 'Apakah nama haiwan ini?', options: ['Ikan', 'Penguin', 'Kura-kura', 'Burung'], answer: 3 },
      { q: 'Apakah nama haiwan ini?', options: ['Kerbau', 'Buaya', 'Singa', 'Zirafah'], answer: 0 },
      { q: 'Apakah nama haiwan ini?', options: ['Kuda belang', 'Rusa', 'Kerbau', 'Singa'], answer: 1 },
      { q: 'Apakah nama haiwan ini?', options: ['Kura-kura', 'Burung', 'Ikan', 'Anjing laut'], answer: 2 },
      { q: 'Apakah nama haiwan ini?', options: ['Buaya', 'Ikan', 'Rusa', 'Kura-kura'], answer: 3 },
      { q: 'Apakah nama haiwan ini?', options: ['Buaya', 'Kura-kura', 'Kerbau', 'Ikan'], answer: 0 },
      { q: 'Apakah nama haiwan ini?', options: ['Singa', 'Rusa', 'Beruang kutub', 'Anjing laut'], answer: 2 }
    ] },
    { id: 'sederhana', name: 'Sederhana', desc: 'Bahagian badan', folder: 'Sederhana', qs: [
      { q: 'Apakah nama bulu tebal di sekeliling kepala singa jantan?', options: ['Misai', 'Surai', 'Sisik', 'Paruh'], answer: 1 },
      { q: 'Apakah nama bahagian keras yang melengkung di atas kepala kerbau?', options: ['Sayap', 'Ekor', 'Paruh', 'Tanduk'], answer: 3 },
      { q: 'Apakah nama bahagian tajam di hadapan mulut burung?', options: ['Paruh', 'Kaki', 'Ekor', 'Sayap'], answer: 0 },
      { q: 'Apakah nama bahagian yang menutupi badan ikan?', options: ['Bulu', 'Sirip', 'Sisik', 'Cakar'], answer: 2 },
      { q: 'Apakah nama bahagian keras di belakang kura-kura?', options: ['Tanduk', 'Cangkerang', 'Sisik', 'Paruh'], answer: 1 },
      { q: 'Apakah bahagian panjang yang menghubungkan kepala dengan badan zirafah?', options: ['Telinga', 'Ekor', 'Kaki', 'Leher'], answer: 3 },
      { q: 'Apakah bahagian bercabang pada kepala rusa jantan?', options: ['Tanduk', 'Sayap', 'Cakar', 'Sirip'], answer: 0 },
      { q: 'Apakah nama bahagian panjang di belakang badan buaya?', options: ['Paruh', 'Leher', 'Ekor', 'Tanduk'], answer: 2 },
      { q: 'Apakah nama bahagian di sisi badan penguin yang berbentuk seperti sirip?', options: ['Sayap', 'Sisik', 'Tanduk', 'Misai'], answer: 0 },
      { q: 'Apakah nama bulu halus di sekitar muncung anjing laut?', options: ['Ekor', 'Sayap', 'Kaki', 'Misai'], answer: 3 }
    ] },
    { id: 'susah', name: 'Susah', desc: 'Fungsi & ciri', folder: 'Susah', qs: [
      { q: 'Mengapakah zirafah mempunyai leher yang panjang?', options: ['Untuk mencapai daun tinggi', 'Untuk berenang', 'Untuk menggali tanah', 'Untuk terbang'], answer: 0 },
      { q: 'Apakah fungsi kuku tajam pada singa?', options: ['Menghalau lalat', 'Menangkap mangsa', 'Mencapai daun', 'Bernafas'], answer: 1 },
      { q: 'Apakah fungsi kaki yang kuat pada kuda belang?', options: ['Mengambil makanan', 'Bernafas', 'Berenang', 'Berlari pantas'], answer: 3 },
      { q: 'Apakah fungsi insang ikan?', options: ['Melindungi badan', 'Melihat makanan', 'Bernafas di dalam air', 'Mengunyah makanan'], answer: 2 },
      { q: 'Apakah fungsi ekor kuat pada buaya?', options: ['Membantu berenang', 'Membantu terbang', 'Mengunyah makanan', 'Mengambil daun'], answer: 0 },
      { q: 'Mengapakah kura-kura mempunyai cangkerang keras?', options: ['Untuk mendengar', 'Untuk melindungi badan', 'Untuk terbang', 'Untuk berlari pantas'], answer: 1 },
      { q: 'Apakah yang membantu beruang kutub kekal panas?', options: ['Ekor panjang', 'Tanduk kuat', 'Gigi tajam', 'Bulu tebal'], answer: 3 },
      { q: 'Apakah perbezaan sayap penguin dengan sayap kebanyakan burung?', options: ['Penguin tiada sayap', 'Penguin terbang tinggi', 'Penguin menggunakan sayap untuk berenang', 'Penguin menggunakan sayap untuk makan'], answer: 2 },
      { q: 'Apakah fungsi misai anjing laut?', options: ['Mengesan pergerakan dalam air', 'Melindungi kaki', 'Mengunyah makanan', 'Membantu terbang'], answer: 0 },
      { q: 'Mengapakah kerbau mempunyai tanduk yang kuat?', options: ['Untuk mengambil daun', 'Untuk mempertahankan diri', 'Untuk berenang', 'Untuk bernafas'], answer: 1 }
    ] }
  ]
};

/* Aktiviti "Seret dan Lepas": 3 tahap (Mudah, Sederhana, Susah), 5 pasangan setiap tahap.
   mode:
     'feature' -> (Mudah) seret chip ciri (cth. "Cangkerang") ke kad haiwan.
                  Gambar kad: assets/animals/<id>.png (sama seperti gambar info haiwan).
     'word'    -> (Sederhana) seret chip ayat ke kad haiwan.
                  Gambar kad: assets/seret/<id>-kad.png (jika ada), jika tiada assets/animals/<id>.png.
                  Gambar chip: assets/seret/<id>-chip.png atau assets/seret/<bahagian>.png (pilihan).
     'sound'   -> (Susah) seret chip gambar haiwan ke kad "letak bunyi ...".
                  Gambar chip: assets/animals/<id>.png (sama seperti gambar info haiwan).
                  Bunyi: letak fail di assets/suara/<id>.mp3 (cth. buaya.mp3).
   pairs: { animal: '<id dalam APP_DATA.animals>', text?, part? }
     animal = jawapan yang betul untuk kad; text = label chip (mode feature / word);
     part   = nama fail gambar chip pilihan dalam assets/seret/<part>.png (mode word).
   Tukar soalan: edit senarai pairs di bawah. Kekalkan 5 pasangan supaya muat satu skrin. */
window.SERET = {
  levels: [
    { id: 'mudah', name: 'Mudah', desc: 'Ciri tubuh badan', mode: 'feature',
      hint: 'Seret dan lepaskan ciri tubuh badan mengikut haiwan yang betul.',
      pairs: [
        { animal: 'kura-kura', text: 'Cangkerang' },
        { animal: 'zirafah',   text: 'Leher panjang' },
        { animal: 'rusa',      text: 'Tanduk bercabang' },
        { animal: 'buaya',     text: 'Kulit bersisik' },
        { animal: 'penguin',   text: 'Kaki berselaput' }
      ] },
    { id: 'sederhana', name: 'Sederhana', desc: 'Bahagian badan', mode: 'word',
      hint: 'Seret perkataan ke haiwan yang betul.',
      pairs: [
        { animal: 'burung',        part: 'Sayap',  text: 'Sayap untuk terbang' },
        { animal: 'kerbau',        part: 'Tanduk', text: 'Tanduk untuk mempertahankan diri' },
        { animal: 'ikan',          part: 'Sirip',  text: 'Sirip untuk berenang' },
        { animal: 'beruang-kutub', part: 'Bulu',   text: 'Bulu tebal untuk menahan sejuk' },
        { animal: 'singa',         part: 'Gigi',   text: 'Gigi taring untuk menggigit' }
      ] },
    { id: 'susah', name: 'Susah', desc: 'Bunyi haiwan', mode: 'sound',
      hint: 'Seret dan lepaskan haiwan mengikut bunyinya yang betul.',
      pairs: [
        { animal: 'buaya' },
        { animal: 'anjing-laut' },
        { animal: 'kuda-belang' },
        { animal: 'kerbau' },
        { animal: 'ikan' }
      ] }
  ]
};
