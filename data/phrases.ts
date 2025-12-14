import { Phrase } from '../types';

/**
 * ==========================================
 *  AUDIO GUIDE
 * ==========================================
 * 
 * OPTION A: AUTOMATIC (Easiest)
 * -----------------------------
 * 1. Name your file: "{id}_sarawak.mp3" (e.g., e1_sarawak.mp3)
 * 2. Put it in: public/audio/
 * 3. DONE! You don't need to write any code here.
 * 
 * OPTION B: MANUAL (Custom Names)
 * -------------------------------
 * If you named your file something else (e.g., "my_voice.mp3"), 
 * you must add the 'audioOriginal' or 'audioTranslated' line below.
 */

export const PHRASES: Phrase[] = [
  // Emergency
  { 
    id: 'e1', 
    category: 'Emergency', 
    original: 'Tolong kamek!', 
    translated: 'உதவி செய்யுங்கள்!', 
    romanized: 'Udavi seyyungal!',
    
    // EXAMPLE: How to write the code for a custom file:
    // audioOriginal: '/audio/my_custom_recording.mp3', 
    // audioTranslated: '/audio/tamil_recording_v2.mp3',
  },
  { id: 'e2', category: 'Emergency', original: 'Kamek mok mintak tolong', translated: 'எனக்கு உதவி வேண்டும்', romanized: 'Enakku udhavi vendum' },
  { id: 'e3', category: 'Emergency', original: 'Kamek lukak', translated: 'நான் காயமடைந்தேன்', romanized: 'Naan kaayamadaindhen' },
  { id: 'e4', category: 'Emergency', original: 'Hospital ya dekat sine?', translated: 'மருத்துவமனை எங்கே?', romanized: 'Maruththuvamanai engae?' },
  { id: 'e5', category: 'Emergency', original: 'Kamek sesat', translated: 'நான் தொலைந்துவிட்டேன்', romanized: 'Naan tholaindhuvittEn' },
  { id: 'e6', category: 'Emergency', original: 'Tolong tunggah ambulan', translated: 'ஆம்புலன்ஸை அழைக்கவும்.', romanized: 'Ambulance-ai azhaikkavum' },
  { id: 'e7', category: 'Emergency', original: 'Sine jamban?', translated: 'கழிவறை எங்கு உள்ளது?', romanized: 'Kazhivarai engae ulladhu?' },
  { id: 'e8', category: 'Emergency', original: 'Dompet kamek ilang', translated: 'என் பணப்பை தொலைந்தது', romanized: 'En panappai tholaindhadhU' },
  { id: 'e9', category: 'Emergency', original: 'Telefon kamek ilang', translated: 'என் கைபேசி தொலைந்தது', romanized: 'En kaipesi tholaindhadhU' },
  { id: 'e10', category: 'Emergency', original: 'Tolong, kamek sik sehat', translated: 'நான் உடம்பு சரியில்லை', romanized: 'Naan udambu sariyillai' },

  // Directions
  { id: 'd1', category: 'Directions', original: 'Kiri', translated: 'இடது', romanized: 'Idathu' },
  { id: 'd2', category: 'Directions', original: 'Kanan', translated: 'வலது', romanized: 'Valathu' },
  { id: 'd3', category: 'Directions', original: 'Depan', translated: 'நேராக', romanized: 'Neraaga' },
  { id: 'd4', category: 'Directions', original: 'Sine pasar?', translated: 'சந்தைக்கு எப்படி செல்வது?', romanized: 'Sandhaikku eppadi selvadhu?' },
  { id: 'd5', category: 'Directions', original: 'Sine hotel?', translated: 'ஹோட்டல் எங்கு உள்ளது?', romanized: 'Hotel engae ulladhu?' },
  { id: 'd6', category: 'Directions', original: 'Menaka jalan tok?', translated: 'இது சரியான பாதையா?', romanized: 'Ithu sariyana paadhaiyaa?' },
  { id: 'd7', category: 'Directions', original: 'Boleh tunjuk jalan?', translated: 'திசை சொல்ல முடியுமா?', romanized: 'Thisai solla mudiyumaa?' },
  { id: 'd8', category: 'Directions', original: 'Sine tempat tok?', translated: 'இது எங்கே?', romanized: 'Ithu engae?' },
  { id: 'd9', category: 'Directions', original: 'Camne pergi sitok?', translated: 'அங்கே எப்படி செல்லலாம்?', romanized: 'Angae eppadi sellalaam?' },
  { id: 'd10', category: 'Directions', original: 'Dekat ka jauh?', translated: 'இது அருகாமா அல்லது தூரமா?', romanized: 'Ithu arugamaa alladhu thooramaa?' },

  // Greetings
  { 
    id: 'g1', 
    category: 'Greetings', 
    original: 'Selamat pagi', 
    translated: 'காலை வணக்கம்', 
    romanized: 'Kaalai vanakkam'
  },
  { id: 'g2', category: 'Greetings', original: 'Kitak apa khabar?', translated: 'எப்படி இருக்கிறீர்கள்?', romanized: 'Eppadi irukkIrgal?' },
  { id: 'g3', category: 'Greetings', original: 'Lamak sik jumpa kitak', translated: 'நீண்ட நாட்களாக உங்களை பார்க்கவில்லை.', romanized: 'Neenda naadkalaaga ungala paarkkavillai' },
  { id: 'g4', category: 'Greetings', original: 'Terima Kasih', translated: 'நன்றி', romanized: 'Nandri' },
  { id: 'g5', category: 'Greetings', original: 'Sama-sama', translated: 'பரவாயில்லை', romanized: 'Paravaayillai' },
  { id: 'g6', category: 'Greetings', original: 'Kamek sehat', translated: 'நான் நலமாக இருக்கிறேன்', romanized: 'Naan nalamaga irukkiren' },
  { id: 'g7', category: 'Greetings', original: 'Selamat jalan', translated: 'நல்லபடி போங்கள்', romanized: 'Nallapadi pongal' },
  { id: 'g8', category: 'Greetings', original: 'Hati-hati di jalan', translated: 'வழியில் கவனமாக இருங்கள்', romanized: 'Vazhi-il gavanamaga irungal' },
  { id: 'g9', category: 'Greetings', original: 'Kitak dari sine?', translated: 'நீங்கள் எங்கிருந்து வந்தீர்கள்?', romanized: 'Neenga engirundhu vandhIrgal?' },
  { id: 'g10', category: 'Greetings', original: 'Kitak asal sine?', translated: 'உங்கள் பிறப்பு இடம் எது?', romanized: 'Ungal pirappu idam eadhu?' },

  // Date & Time
  { id: 't1', category: 'Date & Time', original: 'Kinektok jam pukol berapa?', translated: 'இப்போ நேரம் என்ன?', romanized: 'Ippo neram enna?' },
  { id: 't2', category: 'Date & Time', original: 'Haritok', translated: 'இன்று', romanized: 'Indru' },
  { id: 't3', category: 'Date & Time', original: 'Esok', translated: 'நாளை', romanized: 'Naalai' },
  { id: 't4', category: 'Date & Time', original: 'Semalam', translated: 'நேற்று', romanized: 'NetRu' },
  { id: 't5', category: 'Date & Time', original: 'Bila acara yatek?', translated: 'நிகழ்ச்சி எப்போது?', romanized: 'Nigazhchi eppodhu?' },
  { id: 't6', category: 'Date & Time', original: 'Berapa hari bulan tok?', translated: 'இன்று தேதி என்ன?', romanized: 'Indru thethi enna?' },
  { id: 't7', category: 'Date & Time', original: 'Kamek lambat', translated: 'நான் தாமதமானேன்', romanized: 'Naan thaamadhamaanaen' },
  { id: 't8', category: 'Date & Time', original: 'Hari tok hari apa?', translated: 'இன்று என்ன நாள்?', romanized: 'Indru enna naal?' },
  { id: 't9', category: 'Date & Time', original: 'Boleh tunggu sekejap?', translated: 'கொஞ்சம் காத்திருக்கவும்', romanized: 'Konjam kaaththirukkavum' },
  { id: 't10', category: 'Date & Time', original: 'Jumpa kitak esok', translated: 'நாளைக்கு சந்திப்போம்', romanized: 'Naalaikku sandhippom' },

  // Food & Beverages
  { id: 'f1', category: 'Food & Beverages', original: 'Kamek mok air', translated: 'எனக்கு தண்ணீர் வேண்டும்', romanized: 'Enakku thanNeer vendum' },
  { id: 'f2', category: 'Food & Beverages', original: 'Kamek vegetarian', translated: 'நான் சைவ உணவகன்', romanized: 'Naan saiva unavagan' },
  { id: 'f3', category: 'Food & Beverages', original: 'Tok pedas ka?', translated: 'இது காரம் தானா?', romanized: 'Ithu kaaram thanaa?' },
  { id: 'f4', category: 'Food & Beverages', original: 'Ada makanan tradisional ka?', translated: 'பாரம்பரிய உணவு இருக்கிறதா?', romanized: 'Paarampariya unavu irukkiradhaa?' },
  { id: 'f5', category: 'Food & Beverages', original: 'Tok makanan apa?', translated: 'இது என்ன உணவு?', romanized: 'Ithu enna unavu?' },
  { id: 'f6', category: 'Food & Beverages', original: 'Kamek kenyang', translated: 'நான் சாப்பிட்டு நிறைந்தேன்', romanized: 'Naan saappittu niraindhen' },
  { id: 'f7', category: 'Food & Beverages', original: 'Kamek lapar', translated: 'எனக்கு பசிக்கிறது', romanized: 'Enakku pasikkiradhu' },
  { id: 'f8', category: 'Food & Beverages', original: 'Boleh kamek tengok menu?', translated: 'மெனு பார்க்கலாமா?', romanized: 'Menu paarkkalaamaa?' },
  { id: 'f9', category: 'Food & Beverages', original: 'Kamek sik makan daging', translated: 'நான் மாமிசம் சாப்பிடமாட்டேன்', romanized: 'Naan maamisam saappidamaatten' },
  { id: 'f10', category: 'Food & Beverages', original: 'Nyaman makanan tok', translated: 'இந்த உணவு ருசியாக உள்ளது', romanized: 'Indha unavu rusiyaga ulladhu' },
];