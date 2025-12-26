
import { Mission } from './types';

export const MISSIONS: Record<number, Mission> = {
  1: {
    task: "ODPAL RAKIETĘ WODOROWĄ!",
    explanation: "Wodór jest paliwem dla rakiet kosmicznych.",
    funFact: "Wodór to najprostszy i najlżejszy atom we wszechświecie.",
    rewardXP: 100,
    difficulty: "Easy",
    gameType: "RUNNER",
    gameGoal: 1, // Numer atomowy 1
    gameItemName: "Paliwo"
  },
  2: {
    task: "ZŁAP BALONY Z HELEM!",
    explanation: "Hel jest lżejszy od powietrza, więc unosi balony.",
    funFact: "Hel nigdy nie zamarza pod normalnym ciśnieniem.",
    rewardXP: 110,
    difficulty: "Easy",
    gameType: "CATCHER",
    gameGoal: 2, // Numer atomowy 2
    gameItemName: "Hel"
  },
  3: {
    task: "NAŁADUJ BATERIĘ LITOWĄ!",
    explanation: "Lit jest sercem baterii w Twoim telefonie.",
    funFact: "Lit jest tak lekki, że mógłby pływać na oleju.",
    rewardXP: 120,
    difficulty: "Easy",
    gameType: "TAP_FEST",
    gameGoal: 3, // Numer atomowy 3
    gameItemName: "Energia"
  },
  4: {
    task: "KRYSZTAŁ BERYLU",
    explanation: "Beryl tworzy twarde struktury w szmaragdach.",
    funFact: "Beryl jest używany do budowy luster w teleskopach kosmicznych.",
    rewardXP: 130,
    difficulty: "Medium",
    gameType: "SEQUENCE",
    gameGoal: 4, // Numer atomowy 4
    gameItemName: "Struktura"
  },
  5: {
    task: "TARCZA BOROWA",
    explanation: "Bor chroni przed wysoką temperaturą w reaktorach.",
    funFact: "Bor jest twardy prawie tak jak diament.",
    rewardXP: 140,
    difficulty: "Medium",
    gameType: "DODGER",
    gameGoal: 5, // Numer atomowy 5
    gameItemName: "Neutrony"
  },
  6: {
    task: "WYDOBĄDŹ DIAMENTY!",
    explanation: "Węgiel pod ciśnieniem tworzy najtwardsze minerały.",
    funFact: "Węgiel jest podstawą wszystkich znanych form życia.",
    rewardXP: 150,
    difficulty: "Medium",
    gameType: "CATCHER",
    gameGoal: 6, // Numer atomowy 6
    gameItemName: "Diament"
  },
  7: {
    task: "AZOTOWY TEST",
    explanation: "Azot stanowi 78% powietrza, którym oddychasz.",
    funFact: "Ciekły azot zamraża owoce tak, że pękają jak szkło.",
    rewardXP: 100,
    difficulty: "Easy",
    gameType: "QUIZ",
    gameGoal: 7, // Numer atomowy 7 (symbolicznie)
    gameItemName: "Pytanie"
  },
  8: {
    task: "EKSPLOZJA TLENOWA",
    explanation: "Tlen jest niezbędny do procesu spalania.",
    funFact: "Wysokie stężenie tlenu sprawia, że wszystko płonie szybciej.",
    rewardXP: 160,
    difficulty: "Hard",
    gameType: "REACTION",
    gameGoal: 8, // Numer atomowy 8 (symbolicznie)
    gameItemName: "Ogień"
  },
  9: {
    task: "REAKTYWNY FLUOR",
    explanation: "Fluor reaguje z niemal każdą substancją.",
    funFact: "Fluor jest składnikiem pasty do zębów, chroniąc szkliwo.",
    rewardXP: 170,
    difficulty: "Hard",
    gameType: "DODGER",
    gameGoal: 9, // Numer atomowy 9
    gameItemName: "Kwas"
  },
  10: {
    task: "ROZŚWIETL NEON!",
    explanation: "Neon emituje jasne światło w reklamach.",
    funFact: "Neon jest gazem szlachetnym i nie tworzy związków.",
    rewardXP: 130,
    difficulty: "Medium",
    gameType: "TAP_FEST",
    gameGoal: 10, // Numer atomowy 10
    gameItemName: "Światło"
  },
  11: {
    task: "SÓD W WODZIE!",
    explanation: "Sód reaguje wybuchowo z wodą.",
    funFact: "Sód w połączeniu z chlorem tworzy zwykłą sól kuchenną.",
    rewardXP: 180,
    difficulty: "Medium",
    gameType: "REACTION",
    gameGoal: 11,
    gameItemName: "Wybuch"
  },
  12: {
    task: "FLESZ MAGNEZOWY",
    explanation: "Magnez spala się bardzo jasnym światłem.",
    funFact: "Magnez jest niezbędny dla zdrowia Twoich mięśni.",
    rewardXP: 170,
    difficulty: "Medium",
    gameType: "SEQUENCE",
    gameGoal: 12,
    gameItemName: "Błysk"
  },
  13: {
    task: "LOT ALUMINIUM",
    explanation: "Glin (Aluminium) jest kluczowy w budowie samolotów.",
    funFact: "Aluminium można poddawać recyklingowi w nieskończoność.",
    rewardXP: 150,
    difficulty: "Easy",
    gameType: "RUNNER",
    gameGoal: 13,
    gameItemName: "Skrzydło"
  },
  14: {
    task: "KRZEMOWY PROCESOR",
    explanation: "Krzem to podstawa całej współczesnej elektroniki.",
    funFact: "Krzem jest drugim najpowszechniejszym pierwiastkiem na Ziemi.",
    rewardXP: 180,
    difficulty: "Medium",
    gameType: "DODGER",
    gameGoal: 14,
    gameItemName: "Błąd"
  },
  15: {
    task: "ZAPAL ZAPAŁKĘ!",
    explanation: "Fosfor czerwony znajduje się na drasce pudełka zapałek.",
    funFact: "Fosfor jest niezbędny do budowy ludzkiego DNA.",
    rewardXP: 160,
    difficulty: "Medium",
    gameType: "TAP_FEST",
    gameGoal: 15,
    gameItemName: "Iskra"
  },
  16: {
    task: "ZAPACH SIARKI",
    explanation: "Siarka występuje w wulkanach i ma żółty kolor.",
    funFact: "Siarka była znana już w starożytności jako 'płonący kamień'.",
    rewardXP: 120,
    difficulty: "Easy",
    gameType: "QUIZ",
    gameGoal: 16,
    gameItemName: "Wulkan"
  },
  17: {
    task: "OCZYŚĆ BASEN CHLOREM",
    explanation: "Chlor zabija bakterie w wodzie basenowej.",
    funFact: "Chlor był używany jako pierwsza broń chemiczna w historii.",
    rewardXP: 190,
    difficulty: "Medium",
    gameType: "CATCHER",
    gameGoal: 17,
    gameItemName: "Bakteria"
  },
  18: {
    task: "SZLACHETNY ARGON",
    explanation: "Argon chroni żarówki przed przepaleniem.",
    funFact: "Argon to najtańszy i najczęstszy gaz szlachetny.",
    rewardXP: 140,
    difficulty: "Easy",
    gameType: "QUIZ",
    gameGoal: 18,
    gameItemName: "Gaz"
  },
  19: {
    task: "IMPULS POTASOWY",
    explanation: "Potas przesyła sygnały w Twoich nerwach.",
    funFact: "Banany są naturalnie bogate w potas.",
    rewardXP: 210,
    difficulty: "Hard",
    gameType: "REACTION",
    gameGoal: 19,
    gameItemName: "Nerw"
  },
  20: {
    task: "WZMOCNIJ KOŚCI!",
    explanation: "Wapń buduje Twoje kości i zęby.",
    funFact: "Ludzki szkielet zawiera około 1 kg czystego wapnia.",
    rewardXP: 200,
    difficulty: "Medium",
    gameType: "TAP_FEST",
    gameGoal: 20,
    gameItemName: "Mleko"
  },
  21: {
    task: "LOT SKANDEM",
    explanation: "Skand zwiększa wytrzymałość stopów lotniczych.",
    funFact: "Skand jest tak rzadki, że kosztuje więcej niż złoto.",
    rewardXP: 230,
    difficulty: "Hard",
    gameType: "RUNNER",
    gameGoal: 21,
    gameItemName: "Skand"
  },
  22: {
    task: "TYTANOWA WYTRZYMAŁOŚĆ",
    explanation: "Tytan jest używany w implantach medycznych.",
    funFact: "Tytan jest odporny na korozję tak bardzo, że nie rdzewieje w morzu.",
    rewardXP: 240,
    difficulty: "Medium",
    gameType: "SEQUENCE",
    gameGoal: 22,
    gameItemName: "Implant"
  },
  23: {
    task: "WANADOWY UNIK",
    explanation: "Wanad chroni stal przed pękaniem pod obciążeniem.",
    funFact: "Wanad jest niezbędny dla niektórych glonów morskich.",
    rewardXP: 210,
    difficulty: "Medium",
    gameType: "DODGER",
    gameGoal: 23,
    gameItemName: "Ciężar"
  },
  24: {
    task: "CHROMOWY POŁYSK",
    explanation: "Chrom nadaje samochodom piękny, lustrzany blask.",
    funFact: "Różne związki chromu mają niemal wszystkie kolory tęczy.",
    rewardXP: 180,
    difficulty: "Easy",
    gameType: "CATCHER",
    gameGoal: 24,
    gameItemName: "Chrom"
  },
  25: {
    task: "STAL MANGANOWA",
    explanation: "Mangan sprawia, że stal staje się niesamowicie twarda.",
    funFact: "Mangan jest kluczowy w procesie fotosyntezy u roślin.",
    rewardXP: 160,
    difficulty: "Easy",
    gameType: "QUIZ",
    gameGoal: 25,
    gameItemName: "Ruda"
  },
  26: {
    task: "MAGNES ŻELAZA",
    explanation: "Żelazo jest silnie przyciągane przez magnesy.",
    funFact: "Krew jest czerwona dzięki obecności atomów żelaza.",
    rewardXP: 220,
    difficulty: "Medium",
    gameType: "TAP_FEST",
    gameGoal: 26,
    gameItemName: "Metal"
  },
  27: {
    task: "KOBALTOWY BŁĘKIT",
    explanation: "Kobalt służy do produkcji głębokiego niebieskiego barwnika.",
    funFact: "Kobalt jest częścią witaminy B12.",
    rewardXP: 260,
    difficulty: "Hard",
    gameType: "SEQUENCE",
    gameGoal: 27,
    gameItemName: "Barwa"
  },
  28: {
    task: "NIKLOWA MONETA",
    explanation: "Nikiel jest odporny na korozję, dlatego bije się z niego monety.",
    funFact: "Niektóre osoby są uczulone na dotyk niklu.",
    rewardXP: 230,
    difficulty: "Medium",
    gameType: "DODGER",
    gameGoal: 28,
    gameItemName: "Rdza"
  },
  29: {
    task: "PRĄD W MIEDZI",
    explanation: "Miedź to najlepszy tani przewodnik elektryczności.",
    funFact: "Statuy Wolności jest pokryta cienką warstwą miedzi.",
    rewardXP: 240,
    difficulty: "Medium",
    gameType: "RUNNER",
    gameGoal: 29,
    gameItemName: "Kabel"
  },
  30: {
    task: "CYNKOWANIE STALI",
    explanation: "Cynk chroni dachy i rynny przed zardzewieniem.",
    funFact: "Cynk pomaga w gojeniu się ran na Twojej skórze.",
    rewardXP: 190,
    difficulty: "Easy",
    gameType: "CATCHER",
    gameGoal: 30,
    gameItemName: "Osłona"
  },
  31: {
    task: "TOPIENIE GALU",
    explanation: "Gal zmienia się w ciecz w temperaturze Twojego ciała.",
    funFact: "Gal może 'rozpuścić' aluminiową puszkę, niszcząc jej strukturę.",
    rewardXP: 280,
    difficulty: "Hard",
    gameType: "REACTION",
    gameGoal: 31,
    gameItemName: "Ciecz"
  },
  32: {
    task: "KOD GERMANOWY",
    explanation: "German był pierwszym materiałem na tranzystory.",
    funFact: "German jest przezroczysty dla światła podczerwonego.",
    rewardXP: 290,
    difficulty: "Hard",
    gameType: "SEQUENCE",
    gameGoal: 32,
    gameItemName: "Bit"
  },
  33: {
    task: "TOKSYCZNY ARSEN",
    explanation: "Arsen to historycznie najsłynniejsza trucizna.",
    funFact: "Małe ilości arsenu są naturalnie obecne w ryżu i jabłkach.",
    rewardXP: 300,
    difficulty: "Hard",
    gameType: "DODGER",
    gameGoal: 33,
    gameItemName: "Toksyna"
  },
  34: {
    task: "SELEN FOTOWOLTAICZNY",
    explanation: "Selen zamienia światło słoneczne na prąd.",
    funFact: "Selen pomaga Twojej tarczycy pracować prawidłowo.",
    rewardXP: 220,
    difficulty: "Medium",
    gameType: "CATCHER",
    gameGoal: 34,
    gameItemName: "Słońce"
  },
  35: {
    task: "BROMOWY TEST",
    explanation: "Brom to jedyny niemetal, który jest cieczą.",
    funFact: "Brom ma bardzo nieprzyjemny zapach, przypominający chlor.",
    rewardXP: 180,
    difficulty: "Easy",
    gameType: "QUIZ",
    gameGoal: 35,
    gameItemName: "Ciecz"
  },
  36: {
    task: "LASER KRYPTONOWY!",
    explanation: "Krypton zasila najsilniejsze lasery przemysłowe.",
    funFact: "Krypton jest 3 razy cięższy od powietrza.",
    rewardXP: 350,
    difficulty: "Hard",
    gameType: "RUNNER",
    gameGoal: 36,
    gameItemName: "Wiązka"
  }
};
