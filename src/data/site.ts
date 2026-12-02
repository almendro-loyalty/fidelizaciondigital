export const SITE = 'https://fidelizaciondigital.com';
export const DOMINIO = 'fidelizaciondigital.com';
export const NOMBRE = 'Doble Check';
export const CORREO = 'hola@fidelizaciondigital.com';
// UTM (D7): utm_campaign = <lugar>__<ruta>. lugar: bloque | transicion | barra | guia. ruta: slug de la página («home» para «/»; en rutas anidadas, el último tramo).
export const ruta = (path: string) => path.replace(/^\/+|\/+$/g, '').split('/').pop() || 'home';
export const almendroUrl = (lugar: 'bloque' | 'transicion' | 'barra' | 'guia', path: string) =>
  `https://merchant.almendroapp.com/business/sign_up?utm_source=fidelizaciondigital.com&utm_medium=referral&utm_campaign=${lugar}__${ruta(path)}`;

export const NAV = [
  { href: '/listas-de-difusion-whatsapp-business/', label: 'Difusión' },
  { href: '/como-pedir-resenas-en-google/', label: 'Reseñas' },
  { href: '/mensajes-de-cumpleanos-para-clientes/', label: 'Cumpleaños' },
  { href: '/tarjeta-de-lealtad-en-el-celular/', label: 'Tarjeta' },
];

// Tutoriales: orden por volumen de búsqueda (ficha T23)
export const TUTORIALES = [
  { href: '/listas-de-difusion-whatsapp-business/', t: 'Listas de difusión en WhatsApp Business', d: 'Arma tu primera difusión en un chat de 5 pasos, con el mensaje listo para copiar.', p: 5 },
  { href: '/mensajes-de-cumpleanos-para-clientes/', t: 'Mensajes de cumpleaños para clientes', d: 'Cómo juntar las fechas, qué regalo dar y 12 mensajes para copiar y adaptar.', p: 5 },
  { href: '/whatsapp-business-para-fidelizar-clientes/', t: 'WhatsApp Business para fidelizar clientes', d: 'Perfil, etiquetas, respuestas rápidas y una rutina semanal de 20 minutos.', p: 5 },
  { href: '/como-pedir-resenas-en-google/', t: 'Cómo pedir reseñas en Google', d: 'Cuándo pedirla, con qué enlace y cómo responder las buenas y las malas.', p: 5 },
  { href: '/tarjeta-de-lealtad-en-el-celular/', t: 'Tu tarjeta de lealtad en el celular', d: 'Tutorial de principio a fin: de la tarjeta de papel a la del Wallet.', p: 5 },
];

export const orgLd = {
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: NOMBRE,
  url: `${SITE}/`,
  logo: `${SITE}/icon-512.png`,
  email: CORREO,
};

export const websiteLd = {
  '@type': 'WebSite',
  '@id': `${SITE}/#web`,
  name: NOMBRE,
  url: `${SITE}/`,
  inLanguage: 'es',
  publisher: { '@id': `${SITE}/#org` },
};

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: `${SITE}${it.path}`,
  })),
});

export const faqLd = (qs: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: qs.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
});

export const howToLd = (name: string, steps: { name: string; text: string }[]) => ({
  '@type': 'HowTo',
  name,
  step: steps.map((s, i) => ({ '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text })),
});
