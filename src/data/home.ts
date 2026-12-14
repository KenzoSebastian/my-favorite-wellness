import type { Locale } from './navigation';

export interface ApproachPillar {
  number: string;
  title: string;
  description: string;
}

export interface WellnessProgram {
  id: string;
  number: string;
  title: string;
  audienceLabel: string;
  audience: string;
  focusLabel: string;
  highlights: string[];
  ctaLabel: string;
  goalValue: string;
}

export interface WhyReason {
  number: string;
  title: string;
  description: string;
}

export interface ClientStory {
  imageKey: 'lilian' | 'inge' | 'deta';
  imageAlt: string;
  photoBadge: string;
  name: string;
  ageLabel: string;
  role: string;
  focusTag: string;
  quote: string;
  lifestyleHighlight: string;
}

export interface ConsultationFormCopy {
  eyebrow: string;
  heading: string;
  description: string;
  contactCardTitle: string;
  phoneLabel: string;
  emailLabel: string;
  hoursLabel: string;
  locationLabel: string;
  instagramLabel: string;
  formTitle: string;
  nameLabel: string;
  namePlaceholder: string;
  nameError: string;
  ageRangeLabel: string;
  ageRangePlaceholder: string;
  ageRangeError: string;
  ageOptions: string[];
  goalLabel: string;
  goalPlaceholder: string;
  goalError: string;
  goalOptions: string[];
  notesLabel: string;
  notesPlaceholder: string;
  submitLabel: string;
  privacyNote: string;
  fallbackTitle: string;
  fallbackDescription: string;
  openWhatsAppLabel: string;
  copyMessageLabel: string;
  copiedLabel: string;
  preselectedNotice: string;
}

export interface HomePageCopy {
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    audienceNote: string;
    imageAlt: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    highlights: { label: string; value: string }[];
    imageAlt: string;
  };
  approach: {
    eyebrow: string;
    heading: string;
    intro: string;
    pillars: ApproachPillar[];
  };
  programs: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: WellnessProgram[];
  };
  why: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: WhyReason[];
  };
  stories: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: ClientStory[];
    disclaimer: string;
  };
  journalPreview: {
    eyebrow: string;
    heading: string;
    intro: string;
    viewAllLabel: string;
    readMoreLabel: string;
  };
  consultation: ConsultationFormCopy;
}

export const HOME_COPY: Record<Locale, HomePageCopy> = {
  en: {
    hero: {
      eyebrow: 'PERSONALIZED WELLNESS FOR WOMEN 35–55',
      headline: 'Age Well. Feel Strong. Live Better.',
      subheadline:
        'Discover a smarter approach to fat loss, metabolic health, and healthy aging through personalized wellness guidance.',
      primaryCta: 'START YOUR WELLNESS JOURNEY',
      secondaryCta: 'Explore Our Approach',
      audienceNote: '1-on-1 Personal Guidance | Science-Informed Education | Long-Term Vitality',
      imageAlt: 'Poised woman in her early forties enjoying calm morning wellness in a sunlit studio',
    },
    about: {
      eyebrow: 'ABOUT MY FAVORITE',
      heading: 'Personalized Wellness Built for Women Navigating Midlife Changes',
      paragraphs: [
        'MY FAVORITE helps women aged 35 to 55 build sustainable health habits, support metabolic function, and feel confident as their bodies evolve.',
        'Many women find that strict calorie cutting and exhausting workouts stop working in their late thirties and forties. We focus on long-term body composition, practical daily nutrition, and structured personal guidance so you can stay strong and comfortable through every stage of midlife.',
      ],
      highlights: [
        { label: 'Core Audience', value: 'Women Aged 35 to 55' },
        { label: 'Coaching Model', value: 'Personalized 1-on-1 Support' },
        { label: 'Primary Focus', value: 'Fat Loss & Metabolic Care' },
      ],
      imageAlt: 'Two women engaged in a calm personal wellness consultation at a minimalist stone table',
    },
    approach: {
      eyebrow: 'OUR APPROACH',
      heading: 'Four Pillars of Sustainable Body Transformation',
      intro:
        'Every client begins with an honest evaluation of daily routines, nutritional gaps, and recovery quality across four connected pillars.',
      pillars: [
        {
          number: '01',
          title: 'Fat Loss & Body Transformation',
          description:
            'Prioritize reducing excess body fat while protecting lean muscle mass so your physique stays firm, balanced, and functional.',
        },
        {
          number: '02',
          title: 'Metabolic Health',
          description:
            'Support steady daily energy, balanced blood sugar habits, and efficient nutrient utilization as natural metabolic rhythms shift.',
        },
        {
          number: '03',
          title: 'Healthy Aging',
          description:
            'Adopt realistic movement, sleep hygiene, and recovery routines that preserve mobility, skin vitality, and daily resilience.',
        },
        {
          number: '04',
          title: 'Nutrition & Wellness Support',
          description:
            'Pair everyday whole-food planning with targeted nutritional support selected specifically for your individual routine.',
        },
      ],
    },
    programs: {
      eyebrow: 'OUR WELLNESS PROGRAMS',
      heading: 'Guided Programs Designed Around Your Life Stage',
      intro:
        'Each pathway provides structured personal coaching, practical lifestyle education, and tailored nutritional support recommendations based on your consultation.',
      items: [
        {
          id: 'metabolic-reset',
          number: '01',
          title: 'Metabolic Reset & Weight Management Foundation',
          audienceLabel: "Who It's For",
          audience:
            'Women aged 35 to 55 experiencing sluggish metabolism, afternoon fatigue, or stubborn weight changes.',
          focusLabel: 'Coaching Focus & Approach',
          highlights: [
            'Initial lifestyle and dietary rhythm assessment',
            'Practical macronutrient balance for steady energy',
            'Daily hydration and sleep hygiene targets',
            'Structured 1-on-1 progress check-ins',
          ],
          ctaLabel: 'Inquire About Metabolic Program',
          goalValue: 'Metabolic Health',
        },
        {
          id: 'lean-body',
          number: '02',
          title: 'Lean Body & Fat Loss Transformation',
          audienceLabel: "Who It's For",
          audience:
            'Women aiming to reduce excess body fat steadily while preserving lean muscle tone and strength.',
          focusLabel: 'Coaching Focus & Approach',
          highlights: [
            'Protein-prioritized meal structure for fullness',
            'Strength-friendly weekly activity planning',
            'Body composition habit tracking beyond scale weight',
            'Personalized daily nutritional support guidance',
          ],
          ctaLabel: 'Inquire About Transformation Program',
          goalValue: 'Fat Loss & Body Transformation',
        },
        {
          id: 'vitality-mentoring',
          number: '03',
          title: 'Healthy Aging & Vitality Mentoring',
          audienceLabel: "Who It's For",
          audience:
            'Women with established habits who want consistent stamina, graceful longevity, and long-term maintenance.',
          focusLabel: 'Coaching Focus & Approach',
          highlights: [
            'Long-term longevity and mobility habit design',
            'Stress load and recovery rhythm alignment',
            'Seasonal nutritional fine-tuning for midlife needs',
            'Ongoing supportive consultation',
          ],
          ctaLabel: 'Inquire About Vitality Mentoring',
          goalValue: 'Healthy Aging & Longevity',
        },
      ],
    },
    why: {
      eyebrow: 'WHY MY FAVORITE',
      heading: 'Guidance Grounded in Clarity, Consistency, and Respect',
      intro:
        'We built an international wellness advisory experience centered on sustainable personal results rather than rushed short-term fixes.',
      items: [
        {
          number: '01',
          title: 'Personalized Wellness Approach',
          description:
            'Every recommendation begins with your current routine, work schedule, and personal health priorities.',
        },
        {
          number: '02',
          title: 'Holistic Lifestyle Guidance',
          description:
            'Nutrition, daily movement, rest, and stress habits are addressed together as one connected routine.',
        },
        {
          number: '03',
          title: 'Focus on Long-Term Wellness',
          description:
            'Build habits you can maintain comfortably in your forties, fifties, and beyond.',
        },
        {
          number: '04',
          title: 'Nutrition and Lifestyle Education',
          description:
            'Understand the reasoning behind food choices and metabolic care so you stay confident making daily decisions.',
        },
        {
          number: '05',
          title: 'Supportive Consultation',
          description:
            'Receive calm, judgment-free personal guidance and regular check-ins as you progress.',
        },
      ],
    },
    stories: {
      eyebrow: 'CLIENT TESTIMONIALS',
      heading: 'Real Wellness & Healthy Aging Transformations',
      intro:
        'Real experiences from women navigating their thirties, forties, and fifties with steady nutrition, better morning energy, and sustainable daily routines.',
      items: [
        {
          imageKey: 'lilian',
          photoBadge: '2014–2022 Journey',
          imageAlt:
            'Chronological portrait sequence of Lilian from 2014 to 2022 highlighting poised healthy aging',
          name: 'Lilian',
          ageLabel: '50 years',
          role: 'Speaker & Wellness Client',
          focusTag: 'Graceful Aging & Vitality',
          quote:
            'Building consistent daily routines helped me stay energized, composed, and confident through every busy stage of my fifties.',
          lifestyleHighlight: 'Focus: Long-term daily energy and confident appearance',
        },
        {
          imageKey: 'inge',
          photoBadge: 'Before & After Progress',
          imageAlt:
            'Before and after wellness progress portraits of Inge showing upper-body posture and composition changes',
          name: 'Inge',
          ageLabel: '46 years',
          role: 'Corporate Professional',
          focusTag: 'Daily Energy & Recovery',
          quote:
            'With practical eating habits and better rest rhythm, I started waking up refreshed and feeling steady throughout the workday.',
          lifestyleHighlight: 'Focus: Morning freshness and balanced body composition',
        },
        {
          imageKey: 'deta',
          photoBadge: 'Before & After Progress',
          imageAlt:
            'Before and after wellness progress photos of Deta in neutral long-sleeve activewear',
          name: 'Deta',
          ageLabel: '30 years',
          role: 'Make Up Artist',
          focusTag: 'Body Composition & Stamina',
          quote:
            'Building consistent daily nutrition habits helped me improve stamina, move more comfortably, and feel genuinely confident again.',
          lifestyleHighlight: 'Focus: Steady daily stamina and comfortable body composition',
        },
      ],
      disclaimer:
        'Selected client experiences focused on lifestyle consistency and vitality. Individual results vary.',
    },
    journalPreview: {
      eyebrow: 'HEALTHY AGING JOURNAL',
      heading: 'Science-Informed Insights for Women Over 35',
      intro:
        'Practical reading on metabolic health, protein habits, body composition, and preserving muscle strength as you age.',
      viewAllLabel: 'View All Articles',
      readMoreLabel: 'Read Article',
    },
    consultation: {
      eyebrow: 'BOOK A CONSULTATION',
      heading: 'Start Your Personal Wellness Consultation',
      description:
        'Share your current goals in under a minute. Your message will be formatted cleanly and opened in WhatsApp so we can schedule your 1-on-1 wellness session.',
      contactCardTitle: 'Direct Wellness Desk',
      phoneLabel: 'WhatsApp',
      emailLabel: 'Email',
      hoursLabel: 'Consultation Hours',
      locationLabel: 'Session Format',
      instagramLabel: 'Instagram',
      formTitle: 'Consultation Request Form',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your full name',
      nameError: 'Please enter your full name before continuing.',
      ageRangeLabel: 'Age Range',
      ageRangePlaceholder: 'Select your age range',
      ageRangeError: 'Please select an age range.',
      ageOptions: ['Under 35', '35–44', '45–55', '55+'],
      goalLabel: 'Primary Wellness Goal',
      goalPlaceholder: 'Choose your main wellness focus',
      goalError: 'Please choose your primary wellness goal.',
      goalOptions: [
        'Fat Loss & Body Transformation',
        'Metabolic Health',
        'Healthy Aging & Longevity',
        'Weight Management',
        'Nutrition & Wellness Support',
      ],
      notesLabel: 'Preferred Time or Note (Optional)',
      notesPlaceholder: 'Share preferred days/hours or any lifestyle focus you want to discuss',
      submitLabel: 'CONTINUE TO WHATSAPP CONSULTATION',
      privacyNote:
        'Your message is formatted locally in your browser and opened in WhatsApp via a pre-filled link. Please avoid entering sensitive medical records.',
      fallbackTitle: 'WhatsApp message ready',
      fallbackDescription:
        'If WhatsApp did not open automatically in a new tab, use the direct button below or copy the formatted message.',
      openWhatsAppLabel: 'Open WhatsApp Directly',
      copyMessageLabel: 'Copy Message',
      copiedLabel: 'Message Copied',
      preselectedNotice: 'Program focus selected. Complete your details below to send your inquiry.',
    },
  },
  id: {
    hero: {
      eyebrow: 'PENDAMPINGAN WELLNESS WANITA USIA 35–55',
      headline: 'Menua dengan Sehat. Tetap Kuat. Hidup Lebih Bermakna.',
      subheadline:
        'Temukan pendekatan terstruktur untuk pengelolaan lemak tubuh, kesehatan metabolisme, dan penuaan sehat melalui pendampingan wellness yang personal.',
      primaryCta: 'MULAI PERJALANAN WELLNESS ANDA',
      secondaryCta: 'Pelajari Pendekatan Kami',
      audienceNote: 'Konsultasi Personal 1-on-1 | Edukasi Berbasis Sains | Vitalitas Jangka Panjang',
      imageAlt: 'Wanita usia awal 40-an menjalani rutinitas pagi yang tenang di studio terang alami',
    },
    about: {
      eyebrow: 'TENTANG MY FAVORITE',
      heading: 'Pendampingan Wellness yang Dirancang untuk Perubahan Tubuh Wanita Usia 35 ke Atas',
      paragraphs: [
        'MY FAVORITE mendampingi wanita usia 35 hingga 55 tahun untuk membangun kebiasaan hidup sehat, menjaga fungsi metabolisme, dan merasa nyaman dengan tubuhnya di setiap tahap usia.',
        'Memasuki usia akhir tiga puluhan dan empat puluhan, pola diet ketat sering kali membuat tubuh terasa lelah dengan hasil yang sementara. Kami mengutamakan perbaikan komposisi tubuh jangka panjang, edukasi nutrisi praktis, serta pendampingan personal agar Anda tetap bugar dan bertenaga setiap hari.',
      ],
      highlights: [
        { label: 'Fokus Audiens', value: 'Wanita Usia 35–55 Tahun' },
        { label: 'Model Pendampingan', value: 'Konsultasi Personal 1-on-1' },
        { label: 'Prioritas Utama', value: 'Fat Loss & Metabolisme' },
      ],
      imageAlt: 'Dua wanita berdiskusi hangat dalam sesi konsultasi wellness di studio minimalis',
    },
    approach: {
      eyebrow: 'PENDEKATAN KAMI',
      heading: 'Empat Pilar Transformasi Kesehatan Jangka Panjang',
      intro:
        'Setiap klien memulai dari pemetaan rutinitas harian, kecukupan gizi, dan kualitas pemulihan tubuh melalui empat pilar yang saling mendukung.',
      pillars: [
        {
          number: '01',
          title: 'Fat Loss & Transformasi Tubuh',
          description:
            'Fokus pada penurunan lemak tubuh sambil menjaga massa otot agar bentuk tubuh tetap proporsional, kencang, dan kuat.',
        },
        {
          number: '02',
          title: 'Kesehatan Metabolisme',
          description:
            'Mendukung kestabilan energi harian dan efisiensi kerja metabolisme yang mulai melambat secara alami seiring bertambahnya usia.',
        },
        {
          number: '03',
          title: 'Healthy Aging',
          description:
            'Menerapkan pola gerak, kualitas tidur, dan pemulihan tubuh untuk menjaga vitalitas, kelenturan fisik, dan kebugaran jangka panjang.',
        },
        {
          number: '04',
          title: 'Dukungan Nutrisi & Wellness',
          description:
            'Memadukan pola makan harian bergizi seimbang dengan rekomendasi dukungan nutrisi yang disesuaikan dengan kebutuhan pribadi Anda.',
        },
      ],
    },
    programs: {
      eyebrow: 'PROGRAM WELLNESS KAMI',
      heading: 'Program Pendampingan Sesuai Tahap Kebutuhan Anda',
      intro:
        'Setiap program menggabungkan pendampingan personal yang terarah, edukasi gaya hidup praktis, serta rekomendasi dukungan nutrisi berdasarkan hasil konsultasi awal.',
      items: [
        {
          id: 'metabolic-reset',
          number: '01',
          title: 'Metabolic Reset & Weight Management Foundation',
          audienceLabel: 'Cocok Untuk',
          audience:
            'Wanita usia 35 hingga 55 tahun yang mengalami berat badan sulit turun atau energi mudah menurun di siang hari.',
          focusLabel: 'Fokus & Pendekatan Pendampingan',
          highlights: [
            'Pemetaan gaya hidup dan ritme makan awal',
            'Penataan komposisi makronutrien untuk energi stabil',
            'Target hidrasi harian dan kualitas tidur',
            'Evaluasi progres rutin secara personal 1-on-1',
          ],
          ctaLabel: 'Tanyakan Program Metabolisme',
          goalValue: 'Metabolic Health',
        },
        {
          id: 'lean-body',
          number: '02',
          title: 'Lean Body & Fat Loss Transformation',
          audienceLabel: 'Cocok Untuk',
          audience:
            'Wanita yang ingin menurunkan persentase lemak tubuh secara sehat sambil mempertahankan kekuatan dan massa otot.',
          focusLabel: 'Fokus & Pendekatan Pendampingan',
          highlights: [
            'Pengaturan pola makan kaya protein agar kenyang lebih lama',
            'Panduan aktivitas mingguan penjaga massa otot',
            'Pemantauan kebiasaan komposisi tubuh secara menyeluruh',
            'Panduan dukungan nutrisi harian sesuai rutinitas Anda',
          ],
          ctaLabel: 'Tanyakan Program Transformasi',
          goalValue: 'Fat Loss & Body Transformation',
        },
        {
          id: 'vitality-mentoring',
          number: '03',
          title: 'Healthy Aging & Vitality Mentoring',
          audienceLabel: 'Cocok Untuk',
          audience:
            'Wanita dengan kebiasaan dasar yang sudah cukup baik dan ingin menjaga vitalitas, stamina, serta kebugaran jangka panjang.',
          focusLabel: 'Fokus & Pendekatan Pendampingan',
          highlights: [
            'Perancangan kebiasaan longevity dan mobilitas harian',
            'Penyelarasan beban stres dan ritme pemulihan tubuh',
            'Penyesuaian nutrisi berkala sesuai kebutuhan usia matang',
            'Pendampingan konsultasi berkelanjutan yang suportif',
          ],
          ctaLabel: 'Tanyakan Program Healthy Aging',
          goalValue: 'Healthy Aging & Longevity',
        },
      ],
    },
    why: {
      eyebrow: 'MENGAPA MY FAVORITE',
      heading: 'Pendampingan yang Jelas, Konsisten, dan Menghargai Ritme Anda',
      intro:
        'Kami menghadirkan pengalaman konsultasi wellness berstandar internasional yang mengutamakan keberlanjutan hasil jangka panjang.',
      items: [
        {
          number: '01',
          title: 'Pendekatan Wellness Personal',
          description:
            'Setiap panduan disusun mengikuti jadwal kerja, kebiasaan makan, dan kondisi tubuh Anda saat ini.',
        },
        {
          number: '02',
          title: 'Panduan Gaya Hidup Menyeluruh',
          description:
            'Pola makan, aktivitas fisik, kualitas istirahat, dan pengelolaan stres ditata sebagai satu kesatuan harian.',
        },
        {
          number: '03',
          title: 'Fokus Kesehatan Jangka Panjang',
          description:
            'Membangun kebiasaan sehat yang nyaman dijalani secara konsisten hingga usia 40-an, 50-an, dan seterusnya.',
        },
        {
          number: '04',
          title: 'Edukasi Nutrisi dan Gaya Hidup',
          description:
            'Memahami alasan di balik pilihan nutrisi dan perawatan metabolisme agar Anda mandiri dalam mengambil keputusan harian.',
        },
        {
          number: '05',
          title: 'Konsultasi yang Mendukung',
          description:
            'Pendampingan personal yang ramah, mendengarkan tanpa menghakimi, dan hadir mendampingi progres Anda.',
        },
      ],
    },
    stories: {
      eyebrow: 'TESTIMONI KLIEN',
      heading: 'Transformasi Nyata Gaya Hidup Sehat & Healthy Aging',
      intro:
        'Kisah pilihan wanita aktif usia 30 hingga 50-an yang membangun energi harian lebih stabil, pemulihan lebih baik, dan rutinitas sehat yang nyaman dijalankan.',
      items: [
        {
          imageKey: 'lilian',
          photoBadge: 'Perjalanan 2014–2022',
          imageAlt:
            'Rangkaian foto potret Lilian dari tahun 2014 hingga 2022 yang menampilkan healthy aging secara konsisten',
          name: 'Lilian',
          ageLabel: '50 tahun',
          role: 'Pembicara & Klien Wellness',
          focusTag: 'Healthy Aging & Vitalitas',
          quote:
            'Menjaga rutinitas gaya hidup yang konsisten membantu saya tetap bugar, berstamina, dan percaya diri menjalani aktivitas di usia 50 tahun.',
          lifestyleHighlight: 'Fokus: Vitalitas jangka panjang dan penampilan segar',
        },
        {
          imageKey: 'inge',
          photoBadge: 'Progres Sebelum & Sesudah',
          imageAlt:
            'Foto progres sebelum dan sesudah program wellness Inge yang menunjukkan perubahan komposisi tubuh bagian atas',
          name: 'Inge',
          ageLabel: '46 tahun',
          role: 'Karyawan Swasta',
          focusTag: 'Energi Harian & Pemulihan',
          quote:
            'Pola makan yang lebih tertata dan kualitas istirahat yang baik membuat badan terasa jauh lebih segar saat bangun pagi.',
          lifestyleHighlight: 'Fokus: Kesegaran pagi dan komposisi tubuh seimbang',
        },
        {
          imageKey: 'deta',
          photoBadge: 'Progres Sebelum & Sesudah',
          imageAlt:
            'Foto progres sebelum dan sesudah program wellness Deta mengenakan pakaian olahraga lengan panjang netral',
          name: 'Deta',
          ageLabel: '30 tahun',
          role: 'Make Up Artist',
          focusTag: 'Komposisi Tubuh & Stamina',
          quote:
            'Membangun kebiasaan nutrisi harian yang konsisten membuat stamina meningkat, tubuh terasa lebih nyaman, dan rasa percaya diri kembali tumbuh.',
          lifestyleHighlight: 'Fokus: Peningkatan stamina harian dan kenyamanan komposisi tubuh',
        },
      ],
      disclaimer:
        'Pengalaman pilihan klien yang berfokus pada konsistensi gaya hidup dan vitalitas. Hasil setiap individu bervariasi.',
    },
    journalPreview: {
      eyebrow: 'JURNAL HEALTHY AGING',
      heading: 'Edukasi Berbasis Sains untuk Wanita Usia 35+',
      intro:
        'Artikel ringkas seputar kesehatan metabolisme, kecukupan protein, pengelolaan berat badan, dan cara menjaga massa otot seiring usia.',
      viewAllLabel: 'Lihat Semua Artikel',
      readMoreLabel: 'Baca Artikel',
    },
    consultation: {
      eyebrow: 'JADWALKAN KONSULTASI',
      heading: 'Mulai Sesi Konsultasi Wellness Personal Anda',
      description:
        'Isi ringkasan tujuan kesehatan Anda dalam hitungan detik. Pesan akan tersusun rapi dan diarahkan ke WhatsApp untuk penjadwalan sesi 1-on-1.',
      contactCardTitle: 'Layanan Konsultasi Langsung',
      phoneLabel: 'WhatsApp',
      emailLabel: 'Email',
      hoursLabel: 'Jam Layanan',
      locationLabel: 'Format Sesi',
      instagramLabel: 'Instagram',
      formTitle: 'Formulir Permintaan Konsultasi',
      nameLabel: 'Nama Lengkap',
      namePlaceholder: 'Masukkan nama lengkap Anda',
      nameError: 'Silakan isi nama lengkap Anda terlebih dahulu.',
      ageRangeLabel: 'Rentang Usia',
      ageRangePlaceholder: 'Pilih rentang usia',
      ageRangeError: 'Silakan pilih rentang usia Anda.',
      ageOptions: ['Di bawah 35', '35–44', '45–55', '55+'],
      goalLabel: 'Fokus Tujuan Wellness',
      goalPlaceholder: 'Pilih fokus utama Anda',
      goalError: 'Silakan pilih fokus tujuan wellness Anda.',
      goalOptions: [
        'Fat Loss & Body Transformation',
        'Metabolic Health',
        'Healthy Aging & Longevity',
        'Weight Management',
        'Nutrition & Wellness Support',
      ],
      notesLabel: 'Preferensi Waktu atau Catatan (Opsional)',
      notesPlaceholder: 'Tulis hari/jam yang nyaman atau kebutuhan khusus yang ingin didiskusikan',
      submitLabel: 'LANJUT KE KONSULTASI WHATSAPP',
      privacyNote:
        'Pesan Anda diformat lokal di browser dan dibuka melalui tautan WhatsApp berisi teks siap kirim. Mohon hindari menuliskan data medis sensitif.',
      fallbackTitle: 'Pesan WhatsApp siap dikirim',
      fallbackDescription:
        'Jika tab WhatsApp tidak terbuka otomatis oleh browser, gunakan tombol langsung di bawah atau salin teks pesan.',
      openWhatsAppLabel: 'Buka WhatsApp Langsung',
      copyMessageLabel: 'Salin Pesan',
      copiedLabel: 'Pesan Tersalin',
      preselectedNotice: 'Fokus program telah dipilih. Lengkapi data Anda di bawah untuk mengirim pesan.',
    },
  },
};
