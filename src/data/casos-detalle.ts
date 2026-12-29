import zebraSisImage from '../assets/casos/zebra-sis.jpg';
import zebraWebImage from '../assets/casos/zebra-web.jpg';
import integraAntes from '../assets/casos/integra-antes.png';
import integraDespues from '../assets/casos/integra-despues.png';
import brocoIg1 from '../assets/casos/broco-ig-1.jpg';
import brocoIg2 from '../assets/casos/broco-ig-2.jpg';
import brocoIg3 from '../assets/casos/broco-ig-3.jpg';
import brocoIg4 from '../assets/casos/broco-ig-4.jpg';

// Contenido de la página de cada caso (/trabajo/<slug>/), pintado por
// CaseLayout con la estructura de los casos de siegemedia.com (2026-10-24):
// cabecera con cifras, ficha de la empresa y el reto, resultados, qué se hizo,
// trabajo destacado y casos relacionados. Los datos de tarjeta y SEO siguen en
// data/casos.ts. Texto sacado de las páginas que había; sin cifras nuevas.
// Los textos admiten <strong> y <a> (se pintan con set:html).

export interface Cifra {
  valor: string;
  etiqueta: string;
}
export interface Fase {
  titulo: string;
  texto: string;
}
export interface Comparativa {
  etiqueta: string;
  antes: number;
  despues: number;
  unidad: string;
}
export interface Destacado {
  titulo: string;
  texto: string;
  video?: { id: string; titulo: string };
  imagen?: ImageMetadata;
  imagenAlt?: string;
  /** Varias piezas en rejilla (como el «Featured content» de Siege). */
  galeria?: { imagen: ImageMetadata; alt: string }[];
  enlace?: { texto: string; href: string };
}
export interface DetalleCaso {
  /** Qué es la empresa, para la ficha. */
  empresa: string;
  logo?: string;
  web?: string;
  cifras: Cifra[];
  /** Párrafos de «El reto». */
  reto: string[];
  fases: Fase[];
  resultado: string;
  comparativas?: Comparativa[];
  destacado?: Destacado;
  /** Texto accesible y pie del recorrido en vídeo (`video` en casos.ts). */
  videoAlt?: string;
  videoPie?: string;
  antesDespues?: { antes: ImageMetadata; despues: ImageMetadata; antesAlt: string; despuesAlt: string; texto: string };
  /** Se pintan con FaqList, que añade el FAQPage. */
  faqs?: { question: string; answer: string }[];
}

export const DETALLES: Record<string, DetalleCaso> = {
  'zebra-ventures': {
    empresa: 'Empresa de transformación digital con inteligencia artificial para pymes.',
    logo: '/logos/zebra.png',
    web: 'https://zebraventures.eu',
    cifras: [
      { valor: '2', etiqueta: 'líneas de negocio, cada una con su mensaje, su marca y su funnel' },
      { valor: '1', etiqueta: 'evento propio con un estudio sobre la IA en las pymes españolas' },
    ],
    reto: [
      'Cuando llegué a Zebra AI Transformation Company, la marca y el mensaje en el mercado no estaban consolidados. Había producto y una ambición clara, pero faltaba una definición precisa de qué hacía Zebra, para quién y por qué su propuesta era relevante.',
      'El desafío no era ejecutar más acciones de marketing. Había que decidir qué representaba Zebra en el mercado, a qué tipo de cliente se dirigía realmente y cómo comunicar ese valor de forma inequívoca. Sin esa base, cualquier inversión en comunicación sería menos efectiva.',
    ],
    fases: [
      { titulo: 'Diagnóstico de cliente ideal y mensaje', texto: 'El primer paso fue un diagnóstico del perfil de cliente ideal real de Zebra, antes de tocar cualquier elemento de comunicación o diseño. Una vez claro a quién servíamos mejor, reescribimos el mensaje central de la marca para que respondiera directamente a las necesidades de ese público.' },
      { titulo: 'Marca, web y canales', texto: 'Con el mensaje definido, abordamos la presencia de marca: rediseño completo de la web y homogeneización de la imagen en todos los canales. Una estrategia de contenidos orientada a atraer a ese cliente ideal y un funnel de conversión que conecta la visibilidad de la marca con el proceso de ventas.' },
      { titulo: 'Una segunda línea de negocio desde cero', texto: 'Después lideré el lanzamiento de una segunda línea de negocio centrada en productos de inteligencia artificial. Definimos un <strong>cliente ideal específico</strong> para esta oferta, creamos su mensaje comercial, diseñamos el proceso de venta y un funnel propio, e implantamos un sistema de conversión automático que trabaja en paralelo con el equipo comercial.' },
      { titulo: 'Spain Innovation Summit', texto: 'Para reforzar el reconocimiento de marca y situar a Zebra como referente, organizamos un evento propio, el Spain Innovation Summit. En él presentamos un <strong>estudio sobre el estado de la inteligencia artificial en las pymes españolas</strong> y un manual práctico de adopción adaptado al nivel de madurez digital de cada empresa.' },
    ],
    resultado: 'Hoy Zebra AI Transformation Company opera con <strong>dos líneas de negocio diferenciadas</strong>. Cada una cuenta con su propio mensaje, su identidad de marca y sus sistemas de conversión: una estructura clara sobre la que seguir creciendo.',
    destacado: {
      titulo: 'Spain Innovation Summit',
      texto: 'Evento propio de Zebra en el que se presentó el estudio sobre el estado de la inteligencia artificial en las pymes españolas y un manual práctico de adopción.',
      imagen: zebraSisImage,
      imagenAlt: 'Equipo de Zebra AI Transformation Company en el Spain Innovation Summit',
    },
  },
  'web-integra': {
    empresa: 'Consultora que acompaña a empresas familiares en decisiones como el relevo, la venta o la entrada de un socio.',
    logo: '/logos/integra.png',
    web: 'https://www.integracg.es/',
    cifras: [
      { valor: '4', etiqueta: 'áreas de servicio para un solo cliente, la empresa familiar' },
      { valor: '6', etiqueta: 'preguntas para recomendar por dónde empezar' },
      { valor: '14', etiqueta: 'autodiagnósticos, uno por servicio' },
    ],
    videoAlt: 'Recorrido por la web de Integra. Se ven la portada, los servicios, las referencias, el blog y el recomendador, que acaba proponiendo un plan de sucesión.',
    videoPie: 'De la portada al recomendador, que hace seis preguntas y propone un servicio.',
    reto: [
      'La web anterior, que también hizo Guillén, abría con «Consultoría corporativa y de marketing». Integra se ha ido centrando en la empresa familiar y aquella portada ya no la explicaba.',
      'Quien busca a Integra suele ser el dueño de una empresa con algo encima de la mesa. Un relevo sin decidir, un inversor que ha llamado, un socio que quiere salir. Muchas veces no sabe qué servicio necesita, y la web tenía que ayudarle a averiguarlo antes de pedir una primera reunión.',
    ],
    fases: [
      { titulo: 'Un cliente objetivo claro', texto: 'Retiramos los servicios de marketing y diseño y ordenamos el resto en cuatro áreas. La portada recoge <strong>siete situaciones</strong> que llevan a un empresario a pedir la primera reunión, contadas en primera persona, y cada una enlaza con el servicio que la resuelve.' },
      { titulo: 'SEO, GEO y AEO en cada página', texto: 'Cada servicio tiene su página y responde a lo que pregunta un propietario, por ejemplo cuándo hay que empezar a preparar el relevo. Está escrita para quien busca en Google (SEO), para los asistentes de IA que citan fuentes (GEO) y para los buscadores que contestan directamente (AEO). También reescribimos artículos que el blog ya tenía. Es el mismo trabajo que hacemos en <a href="/servicios/seo-geo/">posicionamiento SEO y GEO</a>.' },
      { titulo: 'Contactos que llegan con contexto', texto: 'El recomendador orienta al visitante hacia un servicio y los autodiagnósticos le dan una puntuación al momento. Quien quiere hablar deja sus datos, y a Integra le llegan con las respuestas. En el recomendador, eso incluye el <strong>tamaño de la empresa y el plazo</strong> que maneja.' },
      { titulo: 'Medición', texto: 'La analítica registra cuántas personas empiezan, terminan y envían cada cuestionario, siempre que acepten las cookies. Con esos datos decidiremos qué preguntas y qué páginas cambiar.' },
    ],
    antesDespues: {
      antes: integraAntes,
      despues: integraDespues,
      antesAlt: 'Página de servicios de la web anterior de Integra, con siete servicios corporativos en tarjetas',
      despuesAlt: 'Página de servicios de la web nueva de Integra, ordenada por áreas con la descripción de cada servicio',
      texto: 'La página de servicios. Antes había que entrar en cada tarjeta para entenderla. Ahora cada área enseña sus servicios y para qué sirven.',
    },
    resultado: 'La web está publicada desde octubre de 2026 y seguimos trabajando en ella con Integra. La medición empezó en diciembre, así que todavía no damos cifras de contactos.',
    faqs: [
      { question: '¿Cómo se adapta una web al cliente objetivo?', answer: 'Se parte de las situaciones en las que ese cliente busca ayuda y se ordena la web alrededor de ellas. En la de Integra son siete, desde un inversor que llama de improviso hasta un socio que quiere salir, y cada una lleva a su servicio. Lo que ese cliente no viene a buscar se retira, como hicimos con marketing y diseño.' },
      { question: '¿Qué es un recomendador de servicios en una web?', answer: 'Es un cuestionario corto que le dice al visitante por qué servicio empezar según lo que contesta. El de Integra tiene seis preguntas, entre ellas qué le preocupa, cuánto factura la empresa y para cuándo quiere resolverlo. Si la persona deja sus datos, la consultora recibe también las respuestas y prepara mejor la llamada.' },
      { question: '¿Se puede rehacer una web sin perder el posicionamiento?', answer: 'El riesgo baja mucho si se conservan las direcciones de las páginas y las que cambian se redirigen a su equivalente. En la web de Integra mantuvimos las direcciones que ya conocía Google y pusimos una redirección permanente en las que cambiaron. Después revisamos en Search Console cómo las estaba procesando.' },
    ],
  },
  'meta-ads-tienda-joyeria': {
    empresa: 'Marca de joyería personalizable que vende por internet. Contamos el trabajo sin dar su nombre.',
    cifras: [
      { valor: '3', etiqueta: 'calendarios de promoción, para diciembre, enero y abril' },
      { valor: 'De 9 a 4', etiqueta: 'entradas en el menú de la tienda, según nuestra propuesta' },
    ],
    reto: [
      'La marca quería vender más. Ya había hecho anuncios, pero no entendía bien cómo se segmentaban ni en qué se iba el dinero.',
      'Empezamos en diciembre, con la Navidad encima y las rebajas justo después. El producto son collares que cada persona monta a su gusto, y eso se explica mucho mejor en un vídeo que en una ficha.',
    ],
    fases: [
      { titulo: 'Primero, el plan', texto: 'Separamos lo que se iba a gastar en anuncios de lo que costaba gestionarlos, para que la marca supiera siempre en qué invertía. Las campañas de <strong>interacción</strong> irían todos los meses. Las de <strong>contactos</strong> se guardaban para rebajas, Black Friday, Navidad o San Valentín.' },
      { titulo: 'A quién enseñar el anuncio', texto: 'La <strong>segmentación en Meta Ads</strong> era lo que más se le resistía a la marca. La trabajamos para que los anuncios llegaran a quien ya tenía interés en este tipo de joyería.' },
      { titulo: 'Los vídeos del propio perfil', texto: 'Los vídeos orgánicos fueron lo que mejor funcionó, y el presupuesto se fue a los reels, donde mejor se ve el producto. En enero, casi dos tercios los llevó el de rebajas y el resto, uno de un collar.' },
      { titulo: 'La tienda a la que llega el anuncio', texto: 'El menú tenía nueve categorías sueltas. Propusimos dejarlas en cuatro, con la personalización en su propio apartado, y añadir una página que contara quién está detrás de la marca. Es lo que revisamos también cuando llevamos la <a href="/servicios/publicidad-online/">publicidad online</a> de una empresa.' },
    ],
    resultado: 'Subieron el tráfico de la tienda y la conversión, porque los anuncios llegaban a gente interesada. La marca se acercó mucho más a su cliente ideal y empezó a leer sus propios números, como el coste por clic (CPC) y el retorno de la inversión (ROI). Las cifras exactas no las publicamos.',
    faqs: [
      { question: '¿Cómo hacer la segmentación en Meta Ads para un ecommerce?', answer: 'Empieza por quien ya compra en tu tienda. Mira qué tienen en común esas personas y dirige los anuncios a gente parecida, antes de abrirlos a más público. En esta tienda de joyería, el tráfico y la conversión subieron cuando los anuncios empezaron a llegar a personas con interés en el producto.' },
      { question: '¿Por qué mis anuncios de Meta Ads no traen ventas?', answer: 'Suele fallar una de estas dos cosas. O el anuncio llega a gente que no tiene interés en lo que vendes, o la tienda no le ayuda a decidirse cuando entra. En este caso trabajamos las dos, la segmentación y el menú. Antes de subir el presupuesto, mira cuánto te cuesta cada clic y qué ventas deja.' },
      { question: '¿Qué conviene anunciar en Meta Ads con poco presupuesto?', answer: 'Pocas piezas, y mejor si son vídeos de tu perfil que ya han gustado. Con esta tienda elegimos dos reels en enero y otros dos en abril. Si repartes el mismo dinero entre diez publicaciones, a cada una le queda muy poco para llegar a alguien.' },
      { question: '¿Cuándo usar una campaña de interacción en Meta Ads y cuándo una de ventas?', answer: 'La de interacción sirve todo el año, porque ayuda a que más gente conozca la marca. La de ventas funciona mejor cuando la persona tiene un motivo para decidirse, como las rebajas o un regalo de Navidad. Con esta tienda planteamos la primera cada mes y reservamos las de contactos para esas fechas.' },
    ],
  },
  'redes-tienda-novias': {
    empresa: 'Boutique de Zaragoza que viste a novias, madrinas e invitadas. Contamos el trabajo sin dar su nombre.',
    cifras: [
      { valor: '+10.000', etiqueta: 'seguidores en Instagram, desde unos 4.000' },
      { valor: '8', etiqueta: 'meses de contenido, de enero a agosto de 2025' },
      { valor: '2', etiqueta: 'publicaciones por semana en el plan, una de ellas en vídeo' },
    ],
    reto: [
      'La boutique quería un Instagram más cuidado y que llegara a más gente. Tenía unos 4.000 seguidores, sobre todo mujeres de 35 a 65 años. Nosotros queríamos llegar también a las más jóvenes, que empiezan a tener bodas en la agenda.',
      'Hasta entonces se publicaba una foto fija cada dos o tres días. Salía el vestido, pero casi nunca quien te atiende al entrar. Y ponerse delante de la cámara era justo lo que más les costaba.',
    ],
    fases: [
      { titulo: 'De qué hablar', texto: 'Elegimos <strong>cuatro temas</strong>. Consejos para vestir en una boda, tendencias, charlas de moda y novias de la casa. El día a día de la tienda se quedó para las historias.' },
      { titulo: 'Ideas para cada tipo de boda', texto: 'Una invitada no se viste igual para una boda <strong>de día que de noche, en el campo que en la ciudad</strong>. De ahí salieron muchos vídeos. También respondimos a dudas muy concretas, como si se puede ir con zapato plano o cómo abrigarse en una boda de invierno.' },
      { titulo: 'Las trabajadoras, en cámara', texto: 'Las ideas corrían por nuestra cuenta y se grababa en la propia tienda, con una sesión de dos horas al mes en el plan. Su cercanía fue lo que más gustó.' },
      { titulo: 'Cada tema en su temporada', texto: 'Enero era para madrinas y zapatos personalizados. En primavera tocaban bolsos, bautizos y comuniones, y en junio y julio, novias e invitadas de verano. Así preparamos los calendarios de <a href="/servicios/redes-sociales/">redes sociales y contenido</a>.' },
    ],
    resultado: 'La cuenta pasó de unos 4.000 seguidores a más de 10.000. El salto llegó con varios vídeos virales que daban ideas de vestidos de invitada. También se notó en la tienda, donde entraban clientas que venían de Instagram, sobre todo después de publicar ideas para distintos tipos de boda.',
    faqs: [
      { question: '¿Cómo conseguir más seguidores en Instagram para una tienda de ropa?', answer: 'Con vídeos que den ideas para una ocasión concreta. Esta boutique pasó de unos 4.000 a más de 10.000 seguidores, y el salto llegó con vídeos virales de vestidos de invitada. También gustaba mucho ver a las trabajadoras. Antes se publicaba solo la foto del vestido cada dos o tres días.' },
      { question: '¿Qué ideas de contenido funcionan en Instagram para una tienda de ropa?', answer: 'Las que responden a lo que la clienta se pregunta antes de comprar. En esta boutique fueron los vestidos según el tipo de boda, los zapatos planos, los tipos de madrina o cómo abrigarse en invierno. Con cada pregunta se puede preparar un vídeo, y la temporada te dice cuál toca publicar.' },
      { question: '¿Cuántas veces hay que publicar en Instagram a la semana?', answer: 'Las que puedas mantener sin bajar la calidad. Para esta boutique planteamos dos publicaciones por semana, una de ellas en vídeo como mínimo, y las historias aparte para el día a día. Es mejor sostener ese ritmo varios meses que publicar a diario tres semanas y parar.' },
      { question: '¿Instagram lleva clientas a una tienda física?', answer: 'En este caso, sí. Entraban clientas diciendo que venían de Instagram, y pasaba más cuando se publicaban ideas para bodas de día, de noche, de campo o de ciudad. No tenemos un recuento exacto, así que si te interesa medirlo, pregunta en el mostrador cómo te han conocido y apúntalo.' },
      { question: '¿Cómo grabar vídeos en una tienda si cuesta ponerse delante de la cámara?', answer: 'Lleva las ideas preparadas y graba en un sitio conocido. A estas trabajadoras les costaba, así que las ideas las poníamos nosotros y se grababa en su propia tienda, en sesiones pensadas para dos horas. Al final, lo que más gustó a los seguidores fue su cercanía.' },
    ],
  },
  'redes-sector-agrario': {
    empresa: 'Una empresa de suministros para agricultura y ganadería y dos viveros. Contamos el trabajo sin dar sus nombres.',
    cifras: [
      { valor: 'Más de 35', etiqueta: 'semanas de contenido preparadas desde mayo de 2022' },
      { valor: '4', etiqueta: 'canales (Instagram, Facebook, LinkedIn y la web)' },
    ],
    reto: [
      'Las tres empresas buscaban lo mismo, que se reconociera su marca y que sus clientes confiaran en ella.',
      'Un agricultor nota enseguida cuándo un texto lo ha escrito alguien que no ha pisado una finca, y nosotros veníamos del marketing. Quienes sabían eran sus técnicos. Había que sacarles esa información cada semana y publicarla sin cambiarle el sentido.',
    ],
    fases: [
      { titulo: 'Un responsable por tema', texto: 'En la empresa de suministros, cada área tenía a alguien que nos pasaba la información y las fotos. Uno llevaba sanidad animal, otro semillas y otro cerramientos para granjas. Nosotros lo escribíamos para que se entendiera, con el dato técnico intacto.' },
      { titulo: 'El calendario lo marca el campo', texto: 'En el vivero se hablaba de lo que tocaba. <strong>Almendro y paraguayo en junio, albaricoque en julio, injertos y reservas en agosto</strong>. Después venían los portainjertos y las ferias de otoño.' },
      { titulo: 'Un texto para cada canal', texto: 'La misma noticia se escribía de una forma para Instagram y Facebook y de otra para LinkedIn, donde están los proveedores y los profesionales. Algunas iban también a la web. Es como trabajamos las <a href="/servicios/redes-sociales/">redes sociales</a> de una empresa.' },
      { titulo: 'LinkedIn para el equipo', texto: 'Dimos dos sesiones sobre LinkedIn al equipo de la empresa de suministros. Para el almendro preparamos además un correo de campaña.' },
    ],
    resultado: 'Lo que mejor funcionó fue la constancia. Publicar semana tras semana lo que contaban sus técnicos reforzó el posicionamiento de cada marca. No damos nombres ni cifras de las cuentas.',
    faqs: [
      { question: '¿Cómo hacer marketing agrícola en redes sociales?', answer: 'Publicando con constancia lo que saben tus técnicos. En este trabajo, cada tema tenía un responsable dentro de la empresa que nos pasaba la información y las fotos, y nosotros la escribíamos para cada red. El calendario lo ponía el campo, con el almendro en junio o los injertos en agosto. Fueron más de 35 semanas de contenido.' },
      { question: '¿Para qué le sirven las redes sociales a una empresa agraria?', answer: 'Para que se reconozca la marca y el cliente confíe en ella. Era lo que buscaban estas tres empresas. Quien compra planta, semilla o material para una granja quiere saber con quién trata, y ver cada semana a un equipo que conoce su oficio ayuda a dar esa confianza.' },
      { question: '¿Qué puede publicar en redes una empresa del sector agrario?', answer: 'Lo que está pasando en el campo esa semana. En el vivero eran las variedades de cada mes, las reservas y las ferias. En la empresa de suministros, sanidad animal, semillas y cerramientos. Son temas que el cliente ya tiene en la cabeza y que la empresa conoce de primera mano.' },
      { question: '¿Quién escribe el contenido técnico de una empresa agraria?', answer: 'Entre dos. El técnico pone el dato y las fotos, y quien lleva las redes lo escribe y lo adapta a cada canal. Conviene que cada tema tenga un responsable dentro de la empresa, porque así la información llega todas las semanas y hay alguien que revisa que esté bien contada.' },
      { question: '¿Sirve LinkedIn para una empresa agraria?', answer: 'Puede servir para tratar con proveedores, distribuidores y técnicos. En este caso escribíamos un texto propio para LinkedIn, distinto del de Instagram, y dimos al equipo dos sesiones sobre cómo usar la red. No tenemos el dato de qué red dio más resultado, así que tómalo como una opción que probar.' },
    ],
  },
  integra: {
    empresa: 'Consultora de dirección estratégica y gestión empresarial para pymes, empresas familiares y empresas medianas.',
    logo: '/logos/integra.png',
    web: 'https://www.integracg.es/',
    cifras: [
      { valor: '4-5', etiqueta: 'empresas cliente atendidas con la nueva línea' },
      { valor: '1', etiqueta: 'línea de servicios digitales creada desde cero' },
    ],
    reto: [
      'Integra quería añadir a su propuesta de valor una línea de servicios de comunicación digital, más allá de la consultoría gerencial tradicional. Me encargaron desarrollarla y ponerla en marcha.',
    ],
    fases: [
      { titulo: 'Presencia digital propia', texto: 'El primer paso fue construir la presencia digital de Integra desde cero, con su web corporativa como punto de partida, para que la consultora tuviera credibilidad digital antes de ofrecérsela a sus clientes.' },
      { titulo: 'Servicio a sus clientes', texto: 'A partir de ahí trabajé directamente con <strong>4-5 empresas cliente</strong> de Integra, con estrategia digital, planificación de comunicación, consultoría y gestión de redes sociales. Cada cliente tenía un punto de partida distinto, lo que requería un diagnóstico individualizado antes de cualquier ejecución.' },
    ],
    resultado: 'La línea de servicios digitales entró en el catálogo de Integra, con planes de comunicación, social media y relaciones públicas. En 2026 la consultora retiró esos servicios de su catálogo al renovar <a href="/trabajo/web-integra/">su web nueva</a>. Lo más valioso fue trabajar en consultoría pura, donde el cliente es una dirección general que toma decisiones con impacto real y el consultor tiene que ganarse la confianza antes de que se escuche cualquier recomendación.',
  },
  broco: {
    logo: '/logos/broco.png',
    empresa: 'Marca de moda urbana sostenible creada desde cero por tres amigos en Zaragoza.',
    cifras: [
      { valor: '400-500', etiqueta: 'pedidos' },
      { valor: '5.000', etiqueta: 'seguidores construidos desde cero' },
      { valor: '0 €', etiqueta: 'de inversión externa, hasta el punto de equilibrio' },
    ],
    reto: [
      'Broco nació sin presupuesto, sin equipo externo y sin manual de instrucciones. La ambición era ser una marca diferencial a nivel nacional en moda urbana sostenible, con algodón orgánico como estándar de producto y una línea visual juvenil, coherente y con carácter.',
      'El nombre salió de fusionar «brother» con «co», el apelativo que define la forma de hablar en Zaragoza, y el protagonista visual fue el brócoli: un símbolo deliberadamente atrevido que rompía con la seriedad de la moda convencional y anclaba el mensaje de sostenibilidad con personalidad propia.',
    ],
    fases: [
      { titulo: 'Todo construido desde cero', texto: 'Todo lo que Broco necesitaba para existir había que construirlo: el plan de negocio y de viabilidad, la identidad visual completa, la narrativa de marca, el packaging, el diseño de producto, la negociación con proveedores, el eCommerce y la estrategia de redes sociales. Cuando llegaban los pedidos, también los preparábamos y enviábamos nosotros.' },
      { titulo: 'Estrategia de marca y negocio', texto: 'Asumí la estrategia de marca, las decisiones comerciales, la identidad visual y la arquitectura de negocio. No solo diseñaba: también pensaba en márgenes, en posicionamiento y en cómo construir algo que pudiera escalar.' },
    ],
    resultado: 'El resultado fue real: <strong>400-500 pedidos</strong> y una comunidad de <strong>5.000 seguidores</strong> construida desde cero, sin inversión externa, hasta llegar al punto de equilibrio económico. El proyecto terminó por una decisión consciente: las diferencias de implicación y de visión entre socios generaron una tensión que decidimos resolver antes de que afectara a lo que más importaba. Fue una de las lecciones más honestas sobre liderazgo, roles y expectativas, y define cómo trabajo hoy con equipos y clientes.',
    destacado: {
      titulo: 'La marca',
      texto: 'Camisetas de algodón orgánico en colores suaves, mensajes positivos y una vida al aire libre: la identidad que construimos para Broco, de la gorra al estampado.',
      galeria: [
        { imagen: brocoIg1, alt: 'Gorra negra con el logotipo de Broco' },
        { imagen: brocoIg2, alt: 'Camiseta verde menta de Broco' },
        { imagen: brocoIg3, alt: 'Camiseta azul de Broco con estampado en la espalda' },
        { imagen: brocoIg4, alt: 'Camiseta amarilla de Broco con el mensaje «kind people are my kinda people»' },
      ],
    },
  },
  'muebles-rey': {
    empresa: 'Marca de Grupo Rey Corporación, uno de los grupos de retail de muebles con mayor recorrido en España.',
    logo: '/logos/rey.png',
    cifras: [
      { valor: '25.000', etiqueta: 'seguidores, desde unos 15.000' },
      { valor: '+20.000 €', etiqueta: 'al mes en Meta Ads, entre Muebles Rey y Muebles Tuco' },
      { valor: '>1,5 %', etiqueta: 'de CTR en las campañas de conversión' },
    ],
    reto: [
      'Muebles Rey es una marca nacional con años de historia, y el grupo quería llevar su estilo y su marca al punto que buscaba, con la gestión de redes y de paid media al día.',
    ],
    fases: [
      { titulo: 'Gestión completa de redes sociales', texto: 'Estrategia, planificación editorial, producción y comunidad, con una voz propia dentro de un grupo en el que llegué a llevar la comunicación digital de hasta <strong>6 marcas en paralelo</strong>. En el grupo lideré además más de 3 eventos de inauguración de tiendas, coordinando la presencia física, la cobertura en redes y el seguimiento posterior.' },
      { titulo: 'Paid media gestionado por separado', texto: 'Las campañas de Meta Ads de Muebles Rey y Muebles Tuco sumaban más de <strong>20.000 € al mes</strong>, segmentadas por marca, producto y temporada: campañas de awareness con CPM por debajo de la media del retail y de conversión con CTR por encima del <strong>1,5 %</strong> y ROAS positivo en las líneas de producto principales.' },
      { titulo: 'Una agencia de referencia para elevar la marca', texto: 'La marca necesitaba una atención más detallada y especializada de la que se podía dar íntegramente desde dentro. Identifiqué la mejor agencia de comunicación, la propuse y la incorporé, y trabajamos de forma complementaria. Sigue con la marca a día de hoy.' },
      { titulo: 'Perspectivas, el videopodcast de la marca', texto: 'Perspectivas ya se había intentado con otra agencia sin el resultado esperado. Lo montamos todo junto con la producción de la agencia que incorporamos, alineado con el mensaje, el estilo y la nueva identidad de Muebles Rey, y las campañas de paid media para darlo a conocer las hicimos por nuestra cuenta.' },
    ],
    resultado: 'Durante mi etapa, la comunidad de Muebles Rey pasó de aproximadamente <strong>15.000 a 25.000 seguidores</strong>, con más engagement y alcance orgánico. Y la agencia que elegimos sigue con la marca: las mejores decisiones son las que siguen funcionando cuando ya no estás.',
    comparativas: [{ etiqueta: 'Seguidores de Muebles Rey', antes: 15000, despues: 25000, unidad: 'seguidores' }],
    destacado: {
      titulo: 'Perspectivas, el videopodcast de Muebles Rey',
      texto: 'Tráiler del videopodcast de la marca: montado junto con la producción de la agencia y lanzado con nuestras propias campañas de paid media.',
      video: { id: 'rHpAE7U9OEs', titulo: 'Tráiler de Perspectivas, el videopodcast de Muebles Rey' },
    },
  },
  'muebles-tuco': {
    empresa: 'Marca de Grupo Rey Corporación, uno de los grupos de retail de muebles con mayor recorrido en España.',
    logo: '/logos/tuco.png',
    cifras: [
      { valor: '35.000', etiqueta: 'seguidores, desde unos 20.000' },
      { valor: '6', etiqueta: 'marcas del grupo con voz propia en paralelo' },
      { valor: '+20.000 €', etiqueta: 'al mes en Meta Ads, entre Muebles Tuco y Muebles Rey' },
    ],
    reto: [
      'Muebles Tuco convivía con otras marcas del mismo grupo. Necesitaba crecer en redes con una voz propia, que no se confundiera con la de <a href="/trabajo/muebles-rey/">Muebles Rey</a> ni con el resto.',
    ],
    fases: [
      { titulo: 'Gestión completa de redes sociales', texto: 'Estrategia, planificación editorial, producción y comunidad. Llegué a llevar la comunicación digital de hasta <strong>6 marcas del grupo en paralelo</strong>, incluidas franquicias, así que cada una necesitaba una identidad diferenciada y un criterio claro para no confundirse con las demás.' },
      { titulo: 'Meta Ads', texto: 'Las campañas de Meta Ads de Muebles Tuco y Muebles Rey sumaban más de <strong>20.000 € al mes</strong>, segmentadas por marca, producto y temporada, con campañas de conversión por encima del <strong>1,5 %</strong> de CTR y ROAS positivo en las líneas de producto principales.' },
      { titulo: 'Taller de inauguración en Castellón', texto: 'Para la apertura de una tienda nueva en Castellón preparé y dirigí el taller de inauguración: una actividad práctica con clientes en la propia tienda, decorando piezas de cerámica alrededor de una mesa.' },
      { titulo: 'Spot de marca', texto: 'Lideré la producción de un spot para Muebles Tuco: idea creativa, guion, planificación y coordinación del rodaje, incluida la propuesta y contratación del grupo musical que lo protagoniza, y supervisión final para mantener la coherencia con la identidad de la marca.' },
    ],
    resultado: 'Durante mi etapa, la comunidad de Muebles Tuco pasó de aproximadamente <strong>20.000 a 35.000 seguidores</strong>, con más engagement y alcance orgánico.',
    comparativas: [{ etiqueta: 'Seguidores de Muebles Tuco', antes: 20000, despues: 35000, unidad: 'seguidores' }],
    destacado: {
      titulo: 'Spot de marca de Muebles Tuco',
      texto: 'Música en directo, atmósfera de marca y producto, de la idea al rodaje.',
      video: { id: 'i6RH0EIlEus', titulo: 'Spot de marca Muebles Tuco' },
    },
  },
  slm: {
    empresa: 'Marca de Grupo Rey Corporación, el mismo grupo de retail de muebles que Muebles Rey y Muebles Tuco.',
    logo: '/logos/slm.png',
    cifras: [],
    reto: [
      'SLM, marca del mismo grupo, necesitaba cartelería para varias de sus tiendas.',
    ],
    fases: [
      { titulo: 'Cartelería de tienda', texto: 'Desde el equipo de marketing del grupo fuimos los encargados de desarrollar la cartelería de varias de sus tiendas.' },
    ],
    resultado: 'Cartelería propia en varias tiendas de SLM, dentro del mismo grupo en el que llevaba también <a href="/trabajo/muebles-rey/">Muebles Rey</a> y <a href="/trabajo/muebles-tuco/">Muebles Tuco</a>.',
  },
};

export const getDetalle = (slug: string) => DETALLES[slug];
