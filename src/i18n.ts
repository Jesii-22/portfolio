export const dict = {
  es: {
    "hero.name": "Jesica · multimedia",
    "hero.tag": "Creativity has no limits",
    "hero.photo": "tu foto acá",
    "about.title": "Sobre mí",
    "about.sub": "Creatividad, diseño e ideas en movimiento.",
    "about.p1": "Soy Jesica, estudiante avanzada de la Licenciatura en Tecnología Multimedial y creativa por naturaleza. Me interesa explorar distintas formas de comunicar, experimentar con recursos visuales y transformar ideas en proyectos que tengan identidad propia.",
    "about.p2": "Mi recorrido combina diseño gráfico, comunicación, publicidad, creación de contenido y producción audiovisual. Disfruto tanto del proceso creativo como de encontrar soluciones visuales que transmitan algo y conecten con las personas.",
    "about.p3": "Trabajé en proyectos de comunicación institucional, diseño para marcas, contenido para redes sociales y desarrollo de piezas gráficas y audiovisuales. También exploro nuevas tecnologías y herramientas de inteligencia artificial como parte del proceso creativo.",
    "about.p4": "No me gusta limitarme a una sola disciplina. Me inspira aprender, probar cosas nuevas, combinar lenguajes y encontrar posibilidades donde otros ven una idea por desarrollar.",
    "about.p5": "Este espacio reúne una parte de lo que hago, lo que me interesa y todo lo que todavía tengo ganas de crear. Siempre explorando. Siempre creando.",
    "uni.title": "Mis universos",
    "uni.hint": "Tocá las cartas",
    "work.title": "Trabajos",
    "work.hint": "Arrastrá para explorar",
    "stars.title": "¿De qué signo sos?",
    "stars.btn": "Otra frase",

    "contact.title": "¿Hacemos algo juntos?",
  },
  en: {
    "hero.name": "Jesica · multimedia",
    "hero.tag": "Creativity has no limits",
    "hero.photo": "your photo here",
    "about.title": "About me",
    "about.sub": "Creativity, design and ideas in motion.",
    "about.p1": "I'm Jesica, an advanced student of Multimedia Technology and a creative by nature. I like exploring different ways to communicate, experimenting with visuals and turning ideas into projects with their own identity.",
    "about.p2": "My path mixes graphic design, communication, advertising, content creation and audiovisual production. I enjoy the creative process as much as finding visual solutions that say something and connect with people.",
    "about.p3": "I've worked on institutional communication, brand design, social media content, and graphic and audiovisual pieces. I also explore new technologies and AI tools as part of my creative process.",
    "about.p4": "I don't like limiting myself to one discipline. I'm inspired by learning, trying new things, mixing languages and finding possibilities where others see an idea waiting to be developed.",
    "about.p5": "This space gathers part of what I do, what I care about and everything I still want to create. Always exploring. Always creating.",
    "uni.title": "My universes",
    "uni.hint": "Tap the cards",
    "work.title": "Work",
    "work.hint": "Drag to explore",
    "stars.title": "What's your sign?",
    "stars.btn": "Another one",

    "contact.title": "Shall we make something together?",
  },
} as const;
export type Lang = keyof typeof dict;
export type Key = keyof (typeof dict)["es"];
