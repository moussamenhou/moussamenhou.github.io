// Moussa Menhou — portfolio hub
// nav state · reveal on scroll · year · language switch (ar / fr / en)

(function () {
  'use strict';
  document.documentElement.classList.add('js');

  /* ---------- year ---------- */
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  /* ---------- nav border on scroll ---------- */
  var nav = document.getElementById('nav');
  var onScroll = function () {
    if (!nav) return;
    nav.classList.toggle('is-stuck', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- reveal ---------- */
  var items = [].slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- language ---------- */
  var nodes = [].slice.call(document.querySelectorAll('[data-i18n]'));
  var original = nodes.map(function (n) { return n.innerHTML; });
  var KEY = 'hub.lang';

  var TITLES = {
    ar: 'موسى منهو — منتجات ويب كاملة، عربية أولاً',
    fr: 'Moussa Menhou — produits web complets, en arabe d\u2019abord',
    en: 'Moussa Menhou — complete web products, Arabic first'
  };
  var DESCS = {
    ar: 'موسى منهو، مطوّر ويب من مكناس. سبعة منتجات تعمل اليوم على الإنترنت: منصة ألمانيتي لتعلّم الألمانية من الصفر، منصة SAHLA للعمل في ألمانيا، مواقع للعيادات، أداة سيرة ذاتية ألمانية، موقع مطعم مع طلب، تطبيق لتعلّم الألمانية، وحكايات لتعلّمها بالقصص.',
    fr: 'Moussa Menhou, développeur web à Meknès. Sept produits en ligne : la plateforme Almaniti pour apprendre l\u2019allemand depuis zéro, la plateforme SAHLA pour travailler en Allemagne, des sites pour cabinets, un outil de CV allemand, un site de restaurant avec commande, une application d\u2019allemand, et Hikayat pour apprendre par les histoires.',
    en: 'Moussa Menhou, web developer in Meknes. Seven live products: the Almaniti platform for learning German from scratch, the SAHLA platform for working in Germany, clinic websites, a German CV tool, a restaurant site with ordering, a German learning app, and Hikayat for learning through stories.'
  };

  var FR = {
    'brand.name': 'Moussa Menhou',
    'brand.role': 'Développeur web · Meknès',
    'nav.work': 'Projets',
    'nav.method': 'Méthode',
    'nav.contact': 'Contact',
    'hero.eyebrow': 'Meknès, Maroc — développeur web',
    'hero.h1': 'Je construis des produits web <span class="hl">complets</span>, en arabe d\u2019abord.',
    'hero.lead': 'Sept produits en ligne aujourd\u2019hui. Chacun construit de zéro : le design, le code, la mise en ligne. Sans framework et sans serveur.',
    'hero.cta1': 'Voir les projets',
    'hero.cta2': 'Me contacter',
    'fact.1': 'produits en ligne',
    'fact.2': 'leçons dans DeutschSahla',
    'fact.3': 'framework, zéro serveur',
    'work.eyebrow': 'Projets',
    'work.h2': 'Sept produits, tous en ligne aujourd\u2019hui.',
    'almaniti.kicker': 'Plateforme d\u2019apprentissage · A1 → B2 · programme telc · audio allemand',
    'almaniti.desc': 'Une plateforme en arabe pour apprendre l\u2019allemand depuis zéro : leçons écrites avec un vrai audio allemand, dictionnaire et cartes, examens blancs corrigés automatiquement, et une progression enregistrée.',
    'almaniti.tech3': 'audio',
    'sahla.kicker': 'Plateforme complète · quatre étapes · du CV à l\u2019entretien',
    'sahla.desc': 'Une plateforme en arabe qui mène de « je veux travailler en Allemagne » à « j\u2019ai un entretien » : CV allemand gratuit, lettre de motivation construite sur l\u2019annonce que vous collez pour 50 DH une seule fois, 33 questions d\u2019entretien avec réponse allemande modèle et explication en arabe, et un entraînement qui mesure ce que vous écrivez ou enregistrez. La progression est enregistrée dans votre compte.',
    'sahla.tech3': 'compte et progression',
    'hikayat.kicker': 'Apprendre l\u2019allemand · histoires B1 · six histoires · 30 chapitres',
    'hikayat.desc': 'Six longues histoires de la vraie vie en Allemagne : texte allemand, traduction arabe, audio pour chaque phrase, vocabulaire et exercices, et une progression enregistrée.',
    'hikayat.tech3': 'audio',
    'visible.sub': 'Sites pour cabinets · livrés en 48 h',
    'work.lead': 'Ouvrez-les vous-même. Pas de maquettes ni de captures truquées : voilà ce que voit un visiteur.',
    'visible.kicker': 'Sites pour cabinets · livrés en 48 h',
    'visible.desc': 'Un site prêt pour les cabinets dentaires et médicaux : version arabe et version française, bouton de rendez-vous sur WhatsApp, en ligne en 48 heures. 1 900 DH, une seule fois, sans abonnement.',
    'visible.tech2': 'arabe + français',
    'bewerbung.sub': 'De l\u2019arabe au dossier allemand',
    'bewerbung.desc': 'Un formulaire en arabe qui produit un CV allemand (Lebenslauf) et une lettre de motivation (Anschreiben) écrite pour une annonce précise, prête à imprimer en A4.',
    'bewerbung.tech2': 'PDF depuis le navigateur',
    'bewerbung.tech3': 'stockage local',
    'bewerbung.note': 'Le CV est gratuit, la lettre coûte 50 DH.',
    'alwan.title': 'Alwan Zitoun',
    'alwan.sub': 'Site de restaurant avec commande en ligne',
    'alwan.desc': 'Un site de restaurant de fruits de mer à Meknès : carte par catégories, panier conservé après rechargement, choix entre sur place et livraison.',
    'alwan.tech3': 'panier et commande',
    'alwan.note': 'Démo : prix et photos illustratifs, les commandes ne sont envoyées nulle part.',
    'deutsch.sub': 'Application d\u2019apprentissage de l\u2019allemand',
    'deutsch.desc': '52 sujets en vidéo pour l\u2019examen TELC B2, avec recherche et installation sur l\u2019écran d\u2019accueil. La liste des leçons s\u2019ouvre hors connexion.',
    'deutsch.tech3': '52 vidéos',
    'visit': 'Voir le site',
    'source': 'Code source',
    'method.eyebrow': 'Méthode',
    'method.h2': 'Comment je travaille.',
    'how.1.t': 'Sans framework',
    'how.1.p': 'HTML, CSS et JavaScript, rien d\u2019autre. Pas de dépendances lourdes ni d\u2019étape de build : la page s\u2019ouvre vite et tient dans le temps.',
    'how.2.t': 'L\u2019arabe d\u2019abord',
    'how.2.p': 'Le design part de la droite : la grille, les polices, les espacements. Pas une traduction collée sur un gabarit anglais.',
    'how.3.t': 'De l\u2019idée à la mise en ligne',
    'how.3.p': 'Design, code et publication sur GitHub Pages. Sans serveur et sans facture mensuelle.',
    'contact.eyebrow': 'Contact',
    'contact.h2': 'Un projet en tête ?',
    'contact.lead': 'Écrivez-moi et dites-moi ce qu\u2019il vous faut. Je réponds vite et je vous donne une idée claire avant de commencer.',
    'foot.fine': 'Tous les projets sont publiés sur GitHub Pages. Cette page ne vous suit pas et n\u2019utilise aucun cookie.'
  };

  var EN = {
    'brand.name': 'Moussa Menhou',
    'brand.role': 'Web developer · Meknes',
    'nav.work': 'Work',
    'nav.method': 'Approach',
    'nav.contact': 'Contact',
    'hero.eyebrow': 'Meknes, Morocco — web developer',
    'hero.h1': 'I build <span class="hl">complete</span> web products, Arabic first.',
    'hero.lead': 'Seven products live today. Each one built from scratch: the design, the code, the launch. No framework, no server.',
    'hero.cta1': 'See the work',
    'hero.cta2': 'Get in touch',
    'fact.1': 'products live',
    'fact.2': 'lessons in DeutschSahla',
    'fact.3': 'frameworks, zero servers',
    'work.eyebrow': 'Work',
    'work.h2': 'Seven products, all live today.',
    'almaniti.kicker': 'Learning platform · A1 → B2 · telc syllabus · German audio',
    'almaniti.desc': 'An Arabic platform for learning German from zero: written lessons with real German audio, a dictionary and flashcards, mock exams marked automatically, and saved progress.',
    'almaniti.tech3': 'audio',
    'sahla.kicker': 'Complete platform · four stages · from CV to interview',
    'sahla.desc': 'An Arabic platform that takes you from “I want to work in Germany” to “I have an interview”: a free German CV, a cover letter built on the job ad you paste for 50 DH once, 33 interview questions with a model German answer and an Arabic explanation, and a practice screen that measures what you write or record. Progress is saved in your account.',
    'sahla.tech3': 'account and progress',
    'hikayat.kicker': 'Learn German · B1 stories · six stories · 30 chapters',
    'hikayat.desc': 'Six long stories from real life in Germany: German text, Arabic translation, audio for every sentence, vocabulary and exercises, and saved progress.',
    'hikayat.tech3': 'audio',
    'visible.sub': 'Sites for clinics · delivered in 48 hours',
    'work.lead': 'Open them yourself. No mockups, no staged screenshots: this is what a visitor sees.',
    'visible.kicker': 'Sites for clinics · delivered in 48 hours',
    'visible.desc': 'A ready site for dental and medical practices: an Arabic version and a French one, a WhatsApp booking button, online in 48 hours. 1,900 DH, paid once, no subscription.',
    'visible.tech2': 'Arabic + French',
    'bewerbung.sub': 'From Arabic to a German application',
    'bewerbung.desc': 'An Arabic form that produces a German CV (Lebenslauf) and a cover letter (Anschreiben) written for a specific job ad, ready to print on A4.',
    'bewerbung.tech2': 'in-browser PDF',
    'bewerbung.tech3': 'local storage',
    'bewerbung.note': 'The CV is free, the letter is 50 DH.',
    'alwan.title': 'Alwan Zitoun',
    'alwan.sub': 'Restaurant site with online ordering',
    'alwan.desc': 'A seafood restaurant site in Meknes: a menu by category, a cart that survives a reload, and a choice between eating in and delivery.',
    'alwan.tech3': 'cart and order',
    'alwan.note': 'Demo: prices and photos are illustrative, orders are not sent anywhere.',
    'deutsch.sub': 'A German learning app',
    'deutsch.desc': '52 video topics for the TELC B2 exam, with search and home-screen install. The lesson list opens without a connection.',
    'deutsch.tech3': '52 videos',
    'visit': 'Visit the site',
    'source': 'Source',
    'method.eyebrow': 'Approach',
    'method.h2': 'How I build.',
    'how.1.t': 'No framework',
    'how.1.p': 'HTML, CSS and JavaScript, nothing else. No heavy dependencies and no build step: the page opens fast and keeps working.',
    'how.2.t': 'Arabic first',
    'how.2.p': 'The design starts from the right: the grid, the type, the spacing. Not a translation pasted onto an English template.',
    'how.3.t': 'From idea to launch',
    'how.3.p': 'Design, code and publishing on GitHub Pages. No server, no monthly bill.',
    'contact.eyebrow': 'Contact',
    'contact.h2': 'Have a project?',
    'contact.lead': 'Write to me and tell me what you need. I answer quickly and give you a clear picture before we start.',
    'foot.fine': 'Every project is published on GitHub Pages. This page has no tracking and no cookies.'
  };

  var DICT = { fr: FR, en: EN };

  function setLang(lang) {
    var html = document.documentElement;
    var isAr = lang === 'ar';
    html.lang = isAr ? 'ar' : lang;
    html.dir = isAr ? 'rtl' : 'ltr';

    nodes.forEach(function (n, i) {
      var key = n.getAttribute('data-i18n');
      var val = isAr ? original[i] : (DICT[lang] && DICT[lang][key]);
      n.innerHTML = val == null ? original[i] : val;
    });

    document.title = TITLES[lang] || TITLES.ar;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', DESCS[lang] || DESCS.ar);

    [].slice.call(document.querySelectorAll('.lang button')).forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang));
    });

    try { localStorage.setItem(KEY, lang); } catch (e) {}
  }

  [].slice.call(document.querySelectorAll('.lang button')).forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved && saved !== 'ar' && DICT[saved]) setLang(saved);
})();
