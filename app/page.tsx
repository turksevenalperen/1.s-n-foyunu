"use client"
import React, { useState, useEffect } from 'react';
import { Sparkles, Car, Users, Home, RotateCcw } from 'lucide-react';

// Type definitions
interface Kelime {
  kelime: string;
  ipucu: string;
}

interface Plaka {
  kod: string;
  il: string;
}

interface ComponentProps {
  onBack: () => void;
}

type GameState = 'oyun' | 'kazanıldı' | 'kaybedildi';
type SinifTipi = '1. SINIF' | '2. SINIF';

// Adam Asmaca Kelimeleri
const kelimeler = [
  { kelime: "ARABA", ipucu: "Tekerlekleri olan taşıt" },
  { kelime: "OKUL", ipucu: "Ders okuduğumuz yer" },
  { kelime: "KALEM", ipucu: "Onunla yazı yazarız" },
  { kelime: "KEDI", ipucu: "Miyavlayan hayvan" },
  { kelime: "KÖPEK", ipucu: "Havlayan dost hayvan" },
  { kelime: "ELMA", ipucu: "Kırmızı veya yeşil meyve" },
  { kelime: "MAVI", ipucu: "Gökyüzünün rengi" },
  { kelime: "GÜNEŞ", ipucu: "Gökte parlayan yıldız" },
  { kelime: "AY", ipucu: "Gece gökte görünür" },
  { kelime: "YILDIZ", ipucu: "Geceleyin gökte parlar" },
  { kelime: "DENIZ", ipucu: "Yüzdüğümüz tuzlu su" },
  { kelime: "BALINA", ipucu: "Denizdeki dev hayvan" },
  { kelime: "BALIK", ipucu: "Suda yaşar, yüzgeçleri var" },
  { kelime: "KURMAK", ipucu: "Su içmeyen deve" },
  { kelime: "FİL", ipucu: "Hortumu olan dev hayvan" },
  { kelime: "ASLAN", ipucu: "Ormanın kralı" },
  { kelime: "KARINCA", ipucu: "Çok çalışkan minik böcek" },
  { kelime: "KELEBEK", ipucu: "Renkli kanatlı böcek" },
  { kelime: "ÇIÇEK", ipucu: "Bahçede yetişir, güzel kokar" },
  { kelime: "AĞAÇ", ipucu: "Gölge veren yeşil bitki" },
  { kelime: "BULUT", ipucu: "Gökte beyaz pamuk gibi" },
  { kelime: "YAĞMUR", ipucu: "Gökten su damlar" },
  { kelime: "KAR", ipucu: "Kışın beyaz yağar" },
  { kelime: "OYUNCAK", ipucu: "Onunla oynarız" },
  { kelime: "TOP", ipucu: "Yuvarlak, onunla oynarız" },
  { kelime: "BEBEK", ipucu: "Küçük çocuk oyuncağı" },
  { kelime: "KITAP", ipucu: "Onu okuruz" },
  { kelime: "RESIM", ipucu: "Kağıda çizdiğimiz şey" },
  { kelime: "MÜZIK", ipucu: "Şarkı dinleriz" },
  { kelime: "DANS", ipucu: "Müzikle hareket ederiz" },
  { kelime: "PASTA", ipucu: "Doğum günlerinde yeriz" },
  { kelime: "DONDURMA", ipucu: "Yazın yediğimiz soğuk tatlı" },
  { kelime: "ÇİKOLATA", ipucu: "Kahverengi tatlı" },
  { kelime: "SÜT", ipucu: "İnekten elde edilir, içeriz" },
  { kelime: "EKMEK", ipucu: "Her gün yeriz, fırında yapılır" },
  { kelime: "PEYNIR", ipucu: "Sütten yapılır, kahvaltıda yeriz" },
  { kelime: "YUMURTA", ipucu: "Tavuk yumurtlar" },
  { kelime: "TAVUK", ipucu: "Gıdak gıdak der" },
  { kelime: "HOROZ", ipucu: "Sabah ötüşü bizi uyandırır" },
  { kelime: "ÖRDEK", ipucu: "Göldede yüzer, vak vak der" },
  { kelime: "KOYUN", ipucu: "Meee der, yünlü hayvan" },
  { kelime: "KEÇİ", ipucu: "Boynuzlu, dağda yaşar" },
  { kelime: "İNEK", ipucu: "Süt verir, möö der" },
  { kelime: "AT", ipucu: "Kişner, üstüne bineriz" },
  { kelime: "TAVŞAN", ipucu: "Uzun kulaklı, havuç sever" },
  { kelime: "SINCAP", ipucu: "Fındık sever, ağaca tırmanır" },
  { kelime: "FARE", ipucu: "Cık cık der, peynir sever" },
  { kelime: "KÖSTEBEK", ipucu: "Toprak altında yaşar" },
  { kelime: "KIRPI", ipucu: "Sırtı dikenli hayvan" },
  { kelime: "AYIÇOCUK", ipucu: "Bal seven tüylü hayvan" },
  { kelime: "PANDA", ipucu: "Siyah beyaz sevimli ayı" },
  { kelime: "ZÜRAFA", ipucu: "Çok uzun boynu var" },
  { kelime: "ZEBRA", ipucu: "Çizgili at gibi hayvan" },
  { kelime: "TİMSAH", ipucu: "Suda yaşar, keskin dişli" },
  { kelime: "KAPLUMBAĞA", ipucu: "Kabuğu olan yavaş hayvan" },
  { kelime: "KURBAĞA", ipucu: "Vırak vırak der, sıçrar" },
  { kelime: "YILAN", ipucu: "Sürünen hayvan" },
  { kelime: "KARTAL", ipucu: "Gökyüzünde süzülen büyük kuş" },
  { kelime: "GÜVERCIN", ipucu: "Gurrr der, parka gelir" },
  { kelime: "SERÇE", ipucu: "Küçük kahverengi kuş" },
  { kelime: "KARGA", ipucu: "Siyah, gak gak der" },
  { kelime: "PAPAĞAN", ipucu: "Renkli, konuşan kuş" },
  { kelime: "ŞAPKA", ipucu: "Başa takılır" },
  { kelime: "AYAKKABI", ipucu: "Ayağa giyilir" },
  { kelime: "GÖZLÜK", ipucu: "Gözlere takılır" },
  { kelime: "ÇANTA", ipucu: "Eşya taşırız" },
  { kelime: "PANTOLON", ipucu: "Bacağa giyilir" },
  { kelime: "GÖMLEK", ipucu: "Üste giyilir" },
  { kelime: "ETEK", ipucu: "Kızların giydiği" },
  { kelime: "MONT", ipucu: "Kışın giyeriz" },
  { kelime: "ELDIVEN", ipucu: "Ellere giyilir, kışın" },
  { kelime: "ATKIÇOCUK", ipucu: "Boyuna sarılır" },
  { kelime: "BERE", ipucu: "Başa giyilir, sıcak tutar" },
  { kelime: "ÇORAP", ipucu: "Ayağa giyilir" },
  { kelime: "PIJAMA", ipucu: "Uyurken giyeriz" },
  { kelime: "BISIKLET", ipucu: "İki tekerlekli, pedal çeviririz" },
  { kelime: "OTOBÜS", ipucu: "Büyük yolcu taşıtı" },
  { kelime: "TREN", ipucu: "Raylar üstünde gider" },
  { kelime: "UÇAK", ipucu: "Gökyüzünde uçar" },
  { kelime: "HELIKOPTER", ipucu: "Pervaneli uçan araç" },
  { kelime: "GEMI", ipucu: "Denizde yüzer, büyük" },
  { kelime: "TEKNE", ipucu: "Küçük deniz taşıtı" },
  { kelime: "AMBULANS", ipucu: "Hasta taşır" },
  { kelime: "İTFAİYE", ipucu: "Yangını söndürür" },
  { kelime: "POLİS", ipucu: "Güvenliğimizi sağlar" },
  { kelime: "DOKTOR", ipucu: "Hastaları iyileştirir" },
  { kelime: "ÖĞRETMEN", ipucu: "Okulda ders verir" },
  { kelime: "AŞÇI", ipucu: "Yemek pişirir" },
  { kelime: "BERBER", ipucu: "Saç keser" },
  { kelime: "POSTACI", ipucu: "Mektup getirir" },
  { kelime: "BAHÇIVAN", ipucu: "Çiçeklere bakar" },
  { kelime: "KASAP", ipucu: "Et satar" },
  { kelime: "MARKET", ipucu: "Alışveriş yaparız" },
  { kelime: "PARK", ipucu: "Oyun oynadığımız yeşil alan" },
  { kelime: "HASTANE", ipucu: "Hastaların gittiği yer" },
  { kelime: "KÜTÜPHANE", ipucu: "Kitapların olduğu yer" },
  { kelime: "MÜZEÇİK", ipucu: "Eski eşyaların olduğu yer" },
  { kelime: "SINEMA", ipucu: "Film izlediğimiz yer" },
  { kelime: "TIYATRO", ipucu: "Oyun izlediğimiz yer" }
];

// Plaka Kodları
const plakalar = [
  { kod: "01", il: "ADANA" }, { kod: "02", il: "ADIYAMAN" }, { kod: "03", il: "AFYONKARAHİSAR" },
  { kod: "04", il: "AĞRI" }, { kod: "05", il: "AMASYA" }, { kod: "06", il: "ANKARA" },
  { kod: "07", il: "ANTALYA" }, { kod: "08", il: "ARTVİN" }, { kod: "09", il: "AYDIN" },
  { kod: "10", il: "BALIKESİR" }, { kod: "11", il: "BİLECİK" }, { kod: "12", il: "BİNGÖL" },
  { kod: "13", il: "BİTLİS" }, { kod: "14", il: "BOLU" }, { kod: "15", il: "BURDUR" },
  { kod: "16", il: "BURSA" }, { kod: "17", il: "ÇANAKKALE" }, { kod: "18", il: "ÇANKIRI" },
  { kod: "19", il: "ÇORUM" }, { kod: "20", il: "DENİZLİ" }, { kod: "21", il: "DİYARBAKIR" },
  { kod: "22", il: "EDİRNE" }, { kod: "23", il: "ELAZIĞ" }, { kod: "24", il: "ERZİNCAN" },
  { kod: "25", il: "ERZURUM" }, { kod: "26", il: "ESKİŞEHİR" }, { kod: "27", il: "GAZİANTEP" },
  { kod: "28", il: "GİRESUN" }, { kod: "29", il: "GÜMÜŞHANE" }, { kod: "30", il: "HAKKARİ" },
  { kod: "31", il: "HATAY" }, { kod: "32", il: "ISPARTA" }, { kod: "33", il: "MERSİN" },
  { kod: "34", il: "İSTANBUL" }, { kod: "35", il: "İZMİR" }, { kod: "36", il: "KARS" },
  { kod: "37", il: "KASTAMONU" }, { kod: "38", il: "KAYSERİ" }, { kod: "39", il: "KIRKLARELİ" },
  { kod: "40", il: "KIRŞEHİR" }, { kod: "41", il: "KOCAELİ" }, { kod: "42", il: "KONYA" },
  { kod: "43", il: "KÜTAHYA" }, { kod: "44", il: "MALATYA" }, { kod: "45", il: "MANİSA" },
  { kod: "46", il: "KAHRAMANMARAŞ" }, { kod: "47", il: "MARDİN" }, { kod: "48", il: "MUĞLA" },
  { kod: "49", il: "MUŞ" }, { kod: "50", il: "NEVŞEHİR" }, { kod: "51", il: "NİĞDE" },
  { kod: "52", il: "ORDU" }, { kod: "53", il: "RİZE" }, { kod: "54", il: "SAKARYA" },
  { kod: "55", il: "SAMSUN" }, { kod: "56", il: "SİİRT" }, { kod: "57", il: "SİNOP" },
  { kod: "58", il: "SİVAS" }, { kod: "59", il: "TEKİRDAĞ" }, { kod: "60", il: "TOKAT" },
  { kod: "61", il: "TRABZON" }, { kod: "62", il: "TUNCELİ" }, { kod: "63", il: "ŞANLIURFA" },
  { kod: "64", il: "UŞAK" }, { kod: "65", il: "VAN" }, { kod: "66", il: "YOZGAT" },
  { kod: "67", il: "ZONGULDAK" }, { kod: "68", il: "AKSARAY" }, { kod: "69", il: "BAYBURT" },
  { kod: "70", il: "KARAMAN" }, { kod: "71", il: "KIRIKKALE" }, { kod: "72", il: "BATMAN" },
  { kod: "73", il: "ŞIRNAK" }, { kod: "74", il: "BARTIN" }, { kod: "75", il: "ARDAHAN" },
  { kod: "76", il: "IĞDIR" }, { kod: "77", il: "YALOVA" }, { kod: "78", il: "KARABBİK" },
  { kod: "79", il: "KİLİS" }, { kod: "80", il: "OSMANİYE" }, { kod: "81", il: "DÜZCE" }
];

// Kura İsimleri (Sınıflara Göre)
const sinifListesi = {
  "1. SINIF": ["UMAY", "HAKAN", "ZEHRA", "GÜLDER", "ELİF"],
  "2. SINIF": ["SEMA", "BERAT", "HANAN", "AYNUR FATMA", "FERİDE", "YUNUS EMRE"]
};

// Görevler Listesi
const gorevler = [
  "Bir kez dön.",
  "Dizine dokun.",
  "Sarı bir boya bul.",
  "Kollarını kaldır.",
  "Dilini çıkar.",
  "Kulaklarına dokun.",
  "İki kere el salla",
  "Birine sarıl.",
  "Gözlerini kıvır aç.",
  "Kalemini kaldır.",
  "Arkaya dön.",
  "Çantana dokun.",
  "Masaya dokun.",
  "Yanaklarına dokun.",
  "Mor kalem bul.",
  "Üç kez atla.",
  "Sol elini kaldır.",
  "Kırmızı bir boya bul.",
  "Burnuna dokun.",
  "Uzun saçlı birini bul",
  "Saçını çek.",
  "Kısa saçlı birini bul",
  "Bir adım ileri.",
  "Arkana bak."
];

// Adam Asmaca Bileşeni
const AdamAsmaca = ({ onBack }: ComponentProps) => {
  const [oyun, setOyun] = useState<Kelime | null>(null);
  const [tahmin, setTahmin] = useState<string>('');
  const [hataSayisi, setHataSayisi] = useState<number>(0);
  const [kullanılanHarfler, setKullanılanHarfler] = useState<string[]>([]);
  const [durum, setDurum] = useState<GameState>('oyun'); // oyun, kazanıldı, kaybedildi

  const yeniOyun = () => {
    const rastgele = kelimeler[Math.floor(Math.random() * kelimeler.length)];
    setOyun(rastgele);
    setHataSayisi(0);
    setKullanılanHarfler([]);
    setDurum('oyun');
    setTahmin('');
  };

  useEffect(() => {
    yeniOyun();
  }, []);

  const harfKontrol = (harf: string) => {
    if (!oyun || durum !== 'oyun' || kullanılanHarfler.includes(harf)) return;

    const yeniHarfler = [...kullanılanHarfler, harf];
    setKullanılanHarfler(yeniHarfler);

    if (!oyun.kelime.includes(harf)) {
      const yeniHata = hataSayisi + 1;
      setHataSayisi(yeniHata);
      if (yeniHata >= 6) {
        setDurum('kaybedildi');
      }
    } else {
      const tamamMı = oyun.kelime.split('').every((h: string) => 
        yeniHarfler.includes(h) || h === ' '
      );
      if (tamamMı) {
        setDurum('kazanıldı');
      }
    }
  };

  const tahminGonder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tahmin) return;
    
    const temizTahmin = tahmin.toUpperCase().replace(/[^A-ZÇĞİÖŞÜ]/g, '');
    if (temizTahmin.length >= 1) {
      harfKontrol(temizTahmin[0]);
      setTahmin('');
    }
  };

  const AdamCizim = ({ hata }: { hata: number }) => (
    <svg width="200" height="250" className="mx-auto">
      <line x1="20" y1="230" x2="180" y2="230" stroke="#8B4513" strokeWidth="4"/>
      <line x1="50" y1="230" x2="50" y2="20" stroke="#8B4513" strokeWidth="4"/>
      <line x1="50" y1="20" x2="130" y2="20" stroke="#8B4513" strokeWidth="4"/>
      <line x1="130" y1="20" x2="130" y2="50" stroke="#8B4513" strokeWidth="4"/>
      
      {hata >= 1 && <circle cx="130" cy="70" r="20" fill="#FFD700" stroke="#FF6B6B" strokeWidth="3"/>}
      {hata >= 1 && <circle cx="122" cy="65" r="3" fill="#000"/>}
      {hata >= 1 && <circle cx="138" cy="65" r="3" fill="#000"/>}
      {hata >= 1 && <path d="M 120 78 Q 130 82 140 78" stroke="#000" strokeWidth="2" fill="none"/>}
      
      {hata >= 2 && <line x1="130" y1="90" x2="130" y2="150" stroke="#4ECDC4" strokeWidth="4"/>}
      {hata >= 3 && <line x1="130" y1="100" x2="100" y2="130" stroke="#FF6B6B" strokeWidth="4"/>}
      {hata >= 4 && <line x1="130" y1="100" x2="160" y2="130" stroke="#FF6B6B" strokeWidth="4"/>}
      {hata >= 5 && <line x1="130" y1="150" x2="110" y2="190" stroke="#95E1D3" strokeWidth="4"/>}
      {hata >= 6 && <line x1="130" y1="150" x2="150" y2="190" stroke="#95E1D3" strokeWidth="4"/>}
    </svg>
  );

  if (!oyun) return <div>Yükleniyor...</div>;

  return (
    <div className="min-h-screen p-6" style={{
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <button 
        onClick={onBack}
        className="mb-6 px-6 py-3 bg-white text-purple-600 rounded-full font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
      >
        ← Ana Menü
      </button>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6">
          <h2 className="text-4xl font-black text-center mb-4" style={{
            background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>🎮 ADAM ASMACA 🎮</h2>
          
          <div className="bg-yellow-100 rounded-2xl p-4 mb-6 border-4 border-yellow-400">
            <p className="text-center text-xl font-bold text-purple-700">
              💡 İPUCU: {oyun.ipucu}
            </p>
          </div>

          <AdamCizim hata={hataSayisi} />

          <div className="flex justify-center gap-2 mb-8 flex-wrap">
            {oyun.kelime.split('').map((harf: string, idx: number) => (
              <div key={idx} className="relative">
                {harf === ' ' ? (
                  <div className="w-4"></div>
                ) : (
                  <div className="w-12 h-16 border-b-4 border-purple-600 flex items-end justify-center pb-2">
                    <span className="text-3xl font-black text-purple-700">
                      {kullanılanHarfler.includes(harf) ? harf : ''}
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {durum === 'oyun' && (
            <>
              <div className="mb-6">
                <div className="flex gap-4 justify-center items-center">
                  <input
                    type="text"
                    value={tahmin}
                    onChange={(e) => setTahmin(e.target.value.toUpperCase())}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        tahminGonder(e);
                      }
                    }}
                    maxLength={1}
                    placeholder="H"
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="characters"
                    className="w-20 h-20 text-4xl font-black text-center border-4 border-purple-400 rounded-2xl focus:border-pink-500 focus:outline-none uppercase"
                    style={{ textTransform: 'uppercase' }}
                  />
                  <button 
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      tahminGonder(e);
                    }}
                    className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xl font-black rounded-2xl shadow-lg active:scale-95 transition-all"
                  >
                    TAHMİN ET!
                  </button>
                </div>
              </div>

              <div className="text-center mb-4">
                <p className="text-lg font-bold text-red-600">
                  ❌ Kalan Hak: {6 - hataSayisi}
                </p>
              </div>
            </>
          )}

          {durum === 'kazanıldı' && (
            <div className="text-center space-y-4">
              <p className="text-5xl mb-4">🎉🎊🎈</p>
              <p className="text-3xl font-black text-green-600">KAZANDIN!</p>
              <p className="text-2xl font-bold text-purple-700">
                Kelime: {oyun.kelime}
              </p>
              <button 
                onClick={yeniOyun}
                className="px-8 py-4 bg-gradient-to-r from-green-400 to-blue-500 text-white text-xl font-black rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
              >
                YENİ KELİME! 🎮
              </button>
            </div>
          )}

          {durum === 'kaybedildi' && (
            <div className="text-center space-y-4">
              <p className="text-5xl mb-4">😢</p>
              <p className="text-3xl font-black text-red-600">KAYBETTİN!</p>
              <p className="text-2xl font-bold text-purple-700">
                Kelime: {oyun.kelime}
              </p>
              <button 
                onClick={yeniOyun}
                className="px-8 py-4 bg-gradient-to-r from-orange-400 to-red-500 text-white text-xl font-black rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
              >
                TEKRAR DENE! 🔄
              </button>
            </div>
          )}

          {kullanılanHarfler.length > 0 && (
            <div className="mt-6">
              <p className="text-center font-bold text-purple-700 mb-2">Kullanılan Harfler:</p>
              <div className="flex flex-wrap justify-center gap-2">
                {kullanılanHarfler.map((harf: string, idx: number) => (
                  <span 
                    key={idx}
                    className="w-10 h-10 flex items-center justify-center bg-purple-200 text-purple-700 font-bold rounded-lg border-2 border-purple-400"
                  >
                    {harf}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Plaka Tahmin Oyunu
const PlakaTahmin = ({ onBack }: ComponentProps) => {
  const [oyun, setOyun] = useState<Plaka | null>(null);
  const [tahmin, setTahmin] = useState<string>('');
  const [hataSayisi, setHataSayisi] = useState<number>(0);
  const [durum, setDurum] = useState<GameState>('oyun');

  const yeniOyun = () => {
    const rastgele = plakalar[Math.floor(Math.random() * plakalar.length)];
    setOyun(rastgele);
    setHataSayisi(0);
    setDurum('oyun');
    setTahmin('');
  };

  useEffect(() => {
    yeniOyun();
  }, []);

  const tahminGonder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tahmin || !oyun) return;
    
    const temizTahmin = tahmin.toUpperCase().trim().replace(/[^A-ZÇĞİÖŞÜ]/g, '');
    
    if (temizTahmin.length > 0) {
      if (temizTahmin === oyun.il) {
        setDurum('kazanıldı');
      } else {
        const yeniHata = hataSayisi + 1;
        setHataSayisi(yeniHata);
        if (yeniHata >= 6) {
          setDurum('kaybedildi');
        } else {
          setTahmin('');
        }
      }
    }
  };

  const AdamCizim = ({ hata }: { hata: number }) => (
    <svg width="200" height="250" className="mx-auto">
      <line x1="20" y1="230" x2="180" y2="230" stroke="#8B4513" strokeWidth="4"/>
      <line x1="50" y1="230" x2="50" y2="20" stroke="#8B4513" strokeWidth="4"/>
      <line x1="50" y1="20" x2="130" y2="20" stroke="#8B4513" strokeWidth="4"/>
      <line x1="130" y1="20" x2="130" y2="50" stroke="#8B4513" strokeWidth="4"/>
      
      {hata >= 1 && <circle cx="130" cy="70" r="20" fill="#FFD700" stroke="#FF6B6B" strokeWidth="3"/>}
      {hata >= 1 && <circle cx="122" cy="65" r="3" fill="#000"/>}
      {hata >= 1 && <circle cx="138" cy="65" r="3" fill="#000"/>}
      {hata >= 1 && <path d="M 120 78 Q 130 82 140 78" stroke="#000" strokeWidth="2" fill="none"/>}
      
      {hata >= 2 && <line x1="130" y1="90" x2="130" y2="150" stroke="#4ECDC4" strokeWidth="4"/>}
      {hata >= 3 && <line x1="130" y1="100" x2="100" y2="130" stroke="#FF6B6B" strokeWidth="4"/>}
      {hata >= 4 && <line x1="130" y1="100" x2="160" y2="130" stroke="#FF6B6B" strokeWidth="4"/>}
      {hata >= 5 && <line x1="130" y1="150" x2="110" y2="190" stroke="#95E1D3" strokeWidth="4"/>}
      {hata >= 6 && <line x1="130" y1="150" x2="150" y2="190" stroke="#95E1D3" strokeWidth="4"/>}
    </svg>
  );

  if (!oyun) return <div>Yükleniyor...</div>;

  return (
    <div className="min-h-screen p-6" style={{
      background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    }}>
      <button 
        onClick={onBack}
        className="mb-6 px-6 py-3 bg-white text-pink-600 rounded-full font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
      >
        ← Ana Menü
      </button>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <h2 className="text-4xl font-black text-center mb-6" style={{
            background: 'linear-gradient(45deg, #f093fb, #f5576c)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>🚗 PLAKA TAHMİN 🚗</h2>

          <div className="bg-blue-600 rounded-2xl p-6 mb-6 border-8 border-white shadow-xl">
            <div className="bg-white rounded-xl p-4 flex items-center justify-center gap-4">
              <div className="bg-blue-600 text-white px-3 py-1 rounded font-bold text-sm">TR</div>
              <div className="text-5xl font-black tracking-wider" style={{ fontFamily: 'monospace' }}>
                {oyun.kod} ABC 111
              </div>
            </div>
          </div>

          <AdamCizim hata={hataSayisi} />

          <div className="bg-yellow-100 rounded-2xl p-6 mb-6 border-4 border-yellow-400">
            <p className="text-center text-2xl font-bold text-purple-700">
              Bu plaka hangi ile ait?
            </p>
            <div className="flex justify-center gap-2 mt-4">
              {oyun.il.split('').map((_: string, idx: number) => (
                <div key={idx} className="w-10 h-12 border-b-4 border-purple-600"></div>
              ))}
            </div>
          </div>

          {durum === 'oyun' && (
            <>
              <div className="mb-6">
                <div className="flex flex-col gap-4 items-center">
                  <input
                    type="text"
                    value={tahmin}
                    onChange={(e) => setTahmin(e.target.value.toUpperCase())}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        tahminGonder(e);
                      }
                    }}
                    placeholder="İl adını yaz (örn: DÜZCE)"
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="characters"
                    className="w-full max-w-md px-6 py-4 text-2xl font-bold text-center border-4 border-pink-400 rounded-2xl focus:border-purple-500 focus:outline-none uppercase"
                  />
                  <button 
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      tahminGonder(e);
                    }}
                    className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xl font-black rounded-2xl shadow-lg active:scale-95 transition-all"
                  >
                    TAHMİN ET! 🎯
                  </button>
                </div>
              </div>

              <div className="text-center">
                <p className="text-lg font-bold text-red-600">
                  ❌ Kalan Hak: {6 - hataSayisi}
                </p>
              </div>
            </>
          )}

          {durum === 'kazanıldı' && (
            <div className="text-center space-y-4">
              <p className="text-5xl mb-4">🎉🚗🎊</p>
              <p className="text-3xl font-black text-green-600">DOĞRU CEVAP!</p>
              <p className="text-2xl font-bold text-purple-700">
                {oyun.kod} - {oyun.il}
              </p>
              <button 
                onClick={yeniOyun}
                className="px-8 py-4 bg-gradient-to-r from-green-400 to-blue-500 text-white text-xl font-black rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
              >
                YENİ PLAKA! 🚙
              </button>
            </div>
          )}

          {durum === 'kaybedildi' && (
            <div className="text-center space-y-4">
              <p className="text-5xl mb-4">😢</p>
              <p className="text-3xl font-black text-red-600">KAYBETTİN!</p>
              <p className="text-2xl font-bold text-purple-700">
                Doğru Cevap: {oyun.kod} - {oyun.il}
              </p>
              <button 
                onClick={yeniOyun}
                className="px-8 py-4 bg-gradient-to-r from-orange-400 to-red-500 text-white text-xl font-black rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
              >
                TEKRAR DENE! 🔄
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Kura Çekme
const KuraCekme = ({ onBack }: ComponentProps) => {
  const [secilenSinif, setSecilenSinif] = useState<SinifTipi | null>(null);
  const [secilenIsim, setSecilenIsim] = useState<string | null>(null);
  const [secilenGorev, setSecilenGorev] = useState<string | null>(null);
  const [animasyon, setAnimasyon] = useState<boolean>(false);
  const [secilenOgrenciler1, setSecilenOgrenciler1] = useState<string[]>([]);
  const [secilenOgrenciler2, setSecilenOgrenciler2] = useState<string[]>([]);

  const sinifSec = (sinif: SinifTipi) => {
    setSecilenSinif(sinif);
    setSecilenIsim(null);
    setSecilenGorev(null);
  };

  const kuraCek = () => {
    if (!secilenSinif) return;
    
    const mevcutSinifOgrencileri = sinifListesi[secilenSinif];
    const secilenler = secilenSinif === "1. SINIF" ? secilenOgrenciler1 : secilenOgrenciler2;
    const kalanOgrenciler = mevcutSinifOgrencileri.filter((isim: string) => !secilenler.includes(isim));
    
    if (kalanOgrenciler.length === 0) {
      alert(`🎉 ${secilenSinif} - Tüm öğrenciler seçildi! Liste sıfırlanıyor...`);
      if (secilenSinif === "1. SINIF") {
        setSecilenOgrenciler1([]);
      } else {
        setSecilenOgrenciler2([]);
      }
      return;
    }

    setAnimasyon(true);
    setSecilenIsim(null);
    setSecilenGorev(null);
    
    setTimeout(() => {
      const rastgeleIsim = kalanOgrenciler[Math.floor(Math.random() * kalanOgrenciler.length)];
      const rastgeleGorev = gorevler[Math.floor(Math.random() * gorevler.length)];
      
      setSecilenIsim(rastgeleIsim);
      setSecilenGorev(rastgeleGorev);
      
      if (secilenSinif === "1. SINIF") {
        setSecilenOgrenciler1([...secilenOgrenciler1, rastgeleIsim]);
      } else {
        setSecilenOgrenciler2([...secilenOgrenciler2, rastgeleIsim]);
      }
      setAnimasyon(false);
    }, 2000);
  };

  const sifirla = () => {
    if (secilenSinif === "1. SINIF") {
      setSecilenOgrenciler1([]);
    } else {
      setSecilenOgrenciler2([]);
    }
    setSecilenIsim(null);
    setSecilenGorev(null);
  };

  const anaMenuyeDon = () => {
    setSecilenSinif(null);
    setSecilenIsim(null);
    setSecilenGorev(null);
  };

  // Sınıf seçim ekranı
  if (!secilenSinif) {
    return (
      <div className="min-h-screen p-6" style={{
        background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
      }}>
        <button 
          onClick={onBack}
          className="mb-6 px-6 py-3 bg-white text-orange-600 rounded-full font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
        >
          ← Ana Menü
        </button>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
            <h2 className="text-4xl font-black mb-8" style={{
              background: 'linear-gradient(45deg, #ffecd2, #fcb69f)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>🎲 KURA ÇEKİMİ 🎲</h2>

            <p className="text-2xl font-bold text-purple-700 mb-8">Hangi sınıf için kura çekeceksiniz?</p>

            <div className="grid md:grid-cols-2 gap-8">
              <button
                onClick={() => sinifSec("1. SINIF")}
                className="group bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl shadow-2xl p-12 hover:shadow-3xl transform hover:scale-105 transition-all border-8 border-white"
              >
                <div className="text-8xl mb-4">1️⃣</div>
                <h3 className="text-4xl font-black text-white mb-4">1. SINIF</h3>
                <p className="text-xl font-bold text-blue-100">{sinifListesi["1. SINIF"].length} Öğrenci</p>
                <div className="mt-4 flex flex-wrap gap-2 justify-center">
                  {sinifListesi["1. SINIF"].map((isim: string, idx: number) => (
                    <span key={idx} className="px-3 py-1 bg-white text-blue-600 rounded-full text-sm font-bold">
                      {isim}
                    </span>
                  ))}
                </div>
              </button>

              <button
                onClick={() => sinifSec("2. SINIF")}
                className="group bg-gradient-to-br from-green-400 to-green-600 rounded-3xl shadow-2xl p-12 hover:shadow-3xl transform hover:scale-105 transition-all border-8 border-white"
              >
                <div className="text-8xl mb-4">2️⃣</div>
                <h3 className="text-4xl font-black text-white mb-4">2. SINIF</h3>
                <p className="text-xl font-bold text-green-100">{sinifListesi["2. SINIF"].length} Öğrenci</p>
                <div className="mt-4 flex flex-wrap gap-2 justify-center">
                  {sinifListesi["2. SINIF"].map((isim: string, idx: number) => (
                    <span key={idx} className="px-3 py-1 bg-white text-green-600 rounded-full text-sm font-bold">
                      {isim}
                    </span>
                  ))}
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Kura çekme ekranı
  const mevcutSinifOgrencileri = sinifListesi[secilenSinif];
  const secilenler = secilenSinif === "1. SINIF" ? secilenOgrenciler1 : secilenOgrenciler2;
  const kalanOgrenciSayisi = mevcutSinifOgrencileri.length - secilenler.length;
  const sinifRenk = secilenSinif === "1. SINIF" ? "blue" : "green";

  return (
    <div className="min-h-screen p-6" style={{
      background: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    }}>
      <button 
        onClick={anaMenuyeDon}
        className="mb-6 px-6 py-3 bg-white text-orange-600 rounded-full font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
      >
        ← Sınıf Seçimi
      </button>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
          <div className={`bg-${sinifRenk}-100 rounded-2xl p-4 mb-6 border-4 border-${sinifRenk}-300`}>
            <h2 className="text-3xl font-black" style={{
              color: secilenSinif === "1. SINIF" ? "#3B82F6" : "#10B981"
            }}>
              {secilenSinif === "1. SINIF" ? "1️⃣" : "2️⃣"} {secilenSinif}
            </h2>
          </div>

          <div className={`bg-${sinifRenk}-100 rounded-2xl p-4 mb-6 border-4 border-${sinifRenk}-300`}>
            <p className={`text-xl font-bold text-${sinifRenk}-700`}>
              👥 Kalan Öğrenci: {kalanOgrenciSayisi} / {mevcutSinifOgrencileri.length}
            </p>
          </div>

          <div className="mb-8">
            <div className="relative w-64 h-64 mx-auto">
              <div className={`w-full h-full rounded-full shadow-2xl flex items-center justify-center border-8 border-white ${animasyon ? 'animate-spin' : ''}`}
                style={{
                  background: secilenSinif === "1. SINIF" 
                    ? 'linear-gradient(to bottom right, #60A5FA, #3B82F6)'
                    : 'linear-gradient(to bottom right, #34D399, #10B981)'
                }}
              >
                <Users size={80} className="text-white" />
              </div>
            </div>
          </div>

          {secilenIsim && !animasyon && (
            <div className="mb-8 space-y-4">
              <div className="bg-gradient-to-r from-green-400 to-blue-500 rounded-3xl p-6 border-8 border-white shadow-xl animate-bounce">
                <p className="text-2xl font-bold text-white mb-2">👤 SEÇİLEN ÖĞRENCİ</p>
                <p className="text-6xl font-black text-white mb-4">{secilenIsim}</p>
              </div>

              <div className="bg-gradient-to-r from-pink-400 to-purple-500 rounded-3xl p-6 border-8 border-white shadow-xl">
                <p className="text-2xl font-bold text-white mb-2">📋 GÖREV</p>
                <p className="text-4xl font-black text-white">{secilenGorev}</p>
              </div>
            </div>
          )}

          {animasyon && (
            <div className="mb-8">
              <p className="text-3xl font-black text-orange-600 animate-pulse">
                Kura çekiliyor...
              </p>
            </div>
          )}

          <div className="flex gap-4 justify-center mb-8 flex-wrap">
            <button 
              onClick={kuraCek}
              disabled={animasyon}
              className="px-12 py-6 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-2xl font-black rounded-3xl shadow-lg active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {animasyon ? '⏳ BEKLEYİN...' : '🎲 KURA ÇEK!'}
            </button>

            {secilenler.length > 0 && (
              <button 
                onClick={sifirla}
                className="px-8 py-6 bg-gradient-to-r from-red-400 to-orange-500 text-white text-xl font-black rounded-3xl shadow-lg active:scale-95 transition-all"
              >
                🔄 SIFIRLA
              </button>
            )}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Seçilen Öğrenciler */}
            <div className="bg-green-50 rounded-2xl p-6 border-4 border-green-300">
              <p className="text-lg font-bold text-green-700 mb-3">✅ Seçilen Öğrenciler:</p>
              <div className="flex flex-wrap gap-2 justify-center min-h-[60px]">
                {secilenler.length > 0 ? (
                  secilenler.map((isim: string, idx: number) => (
                    <span 
                      key={idx}
                      className="px-4 py-2 bg-green-200 text-green-700 font-bold rounded-full text-sm border-2 border-green-400"
                    >
                      {isim}
                    </span>
                  ))
                ) : (
                  <p className="text-gray-400 italic">Henüz kimse seçilmedi</p>
                )}
              </div>
            </div>

            {/* Bekleyen Öğrenciler */}
            <div className={`bg-${sinifRenk}-50 rounded-2xl p-6 border-4 border-${sinifRenk}-300`}>
              <p className={`text-lg font-bold text-${sinifRenk}-700 mb-3`}>⏳ Bekleyen Öğrenciler:</p>
              <div className="flex flex-wrap gap-2 justify-center min-h-[60px]">
                {mevcutSinifOgrencileri.filter((isim: string) => !secilenler.includes(isim)).map((isim: string, idx: number) => (
                  <span 
                    key={idx}
                    className={`px-4 py-2 bg-${sinifRenk}-200 text-${sinifRenk}-700 font-bold rounded-full text-sm border-2 border-${sinifRenk}-400`}
                  >
                    {isim}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Ana Uygulama
export default function CocukOyunlari() {
  const [secilenOyun, setSecilenOyun] = useState<string | null>(null);

  if (secilenOyun === 'asmaca') {
    return <AdamAsmaca onBack={() => setSecilenOyun(null)} />;
  }

  if (secilenOyun === 'plaka') {
    return <PlakaTahmin onBack={() => setSecilenOyun(null)} />;
  }

  if (secilenOyun === 'kura') {
    return <KuraCekme onBack={() => setSecilenOyun(null)} />;
  }

  return (
    <div className="min-h-screen p-6" style={{
      background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-black mb-4" style={{
            background: 'linear-gradient(45deg, #FF6B6B, #4ECDC4, #45B7D1)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textShadow: '2px 2px 4px rgba(0,0,0,0.1)'
          }}>
            🎮 ÇOCUK OYUNLARI 🎮
          </h1>
          <p className="text-2xl font-bold text-purple-700">Hangi oyunu oynamak istersin?</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <button
            onClick={() => setSecilenOyun('asmaca')}
            className="group bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transform hover:scale-105 transition-all border-8 border-purple-300 hover:border-purple-500"
          >
            <div className="text-8xl mb-4 group-hover:animate-bounce">🎯</div>
            <h3 className="text-3xl font-black text-purple-700 mb-3">ADAM ASMACA</h3>
            <p className="text-lg font-bold text-gray-600">Harfleri tahmin et, kelimeyi bul!</p>
          </button>

          <button
            onClick={() => setSecilenOyun('plaka')}
            className="group bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transform hover:scale-105 transition-all border-8 border-pink-300 hover:border-pink-500"
          >
            <div className="text-8xl mb-4 group-hover:animate-bounce">🚗</div>
            <h3 className="text-3xl font-black text-pink-700 mb-3">PLAKA TAHMİN</h3>
            <p className="text-lg font-bold text-gray-600">Plakaya bakarak ili bul!</p>
          </button>

          <button
            onClick={() => setSecilenOyun('kura')}
            className="group bg-white rounded-3xl shadow-2xl p-8 hover:shadow-3xl transform hover:scale-105 transition-all border-8 border-orange-300 hover:border-orange-500"
          >
            <div className="text-8xl mb-4 group-hover:animate-bounce">🎲</div>
            <h3 className="text-3xl font-black text-orange-700 mb-3">KURA ÇEK</h3>
            <p className="text-lg font-bold text-gray-600">Rastgele isim seç!</p>
          </button>
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-white rounded-2xl shadow-lg p-6 border-4 border-yellow-300">
            <p className="text-xl font-bold text-purple-700">
              ⭐ Eğlenceli oyunlarla öğrenmeye hazır mısın? ⭐
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}