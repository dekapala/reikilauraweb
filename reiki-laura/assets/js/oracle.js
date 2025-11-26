// Datos del oráculo
const oracleDeck = [
  { id: 1, name: 'Arcángel Miguel', image: 'assets/images/oracle-cards/card-01-arcangel-miguel.jpg', category: 'arcangeles', message: 'Protección absoluta y valentía para liberar todo temor. Corta lazos que ya cumplieron su ciclo y avanza con determinación.', affirmation: 'Estoy protegido y actúo con coraje divino.' },
  { id: 2, name: 'Arcángel Rafael', image: 'assets/images/oracle-cards/card-02-arcangel-rafael.jpg', category: 'arcangeles', message: 'La sanación llega a tu cuerpo, mente y alma. Permite que la luz verde esmeralda restaure tu equilibrio.', affirmation: 'Soy un canal de sanación y bienestar.' },
  { id: 3, name: 'Arcángel Gabriel', image: 'assets/images/oracle-cards/card-03-arcangel-gabriel.jpg', category: 'arcangeles', message: 'Comunica tu verdad con claridad y amor. Es momento de expresar tu voz auténtica al mundo.', affirmation: 'Mi voz es clara, amorosa y poderosa.' },
  { id: 4, name: 'Arcángel Uriel', image: 'assets/images/oracle-cards/card-04-arcangel-uriel.jpg', category: 'arcangeles', message: 'La sabiduría divina ilumina tus decisiones. Confía en tu intuición y actúa con serenidad.', affirmation: 'Elijo con luz y discernimiento.' },
  { id: 5, name: 'Arcángel Metatrón', image: 'assets/images/oracle-cards/card-05-arcangel-metatron.jpg', category: 'arcangeles', message: 'La geometría sagrada ordena tu vida. Organiza tus ideas y estructura tu realidad desde la coherencia.', affirmation: 'Mi mente y mi espíritu están alineados.' },
  { id: 6, name: 'Arcángel Jofiel', image: 'assets/images/oracle-cards/card-06-arcangel-jofiel.jpg', category: 'arcangeles', message: 'Observa la belleza en ti y en tu entorno. La inspiración artística te guía a crear algo nuevo.', affirmation: 'Honro la belleza y la creatividad en mi vida.' },
  { id: 7, name: 'Arcángel Chamuel', image: 'assets/images/oracle-cards/card-07-arcangel-chamuel.jpg', category: 'arcangeles', message: 'El amor incondicional te encuentra. Ábrete a relaciones conscientes y compasivas.', affirmation: 'Soy digno de amor puro y consciente.' },
  { id: 8, name: 'Arcángel Zadquiel', image: 'assets/images/oracle-cards/card-08-arcangel-zadquiel.jpg', category: 'arcangeles', message: 'La transmutación violeta libera memorias antiguas. Perdona, suelta y renace en frecuencia más alta.', affirmation: 'Transmuto y libero con gracia divina.' },
  { id: 9, name: 'Arcángel Haniel', image: 'assets/images/oracle-cards/card-09-arcangel-haniel.jpg', category: 'arcangeles', message: 'Gracia y sensibilidad te acompañan. Honra tus ciclos y escucha las sutilezas de tu corazón.', affirmation: 'Abrazo mi sensibilidad como un don.' },
  { id: 10, name: 'Arcángel Raziel', image: 'assets/images/oracle-cards/card-10-arcangel-raziel.jpg', category: 'arcangeles', message: 'Misterios cósmicos se revelan en sueños y meditaciones. Presta atención a símbolos y sincronías.', affirmation: 'Comprendo los mensajes del universo con claridad.' },
  { id: 11, name: 'Arcángel Sandalfón', image: 'assets/images/oracle-cards/card-11-arcangel-sandalfon.jpg', category: 'arcangeles', message: 'La música eleva tu vibración. Usa sonido y canto para armonizar tu campo energético.', affirmation: 'Mi frecuencia se eleva a través de la música.' },
  { id: 12, name: 'Arcángel Azrael', image: 'assets/images/oracle-cards/card-12-arcangel-azrael.jpg', category: 'arcangeles', message: 'Acompañamiento en transiciones. Honra los cierres con suavidad y confía en los nuevos comienzos.', affirmation: 'Abrazo el cambio con compasión y paz.' },
  { id: 13, name: '11:11 - Sincronicidad', image: 'assets/images/oracle-cards/card-13-1111-sincronicidad.jpg', category: 'numeros', message: 'Las puertas se abren para ti. Observa las señales repetitivas y sigue el llamado de tu alma.', affirmation: 'Estoy alineado con el plan divino y actúo.' },
  { id: 14, name: '222 - Equilibrio', image: 'assets/images/oracle-cards/card-14-222-equilibrio.jpg', category: 'numeros', message: 'Armoniza lo interno y lo externo. El equilibrio se construye con decisiones conscientes.', affirmation: 'Yo elijo la armonía en cada paso.' },
  { id: 15, name: '333 - Protección', image: 'assets/images/oracle-cards/card-15-333-proteccion.jpg', category: 'numeros', message: 'Tus guías están cerca. Pide asistencia y confía en que eres sostenido.', affirmation: 'Estoy protegido y acompañado siempre.' },
  { id: 16, name: '444 - Ángeles presentes', image: 'assets/images/oracle-cards/card-16-444-angeles-presentes.jpg', category: 'numeros', message: 'Tu equipo de luz rodea tu camino. Siente la presencia amorosa que te impulsa a seguir.', affirmation: 'Camino con la certeza de no estar solo.' },
  { id: 17, name: '555 - Cambio', image: 'assets/images/oracle-cards/card-17-555-cambio.jpg', category: 'numeros', message: 'Un salto evolutivo se acerca. Confía y suelta el control para permitir la transformación.', affirmation: 'Acepto el cambio como maestro de mi crecimiento.' },
  { id: 18, name: '777 - Magia', image: 'assets/images/oracle-cards/card-18-777-magia.jpg', category: 'numeros', message: 'La magia se manifiesta en lo cotidiano. Celebra los milagros y practica la gratitud.', affirmation: 'La magia fluye en mi realidad diaria.' },
  { id: 19, name: '888 - Abundancia', image: 'assets/images/oracle-cards/card-19-888-abundancia.jpg', category: 'numeros', message: 'La prosperidad llega en múltiples formas. Abre tus manos para recibir merecidamente.', affirmation: 'Soy merecedor de abundancia infinita.' },
  { id: 20, name: '999 - Finalización', image: 'assets/images/oracle-cards/card-20-999-finalizacion.jpg', category: 'numeros', message: 'Ciclos culminan para liberar espacio. Agradece lo aprendido y prepárate para lo nuevo.', affirmation: 'Cierro con amor y abro con confianza.' },
  { id: 21, name: 'Om - Vibración primordial', image: 'assets/images/oracle-cards/card-21-om-vibracion.jpg', category: 'geometria', message: 'Recuerda el sonido original que sostiene la creación. Medita en tu tono único.', affirmation: 'Resueno con la vibración del universo.' },
  { id: 22, name: 'Ankh - Vida eterna', image: 'assets/images/oracle-cards/card-22-ankh-vida-eterna.jpg', category: 'geometria', message: 'Tu energía es eterna. Actúa desde la conciencia de tu alma inmortal.', affirmation: 'Soy vida eterna manifestada en el presente.' },
  { id: 23, name: 'Ojo de Horus - Protección', image: 'assets/images/oracle-cards/card-23-ojo-de-horus.jpg', category: 'geometria', message: 'Visión superior y protección sagrada. Observa más allá de las apariencias.', affirmation: 'Veo con claridad y estoy protegido.' },
  { id: 24, name: 'Pentagrama - Equilibrio', image: 'assets/images/oracle-cards/card-24-pentagrama-equilibrio.jpg', category: 'geometria', message: 'Los elementos se armonizan en ti. Activa la sabiduría de tu cuerpo y espíritu.', affirmation: 'Equilibro tierra, agua, fuego, aire y espíritu.' },
  { id: 25, name: 'Flor de la Vida - Conexión', image: 'assets/images/oracle-cards/card-25-flor-de-la-vida.jpg', category: 'geometria', message: 'Eres parte de una red infinita. Confía en la interconexión de todos los seres.', affirmation: 'Me sé unido a toda la creación.' },
  { id: 26, name: 'Metatrón - Orden divino', image: 'assets/images/oracle-cards/card-26-metatron-orden-divino.jpg', category: 'geometria', message: 'El orden sagrado organiza tu realidad. Pon límites amorosos y estructura tus hábitos.', affirmation: 'Mi vida se ordena con propósito divino.' },
  { id: 27, name: 'Merkaba - Ascensión', image: 'assets/images/oracle-cards/card-27-merkaba-ascension.jpg', category: 'geometria', message: 'Activa tu vehículo de luz. Respira profundo y expande tu campo energético.', affirmation: 'Mi luz se expande con cada respiración consciente.' },
  { id: 28, name: 'Sri Yantra - Manifestación', image: 'assets/images/oracle-cards/card-28-sri-yantra.jpg', category: 'geometria', message: 'Geometría de creación. Enfoca tu intención y manifiesta desde el corazón.', affirmation: 'Manifiesto desde la coherencia del corazón.' },
  { id: 29, name: 'Awen - Inspiración divina', image: 'assets/images/oracle-cards/card-29-awen-inspiracion.jpg', category: 'celtas', message: 'La inspiración fluye como un río. Crea y expresa tus dones sin miedo.', affirmation: 'Canalizo inspiración pura y auténtica.' },
  { id: 30, name: 'Trisquel - Ciclos', image: 'assets/images/oracle-cards/card-30-trisquel-ciclos.jpg', category: 'celtas', message: 'La espiral de la vida te recuerda los ritmos naturales. Honra tus procesos de ida y vuelta.', affirmation: 'Respeto mis ciclos y aprendo de cada vuelta.' },
  { id: 31, name: 'Nudo Celta - Eternidad', image: 'assets/images/oracle-cards/card-31-nudo-celta-eternidad.jpg', category: 'celtas', message: 'Todo está entrelazado eternamente. Confía en los vínculos que trascienden el tiempo.', affirmation: 'Mis lazos sagrados son fuertes y amorosos.' },
  { id: 32, name: 'Triqueta - Trinidad', image: 'assets/images/oracle-cards/card-32-triqueta-trinidad.jpg', category: 'celtas', message: 'Cuerpo, mente y espíritu en unidad. Busca la integración de tus partes.', affirmation: 'Integro mis dimensiones en armonía perfecta.' },
  { id: 33, name: 'Espiral Celta - Evolución', image: 'assets/images/oracle-cards/card-33-espiral-celta-evolucion.jpg', category: 'celtas', message: 'La evolución no es lineal. Acepta los giros y aprende de cada espiral.', affirmation: 'Evoluciono con paciencia y confianza.' },
  { id: 34, name: 'Árbol de la Vida - Conexión cielo-tierra', image: 'assets/images/oracle-cards/card-34-arbol-de-la-vida.jpg', category: 'celtas', message: 'Enraíza profundo y expande tu copa. Eres puente entre la tierra y el cielo.', affirmation: 'Estoy enraizado y conectado a la vez.' },
  { id: 35, name: 'Yin Yang - Dualidad', image: 'assets/images/oracle-cards/card-35-yin-yang-dualidad.jpg', category: 'arquetipos', message: 'Abraza la dualidad como maestra. Luz y sombra colaboran en tu crecimiento.', affirmation: 'Acepto y armonizo mis polaridades.' },
  { id: 36, name: 'Infinito - Sin límites', image: 'assets/images/oracle-cards/card-36-infinito-sin-limites.jpg', category: 'arquetipos', message: 'No hay límites para tu expansión. Piensa en grande y siente tu potencia creadora.', affirmation: 'Soy un ser infinito manifestando posibilidades.' },
  { id: 37, name: 'Mandala de Sanación - Centro', image: 'assets/images/oracle-cards/card-37-mandala-de-sanacion.jpg', category: 'arquetipos', message: 'Regresa a tu centro. Desde la calma, todo se ordena y sana.', affirmation: 'Mi centro es paz y coherencia.' },
  { id: 38, name: 'Tetraedro - Equilibrio', image: 'assets/images/oracle-cards/card-38-tetraedro-equilibrio.jpg', category: 'arquetipos', message: 'Geometría del balance. Sostén tu estructura con claridad y foco.', affirmation: 'Me mantengo firme en equilibrio consciente.' },
  { id: 39, name: 'Amor Incondicional - Apertura del corazón', image: 'assets/images/oracle-cards/card-39-amor-incondicional.jpg', category: 'arquetipos', message: 'Tu corazón es medicina. Permite que el amor se exprese sin condiciones.', affirmation: 'Mi corazón irradia amor libremente.' },
  { id: 40, name: 'Transformación - Renacimiento', image: 'assets/images/oracle-cards/card-40-transformacion-renacimiento.jpg', category: 'arquetipos', message: 'Estás renaciendo en una versión más auténtica. Confía en el fuego que purifica.', affirmation: 'Renazco con fuerza y suavidad.' },
  { id: 41, name: 'Abundancia - Prosperidad', image: 'assets/images/oracle-cards/card-41-abundancia-prosperidad.jpg', category: 'arquetipos', message: 'La prosperidad se multiplica cuando compartes. Circula tus recursos con generosidad.', affirmation: 'Soy fuente abundante y generosa.' },
  { id: 42, name: 'Conexión Espiritual - Unidad', image: 'assets/images/oracle-cards/card-42-conexion-espiritual.jpg', category: 'arquetipos', message: 'Recuerda tu unidad con todo. La meditación y el servicio te alinean.', affirmation: 'Estoy unido al todo y actúo desde el amor.' },
  { id: 43, name: 'Paciencia - Ritmo divino', image: 'assets/images/oracle-cards/card-43-paciencia-ritmo-divino.jpg', category: 'arquetipos', message: 'Hay un ritmo perfecto guiando cada proceso. Confía y respira en el tiempo correcto.', affirmation: 'Confío en el tiempo divino de mi vida.' },
  { id: 44, name: 'Gratitud - Bendición', image: 'assets/images/oracle-cards/card-44-gratitud-bendicion.jpg', category: 'arquetipos', message: 'La gratitud multiplica los milagros. Agradece hoy y observa la expansión.', affirmation: 'Agradezco cada bendición y se multiplica.' }
];

const cardInner = document.getElementById('oracleCard');
const cardContent = document.getElementById('cardContent');
const loadingState = document.getElementById('oracleLoading');
const flipBtn = document.getElementById('flipCardBtn');
const resetBtn = document.getElementById('resetCardBtn');

function preloadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = src;
    img.onload = () => resolve(src);
    img.onerror = () => reject(new Error('Imagen no disponible'));
  });
}

function pickRandomCard() {
  const index = Math.floor(Math.random() * oracleDeck.length);
  return oracleDeck[index];
}

function updateCardContent(card) {
  if (!cardContent) return;
  cardContent.querySelector('.card-category').textContent = card.category;
  cardContent.querySelector('.card-name').textContent = card.name;
  cardContent.querySelector('.card-message').textContent = card.message;
  cardContent.querySelector('.card-affirmation').textContent = card.affirmation;
  cardContent.style.backgroundImage = `url(${card.image})`;
  cardContent.style.backgroundSize = 'cover';
  cardContent.style.backgroundPosition = 'center';
}

function setLoading(isLoading) {
  if (!loadingState) return;
  loadingState.setAttribute('aria-hidden', String(!isLoading));
  loadingState.classList.toggle('visible', isLoading);
}

async function flipCard() {
  if (!cardInner) return;
  setLoading(true);
  try {
    const card = pickRandomCard();
    await preloadImage(card.image);
    updateCardContent(card);
    requestAnimationFrame(() => {
      cardInner.classList.add('flipped');
    });
  } catch (error) {
    console.warn(error.message);
    updateCardContent({
      category: 'Aviso',
      name: 'Imagen faltante',
      message: 'No pudimos cargar la imagen, pero el mensaje está aquí para ti.',
      affirmation: 'Recibo la guía aunque no vea la imagen.',
      image: ''
    });
    cardInner.classList.add('flipped');
  } finally {
    setLoading(false);
  }
}

function resetCard() {
  if (!cardInner || !cardContent) return;
  cardInner.classList.remove('flipped');
  cardContent.querySelector('.card-category').textContent = '';
  cardContent.querySelector('.card-name').textContent = '';
  cardContent.querySelector('.card-message').textContent = '';
  cardContent.querySelector('.card-affirmation').textContent = '';
  cardContent.style.backgroundImage = 'none';
}

function bindOracleEvents() {
  if (flipBtn) {
    flipBtn.addEventListener('click', flipCard);
  }
  if (resetBtn) {
    resetBtn.addEventListener('click', resetCard);
  }
}

bindOracleEvents();
