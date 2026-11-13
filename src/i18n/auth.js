// Textos del botón y del modal de inicio de sesión. Archivo aparte (y no @/i18n) porque se usa en islas
// React del navegador y no conviene arrastrar el mapa de rutas completo al bundle del cliente.
export const AUTH = {
  signIn: { es: 'Ingresar', pt: 'Entrar', fr: 'Connexion', en: 'Sign in' },
  logIn: { es: 'Iniciar sesión', pt: 'Entrar', fr: 'Se connecter', en: 'Log in' },
  register: { es: 'Registrarse', pt: 'Cadastrar-se', fr: "S'inscrire", en: 'Sign up' },
  submitLogin: { es: 'Entrar', pt: 'Entrar', fr: 'Se connecter', en: 'Log in' },
  logout: { es: 'Salir', pt: 'Sair', fr: 'Quitter', en: 'Log out' },
  dashboard: { es: 'Panel', pt: 'Painel', fr: 'Tableau de bord', en: 'Dashboard' },
  email: { es: 'Correo electrónico', pt: 'E-mail', fr: 'Adresse e-mail', en: 'Email' },
  password: { es: 'Contraseña', pt: 'Senha', fr: 'Mot de passe', en: 'Password' },
  orContinue: { es: 'o continúa con', pt: 'ou continue com', fr: 'ou continuer avec', en: 'or continue with' },
  loading: { es: 'Cargando…', pt: 'Carregando…', fr: 'Chargement…', en: 'Loading…' },
  avatarAlt: { es: 'Tu foto de perfil (clic para cambiarla)', pt: 'Sua foto de perfil (clique para trocar)', fr: 'Votre photo de profil (cliquez pour la changer)', en: 'Your profile picture (click to change it)' },
  close: { es: 'Cerrar', pt: 'Fechar', fr: 'Fermer', en: 'Close' },
};

/** Texto en el idioma pedido; si falta, el español. */
export const t = (key, locale = 'es') => AUTH[key]?.[locale] ?? AUTH[key]?.es ?? key;
