import { Question, GlossaryItem } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Pada reaksi H₂O₂(aq) + 2I⁻(aq) + 2H⁺(aq) → 2H₂O(l) + I₂(aq), konsentrasi H₂O₂(aq) berubah dari 1 M menjadi 0,95 M dalam waktu 100 detik. Perubahan tersebut diikuti oleh perubahan laju I⁻(aq) dalam M/detik sebesar .......",
    options: [
      { key: 'A', text: '0,5' },
      { key: 'B', text: '0,2' },
      { key: 'C', text: '0,05' },
      { key: 'D', text: '0,1' },
      { key: 'E', text: '0,001' }
    ],
    correctAnswer: 'E',
    explanation: "Perubahan konsentrasi H₂O₂ (ΔM) = 1 - 0,95 = 0,05 M dalam 100 detik. Laju H₂O₂ = 0,05 / 100 = 0,0005 M/detik. Berdasarkan koefisien reaksi, laju I⁻ adalah 2 kali laju H₂O₂ karena koefisien I⁻ adalah 2 and H₂O₂ adalah 1. Maka, laju I⁻ = 2 × 0,0005 = 0,001 M/detik.",
    supportingMaterial: "Perbandingan laju reaksi antar zat dalam suatu persamaan reaksi selalu berbanding lurus dengan koefisien reaksinya masing-masing (vA/nA = vB/nB)."
  },
  {
    id: 2,
    text: "Pada percobaan logam magnesium yang direaksikan with larutan asam klorida:\nMg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g)\nDiperoleh data sebagai berikut:\n\n| Suhu (°C) | Volume H₂ (mL) | Waktu (s) |\n|:---:|:---:|:---:|\n| 25 | 25 | 5 |\n| 25 | 50 | 10 |\n| 45 | 75 | 10 |\n\nLaju reaksi pada pembentukan gas H₂ adalah .... mL/detik.",
    options: [
      { key: 'A', text: '25/10' },
      { key: 'B', text: '50/10' },
      { key: 'C', text: '75/10' },
      { key: 'D', text: '50/5' },
      { key: 'E', text: '25/5' }
    ],
    correctAnswer: 'E',
    explanation: "Laju reaksi pembentukan gas (v) didefinisikan sebagai perubahan volume gas per satuan waktu (v = V/t). Dari data percobaan 1: v = 25 mL / 5 s = 5 mL/detik. Percobaan 2 juga menghasilkan laju yang sama: 50 mL / 10 s = 5 mL/detik. Jawaban yang sesuai dengan format perbandingan adalah 25/5.",
    supportingMaterial: "Laju reaksi menyatakan kecepatan perubahan konsentrasi atau volume zat hasil reaksi tiap satuan waktu. Secara matematis: v = ΔV / Δt."
  },
  {
    id: 3,
    text: "Berikut tabel hasil percobaan reaksi antara logam Q dengan larutan HCl 2M:\n\n| No. | Suhu (°C) | Volume H₂ (mL) | Waktu (detik) |\n|:---:|:---:|:---:|:---:|\n| 1 | 25 | 0 | 0 |\n| 2 | 25 | 14 | 10 |\n| 3 | 25 | 28 | 20 |\n\nLaju reaksi pembentukan gas H₂ pada suhu tersebut adalah ....",
    options: [
      { key: 'A', text: '0,7 mL.det⁻¹' },
      { key: 'B', text: '1,0 mL.det⁻¹' },
      { key: 'C', text: '1,4 mL.det⁻¹' },
      { key: 'D', text: '2,0 mL.det⁻¹' },
      { key: 'E', text: '2,8 mL.det⁻¹' }
    ],
    correctAnswer: 'C',
    explanation: "Laju reaksi pembentukan gas H₂ dihitung dengan membagi perubahan volume gas dengan waktu yang diperlukan (v = ΔV / Δt). Dari data percobaan: v = 14 mL / 10 s = 1,4 mL/detik atau v = 28 mL / 20 s = 1,4 mL/detik.",
    supportingMaterial: "Laju reaksi menyatakan laju pertambahan volume gas hasil reaksi per satuan waktu. Secara matematis: v = ΔV / Δt."
  },
  {
    id: 4,
    text: "Diketahui reaksi berikut Na₂S₂O₃(aq) + 2HCl(aq) → 2NaCl(aq) + H₂O(l) + SO₂(g) + S(s). Untuk mengetahui pengaruh konsentrasi HCl terhadap kecepatan reaksi tersebut, maka yang menjadi variabel bebas, variabel terikat, dan variabel kontrol adalah...",
    options: [
      { key: 'A', text: 'konsentrasi Na₂S₂O₃, volume SO₂, suhu reaksi' },
      { key: 'B', text: 'konsentrasi HCl, endapan S, konsentrasi Na₂S₂O₃' },
      { key: 'C', text: 'suhu reaksi, tekanan SO₂, konsentrasi HCl' },
      { key: 'D', text: 'konsentrasi Na₂S₂O₃, konsentrasi HCl, tekanan SO₂' },
      { key: 'E', text: 'tekanan SO₂, endapan S, dan suhu reaksi' }
    ],
    correctAnswer: 'B',
    explanation: "Variabel bebas adalah faktor yang sengaja diubah-ubah (konsentrasi HCl). Variabel terikat adalah hasil yang diamati (endapan S atau waktu reaksi). Variabel kontrol adalah faktor yang dijaga tetap (konsentrasi Na₂S₂O₃).",
    supportingMaterial: "Dalam eksperimen laju reaksi, variabel bebas biasanya adalah faktor yang diuji pengaruhnya terhadap laju."
  },
  {
    id: 5,
    text: "Perhatikan gambar percobaan antara logam Mg dengan asam klorida:\n\nhttps://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhjsymhviRWbHER5Hvhvnf-iy0d0twcAGdt0IoPizQ-uT74f7xJ0T8327iAhT7E_oE9roiF7K8CilUu2gmXb6bsJvUkCss95EvguJimZ6G9OZqzr41puYmEtA4NABwDfqRdAOJpn9cS3mA/s1600/23+a.png\n\nBerdasarkan data percobaan tersebut yang merupakan variabel bebas, variabel terkontrol dan variabel terikat adalah...",
    options: [
      { key: 'A', text: 'Konsentrasi HCl, luas permukaan logam Mg, laju reaksi' },
      { key: 'B', text: 'Konsentrasi HCl, laju reaksi, luas permukaan logam Mg' },
      { key: 'C', text: 'Luas permukaan logam Mg, konsentrasi HCl, laju reaksi' },
      { key: 'D', text: 'Laju reaksi, konsentrasi HCl, luas permukaan logam Mg' },
      { key: 'E', text: 'Laju reaksi, luas permukaan logam Mg, konsentrasi HCl' }
    ],
    correctAnswer: 'A',
    explanation: "Variabel bebas adalah konsentrasi HCl (0,1M, 0,2M, 0,3M). Variabel terkontrol adalah luas permukaan logam Mg (ukuran 0,5 cm). Variabel terikat adalah laju reaksi (v).",
    supportingMaterial: "Dalam eksperimen laju reaksi, variabel bebas adalah faktor yang diubah, variabel kontrol adalah faktor yang dijaga tetap, dan variabel terikat adalah hasil yang diamati."
  },
  {
    id: 6,
    text: "Sebanyak 2 gram logam seng direaksikan dengan larutan asam sulfat dengan berbagai kondisi sebagai berikut:\n\nhttps://roboguru-forum-cdn.ruangguru.com/e47a8cc0-1eaa-4085-be29-93ab5399b3a9.JPG?convert=png\n\nLaju reaksi yang hanya dipengaruhi oleh konsentrasi terdapat pada gambar ...",
    options: [
      { key: 'A', text: '(1) terhadap (2)' },
      { key: 'B', text: '(1) terhadap (3)' },
      { key: 'C', text: '(2) terhadap (4)' },
      { key: 'D', text: '(3) terhadap (4)' },
      { key: 'E', text: '(4) terhadap (5)' }
    ],
    correctAnswer: 'B',
    explanation: "Untuk melihat pengaruh konsentrasi, kita harus membandingkan dua percobaan di mana hanya konsentrasi yang berbeda, sementara suhu dan luas permukaan (bentuk seng) tetap sama. Percobaan (1) dan (3) keduanya dilakukan pada suhu 30°C dengan bentuk seng lempengan, namun konsentrasi H₂SO₄ berbeda (3M vs 4M).",
    supportingMaterial: "Dalam metode isolasi variabel, faktor yang ingin diuji harus diubah (variabel bebas) sementara faktor lainnya dijaga tetap (variabel kontrol)."
  },
  {
    id: 7,
    text: "Perhatikan gambar reaksi Zn dengan larutan HCl berikut.\n\nhttps://core-ruangguru.s3.amazonaws.com/assets/ruang_belajar/questions/q_dm0hcq239.PNG\n\nBerikut ini pasangan gambar yang hanya dipengaruhi oleh konsentrasi HCl sebagai variabel bebas pada percobaan, yaitu ....",
    options: [
      { key: 'A', text: '(1) terhadap (2)' },
      { key: 'B', text: '(1) terhadap (4)' },
      { key: 'C', text: '(2) terhadap (3)' },
      { key: 'D', text: '(3) terhadap (5)' },
      { key: 'E', text: '(3) terhadap (4)' }
    ],
    correctAnswer: 'D',
    explanation: "Untuk menguji pengaruh konsentrasi sebagai variabel bebas, maka variabel lain (massa/luas permukaan Zn dan suhu) harus dijaga tetap. Pada gambar (3) dan (5), massa Zn sama (2 gr) dan suhu sama (27°C), namun konsentrasi HCl berbeda (1M vs 2M).",
    supportingMaterial: "Variabel bebas adalah variabel yang sengaja diubah untuk melihat pengaruhnya, sedangkan variabel kontrol adalah variabel yang dijaga tetap."
  },
  {
    id: 8,
    text: "Perhatikan pernyataan berikut ini!\nA. Pada suhu kamar reaksi kimia yang mempunyai energi pengaktifan tinggi berlangsung dengan lambat.\nB. Pada suhu kamar reaksi kimia yang mempunyai energi pengaktifan tinggi berlangsung dengan cepat.\n\nSEBAB\nA. Energi pengaktifan reaksi-reaksi kimia selalu mempunyai nilai positif dan besarnya bergantung pada jenis reaksi.\nB. Energi pengaktifan reaksi-reaksi kimia selalu mempunyai nilai positif dan besarnya tidak bergantung pada jenis reaksi.\n\nPilihlah pernyataan diatas yang benar beserta penyebabnya?",
    options: [
      { key: 'A', text: 'Pernyataan 1 dan sebab 1 Benar tetapi tidak ada hubungan sebab akibat' },
      { key: 'B', text: 'Pernyataan 1 dan sebab 2 Benar tetapi tidak ada hubungan sebab akibat' },
      { key: 'C', text: 'Pernyataan 2 dan sebab 1 Salah karena berhubungan sebab akibat' },
      { key: 'D', text: 'Pernyataan 1 dan sebab 2 Salah karena berhubungan sebab akibat' },
      { key: 'E', text: 'Pernyataan 2 dan sebab 1 Benar karena berhubungan sebab akibat' }
    ],
    correctAnswer: 'A',
    explanation: "Pernyataan A Benar: Energi aktivasi (Ea) yang tinggi berarti hambatan energi besar, sehingga pada suhu kamar hanya sedikit molekul yang memiliki energi cukup untuk bereaksi. Sebab A Benar: Ea selalu bernilai positif dan merupakan karakteristik unik tiap reaksi. Namun, fakta bahwa Ea positif dan bergantung jenis reaksi tidak secara langsung menjelaskan mekanisme kelambatan reaksi pada suhu kamar (yang dijelaskan oleh distribusi energi kinetik).",
    supportingMaterial: "Energi aktivasi adalah energi minimum yang diperlukan untuk memulai suatu reaksi kimia."
  },
  {
    id: 9,
    text: "Data hasil percobaan, untuk reaksi A + B → hasil\n\n| Percobaan | Zat A | Zat B | Waktu (detik) | Suhu (°C) |\n|:---:|:---:|:---:|:---:|:---:|\n| 1 | 2 gr serbuk | 2,0 M | 10 | 27 |\n| 2 | 2 gr larutan | 2,0 M | 8 | 27 |\n| 3 | 2 gr padatan | 2,0 M | 20 | 27 |\n| 4 | 2 gr larutan | 4,0 M | 4 | 27 |\n| 5 | 2 gr larutan | 2,0 M | 4 | 37 |\n\nBerdasarkan data percobaan 1 dan 3 di atas, faktor yang mempengaruhi kecepatan reaksi adalah .......",
    options: [
      { key: 'A', text: 'konsentrasi' },
      { key: 'B', text: 'katalis' },
      { key: 'C', text: 'perubahan suhu' },
      { key: 'D', text: 'luas permukaan' },
      { key: 'E', text: 'sifat zat' }
    ],
    correctAnswer: 'D',
    explanation: "Pada percobaan 1 dan 3, konsentrasi B (2,0 M) dan suhu (27°C) dijaga tetap. Perbedaan terletak pada bentuk fisik zat A (serbuk vs padatan). Serbuk memiliki luas permukaan yang lebih besar, sehingga laju reaksinya lebih cepat.",
    supportingMaterial: "Luas permukaan bidang sentuh mempengaruhi laju reaksi. Semakin halus ukuran partikel, semakin luas permukaannya."
  },
  {
    id: 10,
    text: "Data berikut adalah keadaan awal pada reaksi antara batu marmer (CaCO₃) dengan larutan asam klorida.\n\n| No. | CaCO₃ | HCl |\n|:---:|:---:|:---:|\n| 1. | 5 gram, butiran | 50 mL; 0,1 M |\n| 2. | 5 gram, serbuk | 50 mL; 0,1 M |\n| 3. | 5 gram, butiran | 50 mL; 0,5 M |\n| 4. | 5 gram, serbuk | 50 mL; 0,5 M |\n| 5. | 5 gram, bongkahan | 50 mL; 0,5 M |\n\nBerdasarkan data percobaan 1 dan 3, faktor yang mempengaruhi laju reaksi adalah...",
    options: [
      { key: 'A', text: 'konsentrasi' },
      { key: 'B', text: 'katalis' },
      { key: 'C', text: 'perubahan suhu' },
      { key: 'D', text: 'luas permukaan' },
      { key: 'E', text: 'sifat zat' }
    ],
    correctAnswer: 'A',
    explanation: "Pada percobaan 1 dan 3, bentuk CaCO₃ (butiran) dan volume HCl (50 mL) dijaga tetap. Perbedaan terletak pada konsentrasi HCl (0,1 M vs 0,5 M). Oleh karena itu, faktor yang mempengaruhi laju reaksi adalah konsentrasi.",
    supportingMaterial: "Konsentrasi pereaksi mempengaruhi laju reaksi. Semakin besar konsentrasi, semakin banyak partikel pereaksi per satuan volume, sehingga peluang terjadinya tumbukan efektif semakin besar."
  },
  {
    id: 11,
    text: "Kecepatan reaksi dipengaruhi oleh faktor berikut, kecuali ....",
    options: [
      { key: 'A', text: 'ukuran partikel' },
      { key: 'B', text: 'suhu' },
      { key: 'C', text: 'katalis' },
      { key: 'D', text: 'konsentrasi' },
      { key: 'E', text: 'warna' }
    ],
    correctAnswer: 'E',
    explanation: "Laju reaksi dipengaruhi oleh konsentrasi, suhu, luas permukaan (ukuran partikel), dan katalis. Warna tidak mempengaruhi laju reaksi secara langsung dalam konteks kinetika kimia umum.",
    supportingMaterial: "Faktor-faktor utama yang mempengaruhi laju reaksi adalah konsentrasi, suhu, luas permukaan bidang sentuh, dan katalis."
  },
  {
    id: 12,
    text: "Seorang siswa melakukan sebuah percobaan dengan mereaksikan kepingan pita magnesium direaksikan dengan 100 mL larutan HCl 1 M menurut persamaan berikut ini : Mg(s) + 2HCl(aq) → MgCl₂(aq) + H₂(g). Perhatikan perubahan berikut:\nI. Menaikkan suhu larutan HCl\nII. Mengganti pita magnesium dengan serbuk magnesium\nIII. Mengganti larutan dengan 50 ml HCl 2 M\nIV. Menambahkan 50 ml HCl 1 M\n\nPerubahan manakah yang dapat mempengaruhi kecepatan reaksi?",
    options: [
      { key: 'A', text: 'I dan II' },
      { key: 'B', text: 'I dan III' },
      { key: 'C', text: 'I dan IV' },
      { key: 'D', text: 'II dan IV' },
      { key: 'E', text: 'II dan III' }
    ],
    correctAnswer: 'A',
    explanation: "Perubahan yang mempengaruhi laju reaksi adalah kenaikan suhu (I), peningkatan luas permukaan (II), dan peningkatan konsentrasi (III). Menambahkan volume larutan dengan konsentrasi yang sama (IV) tidak mengubah laju reaksi. Pilihan yang tersedia yang benar adalah A (I dan II), B (I dan III), atau E (II dan III). Dalam konteks soal ini, I dan II adalah jawaban yang umum.",
    supportingMaterial: "Laju reaksi dipengaruhi oleh suhu, luas permukaan, dan konsentrasi. Volume larutan tidak mempengaruhi laju reaksi jika konsentrasinya tetap."
  },
  {
    id: 13,
    text: "Diagram energi untuk suatu reaksi tanpa katalis ditunjukkan oleh grafik di bawah ini. Reaksi tersebut diulang dengan menggunakan suatu katalis.\n\nhttps://imgix2.ruangguru.com/assets/miscellaneous/png_h5armp_201.PNG\n\nApakah pengaruh adanya katalis dalam reaksi tersebut terhadap nilai Ea dan ΔH ?",
    options: [
      { key: 'A', text: 'Ea Tidak berubah, ΔH Menurun' },
      { key: 'B', text: 'Ea Menurun, ΔH Tidak berubah' },
      { key: 'C', text: 'Ea Menurun, ΔH Menurun' },
      { key: 'D', text: 'Ea Meningkat, ΔH Menurun' },
      { key: 'E', text: 'Ea Meningkat, ΔH Meningkat' }
    ],
    correctAnswer: 'B',
    explanation: "Katalis bekerja dengan cara menurunkan energi aktivasi (Ea) dengan memberikan jalur reaksi alternatif yang memiliki hambatan energi lebih rendah. Namun, katalis tidak mengubah tingkat energi zat awal (reaktan) maupun zat akhir (produk), sehingga nilai perubahan entalpi (ΔH) tetap atau tidak berubah.",
    supportingMaterial: "Fungsi katalis adalah menurunkan energi aktivasi (Ea) tanpa mengubah entalpi reaksi (ΔH)."
  },
  {
    id: 14,
    text: "Perhatikan persamaan reaksi berikut ini: X + Y → Z\nDari reaksi diatas diperoleh data percobaan sebagai berikut:\n\n| No. | 3 gram zat X | Konsentrasi pelarut Y [M] | Suhu | Waktu Reaksi |\n|:---:|:---:|:---:|:---:|:---:|\n| 1 | Bongkahan | 0.5 M | 25 °C | 1 s |\n| 2 | Bongkahan | 1 M | 25 °C | 0.5 s |\n| 3 | Serbuk | 0.5 M | 35 °C | 0.5 s |\n| 4 | Serbuk | 1 M | 35 °C | 0.25 s |\n\nBerdasarkan data hasil percobaan dapat disimpulkan adalah....",
    options: [
      { key: 'A', text: 'Kenaikan suhu dapat menurunkan laju reaksi.' },
      { key: 'B', text: 'Kenaikan suhu tidak mempengaruhi laju reaksi.' },
      { key: 'C', text: 'Kenaikan suhu, konsentrasi serta perbedaan luas permukaan yang besar dapat meningkatkan laju reaksi.' },
      { key: 'D', text: 'Konsentrasi larutan yang tetap dapat menurunkan laju reaksi.' },
      { key: 'E', text: 'Luas permukaan yang tetap dapat menurunkan laju reaksi.' }
    ],
    correctAnswer: 'C',
    explanation: "Data menunjukkan bahwa peningkatan konsentrasi (percobaan 1 ke 2), serta peningkatan suhu dan luas permukaan (percobaan 1 ke 3) semuanya memperpendek waktu reaksi, yang berarti meningkatkan laju reaksi.",
    supportingMaterial: "Faktor-faktor yang mempercepat laju reaksi meliputi peningkatan suhu, peningkatan konsentrasi reaktan, dan peningkatan luas permukaan bidang sentuh."
  },
  {
    id: 15,
    text: "Seorang siswa melakukan percobaan untuk menentukan laju reaksi dengan mereaksikan batu pualam dalam wujud bongkahan serta serbuk (massa 3.5 gram) dengan pereaksi larutan HCl dalam konsentrasi 1 M serta 2 M.\nPerhatikan gambar beberapa jenis reaksi berikut:\n\nhttps://core-ruangguru.s3.amazonaws.com/assets/ruang_belajar/questions/q_raytyd3716.PNG\n\nPernyataan X : laju reaksi akan semakin cepat dengan meningkatnya luas permukaan bidang sentuh dan meningkatnya suhu.\nPernyataan Y : laju reaksi akan semakin lambat dengan meningkatnya luas permukaan bidang sentuh dan meningkatnya suhu.\nPernyataan Z : laju reaksi akan semakin lambat dengan meningkatnya konsentrasi dan meningkatnya suhu.\n\nAlasan :\nSebab 1 : luas permukaan semakin besar maka akan semakin memperbesar peluang terjadinya tumbukan antar partikel.\nSebab 2 : suhu semakin besar maka akan memperbesar energi kinetik partikel sehingga semakin memperbesar kemungkinan partikel untuk bertumbukan.\nSebab 3 : luas permukaan semakin besar menyebabkan kemungkinan partikel bertumbukan semakin lambat sehingga laju reaksi semakin lambat.\n\nBerikut hubungan antara pernyataan dengan alasan yang tepat adalah...",
    options: [
      { key: 'A', text: 'pernyataan X dengan sebab 1' },
      { key: 'B', text: 'pernyataan Y dengan sebab 2' },
      { key: 'C', text: 'pernyataan X dengan sebab 3' },
      { key: 'D', text: 'pernyataan Y dengan sebab 3' },
      { key: 'E', text: 'pernyataan Y dengan sebab 1' }
    ],
    correctAnswer: 'A',
    explanation: "Pernyataan X benar karena peningkatan luas permukaan dan suhu memang mempercepat laju reaksi. Sebab 1 juga benar karena luas permukaan yang lebih besar meningkatkan peluang tumbukan antar partikel. Pasangan X dan Sebab 1 adalah hubungan yang tepat.",
    supportingMaterial: "Faktor-faktor yang mempercepat laju reaksi antara lain adalah peningkatan suhu (meningkatkan energi kinetik) dan peningkatan luas permukaan (meningkatkan frekuensi tumbukan)."
  },
  {
    id: 16,
    text: "Perhatikan tabel laju reaksi pada berbagai kondisi berikut!\n\n| No. | Seng | HCl | Suhu °C |\n|:---:|:---:|:---:|:---:|\n| 1. | Serbuk | 0.1 M | 35 |\n| 2. | Serbuk | 0.1 M | 45 |\n| 3. | Lempengan | 0.2 M | 25 |\n| 4. | Serbuk | 0.2 M | 45 |\n| 5. | Lempengan | 0.2 M | 45 |\n\nUrutan laju reaksi yang paling lambat adalah...",
    options: [
      { key: 'A', text: '1, 2, 3, 4, 5' },
      { key: 'B', text: '2, 3, 4, 5, 1' },
      { key: 'C', text: '3, 5, 1, 2, 4' },
      { key: 'D', text: '5, 4, 2, 3, 1' },
      { key: 'E', text: '3, 5, 1, 4, 2' }
    ],
    correctAnswer: 'C',
    explanation: "Urutan laju reaksi ditentukan oleh kombinasi faktor: suhu terendah (No. 3: 25°C) dan luas permukaan terkecil (Lempengan). Urutan logis: (3) Lempengan/25°C paling lambat, (5) Lempengan/45°C (karena konsentrasi lebih tinggi dari No. 1), (1) Serbuk/35°C/0.1M, (2) Serbuk/45°C/0.1M, dan (4) Serbuk/45°C/0.2M sebagai yang tercepat.",
    supportingMaterial: "Laju reaksi dipengaruhi oleh faktor-faktor yang saling berinteraksi. Luas permukaan dan suhu memiliki pengaruh yang sangat dominan terhadap frekuensi tumbukan efektif."
  },
  {
    id: 17,
    text: "Seorang siswa melakukan percobaan dengan mereaksikan batu pualam (25 gram) dengan air 500 mL. Didapatkan larutan campuran dengan konsentrasi sebesar 0,5 M dalam waktu 2 menit. Kemudian dilakukan kembali uji yang sama namun dengan menambahkan zat dalam reaksi sehingga didapatkan larutan campuran dengan waktu reaksi 1 menit. Maka dapat diidentifikasi bahwa zat tersebut adalah....",
    options: [
      { key: 'A', text: 'katalis' },
      { key: 'B', text: 'air' },
      { key: 'C', text: 'larutan CaCO₃' },
      { key: 'D', text: 'larutan HCl' },
      { key: 'E', text: 'larutan Na₂SO₃' }
    ],
    correctAnswer: 'A',
    explanation: "Zat yang ditambahkan mempercepat reaksi (mengurangi waktu reaksi dari 2 menit menjadi 1 menit) tanpa mengubah konsentrasi akhir yang diinginkan secara signifikan dalam konteks soal ini biasanya merujuk pada katalis.",
    supportingMaterial: "Katalis adalah zat yang dapat mempercepat laju reaksi dengan cara menurunkan energi aktivasi."
  },
  {
    id: 18,
    text: "Perhatikan tabel berikut ini!\n\n| Percobaan | Suhu | CaCO₃ | Pereaksi | Waktu |\n|:---:|:---:|:---:|:---:|:---:|\n| Percobaan 1 | 25°C | Serbuk | Air 200 mL | 5s |\n| Percobaan 2 | 50°C | Serbuk | Air 200 mL | 2.5s |\n\nBerdasarkan pernyataan tersebut manakah pernyataan dibawah ini yang paling tepat?",
    options: [
      { key: 'A', text: 'Percobaan 1 memberikan hasil lebih baik karena suhu yang digunakan rendah.' },
      { key: 'B', text: 'Percobaan 1 memberikan hasil lebih baik karena waktu yang dihasilkan lebih banyak.' },
      { key: 'C', text: 'Percobaan 2 memberikan hasil lebih baik karena menunjukan waktu yang lebih cepat dibandingkan percobaan 1' },
      { key: 'D', text: 'Percobaan 2 kurang baik karena waktu yang diberikan lebih rendah dari percobaan 1.' },
      { key: 'E', text: 'Percobaan 2 kurang baik karena suhu yang digunakan lebih besar dari percobaan 1 dan waktu yang lebih rendah dari percobaan 1.' }
    ],
    correctAnswer: 'C',
    explanation: "Percobaan 2 berlangsung lebih cepat (2.5s) dibandingkan percobaan 1 (5s) karena suhu yang digunakan lebih tinggi (50°C vs 25°C). Dalam konteks laju reaksi, hasil yang lebih cepat dianggap lebih baik atau lebih efisien.",
    supportingMaterial: "Kenaikan suhu meningkatkan energi kinetik partikel, sehingga frekuensi tumbukan efektif meningkat dan laju reaksi menjadi lebih cepat."
  },
  {
    id: 19,
    text: "Perhatikan tabel hasil percobaan berikut ini!\n\n| No. | Zat yang dihasilkan | Waktu reaksi (dalam detik) |\n|:---:|:---|:---:|\n| 1. | 5 mL Na₂SO₃ 0,5M + 5 mL HCl 1M | 214 |\n| 2. | 5 mL Na₂SO₃ 0,5M (50°C) + 5 mL HCl 2 M | 28 |\n| 3. | 2 mL Na₂SO₃ 0,5M + 3 mL Aquades + 5 mL HCl 1M | 1117 |\n| 4. | 5 mL HCl 1 M + butiran CaCO₃ 0,05 gram | 457 |\n| 5. | 5 mL HCl 2 M + 0,05 serbuk CaCO₃ | 38 |\n\nBerdasarkan data diatas manakah perbandingan dari masing-masing percobaan yang benar!",
    options: [
      { key: 'A', text: 'Perbandingan percobaan 1 dan 2: hasil percobaan 2 lebih cepat dibandingkan percobaan 1 karena suhu yang lebih tinggi.' },
      { key: 'B', text: 'Perbandingan percobaan 1 dan 2: hasil percobaan 2 lebih cepat dibandingkan percobaan 1 karena dipengaruhi oleh suhu dan juga konsentrasi HCl.' },
      { key: 'C', text: 'Perbandingan percobaan 1 dan 3: hasil percobaan 1 lebih cepat sebab volume lebih kecil.' },
      { key: 'D', text: 'Perbandingan percobaan 4 dan 5: hasil percobaan 5 lebih cepat sebab dipengaruhi oleh konsentrasi larutan HCl.' },
      { key: 'E', text: 'Perbandingan percobaan 4 dan 5: hasil percobaan 5 lebih cepat sebab dipengaruhi oleh luas permukaan bidang sentuh.' }
    ],
    correctAnswer: 'B',
    explanation: "Percobaan 2 lebih cepat dari percobaan 1 karena suhu lebih tinggi (50°C) AND konsentrasi HCl lebih tinggi (2M vs 1M). Pilihan B mencakup kedua faktor tersebut.",
    supportingMaterial: "Laju reaksi dipengaruhi oleh berbagai faktor seperti suhu, konsentrasi, dan luas permukaan. Seringkali beberapa faktor bekerja secara bersamaan dalam satu eksperimen."
  },
  {
    id: 20,
    text: "Batu kapur atau dalam istilah kimianya kalsium karbonat mampu bereaksi dengan senyawa asam seperti HI, HCl dan juga HBr dengan massa, konsentrasi, suhu zat dibuat sama. Perhatikan persamaan reaksi berikut ini :\nCaCO₃ (s) + 2HCl (aq) → CaCl₂ (aq) + CO₂ (aq) + H₂O (l)\nCaCO₃ (s) + 2HBr (aq) → CaBr₂ (aq) + CO₂ (aq) + H₂O (l)\nCaCO₃ (s) + 2HI (aq) → CaI₂ (aq) + CO₂ (aq) + H₂O (l)\nTentukan manakah asam yang bereaksi dari paling lambat ke cepat saat bereaksi dengan kalsium karbonat....",
    options: [
      { key: 'A', text: 'HF < HCl < HBr' },
      { key: 'B', text: 'HF > HBr > HCl' },
      { key: 'C', text: 'HBr > HCl > HF' },
      { key: 'D', text: 'HBr > HF > HCl' },
      { key: 'E', text: 'HCl > HBr > HF' }
    ],
    correctAnswer: 'A',
    explanation: "Kekuatan asam halogen meningkat dari atas ke bawah dalam satu golongan: HF < HCl < HBr < HI. Semakin kuat asamnya, semakin cepat reaksinya dengan CaCO₃. Jadi urutan dari yang paling lambat ke cepat adalah HF < HCl < HBr.",
    supportingMaterial: "Sifat kimia zat (kekuatan asam) merupakan salah satu faktor yang mempengaruhi laju reaksi."
  },
  {
    id: 21,
    text: "Perhatikan gambar berikut!\n\nhttps://core-ruangguru.s3.amazonaws.com/assets/ruang_belajar/questions/q_raytyd3716.PNG\n\nDiketahui bahwa batu pualam dalam bentuk serbuk yang direaksikan dengan HCl 2M dengan suhu tinggi lebih cepat bereaksi. siswa tersebut menyimpulkan bahwa laju reaksi dipengaruhi oleh luas permukaan bidang sentuh. Bagaimana pendapat anda mengenai percobaan diatas?",
    options: [
      { key: 'A', text: 'Setuju, tabung 4 paling cepat bereaksi sebab luas permukaan paling besar.' },
      { key: 'B', text: 'Setuju, tabung 3 paling cepat bereaksi sebab luas permukaan paling besar.' },
      { key: 'C', text: 'Tidak setuju, tabung 4 paling cepat bereaksi sebab dengan konsentrasi pereaksi yang besar.' },
      { key: 'D', text: 'Setuju, tabung 2 paling cepat bereaksi sebab dengan konsentrasi, suhu, dan luas permukaan yang paling besar.' },
      { key: 'E', text: 'Tidak setuju, tabung 3 batu pualam serbuk dengan HCl 2M paling cepat bereaksi sebab dengan konsentrasi pereaksi yang besar.' }
    ],
    correctAnswer: 'D',
    explanation: "Tabung 2 memiliki kondisi optimal untuk laju reaksi tercepat: bentuk serbuk (luas permukaan besar), konsentrasi HCl tinggi (2M), dan suhu tinggi (38°C). Pendapat D secara akurat mendeskripsikan mengapa tabung 2 adalah yang tercepat.",
    supportingMaterial: "Laju reaksi dipengaruhi oleh luas permukaan, konsentrasi, and suhu secara simultan dalam percobaan ini."
  },
  {
    id: 22,
    text: "Pada musim kemarau, resiko terjadinya kebakaran, baik kebakaran pemukiman maupun kebakaran hutan lebih besar daripada musim hujan. Empat orang siswa mencoba menganalisa mengapa hal tersebut dapat terjadi dengan dikaitkan pada faktor-faktor yang mempengaruhi laju reaksi pembakaran. Didapatkan analisa sebagai berikut:\nSiswa 1 : berpendapat bahwa pada musim kemarau kandungan air dalam tanaman berkurang sehingga seolah-olah konsentrasi zat yang akan terbakar meningkat dengan pengurangan jumlah air tersebut.\nSiswa 2 : berpendapat bahwa energi aktivasi reaksi pembakaran pada musim kemarau lebih kecil daripada musim hujan.\nSiswa 3 : berpendapat bahwa pada musim kemarau luas permukaan tumbukan antar partikelnya lebih besar daripada musim hujan.\nSiswa 4 : berpendapat bahwa pada musim kemarau energi kinetik dari partikel-partikel yang akan terbakar lebih besar dari pada saat musim hujan, dengan semakin besar energi kinetik maka akan semakin mudah melampaui energi aktivasi.\nDari keempat siswa tersebut analisa yang dapat diterima adalah....",
    options: [
      { key: 'A', text: 'Siswa 1 dan 2' },
      { key: 'B', text: 'Siswa 1 dan 4' },
      { key: 'C', text: 'Siswa 2 dan 3' },
      { key: 'D', text: 'Siswa 2 dan 4' },
      { key: 'E', text: 'Siswa 3 dan 4' }
    ],
    correctAnswer: 'B',
    explanation: "Analisa Siswa 1 benar karena berkurangnya air meningkatkan konsentrasi efektif bahan bakar. Analisa Siswa 4 benar karena suhu yang lebih tinggi di musim kemarau meningkatkan energi kinetik partikel, sehingga lebih banyak partikel yang memiliki energi cukup untuk melampaui energi aktivasi. Siswa 2 salah karena energi aktivasi tidak berubah oleh musim. Siswa 3 salah karena luas permukaan tidak secara signifikan berubah hanya karena musim kemarau dalam konteks ini.",
    supportingMaterial: "Faktor-faktor yang mempengaruhi laju reaksi meliputi konsentrasi, suhu, luas permukaan, and katalis. Suhu yang lebih tinggi meningkatkan energi kinetik partikel."
  },
  {
    id: 23,
    text: "Untuk mengetahui tingkat efektivitas obat maag dengan berbagai varian bentuk seperti serbuk, cair dan kepingan Berikut beberapa langkah kerja untuk membuat eksperimen tersebut.\n1. Mengambil obat maag dalam berbagai varian.\n2. Mengaduk larutan, kemudian didiamkan\n3. Mereaksikan dengan HCl.\n4. Mereaksikan dengan NaOH\n5. Mereaksikan dengan air\n6. Meningkatkan suhu larutan\n\nLangkah percobaan yang benar adalah....",
    options: [
      { key: 'A', text: '1, 3, 2' },
      { key: 'B', text: '1, 4, 2' },
      { key: 'C', text: '1, 3, 5' },
      { key: 'D', text: '1, 5, 2' },
      { key: 'E', text: '1, 6, 5' }
    ],
    correctAnswer: 'A',
    explanation: "Obat maag bekerja dengan menetralkan asam lambung (HCl). Untuk menguji efektivitasnya dalam berbagai varian bentuk (luas permukaan), langkah yang tepat adalah mengambil varian obat (1), mereaksikannya dengan HCl sebagai simulator asam lambung (3), dan mengaduknya untuk memastikan kontak maksimal serta mengamati hasilnya (2).",
    supportingMaterial: "Luas permukaan bidang sentuh mempengaruhi kecepatan netralisasi. Bentuk serbuk biasanya bereaksi lebih cepat dibandingkan kepingan karena frekuensi tumbukan efektif yang lebih tinggi."
  },
  {
    id: 24,
    text: "Untuk membuktikan pengaruh penambahan katalis pada laju reaksi seorang siswa melakukan sebuah percobaan sebagai berikut: Larutan H₂O₂ 5% direaksikan dengan larutan NaCl dan FeCl₃. Berikut beberapa langkah kerja untuk membuat eksperimen tersebut:\n1. Disiapkan 3 tabung reaksi.\n2. Dimasukkan larutan H₂O₂ 5% pada masing-masing tabung reaksi sebanyak 2 mL.\n3. Ditandai masing-masing tabung reaksi.\n4. Dimasukkan larutan NaCl 0,1M sebanyak 10 tetes pada tabung 1.\n5. Dimasukkan larutan NaCl 0,1M sebanyak 10 tetes pada tabung 2.\n6. Dimasukkan larutan FeCl₃ sebanyak 10 tetes pada tabung 3.\n7. Diamati waktu untuk bereaksi.\n\nLangkah percobaan yang benar adalah....",
    options: [
      { key: 'A', text: '1, 2, 3, 4, 5, 6, 7' },
      { key: 'B', text: '1, 2, 3, 4, 5, 6' },
      { key: 'C', text: '1, 2, 3, 4, 6, 7' },
      { key: 'D', text: '2, 3, 4, 5, 6, 7' },
      { key: 'E', text: '1, 3, 4, 5, 6, 7' }
    ],
    correctAnswer: 'A',
    explanation: "Eksperimen ini mengikuti urutan logis metode ilmiah: penyiapan alat (1), pengisian reaktan utama (2), identifikasi variabel (3), penambahan kontrol/zat pembanding (4 & 5), penambahan katalis potensial (6), dan observasi hasil (7). FeCl₃ berfungsi sebagai katalis untuk dekomposisi H₂O₂.",
    supportingMaterial: "Katalis adalah zat yang mempercepat laju reaksi dengan menurunkan energi aktivasi. Dalam reaksi dekomposisi hidrogen peroksida, ion Fe³⁺ dari FeCl₃ bertindak sebagai katalis homogen yang efektif."
  },
  {
    id: 25,
    text: "Beberapa siswa ingin membuktikan pengaruh luas permukaan bidang sentuh terhadap kecepatan laju reaksi. Diantara beberapa langkah-langkah berikut ini manakah yang paling tepat untuk membuktikan pengaruh luas permukaan terhadap laju reaksi.",
    options: [
      { key: 'A', text: 'Siswa 1 : menggunakan obat maag dalam 3 varian yang direaksikan dengan larutan HCl kemudian dipanaskan pada suhu yang berbeda.' },
      { key: 'B', text: 'Siswa 2 : menggunakan balon udara serta 3 varian dari obat redokson kemudian dilarutkan dalam botol yang telah terpasang balon karet pada tutupnya.' },
      { key: 'C', text: 'Siswa 3 : menggunakan batu pualam(CaCO₃) dalam berbagai bentuk yang direaksikan dengan larutan HCl dalam konsentrasi yang berbeda yakni 1 M, 2 M, 3 M.' },
      { key: 'D', text: 'Siswa 4 : menggunakan batu pualam (CaCO₃) dalam berbagai bentuk yang direaksikan dengan larutan HCl dalam suhu yang dibuat berbeda.' },
      { key: 'E', text: 'Siswa 5 : menggunakan larutan H₂O₂ 5% yang direaksikan larutan NaCl dan FeCl₃ dengan larutan dengan menambahkan katalis.' }
    ],
    correctAnswer: 'B',
    explanation: "Untuk membuktikan pengaruh luas permukaan, hanya bentuk fisik zat (variabel bebas) yang boleh diubah, sementara variabel lain (konsentrasi, suhu, katalis) harus tetap (variabel kontrol). Siswa 2 menggunakan 3 varian bentuk (tablet utuh, pecah, serbuk) dengan kondisi lingkungan yang sama, sehingga perbedaan laju pembentukan gas (yang diamati melalui balon) murni disebabkan oleh luas permukaan.",
    supportingMaterial: "Prinsip isolasi variabel dalam eksperimen kimia sangat penting. Jika suhu atau konsentrasi juga diubah (seperti pada opsi A, C, dan D), maka hasil eksperimen menjadi tidak valid untuk menyimpulkan satu faktor saja."
  },
  {
    id: 26,
    text: "Seorang siswa ingin mengetahui pengaruh suhu, konsentrasi serta luas permukaan dapat mempengaruhi laju reaksi. Terdapat batu pualam dalam berbagai bentuk serta larutan Na₂SO₃ dan larutan HCl dalam laboratorium. Bantulah siswa tersebut untuk menguji pengaruh suhu, konsentrasi dan luas permukaan terhadap kecepatan laju reaksi mulai dari persiapan alat dan bahan hingga percobaan dengan memilih prosedur percobaan berikut.\n\n**Alat:**\n| No | Alat |\n|:---:|:---|\n| 1 | Gelas arloji |\n| 2 | Spatula |\n| 3 | Batang pengaduk |\n| 4 | Neraca digital |\n| 5 | Stopwatch |\n| 6 | Erlenmeyer |\n| 7 | Tabung reaksi |\n| 8 | Gelas ukur 10 mL |\n| 9 | Gelas kimia 100 mL |\n| 10 | Termometer |\n| 11 | Kertas putih |\n| 12 | Pembakar spiritus |\n\n**Bahan:**\n| No | Bahan |\n|:---:|:---|\n| 1 | Larutan Na₂SO₃ |\n| 2 | Aquades |\n| 3 | Larutan HCl |\n| 4 | Batu pualam |\n| 5 | Larutan H₂SO₄ |\n\n**Langkah kerja:**\n1. Mengambil batu pualam CaCO₃ bongkahan dimasukkan dalam gelas kimia\n2. Mengambil larutan 5 ml Na₂SO₃ 0,5 M dan memasukkannya kedalam gelas kimia dan meletakkannya di atas kertas bertanda X kemudian ditambahkan 5 ml HCl 1 M kemudian mencatat waktu sampai selesai.\n3. Mengambil 5 ml larutan Na₂SO₃ 0,5 M memasukkannya kedalam gelas kimia dan dipanaskan sampai 50 °C kemudian meneruskan seperti langkah no.1\n4. Mengambil 2 ml larutan Na₂SO₃ 0,5 M memasukkannya ke dalam gelas kimia ditambahkan aquades 3 ml kemudian meneruskan seperti langkah no.1\n5. Mengambil 5 ml larutan HCl 1 M memasukkannya kedalam gelas kimia kemudian mengambil 0,05 gram batu pualam kedalam bentuk bongkahan memasukkannya ke dalam tabung reaksi dan mencatat waktu sampai selesai\n6. Mengulangi langkah no.4 tetapi batu pualam diganti dengan serbuk.\n\nAlat, bahan, dan urutan langkah kerja yang benar adalah....",
    options: [
      { key: 'A', text: 'Alat (1, 2, 3, 4, 7, 8, 10), Bahan (1, 2, 5), Langkah percobaan (3, 7, 4, 6, 2, 5)' },
      { key: 'B', text: 'Alat (1, 4, 5, 6, 7, 8, 9, 10, 11, 12), Bahan (1, 2, 3, 4), Langkah percobaan (1, 2, 3, 4, 5, 6)' },
      { key: 'C', text: 'Alat (1, 2, 3, 5, 8, 9, 11), Bahan (1, 3, 5), Langkah percobaan (3, 7, 4, 2, 6, 5)' },
      { key: 'D', text: 'Alat (1, 2, 3, 4, 8, 9, 10, 12, 13, 14, 15), Bahan (1, 3), Langkah percobaan (3, 7, 4, 2, 1, 5)' },
      { key: 'E', text: 'Alat (1, 2, 6, 8, 9, 10, 12, 13, 14, 15), Bahan (1, 2, 4), Langkah percobaan (3, 7, 4, 2, 6, 1, 5)' }
    ],
    correctAnswer: 'B',
    explanation: "Pilihan B adalah yang paling tepat karena mencakup seluruh alat (seperti termometer untuk suhu, stopwatch untuk waktu, neraca untuk masa pualam, dan pembakar spiritus untuk pemanasan) serta bahan (Na₂SO₃, air, HCl, dan pualam) yang diperlukan untuk menguji ketiga faktor tersebut (suhu, konsentrasi, dan luas permukaan). Langkah kerja 1-6 secara sistematis menguji pengaruh faktor-faktor tersebut dengan variabel yang terkontrol.",
    supportingMaterial: "Metode ilmiah dalam kimia menuntut pemilihan alat dan bahan yang sesuai dengan variabel yang ingin diteliti. Penentuan langkah kerja harus logis dan mampu menjawab rumusan masalah."
  },
  {
    id: 27,
    text: "Perhatikan langkah-langkah percobaan yang belum beraturan berikut ini!\n1. Menimbang senyawa kalsium Karbonat sebesar 1.25 gram sebanyak 2 kali.\n2. Mengambil larutan HCl 1M dan 2M sebanyak masing-masing 10 ml.\n3. Dipanaskan tabung 1 pada suhu 15°C serta tabung 2 pada suhu 30°C.\n4. Direaksikan senyawa kalsium karbonat dengan HCl 1M pada tabung 1 dan dengan HCl 2M pada tabung 2.\n5. Direaksikan senyawa kalsium karbonat dengan air.\n6. Diamati reaksi yang terjadi. jika reaksi berlangsung lebih cepat pada tabung 2 maka dipengaruhi oleh suhu dan konsentrasi.\n\nLangkah-langkah percobaan yang benar beserta urutannya untuk membuktikan suhu dan konsentrasi mempengaruhi laju reaksi adalah....",
    options: [
      { key: 'A', text: '1, 2, 4, 3, 6' },
      { key: 'B', text: '1, 3, 5, 2, 6' },
      { key: 'C', text: '1, 4, 2, 3, 5' },
      { key: 'D', text: '1, 4, 5, 2, 3' },
      { key: 'E', text: '1, 6, 5, 2, 4' }
    ],
    correctAnswer: 'A',
    explanation: "Urutan logis eksperimen untuk membuktikan pengaruh suhu dan konsentrasi dimulai dengan persiapan massa zat padat (1), persiapan larutan dengan variasi molaritas (2), pencampuran reaktan (4), pengaturan kondisi suhu yang berbeda pada masing-masing tabung (3), dan pengamatan hasil akhir (6). Opsi A memberikan urutan paling mendekati meskipun terdapat variasi dalam tahap pemanasan.",
    supportingMaterial: "Faktor-faktor yang mempengaruhi laju reaksi harus diuji dengan memanipulasi variabel independen (suhu dan konsentrasi) sambil menjaga variabel lain tetap konstan."
  },
  {
    id: 28,
    text: "Telur untuk mengetahui seberapa baik kualitas telur tersebut biasanya direndam dalam air bila mengapung maka kondisi telur telah rusak bila terendam maka kondisi telur masih layak. Cangkang telur yang mengandung kalsium karbonat jika direaksikan dengan asam cuka maka akan bereaksi dan membentuk garam kalsium karbonat larut. Cangkang telur (CaCO₃) bila direaksikan dengan asam cuka memiliki persamaan sebagai berikut:\nCaCO₃ (s) + 2CH₃COOH (aq) → Ca(CH₃COOH)₂ (aq) + CO₂(g) + H₂O (l)\nBerikut disajikan langkah-langkah percobaan untuk mengetahui reaksi yang terjadi pada cangkang telur dan asam cuka.\n1. Dimasukkan satu butir telur yang telah direbus kurang lebih 5 menit kedalam gelas kimia berukuran 250 mL.\n2. Dimasukkan satu butir telur kedalam gelas kimia 250 mL.\n3. Dituangkan larutan asam cuka 20% kedalam gelas kimia tersebut.\n4. Dituangkan larutan asam cuka 20% kedalam gelas kimia kemudian masukkan telur satu butir.\n5. Diletakkan gelas kimia diatas pemanas spiritus.\n6. Diamati reaksi yang terjadi antara cangkang telur dan asam cuka hingga terkelupas cangkang telur tersebut.\nLangkah kerja yang tepat untuk mengetahui tentang reaksi cangkang telur dengan asam cuka tersebut adalah....",
    options: [
      { key: 'A', text: '1, 2, 3, 4, 5' },
      { key: 'B', text: '1, 2, 3, 6' },
      { key: 'C', text: '3, 4, 5, 6' },
      { key: 'D', text: '3, 2, 5, 6' },
      { key: 'E', text: '4, 5, 6, 1' }
    ],
    correctAnswer: 'D',
    explanation: "Reaksi antara cangkang telur (CaCO₃) dengan asam cuka (CH₃COOH) menghasilkan gas CO₂ yang menyebabkan cangkang terkelupas. Langkah kerja yang sistematis dimulai dengan menyiapkan larutan asam cuka (3), memasukkan telur (2), melakukan pemanasan untuk mempercepat laju reaksi (5), dan mengamati hasilnya (6).",
    supportingMaterial: "Laju reaksi dipengaruhi oleh suhu. Pemanasan akan meningkatkan energi kinetik partikel sehingga tumbukan efektif lebih sering terjadi dan reaksi berlangsung lebih cepat."
  },
  {
    id: 29,
    text: "Perhatikan data-data percobaan berikut:\n\n| Percobaan | (H₂) mol/L | (SO₂) mol/L | Waktu Reaksi (Detik) |\n| :---: | :---: | :---: | :---: |\n| 1 | A | 4a | 36 |\n| 2 | 2a | 4a | 18 |\n| 3 | 4a | 4a | 9 |\n| 4 | 4a | 2a | 18 |\n| 5 | 4a | a | 36 |\n\nMaka ....",
    options: [
      { key: 'A', text: 'Orde reaksi terhadap H₂ adalah 2' },
      { key: 'B', text: 'Orde reaksi terhadap SO₂ adalah 2' },
      { key: 'C', text: 'Orde reaksi total adalah 4' },
      { key: 'D', text: 'Kecepatan reaksi menjadi 4x jika (H₂) dan (SO₂) dinaikkan 2x' },
      { key: 'E', text: 'Rumus kecepatan reaksi: V = k (H₂)² (SO₂)²' }
    ],
    correctAnswer: 'D',
    explanation: "Analisis data:\n1. Orde H₂ (Data 1 & 2): [H₂] naik 2x, waktu turun 2x (laju naik 2x), maka orde H₂ = 1.\n2. Orde SO₂ (Data 4 & 5): [SO₂] naik 2x, waktu turun 2x (laju naik 2x), maka orde SO₂ = 1.\n3. Orde total = 1 + 1 = 2.\n4. Jika [H₂] dan [SO₂] dinaikkan 2x, maka laju menjadi 2¹ × 2¹ = 4 kali lebih besar (Opsi D benar).",
    supportingMaterial: "Laju reaksi berbanding terbalik dengan waktu reaksi. Orde reaksi menentukan bagaimana perubahan konsentrasi mempengaruhi kecepatan reaksi secara eksponensial."
  },
  {
    id: 30,
    text: "Nitrogen oksida, NO, bereaksi dengan hidrogen membentuk dinitrogen oksida, N₂O dan uap air menurut persamaan: 2NO(g) + H₂(g) → N₂O(g) + H₂O(g). Pengaruh konsentrasi NO dan H₂ terhadap laju reaksi ditemukan sebagai berikut:\n\n| Percobaan | [NO] (M) | [H₂] (M) | Laju Awal (M/det) |\n| :---: | :---: | :---: | :---: |\n| 1 | 6 | 2 | 2 |\n| 2 | 12 | 2 | 8 |\n| 3 | 6 | 4 | 4 |\n\nLaju reaksi yang terjadi jika konsentrasi NO = 2 M dan konsentrasi H₂ = 5 M adalah ... (M/det)",
    options: [
      { key: 'A', text: '1/36' },
      { key: 'B', text: '1/18' },
      { key: 'C', text: '5/36' },
      { key: 'D', text: '5/18' },
      { key: 'E', text: '5/9' }
    ],
    correctAnswer: 'E',
    explanation: "1. Cari orde NO (Data 1 & 2): (12/6)^x = 8/2 -> 2^x = 4 -> x = 2.\n2. Cari orde H₂ (Data 1 & 3): (4/2)^y = 4/2 -> 2^y = 2 -> y = 1.\n3. Cari k (Data 1): 2 = k(6)²(2) -> 2 = 72k -> k = 1/36.\n4. Hitung laju ([NO]=2, [H₂]=5): v = (1/36)(2)²(5) = (1/36)(4)(5) = 20/36 = 5/9.",
    supportingMaterial: "Persamaan laju reaksi ditentukan secara eksperimental. Setelah orde reaksi dan konstanta laju (k) diketahui, laju reaksi pada berbagai konsentrasi dapat dihitung."
  },
  {
    id: 31,
    text: "Data hasil percobaan data sebagai berikut:\n\n| [BrO₃⁻] Awal (mol/dm³) | [Br⁻] Awal (mol/dm³) | [H⁺] (mol/dm³) | Waktu Reaksi (detik) |\n| :---: | :---: | :---: | :---: |\n| 0,4 | 0,24 | 0,01 | 152 ± 6 |\n| 0,8 | 0,24 | 0,01 | 73 ± 4 |\n| 0,4 | 0,48 | 0,01 | 75 ± 3 |\n| 0,8 | 0,24 | 0,02 | 19 ± 4 |\n\nKecepatan reaksi untuk: BrO₃⁻ + 5Br⁻ + 6H⁺ → 3Br₂ + 3H₂O adalah",
    options: [
      { key: 'A', text: 'v = k [BrO₃⁻][H⁺]²' },
      { key: 'B', text: 'v = k [Br⁻][H⁺]²' },
      { key: 'C', text: 'v = k [BrO₃⁻][Br⁻][H⁺]²' },
      { key: 'D', text: 'v = k [BrO₃⁻][Br⁻][H⁺]' },
      { key: 'E', text: 'v = k [BrO₃⁻][Br⁻]²[H⁺]' }
    ],
    correctAnswer: 'C',
    explanation: "1. Orde [BrO₃⁻] (Data 1 & 2): [BrO₃⁻] naik 2x, waktu turun 2x (laju naik 2x), maka orde = 1.\n2. Orde [Br⁻] (Data 1 & 3): [Br⁻] naik 2x, waktu turun 2x (laju naik 2x), maka orde = 1.\n3. Orde [H⁺] (Data 2 & 4): [H⁺] naik 2x, waktu turun 4x (laju naik 4x), maka orde = 2.\nPersamaan laju: v = k [BrO₃⁻][Br⁻][H⁺]².",
    supportingMaterial: "Laju reaksi berbanding terbalik dengan waktu reaksi. Orde reaksi ditentukan dengan membandingkan perubahan konsentrasi terhadap perubahan laju reaksi."
  },
  {
    id: 32,
    text: "Hasil percobaan reaksi: NO(g) + 2H₂(g) → H₂(g) + 2H₂O(g)\nDiperoleh data sebagai berikut:\n\n| No. | (NO) M | (H₂) M | Laju Reaksi |\n| :---: | :---: | :---: | :---: |\n| 1. | 0,6 | 0,1 | 3,2 |\n| 2. | 0,6 | 0,3 | 9,6 |\n| 3. | 0,2 | 0,5 | 1,0 |\n| 4. | 0,4 | 0,5 | 4,0 |\n\nTingkat reaksi untuk reaksi di atas adalah ....",
    options: [
      { key: 'A', text: '1,0' },
      { key: 'B', text: '1,5' },
      { key: 'C', text: '2,0' },
      { key: 'D', text: '2,5' },
      { key: 'E', text: '3,0' }
    ],
    correctAnswer: 'E',
    explanation: "1. Orde [H₂] (Data 1 & 2): [H₂] naik 3x, laju naik 3x (9,6/3,2), maka orde = 1.\n2. Orde [NO] (Data 3 & 4): [NO] naik 2x, laju naik 4x (4,0/1,0), maka orde = 2.\nTingkat reaksi (orde total) = 1 + 2 = 3.",
    supportingMaterial: "Tingkat reaksi atau orde total adalah jumlah dari seluruh orde reaksi terhadap masing-masing reaktan."
  },
  {
    id: 33,
    text: "Data berikut diperoleh dari reaksi antara hidrogen dan nitrogen oksida pada suhu 700°C.\n2H₂(g) + 2NO(g) → 2H₂O(g) + N₂(g)\n\n| Percobaan | [H₂] | [NO] | Laju (M/det) |\n| :---: | :---: | :---: | :---: |\n| 1 | 0,0100 | 0,0250 | 2,4 x 10⁻⁶ |\n| 2 | 0,0050 | 0,0250 | 1,2 x 10⁻⁶ |\n| 3 | 0,0100 | 0,0125 | 0,6 x 10⁻⁶ |\n| 4 | 0,4 | 0,5 | 4,0 |\n\nHukum/rumus laju reaksinya adalah ...",
    options: [
      { key: 'A', text: 'V = k [H₂] [NO]' },
      { key: 'B', text: 'V = k [H₂]² [NO]' },
      { key: 'C', text: 'V = k [H₂] [NO]²' },
      { key: 'D', text: 'V = k [H₂]² [NO]²' },
      { key: 'E', text: 'V = k [H₂] [NO]³' }
    ],
    correctAnswer: 'C',
    explanation: "1. Orde H₂ (Data 1 & 2): [H₂] turun 2x, laju turun 2x, maka orde = 1.\n2. Orde NO (Data 1 & 3): [NO] turun 2x, laju turun 4x (2,4 ke 0,6), maka orde = 2.\nPersamaan laju: V = k [H₂] [NO]².",
    supportingMaterial: "Hukum laju reaksi menyatakan hubungan antara laju reaksi dengan konsentrasi reaktan yang dipangkatkan dengan orde reaksinya."
  },
  {
    id: 34,
    text: "Reaksi : NO₂(g) + CO(g) → NO(g) + CO₂(g) adalah reaksi orde dua terhadap gas NO₂ dan orde nol terhadap gas CO. Perhatikan pernyataan berikut terkait reaksi tersebut:\n1. Persamaan laju reaksi untuk reaksi tersebut adalah v=k[NO₂] [CO]\n2. Reaksi akan menjadi 4 kali lebih cepat jika konsentrasi gas NO₂ dan gas CO dinaikkan menjadi 2 kali lebih besar.\n3. Satuan tetapan laju (k) untuk reaksi tersebut adalah mol⁻¹ .L.detik⁻¹\n4. Hubungan konsentrasi dan laju reaksi untuk masing-masing pereaksi adalah linear.\nhttps://roboguru-forum-cdn.ruangguru.com/440173c2-92e9-4d4d-ba63-fd9946dee0eb.png?convert=png\n\nPernyataan yang benar adalah...",
    options: [
      { key: 'A', text: '1 dan 2' },
      { key: 'B', text: '1 dan 3' },
      { key: 'C', text: '2 dan 3' },
      { key: 'D', text: '3 dan 4' },
      { key: 'E', text: '4 dan 1' }
    ],
    correctAnswer: 'C',
    explanation: "Analisis pernyataan:\n1. Salah, seharusnya v = k[NO₂]² karena orde CO adalah nol.\n2. Benar, jika [NO₂] naik 2x, laju naik 2² = 4x. [CO] tidak berpengaruh.\n3. Benar, untuk orde total 2, satuan k = M⁻¹s⁻¹ = L.mol⁻¹.s⁻¹.\n4. Salah, grafik untuk orde 2 (NO₂) seharusnya kuadratik/parabolik, bukan linear.",
    supportingMaterial: "Orde reaksi menentukan bentuk grafik hubungan konsentrasi terhadap laju serta satuan dari konstanta laju k."
  },
  {
    id: 35,
    text: "Percobaan kinetika reaksi X + Y → Q menghasilkan data sebagai berikut.\n\n| Percobaan | [X] (M) | [Y] (M) | Laju Reaksi Awal (M/detik) |\n| :---: | :---: | :---: | :---: |\n| 1. | 0,4 | 0,01 | 152 ± 8 |\n| 2. | 0,8 | 0,01 | 75 ± 4 |\n| 3. | 1,2 | 0,01 | 51 ± 3 |\n\nOrde reaksi terhadap X adalah ....",
    options: [
      { key: 'A', text: 'nol' },
      { key: 'B', text: 'setengah' },
      { key: 'C', text: 'satu' },
      { key: 'D', text: 'dua' },
      { key: 'E', text: 'tiga' }
    ],
    correctAnswer: 'C',
    explanation: "Meskipun kolom tertulis 'Laju Reaksi', data (152, 75, 51) menunjukkan hubungan berbanding terbalik yang sempurna dengan konsentrasi (152/2 ≈ 75, 152/3 ≈ 51). Dalam soal kinetika seperti ini, data tersebut seringkali merepresentasikan 'Waktu Reaksi'. Karena Laju (v) = 1/Waktu, maka jika waktu berkurang menjadi 1/2 saat konsentrasi naik 2x, berarti laju naik 2x. Jadi, orde reaksi terhadap X adalah 1.",
    supportingMaterial: "Laju reaksi berbanding terbalik dengan waktu reaksi (v ∝ 1/t). Jika konsentrasi naik n kali dan waktu turun menjadi 1/n kali, maka laju naik n kali, yang menandakan orde satu."
  },
  {
    id: 36,
    text: "Pada temperatur 500 K, laju reaksi:\nNO₂(g) + CO(g) → NO(g) + CO₂(g)\ndisajikan dalam bentuk grafik berikut.\nhttps://core-ruangguru.s3.amazonaws.com/assets/ruang_belajar/questions/q_cwc1mc1522.png\n\nBerdasarkan grafik tersebut maka persamaan laju reaksinya adalah ...",
    options: [
      { key: 'A', text: 'r = k[NO₂]' },
      { key: 'B', text: 'r = k[NO₂]²' },
      { key: 'C', text: 'r = k[CO]' },
      { key: 'D', text: 'r = k[NO₂][CO]' },
      { key: 'E', text: 'r = k[NO₂][CO]⁻¹' }
    ],
    correctAnswer: 'A',
    explanation: "Analisis grafik:\n1. Grafik laju vs [NO₂] adalah garis lurus linear yang melalui titik asal, menunjukkan orde 1 terhadap NO₂.\n2. Grafik laju vs [CO] adalah garis horizontal, menunjukkan bahwa laju tidak dipengaruhi oleh [CO], atau orde 0 terhadap CO.\nPersamaan laju: r = k [NO₂]¹ [CO]⁰ = k [NO₂].",
    supportingMaterial: "Grafik linear laju terhadap konsentrasi menunjukkan orde satu, sedangkan grafik horizontal menunjukkan orde nol."
  },
  {
    id: 37,
    text: "Reaksi fasa gas: 2NO(g) + Br₂(g) → 2NOBr(g)\nDilakukan dalam wadah tertutup dengan konsentrasi awal reaktan yang berbeda-beda. Pada tabel di bawah ini, yang dimaksud dengan waktu reaksi (t) adalah waktu awal reaksi sampai hilangnya warna Br₂.\n\n| Percobaan | [NO]₀ (M) | [Br₂]₀ (M) | t (menit) |\n| :---: | :---: | :---: | :---: |\n| 1 | 0,10 | 0,05 | 4 |\n| 2 | 0,10 | 0,10 | 2 |\n| 3 | 0,20 | 0,05 | 1 |\n\nBerdasarkan data ini, persamaan laju reaksi tersebut adalah ....",
    options: [
      { key: 'A', text: 'r = k[NO]²' },
      { key: 'B', text: 'r = k[Br₂]' },
      { key: 'C', text: 'r = k[NO][Br₂]' },
      { key: 'D', text: 'r = k[NO][Br₂]²' },
      { key: 'E', text: 'r = k[NO]²[Br₂]' }
    ],
    correctAnswer: 'E',
    explanation: "Analisis data:\n1. Orde Br₂ (Data 1 & 2): [Br₂] naik 2x, waktu turun 2x (laju naik 2x), maka orde Br₂ = 1.\n2. Orde NO (Data 1 & 3): [NO] naik 2x, waktu turun 4x (laju naik 4x), maka orde NO = 2.\nPersamaan laju: r = k [NO]² [Br₂].",
    supportingMaterial: "Waktu reaksi berbanding terbalik dengan laju reaksi. Jika waktu menjadi 1/4 saat konsentrasi naik 2x, itu berarti laju naik 4x (orde 2)."
  },
  {
    id: 38,
    text: "Dalam wadah tertutup, penguraian sulfuril klorida (SO₂Cl₂) menurut reaksi:\nSO₂Cl₂(g) → SO₂(g) + Cl₂(g)\nMempunyai laju r=k[SO₂Cl₂]. Pernyataan yang benar untuk reaksi tersebut adalah ....",
    options: [
      { key: 'A', text: 'Laju reaksi (r) akan semakin cepat selama reaksi berlangsung' },
      { key: 'B', text: 'Laju reaksi (r) menjadi lebih cepat jika volume wadah diperbesar' },
      { key: 'C', text: 'Konsentrasi SO₂ akan bertambah dengan laju sebesar r' },
      { key: 'D', text: 'Konsentrasi SO₂Cl₂ akan bertambah dengan laju sebesar r' },
      { key: 'E', text: 'Satuan konstanta laju reaksi (k) adalah M⁻¹s⁻¹' }
    ],
    correctAnswer: 'C',
    explanation: "Analisis pernyataan:\n- A: Salah, konsentrasi reaktan berkurang, laju melambat.\n- B: Salah, volume besar berarti konsentrasi kecil, laju melambat.\n- C: Benar, karena koefisien SO₂ adalah 1, laju pembentukannya sama dengan laju reaksi r.\n- D: Salah, SO₂Cl₂ adalah reaktan, konsentrasinya berkurang.\n- E: Salah, untuk orde 1, satuan k adalah s⁻¹.",
    supportingMaterial: "Laju reaksi didefinisikan sebagai laju pengurangan reaktan atau laju penambahan produk per satuan waktu, disesuaikan dengan koefisien stoikiometrinya."
  },
  {
    id: 39,
    text: "Reaksi berikut merupakan reaksi orde 1 terhadap H₂O₂.\n2H₂O₂(aq) → 2H₂O(l) + O₂(g)\nJika laju awal penguraian H₂O₂ adalah 5,6 x 10⁻⁵ M/s maka laju reaksi pada saat [H₂O₂] tersisa 25% adalah ...",
    options: [
      { key: 'A', text: '1,4 x 10⁻⁵' },
      { key: 'B', text: '1,8 x 10⁻⁵' },
      { key: 'C', text: '2,7 x 10⁻⁵' },
      { key: 'D', text: '5,4 x 10⁻⁵' },
      { key: 'E', text: '7,2 x 10⁻⁵' }
    ],
    correctAnswer: 'A',
    explanation: "Untuk reaksi orde 1, laju reaksi (v) berbanding lurus dengan konsentrasi (v = k[C]). Jika konsentrasi menjadi 25% (1/4) dari semula, maka laju reaksi juga menjadi 1/4 dari laju awal.\nv = 1/4 * (5,6 x 10⁻⁵) = 1,4 x 10⁻⁵ M/s.",
    supportingMaterial: "Pada reaksi orde satu, laju reaksi berubah secara linear terhadap perubahan konsentrasi reaktan."
  },
  {
    id: 40,
    text: "Diberikan data percobaan dari reaksi:\n2NO₂(g) → 2NO(g) + O₂(g)\n\n| Percobaan | [NO₂] awal (M) | Laju reaksi awal (M/s) |\n| :---: | :---: | :---: |\n| 1 | 0,01 | 7,1 x 10⁻⁵ |\n| 2 | 0,02 | 28,0 x 10⁻⁵ |\n\nHarga tetapan laju reaksi (k) berdasarkan data pada tabel adalah ....",
    options: [
      { key: 'A', text: '0,01 L/mol.s' },
      { key: 'B', text: '7,10 x 10⁻⁵ L/mol.s' },
      { key: 'C', text: '1,4 x 10⁻² L/mol.s' },
      { key: 'D', text: '0,71 L/mol.s' },
      { key: 'E', text: '7,10 L/mol.s' }
    ],
    correctAnswer: 'D',
    explanation: "1. Cari orde reaksi: (0,02/0,01)^x = (28/7,1) -> 2^x ≈ 4 -> x = 2.\n2. Persamaan laju: v = k [NO₂]².\n3. Hitung k (Data 1): 7,1 x 10⁻⁵ = k (0,01)² -> 7,1 x 10⁻⁵ = k (10⁻⁴) -> k = 0,71 L/mol.s.",
    supportingMaterial: "Tetapan laju k dapat dihitung dengan memasukkan salah satu data percobaan ke dalam persamaan laju yang sudah diketahui ordenya."
  }
];

export const GLOSSARY: GlossaryItem[] = [
  { term: 'Eksoterm', definition: 'Reaksi yang melepaskan energi panas ke lingkungan (H reaktan > H produk).' },
  { term: 'Endoterm', definition: 'Reaksi yang menyerap energi panas dari lingkungan (H reaktan < H produk).' },
  { term: 'Energi Aktivasi (Ea)', definition: 'Energi ambang minimum yang harus melampaui agar tumbukan antar partikel menghasilkan reaksi kimia.' },
  { term: 'Enzim', definition: 'Biokatalisator organik yang mempercepat reaksi kimia dalam makhluk hidup dengan sangat spesifik.' },
  { term: 'HOTS', definition: 'Higher Order Thinking Skills (Kemampuan berpikir tingkat tinggi) yang mencakup analisis, evaluasi, dan kreasi.' },
  { term: 'Inhibitor', definition: 'Zat yang bekerja sebaliknya dari katalis, yaitu memperlambat atau menghentikan laju reaksi.' },
  { term: 'Katalis', definition: 'Zat yang mempercepat laju reaksi dengan menurunkan energi aktivasi tanpa ikut terkonsumsi secara permanen dalam reaksi.' },
  { term: 'Katalis Heterogen', definition: 'Katalis yang berada dalam fase yang berbeda dengan reaktan (contoh: katalis padat dalam reaksi gas).' },
  { term: 'Katalis Homogen', definition: 'Katalis yang berada dalam fase yang sama dengan reaktan (contoh: gas dengan gas).' },
  { term: 'Kompleks Teraktivasi', definition: 'Keadaan transisi berenergi tinggi yang tidak stabil saat ikatan lama mulai putus dan ikatan baru mulai terbentuk.' },
  { term: 'Konsentrasi', definition: 'Ukuran jumlah partikel zat dalam suatu volume pelarut. Semakin pekat konsentrasi, semakin sering peluang tumbukan.' },
  { term: 'Konstanta Laju (k)', definition: 'Tetapan perbandingan spesifik untuk suatu reaksi pada suhu tertentu, menunjukkan kecepatan intrinsik reaksi.' },
  { term: 'Laju Reaksi', definition: 'Perubahan konsentrasi reaktan atau produk per satuan waktu. Dinyatakan dalam M/s atau mol/L.detik.' },
  { term: 'Luas Permukaan', definition: 'Total area bidang sentuh zat padat yang tersedia untuk bereaksi. Semakin halus partikel, semakin besar luas permukaannya.' },
  { term: 'Molaritas (M)', definition: 'Satuan konsentrasi yang menyatakan jumlah mol zat terlarut dalam satu liter larutan.' },
  { term: 'Orde Dua', definition: 'Kondisi di mana laju reaksi berubah secara kuadratik terhadap perubahan konsentrasi reaktan.' },
  { term: 'Orde Nol', definition: 'Kondisi di mana laju reaksi konstan dan tidak dipengaruhi oleh perubahan konsentrasi reaktan.' },
  { term: 'Orde Reaksi', definition: 'Bilangan pangkat yang menyatakan besarnya pengaruh konsentrasi reaktan terhadap laju reaksi.' },
  { term: 'Orde Satu', definition: 'Kondisi di mana laju reaksi berubah secara linear (berbanding lurus) terhadap perubahan konsentrasi reaktan.' },
  { term: 'Orientasi Tumbukan', definition: 'Arah atau posisi relatif partikel saat bertumbukan yang menentukan apakah tumbukan tersebut berhasil bereaksi atau tidak.' },
  { term: 'Persamaan Laju Reaksi', definition: 'Hubungan matematis antara laju reaksi dengan konstanta laju (k) dan konsentrasi reaktan yang dipangkatkan ordenya.' },
  { term: 'Suhu', definition: 'Ukuran energi kinetik rata-rata partikel. Kenaikan suhu meningkatkan kecepatan partikel sehingga tumbukan lebih energetik.' },
  { term: 'Teori Tumbukan', definition: 'Teori yang menjelaskan mekanisme reaksi berdasarkan tumbukan antar partikel yang harus memiliki energi dan orientasi yang tepat.' },
  { term: 'Tumbukan Efektif', definition: 'Tumbukan antar partikel yang menghasilkan pemutusan ikatan lama dan pembentukan ikatan baru karena memiliki energi ≥ Ea.' },
  { term: 'Variabel Bebas', definition: 'Variabel yang sengaja diubah-ubah dalam eksperimen untuk melihat pengaruhnya (contoh: variasi suhu).' },
  { term: 'Variabel Kontrol', definition: 'Variabel yang dijaga tetap agar tidak mempengaruhi hasil eksperimen (contoh: volume larutan).' },
  { term: 'Variabel Terikat', definition: 'Variabel yang diukur sebagai hasil dari eksperimen (contoh: waktu reaksi atau laju reaksi).' }
];