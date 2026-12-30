/* ============================================
   Beylood — interactivity
   - Trilingual switcher (Somali / English / Arabic)
   - Sticky header shadow on scroll
   - Mobile menu toggle
   - Year stamp
   ============================================ */

(function () {
  'use strict';

  /* ---------- Translations ---------- */
  const dict = {
    so: {
      label: 'Soomaali',
      dir: 'ltr',
      navHome: 'Bogga Hore', navCats: 'Qaybaha', navAsk: 'WAYDII BEYLOOD',
      navArticles: 'Maqaallo', navPlant: 'Cilmiga Dhirta', navNews: 'Wararka', navWeather: 'Cimilada', navCalc: 'Xisaabiyaha Beeraha', navFaq: "Su'aalaha (FAQ)", navAbout: 'Nagu saabsan', navContact: 'Nala soo xidhiidh',
      askBtn: 'WAYDII BEYLOOD',
      heroEy: 'Madal Beereed',
      heroTitle: 'Laga bilaabo Soomaaliya ilaa dunida — horumarinta beeraha iyada oo loo marayo aqoon iyo hal-abuur.',
      heroSub: "Taageeridda beeraleyda iyadoo la siinayo aqoon beeraha oo lagu kalsoon yahay, hagitaanno ilaalinta dalagga, wararka beeraha, iyo xalal casri ah oo horseeda mustaqbal waara.",
      ctaPrimary: 'Waydii Caawiyaha Beylood',
      ctaSecondary: 'Daawo waxbarashada',
      stArticles: 'Maqaallo', stResearch: 'Qaybo',
      stUsers: 'Luqadood', stCountries: 'Caawiyaha Beylood',
      catEy: 'QAYBAHA AQOONTA', catTitle: 'Qaybaha aqoonta',
      catSub: 'Dooro qaybta ku habboon waxa aad u baahan tahay',
      catCrops: 'Dalagga',
      catCropsDesc: 'Galleyda, masagga, bariiska, khudradda iyo wax kasta oo la beero.',
      catIrr: 'Waraabinta',
      catIrrDesc: 'Sida loo isticmaalo biyaha si hufan, biyo-mareenka iyo qoyaanka.',
      catLive: 'Xoolaha',
      catLiveDesc: 'Daryeelka xoolaha, cuntada, iyo cudurrada caadiga ah.',
      catCli: 'Cimilada',
      catCliDesc: 'Saadaasha hawada iyo isbeddelka cimilada beerta.',
      catSoil: 'Carrada',
      catSoilDesc: 'Daawaynta, shidaalka iyo nashqada carrada.',
      catPest: 'Cudurrada & Cayayaanka',
      catPestDesc: 'Aqoonsiga iyo daawaynta cudurrada dalagga.',
      askEy: 'CAAWIYAHA BEYLOOD',
      askTitle: 'Waydii Beylood — wax kasta oo ku saabsan beeraha, oo ku qoran luuqaddaada',
      askSub: "Su'aalo ku qor Soomaali, Ingiriis ama Carabi — waxaad helaysaa jawaab dhaqso ah, oo ku saleysan xog cilmi ah.",
      askCta: 'Hadda bilow',
      cb1: "Salaan! Su'aal ayaad qabtaa beeraha?",
      cb2: 'Sidee galleyda loo beeraa?',
      feEy: 'MAQAALLO LA DOORTAY', feTitle: 'Maqaallo la doortay',
      aPill1: 'Dalagga', aTitle1: 'Sida loo beero galleyda xilliga jiilaalka',
      aPill2: 'Waraabinta', aTitle2: 'Habab cusub oo lagu kaydiyo biyaha beerta',
      aPill3: 'Cudurrada', aTitle3: 'Calaamadaha hore ee cudurka caleenta yaanyada',
      readTime6: '6 daqiiqo', readTime4: '4 daqiiqo', readTime5: '5 daqiiqo',
      // Featured article: Preventing Tomato Diseases
      artBack: '← Dib ugu noqo maqaallada',
      catBack: '← Dib ugu noqo qaybaha',
      viewAll: 'Dhammaan eeg →',
      // Chat
      chatWelcome: 'Salaan! Anigu waxaan ahay Caawiyaha Beylood. Su\'aal kasta oo ku saabsan beeraha — waydii i waydii.',
      chatPlaceholder: 'Halkan ku qor su\'aashaada…',
      chatHint: 'Caawiyaha Beylood wuxuu bixiyaa talo guud — fadlan u tixraac khabiir beeraha haddii arrintu ay caafimaadka dhirta saameyn weyn ku leedahay.',
      chatChip1: 'Sidee baan u beerin karaa galleyda xilliga jiilaalka?',
      chatChip2: 'Maxaa daawo u ah cudurka caleenta yaanyada?',
      chatChip3: 'Sidee biyaha si hufan loogu isticmaalaa beerta?',
      chatErrGeneric: 'Cudur darro, khalad ayaa dhacay. Fadlan mar kale isku day.',
      chatErrRate: 'Waxaad gaadhay xadka fariimaha. Fadlan mar kale isku day daqiiqado kadib.',
      artPill: 'Cudurrada & Cayayaanka',
      artTitle: 'Ka Hortagga Cudurrada Yaanyada',
      artReadTime: '7 daqiiqo',
      artLead: 'Cudurrada yaanyada way badan yihiin, laakiin tallaabooyin fudud ayaa ku caawin kara inaad dhirtaada caafimaad ku haysato. Hoos ka eeg 10 talooyin oo lagu hubay.',
      artTip1Title: 'Dalagga wareeji.',
      artTip1: 'Cudurrada yaanyada badankood waxay ku nool yihiin ciidda. Sannad kasta yaanyada ku beer meel cusub si aad u yarayso cudurrada.',
      artTip2Title: 'Ka saar caleemaha cudurka leh.',
      artTip2: 'Haddii aad aragto caleemo cudur qaba, si degdeg ah uga jar oo qashinka ku tuur si cudurku uusan u faafin.',
      artTip3Title: 'Ha taaban dhirta marka ay qoyan tahay.',
      artTip3: 'Marka caleemaha yaanyadu qoyan yihiin ha ka shaqeyn beerta — cudurradu si fudud ayay u faafi karaan.',
      artTip4Title: 'Dooro noocyo cudur u adkeysan kara.',
      artTip4: 'Beer noocyo yaanyo ah oo iska caabin u leh cudurrada caanka ah.',
      artTip5Title: 'Nadiifi beerta dhammaadka xilliga.',
      artTip5: 'Ka saar dhammaan haraaga dhirta cudurka qaba oo qashin ku tuur. Ha ku darin compost-ka.',
      artTip6Title: 'Isticmaal dhir caafimaad qabta.',
      artTip6: 'Haddii aad dhirta sii haynayso xilli kale, hubi inay cudur la’aan yihiin.',
      artTip7Title: 'Samee hawo wanaagsan.',
      artTip7: 'Kala fogee dhirta si hawadu si fiican ugu wareegto — taas oo yaraynaysa cudurrada fangaska.',
      artTip8Title: 'Mulch saar ciidda.',
      artTip8: 'Isticmaal caws, compost, ama caleemo qalalan si looga hortago cudurrada ciidda kasoo boodaya caleemaha.',
      artTip9Title: 'Ka ilaali caleemaha qoyaan badan.',
      artTip9: 'Biyaha si toos ah ugu shub xididka adoo isticmaalaya drip irrigation, halkii aad dusha caleemaha uga waraabin lahayd.',
      artTip10Title: 'Nadiifi weelasha beerista.',
      artTip10: 'Haddii aad yaanyo ku beerayso dheri, ku nadiifi bleach 10% ah dhammaadka xilliga oo ciid cusub geli.',
      abEy: 'Nagu saabsan', abTitle: 'Aasaasaha Beylood',
      abBio: "Mohamed Shafie Mohamed waa aasaasaha Beylood. Waxaa ka go'an inuu beeralayda Soomaalida soo gaadhsiiyo aqoonta beeraha ee casriga ah, isagoo isku daraya tignoolajiyada AI iyo aqoonta dhaqanka.",
      abMission: 'Hadafkayagu waa madasha ugu weyn ee aqoonta beeraha ee Soomaalida, Geeska Afrika iyo Carabiga.',
      fEy: 'Aasaasaha', fRole: 'Aasaasaha Beylood',
      ctEy: 'NALA SOO XIDHIIDH', ctTitle: 'Nala soo xidhiidh',
      ctSub: "Su'aalo, taageero ama wadashaqayn — waxaa noo qori kara halkan.",
      fTag: 'Aqoonta Beeraha',
      fAbout: 'Madal casri ah oo ku saabsan beeraha — wargeyn, waxbarid, iyo caawiye beereed.',
      fExplore: 'Sahmin', fCompany: 'Shirkadda',
      fRights: 'Dhammaan xuquuqdu way xifdiyey.',
      fBuilt: 'Aqoonta Beeraha',
      newsEy: 'WARARKA BEERAHA', newsTitle: 'Wararka Beeraha',
      newsSub: 'Wararka u dambeeyey ee ku saabsan beeraha, xoolaha, iyo agribusiness-ka.',
      newsBack: '← Dib ugu noqo wararka',
      n1Pill: 'Beeraha', n1ReadTime: '6 daqiiqo',
      n1Title: 'Xilliga Roobka: Sidee Beeralaydu u Diyaar Garoobaan',
      n2Title: 'Lacag-celinta Beeraha: Sida Loogu Faa\'iido Badnaan Karo',
      n2Pill: 'Ganacsiga', n2ReadTime: '5 daqiiqo',
      n3Title: 'Xoolaha & Beeraha: Iskaashi Cusub', n3Pill: 'Xoolaha', n3ReadTime: '4 daqiiqo',
      n4Title: 'Cimilada: Saadaasha Xilliga Dambe', n4Pill: 'Cimilada', n4ReadTime: '5 daqiiqo',
      n5Title: 'Tignoolajiyada Cusub oo Gaadhay Beeralayda', n5Pill: 'Tignoolajiyada', n5ReadTime: '6 daqiiqo',
      n6Title: 'Sida Loo Xoojiyo Carrada: Hagaha Buuxa', n6Pill: 'Carrada', n6ReadTime: '7 daqiiqo',
      vmEy: 'ARAGTI & HADAF', vmTitle: 'Aragtidayada & Hadafkayaga',
      visionTitle: 'Aragtida',
      visionText: 'In aan noqono madasha beeraha dijitaalka ah ee ugu hormarsan Soomaaliya, kadibna gaarta dunida inteeda kale isagoo beeraleyda ku xiraya aqoon, hal-abuur, iyo xalal waara oo beerashada casriga ah.',
      missionTitle: 'Hadafka',
      missionText: 'Beylood waxaa ka go’an taageeridda beeraleyda iyadoo la siinayo aqoon beeraha oo lagu kalsoon yahay, hagitaanno ilaalinta dalagga, wararka beeraha, iyo waxbarasho casri ah oo ku baxda English, Somali, iyo Arabic si loo kordhiyo wax-soosaarka iyo beeraha waara.',
      val1Title: 'Beeralayda Hormood', val1Text: 'Dhammaan go\'aannadayada iyo adeegyadayada waxaa ugu horreeya baahida beeralayda.',
      val2Title: 'Tignoolajiyada AI', val2Text: 'Isticmaalka AI casriga ah si loogu fududeeyo helitaanka aqoonta beeraha.',
      val3Title: 'Xog Saxan', val3Text: 'Waxaan bixinaa oo keliya xog la xaqiijiyay oo laga yaabo inay beeralayda ugu waxtari.',
      srEy: 'RAADI', srTitle: 'Raadi wax kasta oo Beylood ku jira',
      srSub: 'Dalagga, hagayaal, adeegyo, wararka iyo alaab — hal goob.',
      srLabel: 'Raadi shabakadda Beylood',
      srPlaceholder: 'Raadi dalagga, alaab, adeegyo, wararka, ama macluumaad...',
      srFAll: 'Dhammaan', srFCrop: 'Dalagga', srFGuide: 'Hagayaal',
      srFService: 'Adeegyo', srFNews: 'Wararka', srFProduct: 'Alaab',
      srNoResults: 'Wax natiijo ah lagama helin',
      srTypeMore: 'Bilaa qor si aad u raadiso…',
      srOpen: 'Fur',
      srTagCrop: 'Dalagga', srTagGuide: 'Hage', srTagService: 'Adeeg',
      srTagNews: 'War', srTagProduct: 'Alaab',
      signInBtn: 'SOO GAL', signUpBtn: 'ISDIWAANGELI',
      signInTitle: 'Soo dhowow Beylood',
      signInSub: 'Gal akoonkaaga si aad u hesho aqoonta iyo adeegyada.',
      signInGoogle: 'Ku gal Google', signInOr: 'Ama isticmaal iimaylkaaga',
      signInEmail: 'Iimaylka', signInEmailPh: 'aniga@tusaale.com',
      signInPass: 'Furaha (Password)',
      signInRemember: 'Igu xasuuso', signInForgot: 'Ma illowday furaha?',
      signInNoAcc: 'Akoon ma haysid?', signUpLink: 'Isdiwaangeli halkan',
      signUpTitle: 'Abuur Akoon Cusub',
      signUpSub: 'Bilow rihla aqooneed oo beero la xidhiidha — bilaash.',
      signUpGoogle: 'Iska diwaangeli Google',
      signUpOr: 'Ama abuur akoon iimaylka',
      signUpName: 'Magaca Buuxa', signUpNamePh: 'Magaca buuxa',
      signUpPassPh: 'Ugu yaraan 8 xaraf',
      signUpPass2: 'Xaqiiji Furaha', signUpPass2Ph: 'Mar kale geli furaha',
      signUpBtnFull: 'Abuur Akoon',
      signUpHasAcc: 'Mar hore ma akoon haysataa?', signInLink: 'Soo gal halkan'
    },

    en: {
      label: 'English',
      dir: 'ltr',
      navHome: 'Home', navCats: 'Categories', navAsk: 'ASK BEYLOOD',
      navArticles: 'Articles', navPlant: 'Plant Science', navNews: 'News', navWeather: 'Weather', navCalc: 'Farm Calculators', navFaq: 'FAQ', navAbout: 'About', navContact: 'Contact',
      askBtn: 'ASK BEYLOOD',
      heroEy: 'Agricultural Platform',
      heroTitle: 'From Somalia to the World — Growing Agriculture Through Knowledge and Innovation.',
      heroSub: 'Empowering farmers with trusted agricultural knowledge, crop protection guidance, farming news, and modern agricultural solutions for a sustainable future.',
      ctaPrimary: 'Ask the Beylood Assistant',
      ctaSecondary: 'Browse education',
      stArticles: 'Articles', stResearch: 'Categories',
      stUsers: 'Languages', stCountries: 'Beylood Assistant',
      catEy: 'KNOWLEDGE CATEGORIES', catTitle: 'Knowledge categories',
      catSub: 'Pick the area that matches what you need',
      catCrops: 'Crops',
      catCropsDesc: 'Sorghum, maize, sesame, vegetables and everything you grow.',
      catIrr: 'Irrigation',
      catIrrDesc: 'How to use water efficiently, drip systems and soil moisture.',
      catLive: 'Livestock',
      catLiveDesc: 'Animal care, feed, and common livestock diseases.',
      catCli: 'Climate',
      catCliDesc: 'Weather forecasts and climate change for your fields.',
      catSoil: 'Soil',
      catSoilDesc: 'Treatment, fertilization, and soil structure.',
      catPest: 'Pests & Disease',
      catPestDesc: 'Identify and treat crop diseases and pests.',
      askEy: 'BEYLOOD ASSISTANT',
      askTitle: 'Ask Beylood — anything about agriculture, in your language',
      askSub: 'Type questions in Somali, English or Arabic — get fast, science-based answers.',
      askCta: 'Start now',
      cb1: 'Hello! Got a question about farming?',
      cb2: 'How do I grow maize?',
      feEy: 'FEATURED ARTICLES', feTitle: 'Featured articles',
      aPill1: 'Crops', aTitle1: 'How to grow maize in the dry season',
      aPill2: 'Irrigation', aTitle2: 'New techniques for saving farm water',
      aPill3: 'Disease', aTitle3: 'Early signs of tomato leaf disease',
      readTime6: '6 min read', readTime4: '4 min read', readTime5: '5 min read',
      // Featured article: Preventing Tomato Diseases
      artBack: '← Back to articles',
      catBack: '← Back to categories',
      viewAll: 'View all →',
      // Chat
      chatWelcome: "Hello! I'm the Beylood Assistant. Ask me anything about agriculture.",
      chatPlaceholder: 'Type your question here…',
      chatHint: 'The Beylood Assistant gives general advice — please consult a local agronomist for serious crop-health issues.',
      chatChip1: 'How do I grow tomatoes in dry climates?',
      chatChip2: 'What is the best fertilizer for sorghum?',
      chatChip3: 'How do I detect crop diseases early?',
      chatErrGeneric: 'Something went wrong. Please try again.',
      chatErrRate: "You have reached the message limit. Please try again later.",
      artPill: 'Pests & Disease',
      artTitle: 'Preventing Diseases in Tomato Farms',
      artReadTime: '7 min read',
      artLead: 'Tomato diseases are common, but a few simple practices can keep your plants healthy. Here are 10 proven tips.',
      artTip1Title: 'Rotate your crops.',
      artTip1: 'Many tomato diseases live in the soil. Plant tomatoes in a different area each year to reduce disease problems.',
      artTip2Title: 'Remove infected leaves immediately.',
      artTip2: 'If you notice leaves with disease symptoms, remove them quickly and throw them in the trash to prevent the spread of infection.',
      artTip3Title: 'Avoid working with wet plants.',
      artTip3: 'Do not work in the garden when tomato leaves are wet because diseases can easily spread from one plant to another.',
      artTip4Title: 'Choose disease-resistant varieties.',
      artTip4: 'Select tomato varieties that are resistant to common diseases.',
      artTip5Title: 'Clean the farm after harvest.',
      artTip5: 'Remove and destroy all diseased plant debris at the end of the season. Do not place infected plants in compost piles.',
      artTip6Title: 'Use healthy plants for the next season.',
      artTip6: 'If you keep tomato plants for another season, ensure they are completely disease-free.',
      artTip7Title: 'Provide proper air circulation.',
      artTip7: 'Leave enough space between tomato plants to improve airflow and reduce fungal diseases.',
      artTip8Title: 'Apply mulch around plants.',
      artTip8: 'Use compost, straw, dry leaves, or hay around tomato plants to prevent soil-borne diseases from splashing onto leaves.',
      artTip9Title: 'Keep foliage dry.',
      artTip9: 'Water plants at the root zone using drip irrigation or soaker hoses instead of overhead watering.',
      artTip10Title: 'Disinfect planting containers.',
      artTip10: 'If growing tomatoes in pots, clean containers with a 10% bleach solution after each season and replace old soil with fresh potting mix.',
      abEy: 'ABOUT', abTitle: 'Founder of Beylood',
      abBio: 'Mohamed Shafie Mohamed is the founder of Beylood. He is committed to bringing modern agricultural knowledge to Somali farmers, blending AI technology with local wisdom.',
      abMission: 'Our mission is to be the leading agricultural knowledge platform for Somali, Horn-of-Africa and Arab farmers.',
      fEy: 'Founder', fRole: 'Founder of Beylood',
      ctEy: 'CONTACT', ctTitle: 'Contact us',
      ctSub: "Questions, support or partnership — we'd love to hear from you.",
      fTag: 'Smart Agriculture Knowledge',
      fAbout: 'A modern agricultural platform — news, education, and a farming assistant.',
      fExplore: 'Explore', fCompany: 'Company',
      fRights: 'All rights reserved.',
      fBuilt: 'Smart Agriculture Knowledge',
      newsEy: 'AGRICULTURE NEWS', newsTitle: 'Agriculture News',
      newsSub: 'Latest news on crops, livestock, and agribusiness.',
      newsBack: '← Back to news',
      n1Pill: 'Crops', n1ReadTime: '6 min read',
      n1Title: 'Rainy Season: How Farmers Are Preparing',
      n2Title: 'Farm Returns: How to Maximize Profits',
      n2Pill: 'Business', n2ReadTime: '5 min read',
      n3Title: 'Livestock & Farming: A New Partnership', n3Pill: 'Livestock', n3ReadTime: '4 min read',
      n4Title: 'Climate Forecast for the Coming Season', n4Pill: 'Climate', n4ReadTime: '5 min read',
      n5Title: 'New Technology Reaches Smallholder Farmers', n5Pill: 'Technology', n5ReadTime: '6 min read',
      n6Title: 'How to Strengthen Your Soil: A Complete Guide', n6Pill: 'Soil', n6ReadTime: '7 min read',
      vmEy: 'VISION & MISSION', vmTitle: 'Our Vision & Mission',
      visionTitle: 'Vision',
      visionText: 'To become Somalia’s leading digital agriculture platform and expand to the world by connecting farmers with knowledge, innovation, and sustainable farming solutions.',
      missionTitle: 'Mission',
      missionText: 'Beylood is committed to supporting farmers by providing reliable agricultural knowledge, crop protection resources, farming news, and modern educational content in English, Somali, and Arabic to improve productivity and sustainable agriculture.',
      val1Title: 'Farmers First', val1Text: 'Every decision and service we build starts with the needs of farmers.',
      val2Title: 'AI Technology', val2Text: 'Using modern AI to make agricultural knowledge easier to access for everyone.',
      val3Title: 'Verified Knowledge', val3Text: 'We only publish verified, science-based information that is genuinely useful for farmers.',
      srEy: 'SEARCH', srTitle: 'Search everything on Beylood',
      srSub: 'Crops, guides, services, news and products — all in one place.',
      srLabel: 'Search the Beylood website',
      srPlaceholder: 'Search crops, products, services, news, or information...',
      srFAll: 'All', srFCrop: 'Crops', srFGuide: 'Guides',
      srFService: 'Services', srFNews: 'News', srFProduct: 'Products',
      srNoResults: 'No results found',
      srTypeMore: 'Start typing to search…',
      srOpen: 'Open',
      srTagCrop: 'Crop', srTagGuide: 'Guide', srTagService: 'Service',
      srTagNews: 'News', srTagProduct: 'Product',
      signInBtn: 'SIGN IN', signUpBtn: 'SIGN UP',
      signInTitle: 'Welcome to Beylood',
      signInSub: 'Sign in to access knowledge and services.',
      signInGoogle: 'Continue with Google', signInOr: 'Or use your email',
      signInEmail: 'Email', signInEmailPh: 'you@example.com',
      signInPass: 'Password',
      signInRemember: 'Remember me', signInForgot: 'Forgot password?',
      signInNoAcc: "Don't have an account?", signUpLink: 'Sign up here',
      signUpTitle: 'Create a New Account',
      signUpSub: 'Start your agricultural knowledge journey — free.',
      signUpGoogle: 'Sign up with Google',
      signUpOr: 'Or create an email account',
      signUpName: 'Full Name', signUpNamePh: 'Your full name',
      signUpPassPh: 'At least 8 characters',
      signUpPass2: 'Confirm Password', signUpPass2Ph: 'Re-enter password',
      signUpBtnFull: 'Create Account',
      signUpHasAcc: 'Already have an account?', signInLink: 'Sign in here'
    },

    ar: {
      label: 'العربية',
      dir: 'rtl',
      navHome: 'الرئيسية', navCats: 'الفئات', navAsk: 'اسأل بيلود',
      navArticles: 'المقالات', navPlant: 'علم النبات', navNews: 'الأخبار', navWeather: 'الطقس', navCalc: 'حاسبات المزرعة', navFaq: 'الأسئلة الشائعة', navAbout: 'من نحن', navContact: 'اتصل بنا',
      askBtn: 'اسأل بيلود',
      heroEy: 'منصة زراعية',
      heroTitle: 'من الصومال إلى العالم — تطوير الزراعة من خلال المعرفة والابتكار.',
      heroSub: 'تمكين المزارعين من خلال المعرفة الزراعية الموثوقة، وإرشادات حماية المحاصيل، والأخبار الزراعية، والحلول الحديثة من أجل مستقبل زراعي مستدام.',
      ctaPrimary: 'اسأل مساعد بيلود',
      ctaSecondary: 'تصفح التعليم',
      stArticles: 'مقالات', stResearch: 'فئات',
      stUsers: 'لغات', stCountries: 'مساعد بيلود',
      catEy: 'فئات المعرفة', catTitle: 'فئات المعرفة',
      catSub: 'اختر المجال الذي يناسب احتياجك',
      catCrops: 'المحاصيل',
      catCropsDesc: 'الذرة الرفيعة، الذرة، السمسم، الخضروات وكل ما تزرع.',
      catIrr: 'الري',
      catIrrDesc: 'كيف تستخدم الماء بكفاءة، الري بالتنقيط ورطوبة التربة.',
      catLive: 'الثروة الحيوانية',
      catLiveDesc: 'رعاية الحيوانات والأعلاف والأمراض الشائعة.',
      catCli: 'المناخ',
      catCliDesc: 'توقعات الطقس وتغير المناخ لحقولك.',
      catSoil: 'التربة',
      catSoilDesc: 'المعالجة والتسميد وبنية التربة.',
      catPest: 'الآفات والأمراض',
      catPestDesc: 'تشخيص ومعالجة أمراض المحاصيل والآفات.',
      askEy: 'مساعد بيلود',
      askTitle: 'اسأل بيلود — أي شيء عن الزراعة، بلغتك',
      askSub: 'اكتب أسئلتك بالصومالية أو الإنجليزية أو العربية — احصل على إجابات سريعة ومبنية على العلم.',
      askCta: 'ابدأ الآن',
      cb1: 'مرحباً! هل لديك سؤال عن الزراعة؟',
      cb2: 'كيف أزرع الذرة؟',
      feEy: 'مقالات مختارة', feTitle: 'مقالات مختارة',
      aPill1: 'المحاصيل', aTitle1: 'كيفية زراعة الذرة في موسم الجفاف',
      aPill2: 'الري', aTitle2: 'تقنيات جديدة لتوفير مياه الزراعة',
      aPill3: 'الأمراض', aTitle3: 'العلامات المبكرة لمرض أوراق الطماطم',
      readTime6: '6 دقائق', readTime4: '4 دقائق', readTime5: '5 دقائق',
      // Featured article: Preventing Tomato Diseases
      artBack: '→ العودة إلى المقالات',
      catBack: '→ العودة إلى الفئات',
      viewAll: '← عرض الكل',
      // Chat
      chatWelcome: 'مرحباً! أنا مساعد بيلود. اسألني أي شيء عن الزراعة.',
      chatPlaceholder: 'اكتب سؤالك هنا…',
      chatHint: 'مساعد بيلود يقدّم نصائح عامة — استشر مهندساً زراعياً محلياً في الحالات الخطيرة.',
      chatChip1: 'كيف أزرع الذرة في المناطق الجافة؟',
      chatChip2: 'ما هو أفضل سماد للخضروات؟',
      chatChip3: 'كيف أعالج أمراض النباتات؟',
      chatErrGeneric: 'حدث خطأ. يرجى المحاولة مرة أخرى.',
      chatErrRate: 'لقد وصلت إلى حد الرسائل. يرجى المحاولة لاحقاً.',
      artPill: 'الآفات والأمراض',
      artTitle: 'الوقاية من أمراض الطماطم',
      artReadTime: '7 دقائق',
      artLead: 'أمراض الطماطم شائعة، لكن بضع ممارسات بسيطة تحافظ على نباتاتك صحية. إليك 10 نصائح مجربة.',
      artTip1Title: 'تدوير المحاصيل.',
      artTip1: 'تعيش العديد من أمراض الطماطم في التربة، لذلك يجب زراعة الطماطم في مكان مختلف كل عام.',
      artTip2Title: 'إزالة الأوراق المصابة فوراً.',
      artTip2: 'عند ملاحظة أي أوراق مصابة، قم بإزالتها والتخلص منها لمنع انتشار المرض.',
      artTip3Title: 'تجنب العمل عندما تكون النباتات مبللة.',
      artTip3: 'لا تعمل في الحديقة عندما تكون أوراق الطماطم رطبة لأن الأمراض تنتقل بسهولة بين النباتات.',
      artTip4Title: 'اختيار الأصناف المقاومة للأمراض.',
      artTip4: 'قم بزراعة أنواع طماطم مقاومة للأمراض الشائعة.',
      artTip5Title: 'تنظيف المزرعة بعد الحصاد.',
      artTip5: 'قم بإزالة بقايا النباتات المصابة وحرقها أو التخلص منها بعيداً عن السماد العضوي.',
      artTip6Title: 'استخدام نباتات سليمة.',
      artTip6: 'إذا كنت ستحتفظ بالنباتات للموسم القادم، تأكد من خلوها من الأمراض.',
      artTip7Title: 'توفير تهوية جيدة.',
      artTip7: 'اترك مسافات كافية بين النباتات لتحسين حركة الهواء وتقليل الأمراض الفطرية.',
      artTip8Title: 'استخدام التغطية الأرضية (Mulch).',
      artTip8: 'استخدم القش أو السماد العضوي أو الأوراق الجافة لمنع انتقال الأمراض من التربة إلى الأوراق.',
      artTip9Title: 'الحفاظ على جفاف الأوراق.',
      artTip9: 'قم بري النباتات عند الجذور بدلاً من رش الماء على الأوراق.',
      artTip10Title: 'تعقيم أوعية الزراعة.',
      artTip10: 'إذا كنت تزرع الطماطم في أوعية، قم بتنظيفها بمحلول مبيض 10% واستبدل التربة القديمة بتربة جديدة.',
      abEy: 'من نحن', abTitle: 'مؤسس بيلود',
      abBio: 'محمد شافعي محمد هو مؤسس بيلود. يلتزم بنقل المعرفة الزراعية الحديثة إلى المزارعين الصوماليين، مع الجمع بين الذكاء الاصطناعي والحكمة المحلية.',
      abMission: 'مهمتنا أن نكون المنصة الرائدة لمعرفة الزراعة للمزارعين الصوماليين والقرن الأفريقي والعرب.',
      fEy: 'المؤسس', fRole: 'مؤسس بيلود',
      ctEy: 'اتصل بنا', ctTitle: 'اتصل بنا',
      ctSub: 'أسئلة أو دعم أو شراكة — نسعد بسماعك.',
      fTag: 'معرفة الزراعة الذكية',
      fAbout: 'منصة زراعية حديثة — أخبار، تعليم، ومساعد زراعي.',
      fExplore: 'استكشف', fCompany: 'الشركة',
      fRights: 'جميع الحقوق محفوظة.',
      fBuilt: 'معرفة الزراعة الذكية',
      newsEy: 'أخبار الزراعة', newsTitle: 'أخبار الزراعة',
      newsSub: 'أحدث أخبار المحاصيل والثروة الحيوانية والأعمال الزراعية.',
      newsBack: '→ العودة إلى الأخبار',
      n1Pill: 'المحاصيل', n1ReadTime: '6 دقائق',
      n1Title: 'موسم الأمطار: كيف يستعد المزارعون',
      n2Title: 'عوائد المزرعة: كيف تزيد أرباحك',
      n2Pill: 'الأعمال', n2ReadTime: '5 دقائق',
      n3Title: 'الثروة الحيوانية والزراعة: شراكة جديدة', n3Pill: 'الثروة الحيوانية', n3ReadTime: '4 دقائق',
      n4Title: 'توقعات المناخ للموسم القادم', n4Pill: 'المناخ', n4ReadTime: '5 دقائق',
      n5Title: 'التكنولوجيا الجديدة تصل إلى المزارعين', n5Pill: 'التكنولوجيا', n5ReadTime: '6 دقائق',
      n6Title: 'كيف تقوّي تربتك: الدليل الشامل', n6Pill: 'التربة', n6ReadTime: '7 دقائق',
      vmEy: 'الرؤية والرسالة', vmTitle: 'رؤيتنا ورسالتنا',
      visionTitle: 'الرؤية',
      visionText: 'أن تصبح منصة Beylood الرائدة في الزراعة الرقمية في الصومال، ثم التوسع إلى العالم من خلال ربط المزارعين بالمعرفة والابتكار والحلول الزراعية المستدامة.',
      missionTitle: 'الرسالة',
      missionText: 'تلتزم Beylood بدعم المزارعين من خلال توفير معرفة زراعية موثوقة، وموارد لحماية المحاصيل، وأخبار زراعية، ومحتوى تعليمي حديث باللغات الإنجليزية والصومالية والعربية لتحسين الإنتاجية وتعزيز الزراعة المستدامة.',
      val1Title: 'المزارع أولاً', val1Text: 'كل قرار وخدمة نبنيها تبدأ من احتياجات المزارع.',
      val2Title: 'تقنية الذكاء الاصطناعي', val2Text: 'نستخدم الذكاء الاصطناعي الحديث لتسهيل الوصول إلى المعرفة الزراعية للجميع.',
      val3Title: 'معرفة موثوقة', val3Text: 'نقدم فقط معلومات موثقة ومبنية على العلم تفيد المزارعين فعلاً.',
      srEy: 'بحث', srTitle: 'ابحث في كل شيء على بَيلود',
      srSub: 'المحاصيل، الأدلة، الخدمات، الأخبار والمنتجات — في مكان واحد.',
      srLabel: 'البحث في موقع بَيلود',
      srPlaceholder: 'ابحث عن المحاصيل أو المنتجات أو الخدمات أو الأخبار أو المعلومات...',
      srFAll: 'الكل', srFCrop: 'المحاصيل', srFGuide: 'الأدلة',
      srFService: 'الخدمات', srFNews: 'الأخبار', srFProduct: 'المنتجات',
      srNoResults: 'لا توجد نتائج',
      srTypeMore: 'ابدأ الكتابة للبحث…',
      srOpen: 'فتح',
      srTagCrop: 'محصول', srTagGuide: 'دليل', srTagService: 'خدمة',
      srTagNews: 'خبر', srTagProduct: 'منتج',
      signInBtn: 'تسجيل الدخول', signUpBtn: 'إنشاء حساب',
      signInTitle: 'مرحباً بك في بَيلود',
      signInSub: 'سجّل الدخول للوصول إلى المعرفة والخدمات.',
      signInGoogle: 'متابعة عبر Google', signInOr: 'أو استخدم بريدك الإلكتروني',
      signInEmail: 'البريد الإلكتروني', signInEmailPh: 'you@example.com',
      signInPass: 'كلمة المرور',
      signInRemember: 'تذكّرني', signInForgot: 'هل نسيت كلمة المرور؟',
      signInNoAcc: 'ليس لديك حساب؟', signUpLink: 'سجّل هنا',
      signUpTitle: 'إنشاء حساب جديد',
      signUpSub: 'ابدأ رحلتك المعرفية في الزراعة — مجاناً.',
      signUpGoogle: 'سجّل عبر Google',
      signUpOr: 'أو أنشئ حساب بريد إلكتروني',
      signUpName: 'الاسم الكامل', signUpNamePh: 'اسمك الكامل',
      signUpPassPh: '8 خانات على الأقل',
      signUpPass2: 'تأكيد كلمة المرور', signUpPass2Ph: 'أعد إدخال كلمة المرور',
      signUpBtnFull: 'إنشاء الحساب',
      signUpHasAcc: 'هل لديك حساب بالفعل؟', signInLink: 'سجّل الدخول هنا'
    },

    sw: {
      label: 'Kiswahili',
      dir: 'ltr',
      navHome: 'Mwanzo', navCats: 'Vikundi', navAsk: 'ULIZA BEYLOOD',
      navArticles: 'Makala', navPlant: 'Sayansi ya Mimea', navNews: 'Habari', navWeather: 'Hali ya Hewa', navCalc: 'Vikokotoo vya Shamba', navFaq: 'Maswali (FAQ)', navAbout: 'Kuhusu', navContact: 'Wasiliana',
      askBtn: 'ULIZA BEYLOOD',
      heroEy: 'Jukwaa la Kilimo',
      heroTitle: 'Kutoka Somalia hadi Ulimwenguni - Kukuza Kilimo Kupitia Maarifa na Ubunifu.',
      heroSub: 'Beylood ni jukwaa la lugha nne linalotoa elimu, habari, utafiti, na usaidizi wa AI kwa wakulima na biashara za kilimo.',
      ctaPrimary: 'Uliza Msaidizi wa Beylood',
      ctaSecondary: 'Tazama elimu',
      stArticles: 'Makala', stResearch: 'Vikundi',
      stUsers: 'Lugha', stCountries: 'Msaidizi wa Beylood',
      catEy: 'VIKUNDI VYA MAARIFA', catTitle: 'Vikundi vya maarifa',
      catSub: 'Chagua eneo linalokufaa',
      catCrops: 'Mazao',
      catCropsDesc: 'Mahindi, mtama, ufuta, mboga na kila kitu unachokuza.',
      catIrr: 'Umwagiliaji',
      catIrrDesc: 'Jinsi ya kutumia maji kwa ufanisi, mfumo wa drip na unyevu wa udongo.',
      catLive: 'Mifugo',
      catLiveDesc: 'Utunzaji wa wanyama, chakula, na magonjwa ya kawaida.',
      catCli: 'Hali ya hewa',
      catCliDesc: 'Utabiri wa hali ya hewa na mabadiliko ya tabianchi.',
      catSoil: 'Udongo',
      catSoilDesc: 'Matibabu, mbolea, na muundo wa udongo.',
      catPest: 'Wadudu na Magonjwa',
      catPestDesc: 'Tambua na tibu magonjwa na wadudu wa mazao.',
      askEy: 'MSAIDIZI WA BEYLOOD',
      askTitle: 'Uliza Beylood — chochote kuhusu kilimo, kwa lugha yako',
      askSub: 'Andika maswali kwa Kisomali, Kiingereza, Kiarabu au Kiswahili — pata majibu ya haraka yenye msingi wa sayansi.',
      askCta: 'Anza sasa',
      cb1: 'Habari! Una swali kuhusu kilimo?',
      cb2: 'Ninapanda vipi mahindi?',
      feEy: 'MAKALA TEULE', feTitle: 'Makala teule',
      aPill1: 'Mazao', aTitle1: 'Jinsi ya kupanda mahindi msimu wa kiangazi',
      aPill2: 'Umwagiliaji', aTitle2: 'Mbinu mpya za kuokoa maji ya shamba',
      aPill3: 'Magonjwa', aTitle3: 'Dalili za mwanzo za ugonjwa wa majani ya nyanya',
      readTime6: 'dakika 6', readTime4: 'dakika 4', readTime5: 'dakika 5',
      artBack: '← Rudi kwenye makala',
      catBack: '← Rudi kwenye vikundi',
      viewAll: 'Tazama zote →',
      chatWelcome: 'Habari! Mimi ni Msaidizi wa Beylood. Niulize chochote kuhusu kilimo.',
      chatPlaceholder: 'Andika swali lako hapa…',
      chatHint: 'Msaidizi wa Beylood hutoa ushauri wa jumla — tafadhali shauriana na mtaalamu wa kilimo kwa masuala makubwa.',
      chatChip1: 'Ninapanda vipi nyanya katika maeneo ya ukame?',
      chatChip2: 'Ni mbolea gani bora kwa mtama?',
      chatChip3: 'Nigundue vipi magonjwa ya mazao mapema?',
      chatErrGeneric: 'Hitilafu imetokea. Tafadhali jaribu tena.',
      chatErrRate: 'Umefikia kikomo cha ujumbe. Tafadhali jaribu tena baadaye.',
      artPill: 'Wadudu na Magonjwa',
      artTitle: 'Kuzuia Magonjwa ya Nyanya',
      artReadTime: 'dakika 7',
      artLead: 'Magonjwa ya nyanya ni ya kawaida, lakini hatua chache rahisi zitaweka mimea yako salama. Hapa kuna vidokezo 10 vilivyojaribiwa.',
      artTip1Title: 'Zungusha mazao yako.',
      artTip1: 'Magonjwa mengi ya nyanya yanaishi kwenye udongo. Panda nyanya katika eneo tofauti kila mwaka.',
      artTip2Title: 'Ondoa majani yaliyo na maradhi mara moja.',
      artTip2: 'Ukiona majani yenye dalili za magonjwa, yaondoe haraka na uyaweke kwenye taka.',
      artTip3Title: 'Epuka kufanya kazi na mimea iliyo mvua.',
      artTip3: 'Usifanye kazi shambani wakati majani ya nyanya ni mvua kwa sababu magonjwa yanaenea kwa urahisi.',
      artTip4Title: 'Chagua aina sugu kwa magonjwa.',
      artTip4: 'Chagua aina za nyanya zinazostahimili magonjwa ya kawaida.',
      artTip5Title: 'Safisha shamba baada ya mavuno.',
      artTip5: 'Ondoa mabaki yote ya mimea yenye magonjwa. Usiweke mimea iliyoambukizwa kwenye mbolea.',
      artTip6Title: 'Tumia mimea yenye afya kwa msimu ujao.',
      artTip6: 'Ukihifadhi mimea kwa msimu mwingine, hakikisha haina magonjwa kabisa.',
      artTip7Title: 'Toa hewa nzuri.',
      artTip7: 'Acha nafasi ya kutosha kati ya mimea kuboresha mzunguko wa hewa.',
      artTip8Title: 'Tumia mulch karibu na mimea.',
      artTip8: 'Tumia mbolea, majani makavu au nyasi kuzuia magonjwa ya udongo.',
      artTip9Title: 'Hifadhi majani yakiwa makavu.',
      artTip9: 'Mwagilia mimea katika mizizi kwa kutumia drip irrigation.',
      artTip10Title: 'Safisha vyombo vya kupanda.',
      artTip10: 'Ukikuza nyanya katika sufuria, safisha vyombo kwa myeyusho wa bleach 10%.',
      abEy: 'KUHUSU', abTitle: 'Mwanzilishi wa Beylood',
      abBio: 'Mohamed Shafie Mohamed ni mwanzilishi wa Beylood. Amejitolea kuleta maarifa ya kisasa ya kilimo kwa wakulima wa Kisomali, akichanganya teknolojia ya AI na hekima ya jamii.',
      abMission: 'Dhamira yetu ni kuwa jukwaa kuu la maarifa ya kilimo kwa wakulima wa Kisomali, Pembe ya Afrika na Waarabu.',
      fEy: 'Mwanzilishi', fRole: 'Mwanzilishi wa Beylood',
      ctEy: 'WASILIANA', ctTitle: 'Wasiliana nasi',
      ctSub: 'Maswali, msaada au ushirikiano — tungependa kukusikia.',
      fTag: 'Maarifa ya Kilimo',
      fAbout: 'Jukwaa la kisasa la kilimo — habari, elimu na msaidizi wa kilimo.',
      fExplore: 'Chunguza', fCompany: 'Kampuni',
      fRights: 'Haki zote zimehifadhiwa.',
      fBuilt: 'Maarifa ya Kilimo Smart',
      newsEy: 'HABARI ZA KILIMO', newsTitle: 'Habari za Kilimo',
      newsSub: 'Habari za hivi karibuni kuhusu mazao, mifugo, na biashara ya kilimo.',
      newsBack: '← Rudi kwenye habari',
      n1Pill: 'Mazao', n1ReadTime: 'dakika 6',
      n1Title: 'Msimu wa Mvua: Jinsi Wakulima Wanavyojiandaa',
      n1Lead: 'Msimu wa mvua ni fursa kubwa kwa wakulima wa Kisomali. Maandalizi ya mapema ndio ufunguo wa mafanikio.',
      n2Title: 'Mapato ya Shamba: Jinsi ya Kuongeza Faida',
      n2Pill: 'Biashara', n2ReadTime: 'dakika 5',
      n3Title: 'Mifugo na Kilimo: Ushirikiano Mpya', n3Pill: 'Mifugo', n3ReadTime: 'dakika 4',
      n4Title: 'Utabiri wa Hali ya Hewa wa Msimu Ujao', n4Pill: 'Hali ya hewa', n4ReadTime: 'dakika 5',
      n5Title: 'Teknolojia Mpya Inawafikia Wakulima', n5Pill: 'Teknolojia', n5ReadTime: 'dakika 6',
      n6Title: 'Jinsi ya Kuimarisha Udongo Wako: Mwongozo Kamili', n6Pill: 'Udongo', n6ReadTime: 'dakika 7',
      vmEy: 'MAONO NA DHAMIRA', vmTitle: 'Maono na Dhamira Yetu',
      visionTitle: 'Maono',
      visionText: 'Kuwa jukwaa kuu la maarifa ya kilimo katika Pembe ya Afrika na ulimwengu wa Kiarabu — mahali ambapo wakulima wanaweza kupata habari za hivi karibuni, utafiti, na masuluhisho yanayoendeshwa na AI.',
      missionTitle: 'Dhamira',
      missionText: 'Kuleta maarifa ya kisasa ya kilimo kwa wakulima wa Kisomali, Pembe ya Afrika na Waarabu — kwa kuchanganya teknolojia ya AI, habari, na elimu kwa njia inayofikika kwa kila mkulima.',
      val1Title: 'Wakulima Kwanza', val1Text: 'Kila uamuzi na huduma tunayojenga huanza na mahitaji ya wakulima.',
      val2Title: 'Teknolojia ya AI', val2Text: 'Kutumia AI ya kisasa kufanya maarifa ya kilimo kuwa rahisi kupatikana kwa wote.',
      val3Title: 'Maarifa Yaliyothibitishwa', val3Text: 'Tunachapisha tu habari iliyothibitishwa, yenye msingi wa sayansi.',
      srEy: 'TAFUTA', srTitle: 'Tafuta chochote kwenye Beylood',
      srSub: 'Mazao, miongozo, huduma, habari na bidhaa — mahali pamoja.',
      srLabel: 'Tafuta tovuti ya Beylood',
      srPlaceholder: 'Tafuta mazao, bidhaa, huduma, habari, au taarifa...',
      srFAll: 'Zote', srFCrop: 'Mazao', srFGuide: 'Miongozo',
      srFService: 'Huduma', srFNews: 'Habari', srFProduct: 'Bidhaa',
      srNoResults: 'Hakuna matokeo',
      srTypeMore: 'Anza kuandika kutafuta…',
      srOpen: 'Fungua',
      srTagCrop: 'Zao', srTagGuide: 'Mwongozo', srTagService: 'Huduma',
      srTagNews: 'Habari', srTagProduct: 'Bidhaa',
      signInBtn: 'INGIA', signUpBtn: 'JISAJILI',
      signInTitle: 'Karibu Beylood',
      signInSub: 'Ingia kupata maarifa na huduma.',
      signInGoogle: 'Endelea na Google', signInOr: 'Au tumia barua pepe yako',
      signInEmail: 'Barua pepe', signInEmailPh: 'wewe@mfano.com',
      signInPass: 'Nenosiri',
      signInRemember: 'Nikumbuke', signInForgot: 'Umesahau nenosiri?',
      signInNoAcc: 'Huna akaunti?', signUpLink: 'Jisajili hapa',
      signUpTitle: 'Fungua Akaunti Mpya',
      signUpSub: 'Anza safari yako ya maarifa ya kilimo — bure.',
      signUpGoogle: 'Jisajili na Google',
      signUpOr: 'Au fungua akaunti ya barua pepe',
      signUpName: 'Jina Kamili', signUpNamePh: 'Jina lako kamili',
      signUpPassPh: 'Angalau herufi 8',
      signUpPass2: 'Thibitisha Nenosiri', signUpPass2Ph: 'Ingiza nenosiri tena',
      signUpBtnFull: 'Fungua Akaunti',
      signUpHasAcc: 'Tayari una akaunti?', signInLink: 'Ingia hapa'
    }
  };

  const order = ['so', 'en', 'ar', 'sw'];
  let current = 0;

  function applyLang(code) {
    const t = dict[code];
    if (!t) return;

    document.documentElement.lang = code;
    document.documentElement.dir = t.dir;

    const label = document.getElementById('langLabel');
    if (label) label.textContent = t.label;
    const codeEl = document.getElementById('langCode');
    if (codeEl) codeEl.textContent = code.toUpperCase();
    document.querySelectorAll('.lang-menu [data-set-lang]').forEach(b => {
      const on = b.getAttribute('data-set-lang') === code;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
    });

    document.querySelectorAll('[data-key]').forEach(el => {
      const k = el.getAttribute('data-key');
      if (t[k] != null) el.textContent = t[k];
    });

    // data-key-placeholder updates input placeholders (e.g. chat input)
    document.querySelectorAll('[data-key-placeholder]').forEach(el => {
      const k = el.getAttribute('data-key-placeholder');
      if (t[k] != null) el.setAttribute('placeholder', t[k]);
    });

    // data-lang shows/hides language-specific blocks (used on long articles)
    // If requested lang has no matching span in a group, fall back to Somali.
    document.querySelectorAll('[data-lang]').forEach(el => {
      const elLang = el.getAttribute('data-lang');
      const validLangs = ['so', 'en', 'ar', 'sw'];
      if (!validLangs.includes(elLang)) return;

      let shouldShow = (elLang === code);

      // Fallback: if requested language has no sibling with that data-lang in the
      // same parent, show the Somali version instead.
      if (!shouldShow && elLang === 'so' && el.parentElement) {
        const hasRequested = el.parentElement.querySelector('[data-lang="' + code + '"]');
        if (!hasRequested) shouldShow = true;
      }

      if (shouldShow) {
        el.style.display = '';
        el.removeAttribute('hidden');
      } else {
        el.style.display = 'none';
        el.setAttribute('hidden', '');
      }
    });

    try { localStorage.setItem('beylood_lang', code); } catch (e) { }
  }

  /* ---------- Theme (light / dark) ---------- */
  function applyTheme(t) {
    if (t !== 'dark') t = 'light';
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('beylood_theme', t); } catch (e) { }
  }

  /* ---------- Init ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    // Restore saved theme or fall back to light
    let savedTheme = 'light';
    try { savedTheme = localStorage.getItem('beylood_theme') || 'light'; } catch (e) { }
    applyTheme(savedTheme);

    // Theme toggle button — switches light ↔ dark
    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(current);
      });
    }

    // ---- Header extras: language menu + compact mobile menu items ----
    (function buildHeaderExtras() {
      const lb = document.getElementById('langBtn');
      if (lb && !document.getElementById('langCode')) {
        const c = document.createElement('span');
        c.id = 'langCode'; c.className = 'lang-code'; c.textContent = 'SO';
        lb.appendChild(c);
        lb.setAttribute('aria-haspopup', 'menu');
        lb.setAttribute('aria-expanded', 'false');
        const wrap = document.createElement('span');
        wrap.className = 'lang-wrap';
        lb.parentNode.insertBefore(wrap, lb);
        wrap.appendChild(lb);
        const m = document.createElement('div');
        m.className = 'lang-menu'; m.setAttribute('role', 'menu'); m.hidden = true;
        [['so', 'Soomaali'], ['en', 'English'], ['ar', 'العربية'], ['sw', 'Kiswahili']].forEach(([k, name]) => {
          const b = document.createElement('button');
          b.type = 'button'; b.setAttribute('role', 'menuitemradio'); b.setAttribute('data-set-lang', k);
          b.innerHTML = '<span class="lm-code">' + k.toUpperCase() + '</span><span class="lm-name"' + (k === 'ar' ? ' dir="rtl"' : '') + '>' + name + '</span><span class="lm-check" aria-hidden="true">✓</span>';
          m.appendChild(b);
        });
        wrap.appendChild(m);
      }
      // Top utility bar: tagline on the left; search · theme · language on the right
      const hdr = document.getElementById('siteHeader') || document.querySelector('.site-header');
      if (hdr && !hdr.querySelector('.topbar')) {
        const bar = document.createElement('div');
        bar.className = 'topbar';
        bar.innerHTML = '<div class="container topbar-inner">' +
          '<span class="tb-tag"><span aria-hidden="true">🌱</span> <span data-lang="so">Aqoon beereed, mustaqbal barwaaqo</span><span data-lang="en" hidden>Grow today, feed tomorrow</span><span data-lang="ar" hidden>معرفة زراعية، مستقبل مزدهر</span><span data-lang="sw" hidden>Maarifa ya kilimo, kesho yenye neema</span></span>' +
          '<div class="tb-tools"></div></div>';
        hdr.insertBefore(bar, hdr.firstChild);
        const tools = bar.querySelector('.tb-tools');
        const srch = hdr.querySelector('.nav-right .byls-trigger');
        const theme = document.getElementById('themeBtn');
        const lwrap = hdr.querySelector('.lang-wrap');
        if (srch) tools.appendChild(srch);
        if (theme) tools.appendChild(theme);
        if (lwrap) tools.appendChild(lwrap);
      }

      // Items that move into the ☰ menu on phones (hidden on desktop via CSS)
      const nl = document.querySelector('.nav-links');
      if (nl && !nl.querySelector('.nav-extra')) {
        const ex = document.createElement('div');
        ex.className = 'nav-extra';
        ex.innerHTML =
          '<a href="signin.html" class="nav-extra-link only-guest"><span data-lang="so">Soo gal / Is diiwaangeli</span><span data-lang="en" hidden>Sign in / Sign up</span><span data-lang="ar" hidden>تسجيل الدخول / إنشاء حساب</span><span data-lang="sw" hidden>Ingia / Jisajili</span></a>' +
          '<a href="profile.html" class="nav-extra-link only-member"><span data-lang="so">👤 Profile-kayga</span><span data-lang="en" hidden>👤 My Profile</span><span data-lang="ar" hidden>👤 ملفي الشخصي</span><span data-lang="sw" hidden>👤 Wasifu wangu</span></a>';
        nl.appendChild(ex);
      }
    })();

    // Restore saved language or fall back to Somali
    let saved = 'so';
    try { saved = localStorage.getItem('beylood_lang') || 'so'; } catch (e) { }
    current = Math.max(0, order.indexOf(saved));
    applyLang(order[current]);

    // Language button opens a menu with all 4 languages
    const langBtn = document.getElementById('langBtn');
    const langMenu = document.querySelector('.lang-menu');
    if (langBtn && langMenu) {
      const close = () => { langMenu.hidden = true; langBtn.setAttribute('aria-expanded', 'false'); };
      langBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = langMenu.hidden;
        langMenu.hidden = !open;
        langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      langMenu.addEventListener('click', (e) => {
        const b = e.target.closest('[data-set-lang]');
        if (!b) return;
        const code = b.getAttribute('data-set-lang');
        current = Math.max(0, order.indexOf(code));
        applyLang(code);
        close();
      });
      document.addEventListener('click', (e) => { if (!e.target.closest('.lang-wrap')) close(); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    }

    // Mobile menu toggle
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.querySelector('.nav-links');
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('is-open');
      });
      navLinks.querySelectorAll('a').forEach(a => {
        a.addEventListener('click', () => navLinks.classList.remove('is-open'));
      });
    }

    // Sticky header shadow
    const header = document.getElementById('siteHeader');
    if (header) {
      const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    // Year stamp
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Chat (only on the Ask Beylood page)
    initChat();

    // Site search (only on pages that include the search section)
    initSearch();

    // Scroll-reveal animations (premium polish)
    initReveal();

    // News category filter
    initNewsFilter();
  });

  /* ---------- News category filter ---------- */
  function initNewsFilter() {
    const chips = document.querySelectorAll('.news-chip');
    const grid = document.getElementById('newsGrid');
    if (!chips.length || !grid) return;
    const cards = grid.querySelectorAll('.card-article');
    chips.forEach(chip => {
      chip.addEventListener('click', () => {
        chips.forEach(c => { c.classList.remove('is-active'); c.setAttribute('aria-selected', 'false'); });
        chip.classList.add('is-active');
        chip.setAttribute('aria-selected', 'true');
        const f = chip.getAttribute('data-nfilter');
        cards.forEach(card => {
          const cat = card.getAttribute('data-ncat');
          card.style.display = (f === 'all' || cat === f) ? '' : 'none';
        });
      });
    });
  }

  /* ---------- Scroll-reveal ---------- */
  function initReveal() {
    const items = document.querySelectorAll('.reveal');
    if (!items.length) return;
    if (!('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(el => io.observe(el));
  }

  /* ---------- Ask Beylood chat ---------- */
  function initChat() {
    const form = document.getElementById('chatForm');
    const input = document.getElementById('chatInput');
    const sendBtn = document.getElementById('chatSend');
    const messagesEl = document.getElementById('chatMessages');
    const suggestionsEl = document.getElementById('chatSuggestions');
    if (!form || !input || !messagesEl) return; // not on this page

    const history = []; // {role, content}
    let pending = false;

    function getLangDict() {
      const code = document.documentElement.lang || 'so';
      return dict[code] || dict.so;
    }

    function scrollToBottom() {
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function bubble(role, text) {
      const wrap = document.createElement('div');
      wrap.className = 'bubble' + (role === 'user' ? ' bubble-right' : '');
      const avatar = document.createElement('span');
      avatar.className = 'avatar ' + (role === 'user' ? 'avatar-user' : 'avatar-bot');
      avatar.textContent = role === 'user' ? 'U' : 'B';
      const msg = document.createElement('span');
      msg.className = 'msg ' + (role === 'user' ? 'msg-user' : 'msg-bot');
      msg.textContent = text;
      if (role === 'user') {
        wrap.appendChild(msg);
        wrap.appendChild(avatar);
      } else {
        wrap.appendChild(avatar);
        wrap.appendChild(msg);
      }
      messagesEl.appendChild(wrap);
      scrollToBottom();
      return msg;
    }

    function typingIndicator() {
      const wrap = document.createElement('div');
      wrap.className = 'bubble typing';
      wrap.innerHTML =
        '<span class="avatar avatar-bot">B</span>' +
        '<span class="msg msg-bot"><span class="dot"></span><span class="dot"></span><span class="dot"></span></span>';
      messagesEl.appendChild(wrap);
      scrollToBottom();
      return wrap;
    }

    function setPending(on) {
      pending = on;
      input.disabled = on;
      sendBtn.disabled = on;
      sendBtn.classList.toggle('is-loading', on);
    }

    function autosize() {
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight, 160) + 'px';
    }

    async function send(text) {
      const trimmed = (text || '').trim();
      if (!trimmed || pending) return;

      // Hide starter chips after the first user message.
      if (suggestionsEl) suggestionsEl.style.display = 'none';

      bubble('user', trimmed);
      history.push({ role: 'user', content: trimmed });
      input.value = '';
      autosize();

      setPending(true);
      const typing = typingIndicator();

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: history }),
        });

        typing.remove();

        if (res.status === 429) {
          const t = getLangDict();
          bubble('assistant', t.chatErrRate || 'You have reached the message limit. Please try again later.');
          history.pop(); // don't keep the user message in history if it didn't go through
          return;
        }

        if (!res.ok) {
          const t = getLangDict();
          bubble('assistant', t.chatErrGeneric || 'An error occurred. Please try again.');
          history.pop();
          return;
        }

        const data = await res.json().catch(() => ({}));
        const reply = (data && data.reply) || '';
        if (!reply) {
          const t = getLangDict();
          bubble('assistant', t.chatErrGeneric || 'An error occurred. Please try again.');
          history.pop();
          return;
        }

        bubble('assistant', reply);
        history.push({ role: 'assistant', content: reply });
      } catch (err) {
        typing.remove();
        const t = getLangDict();
        bubble('assistant', t.chatErrGeneric || 'An error occurred. Please try again.');
        history.pop();
      } finally {
        setPending(false);
        input.focus();
      }
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      send(input.value);
    });

    input.addEventListener('keydown', (e) => {
      // Enter sends, Shift+Enter inserts a newline.
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        send(input.value);
      }
    });

    input.addEventListener('input', autosize);

    // Starter chips: clicking one sends the message immediately.
    if (suggestionsEl) {
      suggestionsEl.addEventListener('click', (e) => {
        const chip = e.target.closest('.chip');
        if (!chip) return;
        send(chip.textContent);
      });
    }
  }

  /* ---------- Site Search ---------- */
  const SEARCH_INDEX = [
    {
      type: 'crop', url: 'categories.html', keywords: 'galley maize corn ذرة',
      title: { so: 'Galleyda', en: 'Maize', ar: 'الذرة' },
      desc: { so: 'Hagaha beerista galleyda iyo daryeelkeeda.', en: 'Guide to growing and caring for maize.', ar: 'دليل زراعة الذرة والعناية بها.' }
    },
    {
      type: 'crop', url: 'categories.html', keywords: 'tomato yaanyo طماطم',
      title: { so: 'Yaanyada', en: 'Tomatoes', ar: 'الطماطم' },
      desc: { so: 'Beerista yaanyada, biyaynta iyo wakhtiga goosashada.', en: 'Tomato cultivation, watering, and harvest timing.', ar: 'زراعة الطماطم والري ومواعيد الحصاد.' }
    },
    {
      type: 'crop', url: 'categories.html', keywords: 'rice bariis أرز',
      title: { so: 'Bariiska', en: 'Rice', ar: 'الأرز' },
      desc: { so: 'Habab waxtar leh oo lagu beero bariiska.', en: 'Productive methods for growing rice.', ar: 'طرق فعّالة لزراعة الأرز.' }
    },
    {
      type: 'crop', url: 'categories.html', keywords: 'sorghum masago ذرة رفيعة',
      title: { so: 'Masaggada', en: 'Sorghum', ar: 'الذرة الرفيعة' },
      desc: { so: 'Dalag adkaysi leh oo ku habboon abaaraha.', en: 'A drought-resistant crop suited to dry seasons.', ar: 'محصول مقاوم للجفاف ومناسب للمواسم الجافة.' }
    },
    {
      type: 'crop', url: 'categories.html', keywords: 'vegetables khudrad خضروات',
      title: { so: 'Khudradda', en: 'Vegetables', ar: 'الخضروات' },
      desc: { so: 'Khudrad kala duwan oo ku habboon beerta.', en: 'A range of vegetables for the home farm.', ar: 'مجموعة من الخضروات الملائمة للمزرعة.' }
    },
    {
      type: 'guide', url: 'article-preventing-tomato-diseases.html', keywords: 'tomato disease cudur yaanyo مرض طماطم',
      title: { so: 'Ka Hortagga Cudurrada Yaanyada', en: 'Preventing Tomato Diseases', ar: 'الوقاية من أمراض الطماطم' },
      desc: { so: '10 talooyin oo lagu badbaadiyo yaanyada cudurrada.', en: '10 practical tips to keep tomatoes disease-free.', ar: '10 نصائح عملية للوقاية من أمراض الطماطم.' }
    },
    {
      type: 'guide', url: 'article-10-lessons-farmers.html', keywords: 'lessons new farmers cashar beeraley مزارع',
      title: { so: '10 Cashar oo Loo Gudbinayo Beeraleyda Cusub', en: '10 Lessons for New Farmers', ar: '10 دروس للمزارعين الجدد' },
      desc: { so: 'Cashar muhiim ah oo aad u baahan tahay si aad u bilowdo beeritaanka.', en: 'Essential lessons for getting started in farming.', ar: 'دروس أساسية للبدء في الزراعة.' }
    },
    {
      type: 'guide', url: 'category-pests.html', keywords: 'pests cayayaan آفات',
      title: { so: 'Cudurrada & Cayayaanka', en: 'Pests & Diseases', ar: 'الآفات والأمراض' },
      desc: { so: 'Aqoonsiga iyo daawaynta cudurrada dalagga.', en: 'Identify and treat crop diseases and pests.', ar: 'التعرّف على أمراض وآفات المحاصيل وعلاجها.' }
    },
    {
      type: 'guide', url: 'articles.html', keywords: 'irrigation waraab ري',
      title: { so: 'Habaynta Waraabinta', en: 'Irrigation Best Practices', ar: 'أفضل ممارسات الري' },
      desc: { so: 'Sida loo isticmaalo biyaha si hufan iyo biyo-mareenka.', en: 'How to use water efficiently and manage flow.', ar: 'الاستخدام الفعّال للمياه وإدارة التدفق.' }
    },
    {
      type: 'guide', url: 'articles.html', keywords: 'soil carro تربة',
      title: { so: 'Xoojinta Carrada', en: 'Strengthening Your Soil', ar: 'تقوية التربة' },
      desc: { so: 'Sida carrada loo daro nafaqo iyo loo nadiifiyo.', en: 'How to enrich and maintain healthy soil.', ar: 'كيفية إثراء التربة والحفاظ على صحتها.' }
    },
    {
      type: 'service', url: 'ask.html', keywords: 'ai assistant chat caawiye مساعد',
      title: { so: 'Waydii Caawiyaha Beylood', en: 'Ask the Beylood Assistant', ar: 'اسأل بَيلود الذكاء الاصطناعي' },
      desc: { so: 'Caawiye kuu jawaaba su\'aalaha beeraha.', en: 'An assistant that answers your farming questions.', ar: 'مساعد يجيب على أسئلتك الزراعية.' }
    },
    {
      type: 'service', url: 'categories.html', keywords: 'categories qayb فئات',
      title: { so: 'Sahmin Qaybaha', en: 'Browse Categories', ar: 'تصفّح الفئات' },
      desc: { so: 'Sahmin qaybaha aqoonta beeraha.', en: 'Explore agricultural knowledge categories.', ar: 'استكشف فئات المعرفة الزراعية.' }
    },
    {
      type: 'service', url: 'contact.html', keywords: 'contact xidhiidh اتصال',
      title: { so: 'Nala Soo Xidhiidh', en: 'Contact Beylood', ar: 'تواصل معنا' },
      desc: { so: 'Su\'aalo, taageero ama wadashaqayn.', en: 'Questions, support, or partnership requests.', ar: 'استفسارات أو دعم أو شراكات.' }
    },
    {
      type: 'news', url: 'news-1.html', keywords: 'rainy season roob موسم الأمطار',
      title: { so: 'Xilliga Roobka: Sidee Beeralaydu u Diyaar Garoobaan', en: 'Rainy Season: How Farmers Prepare', ar: 'موسم الأمطار: كيف يستعدّ المزارعون' },
      desc: { so: 'Diyaargarow muhiim ah oo lagu raadinayo guul.', en: 'Essential preparation for a successful season.', ar: 'الاستعداد الأساسي لموسم ناجح.' }
    },
    {
      type: 'news', url: 'news.html', keywords: 'finance lacag تمويل',
      title: { so: 'Lacag-celinta Beeraha', en: 'Agricultural Financing', ar: 'تمويل الزراعة' },
      desc: { so: 'Sida loogu faa\'iido badnaan karo lacag-celinta.', en: 'How to get the most out of agricultural finance.', ar: 'كيفية الاستفادة القصوى من التمويل الزراعي.' }
    },
    {
      type: 'news', url: 'news.html', keywords: 'climate cimilo مناخ',
      title: { so: 'Cimilada: Saadaasha Xilliga Dambe', en: 'Climate Forecast for the Coming Season', ar: 'توقعات المناخ للموسم القادم' },
      desc: { so: 'Saadaasha hawada iyo waxa ay micnaheedu yihiin beeralayda.', en: 'Forecast and what it means for farmers.', ar: 'التوقعات وما تعنيه للمزارعين.' }
    },
    {
      type: 'news', url: 'news.html', keywords: 'technology tignoolajiyada تكنولوجيا',
      title: { so: 'Tignoolajiyada Cusub oo Gaadhay Beeralayda', en: 'New Technology Reaches Farmers', ar: 'التكنولوجيا الجديدة تصل إلى المزارعين' },
      desc: { so: 'Innovation cusub oo wax ka beddelaysa beerta.', en: 'New innovations changing the farm.', ar: 'ابتكارات جديدة تغيّر المزرعة.' }
    },
    {
      type: 'product', url: 'categories.html', keywords: 'seeds iniin بذور',
      title: { so: 'Iniinaha Tayada Sare', en: 'Premium Seeds', ar: 'بذور ممتازة' },
      desc: { so: 'Iniin la xulay si aad u guuleysato.', en: 'Hand-selected seeds for better yields.', ar: 'بذور مختارة بعناية لمحصول أفضل.' }
    },
    {
      type: 'product', url: 'categories.html', keywords: 'fertilizer bacrin سماد',
      title: { so: 'Bacrinta Casriga ah', en: 'Modern Fertilizers', ar: 'الأسمدة الحديثة' },
      desc: { so: 'Bacrin nafaqo leh oo carrada ku habboon.', en: 'Nutrient-rich fertilizer suited to your soil.', ar: 'أسمدة غنية بالعناصر مناسبة لتربتك.' }
    },
    {
      type: 'product', url: 'categories.html', keywords: 'drip irrigation kit waraab tuubo ري بالتنقيط',
      title: { so: 'Qalabka Drip Irrigation', en: 'Drip Irrigation Kit', ar: 'مجموعة الري بالتنقيط' },
      desc: { so: 'Qalab biyaha si hufan u maamula.', en: 'Equipment that uses water efficiently.', ar: 'معدّات تستخدم المياه بكفاءة.' }
    },
    {
      type: 'product', url: 'categories.html', keywords: 'tools qalab أدوات',
      title: { so: 'Qalabka Beerta', en: 'Farm Tools', ar: 'أدوات المزرعة' },
      desc: { so: 'Qalab adkaysi leh oo wax ku ool ah.', en: 'Durable, practical farm tools.', ar: 'أدوات متينة وعملية للمزرعة.' }
    }
  ];

  function initSearch() {
    const input = document.getElementById('siteSearch');
    const suggest = document.getElementById('searchSuggest');
    const results = document.getElementById('searchResults');
    const clearBtn = document.getElementById('searchClear');
    const filters = document.querySelectorAll('.filter-chip');
    if (!input || !suggest || !results) return;

    let activeFilter = 'all';
    let suggestIndex = -1;

    function getLang() {
      return dict[document.documentElement.lang] || dict.so;
    }
    function tagLabel(type) {
      const t = getLang();
      return ({ crop: t.srTagCrop, guide: t.srTagGuide, service: t.srTagService, news: t.srTagNews, product: t.srTagProduct })[type] || type;
    }
    function escapeHtml(s) {
      return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }
    function highlight(text, q) {
      const safe = escapeHtml(text);
      if (!q) return safe;
      const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
      return safe.replace(re, '<mark class="sr-hl">$1</mark>');
    }
    function localizedTitle(item) { const code = document.documentElement.lang || 'so'; return item.title[code] || item.title.so; }
    function localizedDesc(item) { const code = document.documentElement.lang || 'so'; return item.desc[code] || item.desc.so; }

    function score(item, q) {
      const t = (localizedTitle(item) + ' ' + localizedDesc(item) + ' ' + (item.keywords || '')).toLowerCase();
      const needle = q.toLowerCase();
      if (!t.includes(needle)) return 0;
      let s = 1;
      if (localizedTitle(item).toLowerCase().includes(needle)) s += 5;
      if (localizedTitle(item).toLowerCase().startsWith(needle)) s += 5;
      return s;
    }

    function search(q) {
      return SEARCH_INDEX
        .filter(i => activeFilter === 'all' || i.type === activeFilter)
        .map(i => ({ i, s: score(i, q) }))
        .filter(x => x.s > 0)
        .sort((a, b) => b.s - a.s)
        .map(x => x.i);
    }

    function iconSvg() {
      return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>';
    }

    function renderSuggestions(q) {
      const matches = search(q).slice(0, 7);
      suggestIndex = -1;
      if (!matches.length) {
        suggest.innerHTML = '<div class="suggest-empty">' + escapeHtml(getLang().srNoResults) + '</div>';
      } else {
        suggest.innerHTML = matches.map((m, idx) =>
          '<a class="suggest-item" role="option" data-idx="' + idx + '" href="' + m.url + '">' +
          '<span class="suggest-icon">' + iconSvg() + '</span>' +
          '<span class="suggest-text">' +
          '<span class="suggest-title">' + highlight(localizedTitle(m), q) + '</span>' +
          '<span class="suggest-sub">' + highlight(localizedDesc(m), q) + '</span>' +
          '</span>' +
          '<span class="suggest-tag">' + escapeHtml(tagLabel(m.type)) + '</span>' +
          '</a>'
        ).join('');
      }
      suggest.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    }

    function renderResults(q) {
      if (!q) { results.innerHTML = ''; return; }
      const matches = search(q);
      if (!matches.length) {
        results.innerHTML = '<div class="suggest-empty" style="grid-column:1/-1;">' + escapeHtml(getLang().srNoResults) + '</div>';
        return;
      }
      results.innerHTML = matches.map(m =>
        '<a class="result-card" href="' + m.url + '">' +
        '<span class="result-tag">' + escapeHtml(tagLabel(m.type)) + '</span>' +
        '<h3 class="result-title">' + highlight(localizedTitle(m), q) + '</h3>' +
        '<p class="result-desc">' + highlight(localizedDesc(m), q) + '</p>' +
        '<span class="result-link">' + escapeHtml(getLang().srOpen) + ' →</span>' +
        '</a>'
      ).join('');
    }

    function closeSuggest() {
      suggest.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      suggestIndex = -1;
      Array.from(suggest.querySelectorAll('.suggest-item')).forEach(el => el.classList.remove('is-active'));
    }

    function setActive(idx) {
      const items = suggest.querySelectorAll('.suggest-item');
      if (!items.length) return;
      suggestIndex = (idx + items.length) % items.length;
      items.forEach((el, i) => el.classList.toggle('is-active', i === suggestIndex));
      items[suggestIndex].scrollIntoView({ block: 'nearest' });
    }

    let debounceId;
    input.addEventListener('input', () => {
      const q = input.value.trim();
      clearBtn.hidden = !q;
      clearTimeout(debounceId);
      debounceId = setTimeout(() => {
        if (!q) { closeSuggest(); results.innerHTML = ''; return; }
        renderSuggestions(q);
        renderResults(q);
      }, 90);
    });

    input.addEventListener('focus', () => {
      const q = input.value.trim();
      if (q) renderSuggestions(q);
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); if (suggest.hidden) renderSuggestions(input.value.trim()); setActive(suggestIndex + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(suggestIndex - 1); }
      else if (e.key === 'Enter') {
        const items = suggest.querySelectorAll('.suggest-item');
        if (suggestIndex >= 0 && items[suggestIndex]) {
          e.preventDefault();
          window.location.href = items[suggestIndex].getAttribute('href');
        }
      } else if (e.key === 'Escape') {
        closeSuggest();
        input.blur();
      }
    });

    clearBtn.addEventListener('click', () => {
      input.value = '';
      clearBtn.hidden = true;
      results.innerHTML = '';
      closeSuggest();
      input.focus();
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-shell')) closeSuggest();
    });

    filters.forEach(btn => {
      btn.addEventListener('click', () => {
        filters.forEach(b => { b.classList.remove('is-active'); b.setAttribute('aria-selected', 'false'); });
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
        activeFilter = btn.getAttribute('data-filter') || 'all';
        const q = input.value.trim();
        if (q) { renderSuggestions(q); renderResults(q); }
      });
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        input.focus();
        input.select();
      }
    });
  }
})();

/* ============================================================
   Security: CSP-safe event handlers
   ------------------------------------------------------------
   These replace the inline onclick/onsubmit attributes that used
   to live in the HTML. Removing inline handlers lets us run a
   strict Content-Security-Policy (script-src 'self' …) with NO
   'unsafe-inline', which is a strong defense against XSS.
   ============================================================ */
(function () {
  // ---- Password show/hide toggle (was inline onclick) ----
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.auth-pass-toggle[data-toggle]') : null;
    if (!btn) return;
    var input = document.getElementById(btn.getAttribute('data-toggle'));
    if (input) input.type = input.type === 'password' ? 'text' : 'password';
  });

  // ---- Stop the homepage search form from reloading the page ----
  document.addEventListener('submit', function (e) {
    if (e.target && e.target.classList && e.target.classList.contains('search-shell')) {
      e.preventDefault();
    }
  });

  // ---- Contact form: validate + sanitize, then open the mail client ----
  var cf = document.getElementById('contactForm');
  if (cf) {
    var lang = function () { return document.documentElement.lang || 'so'; };
    var t = function (map) { return map[lang()] || map.en; };
    var val = function (id) { var el = document.getElementById(id); return el ? el.value : ''; };
    // Collapse newlines (header-injection safety) and cap length.
    var clean = function (s, max) { return String(s || '').replace(/[\r\n]+/g, ' ').trim().slice(0, max || 200); };
    var isEmail = function (x) { x = String(x || '').trim(); return x.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x); };

    cf.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = document.getElementById('contactMsg');
      var name = clean(val('cfName'), 80);
      var email = String(val('cfEmail') || '').trim();
      var subject = clean(val('cfSubject'), 120);
      var body = String(val('cfMessage') || '').trim().slice(0, 3000);

      if (!name || !isEmail(email) || !body) {
        if (msg) {
          msg.classList.add('is-error');
          msg.textContent = t({
            so: 'Fadlan buuxi magaca, iimayl sax ah, iyo farriinta.',
            en: 'Please fill in your name, a valid email, and a message.',
            ar: 'يرجى إدخال الاسم وبريد صحيح ورسالة.',
            sw: 'Tafadhali jaza jina, barua pepe sahihi, na ujumbe.'
          });
        }
        return;
      }

      var to = cf.getAttribute('data-mailto') || '';
      var mailBody = 'Magaca/Name: ' + name + '\r\nIimaylka/Email: ' + email + '\r\n\r\n' + body;
      var href = 'mailto:' + to +
        '?subject=' + encodeURIComponent(subject || ('Beylood — ' + name)) +
        '&body=' + encodeURIComponent(mailBody);

      if (msg) {
        msg.classList.remove('is-error');
        msg.textContent = t({
          so: 'Waxaa la furayaa email-kaaga si farriinta loo diro…',
          en: 'Opening your email app to send…',
          ar: 'يتم فتح تطبيق البريد لإرسال رسالتك…',
          sw: 'Inafungua programu yako ya barua pepe…'
        });
      }
      window.location.href = href;
    });
  }
})();

/* ============================================================
   Beylood — Global site search (self-contained, CSP-safe)
   ------------------------------------------------------------
   • Injects a search icon into every page's header (.nav-right)
   • Opens a command-palette style overlay with live results
   • Builds its index at runtime from articles.html + news.html
     (so it always covers every article — no manual list)
   • 4 languages · keyboard (Ctrl/Cmd+K, Esc, ↑ ↓, Enter)
   ============================================================ */
(function () {
  'use strict';
  if (window.__bylSearch) return; window.__bylSearch = true;

  var LANGS = ['so', 'en', 'ar', 'sw'];
  function lang() { return (document.documentElement.lang || 'so').slice(0, 2); }
  var UI = {
    ph:    { so: 'Raadi maqaallo, dalagyo, qalab…', en: 'Search articles, crops, tools…', ar: 'ابحث عن مقالات، محاصيل، أدوات…', sw: 'Tafuta makala, mazao, zana…' },
    title: { so: 'Raadin', en: 'Search', ar: 'بحث', sw: 'Tafuta' },
    empty: { so: 'Wax lama helin', en: 'No results found', ar: 'لا توجد نتائج', sw: 'Hakuna matokeo' },
    hint:  { so: 'Qor magac dalag ama su\'aal si aad u raadiso.', en: 'Type a crop name or question to search.', ar: 'اكتب اسم محصول أو سؤالاً للبحث.', sw: 'Andika jina la zao au swali kutafuta.' },
    lbl:   { so: 'Raadin', en: 'Search', ar: 'بحث', sw: 'Tafuta' }
  };
  function t(o) { return o[lang()] || o.so; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]); }); }

  var STATIC = [
    { url: 'articles.html',    cat: 'Maqaallo', title: { so: 'Dhammaan Maqaallada', en: 'All Articles', ar: 'جميع المقالات', sw: 'Makala Zote' } },
    { url: 'categories.html',  cat: 'Qaybo',    title: { so: 'Qaybaha', en: 'Categories', ar: 'الفئات', sw: 'Kategoria' } },
    { url: 'news.html',        cat: 'Warar',    title: { so: 'Wararka', en: 'News', ar: 'الأخبار', sw: 'Habari' } },
    { url: 'calendar.html',    cat: 'Qalab',    title: { so: 'Jadwalka Beeritaanka', en: 'Crop Calendar', ar: 'تقويم الزراعة', sw: 'Kalenda ya Kilimo' } },
    { url: 'beertayda.html',   cat: 'Qalab',    title: { so: 'Beertayda', en: 'My Farm', ar: 'مزرعتي', sw: 'Shamba Langu' } },
    { url: 'calculators.html', cat: 'Qalab',    title: { so: 'Xisaabiyaha Beeraha', en: 'Farm Calculators', ar: 'حاسبات المزرعة', sw: 'Vikokotoo' } },
    { url: 'qaamuus.html',     cat: 'Qalab',    title: { so: 'Qaamuuska Erayada Beeraha', en: 'Agricultural Glossary', ar: 'معجم المصطلحات الزراعية', sw: 'Kamusi ya Istilahi za Kilimo' } },
    { url: 'dhirta.html',      cat: 'Qalab',    title: { so: 'Dhirta: Asalka iyo Qaab-dhismeedka', en: 'Plants: Origins & Anatomy', ar: 'النباتات: الأصل والتشريح', sw: 'Mimea: Asili na Muundo' } },
    { url: 'plant-science.html', cat: 'Dhirta', title: { so: 'Cilmiga Dhirta', en: 'Plant Science', ar: 'علم النبات', sw: 'Sayansi ya Mimea' } },
    { url: 'plant-anatomy.html', cat: 'Dhirta', title: { so: 'Qaab-dhismeedka Geedka', en: 'Plant Anatomy', ar: 'تشريح النبات', sw: 'Anatomia ya Mimea' } },
    { url: 'plant-taxonomy.html', cat: 'Dhirta', title: { so: 'Kala-soocidda Dhirta', en: 'Plant Taxonomy', ar: 'تصنيف النباتات', sw: 'Uainishaji wa Mimea' } },
    { url: 'fruits.html', cat: 'Dhirta', title: { so: 'Maktabadda Midhaha', en: 'Fruit Library', ar: 'مكتبة الفواكه', sw: 'Maktaba ya Matunda' } },
    { url: 'vegetables.html', cat: 'Dhirta', title: { so: 'Maktabadda Khudaarta', en: 'Vegetable Library', ar: 'مكتبة الخضروات', sw: 'Maktaba ya Mboga' } },
    { url: 'cereals.html', cat: 'Dhirta', title: { so: 'Hadhuudh (Cereals)', en: 'Cereals', ar: 'الحبوب', sw: 'Nafaka' } },
    { url: 'fruit-mango.html', cat: 'Dhirta', title: { so: 'Cambe — Xog', en: 'Mango — Profile', ar: 'المانجو — ملف', sw: 'Embe — Wasifu' } },
    { url: 'fruit-banana.html', cat: 'Dhirta', title: { so: 'Moos — Xog', en: 'Banana — Profile', ar: 'الموز — ملف', sw: 'Ndizi — Wasifu' } },
    { url: 'fruit-orange.html', cat: 'Dhirta', title: { so: 'Oraanji — Xog', en: 'Orange — Profile', ar: 'البرتقال — ملف', sw: 'Chungwa — Wasifu' } },
    { url: 'fruit-avocado.html', cat: 'Dhirta', title: { so: 'Afakaado — Xog', en: 'Avocado — Profile', ar: 'الأفوكادو — ملف', sw: 'Parachichi — Wasifu' } },
    { url: 'fruit-papaya.html', cat: 'Dhirta', title: { so: 'Babaay — Xog', en: 'Papaya — Profile', ar: 'البابايا — ملف', sw: 'Papai — Wasifu' } },
    { url: 'veg-tomato.html', cat: 'Dhirta', title: { so: 'Yaanyo — Xog', en: 'Tomato — Profile', ar: 'الطماطم — ملف', sw: 'Nyanya — Wasifu' } },
    { url: 'veg-onion.html', cat: 'Dhirta', title: { so: 'Basal — Xog', en: 'Onion — Profile', ar: 'البصل — ملف', sw: 'Kitunguu — Wasifu' } },
    { url: 'veg-cabbage.html', cat: 'Dhirta', title: { so: 'Kaabash — Xog', en: 'Cabbage — Profile', ar: 'الملفوف — ملف', sw: 'Kabichi — Wasifu' } },
    { url: 'veg-cucumber.html', cat: 'Dhirta', title: { so: 'Qajaar — Xog', en: 'Cucumber — Profile', ar: 'الخيار — ملف', sw: 'Tango — Wasifu' } },
    { url: 'veg-pepper.html', cat: 'Dhirta', title: { so: 'Basbaas — Xog', en: 'Pepper — Profile', ar: 'الفلفل — ملف', sw: 'Pilipili — Wasifu' } },
    { url: 'weather.html',     cat: 'Qalab',    title: { so: 'Cimilada', en: 'Weather', ar: 'الطقس', sw: 'Hali ya Hewa' } },
    { url: 'ask.html',         cat: 'Caawiye', title: { so: 'Waydii Caawiyaha Beylood', en: 'Ask the Beylood Assistant', ar: 'اسأل مساعد بيلود', sw: 'Uliza Msaidizi wa Beylood' } },
    { url: 'faq.html',         cat: 'FAQ',      title: { so: 'Su\'aalo badanaa la isweydiiyo', en: 'FAQ', ar: 'الأسئلة الشائعة', sw: 'Maswali' } }
  ];

  var INDEX = null, indexPromise = null;

  function parseCards(html) {
    var out = [];
    try {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      doc.querySelectorAll('a.card-article').forEach(function (a) {
        var url = a.getAttribute('href'); if (!url) return;
        var h = a.querySelector('h3'); if (!h) return;
        var title = {};
        h.querySelectorAll('[data-lang]').forEach(function (sp) {
          var l = sp.getAttribute('data-lang');
          if (LANGS.indexOf(l) >= 0) title[l] = (sp.textContent || '').trim();
        });
        if (!title.so) title.so = (h.textContent || '').trim();
        // Category from the pill's own label span (pills can wrap other nodes, so
        // read just the first data-lang span rather than the pill's full text).
        var pill = a.querySelector('.pill'), cat = '';
        if (pill) {
          var cspan = pill.querySelector('[data-lang]');
          cat = (cspan ? cspan.textContent : pill.textContent || '').trim().slice(0, 28);
        }
        out.push({ url: url, title: title, cat: cat });
      });
    } catch (e) {}
    return out;
  }

  function buildIndex() {
    if (indexPromise) return indexPromise;
    indexPromise = Promise.all([
      fetch('articles.html').then(function (r) { return r.text(); }).catch(function () { return ''; }),
      fetch('news.html').then(function (r) { return r.text(); }).catch(function () { return ''; })
    ]).then(function (res) {
      var items = STATIC.slice();
      var seen = {}; STATIC.forEach(function (s) { seen[s.url] = 1; });
      parseCards(res[0]).concat(parseCards(res[1])).forEach(function (it) {
        if (seen[it.url]) return; seen[it.url] = 1; items.push(it);
      });
      INDEX = items;
      return items;
    });
    return indexPromise;
  }

  function titleOf(it) { return it.title[lang()] || it.title.so || it.url; }
  function haystack(it) { return (LANGS.map(function (l) { return it.title[l] || ''; }).join(' ') + ' ' + (it.cat || '') + ' ' + it.url).toLowerCase(); }

  function runSearch(q) {
    if (!INDEX) return [];
    var n = q.toLowerCase();
    return INDEX.map(function (it) {
      if (haystack(it).indexOf(n) < 0) return null;
      var s = 1, tl = titleOf(it).toLowerCase();
      if (tl.indexOf(n) >= 0) s += 5;
      if (tl.indexOf(n) === 0) s += 5;
      return { it: it, s: s };
    }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).map(function (x) { return x.it; });
  }

  function highlight(text, q) {
    var safe = esc(text); if (!q) return safe;
    try {
      var re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
      return safe.replace(re, '<mark class="byls-hl">$1</mark>');
    } catch (e) { return safe; }
  }

  var CSS = '' +
    '.byls-icon-btn{display:inline-flex;align-items:center;justify-content:center}' +
    '.byls-trigger svg{width:17px;height:17px;display:block;stroke:currentColor}' +
    '.byls-ov{position:fixed;inset:0;z-index:100002;display:flex;align-items:flex-start;justify-content:center;padding:72px 16px 16px;background:rgba(11,19,32,.55);opacity:0;transition:opacity .22s;font-family:inherit}' +
    '.byls-ov.show{opacity:1}' +
    '.byls-panel{width:100%;max-width:600px;max-height:80vh;display:flex;flex-direction:column;background:#fff;border-radius:18px;box-shadow:0 30px 70px rgba(11,19,32,.42);overflow:hidden;transform:translateY(-16px);transition:transform .24s cubic-bezier(.2,.8,.2,1)}' +
    '.byls-ov.show .byls-panel{transform:translateY(0)}' +
    '.byls-top{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid #EEF1F5}' +
    '.byls-top svg{width:20px;height:20px;color:#0F3F7E;flex:0 0 auto}' +
    '.byls-input{flex:1 1 auto;border:0;outline:0;font:inherit;font-size:16px;background:transparent;color:#0F3F7E}' +
    '.byls-esc{flex:0 0 auto;border:1px solid #E5E7EB;border-radius:7px;background:#F9FAFB;color:#6B7280;font-size:11px;font-weight:700;padding:3px 7px;cursor:pointer}' +
    '.byls-list{overflow-y:auto;padding:8px}' +
    '.byls-item{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:12px;text-decoration:none;color:#1F2937;cursor:pointer}' +
    '.byls-item.is-active,.byls-item:hover{background:#F4F8FF}' +
    '.byls-ic{width:34px;height:34px;border-radius:9px;background:#EAF1FB;color:#0F3F7E;display:flex;align-items:center;justify-content:center;flex:0 0 auto}' +
    '.byls-ic svg{width:17px;height:17px}' +
    '.byls-tx{flex:1 1 auto;min-width:0}' +
    '.byls-tt{display:block;font-size:14.5px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.byls-cat{display:block;font-size:12px;color:#6B7280}' +
    '.byls-hl{background:#FDE9A8;color:inherit;border-radius:3px;padding:0 1px}' +
    '.byls-msg{padding:26px 16px;text-align:center;color:#6B7280;font-size:14px}' +
    'html[dir="rtl"] .byls-item{text-align:right}' +
    'html[data-theme="dark"] .byls-panel{background:#111827}' +
    'html[data-theme="dark"] .byls-top{border-color:#243040}' +
    'html[data-theme="dark"] .byls-input{color:#e5edf7}' +
    'html[data-theme="dark"] .byls-item{color:#e5edf7}' +
    'html[data-theme="dark"] .byls-item.is-active,html[data-theme="dark"] .byls-item:hover{background:#0f1623}' +
    'html[data-theme="dark"] .byls-ic{background:#0f2038;color:#9db8e0}' +
    'html[data-theme="dark"] .byls-esc{background:#0f1623;border-color:#243040}';

  function injectCSS() {
    if (document.getElementById('bylSearchCss')) return;
    var s = document.createElement('style'); s.id = 'bylSearchCss'; s.textContent = CSS; document.head.appendChild(s);
  }

  var SEARCH_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>';
  var DOC_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>';

  var ov = null, input = null, list = null, active = -1, current = [];

  function render(q) {
    var matches = q ? runSearch(q) : [];
    current = matches; active = -1;
    if (!q) { list.innerHTML = '<div class="byls-msg">' + esc(t(UI.hint)) + '</div>'; return; }
    if (!matches.length) { list.innerHTML = '<div class="byls-msg">' + esc(t(UI.empty)) + '</div>'; return; }
    list.innerHTML = matches.slice(0, 40).map(function (it, i) {
      return '<a class="byls-item" data-i="' + i + '" href="' + esc(it.url) + '">' +
        '<span class="byls-ic">' + DOC_SVG + '</span>' +
        '<span class="byls-tx"><span class="byls-tt">' + highlight(titleOf(it), q) + '</span>' +
        (it.cat ? '<span class="byls-cat">' + esc(it.cat) + '</span>' : '') + '</span></a>';
    }).join('');
  }

  function setActive(i) {
    var items = list.querySelectorAll('.byls-item'); if (!items.length) return;
    active = (i + items.length) % items.length;
    items.forEach(function (el, k) { el.classList.toggle('is-active', k === active); });
    items[active].scrollIntoView({ block: 'nearest' });
  }

  function open() {
    injectCSS();
    if (!ov) {
      ov = document.createElement('div'); ov.className = 'byls-ov'; ov.setAttribute('role', 'dialog');
      ov.innerHTML =
        '<div class="byls-panel">' +
          '<div class="byls-top">' + SEARCH_SVG +
            '<input class="byls-input" type="search" autocomplete="off" spellcheck="false" placeholder="' + esc(t(UI.ph)) + '" aria-label="' + esc(t(UI.lbl)) + '">' +
            '<button type="button" class="byls-esc" aria-label="Close">ESC</button>' +
          '</div><div class="byls-list"></div></div>';
      document.body.appendChild(ov);
      input = ov.querySelector('.byls-input');
      list = ov.querySelector('.byls-list');
      ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
      ov.querySelector('.byls-esc').addEventListener('click', close);
      var deb;
      input.addEventListener('input', function () { clearTimeout(deb); var q = input.value.trim(); deb = setTimeout(function () { render(q); }, 80); });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
        else if (e.key === 'Enter') {
          var items = list.querySelectorAll('.byls-item'); if (!items.length) return;
          var el = items[active >= 0 ? active : 0]; if (el) window.location.href = el.getAttribute('href');
        } else if (e.key === 'Escape') { close(); }
      });
    } else {
      input.placeholder = t(UI.ph);
    }
    document.body.style.overflow = 'hidden';
    ov.style.display = 'flex';
    requestAnimationFrame(function () { ov.classList.add('show'); });
    buildIndex().then(function () { if (input && input.value.trim()) render(input.value.trim()); });
    render(input.value.trim());
    setTimeout(function () { input && input.focus(); }, 60);
  }
  function close() {
    if (!ov) return;
    ov.classList.remove('show');
    document.body.style.overflow = '';
    setTimeout(function () { if (ov) ov.style.display = 'none'; }, 240);
  }

  function injectIcon() {
    var right = document.querySelector('.topbar .tb-tools') || document.querySelector('.nav-right'); if (!right) return;
    if (document.querySelector('.byls-trigger')) return;
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'lang-btn byls-trigger byls-icon-btn';
    btn.setAttribute('aria-label', t(UI.lbl)); btn.title = t(UI.lbl);
    btn.innerHTML = SEARCH_SVG;
    var themeBtn = document.getElementById('themeBtn');
    if (themeBtn && themeBtn.parentNode === right) right.insertBefore(btn, themeBtn); else right.insertBefore(btn, right.firstChild);
    btn.addEventListener('click', open);
    // Build the search index only when the visitor shows intent to search
    // (hover / focus / touch), not on every page load — saves ~120 KB of data per page.
    var warm = function () { buildIndex(); };
    ['pointerenter', 'focus', 'touchstart'].forEach(function (ev) {
      btn.addEventListener(ev, warm, { once: true, passive: true });
    });
  }

  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); }
  });

  if (document.readyState !== 'loading') injectIcon();
  else document.addEventListener('DOMContentLoaded', injectIcon);
})();

/* ---------- Small page helpers (kept here so the CSP needs no inline code) ---------- */
(function () {
  function init() {
    // FAQ accordion (faq.html): open / close an answer
    document.querySelectorAll('.faq-item > .faq-q').forEach(function (b) {
      if (b.dataset.faqReady) return; b.dataset.faqReady = '1';
      b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', function () {
        var open = b.closest('.faq-item').classList.toggle('open');
        b.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    });
    // "Reload" buttons (dashboard / profile slow-connection notice)
    document.querySelectorAll('[data-reload]').forEach(function (b) {
      if (b.dataset.reloadReady) return; b.dataset.reloadReady = '1';
      b.addEventListener('click', function () { location.reload(); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ---------- Back button (←) on every page except the homepage ----------
   Uses the browser history when the visitor came from another Beylood page;
   otherwise goes to the page's natural parent (category / news / home).
   Important for the installed app, which has no browser back button. */
(function () {
  function init() {
    var file = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    if (file === '' || file === 'index.html') return;
    var nav = document.querySelector('.site-header .nav');
    var logo = nav && nav.querySelector('.logo');
    if (!nav || !logo || nav.querySelector('.back-btn')) return;
    // Group the arrow with the logo so the header's space-between layout keeps them together
    var start = document.createElement('div');
    start.className = 'nav-start';
    nav.insertBefore(start, logo);
    start.appendChild(logo);

    var LBL = { so: 'Dib u noqo', en: 'Go back', ar: 'رجوع', sw: 'Rudi nyuma' };
    function lang() { return (document.documentElement.lang || 'so').slice(0, 2); }
    function fallback() {
      var a = document.querySelector('.article-back');
      if (a && a.getAttribute('href')) return a.getAttribute('href');
      if (/^news-\d+\.html$/.test(file)) return 'news.html';
      if (/^(article|pest|disease)-/.test(file)) return 'articles.html';
      if (/^category-/.test(file)) return 'categories.html';
      return 'index.html';
    }
    function cameFromSite() {
      try { return !!document.referrer && new URL(document.referrer).origin === location.origin && history.length > 1; }
      catch (e) { return false; }
    }

    var btn = document.createElement('a');
    btn.className = 'back-btn';
    btn.href = fallback();
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>';
    function label() { var t = LBL[lang()] || LBL.so; btn.setAttribute('aria-label', t); btn.title = t; }
    label();
    btn.addEventListener('click', function (e) {
      if (cameFromSite()) { e.preventDefault(); history.back(); }
    });
    start.insertBefore(btn, logo);
    new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ---------- "Ma ku caawisay?" 👍👎 feedback at the end of every article ----------
   One vote per page (saved in localStorage). The vote is sent to Google Analytics
   as the event "article_feedback" (vote = up / down) — see GA4 → Reports → Events. */
(function () {
  var KEY = 'beylood_feedback_v1';
  var L4 = ['so', 'en', 'ar', 'sw'];
  function lang() { var l = (document.documentElement.lang || 'so').slice(0, 2); return L4.indexOf(l) < 0 ? 'so' : l; }
  function sp(t) {
    var cur = lang();
    return L4.map(function (l, i) { return '<span data-lang="' + l + '"' + (l === cur ? '' : ' hidden') + '>' + t[i] + '</span>'; }).join('');
  }
  function read() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  function save(m) { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {} }
  var UP = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z"/></svg>';
  var DOWN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 14V2"/><path d="M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z"/></svg>';

  function init() {
    var body = document.querySelector('.article-page .article-body');
    if (!body || document.querySelector('.fb-box')) return;
    var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    var box = document.createElement('section');
    box.className = 'fb-box';
    box.setAttribute('aria-live', 'polite');
    box.innerHTML =
      '<div class="fb-ask">' +
        '<p class="fb-q">' + sp(['Maqaalkani ma ku caawiyay?', 'Was this article helpful?', 'هل كان هذا المقال مفيداً؟', 'Je, makala hii imekusaidia?']) + '</p>' +
        '<div class="fb-btns">' +
          '<button type="button" class="fb-btn" data-v="up">' + UP + sp(['Haa', 'Yes', 'نعم', 'Ndiyo']) + '</button>' +
          '<button type="button" class="fb-btn" data-v="down">' + DOWN + sp(['Maya', 'No', 'لا', 'Hapana']) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="fb-done fb-done-up" hidden>' + UP + '<p>' + sp(['Mahadsanid! Jawaabtaadu waxay naga caawinaysaa inaan wanaajinno Beylood.', 'Thank you! Your feedback helps us improve Beylood.', 'شكراً لك! ملاحظتك تساعدنا على تحسين بيلود.', 'Asante! Maoni yako yanatusaidia kuboresha Beylood.']) + '</p></div>' +
      '<div class="fb-done fb-done-down" hidden>' + DOWN + '<p>' +
        sp(['Mahadsanid. Maxaa ka maqnaa? <a href="contact.html">Noo sheeg</a> ama <a href="ask.html">waydii Caawiyaha Beylood</a>.',
            'Thank you. What was missing? <a href="contact.html">Tell us</a> or <a href="ask.html">ask the Beylood Assistant</a>.',
            'شكراً لك. ما الذي كان ناقصاً؟ <a href="contact.html">أخبرنا</a> أو <a href="ask.html">اسأل مساعد بيلود</a>.',
            'Asante. Nini kilikosekana? <a href="contact.html">Tuambie</a> au <a href="ask.html">uliza Msaidizi wa Beylood</a>.']) +
      '</p></div>';
    body.parentNode.insertBefore(box, body.nextSibling);

    function show(v) {
      box.querySelector('.fb-ask').hidden = true;
      box.querySelector('.fb-done-up').hidden = v !== 'up';
      box.querySelector('.fb-done-down').hidden = v !== 'down';
      box.classList.add('is-done');
    }
    var votes = read();
    if (votes[page]) show(votes[page]);
    box.querySelectorAll('.fb-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-v');
        var m = read(); m[page] = v; save(m);
        try { if (typeof window.beyTrack === 'function') window.beyTrack('article_feedback', { vote: v, page_path: '/' + page, language: lang() }); } catch (e) {}
        show(v);
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* ---------- Article reading tools: table of contents (Tusmada) + reading progress ----------
   Built from the article's own <h2> headings (all 4 languages are cloned, so the
   language switcher keeps working). Only on articles with 4+ sections. */
(function () {
  var L4 = ['so', 'en', 'ar', 'sw'];
  function lang() { var l = (document.documentElement.lang || 'so').slice(0, 2); return L4.indexOf(l) < 0 ? 'so' : l; }
  function sp(t) { var c = lang(); return L4.map(function (l, i) { return '<span data-lang="' + l + '"' + (l === c ? '' : ' hidden') + '>' + t[i] + '</span>'; }).join(''); }

  function init() {
    var body = document.querySelector('.article-page .article-body');
    if (!body) return;

    /* Reading progress bar */
    if (!document.querySelector('.read-progress')) {
      var bar = document.createElement('div');
      bar.className = 'read-progress'; bar.setAttribute('aria-hidden', 'true');
      bar.innerHTML = '<span></span>';
      document.body.appendChild(bar);
      var fill = bar.firstChild, ticking = false;
      var update = function () {
        ticking = false;
        var r = body.getBoundingClientRect();
        var total = r.height - window.innerHeight * 0.6;
        var p = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : 0;
        fill.style.transform = 'scaleX(' + p.toFixed(4) + ')';
      };
      window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
      window.addEventListener('resize', update);
      update();
    }

    /* Table of contents */
    if (document.querySelector('.toc')) return;
    var heads = Array.prototype.filter.call(body.querySelectorAll('h2'), function (h) {
      return !h.closest('.fb-box, .toc') && h.textContent.trim();
    });
    if (heads.length < 4) return;
    var items = heads.map(function (h, i) {
      if (!h.id) h.id = 'qayb-' + (i + 1);
      h.classList.add('toc-target');
      var clone = h.cloneNode(true);
      clone.querySelectorAll('[id]').forEach(function (x) { x.removeAttribute('id'); });
      return '<li><a href="#' + h.id + '" data-toc="' + h.id + '">' + clone.innerHTML + '</a></li>';
    }).join('');
    var nav = document.createElement('nav');
    nav.className = 'toc' + (heads.length > 8 ? ' toc-long' : '');
    nav.setAttribute('aria-label', 'Table of contents');
    nav.innerHTML = '<details' + (window.matchMedia && window.matchMedia('(max-width: 640px)').matches ? '' : ' open') + '>' +
      '<summary><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>' +
      '<span class="toc-title">' + sp(['Ku jira maqaalkan', 'In this article', 'محتويات المقال', 'Katika makala hii']) + '</span>' +
      '<span class="toc-count">' + heads.length + '</span></summary>' +
      '<ol>' + items + '</ol></details>';
    var lead = body.querySelector(':scope > .article-lead');
    if (lead) lead.insertAdjacentElement('afterend', nav); else body.insertBefore(nav, body.firstChild);

    nav.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-toc]');
      if (!a) return;
      var t = document.getElementById(a.getAttribute('data-toc'));
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: 'smooth', block: 'start' });
      try { history.replaceState(null, '', '#' + t.id); } catch (err) {}
      if (window.matchMedia && window.matchMedia('(max-width: 640px)').matches) nav.querySelector('details').open = false;
    });

    /* Highlight the section being read */
    if ('IntersectionObserver' in window) {
      var links = {};
      nav.querySelectorAll('a[data-toc]').forEach(function (a) { links[a.getAttribute('data-toc')] = a; });
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          Object.keys(links).forEach(function (k) { links[k].classList.toggle('is-active', k === en.target.id); });
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      heads.forEach(function (h) { io.observe(h); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* Plant Science tabs: on a narrow screen, bring the current tab into view */
(function () {
  var tab = document.querySelector('.ps-tabs .is-active');
  if (!tab) return;
  function show() {
    var bar = tab.parentNode, b = bar.getBoundingClientRect(), t = tab.getBoundingClientRect();
    if (bar.scrollWidth > bar.clientWidth) bar.scrollLeft += t.left - b.left - (b.width - t.width) / 2;
  }
  show();
  new MutationObserver(function () { setTimeout(show, 0); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
