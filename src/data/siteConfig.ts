export interface PortfolioProject {
  id: string;
  name: string;
  category: string;
  location: string;
  domain: string;
  url: string;
  image: string;
  imageAlt: string;
  scope: string[];
  summary: string;
  themeBg: string;
  themeSurface: string;
  themeFg: string;
  themeAccent: string;
  previewHeadline: string;
  previewSub: string;
  previewCta: string;
  previewStats: { label: string; val: string }[];
  previewServices: { title: string; desc: string }[];
}

export interface PricingPlan {
  id: string;
  tier: string;
  name: string;
  price: number;
  desc: string;
  featured?: boolean;
  perks: string[];
}

export const siteConfig = {
  brandName: 'FORMA.STUDIO',
  brandTag: 'WaaS',
  domain: 'twojadomena.pl',
  siteUrl: 'https://klichuceratops-lab.github.io/forma-studio',
  email: 'kontakt@twojadomena.pl',
  phoneDisplay: '+48 500 000 000',
  phoneHref: '+48500000000',
  region: 'Śląsk • Tarnowskie Góry • Gliwice',
  web3FormsAccessKey: 'YOUR_WEB3FORMS_ACCESS_KEY',

  timeline: [
    {
      day: 'DZIEŃ 01',
      title: 'Krótka rozmowa i kierunek',
      yourTime: '20 minut rozmowy (telefon lub spotkanie)',
      myWork: 'Zbieram najważniejsze informacje o Twojej ofercie, klientach i wyróżnikach — bez wysyłania długich ankiet.',
      deliverable: 'Gotowa struktura strony i dobór domeny .pl',
    },
    {
      day: 'DZIEŃ 03',
      title: 'Projekt wizualny i pisanie treści',
      yourTime: '0 minut — działam po swojej stronie',
      myWork: 'Projektuję indywidualny interfejs dopasowany do branży, układam konkretne teksty sprzedażowe i optymalizuję zdjęcia.',
      deliverable: 'Klikalny prototyp strony do Twojego wglądu',
    },
    {
      day: 'DZIEŃ 05',
      title: 'Poczta firmowa i Mapy Google',
      yourTime: '5 minut na podpięcie skrzynki w telefonie',
      myWork: 'Konfiguruję Google Workspace (@twojafirma.pl), rekordy SPF/DKIM/DMARC, certyfikat SSL oraz Wizytówkę Google.',
      deliverable: 'Działająca poczta we własnej domenie i profil lokalny',
    },
    {
      day: 'DZIEŃ 07',
      title: 'Publikacja i start stałej opieki',
      yourTime: 'Zatwierdzasz efekt końcowy',
      myWork: 'Odpalam stronę pod docelową domeną, zgłaszam ją do indeksacji w Google i przejmuję bieżące utrzymanie oraz aktualizacje.',
      deliverable: 'Gotowy ekosystem za 0 zł opłaty startowej',
    },
  ],

  projects: [
    {
      id: 'lofcik-studio',
      name: 'Lofcik Studio',
      category: 'Meble loftowe & konstrukcje stalowe',
      location: 'Gliwice',
      domain: 'lofcikstudio.pl',
      url: 'https://twojadomena.pl/#realizacje',
      image: '/images/proj-lofcik.webp',
      imageAlt: 'Stół z litego dębu na stalowych nogach w słonecznym lofcie z cegły',
      scope: ['Strona WWW', 'Poczta Workspace', 'Wizytówka Google'],
      summary: 'Minimalistyczny katalog autorskich stołów z litego dębu i stali z konfiguracją szybkiej wyceny wymiaru.',
      themeBg: '#F6F4EF',
      themeSurface: '#ECE8DF',
      themeFg: '#141413',
      themeAccent: '#B85D19',
      previewHeadline: 'Stoły z litego dębu i surowej stali tworzone na wymiar.',
      previewSub: 'Ręcznie spawane konstrukcje i selekcjonowane drewno. Projektujemy meble, które definiują przestrzeń na dekady.',
      previewCta: 'Skonfiguruj wymiar stołu',
      previewStats: [
        { label: 'Czas realizacji', val: '3–4 tygodnie' },
        { label: 'Konstrukcja', val: 'Stal malowana proszkowo' },
        { label: 'Blat', val: 'Lity dąb 40 mm' },
      ],
      previewServices: [
        { title: 'Stoły jadalniane i konferencyjne', desc: 'Długości od 160 do 340 cm z naturalną lub prostą krawędzią dębową.' },
        { title: 'Regały i zabudowy ze stali', desc: 'Spawane konstrukcje loftowe ze szlifowanymi spoinami i lakierem matowym.' },
        { title: 'Transport i wniesienie', desc: 'Dostawa własnym transportem z montażem bezpośrednio u klienta.' },
      ],
    },
    {
      id: 'kadr-wnetrza',
      name: 'Kadr Wykończenia',
      category: 'Wykończenia wnętrz pod klucz',
      location: 'Tarnowskie Góry',
      domain: 'kadr-wnetrza.pl',
      url: 'https://twojadomena.pl/#realizacje',
      image: '/images/proj-kadr.webp',
      imageAlt: 'Nowoczesny salon z wyspą kuchenną z trawertynu i ciemnym dębem',
      scope: ['Strona WWW', 'Wizytówka Google', 'Rolki Social Media'],
      summary: 'Nowoczesna prezentacja realizacji mieszkań i domów pod klucz wraz z przeglądem standardów wykończeniowych.',
      themeBg: '#101215',
      themeSurface: '#181B20',
      themeFg: '#F3F4F6',
      themeAccent: '#C59B6D',
      previewHeadline: 'Odbierasz klucze od dewelopera. Wracasz do gotowego domu.',
      previewSub: 'Kompleksowe wykończenia wnętrz na Śląsku z jednym harmonogramem, stałym kosztorysem i 3-letnią rękojmią.',
      previewCta: 'Sprawdź wolne terminy',
      previewStats: [
        { label: 'Gwarancja', val: '36 miesięcy' },
        { label: 'Kosztorys', val: 'Stała cena w umowie' },
        { label: 'Nadzór', val: '1 koordynator prac' },
      ],
      previewServices: [
        { title: 'Projekt + dobór materiałów', desc: 'Kompletne rysunki wykonawcze, zamówienia i logistyka dostaw na budowę.' },
        { title: 'Łazienki, mikrocement i stolarka', desc: 'Własne brygady glazurnicze i sprawdzeni stolarze meblowi.' },
        { title: 'Odbiór techniczny z raportem', desc: 'Weryfikacja lokalu od dewelopera kamerą termowizyjną i łatą.' },
      ],
    },
    {
      id: 'volt-instal',
      name: 'VoltCraft Instalacje',
      category: 'Elektroinstalacje & Smart Home',
      location: 'Zabrze / Gliwice',
      domain: 'voltcraft-slask.pl',
      url: 'https://twojadomena.pl/#realizacje',
      image: '/images/proj-volt.webp',
      imageAlt: 'Szklany panel dotykowy Smart Home KNX na betonowej ścianie obok lameli orzechowych',
      scope: ['Strona WWW', 'Poczta @voltcraft', 'Opieka techniczna'],
      summary: 'Techniczna, konkretna strona dla firmy elektroinstalacyjnej i integratora automatyki domowej KNX.',
      themeBg: '#0B1110',
      themeSurface: '#131C1A',
      themeFg: '#ECFDF5',
      themeAccent: '#10B981',
      previewHeadline: 'Bezpieczne instalacje elektryczne i nowoczesna automatyka domowa.',
      previewSub: 'Prefabrykacja rozdzielnic, systemy Smart Home KNX/Loxone oraz pełne pomiary odbiorcze dla nowych domów.',
      previewCta: 'Zamów wycenę instalacji',
      previewStats: [
        { label: 'Uprawnienia', val: 'SEP E + D (pomiary)' },
        { label: 'Wycena z projektu', val: 'W ciągu 24h' },
        { label: 'Dokumentacja', val: 'Pełny protokół odbioru' },
      ],
      previewServices: [
        { title: 'Kompletne instalacje w domach', desc: 'Przejrzyste okablowanie strukturalne i estetycznie opisane rozdzielnice.' },
        { title: 'Automatyka oświetlenia i rolet', desc: 'Sceny świetlne, sterowanie ogrzewaniem i integracja z rekuperacją.' },
        { title: 'Pomiary i przeglądy 5-letnie', desc: ' Certyfikowane mierniki Sonel i komplet dokumentów dla ubezpieczyciela.' },
      ],
    },
  ] as PortfolioProject[],

  pricing: [
    {
      id: 'plan-start',
      tier: '01 / START',
      name: 'Strona + Opieka',
      price: 250,
      desc: 'Dopracowana strona WWW wraz z domeną, serwerem i pełnym utrzymaniem technicznym.',
      perks: [
        'Indywidualny projekt strony (0 zł na start przy umowie 12 mies.)',
        'Domena .pl, szybki hosting i certyfikat SSL wliczone w abonament',
        'Bieżące zmiany tekstów, cennika i zdjęć na jeden telefon lub mail',
        'Stały monitoring, kopie zapasowe i święty spokój z techniką',
      ],
    },
    {
      id: 'plan-pro',
      tier: '02 / PRO',
      name: 'Pełny Wizerunek',
      price: 430,
      featured: true,
      desc: 'Kompletne zaplecze nowoczesnej firmy: strona WWW, poczta we własnej domenie i widoczność w Google.',
      perks: [
        'Wszystko z pakietu Start (strona WWW, domena, hosting i opieka)',
        'Firmowa poczta i chmura Google Workspace (np. biuro@twojafirma.pl)',
        'Pełna konfiguracja zabezpieczeń poczty i podpisów firmowych',
        'Wdrożenie i prowadzenie Wizytówki Google Maps + lokalne SEO',
      ],
    },
    {
      id: 'plan-full',
      tier: '03 / FULL',
      name: 'Wizerunek + Social',
      price: 500,
      desc: 'Strona, poczta i Google wzbogacone o regularne rolki wideo i posty z Twoich realizacji.',
      perks: [
        'Wszystko z pakietu Pro (WWW + Poczta Workspace + Google Maps)',
        'Montaż krótkich, dynamicznych rolek (Reels) z Twoich surowych nagrań',
        'Spójne publikacje pokazujące efekty Twojej pracy w social mediach',
        'Priorytetowa realizacja zmian i wsparcie wizerunkowe',
      ],
    },
  ] as PricingPlan[],
};
