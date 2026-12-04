/**
 * «Qué es el Sun Taiji Quan», para la portada. Textos COPIADOS tal cual de la página Características
 * (español: src/pages/caracteristicas.astro; pt/fr/en: src/content/traducciones/pages, aprobadas,
 * sourceHash d80168677eff). No se agregan frases: si cambia Características, se vuelve a copiar de ahí.
 */
import type { Locale } from "@/i18n";

interface Rasgo { nombre: string; texto: string }
interface EstiloSun { titulo: string; intro: string; detalle: string; rasgos: Rasgo[] }

export const ESTILO_SUN: Record<Locale, EstiloSun> = {
  es: {
    titulo: "Características",
    intro: "El Sun Tai Ji Quan (Tai Chi de la familia Sun) es uno de los cinco principales estilos de Tai Chi Chuan, junto con los estilos Chen, Yang, Wu y Wu/Hao.",
    detalle: "Este estilo destaca por su fluidez, simplicidad y accesibilidad, lo que lo convierte en una opción popular tanto para practicantes nuevos como experimentados. Su creación refleja una rica combinación de tradiciones marciales y filosóficas.",
    rasgos: [
      { nombre: "Posturas altas y naturales", texto: "Comparado con otros estilos de Tai Chi, el estilo Sun utiliza posturas más altas, lo que reduce la tensión en las rodillas y facilita la práctica para personas de todas las edades." },
      { nombre: "Transiciones fluidas", texto: "Una de las características más notables del Sun Tai Ji Quan es el enfoque en movimientos suaves y continuos, con transiciones ligeras que recuerdan al \"paso de gato\", donde un pie se desliza antes de que el peso del cuerpo sea transferido." },
      { nombre: "Conexión con la respiración", texto: "El estilo Sun integra una respiración profunda y consciente, sincronizada con los movimientos, lo que fomenta la calma mental y mejora la circulación del Qi (energía vital)." },
      { nombre: "Técnicas de artes marciales internas", texto: "Combina los principios de los tres sistemas internos (Tai Chi Quan, Xing Yi Quan y Ba Gua Zhang), lo que le da un enfoque único en defensa personal, equilibrio y generación de fuerza desde el núcleo del cuerpo." },
      { nombre: "Movimientos simples pero efectivos", texto: "Su enfoque en movimientos naturales y directos lo hace accesible tanto para principiantes como para personas mayores o con limitaciones físicas." },
    ],
  },
  pt: {
    titulo: "Características",
    intro: "O Sun Tai Ji Quan (Tai Chi da família Sun) é um dos cinco principais estilos de Tai Chi Chuan, ao lado dos estilos Chen, Yang, Wu e Wu/Hao.",
    detalle: "Este estilo se destaca por sua fluidez, simplicidade e acessibilidade, o que o torna uma opção popular tanto para praticantes iniciantes quanto para os experientes. Sua criação reflete uma rica combinação de tradições marciais e filosóficas.",
    rasgos: [
      { nombre: "Posturas altas e naturais", texto: "Em comparação com outros estilos de Tai Chi, o estilo Sun utiliza posturas mais altas, o que reduz a tensão nos joelhos e facilita a prática para pessoas de todas as idades." },
      { nombre: "Transições fluidas", texto: "Uma das características mais marcantes do Sun Tai Ji Quan é o foco em movimentos suaves e contínuos, com transições leves que lembram o \"passo de gato\", em que um pé desliza antes que o peso do corpo seja transferido." },
      { nombre: "Conexão com a respiração", texto: "O estilo Sun integra uma respiração profunda e consciente, sincronizada com os movimentos, o que favorece a calma mental e melhora a circulação do Qi (energia vital)." },
      { nombre: "Técnicas de artes marciais internas", texto: "Combina os princípios dos três sistemas internos (Tai Chi Quan, Xing Yi Quan e Ba Gua Zhang), o que lhe dá um enfoque único em defesa pessoal, equilíbrio e geração de força a partir do centro do corpo." },
      { nombre: "Movimentos simples, mas eficazes", texto: "Seu foco em movimentos naturais e diretos o torna acessível tanto para iniciantes quanto para pessoas idosas ou com limitações físicas." },
    ],
  },
  fr: {
    titulo: "Caractéristiques",
    intro: "Le Sun Tai Ji Quan (Tai-chi de la famille Sun) est l'un des cinq principaux styles de Tai-chi-chuan, avec les styles Chen, Yang, Wu et Wu/Hao.",
    detalle: "Ce style se distingue par sa fluidité, sa simplicité et son accessibilité, ce qui en fait un choix apprécié des pratiquants débutants comme confirmés. Sa création reflète une riche combinaison de traditions martiales et philosophiques.",
    rasgos: [
      { nombre: "Postures hautes et naturelles", texto: "Par rapport aux autres styles de Tai-chi, le style Sun utilise des postures plus hautes, ce qui réduit la tension sur les genoux et facilite la pratique pour les personnes de tous âges." },
      { nombre: "Transitions fluides", texto: "L'une des caractéristiques les plus remarquables du Sun Tai Ji Quan est l'accent mis sur des mouvements doux et continus, avec des transitions légères qui rappellent le « pas du chat », où un pied glisse avant que le poids du corps ne soit transféré." },
      { nombre: "Lien avec la respiration", texto: "Le style Sun intègre une respiration profonde et consciente, synchronisée avec les mouvements, ce qui favorise le calme mental et améliore la circulation du Qi (énergie vitale)." },
      { nombre: "Techniques d'arts martiaux internes", texto: "Il combine les principes des trois systèmes internes (Tai Chi Quan, Xing Yi Quan et Ba Gua Zhang), ce qui lui confère une approche unique de la self-défense, de l'équilibre et de la génération de force à partir du centre du corps." },
      { nombre: "Des mouvements simples mais efficaces", texto: "Son approche fondée sur des mouvements naturels et directs le rend accessible aussi bien aux débutants qu'aux personnes âgées ou ayant des limitations physiques." },
    ],
  },
  en: {
    titulo: "Features",
    intro: "Sun Tai Ji Quan (Sun family Tai Chi) is one of the five main styles of Tai Chi Chuan, along with the Chen, Yang, Wu and Wu/Hao styles.",
    detalle: "This style stands out for its fluidity, simplicity and accessibility, which makes it a popular choice for both new and experienced practitioners. Its creation reflects a rich blend of martial and philosophical traditions.",
    rasgos: [
      { nombre: "High, natural stances", texto: "Compared with other Tai Chi styles, the Sun style uses higher stances, which reduces strain on the knees and makes practice easier for people of all ages." },
      { nombre: "Flowing transitions", texto: "One of the most notable features of Sun Tai Ji Quan is its focus on smooth, continuous movements, with light transitions reminiscent of the \"cat step,\" in which one foot glides before the body's weight is transferred." },
      { nombre: "Connection with the breath", texto: "The Sun style integrates deep, conscious breathing synchronized with the movements, which fosters mental calm and improves the circulation of Qi (vital energy)." },
      { nombre: "Internal martial arts techniques", texto: "It combines the principles of the three internal systems (Tai Chi Quan, Xing Yi Quan and Ba Gua Zhang), giving it a unique focus on self-defense, balance and generating power from the body's core." },
      { nombre: "Simple yet effective movements", texto: "Its focus on natural, direct movements makes it accessible to beginners as well as to older adults or people with physical limitations." },
    ],
  },
};
