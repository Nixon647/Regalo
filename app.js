// =====================================================================
// =====================================================================
// EDITA AQUÍ LOS MENSAJES DE TUS TARJETAS (CARTAS NORMALES)
// =====================================================================
// =====================================================================
// Reemplaza los textos entre comillas por tus propios mensajes.
// Tienes que proporcionar al menos algunas frases.
// La aplicación se encargará de mezclarlas y repartirlas en los sobres.
// Para tener 220 cartas normales (9 por sobre en 22 sobres = 198), 
// puedes poner cuantas frases quieras y la app las repetirá aleatoriamente si faltan.

const mensajesNormales = {
    "Afecto": [
        "Eres una persona increíble.",
        "Tienes una forma de tratar muy calida.",
        "Me encanta pasar tiempo contigo.",
        "Gracias por estar ahí (ahí en donde? No se. Pero ahí",
        "Tienes un corazón de pollito de colores.",
        "Estar en llamada contigo es divertido.",
        "Conocerte fue lo más divertido que me pasó.",
        "Me gusta escuchar las webdas que dices.",
        "Adoro la consideración que tienes conmigo.",
        "Hay una conexión muy divertida cuando pasamos tiempo juntos.",
        "Eres una excelente amiga y persona, jamás cambies.",
        "Jamás dejes de esforzarte.",
        "Eres súper fuerte",
        "Eres valiente y jamás te rindes pese a toda adversidad",
        "Me enorgulleces cada día",
        "Gracias por pegarte el viaje",
        "Eres la mejor mujer del mundo",
        "Contigo si cantaría la de 'Mi pobre profesor de amor''",
        "El cielo es azul, la nieve es blanca aro aro aro aro (perdón iba a escribir algo más pero se me cortó la inspiración)",
        "Espero que jamás te canses de leer mis cartas, y si lo haces, me avisas y no te vuelvo a escribir nunca más nada",
        "Eres la mejor jugadora de ori que conozco",
        "Te diría que eres la mejor jugadora de lol pero es que eso ya lo sabes así que ni comentario está de mas",
        "Acaso eres Bolon de verde? Porque me encantas",
        "Eres la 'L' de mi 'OL', juntos formamos 'LOL' (ahora necesitamos a alguien que sea 'Wilf' y otro 'Rift') para que quede parejo XDDD",
        "Adoro la consideracion que me tienes",
        "Me gustan tus regalos",
        "Me gusta oir tus historias como no tienes idea, de hecho , ¿No tienes una por ahi?",
        "Siempre me ha sorprendido cómo logramos conectar tan bien a pesar de los kilómetros.",
        "Es lindo tener a alguien con quien compartir pequeñas alegrías de forma virtual.",
        "La distancia no cambia en nada lo especial que es tenerte cerca.",
        "Mis dias por lo general suelen ser muy basicos y aburridos, pero siempre te tengo presente.",
        "Me da mucha risa pensar en cómo defiendes tu biblioteca de juegos con tanto orgullo.",
        "Siempre es divertido molestarte un poco con tus gustos",
        "Adoro ddarte tiempo aunque este haciendo mis cosas de alumno responsable",
        "Espero que hoy ganes muchas partidas y subas de nivel.",
        "Me encanta la idea de que estudies esa carrera en diseño gráfico y se lo mucho que te gusta y porque sigues esforzandote en ella",
        "Quería tomarme un momento para agradecerte por algo muy específico (Tu)",
        "Nuestra vida es un caos constante de tareas y horarios imposibles... Pero sabes que? (Te voy a dejar con la duda juasjuasjuas)",
        "Respecto a lo de dejarte con la duda de hace rato.. na, me pase, adito que me gusta como ambos nos adaptamos para poder conversar",
        "Valoro enormemente esa paciencia de santa que tienes conmigo siempre (Ya me debiste haber mandado a la verga hace mucho)",
        "No cualquier persona se queda despierta o cambia sus planes solo para charlar un rato (Pero nosotros si, bueno tu mas que yo, la verdad)",
        "Tus detalles demuestran el inmenso corazón que tienes",
        "Espero que la vida te devuelva toda esa comprensión multiplicada por mil uwu",
        "Siempre intento desocuparme un poco más temprano para no hacerte esperar, y aun asi lo hago xddd",
        "Gracias por ser un puerto seguro en medio de mis días agitados",
        "Te mereces siempre lo mejor de este mundo",
        "Hoy vi un video de League of Legends y fue inevitable no pensar en ti.",
        "Hablamos pronto para que me cuentes tus nuevas hazañas.",
        "A veces me pregunto qué pensarías si te hubiera dado alas en lugar de frenarte... XD",
        "la verdad es que nuestra dinámica de amigos es simplemente perfecta así",
        "Disfruto demasiado de esta confianza sincera sin las complicaciones y presiones del romance",
        "Me encanta que podamos hablar de cualquier locura sin sentir presión de ningún tipo",
        "Eres de las mejores personas que se han cruzado por mi vida digital",
        "Gracias por recordarme que los detalles simples son los que más cuentan",
        "Aunque estés en la costa y yo en la sierra, el cariño es inmens jajaja.",
        "Gracias por entender mis límites y quedarte a mi lado solo como una gran amiga",
        "Nuestras largas conversaciones nocturnas son como un libro lleno de historias",
        "Me has compartido tantas vivencias que siento que te conozco desde siempre",
        "Es un privilegio que confíes en mí lo suficiente como para contarme tu mundo.",
        "Me maravilla cómo cada historia tuya me deja una enseñanza totalmente nueva",
        "Guardaré cada uno de esos relatos tuyos como un pequeño tesoro en mi memoria.",
        "estaré aquí para leer con atención el próximo capítulo de tu vida",
        "A veces el estrés del día a día nos hace olvidar lo inmensamente valiosos que somos.",
        "Quiero que leas este mensaje en uno de esos días donde sientas que no avanzas.",
        "Eres más que suficiente y estás haciendo un trabajo estupendo con tu propia vida.",
        "Tienes metas muy claras, una carrera terminada y sueños nuevos por cumplir pronto.",
        "No dejes que la cruel ansiedad te quite la paz mental que tanto mereces.",
        "Eres una amiga maravillosa que siempre sabe escuchar atenta y dar muy buenos consejos.",
        "El enorme esfuerzo que haces hoy será tu recompensa gigante el día de mañana.",
        "Hoy me sentí un poco cansado, pero escribirte esto me animó bastante el espíritu.",
        "Sigue respirando profundo y dando un firme paso a la vez hacia adelante.",
        "Recuerda lo muchísimo que te aprecio y te valoro siempre.",
        "Llegamos al final de estas notas y quiero dejarte un mensaje muy claro.",
        "Aunque nuestro destino no fue ser una pareja, gané algo mucho más valioso.",
        "Gané a una amiga leal, sumamente divertida y llena de anécdotas increíbles.",
        "Las cosas pasaron exactamente como debían pasar para mantenernos unidos de forma sana.",
        "Me encanta saber que puedo contar contigo sin importar la enorme distancia o el tiempo.",
        "Guayaquil y Riobamba seguirán siendo los fieles testigos de esta linda amistad.",
        "Nunca dejes de ser esa grandiosa chica apasionada por los juegos y el arte.",
        "Ya es hora de ir a dormir porque mañana hay que seguir luchando por todo.",
        "Gracias por cruzarte en mi camino y quedarte en mi vida de la mejor forma posible.",
        "Te quiero mucho, amiga mía, hasta nuestra próxima gran charla."
    ],
    "Humor": [
        "¿Te acuerdas de aquella vez que nos conocimos? (Seguramente no porque tienes una memoria horrible)",
        "Sigues siendo igual de torpe, pero te quiero.",
        "No eres vieja, eres 'vintage'.",
        "[INSERTE TEXTO DE EJEMPLO] Nahhh mentira, te la creíste? Jejejej bromita nomás era.",
        "Tu nivel de locura combina perfecto con el mío.",
        "Oye te parece si vemos la sirenita algún día? *Procede a desaparecer toda la semana*",
        "Te enseño un truco de magia?",
        "Deja de ser alcohólica por favor",
        "Préstame plata xd",
        "Lo único que necesitas es un chaulafan mixto y un te quiero ",
        "Ya BB tranquila algún día llegará otro que te haga lovebombing mejor que yo",
        "Te gusta el jazz",
        "hola, perdón me puse muy nervioso y no supe que responder, me dan miedo las mujeres ",
        "Oye ya para bola a la playlist que la tienes abandonada ",
        "Ojala regresen nuestros exes, si o ke, na mentira",
        "Te aprecio, pero por favor, cambia el color azul de tu cuarto",
        "Saludos desde Friobamba hasta el intenso calor de tu Guayaquil.",
        "Sinceramente creo que tienes algún pacto secreto para sacar cartas tan raras (O es que yo te doy la buena suerte)",
        "Te mando un abrazo grande y recuerda cuidarte mucho.",
        "Sigo sosteniendo que tienes puros juegos de influencer y cosas free to play :P",
        "Todavía no entiendo cómo no te vuelves loca con los emparejamientos de LOL",
        "Tienes que enseñarme a jugar lol y tus estrategias para carrear a tu equipo hacia la victoria cuando queira jugarlo",
        "Me divierte mucho escucharte renegar por chat cuando las cosas salen mal en tus juegos",
        "Imaginarte lidiando con la altura y el frío riobambeño me causa un poco de gracia",
        "Creeme, valgo mucho más como tu confidente que como una mala pareja",
        "Hago esta pequeña nota para pedir disculpas oficiales por ser el hombre más ocupado.",
        "Si dieran un premio internacional por cancelar planes, yo tendría la medalla de oro.",
        "Te juro que a veces ni yo entiendo en qué se me va todo el tiempo.",
        "Pero tú, con tu inmensa y santa paciencia, sigues ahí firme sin mandarme al diablo.",
        "Me da muchísima risa imaginarte rodando los ojos cada vez que te digo que no puedo.",
        "Eres oficialmente la amiga más comprensiva que existe sobre el planeta tierra.",
        "Te prometo mejorar pronto mi gestión del tiempo para no ser tan desastroso.",
        "Ahora mismo estoy a punto de meterme de lleno en otra tarea interminable.",
        "Sigue siendo así de genial y no me guardes rencor por mis horribles horarios.",
        "Te mando saludos rápidos antes de volver a desaparecer en mis asuntos.",
        "Me acaban de contar un chiste malísimo de League of Legends y pensé en ti.",
        "Seguramente tú y tu temible Orianna se reirían de mis chistes nivel bronce.",
        "Me encanta cómo controlas a ese personaje como si fueras una profesional asiática.",
        "Deberías hacer transmisiones en vivo diarias para que los influencers aprendan de ti.",
        "Solo trata de no destruir tu teclado cuando te toque un equipo lleno de novatos.",
        "Eres la reina absoluta del carril central y nadie puede decir lo contrario.",
        "Sigue carreando a todos esos perdedores hacia una victoria totalmente segura.",
        "Yo me conformo con verte ganar a la distancia mientras sigo en mis propios asuntos.",
        "Que tu puntería sea siempre certera y tus reflejos nunca fallen en plena partida.",
        "Nos vemos pronto en la famosa grieta del invocador."
    ],
    "Motivación": [
        "No hay meta que no puedas alcanzar.",
        "Sigue luchando por tus sueños.",
        "Cada día eres mejor.",
        "Tu esfuerzo siempre vale la pena.",
        "El mundo necesita tu luz.",
        "Fuerza Leona",
        "Yo se que le vas a dar duro a ese semestre",
        "No dejes que una mala nota te defina",
        "Se que tomas pesimas decisiones (Como pintar tu cuarto de color azul) pero jamas pienses en rendirte",
        "Jamas dejes que nadie te trate como basura, porque vales muchisimo y me has demostrado eso",
        "Siempre admirare la capacidad que tienes para soportar cuando tu mundo se cae encima y aun asi sonries",
        "Eres fuerte, inteligente y tienes buenos outfits",
        "Sigue coleccionando victorias y cartas brillantes cada maldito día (Pero eso si, no le metas plata a tus videojuegos) eso es maloooo MALOOOO",
        "tu cuenta es basica pero al final del día, lo importante es que te diviertas y te relajes un rato.",
        "Admiro tu capacidad para encontrar entretenimiento en juegos tan cuestionables (Hablo de los metroidvanias jajaja)",
        "No dejes que mis críticas te quiten las ganas de seguir jugando (Se que nno lo haran porque siempre eres asi de decidida)",
        "he estado pensando mucho en las metas que me has compartido últimamente.... persiguelas a como de lugar",
        "Tienes un talento natural y una chispa que no deberías desperdiciar",
        "Sé que a veces dudas de ti misma, pero quiero que sepas que yo confío plenamente en tu capacidad",
        "Sé que tienes la creatividad necesaria para romperla como diseñadora",
        "Sería increíble verte titulada, asi que no te rindas y menos por mi culpa porque yo ni siquiera te presiono a nada",
        "Tu historia con la carrera que estas siguiendo me gusta y me refuerza la idea de que nunca es tarde para perseguir los sueños que te hacen vibrar el corazón (Porque supongo que eso te causa, no?)",
        "Prométeme que no te rendirás, incluso si lasmatematicas se ponen dificiles xd",
        "Estoy seguro de que serás una profesional brillante y muy exitosa!!!",
        "Sigue adelante con todo el ánimo del mundo.",
        "Eres una guerrera tanto en la vida digital como en la vida real.",
        "No dudo ni por un segundo de que lograrás todo lo que te propongas.",
        "Sigue demostrando tu habilidad y no dejes que los mancos de tus compañeros te arruinen el día.",
        "Que tus próximas partidas del lol sean victorias fáciles y con muchos puntos",
        "Escuchar todos los dramas que viviste con tu ex y familia me hizo valorar mucho tu fortaleza.",
        "Pasaste por cosas muy difíciles y aún así mantienes una esencia radical y muy cool",
        "Yo solo espero de todo corazón que encuentres a alguien que realmente valga la pena (No como yo)",
        "Te mereces a alguien que te trate como la persona increíble que eres",
        "Debes tener a alguien que no te dé dramas innecesarios, sino mucha paz y risas constantes",
        "No te conformes con menos porque vales oro puro",
        "Mientras busques a ese man, aquí tienes a un amigo incondicional para escucharte (Ya lo se, mejor mrd)",
        "El amor bueno llegará a tu puerta cuando menos te lo esperes y tendra forma de tu ex, no te preocupes",
        "Mantén esa luz brillando y no dejes que nadie la apague.",
        "Espero que tu próximo cumpleaños lo celebres a lo grande en donde sea que estés.",
        "sigue siendo esa persona tan especial y detallista.",
        "Siempre te digo lo mucho que me gusta verte como una mujer enfocada.",
        "Me enorgullece saber que eres alguien que ya cuenta con un título siendo tan joven",
        "Esa dedicación a tus estudios habla de una mujer que sabe perfectamente lo que quiere!!",
        "Admiro profundamente tu capacidad para superarte y mantenerte aprendiendo",
        "Tienes un futuro brillante esperando ser conquistado!!!",
        "Nunca dudes de tu inteligencia ni de lo mucho que tienes para aportar",
        "Sigue cultivando esa mente brillante y sumando nuevos logros a tu hoja de vida!!!",
        "Eres capaz de lograr cualquier cosa que te propongas de ahora en adelante.",
        "Conserva siempre esa autenticidad que te hace destacar entre la multitud",
        "Ya te dije que eres un ejemplo claro de resiliencia frente a todo lo que has atravesado.",
        "No dejes que el estrés de los estudios opaque la mujer increíble que sabes ser.",
        "Sigue escribiendo tu historia con valentía y sin ningún tipo de arrepentimiento",
        "Estudiar una nueva carrera es un reto inmenso que asusta a cualquiera al principio.",
        "Pero el campo del diseño gráfico parece estar hecho a tu medida y personalidad.",
        "Tienes una visión estética única que necesita ser pulida y mostrada al mundo.",
        "Quiero verte dominando las paletas de colores y las tipografías como una verdadera experta.",
        "Sé que habrá días de terrible estrés, pero la recompensa valdrá cada lágrima.",
        "Estoy completamente seguro de que serás mi diseñadora favorita en todo el país.",
        "Confía en el proceso lento y disfruta cada clase que tomes en esta nueva aventura.",
        "Por mi parte, seguiré apoyándote fielmente desde las frías montañas de mi ciudad.",
        "No te rindas cuando los vectores se pongan rebeldes en la pantalla de tu computadora.",
        "Éxitos totales en este maravilloso camino que estás por iniciar."
    ],
    "Recuerdos": [
        "Aquel viaje fue inolvidable. (Cual viaje? No se)",
        "Las mejores historias siempre son contigo.",
        "Brindemos por los recuerdos que aún nos faltan? Conf",
        "Guardaré en mi mente el día que nos conocimos.",
        "Tantas risas, tantos momentos en llamada.",
        "Recuerdo todos tus Hits en el pokemon tcg pocket",
        "Y por cierto, ¿Cuando mismo vemos esa pelicula?",
        "Aún recuerdo claramente cuando empezamos a cruzar palabras por primera vez.",
        "Me emocionaba ver tus capturas de pantalla con esos hits increíbles en Pokémon TCG Pocket.",
        "Always me sacas una sonrisa cuando me presumes tus hitasos",
        "Hoy estuve revisando mi computadora y me acordé de tu famosa cuenta de Steam que tanto defiendes",
        "Aveces me da un poco de culpa pensar en nuestros planes inconclusos",
        "Todavía tenemos esa larga lista de películas pendientes por ver juntos a la distancia ¿Estas conciente de eso verdad? Cuando van a dejar de ser planes y convertirse en realidad? UnU deja de hacerme esperar porfis",
        "Me da gracia que aún no me hayas bloqueado por ser tan malo con los planes que hacemos",
        "A pesar de mis ausencias, siempre me esperas con una excelente actitud",
        "Algún día lograremos hacer esa maratón de películas sin interrupciones",
        "No pierdas la esperanza en este humilde estudiante lleno de ocupaciones",
        "me acordé de nuestras charlas cinéfilas",
        "Recuerdo cuando lloraste por el brazo de optimus",
        "Prometo que la próxima vez yo elegiré la película",
        "Recuerdo cuando preguntabas por mi por estar enfermo (Debi morir en esa epoca)",
        "Me acordé de tus legendarias partidas en Wild Rift jugando con [....]",
        "Tuvimos charlas muy profundas sobre las cicatrices que nos dejaron nuestras exparejas.... UnU auqne tu mas",
        "Hay un recuerdo en particular que siempre me deja una sensación muy cálida, tu viaje a riobamba (Ironica comparasion lo se jajaja)",
        "Recuerdo cuando planeaste venir hasta Riobamba solo para celebrar tu cumpleaños",
        "Me pareció un gesto increíblemente tierno de tu parte considerar viajar hasta aquí",
        "Aunque la mayoria de planes que hicismo no se hayan concretado, la pura intención ya significó muchísimo para mí. Ese acto demuestra el nivel de compromiso que pones en tus amistades.",
        "Hoy el clima estuvo terrible, pero recordar que viajaste a friobamba me alegró la tarde",
        "Ya habrá tiempo de sobra para compartir un buen pastel en el futuro... xdddd",
        "Hemos navegado por anécdotas tristes, sucesos chistosos y momentos de total aprendizaje.",
        "Retomando el tema de las dolorosas experiencias amorosas que comentábamos el otro día.",
        "A veces los ex sirven como grandes maestros de lo que no queremos en la vida.",
        "Me duele saber que sufriste, pero admiro la madurez con la que lo cuentas ahora.",
        "Has sanado heridas profundas que otros no habrían podido superar tan fácilmente.",
        "Eso demuestra que tienes un corazón resistente a prueba de balas y decepciones.",
        "El oscuro pasado ya no tiene poder sobre la increíble persona que eres hoy.",
        "Exige siempre el respeto mutuo y el amor sincero que tú estás dispuesta a dar.",
        "Hoy el cielo está nublado por aquí, lo cual es perfecto para estas reflexiones profundas.",
        "Sigue adelante con la cabeza muy en alto y el corazón muy ligero.",
        "Eres una verdadera campeona en el difícil juego de la vida."
    ]
};

// =====================================================================
// =====================================================================
// EDITA AQUÍ LOS MENSAJES GENIALES PARA TARJETAS (CARTAS BRILLANTES)
// =====================================================================
// =====================================================================
// Estas son las 22 cartas ESPECIALES. Habrá exactamente 1 al final de cada sobre.
// Idealmente, pon 22 mensajes únicos y poderosos aquí.

const mensajesShiny = [
    "¡FELIZ CUMPLEAÑOS! Eres lo mejor que me ha pasado.",
    "Eres mi carta más valiosa, edición limitada.",
    "No hay nadie en el mundo como tú. Eres irremplazable. (Creo)",
    "Que este nuevo año de vida esté lleno de magia y éxito.",
    "Te admiro profundamente por tu fuerza y valentía.",
    "Siempre serás mi prioridad y mi mejor historia.",
    "Hoy celebramos tu existencia, ¡y qué suerte la mía de conocerte!",
    "Mi mayor deseo es verte feliz de verdad, todos los días de tu vida",
    "Eres una obra maestra en constante evolución.",
    "Contigo, cada día es una celebración. ¡Te amo!",
    "Eres el ingrediente secreto que hace todo mejor.",
    "El mundo es un lugar mejor desde que llegaste a él.",
    "Si mi vida fuera un juego, tú serías el premio mayor.",
    "Te mereces todo lo bueno que te pasa y mucho más.",
    "Eres invencible. ¡Feliz día!",
    "Tu felicidad es la mía enserio aunque no lo aprezca. Nunca dejes de brillar.",
    "Eres magia pura en un mundo ordinario.",
    "Gracias por regalarme tantos momentos inolvidables.",
    "Este es solo el comienzo de cosas maravillosas veras que todo mejorara pronto",
    "HITAZOOOO, nueva carta para tu coleccion, super rara y valiosa",
    "Gané a una amiga leal, sumamente divertida y llena de anécdotas increíbles.... :,)",
    "Este es solo el comienzo de cosas maravillosas. ¡Disfruta!"
];

// =====================================================================
// FIN DE LA SECCIÓN EDITABLE. A PARTIR DE AQUÍ ES LA LÓGICA DE LA APP.
// =====================================================================

// Configuración Global
const TOTAL_PACKS = 22;
const CARDS_PER_PACK = 10;
let packsOpenedCount = 0;
let openedPacksArray = []; // Guarda los índices de los paquetes ya abiertos
let openedCardsArray = []; // Guarda todas las cartas reveladas
let currentCards = [];
let currentCardIndex = 0;

// Elementos del DOM
const loginScreen = document.getElementById('login-screen');
const loginPassword = document.getElementById('login-password');
const loginBtn = document.getElementById('login-btn');
const loginError = document.getElementById('login-error');

const homeScreen = document.getElementById('home-screen');
const openingScreen = document.getElementById('opening-screen');
const packsGrid = document.getElementById('packs-grid');
const progressFill = document.getElementById('progress-fill');
const packsOpenedText = document.getElementById('packs-opened');
const progressPercentText = document.getElementById('progress-percent');

// Álbum y Modal
const albumScreen = document.getElementById('album-screen');
const btnOpenAlbum = document.getElementById('btn-open-album');
const btnCloseAlbum = document.getElementById('btn-close-album');
const albumGrid = document.getElementById('album-grid');
const cardModal = document.getElementById('card-modal');
const modalCard = document.getElementById('modal-card');
const btnCloseModal = document.getElementById('btn-close-modal');
const modalOverlay = document.getElementById('modal-overlay');

const packOpeningAnim = document.getElementById('pack-opening-animation');
const packToOpen = document.getElementById('pack-to-open');
const cardsRevealContainer = document.getElementById('cards-reveal-container');
const cardsStack = document.getElementById('cards-stack');
const cardsCounter = document.getElementById('cards-counter');
const btnFinishPack = document.getElementById('btn-finish-pack');
const particlesContainer = document.getElementById('particles-container');

// Inicialización
function init() {
    loadProgress();
    renderPacks();
    updateProgressUI();

    // Configurar Login
    loginBtn.addEventListener('click', () => {
        const val = loginPassword.value.toLowerCase().trim();
        if (val === 'plántula' || val === 'plantula') {
            loginScreen.classList.remove('active');
            loginScreen.classList.add('hidden');
            homeScreen.classList.remove('hidden');
            homeScreen.classList.add('active');
            // Hacer foco inicial en el carrusel
            setTimeout(updateCarouselFocus, 100);
        } else {
            loginError.classList.remove('hidden');
        }
    });

    // Soporte de Enter en el input de login
    loginPassword.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') loginBtn.click();
    });
    // Configurar Álbum
    btnOpenAlbum.addEventListener('click', () => {
        homeScreen.classList.remove('active');
        homeScreen.classList.add('hidden');
        albumScreen.classList.remove('hidden');
        albumScreen.classList.add('active');
        renderAlbum();
    });

    btnCloseAlbum.addEventListener('click', () => {
        albumScreen.classList.remove('active');
        albumScreen.classList.add('hidden');
        homeScreen.classList.remove('hidden');
        homeScreen.classList.add('active');
        setTimeout(updateCarouselFocus, 100);
    });

    btnCloseModal.addEventListener('click', () => cardModal.classList.add('hidden'));
    modalOverlay.addEventListener('click', () => cardModal.classList.add('hidden'));
}

// Cargar progreso del LocalStorage
function loadProgress() {
    const savedPacks = localStorage.getItem('tcgPacksOpened');
    if (savedPacks) {
        openedPacksArray = JSON.parse(savedPacks);
        packsOpenedCount = openedPacksArray.length;
    }

    const savedCards = localStorage.getItem('tcgCardsOpened');
    if (savedCards) {
        openedCardsArray = JSON.parse(savedCards);
    }
}

// Guardar progreso en LocalStorage
function saveProgress() {
    localStorage.setItem('tcgPacksOpened', JSON.stringify(openedPacksArray));
    localStorage.setItem('tcgCardsOpened', JSON.stringify(openedCardsArray));
}

// Actualizar barras de progreso
function updateProgressUI() {
    packsOpenedText.innerText = packsOpenedCount;
    const percent = Math.round((packsOpenedCount / TOTAL_PACKS) * 100);
    progressPercentText.innerText = percent + "%";
    progressFill.style.width = percent + "%";
}

// Generar los sobres en la cuadrícula/carrusel
function renderPacks() {
    packsGrid.innerHTML = '';
    for (let i = 0; i < TOTAL_PACKS; i++) {
        const pack = document.createElement('div');
        pack.className = 'pack-item unfocused'; // Inician desenfocados
        if (openedPacksArray.includes(i)) {
            pack.classList.add('opened');
        }

        pack.innerHTML = `
            <div class="pack-foil-glare"></div>
            <div class="pack-item-number">#${i + 1}</div>
            <img src="pack-logo.png" alt="Pack Logo" style="max-width: 80%; pointer-events: none; z-index: 10;">
        `;

        pack.addEventListener('click', () => {
            if (!openedPacksArray.includes(i) && pack.classList.contains('focused')) {
                startPackOpening(i);
            } else if (!pack.classList.contains('focused')) {
                // Si se toca un sobre no enfocado, hacer scroll hacia él
                pack.scrollIntoView({ behavior: 'smooth', inline: 'center' });
            }
        });
        packsGrid.appendChild(pack);
    }

    // Escuchar el scroll para actualizar el enfoque
    packsGrid.addEventListener('scroll', updateCarouselFocus);
}

// Actualizar qué sobre está enfocado basado en el scroll
function updateCarouselFocus() {
    const packs = document.querySelectorAll('.pack-item');
    const containerRect = packsGrid.getBoundingClientRect();
    const containerCenter = containerRect.left + containerRect.width / 2;

    packs.forEach(pack => {
        const packRect = pack.getBoundingClientRect();
        const packCenter = packRect.left + packRect.width / 2;
        const distance = Math.abs(containerCenter - packCenter);

        // Si está a menos de 70px del centro, lo enfocamos
        if (distance < 70) {
            pack.classList.add('focused');
            pack.classList.remove('unfocused');
        } else {
            pack.classList.add('unfocused');
            pack.classList.remove('focused');
        }
    });
}

// Lógica de generación de cartas para un sobre
function generatePackCards() {
    const cards = [];
    const categorias = Object.keys(mensajesNormales);
    const mensajesAbiertos = openedCardsArray.map(c => c.message);

    // Generar 9 cartas normales
    for (let i = 0; i < CARDS_PER_PACK - 1; i++) {
        // Elegir categoría aleatoria
        const randomCat = categorias[Math.floor(Math.random() * categorias.length)];
        const mensajesArr = mensajesNormales[randomCat];
        const mensajesNoRepetidos = mensajesArr.filter(msg =>
            !mensajesAbiertos.includes(msg) &&
            !cards.some(c => c.message === msg)
        );
        let choseMsg = "";
        // Elegir mensaje aleatorio de la categoría
        if (mensajesNoRepetidos.length > 0) {
            choseMsg = mensajesNoRepetidos[Math.floor(Math.random() * mensajesNoRepetidos.length)];
        } else {
            choseMsg = mensajesArr[Math.floor(Math.random() * mensajesArr.length)];
        }


        cards.push({
            type: 'normal',
            category: randomCat,
            message: choseMsg,
            rarity: 'Común'
        });
    }

    // Generar la 10ma carta brillante
    // Para asegurar que no se repitan si el usuario puso exactamente 22 mensajes, podemos basarlo en cuántos paquetes lleva abiertos
    let shinyMsg = "";
    if (mensajesShiny.length >= TOTAL_PACKS) {
        shinyMsg = mensajesShiny[packsOpenedCount % mensajesShiny.length];
    } else {
        // Fallback a aleatorio si hay menos
        shinyMsg = mensajesShiny[Math.floor(Math.random() * mensajesShiny.length)];
    }

    cards.push({
        type: 'shiny',
        category: 'Especial',
        message: shinyMsg,
        rarity: 'Super Rara ⭐'
    });

    return cards;
}

// Iniciar proceso de apertura
function startPackOpening(packIndex) {
    // Generar las cartas
    currentCards = generatePackCards();
    currentCardIndex = 0;

    // Marcar como abierto y guardar las cartas
    openedPacksArray.push(packIndex);
    packsOpenedCount++;
    openedCardsArray = openedCardsArray.concat(currentCards);

    saveProgress();
    updateProgressUI();

    // Transición UI
    homeScreen.classList.remove('active');
    homeScreen.classList.add('hidden');
    openingScreen.classList.remove('hidden');
    openingScreen.classList.add('active');

    packOpeningAnim.classList.remove('hidden');
    packOpeningAnim.classList.add('active');
    cardsRevealContainer.classList.remove('active');
    cardsRevealContainer.classList.add('hidden');
    btnFinishPack.classList.remove('active');
    btnFinishPack.classList.add('hidden');

    // Resetear animación y estados del paquete
    packToOpen.classList.remove('opening');
    const cutArea = document.getElementById('cut-area');
    const cutLine = document.getElementById('cut-line');
    const openingInstruction = document.getElementById('opening-instruction');

    cutArea.style.display = 'flex';
    openingInstruction.style.display = 'block';
    cutLine.style.setProperty('--cut-progress', '0%');

    // Variables para el arrastre de corte
    let isCutting = false;
    let startCutX = 0;

    const handleCutStart = (e) => {
        isCutting = true;
        startCutX = e.touches ? e.touches[0].clientX : e.clientX;
    };

    const handleCutMove = (e) => {
        if (!isCutting) return;
        e.preventDefault(); // Evitar scroll nativo al arrastrar
        const currentX = e.touches ? e.touches[0].clientX : e.clientX;
        const diffX = currentX - startCutX;

        // Calcular el progreso del corte (hasta 100%)
        const progress = Math.max(0, Math.min(100, Math.abs(diffX) / (cutArea.clientWidth * 0.35) * 100));
        cutLine.style.setProperty('--cut-progress', progress + '%');

        // Si el usuario cruzó el 85% de la línea, abrir el sobre
        if (progress > 85) {
            isCutting = false;
            cutArea.style.display = 'none';
            openingInstruction.style.display = 'none';

            // Iniciar animación de abrir sobre
            packToOpen.classList.add('opening');
            createParticles(15, 'white');

            // Esperar a que termine la animación
            setTimeout(() => {
                packOpeningAnim.classList.remove('active');
                packOpeningAnim.classList.add('hidden');
                showCardsStack();
            }, 1500);
        }
    };

    const handleCutEnd = () => {
        if (!isCutting) return;
        isCutting = false;
        // Si no completó el corte, se devuelve a 0
        cutLine.style.setProperty('--cut-progress', '0%');
    };

    // Remover eventos previos (por si acaso) y agregar los nuevos
    cutArea.onmousedown = handleCutStart;
    cutArea.ontouchstart = handleCutStart;

    document.onmousemove = handleCutMove;
    document.ontouchmove = handleCutMove;

    document.onmouseup = handleCutEnd;
    document.ontouchend = handleCutEnd;
}

// Mostrar el mazo de cartas
function showCardsStack() {
    cardsRevealContainer.classList.remove('hidden');
    cardsRevealContainer.classList.add('active');
    cardsStack.innerHTML = ''; // Limpiar mazo

    // Inyectar el mazo invertido (la primera carta arriba en el DOM)
    for (let i = currentCards.length - 1; i >= 0; i--) {
        const c = currentCards[i];
        const cardEl = document.createElement('div');
        cardEl.className = `card incoming ${c.type === 'shiny' ? 'shiny' : ''}`;
        cardEl.setAttribute('data-category', c.category);
        cardEl.setAttribute('data-index', i);
        cardEl.style.zIndex = currentCards.length - i;

        cardEl.innerHTML = `
            <div class="card-header">
                <span class="card-category">${c.category}</span>
                <span class="card-rarity">${c.rarity}</span>
            </div>
            <div class="card-body">
                ${c.message}
            </div>
            <div class="card-footer">
                Carta ${i + 1} / ${CARDS_PER_PACK}
            </div>
        `;

        cardsStack.appendChild(cardEl);
    }

    updateCardCounter();

    // Animar la primera carta a la vista
    setTimeout(() => {
        showCard(0);
    }, 100);

    // Configurar gestos (Swipe/Tap)
    setupSwipeGestures();
}

// Hacer visible la carta en el índice especificado
function showCard(index) {
    const cardEl = document.querySelector(`.card[data-index="${index}"]`);
    if (cardEl) {
        cardEl.classList.remove('incoming');
        cardEl.classList.add('active-card');

        // Si es shiny, efectos extra
        if (currentCards[index].type === 'shiny') {
            createParticles(30, '#fde047');
        }
    }
}

// Descartar la carta actual y mostrar la siguiente
function nextCard(direction = 'left') {
    if (currentCardIndex >= currentCards.length) return;

    const currentCardEl = document.querySelector(`.card[data-index="${currentCardIndex}"]`);
    if (currentCardEl) {
        currentCardEl.classList.remove('active-card');
        currentCardEl.classList.add(direction === 'left' ? 'swiped-out-left' : 'swiped-out-right');
    }

    currentCardIndex++;
    updateCardCounter();

    if (currentCardIndex < currentCards.length) {
        // Mostrar la siguiente
        showCard(currentCardIndex);
    } else {
        // Paquete terminado
        setTimeout(() => {
            cardsCounter.style.display = 'none';
            btnFinishPack.classList.remove('hidden');
            btnFinishPack.classList.add('active');
            renderPacks(); // Actualizar UI de grilla en background
        }, 500);
    }
}

function updateCardCounter() {
    if (currentCardIndex < currentCards.length) {
        cardsCounter.style.display = 'block';
        cardsCounter.innerText = `${currentCardIndex + 1} / ${CARDS_PER_PACK}`;
    }
}

// Lógica de deslizamiento para móviles
function setupSwipeGestures() {
    let startX = 0;
    let currentX = 0;
    let isDragging = false;

    cardsStack.ontouchstart = (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
    };

    cardsStack.ontouchmove = (e) => {
        if (!isDragging) return;
        currentX = e.touches[0].clientX;
        const diff = currentX - startX;

        // Efecto visual sutil al arrastrar
        const currentCardEl = document.querySelector(`.card[data-index="${currentCardIndex}"]`);
        if (currentCardEl) {
            currentCardEl.style.transform = `translateX(${diff}px) rotate(${diff * 0.05}deg)`;
        }
    };

    cardsStack.ontouchend = (e) => {
        if (!isDragging) return;
        isDragging = false;

        // Si fue un click rápido, currentX será 0 o muy cerca de startX
        if (currentX === 0) return; // Se manejará por el evento onclick

        const diff = currentX - startX;
        const currentCardEl = document.querySelector(`.card[data-index="${currentCardIndex}"]`);

        if (diff < -50) {
            // Swipe izquierdo exitoso
            if (currentCardEl) currentCardEl.style.transform = ''; // Limpiar transform inline
            nextCard('left');
        } else if (diff > 50) {
            // Swipe derecho exitoso
            if (currentCardEl) currentCardEl.style.transform = '';
            nextCard('right');
        } else {
            // Cancelado, devolver a posición original
            if (currentCardEl) currentCardEl.style.transform = '';
        }

        // Reset
        startX = 0;
        currentX = 0;
    };

    // Soporte para clicks/tap (aleatorio o siempre a la izquierda por defecto)
    cardsStack.onclick = (e) => {
        nextCard('left');
    };
}

// Volver al home
btnFinishPack.onclick = () => {
    openingScreen.classList.remove('active');
    openingScreen.classList.add('hidden');
    homeScreen.classList.remove('hidden');
    homeScreen.classList.add('active');

    // Chequear si terminó todo
    if (packsOpenedCount >= TOTAL_PACKS) {
        setTimeout(() => {
            alert("¡Felicidades! Has abierto todos los sobres. ¡Espero que lo hayas disfrutado!");
        }, 500);
    }
};

// Generador de partículas
function createParticles(amount, color) {
    for (let i = 0; i < amount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.background = color;
        particle.style.boxShadow = `0 0 10px ${color}`;

        // Posición aleatoria en el centro de la pantalla
        const startX = window.innerWidth / 2 + (Math.random() * 100 - 50);
        const startY = window.innerHeight / 2 + (Math.random() * 100 - 50);

        particle.style.left = startX + 'px';
        particle.style.top = startY + 'px';

        // Animación aleatoria
        particle.style.animationDuration = (Math.random() * 1 + 1) + 's';

        particlesContainer.appendChild(particle);

        // Limpiar
        setTimeout(() => {
            particle.remove();
        }, 2000);
    }
}

// Funciones del Álbum
function renderAlbum() {
    albumGrid.innerHTML = '';
    openedCardsArray.forEach((c) => {
        const miniCard = document.createElement('div');
        miniCard.className = `album-card-mini ${c.type === 'shiny' ? 'shiny' : ''}`;
        miniCard.innerHTML = `
            <div class="mini-category">${c.category}</div>
            <div class="mini-text">${c.message}</div>
        `;
        miniCard.addEventListener('click', () => openCardModal(c));
        albumGrid.appendChild(miniCard);
    });
}

function openCardModal(c) {
    modalCard.className = `card ${c.type === 'shiny' ? 'shiny' : ''} active-card`;
    modalCard.innerHTML = `
        <div class="card-header">
            <span class="card-category">${c.category}</span>
            <span class="card-rarity">${c.rarity}</span>
        </div>
        <div class="card-body">
            ${c.message}
        </div>
        <div class="card-footer">
            Colección Álbum
        </div>
    `;
    cardModal.classList.remove('hidden');

    if (c.type === 'shiny') {
        createParticles(20, '#fde047');
    }
}

// Arrancar App
window.onload = init;
