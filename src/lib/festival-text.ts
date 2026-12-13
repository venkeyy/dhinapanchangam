import type { FestivalKey } from "@/engine/festivals";
import type { Lang } from "./site";

type L = Record<Lang, string>;

/** Per-festival words for the title, plus a short "about" paragraph. */
export const FEST_TEXT: Record<FestivalKey, { tail: L; about: L }> = {
  pongal: {
    tail: { en: "Bhogi, Thai Pongal, Mattu Pongal & Sankranti Time", ta: "போகி, தைப்பொங்கல், மாட்டுப் பொங்கல், சங்கராந்தி நேரம்" },
    about: {
      en: "Pongal is the Tamil harvest festival, celebrated on the first day of Thai when the Sun enters Makaram. Families boil new rice with milk and jaggery until it overflows, thanking the Sun, the cattle and the land. Bhogi comes the day before, Mattu Pongal and Kaanum Pongal the two days after.",
      ta: "பொங்கல் தமிழர்களின் அறுவடைத் திருநாள். சூரியன் மகர ராசியில் நுழையும் தை முதல் நாளில் கொண்டாடப்படுகிறது. புது அரிசியைப் பால், வெல்லத்துடன் பொங்கவைத்து சூரியனுக்கும் கால்நடைகளுக்கும் நன்றி செலுத்துகிறோம். முந்தைய நாள் போகி, அடுத்த இரண்டு நாட்கள் மாட்டுப் பொங்கல், காணும் பொங்கல்.",
    },
  },
  "thai-poosam": {
    tail: { en: "Poosam Natchathiram Time", ta: "பூசம் நட்சத்திர நேரம்" },
    about: {
      en: "Thai Poosam honours Lord Murugan on the day of Poosam natchathiram in the month of Thai. Devotees carry kavadi and pal kudam to Murugan temples such as Palani, and it is celebrated widely in Malaysia, Singapore and Mauritius.",
      ta: "தை மாதப் பூச நட்சத்திர நாளில் முருகப் பெருமானுக்குக் கொண்டாடப்படும் விழா தைப்பூசம். பக்தர்கள் காவடி, பால் குடம் எடுத்து பழனி போன்ற முருகன் கோயில்களுக்குச் செல்கின்றனர். மலேசியா, சிங்கப்பூர், மொரீஷியஸிலும் சிறப்பாகக் கொண்டாடப்படுகிறது.",
    },
  },
  "masi-magam": {
    tail: { en: "Magam Natchathiram Time", ta: "மகம் நட்சத்திர நேரம்" },
    about: {
      en: "Masi Magam falls on Magam natchathiram in the month of Maasi. Temple deities are taken to the sea, rivers and tanks for a holy dip (theerthavari), and the Mahamaham tank in Kumbakonam draws large crowds.",
      ta: "மாசி மாத மக நட்சத்திர நாளில் மாசி மகம் கொண்டாடப்படுகிறது. கோயில் உற்சவ மூர்த்திகள் கடல், ஆறு, குளங்களுக்கு தீர்த்தவாரிக்கு எழுந்தருள்கின்றனர். கும்பகோணம் மகாமகக் குளத்தில் பெருந்திரளான மக்கள் நீராடுகின்றனர்.",
    },
  },
  "maha-shivaratri": {
    tail: { en: "Chaturdasi Time & Night Puja", ta: "சதுர்த்தசி நேரம், இரவு பூஜை" },
    about: {
      en: "Maha Shivaratri is the great night of Lord Shiva, on Theipirai Chaturdasi in the month of Maasi. Devotees fast, stay awake through the night and attend the four kala poojas at Shiva temples.",
      ta: "மாசி மாத தேய்பிறை சதுர்த்தசி இரவு சிவபெருமானுக்குரிய மகா சிவராத்திரி. பக்தர்கள் விரதம் இருந்து, இரவு முழுவதும் கண்விழித்து, சிவன் கோயில்களில் நான்கு கால பூஜைகளில் கலந்துகொள்கின்றனர்.",
    },
  },
  "panguni-uthiram": {
    tail: { en: "Uthiram Natchathiram Time", ta: "உத்திரம் நட்சத்திர நேரம்" },
    about: {
      en: "Panguni Uthiram falls on Uthiram natchathiram in Panguni, the last Tamil month. It celebrates divine weddings, including Murugan and Deivanai and Shiva and Parvathi, and is a major day at Murugan temples.",
      ta: "பங்குனி மாத உத்திர நட்சத்திர நாளில் பங்குனி உத்திரம் கொண்டாடப்படுகிறது. முருகன்–தெய்வானை, சிவன்–பார்வதி திருக்கல்யாணங்கள் நடைபெறும் இந்நாள் முருகன் கோயில்களில் சிறப்பான நாள்.",
    },
  },
  "tamil-new-year": {
    tail: { en: "Chithirai 1 & Month Start Time", ta: "சித்திரை 1, மாதப் பிறப்பு நேரம்" },
    about: {
      en: "Tamil New Year (Puthandu) is Chithirai 1, when the Sun enters Mesham and the new Tamil year begins. Homes are decorated with kolam, families read the new year's panchangam and share a meal with mango pachadi.",
      ta: "சூரியன் மேஷ ராசியில் நுழையும் சித்திரை முதல் நாள் தமிழ்ப் புத்தாண்டு. வீடுகளில் கோலமிட்டு, புதிய ஆண்டின் பஞ்சாங்கம் வாசித்து, மாங்காய்ப் பச்சடியுடன் விருந்து உண்கிறோம்.",
    },
  },
  "chithra-pournami": {
    tail: { en: "Pournami Start & End Time", ta: "பௌர்ணமி தொடக்க, முடிவு நேரம்" },
    about: {
      en: "Chithra Pournami is the full moon in the month of Chithirai, dedicated to Chitragupta. It is an important day for girivalam at Thiruvannamalai and for the Chithirai festival at Madurai.",
      ta: "சித்திரை மாதப் பௌர்ணமி சித்ரா பௌர்ணமி; சித்திரகுப்தருக்கு உரிய நாள். திருவண்ணாமலை கிரிவலத்திற்கும் மதுரை சித்திரைத் திருவிழாவிற்கும் சிறப்பான நாள்.",
    },
  },
  "vaikasi-visakam": {
    tail: { en: "Visakam Natchathiram Time", ta: "விசாகம் நட்சத்திர நேரம்" },
    about: {
      en: "Vaikasi Visakam, on Visakam natchathiram in Vaikasi, celebrates the birth of Lord Murugan. Murugan temples hold special abhishekam and festivals on this day.",
      ta: "வைகாசி மாத விசாக நட்சத்திர நாளில் முருகப் பெருமான் அவதரித்த நாளாக வைகாசி விசாகம் கொண்டாடப்படுகிறது. முருகன் கோயில்களில் சிறப்பு அபிஷேகங்கள் நடைபெறுகின்றன.",
    },
  },
  "aadi-pooram": {
    tail: { en: "Pooram Natchathiram Time", ta: "பூரம் நட்சத்திர நேரம்" },
    about: {
      en: "Aadi Pooram, on Pooram natchathiram in Aadi, celebrates the birth of Andal and honours the Goddess. Bangles are offered to Amman temples (valaikaapu), and the Srivilliputhur Andal temple holds its car festival.",
      ta: "ஆடி மாதப் பூர நட்சத்திர நாளில் ஆண்டாள் அவதரித்த ஆடிப்பூரம் கொண்டாடப்படுகிறது. அம்மன் கோயில்களில் வளைகாப்பு நடைபெறுகிறது; ஸ்ரீவில்லிபுத்தூர் ஆண்டாள் கோயிலில் தேரோட்டம் நடைபெறுகிறது.",
    },
  },
  "aadi-perukku": {
    tail: { en: "Aadi 18 Date", ta: "ஆடி 18 தேதி" },
    about: {
      en: "Aadi Perukku (Padinettam Perukku) is celebrated on Aadi 18, when rivers like the Kaveri are in flood. Families offer prayers to the river, especially women for prosperity and their families' well-being.",
      ta: "காவிரி போன்ற ஆறுகளில் புதுவெள்ளம் பெருக்கெடுக்கும் ஆடி 18 அன்று ஆடிப்பெருக்கு (பதினெட்டாம் பெருக்கு) கொண்டாடப்படுகிறது. குடும்ப நலனுக்காகப் பெண்கள் ஆற்றங்கரையில் வழிபடுகின்றனர்.",
    },
  },
  "krishna-jayanthi": {
    tail: { en: "Ashtami Time", ta: "அஷ்டமி நேரம்" },
    about: {
      en: "Krishna Jayanthi (Gokulashtami) celebrates the birth of Lord Krishna on Theipirai Ashtami in Avani, at midnight. Homes draw little footprints from the door to the puja room and prepare seedai and other sweets.",
      ta: "ஆவணி மாத தேய்பிறை அஷ்டமி நள்ளிரவில் கிருஷ்ணர் அவதரித்த நாள் கிருஷ்ண ஜெயந்தி (கோகுலாஷ்டமி). வீட்டு வாசலிலிருந்து பூஜை அறை வரை குழந்தைப் பாதங்கள் வரைந்து, சீடை போன்ற பலகாரங்கள் செய்கிறோம்.",
    },
  },
  "vinayagar-chathurthi": {
    tail: { en: "Chathurthi Time", ta: "சதுர்த்தி நேரம்" },
    about: {
      en: "Vinayagar Chathurthi celebrates Lord Ganesha on Valarpirai Chathurthi in Avani. Clay Vinayagar idols are worshipped at home with kozhukattai and later immersed in water.",
      ta: "ஆவணி மாத வளர்பிறை சதுர்த்தியில் விநாயகப் பெருமானுக்கு விநாயகர் சதுர்த்தி கொண்டாடப்படுகிறது. களிமண் விநாயகரை வீட்டில் கொழுக்கட்டையுடன் வழிபட்டு, பின்னர் நீர்நிலைகளில் கரைக்கிறோம்.",
    },
  },
  navaratri: {
    tail: { en: "Golu, Saraswati Puja & Vijayadasami Dates", ta: "கொலு, சரஸ்வதி பூஜை, விஜயதசமி தேதிகள்" },
    about: {
      en: "Navaratri is nine nights of worship of the Goddess, beginning after Mahalaya Amavasai. Tamil homes set up golu steps of dolls, Saraswati and Ayudha Puja fall on the ninth day, and Vijayadasami, the tenth, is auspicious for starting learning.",
      ta: "மஹாளய அமாவாசைக்குப் பின் தொடங்கும் ஒன்பது இரவுகள் அம்பிகையை வழிபடும் நவராத்திரி. வீடுகளில் கொலு வைக்கிறோம்; ஒன்பதாம் நாள் சரஸ்வதி, ஆயுத பூஜை; பத்தாம் நாள் விஜயதசமி கல்வி தொடங்க உகந்த நாள்.",
    },
  },
  deepavali: {
    tail: { en: "Naraka Chathurdasi & Oil Bath Time", ta: "நரக சதுர்த்தசி, எண்ணெய் குளியல் நேரம்" },
    about: {
      en: "In Tamil Nadu, Deepavali is celebrated at dawn on Naraka Chathurdasi in Aippasi, marking Lord Krishna's victory over Narakasura. The day begins with an early oil bath (Ganga snanam), new clothes, sweets and crackers.",
      ta: "தமிழ்நாட்டில் ஐப்பசி மாத நரக சதுர்த்தசி அதிகாலையில் தீபாவளி கொண்டாடப்படுகிறது; நரகாசுரனைக் கிருஷ்ணர் வென்ற நாள். அதிகாலை எண்ணெய் குளியல் (கங்கா ஸ்நானம்), புத்தாடை, இனிப்பு, பட்டாசுடன் நாள் தொடங்குகிறது.",
    },
  },
  "kanda-sashti": {
    tail: { en: "Viratham Start, Soorasamharam & Thirukalyanam", ta: "விரதம் ஆரம்பம், சூரசம்ஹாரம், திருக்கல்யாணம்" },
    about: {
      en: "Kanda Sashti is a six-day viratham for Lord Murugan in Aippasi, ending on Valarpirai Sashti with Soorasamharam, his victory over Soorapadman. Thiruchendur holds the grandest celebration, and Thirukalyanam follows the next day.",
      ta: "ஐப்பசி மாதம் முருகப் பெருமானுக்காக ஆறு நாட்கள் நோற்கும் விரதம் கந்த சஷ்டி. வளர்பிறை சஷ்டியன்று சூரபத்மனை வென்ற சூரசம்ஹாரம்; மறுநாள் திருக்கல்யாணம். திருச்செந்தூரில் மிகச் சிறப்பாகக் கொண்டாடப்படுகிறது.",
    },
  },
  "karthigai-deepam": {
    tail: { en: "Karthigai Natchathiram Time", ta: "கார்த்திகை நட்சத்திர நேரம்" },
    about: {
      en: "Karthigai Deepam falls on Karthigai natchathiram in the month of Karthigai. Homes are lit with rows of agal lamps, and the Maha Deepam is lit on top of the Thiruvannamalai hill in the evening.",
      ta: "கார்த்திகை மாதக் கார்த்திகை நட்சத்திர நாளில் கார்த்திகை தீபம் கொண்டாடப்படுகிறது. வீடுகளில் அகல் விளக்குகள் ஏற்றப்படுகின்றன; மாலையில் திருவண்ணாமலை மலை உச்சியில் மகா தீபம் ஏற்றப்படுகிறது.",
    },
  },
  "vaikunta-ekadasi": {
    tail: { en: "Ekadasi Time & Paramapada Vasal", ta: "ஏகாதசி நேரம், பரமபத வாசல்" },
    about: {
      en: "Vaikunta Ekadasi is the Valarpirai Ekadasi in Margazhi, the most sacred Ekadasi for Vishnu devotees. Devotees fast and pass through the Paramapada Vasal (gate of Vaikuntam), most famously at Srirangam.",
      ta: "மார்கழி மாத வளர்பிறை ஏகாதசி வைகுண்ட ஏகாதசி; விஷ்ணு பக்தர்களுக்கு மிகப் புனிதமான ஏகாதசி. விரதம் இருந்து பரமபத வாசல் வழியாகச் செல்கின்றனர்; ஸ்ரீரங்கத்தில் மிகச் சிறப்பு.",
    },
  },
  "arudra-darisanam": {
    tail: { en: "Thiruvathirai Natchathiram Time", ta: "திருவாதிரை நட்சத்திர நேரம்" },
    about: {
      en: "Arudra Darisanam celebrates Lord Nataraja's cosmic dance on Thiruvathirai natchathiram in Margazhi. Chidambaram holds the main festival, and families prepare thiruvathirai kali.",
      ta: "மார்கழி மாதத் திருவாதிரை நட்சத்திர நாளில் நடராஜப் பெருமானின் திருநடனத்தைக் கொண்டாடும் ஆருத்ரா தரிசனம். சிதம்பரத்தில் மிகச் சிறப்பு; வீடுகளில் திருவாதிரைக் களி செய்கிறோம்.",
    },
  },
  "hanuman-jayanthi": {
    tail: { en: "Margazhi Amavasai Time", ta: "மார்கழி அமாவாசை நேரம்" },
    about: {
      en: "In the Tamil tradition, Hanuman Jayanthi is celebrated on Margazhi Amavasai. Hanuman temples such as Namakkal offer vadai malai and special abhishekam.",
      ta: "தமிழ் மரபில் மார்கழி அமாவாசையன்று அனுமன் ஜெயந்தி கொண்டாடப்படுகிறது. நாமக்கல் போன்ற ஆஞ்சநேயர் கோயில்களில் வடை மாலை, சிறப்பு அபிஷேகம் நடைபெறுகின்றன.",
    },
  },
};
