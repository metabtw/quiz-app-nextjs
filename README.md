# Quiz Uygulaması

Modern ve interaktif bir quiz uygulaması. Kullanıcılar sorulara cevap verebilir, skorlarını görebilir ve doğru/yanlış cevaplarını inceleyebilir.

## 🚀 Özellikler

- **İnteraktif Quiz**: Çoktan seçmeli sorular ile kullanıcı dostu arayüz
- **Skor Hesaplama**: Gerçek zamanlı skor takibi ve yüzdelik hesaplama
- **Cevap İncelemesi**: Test sonunda doğru/yanlış cevapları detaylı inceleme
- **İlerleme Çubuğu**: Quiz ilerlemesini görsel olarak takip etme
- **Responsive Tasarım**: Tüm cihazlarda mükemmel görünüm
- **Modern UI**: Tailwind CSS ile şık ve temiz tasarım

## 🛠️ Teknolojiler

- **Frontend**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **State Management**: React useState
- **Data**: Statik JSON dosyası

## 📦 Kurulum

1. Projeyi klonlayın:
```bash
git clone <repository-url>
cd quiz
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

4. Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

## 📁 Proje Yapısı

```
src/
├── app/                 # Next.js App Router
│   ├── page.tsx        # Ana sayfa
│   └── layout.tsx      # Layout bileşeni
├── components/         # React bileşenleri
│   └── Quiz.tsx        # Ana quiz bileşeni
├── data/              # Veri dosyaları
│   └── questions.json  # Quiz soruları
└── types/             # TypeScript tip tanımları
    └── quiz.ts        # Quiz ile ilgili tipler
```

## 🎯 Kullanım

1. Uygulama açıldığında ilk soru görüntülenir
2. Bir seçeneği işaretleyip "Sonraki" butonuna tıklayın
3. Tüm soruları cevapladıktan sonra skorunuzu görün
4. "Cevapları İncele" ile detaylı analiz yapın
5. "Tekrar Başla" ile yeni bir quiz başlatın

## 📝 Soru Ekleme

Yeni sorular eklemek için `src/data/questions.json` dosyasını düzenleyin:

```json
{
  "id": 11,
  "question": "Yeni soru metni?",
  "options": [
    "Seçenek A",
    "Seçenek B", 
    "Seçenek C",
    "Seçenek D"
  ],
  "correctAnswer": 1,
  "explanation": "Doğru cevabın açıklaması"
}
```

## 🎨 Özelleştirme

- **Renkler**: `src/components/Quiz.tsx` dosyasındaki Tailwind CSS sınıflarını düzenleyin
- **Sorular**: `src/data/questions.json` dosyasını güncelleyin
- **Stil**: `src/app/globals.css` dosyasında global stiller ekleyin

## 🚀 Deployment

### Vercel (Önerilen)

1. [Vercel](https://vercel.com) hesabınıza giriş yapın
2. Projeyi import edin
3. Otomatik deployment başlayacaktır

### Diğer Platformlar

```bash
npm run build
npm start
```

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add some amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request açın
