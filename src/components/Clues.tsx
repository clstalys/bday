interface Props {
  type: "mendatar" | "menurun";
}

const mendatar = [
  "1. KERJA INI DULUAN! di buku yang kukasih ada berapa halaman yang aku gambar",
  "2. dah berapa bulan kau sm aku",
  "3. pasar lama... sate ular...",
  "4. commander gacor menurutku HAHAHA mampus apa hayo",
  "5. me my name lengkap gweh",
  "6. oiya tgl brp sih ini",
  "7. kita ketemu dimana dah kok bs ketemu y",
  "8. masakan aku itu ga ....",
];

const menurun = [
  "1. tua bener, umur brp sih?",
  "2. web ini buat aku belajar jg sih, jadi .......",
  "3. password :p",
  "4. barang pertama yang kubeli buat kamu, beli dimana?",
  "5. eh lupa nama lu siapa dh?",
  "6. ini bikin web pake apa coba?",
  "7. knp sih mau sama aku",
];

export default function Clues({ type }: Props) {
  const data = type === "mendatar" ? mendatar : menurun;

  return (
    <div className="w-full max-w-sm">
      <h2 className="text-xl font-semibold mb-4 capitalize">
        {type}:
      </h2>

      <div className="space-y-2 text-sm leading-relaxed">
        {data.map((clue, index) => (
          <p
            key={index}
            className="whitespace-normal break-words"
          >
            {clue}
          </p>
        ))}
      </div>
    </div>
  );
}