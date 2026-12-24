import { PageHeader } from "@/components/PageHeader";
import kitapLogo from "@/assets/kitap/kitap-logo.png";
import biatVeOfke from "@/assets/kitap/biat-ve-ofke.jpg";
import usludanYegdirDelimiz from "@/assets/kitap/usludan-yegdir-delimiz.jpg";

type Quote = { text: string; name: string; note: string };

type Book = {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  cover: string;
  topic: string;
  verse?: { lines: string[]; cite: string };
  lead?: string;
  paragraphs: string[];
  quotes?: Quote[];
  details: [string, string][];
};

const books: Book[] = [
  {
    id: "biat-ve-ofke",
    title: "Bi'at ve Öfke",
    subtitle: "Recep Tayyip Erdoğan'ın Psikobiyografisi",
    author: "Cemal Dindar",
    cover: biatVeOfke,
    topic: "Psikobiyografi · Toplumsal psikoloji",
    lead: "Psikobiyografi türünün Türkçedeki ilk örneklerinden biri.",
    verse: { lines: ["“Umarım tuhaf zamanlarda yaşarsınız.”", "Yaşıyoruz."], cite: "Sonsöz" },
    paragraphs: [
      "Bi'at ve Öfke'nin genişletilmiş ve gözden geçirilmiş dördüncü baskısı Gezi Direnişi sonrası Erdoğan portresini de içeriyor.",
      "Bu çalışma, Recep Tayyip Erdoğan'ın serüveninin hangi sosyokültürel dipakıntılarla desteklendiğini, ketlendiğini, bunların ruhsallık alanında hangi ifadelere kavuştuğunu ve siyasal sonuçlarını dert edinmektedir. Okur, Recep Tayyip Erdoğan'ın psikobiyografisinden geçerek Türkiye tarihi için belirleyici nitelikteki birçok olgunun yeni bir tarifine kavuşacaktır.",
      "2000'li yıllar boyunca ‘büyük demokrat’ olarak çok çeşitli toplumsal gruplardan alkış toplayan bir kişilikti, Erdoğan. Onun despotizme eğilimini daha o günlerde ‘ruhsallık bilgisi’ ve özellikle psikanaliz ile çözümleyen Bi'at ve Öfke, Freud'un insanbilimleri üzerine yazdıklarına bu topraklardan bir şükran bildirisidir de…",
    ],
    quotes: [
      {
        text: "Erdoğan'ı anlamak ve anlatmak kolay mı? Değil. Ama Cemal bunu başarmış. Böylece biz Recep Tayyip Erdoğan'ın gündem belirlemedeki ustalığını anlamakta zorlanmıyoruz. Artık neyi, ne zaman, nasıl ele vereceği yönündeki ince hesapları bize yabancı gelmiyor. Politik rakiplerini usta bir futbolcu gibi kalenin ters köşelerine hamle yaptırıp onlara gol atmadaki kolaylığı da şaşırtmıyor. Ama artıları kadar toplumumuzu çok etkileyen eksilerini görmek ve anlamak da çok kolaylaşıyor.",
        name: "Celal Odağ",
        note: "Psikanalist ve psikiyatrist, Odağ Psikanaliz ve Psikoterapi Derneği kurucusu. Kitabın sunuş yazısından.",
      },
      {
        text: "Dindar’ın kitabı son derece düşündürücü ve meydan okuyan bir çalışma. Erdoğan’ın psikobiyografisi ile ulusal ve uluslararası, siyasal ve toplumsal bağlamların çözümlemesi birbirine ustalıkla örülmüş; bilimsel olduğu kadar şiirsel bir üslupla yazılmış. Türkiye’nin yakın tarihine taze bir bakış sunuyor ve bana, Erdoğan’ın ‘kardeş’ten ‘reis’e geçişinin, Avrupa ülkelerindeki benzer olguların bir aynası olup olmadığını düşündürdü: Oralarda da popülizmler bir yüzüyle kardeşlik bağı görünümündeyken, öbür yüzleri halkla liderin simbiyotik bir bağla birbirine yapıştığı otoriter bir önderlik.",
        name: "Monica Luci, PhD",
        note: "Klinik psikolog, Jungcu analist (IAAP) ve ilişkisel psikanalist (IARPP), Roma. Kitabın İngilizce baskısının arka kapağından.",
      },
    ],
    details: [
      ["Yayınevi", "Akademi Psikodiyalektik Kitap"],
      ["Basım bilgisi", "4. Baskı, Genişletilmiş ve Gözden Geçirilmiş"],
      ["Sayfa sayısı", "328"],
      ["Cilt", "Amerikan Cilt"],
      ["Kağıt", "2. Hamur"],
      ["Basım tarihi", "Ocak 2027"],
      ["ISBN", "978-625-91824-1-4"],
      ["Satış fiyatı", "330 ₺"],
    ],
  },
  {
    id: "usludan-yegdir-delimiz",
    title: "Usludan Yeğdir Delimiz",
    subtitle: "Neoliberal Psikiyatri ve Psikolojinin Sefaleti",
    author: "Cemal Dindar",
    cover: usludanYegdirDelimiz,
    topic: "Psikiyatri ve psikoloji eleştirisi",
    verse: { lines: ["Gören bizi sanır deli,", "Usludan yeğdir delimiz."], cite: "Muhyî" },
    paragraphs: [
      "Bu kitap çeyrek yüzyılı içeren bir dönemde yazılmış ve ortak temasını psikiyatri-psikoloji eleştirisinin oluşturduğu yazılarla başlıyor. 2023 yılında bir dernek çatısında kurumsallaşan psikodiyalektik fikri ve halk için psikoterapi pratiğine ulaşan arayışın durakları olan yazılarla ilerleyip halk için psikoterapi manifestosuyla da tamamlanıyor.",
      "Kitapta yer alan yazıların birleştiği temel dert psikiyatriden psikanalize tüm alanı kateden neoliberal ideolojinin deşifre edilmesi…",
      "Kitap özellikle ruh sağlığı alanını meslek olarak seçecek olan yeni kuşaklara bu eleştirel mesafeyi alma konusunda biraz olsun cesaret aşılayabilirse amacına ulaşmış olacaktır.",
    ],
    details: [
      ["Yayınevi", "Akademi Psikodiyalektik Kitap"],
      ["Basım bilgisi", "1. Baskı"],
      ["Sayfa sayısı", "292"],
      ["Cilt", "Amerikan Cilt"],
      ["Kağıt", "2. Hamur"],
      ["Basım tarihi", "Ocak 2027"],
      ["ISBN", "978-625-91824-0-7"],
      ["Satış fiyatı", "295 ₺"],
    ],
  },
];

const Kitap = () => (
  <>
    <PageHeader
      eyebrow="Akademi Psikodiyalektik Kitap"
      title={<>Yayınevimizin<br /><span className="underline decoration-amber decoration-2 underline-offset-4 font-bold">ilk kitapları.</span></>}
      description={
        <>
          <p>
            Akademi Psikodiyalektik Kitap, Cemal Dindar'ın psikiyatri ve psikoloji eleştirisi alanındaki iki kitabıyla
            yayın hayatına başlıyor. Kitaplar Ocak 2027'de kitapçılarda.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            {books.map((b) => (
              <a
                key={b.id}
                href={`#${b.id}`}
                className="inline-flex items-center rounded-md border border-navy-deep/30 px-4 py-2 text-sm font-medium text-navy-deep hover:bg-navy-deep hover:text-white transition-colors"
              >
                {b.title}
              </a>
            ))}
          </div>
        </>
      }
    />

    {books.map((book, i) => (
      <section
        key={book.id}
        id={book.id}
        className={`scroll-mt-24 py-20 lg:py-28 ${i % 2 === 1 ? "bg-surface" : ""} border-b border-border`}
      >
        <div className="container-tight grid gap-10 lg:gap-16 lg:grid-cols-[320px_1fr] items-start">
          <div className="max-w-[260px] lg:max-w-none">
            <img
              src={book.cover}
              alt={`${book.title} kitabının kapağı`}
              width={676}
              height={1000}
              loading="lazy"
              className="w-full h-auto rounded-sm shadow-card"
            />
            <span className="mt-5 inline-block rounded-full bg-amber/15 px-3 py-1 text-xs font-semibold text-navy-deep">
              Ocak 2027'de kitapçılarda
            </span>
          </div>

          <div>
            <span className="eyebrow">{book.topic}</span>
            <h2 className="mt-4 font-display text-3xl lg:text-5xl leading-tight font-medium text-navy-deep">
              {book.title}
            </h2>
            <p className="mt-3 text-lg lg:text-xl text-navy-700">{book.subtitle}</p>
            <p className="mt-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground">{book.author}</p>

            <div className="mt-8 space-y-4 text-[1.05rem] leading-relaxed text-muted-foreground max-w-2xl">
              {book.lead && <p className="text-lg font-medium text-navy-deep">{book.lead}</p>}
              {book.verse && (
                <blockquote className="border-l-2 border-amber pl-5 py-1 font-display italic text-xl text-navy-deep">
                  {book.verse.lines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                  <cite className="mt-2 block not-italic font-sans text-sm text-muted-foreground">{book.verse.cite}</cite>
                </blockquote>
              )}
              {book.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {book.quotes && (
              <div className="mt-12">
                <h3 className="font-display text-2xl text-navy-deep">{book.title} için söylenenler</h3>
                <div className="mt-6 grid gap-8 md:grid-cols-2">
                  {book.quotes.map((q) => (
                    <figure key={q.name} className="border-t-2 border-amber pt-5">
                      <blockquote className="text-[1.02rem] leading-relaxed text-navy-deep">“{q.text}”</blockquote>
                      <figcaption className="mt-4 text-sm text-muted-foreground">
                        <span className="block font-semibold text-navy-deep">{q.name}</span>
                        {q.note}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-12 max-w-2xl">
              <h3 className="font-display text-2xl text-navy-deep">Künye</h3>
              <dl className="mt-4 divide-y divide-border border-y border-border text-sm">
                {book.details.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 py-2.5">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="font-medium text-navy-deep">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    ))}

    <section className="py-16">
      <div className="container-tight flex flex-col sm:flex-row sm:items-center gap-6 sm:justify-between">
        <img src={kitapLogo} alt="Akademi Psikodiyalektik Kitap logosu" className="h-14 w-auto self-start" />
        <div className="text-sm text-muted-foreground sm:text-right">
          <p><span className="font-semibold text-navy-deep">Akademi Psikodiyalektik Kitap</span> · Yayıncı sertifika no 83813</p>
          <p>Kapak tasarımı Ebru Özbay · Sayfa düzeni Mobius Psikodiyalektik</p>
        </div>
      </div>
    </section>
  </>
);

export default Kitap;
