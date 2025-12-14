import { GoogleGenAI } from "@google/genai";
import { PHRASES } from '../data/phrases';

// Initialize the Gemini client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Helper to normalize text for comparison
const normalize = (str: string) => str.toLowerCase().replace(/[.,/#!$%^&*;:{}=\-_`~()]/g,"").trim();

// Internal helper for offline lookup
const lookupLocalPhrase = (text: string, fromLang: string): string | null => {
  const input = normalize(text);

  const found = PHRASES.find(p => {
     if (fromLang === 'Sarawak') {
       return normalize(p.original) === input;
     } else {
       return normalize(p.translated) === input; 
     }
  });

  if (found) {
      if (fromLang === 'Sarawak') {
          return `${found.translated}\n(${found.romanized})`;
      }
      return found.original;
  }
  return null;
};

// NEW: Helper to find audio path if the text matches a known phrase
export const findAudioPath = (text: string): string | undefined => {
  const input = normalize(text);
  const phrase = PHRASES.find(p => 
    normalize(p.original) === input || 
    normalize(p.translated) === input
  );

  if (!phrase) return undefined;

  // Check which language it matches to return correct file
  if (normalize(phrase.original) === input) {
    return phrase.audioOriginal || `/audio/${phrase.id}_sarawak.mp3`;
  } else {
    return phrase.audioTranslated || `/audio/${phrase.id}_tamil.mp3`;
  }
}

export const translateText = async (text: string, fromLang: string = 'Sarawak', toLang: string = 'Tamil', isOffline: boolean = false): Promise<string> => {
  if (isOffline) {
    const localResult = lookupLocalPhrase(text, fromLang);
    if (localResult) {
      return localResult;
    }
    return "Offline mode: Phrase not found in local database.";
  }

  try {
    let prompt = '';

    if (toLang === 'Tamil') {
      prompt = `Translate the following text from ${fromLang} (which may include Iban, Sarawak Malay, Bidayuh, or local dialects) into Tamil. 
      
      Return the result in this specific format:
      [Tamil Script]
      ([Romanized Transliteration])

      Do not provide notes or explanations. Just the translation.
      
      Input: "${text}"`;
    } else {
      prompt = `Translate the following text from ${fromLang} into Sarawak languages (prioritize Iban or Sarawak Malay).
      
      Return the result in plain text.
      
      Do not provide notes or explanations. Just the translation.
      
      Input: "${text}"`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });
    
    return response.text?.trim() || "Translation failed.";
  } catch (error) {
    console.error("Online translation error:", error);
    const localResult = lookupLocalPhrase(text, fromLang);
    if (localResult) {
      return localResult;
    }
    throw error;
  }
};

/**
 * Smart Audio Player
 * STRICT MODE: Only plays local files if text matches a phrase in the phrasebook.
 * No Google API TTS. No Browser TTS fallback.
 */
export const playSmartAudio = async (text: string, localFilePath?: string): Promise<void> => {
  
  // 1. Determine Path: Use explicit path OR try to find one from the text
  const path = localFilePath || findAudioPath(text);

  // 2. Play Local File if exists
  if (path) {
    try {
      await new Promise<void>((resolve, reject) => {
        const audio = new Audio(path);
        
        // Success: When audio finishes playing, we consider it resolved
        audio.onended = () => resolve();

        // Failures: If file 404s or format is wrong
        audio.onerror = (e) => {
            console.warn("Local audio file failed to load:", path);
            reject("Local file error");
        };
        
        // Attempt Play
        const playPromise = audio.play();
        if (playPromise !== undefined) {
          playPromise.catch((err) => {
              console.warn("Audio play interrupted or failed:", err);
              reject(err);
          });
        }
      });
      return; 
    } catch (e) {
      console.log(`Could not play local audio for [${text}] at [${path}].`);
    }
  } else {
      console.log(`No local audio found for: "${text}". Skipping playback as per configuration.`);
  }
};

// Deprecated wrapper for backward compatibility
export const generateSpeech = async (text: string) => {
  return playSmartAudio(text);
};