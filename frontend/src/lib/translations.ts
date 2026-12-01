import { Language } from '@/contexts/LanguageContext';

export const translations = {
  // Navigation
  nav: {
    catalogue: {
      eng: 'Catalogue',
      rus: 'Каталог',
      srb: 'Katalog',
    },
    collections: {
      eng: 'Collections',
      rus: 'Коллекции',
      srb: 'Kolekcije',
    },
    packaging: {
      eng: 'Packaging',
      rus: 'Упаковка',
      srb: 'Pakovanje',
    },
    shops: {
      eng: 'Shops',
      rus: 'Магазины',
      srb: 'Prodavnice',
    },
    contacts: {
      eng: 'Contacts',
      rus: 'Контакты',
      srb: 'Kontakti',
    },
    toggleMenu: {
      eng: 'Toggle menu',
      rus: 'Открыть меню',
      srb: 'Otvori meni',
    },
    closeMenu: {
      eng: 'Close menu',
      rus: 'Закрыть меню',
      srb: 'Zatvori meni',
    },
  },

  // Common
  common: {
    loading: {
      eng: 'Loading...',
      rus: 'Загрузка...',
      srb: 'Učitavanje...',
    },
    error: {
      eng: 'Error',
      rus: 'Ошибка',
      srb: 'Greška',
    },
    tryAgain: {
      eng: 'Try again',
      rus: 'Попробовать снова',
      srb: 'Pokušaj ponovo',
    },
    notFound: {
      eng: 'Page not found',
      rus: 'Страница не найдена',
      srb: 'Stranica nije pronađena',
    },
    backToHome: {
      eng: '← Return to home',
      rus: '← Вернуться на главную',
      srb: '← Nazad na početnu',
    },
    errorDefault: {
      eng: 'Something went wrong',
      rus: 'Что-то пошло не так',
      srb: 'Nešto nije u redu',
    },
  },

  // Home page
  home: {
    title: {
      eng: 'Bau designs - Product Catalog',
      rus: 'Bau designs - Каталог продукции',
      srb: 'Bau designs - Katalog proizvoda',
    },
    description: {
      eng: 'Jewelry Catalog',
      rus: 'Каталог украшений',
      srb: 'Katalog nakita',
    },
    noProducts: {
      eng: 'No products found',
      rus: 'Продукты не найдены',
      srb: 'Proizvodi nisu pronađeni',
    },
  },

  // Catalogue page
  catalogue: {
    title: {
      eng: 'Catalogue',
      rus: 'Каталог',
      srb: 'Katalog',
    },
    loadingProducts: {
      eng: 'Loading products...',
      rus: 'Загрузка продуктов...',
      srb: 'Učitavanje proizvoda...',
    },
    noProducts: {
      eng: 'No products found',
      rus: 'Продукты не найдены',
      srb: 'Proizvodi nisu pronađeni',
    },
    resultsCount: {
      eng: 'products found',
      rus: 'продуктов найдено',
      srb: 'proizvoda pronađeno',
    },
  },

  // Collections page
  collections: {
    title: {
      eng: 'Collections',
      rus: 'Коллекции',
      srb: 'Kolekcije',
    },
    noCollections: {
      eng: 'No collections found',
      rus: 'Коллекции не найдены',
      srb: 'Kolekcije nisu pronađene',
    },
  },

  // Packaging page
  packaging: {
    title: {
      eng: 'Packaging',
      rus: 'Упаковка',
      srb: 'Pakovanje',
    },
    noItems: {
      eng: 'No packaging info',
      rus: 'Нет информации об упаковке',
      srb: 'Nema informacija o pakovanju',
    },
  },

  // Shops page
  shops: {
    title: {
      eng: 'Shops',
      rus: 'Магазины',
      srb: 'Prodavnice',
    },
    noShops: {
      eng: 'No shops found',
      rus: 'Магазины не найдены',
      srb: 'Prodavnice nisu pronađene',
    },
  },

  // Contacts page
  contacts: {
    title: {
      eng: 'Contacts',
      rus: 'Контакты',
      srb: 'Kontakti',
    },
    sectionTitle: {
      eng: 'Get in Touch',
      rus: 'Связаться с нами',
      srb: 'Kontaktirajte nas',
    },
    subtitle: {
      eng: 'We\'d love to hear from you. Here\'s how you can reach us.',
      rus: 'Мы будем рады услышать от вас. Вот как вы можете связаться с нами.',
      srb: 'Rado ćemo čuti od vas. Evo kako možete da nas kontaktirate.',
    },
    address: {
      eng: 'Address',
      rus: 'Адрес',
      srb: 'Adresa',
    },
    phone: {
      eng: 'Phone',
      rus: 'Телефон',
      srb: 'Telefon',
    },
    email: {
      eng: 'Email',
      rus: 'Эл. почта',
      srb: 'Email',
    },
    hours: {
      eng: 'Working Hours',
      rus: 'Часы работы',
      srb: 'Radno vreme',
    },
  },

  // Product details
  product: {
    backToCatalogue: {
      eng: '← To catalogue',
      rus: '← В каталог',
      srb: '← Nazad u katalog',
    },
    collection: {
      eng: 'Collection:',
      rus: 'Коллекция:',
      srb: 'Kolekcija:',
    },
    type: {
      eng: 'Type:',
      rus: 'Тип:',
      srb: 'Tip:',
    },
    color: {
      eng: 'Color:',
      rus: 'Цвет:',
      srb: 'Boja:',
    },
    features: {
      eng: 'Features:',
      rus: 'Особенности:',
      srb: 'Karakteristike:',
    },
    transformable: {
      eng: 'Transformable',
      rus: 'Трансформируемый',
      srb: 'Transformabilno',
    },
    stores: {
      eng: 'Stores:',
      rus: 'Магазины:',
      srb: 'Prodavnice:',
    },
    viewDetails: {
      eng: 'View Details',
      rus: 'Подробнее',
      srb: 'Pogledaj detalje',
    },
  },

  // Shop details
  shop: {
    backToShops: {
      eng: '← To shops',
      rus: '← К магазинам',
      srb: '← Nazad na prodavnice',
    },
    address: {
      eng: 'Address',
      rus: 'Адрес',
      srb: 'Adresa',
    },
    phone: {
      eng: 'Phone',
      rus: 'Телефон',
      srb: 'Telefon',
    },
    email: {
      eng: 'Email',
      rus: 'Эл. почта',
      srb: 'Email',
    },
    hours: {
      eng: 'Working Hours',
      rus: 'Часы работы',
      srb: 'Radno vreme',
    },
    noAddress: {
      eng: 'No address provided',
      rus: 'Адрес не указан',
      srb: 'Adresa nije navedena',
    },
    noPhone: {
      eng: 'No phone provided',
      rus: 'Телефон не указан',
      srb: 'Telefon nije naveden',
    },
    imageAlt: {
      eng: 'Shop preview',
      rus: 'Превью магазина',
      srb: 'Pregled prodavnice',
    },
  },

  // Filters
  filter: {
    title: {
      eng: 'Filter Products',
      rus: 'Фильтр продуктов',
      srb: 'Filtriraj proizvode',
    },
    collection: {
      eng: 'Collection',
      rus: 'Коллекция',
      srb: 'Kolekcija',
    },
    type: {
      eng: 'Type',
      rus: 'Тип',
      srb: 'Tip',
    },
    color: {
      eng: 'Color',
      rus: 'Цвет',
      srb: 'Boja',
    },
    priceRange: {
      eng: 'Price Range',
      rus: 'Диапазон цен',
      srb: 'Cenovni opseg',
    },
    transformable: {
      eng: 'Transformable',
      rus: 'Трансформируемый',
      srb: 'Transformabilno',
    },
    all: {
      eng: 'All',
      rus: 'Все',
      srb: 'Sve',
    },
    yes: {
      eng: 'Yes',
      rus: 'Да',
      srb: 'Da',
    },
    no: {
      eng: 'No',
      rus: 'Нет',
      srb: 'Ne',
    },
    minPrice: {
      eng: 'Min',
      rus: 'Мин',
      srb: 'Min',
    },
    maxPrice: {
      eng: 'Max',
      rus: 'Макс',
      srb: 'Maks',
    },
    resetFilters: {
      eng: 'Reset Filters',
      rus: 'Сбросить фильтры',
      srb: 'Resetuj filtere',
    },
    sortBy: {
      eng: 'Sort By',
      rus: 'Сортировать',
      srb: 'Sortiraj po',
    },
    sortNewest: {
      eng: 'Newest First',
      rus: 'Сначала новые',
      srb: 'Najnovije prvo',
    },
    sortOldest: {
      eng: 'Oldest First',
      rus: 'Сначала старые',
      srb: 'Najstarije prvo',
    },
    sortPriceAsc: {
      eng: 'Price: Low to High',
      rus: 'Цена: от низкой к высокой',
      srb: 'Cena: od niske ka visokoj',
    },
    sortPriceDesc: {
      eng: 'Price: High to Low',
      rus: 'Цена: от высокой к низкой',
      srb: 'Cena: od visoke ka niskoj',
    },
    sortTitleAsc: {
      eng: 'Name: A-Z',
      rus: 'Название: А-Я',
      srb: 'Ime: A-Z',
    },
    sortTitleDesc: {
      eng: 'Name: Z-A',
      rus: 'Название: Я-А',
      srb: 'Ime: Z-A',
    },
  },

  // Inquiry form
  inquiry: {
    fabLabel: {
      eng: 'Inquiry',
      rus: 'Заявка',
      srb: 'Upit',
    },
    title: {
      eng: 'Send an inquiry',
      rus: 'Отправить заявку',
      srb: 'Pošaljite upit',
    },
    aboutThisProduct: {
      eng: 'Inquiry about this product',
      rus: 'Заявка по этому изделию',
      srb: 'Upit o ovom proizvodu',
    },
    fromPage: {
      eng: 'From page',
      rus: 'Страница',
      srb: 'Stranica',
    },
    name: {
      eng: 'Name',
      rus: 'Имя',
      srb: 'Ime',
    },
    nameOptional: {
      eng: '(optional)',
      rus: '(необязательно)',
      srb: '(opciono)',
    },
    contactMethod: {
      eng: 'Preferred contact method',
      rus: 'Удобный способ связи',
      srb: 'Željeni način kontakta',
    },
    contactDetail: {
      eng: 'How to reach you',
      rus: 'Контактные данные',
      srb: 'Kontakt podaci',
    },
    message: {
      eng: 'Message',
      rus: 'Сообщение',
      srb: 'Poruka',
    },
    submit: {
      eng: 'Send inquiry',
      rus: 'Отправить',
      srb: 'Pošalji',
    },
    submitting: {
      eng: 'Sending…',
      rus: 'Отправка…',
      srb: 'Slanje…',
    },
    success: {
      eng: 'Thank you! We will contact you soon.',
      rus: 'Спасибо! Мы свяжемся с вами в ближайшее время.',
      srb: 'Hvala! Javićemo vam se uskoro.',
    },
    close: {
      eng: 'Close',
      rus: 'Закрыть',
      srb: 'Zatvori',
    },
    methods: {
      email: {
        eng: 'Email',
        rus: 'Email',
        srb: 'Email',
      },
      phone: {
        eng: 'Phone',
        rus: 'Телефон',
        srb: 'Telefon',
      },
      instagram: {
        eng: 'Instagram',
        rus: 'Instagram',
        srb: 'Instagram',
      },
      whatsapp: {
        eng: 'WhatsApp',
        rus: 'WhatsApp',
        srb: 'WhatsApp',
      },
      telegram: {
        eng: 'Telegram',
        rus: 'Telegram',
        srb: 'Telegram',
      },
    },
    placeholders: {
      email: {
        eng: 'you@example.com',
        rus: 'you@example.com',
        srb: 'you@example.com',
      },
      phone: {
        eng: '+381 62 123 4567',
        rus: '+381 62 123 4567',
        srb: '+381 62 123 4567',
      },
      instagram: {
        eng: '@username',
        rus: '@username',
        srb: '@username',
      },
      whatsapp: {
        eng: '+381 62 123 4567',
        rus: '+381 62 123 4567',
        srb: '+381 62 123 4567',
      },
      telegram: {
        eng: '@username or phone',
        rus: '@username или телефон',
        srb: '@username ili telefon',
      },
    },
    pages: {
      home: {
        eng: 'Home',
        rus: 'Главная',
        srb: 'Početna',
      },
      product: {
        eng: 'Product',
        rus: 'Изделие',
        srb: 'Proizvod',
      },
      shop: {
        eng: 'Shop',
        rus: 'Магазин',
        srb: 'Prodavnica',
      },
    },
    errors: {
      email: {
        eng: 'Enter a valid email address',
        rus: 'Введите корректный email',
        srb: 'Unesite ispravan email',
      },
      phone: {
        eng: 'Enter a valid phone number (at least 8 digits)',
        rus: 'Введите корректный номер (не менее 8 цифр)',
        srb: 'Unesite ispravan broj (najmanje 8 cifara)',
      },
      contactRequired: {
        eng: 'Please fill in your contact details',
        rus: 'Укажите контактные данные',
        srb: 'Unesite kontakt podatke',
      },
      submitFailed: {
        eng: 'Could not send your inquiry. Please try again later.',
        rus: 'Не удалось отправить заявку. Попробуйте позже.',
        srb: 'Slanje nije uspelo. Pokušajte ponovo kasnije.',
      },
      notConfigured: {
        eng: 'Inquiry email is not configured on the server. Please use phone or email on the Contacts page.',
        rus: 'Отправка заявок не настроена на сервере. Свяжитесь с нами через страницу «Контакты».',
        srb: 'Slanje upita nije podešeno na serveru. Kontaktirajte nas preko stranice Kontakti.',
      },
    },
  },

  // Language switcher
  language: {
    eng: 'ENG',
    rus: 'РУС',
    srb: 'СРБ',
  },
};

export function useTranslation() {
  // This is a placeholder that will be replaced with actual hook usage in components
  // For now, return a function that takes a path and returns translations
  return (path: string): Record<Language, string> => {
    const keys = path.split('.');
    let current: any = translations;
    for (const key of keys) {
      current = current[key];
      if (!current) return { eng: '', rus: '', srb: '' };
    }
    return current;
  };
}

