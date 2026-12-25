// =====================================================
//  AQUÍ CAMBIAS TODO. Guarda (Ctrl+S) y recarga index.html
//  Los textos van entre comillas. No borres las comas.
// =====================================================
const CONFIG = {

  titulo: "Feliz Navidad, mi amor",
  tituloSobre: "¡Una Navidad para ti!",     // texto encima del sobre
  saludo: "Querido amor",                   // inicio de la carta
  firma: `Para ti,
con todo mi amor`,
  imagenCarta: "imagenes/carta.png",        // la imagen debajo de la carta
  fondoSobre: "imagenes/fondo_sobre.jpg",   // fondo detrás del sobre
  fondoCarta: "imagenes/fondo_carta.png",   // fondo de la carta
  musica: "musica.mp3",                     // pon tu canción MP3 en la carpeta navidad

  // ---------- LA CARTA (entre ` ` puedes usar varios renglones) ----------
  carta1: `Buenas, o feliz Navidad, no sé qué decirte, pero bueno, te quiero desear una feliz Navidad y que la pases bien. Yyyyy parezco paloma, perdón JAJAJA.

Pero quiero decirte que no estoy enojado, sino que siempre estoy así, y más contigo, porque mi cabeza no deja de pensar en ti. Por eso a veces parezco enojado o muy serio, pero quiero que sepas que te quiero... No, no, no, te amo, porque:
Casi todos sabemos querer,
pero pocos sabemos amar.
Es que amar y querer no es igual,
amar es sufrir, querer es gozar,`,

  cancion: ``,   // <-- PEGA AQUÍ LA CANCIÓN, entre las dos comillas ` `

  carta2: `JAJAJA, solo te quería decir que, aunque no te hable, eso no significa que no te ame. Espero que la pases bien y recuerda no excederte con el alcohol ni fumar, aunque sé que no lo vas a hacer.

Y perdón si suena raro. Llevo dos días sin dormir y literalmente tuve que correr por toda una montaña. Estoy un poco tonto en este momento y disociado, pero te amo. Creo que ya te lo dije JAJAJA.`,

  // ---------- REGALOS: cada uno abre su propio video ----------
  // video: pega el link completo de TikTok o YouTube.
  // Puedes copiar un bloque { ... }, para agregar más regalos.
  regalos: [
    { imagen: "imagenes/regalo1.png", titulo: "Regalo 1", mensaje: "Este video representa algo que quisiera poder darte. Y aunque parezca imposible, si estuviera en mis manos, intentaría recrearlo en código. Sé que nunca sería exactamente lo mismo, pero tendría algo que para mí vale mucho más: horas de esfuerzo, dedicación y, sobre todo, mucho amor. Porque si hay algo que me gustaría hacer, es crear algo que sea solamente tuyo.",                 video: "https://www.tiktok.com/@agus._.mg1/video/7601996836341075218?is_from_webapp=1&sender_device=pc&web_id=7646549808383493648" },
    { imagen: "imagenes/regalo2.png", titulo: "Regalo 2", mensaje: "Quisiera que pudieras entrar en mi cabeza por un momento y ver todo el amor que te tengo. No solamente por cómo te ves, sino por todo lo que eres: tu actitud, tu forma de reír, tu manera de mirar, tus gestos y hasta esas pequeñas palabras que quizás para ti no significaron mucho, pero que a mí se me quedaron grabadas.Y sé que pienso demasiado en ti porque llevo tres semanas tarareando una canción: Chica Vampiro. Chica vam vam vam, chica chica vampiro, chica vam vam vam... Y no puedo sacármela de la cabeza porque cada vez que la tarareo termino acordándome de ti. JAJAJA. Creo que ya es preocupante que hasta una canción tan random me haga pensar en ti, pero bueno, supongo que así funciona mi cabeza últimamente.",     video: "https://www.tiktok.com/@mmr_sstmnd/video/7678157113067277576?is_from_webapp=1&sender_device=pc&web_id=7646549808383493648" },
    { imagen: "imagenes/regalo3.png", titulo: "Regalo 3", mensaje: "Simplemente, Pizarnik describe mi forma de amar. Aunque trate de explicarlo de mil maneras, al final solo puedo decir que te amo a ti.", video: "https://www.tiktok.com/@dontfeelu_/video/7657050776631594270?is_from_webapp=1&sender_device=pc" },
    { imagen: "imagenes/regalo4.png", titulo: "Regalo 4", mensaje: "Yo siento el amor que Julio Jaramillo les pone a sus canciones, y si pudiera dedicarte una, sería Nuestro juramento.",          video: "https://www.tiktok.com/@cr2sz2/video/7685056970554100999?is_from_webapp=1&sender_device=pc&web_id=7646549808383493648" },
    { imagen: "imagenes/regalo5.png", titulo: "Regalo 5", mensaje: "No sé cómo CUCO puede hacer canciones que transmitan tanto de lo que siento por ti. Es curioso cómo mi mirada inevitablemente termina desviándose hacia tus ojos.",   video: "https://www.tiktok.com/@forgottenocuped/video/7389481459192483078?is_from_webapp=1&sender_device=pc&web_id=7646549808383493648" },
    { imagen: "imagenes/regalo6.png", titulo: "Regalo 6", mensaje: "Sé que todavía no te conozco del todo, pero de verdad quiero conocerte tanto que, cuando alguien diga tu nombre, me salga un diálogo mental que te describa.",   video: "https://www.tiktok.com/@kuroe.e/video/7586797346323713292?is_from_webapp=1&sender_device=pc&web_id=7646549808383493648" },
  ],

  // ---------- IMÁGENES ----------
  // Cambia el archivo en la carpeta "imagenes" (mismo nombre)
  // o escribe aquí otro nombre. Puedes agregar más.
  palomas: ["imagenes/paloma1.png", "imagenes/paloma2.png", "imagenes/paloma3.png", "imagenes/paloma4.png"],
  corazones: ["imagenes/corazon1.png", "imagenes/corazon2.png", "imagenes/corazon3.png", "imagenes/corazon4.png"],

  // ---------- MENSAJES QUE FLOTAN ----------
  mensajes: [
    "Te amo", "Feliz Navidad", "Pienso en ti", "Mi persona favorita",
    "Eres mi mejor regalo", "Contigo todo es mejor", "Pasa una linda noche",
    "Te quiero... no, te amo", "No estoy enojado JAJAJA", "Parezco paloma",
  ],
};
