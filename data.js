// ===== সব পরিবর্তনযোগ্য তথ্য এখানে =====
const siteData = {
  madrasaName: "বড়দৈল ইসলামিয়া দাখিল মাদ্রাসা",
  madrasaEstablished: "১৯৮০ খ্রিস্টাব্দ",
  madrasaAddress: "বড়দৈল, কচুয়া, চাঁদপুর",
  associationName: "বড়দৈল ইসলামিয়া দাখিল মাদ্রাসা অ্যালামনাই অ্যাসোসিয়েশন",
  slogan: "শেকড়ে ফিরি, একসাথে গড়ি",
  associationEstablished: "২০২৬",
  whatsapp: "+8801516508638",
  whatsappLink: "https://wa.me/8801516508638",
  phone: "+8801516508638",
  facebook: "#", youtube: "#", email: "",
  googleFormLink: "#",
  bKash: "", nagad: "",
  presidentName: "", secretaryName: "",
  eventDate: "2026-12-25T10:00:00",
  eventTitle: "প্রথম পুনর্মিলনী ২০২৬",
  eventLocation: "মাদ্রাসা মাঠ, বড়দৈল, কচুয়া, চাঁদপুর",
  heroImage: "images/hero.jpg",
  gallery: ["images/g1.jpg","images/g2.jpg","images/g3.jpg","images/g4.jpg","images/g5.jpg","images/g6.jpg"],
  logo: "images/logo.png",
  // ২৪ ঘণ্টার হিসাবে লিখুন। স্থানীয় মসজিদের সময় মিলিয়ে বদলে নিন
  prayerTimes: { fajr:"05:30", zuhr:"13:15", asr:"15:45", maghrib:"17:20", isha:"19:00" },
  batchGroups: [
    { batch: "ব্যাচ ২০১৫", link: "#" },
    { batch: "ব্যাচ ২০২০", link: "#" },
    { batch: "ব্যাচ ২০২৪", link: "#" }
  ],
  bloodDonors: [
    { name: "নমুনা নাম", batch: "২০২০", blood: "O+", phone: "01XXXXXXXXX" }
  ],
  // ===== সফল যারা: প্রতি জনের জন্য { } এর একটি করে ব্লক =====
  // ছবি images ফোল্ডারে রেখে লিখুন image: "images/rahim.jpg" (ছবি না থাকলে "")
  // story লিখুন ` ` চিহ্নের ভেতরে, তাহলে একাধিক লাইন লেখা যাবে
  successfulAlumni: [
    { name: "নমুনা নাম", batch: "২০১০", profession: "শিক্ষক", story: "২ লাইনের গল্প", image: "" }
  ],
  translations: {
    bn: {
      home:"হোম", about:"সম্পর্কে", goals:"লক্ষ্য", notices:"নোটিশ", articles:"আর্টিকেল", batches:"ব্যাচ গ্রুপ", donors:"রক্তদাতা", join:"সদস্য হোন", contact:"যোগাযোগ",
      est:"প্রতিষ্ঠিত", assoc:"অ্যাসোসিয়েশন", learn:"আমাদের সম্পর্কে জানুন",
      aboutT:"আমাদের সম্পর্কে", aboutP:"১৯৮০ সালে প্রতিষ্ঠিত বড়দৈল ইসলামিয়া দাখিল মাদ্রাসা কচুয়া, চাঁদপুরের একটি ঐতিহ্যবাহী দ্বীনি প্রতিষ্ঠান। চার দশকের বেশি সময় ধরে এটি কুরআন-হাদিস ও আধুনিক শিক্ষার আলো ছড়িয়ে যাচ্ছে। এখানকার শিক্ষার্থীরা আজ দেশ-বিদেশে নানা পেশায় অবদান রাখছেন। সেই প্রাক্তনদের এক সুতোয় গাঁথতেই আমাদের অ্যাসোসিয়েশন।",
      goalsT:"আমাদের লক্ষ্য", g:[["শিক্ষা সহায়তা","বই, পোশাক ও পড়ার খরচে পাশে থাকা।"],["পুনর্মিলনী ও ভ্রাতৃত্ব","সব ব্যাচের বন্ধন মজবুত করা।"],["অসহায় ছাত্রদের সাহায্য","অভাবে যেন পড়া বন্ধ না হয়।"],["মাদ্রাসা উন্নয়ন","ভবন, পাঠাগার ও পরিবেশের উন্নতি।"]],
      join_ev:"অংশ নিন", units:["দিন","ঘণ্টা","মিনিট","সেকেন্ড"], started:"অনুষ্ঠান শুরু হয়ে গেছে", read:"পড়ুন", empty:"এখনো কিছু প্রকাশ হয়নি।", joinG:"গ্রুপে যোগ দিন",
      prayerT:"নামাজের সময়", prayers:["ফজর","যোহর","আসর","মাগরিব","ইশা"], next:"পরবর্তী নামাজ",
      committeeT:"কমিটি", noCommittee:"কমিটি এখনো তৈরি করা হয়নি। সদস্য সংগ্রহ চলছে।", president:"সভাপতি", secretary:"সাধারণ সম্পাদক", wa:"হোয়াটসঅ্যাপে যোগাযোগ",
      donateT:"মাদ্রাসা ও অসহায় ছাত্রদের পাশে দাঁড়ান", cats:[["যাকাত","হকদার ছাত্রদের জন্য।"],["সাধারণ দান","মাদ্রাসার প্রয়োজনে।"],["ছাত্র বৃত্তি","মেধাবীদের পড়ার সহায়তা।"]], bkash:"বিকাশ", nagad:"নগদ", copy:"কপি", copied:"কপি হয়েছে", soon:"শীঘ্রই যোগ হবে", help:"আমি সাহায্য করতে চাই",
      search:"ব্লাড গ্রুপ লিখুন, যেমন O+", call:"ফোন", give:"আমি রক্ত দিতে চাই", noDonor:"এই গ্রুপের দাতা পাওয়া যায়নি।", blood:"ব্লাড গ্রুপ",
      successT:"অগ্রজদের গল্প", galleryT:"গ্যালারি", gform:"Google Form পূরণ করুন", waForm:"অথবা হোয়াটসঅ্যাপে আবেদন করুন",
      name:"নাম", batch:"ব্যাচ / পাশের সাল", batchOpt:"ব্যাচ (ঐচ্ছিক)", mobile:"মোবাইল", job:"পেশা / ঠিকানা", send:"হোয়াটসঅ্যাপে পাঠান",
      feedbackT:"মতামত জানান", opinion:"মতামত / পরামর্শ", important:"আপনার মতামত আমাদের কাছে গুরুত্বপূর্ণ"
    },
    en: {
      madrasaName:"Baradoil Islamia Dakhil Madrasa", madrasaEstablished:"1980", madrasaAddress:"Baradoil, Kachua, Chandpur", associationName:"Baradoil Islamia Dakhil Madrasa Alumni Association", slogan:"Back to our roots, building together", associationEstablished:"2026", eventTitle:"First Reunion 2026", eventLocation:"Madrasa Field, Baradoil, Kachua, Chandpur",
      home:"Home", about:"About", goals:"Goals", notices:"Notices", articles:"Articles", batches:"Batch Groups", donors:"Blood Donors", join:"Join Now", contact:"Contact",
      est:"Established", assoc:"Association", learn:"Learn about us",
      aboutT:"About Us", aboutP:"Founded in 1980, Baradoil Islamia Dakhil Madrasa is a respected Islamic institution in Kachua, Chandpur. For over four decades it has taught the Quran and Hadith alongside modern subjects. Its students now serve in many professions at home and abroad. Our association brings these alumni together.",
      goalsT:"Our Goals", g:[["Education support","Help with books, uniforms and study costs."],["Reunion and brotherhood","Strengthen ties between all batches."],["Helping students in need","No one should stop studying due to poverty."],["Madrasa development","Better buildings, library and campus."]],
      join_ev:"Take part", units:["Days","Hours","Minutes","Seconds"], started:"The event has started", read:"Read", empty:"Nothing published yet.", joinG:"Join Group",
      prayerT:"Prayer Times", prayers:["Fajr","Zuhr","Asr","Maghrib","Isha"], next:"Next prayer",
      committeeT:"Committee", noCommittee:"The committee has not been formed yet. Membership drive is ongoing.", president:"President", secretary:"General Secretary", wa:"Contact on WhatsApp",
      donateT:"Stand beside the madrasa and students in need", cats:[["Zakat","For eligible students."],["General donation","For madrasa needs."],["Student scholarship","Support for bright students."]], bkash:"bKash", nagad:"Nagad", copy:"Copy", copied:"Copied", soon:"Coming soon", help:"I want to help",
      search:"Type a blood group, e.g. O+", call:"Call", give:"I want to donate blood", noDonor:"No donor found for this group.", blood:"Blood group",
      successT:"Seniors' Stories", galleryT:"Gallery", gform:"Fill in the Google Form", waForm:"Or apply on WhatsApp",
      name:"Name", batch:"Batch / passing year", batchOpt:"Batch (optional)", mobile:"Mobile", job:"Profession / address", send:"Send on WhatsApp",
      feedbackT:"Share your opinion", opinion:"Opinion / suggestion", important:"Your opinion matters to us"
    }
  }
};

// ===== প্রিভিউ অংশ =====
siteData.videoId = ""; // YouTube ভিডিওর ID দিলে ভিডিও প্রিভিউ দেখাবে
siteData.programs = [
  { image:"images/g1.jpg", bn:["প্রথম পুনর্মিলনী","সব ব্যাচ আবার একসাথে।","স্মৃতিচারণ, পরিচয় পর্ব ও আগামীর পরিকল্পনা। অংশ নিতে হোয়াটসঅ্যাপে জানান।"], en:["First Reunion","All batches together again.","Memories, introductions and future plans. Message us on WhatsApp to take part."] },
  { image:"images/g2.jpg", bn:["ছাত্র বৃত্তি","মেধাবী ও অসহায় ছাত্রদের পাশে।","আমরা সবাই মিলে তহবিল গড়লে পড়াশোনা চালিয়ে যাওয়া সহজ হবে।"], en:["Student Scholarship","Beside bright students in need.","A shared fund will help students continue their studies."] },
  { image:"images/g3.jpg", bn:["মাদ্রাসা উন্নয়ন","সুন্দর ক্যাম্পাসের স্বপ্ন।","ভবন, পাঠাগার ও পরিবেশ উন্নয়নে প্রাক্তনদের উদ্যোগ।"], en:["Madrasa Development","A dream of a better campus.","Alumni effort for buildings, library and surroundings."] }
];
Object.assign(siteData.translations.bn, { programsT:"আমাদের কার্যক্রম", more:"বিস্তারিত দেখুন", videoT:"ভিডিও" });
Object.assign(siteData.translations.en, { programsT:"Our Activities", more:"View details", videoT:"Video" });

// ===== ওপেনিং স্ক্রিন, দান ফর্ম ও সাধারণ প্রশ্ন =====
Object.assign(siteData.translations.bn, { heroP:"প্রাক্তন শিক্ষার্থীদের মিলনমেলা। আমরা একসাথে থাকলে আমাদের মাদ্রাসা ও ছোট ভাই-বোনদের পথ আরও আলোকিত হবে।", donateNow:"দান করুন", formT:"আপনার সহায়তা পাঠান", fund:"তহবিল", amount:"পরিমাণ (৳)", share:"শেয়ার করুন", faqT:"সাধারণ প্রশ্ন",
  faq:[["কারা সদস্য হতে পারবেন?","এই মাদ্রাসার সকল প্রাক্তন শিক্ষার্থী।"],["কীভাবে সদস্য হব?","সদস্য হোন অংশের ফর্ম পূরণ করে হোয়াটসঅ্যাপে পাঠান।"],["অনুদান কীভাবে দেব?","ফর্ম থেকে বার্তা পাঠান, আমরা যোগাযোগ করব।"]] });
Object.assign(siteData.translations.en, { heroP:"A gathering of former students. Together we can brighten the path for our madrasa and younger students.", donateNow:"Donate", formT:"Send your support", fund:"Fund", amount:"Amount (৳)", share:"Share", faqT:"Common Questions",
  faq:[["Who can join?","All former students of this madrasa."],["How do I join?","Fill in the Join form and send it on WhatsApp."],["How do I donate?","Send a message from the form and we will contact you."]] });

// ===== অনুদানের ৩টি খাত =====
Object.assign(siteData.translations.bn, { cats:[["শিক্ষা সহায়তা","অসহায় ছাত্রদের পড়ার খরচে সহায়তা।"],["মাদ্রাসা উন্নয়ন","ভবন, পাঠাগার ও পরিবেশের উন্নয়ন।"],["মেধাবীদের বৃত্তি প্রদান","মেধাবী ছাত্রদের উৎসাহ ও বৃত্তি।"]], giversT:"আমাদের অনুদানদাতা", total:"মোট অনুদান", noGiver:"এখনো কোনো অনুদানের তথ্য যোগ হয়নি।" });
Object.assign(siteData.translations.en, { cats:[["Education support","Help with study costs for students in need."],["Madrasa development","Buildings, library and campus."],["Merit scholarship","Encouraging bright students."]], giversT:"Our Contributors", total:"Total received", noGiver:"No donations listed yet." });

/* ===== অনুদানদাতার তালিকা — নতুন দাতা এখানে যোগ করুন =====
   fund: 1 = শিক্ষা সহায়তা, 2 = মাদ্রাসা উন্নয়ন, 3 = মেধাবী বৃত্তি
   amount: শুধু ইংরেজি সংখ্যা, কমা ছাড়া */
siteData.donations = [
  { name:"নমুনা নাম", batch:"২০১০", profession:"শিক্ষক", address:"কচুয়া, চাঁদপুর", amount:500, fund:1 },
];

// হিরো অংশের নামের দ্বিতীয় লাইন
siteData.translations.bn.assocFull = "অ্যালামনাই অ্যাসোসিয়েশন";
siteData.translations.en.assocFull = "Alumni Association";

// ===== অগ্রজদের গল্পের দুই সেকশনের নাম =====
siteData.translations.bn.campusT = "ক্যাম্পাসের আলো";
siteData.translations.bn.careerT = "কর্মক্ষেত্রে সফল যারা";
siteData.translations.en.campusT = "Light of the Campus";
siteData.translations.en.careerT = "Successful in Careers";
