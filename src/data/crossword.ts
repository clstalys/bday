export interface CellData {
  r: number;
  c: number;
  letter: string;
}

export const CROSSWORD_DATA: CellData[] = [

  // ======================
  // MENDATAR
  // ======================

  // DELAPAN
  ...Array.from("delapa").map((l, i) => ({ r: 0, c: 0 + i, letter: l })),

  // ENAMBELAS
  ...Array.from("Enambelas").map((l, i) => ({ r: 2, c: 5 + i, letter: l })),

  // NATANSMP4?
  ...Array.from("Natansmp4?").map((l, i) => ({ r: 4, c: 4 + i, letter: l })),

  // KARINA
  ...Array.from("karina").map((l, i) => ({ r: 6, c: 2 + i, letter: l })),

  // LYSIACALLYSTADHARMAWAN (FIX ALIGN)
  ...Array.from("ysiacallystadharmawan").map((l, i) => ({
    r: 8,
    c: 6 + i,   // geser 1 kolom ke kanan
    letter: l
  })),
  // ENAK
  ...Array.from("enak").map((l, i) => ({ r: 10, c: 6 + i, letter: l })),

  // STARLIGHT
  ...Array.from("tarlight").map((l, i) => ({ r: 4, c: 19 + i, letter: l })),

  // 8MARET
  ...Array.from("8maret").map((l, i) => ({ r: -1, c: 17 + i, letter: l })),



  // ======================
  // MENURUN
  // ======================

  // DUAPULUHSATU
  ...Array.from("uapuluhsatu").map((l, i) => ({ r: 1 + i, c: 0, letter: l })),

  // MAKASIH
  ...Array.from("ma asih").map((l, i) => ({ r: 4 + i, c: 2, letter: l })),

  // NTAWLEE
  ...Array.from("ntnatanwlee").map((l, i) => ({ r: 0 + i, c: 6, letter: l })),

  // MRDIY
  ...Array.from("mrdi").map((l, i) => ({ r: 4 + i, c: 15, letter: l })),

  // MARKOSTEFNUS
  ...Array.from("arkostef nus").map((l, i) => ({ r: 0 + i, c: 18, letter: l })),

  // REACT
  ...Array.from("reac").map((l, i) => ({ r: 0 + i, c: 26, letter: l })),

  // AEH
  ...Array.from("a eh").map((l, i) => ({ r: 7 + i, c: 27, letter: l })),
]

export const CELL_NUMBERS: Record<string, number> = {

  // ===== MENDATAR =====
  "0-0": 1,      // DELAPAN
  "2-5": 2,      // ENAMBELAS
  "4-4": 3,      // NATANSMP4?
  "6-2": 4,      // KARINA
  "8-6": 5,      // LYSIACALLY...
  "10-6": 8,     // ENAK
  "-1-17": 6,    // 8MARET
  "4-18": 7,     // STARLIGHT

  // ===== MENURUN =====
  "4-2": 2,
  "0-6": 3,
  "4-15": 4,
  "0-18": 5,
  "0-26": 6,
  "7-27": 7,
};