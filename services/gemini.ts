
import { GoogleGenAI } from "@google/genai";

// Zachowujemy inicjalizację na wypadek przyszłych dynamicznych funkcji (np. czat z Doktorem)
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Funkcja generateElementMission jest teraz zbędna dla głównego flow gry, 
// ponieważ misje są pobierane z MISSIONS w App.tsx.
