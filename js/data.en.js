// Version anglaise des textes de data.js. Chargé uniquement par les pages de en/, après data.js.
// Quand on modifie un texte dans data.js, on modifie aussi sa traduction ici.
(function () {
  const D = window.HOTN;
  const set = (list, key, values) => values.forEach((v, i) => { if (v != null && list[i]) list[i][key] = v; });

  D.about = "We are an event agency whose main purpose is to organise themed parties with electronic music.";

  // Prochaine date
  const ampm = h => (h % 12 || 12) + (h < 12 || h === 24 ? 'am' : 'pm');
  D.upcoming.forEach(u => {
    const d = new Date(u.start);
    u.dateLabel = d.toLocaleDateString('en-GB', { weekday: 'short', timeZone: 'Europe/Paris' }) + '. ' + u.start.slice(0, 10).split('-').reverse().join('.');
    u.hours = u.hours.replace(/(\d+)h(\d*)/g, (m, h, mn) => ampm(+h).replace(/(am|pm)/, (mn ? ':' + mn : '') + '$1'));
  });

  // Accueil : les 4 grands blocs
  const P = Object.fromEntries(D.pillars.map(p => [p.key, p]));
  // Textes anglais du site d'origine (heroesofthenight.fr/en_GB), mot pour mot
  Object.assign(P.themes, {
    title: "Themed events", short: "Decoration, inflatable objects, animations, costumes, performers…", alt: "Crowd partying under the lights",
    html: "<p>Immersive, festive and relaxed themed parties, where everyone can reinvent themselves.</p><p>Inspired by American student parties and the nights of Ibiza, our events are designed to liberate bodies and imaginations.</p><p><strong>At HOTN, dressing up, putting on makeup or shining is never an obligation. It’s a freedom.</strong></p><p>Each theme is an invitation to dare to be who you want, or who you have never dared to be.</p><p>A place, a night, a shared vibration.</p>"
  });
  Object.assign(P.values, {
    title: "Values", short: "P.L.U.R, open-mindedness, tolerance, kindness...", alt: "Glowing peace & love sign above the crowd",
    html: "<p>At HOTN, we celebrate freedom. The freedom to be oneself, to transform, to surpass oneself, or to simply exist without a mask or expectation.</p><p>Here, there is no heavy gaze, no imposed norm, no pressure to perform. Just a space where one can shine, dance, let go, dream louder.</p><p>We believe in an inclusive, joyful, radically kind party. A party where all identities have their place.</p><p>Where creativity is a language.</p><p>And where respect is the foundation of everything.</p><p><strong>HOTN does not impose a style: it welcomes all possibilities.</strong></p>"
  });
  Object.assign(P.music, {
    title: "Electronic music", short: "EDM, Bass Music, Hard Music, Techno, Trance, House, Electro...", alt: "Lit-up DJ decks",
    html: "<p>Music is the vital energy of every HOTN night.</p><p>No predictable playlist or recycled hits: our DJs create sound journeys designed for the moment. Deep bass, hybrid rhythms, tribal electro, spatial groove, organic trance… Each set is a living narrative.</p><p>We dance in the light, we vibrate in the shadow. The sound takes you, carries you, passes through you.</p><p>For us, music is not an atmosphere: <strong>it is the backbone of the night.</strong></p>"
  });
  Object.assign(P.community, {
    title: "Community", short: "Loyalty, gifts, goodies, contests, discounts...", alt: "Hands joined in the middle of a circle",
    html: "<p>Our community is a vibrant mix of free and passionate personalities, here to create memories. We encourage encounters, connections, and memorable moments. <strong>If groups of friends, couples, or joyful memories are formed thanks to us, then the bet is successful.</strong></p><p>We love to reward the energy you put into your outfits: costume contests, goodies, surprises, loyalty cards... We do everything to ensure you return with fire in your heart.</p><p>And we still have artists, atmospheres, and ideas in store for you as long as we have them left. (Spoiler: we have plenty left.)</p>"
  });

  // Thèmes : ambiance et dresscode, dans l'ordre de data.js
  set(D.themes, 'ambiance', ["Pyjama Party", "Paradise VS Hell", "Christmas", "80s / 90s / 2000s", "Rave", "Peace & Love", "Adventure in the Jungle", "Masquerade Ball", "Valentine's Day", "Abandoned Metro", "Pirates", "American Evening"]);
  set(D.themes, 'dresscode', [
    "Pyjama, bathrobe, kigurumi, lingerie",
    "Angel, priest, monk, nun, demon, satanist",
    "Father Christmas / Mother Christmas, red, green, winter",
    "Fashion from the 80s / 90s / 2000s, famous artists",
    "Fluo, ravewear, techno",
    "Hippies, Woodstock",
    "Adventurer, archaeologist, animal, Maya / Inca / Aztec",
    "Masks, Red / Black / Gold",
    "Red, Cupid, lingerie, hearts",
    "Ravewear, techwear, techno, metro agent",
    "Pirates, privateers, mermaid, Caribbean inhabitant",
    "American star, basketball player, cowboy, gangster, rapper"
  ]);

  // Éditions spéciales
  const E = Object.fromEntries(D.editions.map(e => [e.slug, e]));
  E['pool-party'].tagline = "Our famous Pool Party!";
  E['pool-party'].parts[0].dresscode = "Swimsuit, float, summer costume";
  E.nawak.tagline = "The evenings where madness reigns!";
  Object.assign(E.nawak.parts[0], { ambiance: "Internet (memes, references)", dresscode: "Internet personality, mixes of costumes" });
  Object.assign(E.nawak.parts[1], { ambiance: "Funfair", dresscode: "Funfair, circus, carnival" });
  E['walking-dieze'].tagline = "Our horrific festival!";
  Object.assign(E['walking-dieze'].parts[0], { ambiance: "Haunted manor, zombie cemetery", dresscode: "Halloween, zombie, horror" });
  E.copacabana.tagline = "Our ecological Beach Party !";
  E.copacabana.name = "The Wild Evenings: Copacabana";
  Object.assign(E.copacabana.parts[0], { ambiance: "Brazilian Beach", dresscode: "Swimsuit, Brazilian outfit" });
  E['techno-fluo'].tagline = "Our student party!";
  Object.assign(E['techno-fluo'].parts[0], { ambiance: "Fluorescent theme", dresscode: "Fluo, neon, rave, techno" });
  E.mashup.tagline = "Our multi-BDE student party!";
  Object.assign(E.mashup.parts[0], { ambiance: "Multi-BDE student party, free costumes", dresscode: "Fluo, rave, techno, free costumes" });

  // Agence
  const A = Object.fromEntries(D.residents.map(r => [r.slug, r]));
  Object.assign(A.arka, { role: "CEO & Artistic Director", bio: "On top of being CEO and Artistic Director, Arka shares his love of electronic music with others by getting behind the decks himself." });
  Object.assign(A.umbria, { bio: "Make no mistake, Umbria is no delicate little flower. For her, 160 BPM is the bare minimum." });
  A.om31a.role = "Group";
  D.talents.forEach(x => { if (x.role === "Photographe") x.role = "Photographer"; if (x.status === "Disponible") x.status = "Available"; });

  // « NOS TYPES D'EVENEMENTS »
  set(D.formats, 'items', [
    ["Weddings / Hen Parties", "Birthdays / Private Parties", "Student integration weekends", "Seminars"],
    ["Drawn from all our themes", "Adapted to the seasons / calendar festivities", "Unique or repeatable themes", "Varied music styles"],
    ["Official after-parties of events", "Partnerships / Collaborations", "Travels", "Pool / Beach / Boat / Bus Party"]
  ]);
  set(D.formats, 'note', ["To get a quote", "Dates to check in our", "Dates to check in our"]);
  set(D.formats, 'cta', ["Contact us", "Agenda", "Agenda"]);


  // Équipe et histoire
  set(D.team, 'role', [["Founder and CEO", "Artistic Director"], ["COO - Artist Agent", "Public Relations"], ["Partner - Project Manager Heroes Media"]]);
  set(D.history, 'text', [
    "The idea takes shape during the founder's first nights out clubbing, and becomes the subject of his first studies.",
    "First informal outdoor parties, 20 to 60 people: Heroes of the Night, of the Lake, of the Beach.",
    "After covid, the urge to go official: the non-profit is born in November.",
    "The company is founded in the summer, and the project officially launches in September."
  ]);

  // Les pages anglaises sont dans en/ : les images locales sont un dossier plus haut
  const fix = v => typeof v === 'string' ? (v.startsWith('assets/') ? '../' + v : v)
    : Array.isArray(v) ? v.map(fix)
    : v && typeof v === 'object' ? (Object.keys(v).forEach(k => { v[k] = fix(v[k]); }), v) : v;
  Object.keys(D).forEach(k => { if (k !== 'album') D[k] = fix(D[k]); });
})();
