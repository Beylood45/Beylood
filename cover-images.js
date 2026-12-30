/* ============================================================
   Beylood — Auto featured images
   ------------------------------------------------------------
   ALL images live in ONE folder: assets/images/<slug>.jpg
   No subfolders. Drop a JPG named after the slug and it appears.
   If missing, the BEYLOOD branded gradient shows underneath.
   ============================================================ */
(function () {
  var BASE = 'assets/images/';

  // slug → { file: filename without folder, topic: {so,en,ar,sw} }
  var IMAGE_MAP = {
    // ---------- Crops & farming ----------
    'cover-home-garden':              { file: 'home-garden.webp',              topic: { so: "Beer-Guri",        en: "Home Garden",       ar: "حديقة منزلية",       sw: "Bustani ya Nyumbani" } },
    'cover-greenhouse-farming':       { file: '../Greenhouse Farming.webp',    topic: { so: "Greenhouse",       en: "Greenhouse",        ar: "البيوت المحمية",     sw: "Greenhouse" } },
    'cover-vertical-farming':         { file: 'vertical-farming.webp',         topic: { so: "Beerista Taalka",  en: "Vertical Farming",  ar: "الزراعة العمودية",   sw: "Kilimo Wima" } },
    'cover-organic-farming':          { file: 'organic-farming.webp',          topic: { so: "Beerista Dabiici", en: "Organic Farming",   ar: "الزراعة العضوية",    sw: "Kilimo Asili" } },
    'cover-food-security':            { file: 'food-security.webp',            topic: { so: "Amniga Cuntada",   en: "Food Security",     ar: "الأمن الغذائي",     sw: "Usalama wa Chakula" } },
    'cover-precision-agriculture':    { file: '../Precision Agriculture.webp', topic: { so: "Precision Ag",     en: "Precision Ag",      ar: "الزراعة الدقيقة",   sw: "Precision Ag" } },
    'cover-cabbage-farming':          { file: 'cabbage-farming.webp',          topic: { so: "Kaabashka",        en: "Cabbage",           ar: "الملفوف",            sw: "Kabichi" } },
    'cover-banana-farming':           { file: 'banana-farming.webp',           topic: { so: "Mooska",           en: "Bananas",           ar: "الموز",              sw: "Ndizi" } },
    'cover-mango-farming':            { file: 'mango-farming.webp',            topic: { so: "Cambaha",          en: "Mango",             ar: "المانجو",            sw: "Maembe" } },
    'cover-cassava-farming':          { file: 'cassava-farming.webp',          topic: { so: "Cassava",          en: "Cassava",           ar: "الكسافا",            sw: "Mihogo" } },
    'cover-watermelon-farming':       { file: 'watermelon-farming.webp',       topic: { so: "Qaraha",           en: "Watermelon",        ar: "البطيخ",             sw: "Tikiti" } },
    'cover-chili-farming':            { file: 'chili-farming.webp',            topic: { so: "Basbaaska",        en: "Chili",             ar: "الفلفل",             sw: "Pilipili" } },
    'cover-rice-farming':             { file: 'rice-farming.webp',             topic: { so: "Bariiska",         en: "Rice",              ar: "الأرز",              sw: "Mchele" } },
    'cover-onion-farming':            { file: 'onion-farming.webp',            topic: { so: "Basasha",          en: "Onions",            ar: "البصل",              sw: "Vitunguu" } },
    'cover-maize-farming':            { file: 'maize-farming.webp',            topic: { so: "Galleyda",         en: "Maize",             ar: "الذرة",              sw: "Mahindi" } },
    'cover-sorghum-farming':          { file: 'sorghum-farming.svg',          topic: { so: "Masago",           en: "Sorghum",           ar: "الذرة الرفيعة",      sw: "Mtama" } },
    'cover-sesame-farming':           { file: 'sesame-farming.svg',           topic: { so: "Simsim",           en: "Sesame",            ar: "السمسم",             sw: "Ufuta" } },
    'cover-cowpea-farming':           { file: 'cowpea-farming.svg',           topic: { so: "Digir",            en: "Cowpea",            ar: "اللوبيا",            sw: "Kunde" } },
    'cover-date-farming':             { file: 'date-farming.svg',             topic: { so: "Timir",            en: "Dates",             ar: "التمر",              sw: "Tende" } },
    'cover-potato-farming':           { file: 'potato-farming.svg',           topic: { so: "Baradho",          en: "Potato",            ar: "البطاطس",            sw: "Viazi" } },
    'cover-ipm':                      { file: 'ipm.svg',                      topic: { so: "IPM",              en: "IPM",               ar: "IPM",                sw: "IPM" } },
    'cover-post-harvest':             { file: 'post-harvest.svg',             topic: { so: "Kayd",             en: "Post-Harvest",      ar: "ما بعد الحصاد",      sw: "Baada ya Mavuno" } },
    'cover-weed-management':          { file: 'weed-management.svg',          topic: { so: "Haramaha",         en: "Weed Control",      ar: "مكافحة الأعشاب",     sw: "Magugu" } },
    'cover-gap-guide':                { file: 'gap-guide.svg',                topic: { so: "GAP",              en: "GAP Guide",         ar: "دليل GAP",           sw: "Mwongozo GAP" } },
    'cover-gap-worker-safety':        { file: 'gap-worker-safety.svg',        topic: { so: "Badbaado",         en: "Worker Safety",     ar: "سلامة العمال",       sw: "Usalama" } },
    'cover-gap-agrochemicals':        { file: 'gap-agrochemicals.svg',        topic: { so: "Kiimiko",          en: "Agrochemicals",     ar: "الكيماويات",         sw: "Kemikali" } },
    'cover-gap-water':                { file: 'gap-water.svg',                topic: { so: "Biyaha",           en: "Water",             ar: "المياه",             sw: "Maji" } },
    'cover-gap-fertilizer':           { file: 'gap-fertilizer.svg',           topic: { so: "Bacrin",           en: "Fertilizer",        ar: "التسميد",            sw: "Mbolea" } },
    'cover-gap-land':                 { file: 'gap-land.svg',                 topic: { so: "Dhulka",           en: "Land & Soil",       ar: "الأرض والتربة",      sw: "Ardhi" } },
    'cover-gap-records':              { file: 'gap-records.svg',              topic: { so: "Diiwaan",          en: "Records",           ar: "السجلات",            sw: "Kumbukumbu" } },
    'cover-tomato-farming':           { file: 'tomato-farming.webp',           topic: { so: "Yaanyada",         en: "Tomato",            ar: "الطماطم",            sw: "Nyanya" } },
    'cover-tomato':                   { file: 'tomato-farming.webp',           topic: { so: "Yaanyada",         en: "Tomato",            ar: "الطماطم",            sw: "Nyanya" } },
    'cover-preventing-tomato-diseases':{ file: 'preventing-tomato-diseases.webp', topic: { so: "Cudur ka hortag", en: "Tomato disease prevention", ar: "وقاية الطماطم", sw: "Kuzuia magonjwa" } },
    'cover-farm-lessons':             { file: 'farm-lessons.webp',             topic: { so: "Beerista",         en: "Farming",           ar: "الزراعة",            sw: "Kilimo" } },
    'cover-10-lessons-farmers':       { file: '10-lessons-farmers.webp',       topic: { so: "10 Cashar",        en: "10 Lessons",        ar: "10 دروس",            sw: "Masomo 10" } },
    'cover-1':                        { file: 'maize-farming.webp',            topic: { so: "Galleyda",         en: "Maize",             ar: "الذرة",              sw: "Mahindi" } },
    'cover-2':                        { file: 'rice-farming.webp',             topic: { so: "Bariiska",         en: "Rice",              ar: "الأرز",              sw: "Mchele" } },

    // ---------- Pests ----------
    'cover-aphids':                   { file: 'aphids.svg',                   topic: { so: "Aphids",           en: "Aphids",            ar: "حشرات المن",         sw: "Vidukari" } },
    'cover-whiteflies':               { file: 'whiteflies.webp',               topic: { so: "Duqsiyaha Caddaan",en: "Whiteflies",        ar: "الذبابة البيضاء",    sw: "Inzi weupe" } },
    'cover-fall-armyworm':            { file: 'fall-armyworm.webp',            topic: { so: "Diirka Galleyda",  en: "Fall Armyworm",     ar: "دودة الذرة",         sw: "Viwavi" } },
    'cover-desert-locust':            { file: 'desert-locust.svg', topic: { so: "Ayaxa Saxaraha", en: "Desert Locust", ar: "الجراد الصحراوي", sw: "Nzige wa Jangwani" } },
    'cover-tuta-absoluta':            { file: 'tuta-absoluta.svg', topic: { so: "Diirka Caleemaha Yaanyada", en: "Tuta Absoluta", ar: "توتا أبسولوتا", sw: "Mchimba Majani ya Nyanya" } },
    'cover-fruit-fly':                { file: 'fruit-fly.svg', topic: { so: "Duqsiga Midhaha", en: "Fruit Flies", ar: "ذباب الفاكهة", sw: "Inzi wa Matunda" } },
    'cover-striga':                   { file: 'striga.svg', topic: { so: "Haramaha Striga", en: "Striga (Witchweed)", ar: "الستريغا", sw: "Kiduha" } },
    'cover-bacterial-wilt':           { file: 'bacterial-wilt.svg', topic: { so: "Engegga Bakteeriyada", en: "Bacterial Wilt", ar: "الذبول البكتيري", sw: "Mnyauko Bakteria" } },
    'cover-ppr':                      { file: 'ppr.svg', topic: { so: "Daacuunka Adhiga (PPR)", en: "PPR (Goat Plague)", ar: "طاعون المجترات الصغيرة", sw: "Sotoka ya Mbuzi na Kondoo" } },
    'cover-rift-valley-fever':        { file: 'rift-valley-fever.svg', topic: { so: "Qandhada Rift Valley", en: "Rift Valley Fever", ar: "حمى الوادي المتصدع", sw: "Homa ya Bonde la Ufa" } },

    // ---------- Diseases ----------
    'cover-early-blight':             { file: 'early-blight.webp',             topic: { so: "Caleemo Cudur",    en: "Early Blight",      ar: "اللفحة المبكرة",    sw: "Baka Mapema" } },
    'cover-late-blight':              { file: 'late-blight.webp',              topic: { so: "Baradho Cudur",    en: "Late Blight",       ar: "اللفحة المتأخرة",   sw: "Baka" } },
    'cover-powdery-mildew':           { file: 'powdery-mildew.webp',           topic: { so: "Fangaska Cad",     en: "Powdery Mildew",    ar: "البياض الدقيقي",     sw: "Ukungu" } },
    'cover-root-rot':                 { file: 'root-rot.webp',                 topic: { so: "Xididada Qudhuntay",en: "Root Rot",         ar: "تعفن الجذور",        sw: "Mizizi kuoza" } },

    // ---------- Irrigation ----------
    'cover-drip-irrigation':          { file: 'drip-irrigation.webp',          topic: { so: "Drip",             en: "Drip Irrigation",   ar: "الري بالتنقيط",     sw: "Drip" } },
    'cover-rainwater-harvesting':     { file: 'rainwater-harvesting.webp',     topic: { so: "Biyaha Roobka",    en: "Rainwater",         ar: "مياه الأمطار",       sw: "Maji ya mvua" } },
    'cover-irrigation-scheduling':    { file: 'irrigation-scheduling.webp',    topic: { so: "Jadwal Waraab",    en: "Irrigation Sched",  ar: "جدولة الري",         sw: "Ratiba" } },
    'cover-sprinkler-irrigation':     { file: 'sprinkler-irrigation.svg',     topic: { so: "Sprinkler",        en: "Sprinkler",         ar: "الرش",               sw: "Sprinkler" } },
    'cover-furrow-irrigation':        { file: 'furrow-irrigation.svg',        topic: { so: "Saraar",           en: "Furrows",           ar: "الأخاديد",           sw: "Mifereji" } },
    'cover-greenhouse-irrigation':    { file: 'greenhouse-irrigation.svg',    topic: { so: "Greenhouse",       en: "Greenhouse",        ar: "بيوت محمية",         sw: "Greenhouse" } },
    'cover-water-pumps':              { file: 'water-pumps.svg',              topic: { so: "Mootooyin Biyo",   en: "Water Pumps",       ar: "مضخات",              sw: "Pampu" } },
    'cover-mulching-water':           { file: 'mulching-water.svg',           topic: { so: "Mulching",         en: "Mulching",          ar: "التغطية",            sw: "Matandazo" } },
    'cover-boreholes-wells':          { file: 'boreholes-wells.svg',          topic: { so: "Ceelaal",          en: "Wells",             ar: "الآبار",             sw: "Visima" } },
    'cover-fertigation':              { file: 'fertigation.svg',              topic: { so: "Fertigation",      en: "Fertigation",       ar: "تغذية بالري",        sw: "Fertigation" } },

    // ---------- Soil ----------
    'cover-soil-testing':             { file: 'soil-testing.webp',             topic: { so: "Tijaab Ciid",      en: "Soil Test",         ar: "اختبار التربة",      sw: "Mtihani wa udongo" } },
    'cover-composting':               { file: 'composting.webp',               topic: { so: "Compost",          en: "Composting",        ar: "كمبوست",             sw: "Mboji" } },
    'cover-cover-crops':              { file: 'cover-crops.webp',              topic: { so: "Cover Crops",      en: "Cover Crops",       ar: "محاصيل الغطاء",      sw: "Mazao kufunika" } },
    'cover-soil-types':               { file: 'soil-types.svg',               topic: { so: "Noocyada Ciidda",  en: "Soil Types",        ar: "أنواع التربة",       sw: "Aina za udongo" } },
    'cover-soil-erosion-control':     { file: 'soil-erosion-control.svg',     topic: { so: "Nabaadguur",       en: "Erosion Control",   ar: "تعرية التربة",       sw: "Mmomonyoko" } },
    'cover-crop-rotation':            { file: 'crop-rotation.svg',            topic: { so: "Wareeg Dalag",     en: "Crop Rotation",     ar: "دورة المحاصيل",      sw: "Mzunguko" } },
    'cover-soil-ph':                  { file: 'soil-ph.svg',                  topic: { so: "pH Ciidda",        en: "Soil pH",           ar: "pH التربة",          sw: "pH" } },
    'cover-vermicompost':             { file: 'vermicompost.svg',             topic: { so: "Vermicompost",     en: "Worm Compost",      ar: "كمبوست الدود",       sw: "Mboji ya minyoo" } },
    'cover-no-till':                  { file: 'no-till.svg',                  topic: { so: "No-till",          en: "No-till",           ar: "بلا حراثة",          sw: "Bila kulima" } },
    'cover-mulching-soil':            { file: 'mulching-soil.svg',            topic: { so: "Mulching Ciid",    en: "Soil Mulching",     ar: "تغطية التربة",       sw: "Matandazo" } },

    // ---------- Climate ----------
    'cover-drought-crops':            { file: 'drought-crops.webp',            topic: { so: "Dalagga Abaaraha", en: "Drought Crops",     ar: "محاصيل الجفاف",      sw: "Mazao ya ukame" } },
    'cover-agroforestry':             { file: 'agroforestry.webp',             topic: { so: "Agroforestry",     en: "Agroforestry",      ar: "زراعة حرجية",        sw: "Misitu na kilimo" } },
    'cover-weather-monitoring':       { file: 'weather-monitoring.webp',       topic: { so: "Cimilada",         en: "Weather",           ar: "رصد الطقس",          sw: "Hali ya hewa" } },
    'cover-greenhouse-farming':       { file: '../Greenhouse Farming.webp',    topic: { so: "Greenhouse",       en: "Greenhouse",        ar: "بيوت محمية",         sw: "Greenhouse" } },
    'cover-climate-smart':            { file: 'climate-smart.svg',            topic: { so: "Climate-Smart",    en: "Climate-Smart",     ar: "الزراعة الذكية",     sw: "Stahimilivu" } },
    'cover-flood-management':         { file: 'flood-management.svg',         topic: { so: "Daadad",           en: "Floods",            ar: "الفيضانات",          sw: "Mafuriko" } },
    'cover-shade-nets':               { file: 'shade-nets.svg',               topic: { so: "Shade Net",        en: "Shade Net",         ar: "شبكة التظليل",       sw: "Kivuli" } },
    'cover-rainy-season':             { file: 'rainy-season.svg',             topic: { so: "Xilliga Roobka",   en: "Rainy Season",      ar: "موسم الأمطار",       sw: "Msimu wa mvua" } },
    'cover-dry-season':               { file: 'dry-season.svg',               topic: { so: "Jiilaalka",        en: "Dry Season",        ar: "موسم الجفاف",        sw: "Ukame" } },
    'cover-windbreaks':               { file: 'windbreaks.svg',               topic: { so: "Windbreaks",       en: "Windbreaks",        ar: "كاسرات الرياح",      sw: "Vipenyo upepo" } },

    // ---------- Livestock ----------
    'cover-dairy-cattle':             { file: 'dairy-cattle.webp',             topic: { so: "Lo'da Caanaha",    en: "Dairy Cattle",      ar: "أبقار الحليب",       sw: "Ng'ombe wa maziwa" } },
    'cover-poultry-farming':          { file: 'poultry-farming.webp',          topic: { so: "Digaagga",         en: "Poultry",           ar: "الدواجن",            sw: "Kuku" } },
    'cover-goat-sheep':               { file: 'goat-sheep.webp',               topic: { so: "Riyo & Ido",       en: "Goats & Sheep",     ar: "الماعز والأغنام",    sw: "Mbuzi na kondoo" } },
    'cover-goats-sheep':              { file: 'goats-sheep.webp',              topic: { so: "Riyo & Ido",       en: "Goats & Sheep",     ar: "الماعز والأغنام",    sw: "Mbuzi na kondoo" } },
    'cover-beef-cattle':              { file: 'beef-cattle.webp',              topic: { so: "Lo'da Hilibka",    en: "Beef Cattle",       ar: "أبقار اللحم",        sw: "Ng'ombe wa nyama" } },
    'cover-camel-husbandry':          { file: 'camel-husbandry.webp',          topic: { so: "Geela",            en: "Camels",            ar: "الإبل",              sw: "Ngamia" } },
    'cover-beekeeping':               { file: 'beekeeping.svg',               topic: { so: "Shiniyaha",        en: "Beekeeping",        ar: "تربية النحل",        sw: "Ufugaji wa nyuki" } },
    'cover-fish-farming':             { file: 'fish-farming.svg',             topic: { so: "Kalluunka",        en: "Fish Farming",      ar: "تربية الأسماك",      sw: "Ufugaji wa samaki" } },
    'cover-rabbit-farming':           { file: 'rabbit-farming.svg',           topic: { so: "Bakeylaha",        en: "Rabbit Farming",    ar: "تربية الأرانب",      sw: "Ufugaji wa sungura" } },
    'cover-feed-formulation':         { file: 'feed-formulation.svg',         topic: { so: "Cuntada Xoolaha",  en: "Animal Feed",       ar: "علف الحيوانات",      sw: "Chakula cha mifugo" } },
    'cover-livestock-disease':        { file: 'livestock-disease.svg',        topic: { so: "Caafimaad Xoolo",  en: "Vet Care",          ar: "صحة الماشية",        sw: "Afya ya mifugo" } },

    // ---------- News ----------
    'cover-news-1':                   { file: 'news-1.svg',  topic: { so: "Roob",        en: "Rain News",     ar: "الأمطار",       sw: "Mvua" } },
    'cover-news-2':                   { file: 'news-2.svg',  topic: { so: "Maaliyad",    en: "Finance",       ar: "تمويل",          sw: "Fedha" } },
    'cover-news-3':                   { file: 'news-3.svg',  topic: { so: "Xoolaha",     en: "Livestock",     ar: "الماشية",        sw: "Mifugo" } },
    'cover-news-4':                   { file: 'news-4.svg',  topic: { so: "Cimilada",    en: "Climate",       ar: "المناخ",         sw: "Hali ya hewa" } },
    'cover-news-5':                   { file: 'news-5.svg',  topic: { so: "Tignoolaji",  en: "Technology",    ar: "التقنية",        sw: "Teknolojia" } },
    'cover-news-6':                   { file: 'news-6.svg',  topic: { so: "Ciidda",      en: "Soil",          ar: "التربة",         sw: "Udongo" } },
    'cover-news-7':                   { file: 'news-7.svg',  topic: { so: "Saadaasha Gu'", en: "Gu' 2026 Outlook", ar: "توقعات الغو", sw: "Utabiri wa Gu" } },
    'cover-news-8':                   { file: 'news-8.svg',  topic: { so: "Ganacsiga Xajka", en: "Hajj Livestock Trade", ar: "تجارة ماشية الحج", sw: "Biashara ya Hija" } },
    'cover-news-9':                   { file: 'news-9.svg',  topic: { so: "Qalabka Dijitaalka", en: "Digital Farming", ar: "الأدوات الرقمية", sw: "Zana za Kidijitali" } },
    'cover-news-10':                  { file: 'news-10.svg', topic: { so: "Saadaal Deyr",en: "Deyr Forecast", ar: "توقعات الديري", sw: "Utabiri Deyr" } },
    'cover-news-11':                  { file: 'news-11.svg', topic: { so: "Digniin Ayax",en: "Locust Alert",  ar: "تحذير الجراد",  sw: "Tahadhari ya Nzige" } },
    'cover-news-12':                  { file: 'news-12.svg', topic: { so: "Dhoofin",     en: "Export",        ar: "التصدير",       sw: "Usafirishaji" } },
    'cover-news-13':                  { file: 'news-13.svg', topic: { so: "Diyaargarowga Deyr", en: "Deyr Preparation", ar: "الاستعداد للدير", sw: "Maandalizi ya Deyr" } },
    'cover-news-14':                  { file: 'news-14.svg', topic: { so: "Digniin Daad", en: "Flood Alert", ar: "تحذير الفيضانات", sw: "Tahadhari ya Mafuriko" } },
    'cover-news-15':                  { file: 'news-15.svg', topic: { so: "Amniga Cuntada", en: "Food Security", ar: "الأمن الغذائي", sw: "Usalama wa Chakula" } },
    'cover-news-16':                  { file: 'news-16.svg', topic: { so: "Qiimaha Hadhuudhka", en: "Cereal Prices", ar: "أسعار الحبوب", sw: "Bei za Nafaka" } },
    'cover-news-17':                  { file: 'news-17.svg', topic: { so: "Digniin Webiyada", en: "River Flood Watch", ar: "مراقبة فيضانات الأنهار", sw: "Tahadhari ya Mito" } },
    'cover-news-18':                  { file: 'news-18.svg', topic: { so: "Xaaladda Gaajada", en: "Hunger Outlook", ar: "توقعات الجوع", sw: "Hali ya Njaa" } },
    'cover-news-19':                  { file: 'news-19.svg', topic: { so: "Maalgelinta Beeraha", en: "Farm Investment", ar: "الاستثمار الزراعي", sw: "Uwekezaji wa Kilimo" } },
    'cover-news-20':                  { file: 'news-20.svg', topic: { so: "Ilaalinta Ayaxa", en: "Locust Watch", ar: "مراقبة الجراد", sw: "Ufuatiliaji wa Nzige" } },
    'cover-news-21':                  { file: 'news-21.svg', topic: { so: "Qandhada Rift Valley", en: "Rift Valley Fever", ar: "حمى الوادي المتصدع", sw: "Homa ya Bonde la Ufa" } },
    'cover-news-22':                  { file: 'news-22.svg', topic: { so: "Amniga Cuntada", en: "Food Security", ar: "الأمن الغذائي", sw: "Usalama wa Chakula" } },
    'cover-news-23':                  { file: 'news-23.svg', topic: { so: "Dalagga Deyr", en: "Deyr Crops", ar: "محاصيل الدير", sw: "Mazao ya Deyr" } },
    'cover-news-24':                  { file: 'news-24.svg', topic: { so: "Goosashada Gu'", en: "Gu Harvest", ar: "حصاد الغو", sw: "Mavuno ya Gu" } },
    'cover-news-25':                  { file: 'news-25.svg', topic: { so: "El Niño 2027", en: "El Niño 2027", ar: "النينيو 2027", sw: "El Niño 2027" } },
    'cover-news-26':                  { file: 'news-26.svg', topic: { so: "Dhoofinta Xoolaha", en: "Livestock Exports", ar: "تصدير الماشية", sw: "Usafirishaji wa Mifugo" } },
    'cover-ps-mango':                  { file: 'ps-mango.svg', topic: { so: "Cambe", en: "Mango", ar: "المانجو", sw: "Embe" } },
    'cover-ps-banana':                 { file: 'ps-banana.svg', topic: { so: "Moos", en: "Banana", ar: "الموز", sw: "Ndizi" } },
    'cover-ps-orange':                 { file: 'ps-orange.svg', topic: { so: "Oraanji", en: "Orange", ar: "البرتقال", sw: "Chungwa" } },
    'cover-ps-avocado':                { file: 'ps-avocado.svg', topic: { so: "Afakaado", en: "Avocado", ar: "الأفوكادو", sw: "Parachichi" } },
    'cover-ps-papaya':                 { file: 'ps-papaya.svg', topic: { so: "Babaay", en: "Papaya", ar: "البابايا", sw: "Papai" } },
    'cover-ps-tomato':                 { file: 'ps-tomato.svg', topic: { so: "Yaanyo", en: "Tomato", ar: "الطماطم", sw: "Nyanya" } },
    'cover-ps-onion':                  { file: 'ps-onion.svg', topic: { so: "Basal", en: "Onion", ar: "البصل", sw: "Kitunguu" } },
    'cover-ps-cabbage':                { file: 'ps-cabbage.svg', topic: { so: "Kaabash", en: "Cabbage", ar: "الملفوف", sw: "Kabichi" } },
    'cover-ps-cucumber':               { file: 'ps-cucumber.svg', topic: { so: "Qajaar", en: "Cucumber", ar: "الخيار", sw: "Tango" } },
    'cover-ps-pepper':                 { file: 'ps-pepper.svg', topic: { so: "Basbaas", en: "Pepper", ar: "الفلفل", sw: "Pilipili" } },

    // ---------- New articles (user images in assets/ with title names) ----------
    'cover-wheat-farming':            { file: '../Wheat Farming.webp',                              topic: { so: "Qamadi",        en: "Wheat",        ar: "القمح",          sw: "Ngano" } },
    'cover-millet-farming':           { file: '../Pearl Millet Farming.webp',                       topic: { so: "Dawa",          en: "Pearl Millet", ar: "الدخن",          sw: "Uwele" } },
    'cover-groundnut-farming':        { file: '../Groundnut Farming.webp',                          topic: { so: "Lawas",         en: "Groundnut",    ar: "الفول السوداني", sw: "Karanga" } },
    'cover-sunflower-farming':        { file: '../Sunflower Farming.webp',                          topic: { so: "Gabbaldheer",   en: "Sunflower",    ar: "عباد الشمس",     sw: "Alizeti" } },
    'cover-sweet-potato-farming':     { file: '../Sweet Potato Farming.webp',                       topic: { so: "Baradho Macaan",en: "Sweet Potato", ar: "البطاطا الحلوة", sw: "Viazi Vitamu" } },
    'cover-green-gram-farming':       { file: '../Green Gram (Mung Bean) Farming.webp',             topic: { so: "Digir Cagaaran",en: "Green Gram",   ar: "الماش",          sw: "Choroko" } },
    'cover-sugarcane-farming':        { file: '../Sugarcane Farming.webp',                          topic: { so: "Qasab Sonkor",  en: "Sugarcane",    ar: "قصب السكر",      sw: "Miwa" } },
    'cover-okra-farming':             { file: '../Okra Farming.webp',                               topic: { so: "Bamiye",        en: "Okra",         ar: "البامية",        sw: "Bamia" } },
    'cover-eggplant-farming':         { file: '../Eggplant (Aubergine).webp',                       topic: { so: "Bidaari",       en: "Eggplant",     ar: "الباذنجان",      sw: "Biringanya" } },
    'cover-carrot-farming':           { file: '../Carrot Farming.webp',                             topic: { so: "Karoot",        en: "Carrot",       ar: "الجزر",          sw: "Karoti" } },
    'cover-garlic-farming':           { file: '../Garlic Farming.webp',                             topic: { so: "Toon",          en: "Garlic",       ar: "الثوم",          sw: "Kitunguu saumu" } },
    'cover-spinach-farming':          { file: '../Spinach Farming.webp',                            topic: { so: "Isbinaaj",      en: "Spinach",      ar: "السبانخ",        sw: "Mchicha" } },
    'cover-citrus-farming':           { file: '../Citrus (Lemon and Orange) Farming.webp',          topic: { so: "Liin & Faraanji",en: "Citrus",      ar: "الحمضيات",       sw: "Michungwa" } },
    'cover-papaya-farming':           { file: '../Papaya Farming.webp',                             topic: { so: "Babaay",        en: "Papaya",       ar: "البابايا",       sw: "Papai" } },
    'cover-moringa-farming':          { file: '../Moringa Farming.webp',                            topic: { so: "Moringa",       en: "Moringa",      ar: "المورينجا",      sw: "Mlonge" } },
    'cover-guava-farming':            { file: '../Guava Farming.webp',                              topic: { so: "Seytuun",       en: "Guava",        ar: "الجوافة",        sw: "Mapera" } },
    'cover-egg-production':           { file: '../Egg Production (Layers).webp',                     topic: { so: "Ukunta",        en: "Egg Production",ar: "إنتاج البيض",   sw: "Mayai" } },
    'cover-dairy-goat-farming':       { file: '../Dairy Goat Farming.webp',                         topic: { so: "Riyo Caano",    en: "Dairy Goats",  ar: "ماعز الحليب",    sw: "Mbuzi wa Maziwa" } },
    'cover-animal-vaccination':       { file: '../Livestock Vaccination and Disease Prevention.webp',topic: { so: "Tallaal Xoolo", en: "Vaccination",  ar: "تطعيم الماشية",  sw: "Chanjo" } },
    'cover-silage-making':            { file: '../Silage Making (Preserved Fodder).webp',           topic: { so: "Silage",        en: "Silage",       ar: "السيلاج",        sw: "Sailaji" } },
    'cover-pasture-management':       { file: '../Pasture and Rangeland Management.webp',           topic: { so: "Daaqa",         en: "Pasture",      ar: "المراعي",        sw: "Malisho" } },
    'cover-hydroponics-farming':      { file: '../Hydroponics Farming.webp',                        topic: { so: "Hydroponics",   en: "Hydroponics",  ar: "الزراعة المائية",sw: "Hydroponics" } },
    'cover-solar-irrigation':         { file: '../Solar-Powered Irrigation.webp',                   topic: { so: "Waraab Cadceed",en: "Solar Irrigation",ar: "الري الشمسي", sw: "Umwagiliaji wa Jua" } },
    'cover-seed-saving':              { file: '../Seed Saving and Preservation.webp',               topic: { so: "Kaydinta Iniin",en: "Seed Saving",  ar: "حفظ البذور",     sw: "Kuhifadhi Mbegu" } },
    'cover-nursery-management':       { file: '../Nursery Management.webp',                         topic: { so: "Beerta Dhalinta",en: "Nursery",     ar: "المشتل",         sw: "Kitalu" } },
    'cover-grafting-budding':         { file: '../Grafting and Budding.webp',                       topic: { so: "Tallaalka Dhirta",en: "Grafting",   ar: "التطعيم",        sw: "Kubebesha" } },
    'cover-agri-marketing':           { file: '../Agricultural Marketing.webp',                     topic: { so: "Suuq-geyn",     en: "Marketing",    ar: "التسويق",        sw: "Masoko" } },
    'cover-value-addition':           { file: '../Value Addition to Farm Produce.webp',             topic: { so: "Qiimo-dar",     en: "Value Addition",ar: "إضافة القيمة",  sw: "Kuongeza Thamani" } },
    'cover-farmer-cooperatives':      { file: '../Farmer Cooperatives.webp',                        topic: { so: "Iskaashato",    en: "Cooperatives", ar: "التعاونيات",     sw: "Ushirika" } },
    'cover-agronomy-basics':          { file: '../Fundamentals of Agronomy.webp',                   topic: { so: "Aasaaska Agronomy",en: "Agronomy",  ar: "علم المحاصيل",   sw: "Agronomia" } },
    'cover-tillage-systems':          { file: '../Tillage Systems — Preparing the Soil.webp',       topic: { so: "Falaarta",      en: "Tillage",      ar: "الحراثة",        sw: "Kulima" } },
    'cover-cropping-systems':         { file: '../Cropping Systems — Intercropping and Rotation.webp',topic: { so: "Nidaamyada Dalagga",en: "Cropping Systems",ar: "نظم المحاصيل",sw: "Mifumo ya Mazao" } },
    'cover-green-manure':             { file: '../Green Manure.webp',                               topic: { so: "Digada Cagaaran",en: "Green Manure",ar: "السماد الأخضر",  sw: "Samadi ya Kijani" } },
    'cover-plant-nutrients':          { file: '../Plant Nutrients and Deficiency Signs.webp',       topic: { so: "Nafaqada Dhirta",en: "Plant Nutrients",ar: "مغذيات النبات",sw: "Virutubisho" } }
  };

  function curLang() { return document.documentElement.lang || 'so'; }

  function buildAlt(coverEl, topic) {
    var scope = coverEl.closest('.card-article') || coverEl.closest('.article-container') || document;
    var titleEl = scope.querySelector('h3, .article-title');
    var text = '';
    if (titleEl) {
      var vis = titleEl.querySelector('[data-lang]:not([hidden])');
      text = ((vis ? vis.textContent : titleEl.textContent) || '').trim();
    }
    if (!text) text = topic[curLang()] || topic.en;
    return text.replace(/\s+[—-]\s+.*(buuxa|complete guide|الشامل|kamili).*$/i, '').trim() + ' — Beylood';
  }

  function categoryFor(key) {
    if (/dairy|poultry|goat|sheep|cattle|beef|camel|fish|rabbit|bee|feed|livestock|ppr|rift-valley/.test(key)) return { v: 'livestock', ico: '🐄', tag: 'Xoolaha' };
    if (/irrigation|drip|sprinkler|furrow|borehole|water|rainwater|fertigation|greenhouse-irrig/.test(key)) return { v: 'irrigation', ico: '💧', tag: 'Waraabka' };
    if (/climate|weather|rainy|dry|drought|flood|windbreak|shade|agroforestry/.test(key)) return { v: 'climate', ico: '☁️', tag: 'Cimilada' };
    if (/soil|compost|cover-crop|no-till|mulching-soil|vermicompost|soil-test/.test(key)) return { v: 'soil', ico: '🌱', tag: 'Carrada' };
    if (/pest|disease|aphid|whitefly|blight|mildew|rot|armyworm|preventing|locust|tuta|fruit-fly|striga|wilt/.test(key)) return { v: 'pests', ico: '🐛', tag: 'Cudurrada' };
    if (/news/.test(key)) return { v: 'news', ico: '📰', tag: 'Wararka' };
    if (/precision|organic|food-security|vertical-farming|crop-rotation/.test(key)) return { v: 'tech', ico: '🔬', tag: 'Tignoolajiyo' };
    return { v: 'crops', ico: '🌾', tag: 'Dalagga' };
  }

  function injectFallback(cover, entry, cat) {
    if (cover.querySelector('.cover-fallback')) return;
    var fb = document.createElement('div');
    fb.className = 'cover-fallback cover-fallback-' + cat.v;
    var topic = (entry && entry.topic && (entry.topic[curLang()] || entry.topic.en)) || cat.tag;
    fb.innerHTML =
      '<span class="cover-fb-ico" aria-hidden="true">' + cat.ico + '</span>' +
      '<span class="cover-fb-topic">' + topic.replace(/[<>]/g, '') + '</span>' +
      '<span class="cover-fb-brand">BEYLOOD</span>';
    cover.appendChild(fb);
  }

  function apply() {
    document.querySelectorAll('.card-cover, .article-cover').forEach(function (cover) {
      var key = null;
      for (var i = 0; i < cover.classList.length; i++) {
        if (IMAGE_MAP[cover.classList[i]]) { key = cover.classList[i]; break; }
        if (/^cover-/.test(cover.classList[i])) { key = key || cover.classList[i]; }
      }
      if (!key || cover.querySelector('img.cover-img')) return;
      var entry = IMAGE_MAP[key];
      var cat = categoryFor(key);

      // Always inject branded fallback first
      injectFallback(cover, entry, cat);

      // Try to load the real image — from the map, or AUTO-DERIVED from the slug.
      // Drop assets/images/<slug>.jpg and it appears automatically (mapped or not).
      // file: null in the map = no photo yet → keep the branded cover, make no request
      var file = entry ? entry.file : key.replace(/^cover-/, '') + '.jpg';
      if (file) {
        var img = document.createElement('img');
        img.className = 'cover-img';
        // The article hero cover is above the fold → load it eagerly (lazy can
        // fail to trigger on an opacity-0 image). Card covers in grids stay lazy.
        var isHero = cover.classList.contains('article-cover');
        img.loading = isHero ? 'eager' : 'lazy';
        if (isHero) img.setAttribute('fetchpriority', 'high');
        img.decoding = 'async';
        img.src = encodeURI(BASE + file);
        img.alt = buildAlt(cover, (entry && entry.topic) || { en: cat.tag, so: cat.tag, ar: cat.tag, sw: cat.tag });
        img.addEventListener('load', function () {
          img.classList.add('is-loaded');
          var fb = cover.querySelector('.cover-fallback');
          if (fb) fb.classList.add('is-behind');
        });
        img.addEventListener('error', function () { img.remove(); });
        cover.insertBefore(img, cover.firstChild);
      }
    });
  }

  // Public hook so scripts that inject cards later (e.g. home-news.js) can add covers
  window.BeyloodCovers = { apply: apply };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
})();
