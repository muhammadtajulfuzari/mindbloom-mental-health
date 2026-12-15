(function (root) {
  const topics = [
    { name: 'anxiety', pattern: /\b(cemas|cemasnya|panik|anxiety|anxious|gelisah|khawatir|takut|nervous|deg-degan)\b/i },
    { name: 'sadness', pattern: /\b(sedih|kehilangan|berduka|duka|menangis|patah hati|sedih|depresi|down|murung)\b/i },
    { name: 'stress', pattern: /\b(stres|stress|tertekan|kewalahan|burnout|lelah|capek|overwhelming|overload)\b/i },
    { name: 'lonely', pattern: /\b(kesepian|kesendirian|lonely|pertemanan|dikucilkan|sendirian|isolated)\b/i },
    { name: 'sleep', pattern: /\b(tidur|insomnia|begadang|terbangun|sleep|bangun|sulit tidur|tidak bisa tidur)\b/i },
    { name: 'relationships', pattern: /\b(keluarga|orang tua|teman|pasangan|konflik|bertengkar|hubungan|relationship)\b/i },
    { name: 'financial', pattern: /\b(uang|keuangan|finansial|biaya|utang|hutang|budget|money)\b/i },
    { name: 'study', pattern: /\b(belajar|ujian|kuliah|tugas|skripsi|fokus|konsentrasi|menunda|prokrastinasi|produktif|exam|study|homework)\b/i },
    { name: 'motivation', pattern: /\b(semangat|motivasi|dorongan|energi|passion|inisiatif|termotivasi|malas|mood)\b/i },
    { name: 'gratitude', pattern: /\b(terima kasih|terima kasih|thanks|grateful|syukur|apresiasi)\b/i }
  ];

  const crisisPattern = /\b(bunuh diri|mengakhiri hidup|akhiri hidup|mengakhiri nyawa|ingin mati|mau mati|pengen mati|tidak ingin hidup|tidak mau hidup|gak mau hidup|nggak mau hidup|nyakitin diri|menyakiti diri|melukai diri|melukai diriku|tidak aman|overdosis|overdose|self[\s-]?harm|suicide)\b/i;
  
  function isCrisis(text) {
    return crisisPattern.test(String(text || ''));
  }

  function topicFor(text) {
    const match = topics.find((topic) => topic.pattern.test(text));
    return match ? match.name : null;
  }

  function getRandomElement(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function buildReply(message, history = []) {
    const text = String(message || '').trim();
    
    if (isCrisis(text)) {
      return 'Aku ikut prihatin kamu menghadapi ini. Jika kamu mungkin menyakiti diri atau berada dalam bahaya sekarang, segera hubungi layanan darurat setempat atau pergi ke unit gawat darurat. Jika bisa, jauhi benda yang bisa melukaimu dan minta orang tepercaya untuk menemanimu sekarang. Apakah kamu berada di tempat yang aman saat ini?';
    }

    // Greeting responses
    if (/^(hi|hai|halo|hello|hey|pagi|siang|sore|malam)[!.\s?]*$/i.test(text)) {
      const greetings = [
        'Halo! Apa kabar? Senang punya orang untuk diajak berbicara 😊',
        'Hai! Bagaimana hari-mu sejauh ini?',
        'Pagi/siang/sore/malam! Ada yang bisa aku bantu?',
        'Hey! Apa yang sedang kamu pikirkan sekarang?'
      ];
      return getRandomElement(greetings);
    }

    // Check for follow-up questions
    if (/^(iya|ya|baik|oke|ok|nggak|tidak|maybe|mungkin|gimana|bagaimana|terus|lalu|apa|siapa|berapa|kapan|di mana|mengapa|kenapa|beri|mau|boleh|coba|contoh)\b/i.test(text) && text.length < 150) {
      const recentMessages = history.filter((e) => e && e.role === 'user').slice(-5);
      if (recentMessages.length >= 1) {
        // User is continuing a previous conversation
        const topic = topicFor(text) || topicFor(recentMessages[recentMessages.length - 1]?.text || '');
        
        if (topic) {
          const contextualFollowUps = {
            anxiety: [
              'Sudah coba teknik pernapasan atau grounding yang aku sebutkan? Mana yang paling terasa membantu?',
              'Kapan biasanya kecemasan itu muncul? Adakah pemicunya yang spesifik?',
              'Apakah ada orang yang bisa kamu ajak bicara tentang hal ini?'
            ],
            stress: [
              'Hal apa yang paling urgent untuk kamu tangani dulu?',
              'Apakah ada yang bisa kamu delegasikan atau tunda untuk sekarang?',
              'Kapan kamu bisa istirahat sejenak dari semua ini?'
            ],
            sleep: [
              'Sudah berapa malam kamu kurang tidur? Apa yang biasanya mengganggu?',
              'Pernah coba rutin tidur di jam yang sama setiap hari?',
              'Apakah ada kebiasaan sebelum tidur yang bisa kamu ubah?'
            ],
            study: [
              'Mau contoh? Ambil satu halaman materi yang paling sulit, kita breakdown jadi sub-topic yang lebih kecil. Topik apa?',
              'Contoh praktis: buat mind map dari halaman materi, lalu tutup dan rekonstruksi dari memori. Efektif!',
              'Contoh: pilih halaman materi yang challenging, coba ajarkan ke teman atau rubber duck (hewan mainan). Lihat mana yang masih blur.'
            ],
            lonely: [
              'Ada seseorang yang kamu rasa aman untuk dihubungi?',
              'Aktivitas apa yang bisa kamu lakukan bersama orang lain?',
              'Apakah kamu merasa siap untuk mencoba reach out?'
            ],
            motivation: [
              'Apa yang biasanya membuat kamu bersemangat? Bisa kita cari itu?',
              'Mungkin tubuhmu butuh istirahat dulu sebelum ambil langkah baru?',
              'Target kecil apa yang bisa kamu capai hari ini untuk boost mood?'
            ]
          };
          
          return getRandomElement(contextualFollowUps[topic] || [
            'Cerita lebih banyak tentang itu, dong. Aku siap dengarkan.',
            'Memang benar itu tantangan yang berat. Ada ide apa yang bisa dicoba?',
            'Kalau boleh tahu, bagaimana kamu merasa sekarang?'
          ]);
        }
      }
    }

    let topic = topicFor(text);

    // Main response logic
    switch (topic) {
      case 'anxiety':
        const anxietyResponses = [
          'Kecemasan itu memang mengganggu, tapi kamu gak sendirian. Hal yang bisa dibantu: sebutkan 5 hal yang kamu lihat, 4 yang kamu dengar, 3 yang kamu raba, 2 yang kamu cium, 1 yang kamu rasa di mulutmu. Ini bisa bantu "ground" kamu ke saat ini.',
          'Panik? Coba letakkan kaki kuat di lantai dan tarik napas perlahan (hitung hingga 4 saat masuk, tahan 4, keluar 4). Gak perlu sempurna. Apa pemicunya?',
          'Kecemasan seringkali lebih besar di kepala daripada kenyataannya. Apa yang paling kamu khawatirkan sekarang? Kita bisa breakdown jadi bagian-bagian kecil.',
          'Tubuh kamu mungkin dalam mode "fight or flight". Yang membantu: pindah tempat, gerak badan, atau cari orang yang bikin kamu tenang. Mana yang bisa kamu coba sekarang?'
        ];
        return getRandomElement(anxietyResponses);

      case 'stress':
        const stressResponses = [
          'Stres berat banget ya. Strategi: tulis semua yang mengganggu pikiranmu, lalu pilih 2-3 yang paling urgent. Sisanya bisa nunggu. Mana yang paling mendesak hari ini?',
          'Kewalahan? Wajar itu. Coba buat pause 5 menit—minum air, napas dalam, atau gerak sebentar. Setelah itu, fokus ke satu task kecil dulu. Mau dimulai dari mana?',
          'Burnout adalah real. Kalau bisa, identifikasi apa yang paling menguras energi. Bisa dihilangkan, delegasi, atau cuma nundanya? Apa pilihan yang realistis?',
          'Ketika stres tinggi, kualitas sleep, diet, dan exercise biasanya jatuh, yang malah bikin stres lebih parah. Mana dari tiga ini yang paling mudah dimulai sekarang?'
        ];
        return getRandomElement(stressResponses);

      case 'sleep':
        const sleepResponses = [
          'Tidur yang cukup itu essential. Langkah praktis: tetapkan jam tidur dan bangun yang sama (bahkan akhir pekan), matikan screen 30 menit sebelum tidur, buat kamar gelap dan sejuk. Mana yang paling mudah diubah?',
          'Insomnia itu sering kali berkaitan dengan stress atau kebiasaan. Coba: jangan "memaksa" tidur (malah kontraproduktif), lakukan aktivitas santai sampai mengantuk. Apa yang biasanya mengganggu tidurmu?',
          'Tidur berkualitas bergantung pada ritual malam. Bisa jadi: magnesium dari makanan, herbal seperti chamomile, atau podcast relaxing. Sudah coba apa?',
          'Begadang terus-menerus bakal bikin mood, fokus, dan kesehatan menurun. Kalau gak bisa tidur lama, minimal ambil 20-30 menit nap di siang hari. Kapan bisa mulai?'
        ];
        return getRandomElement(sleepResponses);

      case 'study':
        const studyResponses = [
          'Kesulitan dengan ujian adalah hal yang umum. Strategi efektif: pahami konsep bukan hafal, latihan soal lebih penting dari baca buku berulang, istirahat sebelum ujian lebih penting daripada begadang review. Kapan ujiannya?',
          'Prokrastinasi biasanya sign bahwa task terlalu besar atau kurang jelas. Untuk ujian, pecah jadi sub-topic (5-15 menit per topik), mulai dari yang paling mudah. Yang mau didikerjakan dulu?',
          'Belajar efektif itu bukan soal jam, tapi kualitas fokus. Untuk persiapan ujian: coba buka buku/video, tulis pertanyaan yang ingin dijawab, coba jawab sendiri dulu, baru cek. Topik ujian apa yang paling susah?',
          'Fokus terpecah dalam persiapan ujian? Isolir dari distraksi (silent phone, hapus tab browser), buat target jelas (cth: "pahami bab 3 dalam 45 menit"), ambil break setelah. Sudah coba Pomodoro untuk ujian?'
        ];
        return getRandomElement(studyResponses);

      case 'lonely':
        const lonelyResponses = [
          'Kesepian itu berbeda dari being alone—bisa sedih meski sama orang, atau nyaman sendirian. Apa yang terasa hilang atau kurang buat kamu?',
          'Reach out gak harus grand. SMS singkat, panggilan 5 menit, atau main game online bareng teman bisa jadi awal. Siapa yang bisa kamu hubungi hari ini?',
          'Sulit dekat sama orang itu normal, terutama kalau pernah hurt. Tapi connection bisa dimulai dari kecil: group activity, hobby club, atau even komunitas online. Apa interest kamu?',
          'Kesepian sosial, fisik, atau romantic—tiap jenis butuh strategi berbeda. Mana yang paling kamu rasakan sekarang?'
        ];
        return getRandomElement(lonelyResponses);

      case 'sadness':
        const sadnessResponses = [
          'Sedih itu bagian dari kehidupan. Hal sehat: biarkan dirimu merasakan, cerita ke orang yang aman, tapi jangan isolated. Ada orang yang bisa kamu ajak bicara tentang kesedihan ini?',
          'Kesedihan yang kamu rasakan itu valid. Jika kesedihan konsisten dalam minggu-minggu, bisa jadi tanda lebih serius. Penting untuk talk to professional. Bagaimana durasi dan intensitasnya?',
          'Kesedihan itu kompleks, apalagi kalo dikaitkan dengan ujian atau stressor tertentu. Aktivitas kecil bisa bantu: keluar rumah, jalan santai, dengar musik favorit. Mana yang bisa dicoba hari ini?',
          'Kehilangan atau kesadihan itu sakit. Biar sedih, tapi jangan lupa self-care: makan teratur, tidur cukup, gerak badan sedikit. Itu bukan "menyia-nyiakan" kesedihan, malah ngerawat diri saat terluka.'
        ];
        return getRandomElement(sadnessResponses);

      case 'relationships':
        const relationshipResponses = [
          'Konflik hubungan itu kompleks. Langkah pertama: kamu rasa apa? Terus apa yang kamu butuh dari orang itu? Kalau bisa, komunikasikan dengan tenang tanpa blame. Apa yang terjadi?',
          'Hubungan dengan orang tua sering complicated. Ada boundary atau komunikasi yang kamu ingin ubah? Atau butuh bantuan mediasi?',
          'Pasangan/teman gak se-match ekspektasi? Penting remember: orang lain gak tanggung jawab untuk "complete" kita. Tapi juga valid untuk expect basic respect. Apa yang trigger-mu?',
          'Toxic relationship itu real, dan keluar itu brave. Tapi pastikan kamu safe first, punya support system, dan plan. Mau bahas strategi?'
        ];
        return getRandomElement(relationshipResponses);

      case 'financial':
        const financialResponses = [
          'Tekanan finansial berat banget. Praktis: buat list kebutuhan vs wants, identifikasi priority (food, shelter, essential), cari bantuan/subsidi jika tersedia. Apa yang paling urgent?',
          'Utang bisa overwhelming. Strategi: susun rencana pembayaran realistic, cari income tambahan atau kurangi expense di area non-essential, talk to creditor kalau perlu. Sudah bikin plan?',
          'Kalau kesehatan mental juga terdampak, prioritas itu. Cari community support, food bank, atau financial counseling free. Kamu gak harus handle ini sendiri.',
          'Money stress sering linked ke shame. Penting: ini temporary situation, bukan definisi kamu. Focus ke action kecil yang bisa kontrol. Apa step pertama?'
        ];
        return getRandomElement(financialResponses);

      case 'motivation':
        const motivationResponses = [
          'Kurang energi/motivasi? Bisa sign dari: kecapean, burnout, depresi, atau butuh break. Mana yang kira-kira case-mu?',
          'Motivation gak selalu consistent—itu normal. Strategi: set tiny goals (literally 10 minutes), celebrate small wins, rest tanpa guilt. Apa yang masih bisa kamu lakukan dengan minimal effort?',
          'Passion itu bagus, tapi juga sustainable. Kalau chasing goal bikin kamu miserable, worth to reassess. Apa yang kamu think is worth fighting for?',
          'Sometimes kita perlu dopamine hit kecil: exercise, creative activity, time with people yang bikin happy. Apa yang bisa jadi mini-reward?'
        ];
        return getRandomElement(motivationResponses);

      default:
        if (/\b(rencana|jadwal|24 jam|plan|routine)\b/i.test(text)) {
          const planResponses = [
            'Rencana baik itu: realistic, flexible, dan punya break. Tentukan tujuan utama hari, baru breakdown jadi task-task kecil. Morning routine? Afternoon focus block? Evening wind-down? Mana yang kamu ingin improve?',
            'Jadwal itu tool, bukan master. Prioritas: identifikasi 1-2 task tujuan utama yang paling penting, 1-2 aktivitas maintenance (makan, tidur, gerak), sisanya flexible. Apa prioritas hari ini?',
            'Rencana 24 jam yang sustainable: tetapkan tujuan utama dulu, baru alokasikan 8h sleep, 1-2h self-care, 6-8h work/study, 2-3h leisure/social, sisanya eat/admin. Tujuan utama apa hari ini?',
            'Mau bikin routine yang sustainable? Mulai dengan tujuan utama yang jelas, kemudian 1-2 habit kecil, establish itu, baru add lebih. Tujuan utama yang ingin dicapai?'
          ];
          return getRandomElement(planResponses);
        }

        const defaultResponses = [
          'Cerita lebih banyak tentang situasimu. Aku siap dengarkan tanpa judgment. (Catatan: mode lokal aku agak terbatas, tapi aku siap bantu sebaik mungkin.) Apa yang paling bothering kamu sekarang?',
          'Sounds like ada yang complicated di pikiran kamu. Mode lokal AI aku memiliki keterbatasan, tapi mari coba. Apa yang kamu rasa butuh dari conversation ini?',
          'Hmm, interesting. Bisa elaborate sedikit? Konteks apa yang aku miss? (Catatan: mode lokal aku agak terbatas, tapi aku siap bantu sebaik mungkin)',
          'Aku ingin memahami dengan lebih baik. Mode lokal memang punya keterbatasan, tapi kita coba! Apa yang kamu rasa, apa yang kamu butuh, dan apa yang sudah coba?',
          'Baik, aku dengar kamu. Situasi challenging ya. Ada yang spesifik yang bisa aku bantu? (Catatan: kemampuan mode lokal aku terbatas, tapi aku siap coba.)'
        ];
        return getRandomElement(defaultResponses);
    }
  }

  const assistant = { isCrisis, buildReply, topicFor };
  if (typeof module !== 'undefined' && module.exports) module.exports = assistant;
  else root.MindBloomLocalAssistant = assistant;
})(globalThis);
