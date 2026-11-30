(function () {
  const n = Number(document.body.dataset.schoolYear || document.body.dataset.year);
  const y = GESCHICHTE_JAHRGAENGE[n];
  const root = document.querySelector('#modules');
  const standard = '50–60 Minuten · drei Lernwege · Quellenarbeit · historisches Urteil';
  const lerncheck = '50–60 Minuten · drei Lernwege · Lerncheck · historisches Urteil';
  const external = (url, blurb = standard) => ({ url, blurb, cta: 'Modul öffnen', ext: true });
  const local = (url, blurb = standard) => ({ url, blurb, cta: 'Modul öffnen' });
  const LIVE = {
    '5-1': { url: '/geschichte/klasse-5/001/', blurb: '45–60 Minuten · drei Lernwege · Zeitstrahl vor und nach Christus · Quellenarten · Herodot als Textquelle', cta: 'Modul öffnen' },
    '5-2': { url: '/geschichte/klasse-5/002/', blurb: '45–60 Minuten · drei Lernwege · Archäologie, Archiv, Museum · Moorfund Roter Franz aus dem Emsland', cta: 'Modul öffnen' },
    '5-3': { url: '/geschichte/klasse-5/003/', blurb: '45–60 Minuten · drei Lernwege · Wandel und Kontinuität · Schule früher und heute · eigenes Zeitzeugen-Interview', cta: 'Modul öffnen' },
    '5-4': { url: '/geschichte/klasse-5/004/', blurb: '45–60 Minuten · drei Lernwege · Jäger und Sammlerinnen in der Eiszeit · Schöninger Speere als Sachquelle', cta: 'Modul öffnen' },
    '5-5': { url: '/geschichte/klasse-5/005/', blurb: '45–60 Minuten · drei Lernwege · Neolithische Revolution · Großsteingräber im Hümmling als Sachquelle', cta: 'Modul öffnen' },
    '5-6': { url: '/geschichte/klasse-5/006/', blurb: '45–60 Minuten · drei Lernwege · Überschuss, Arbeitsteilung und Tausch · Ötzi als Sachquelle', cta: 'Modul öffnen' },
    '5-7': { url: '/geschichte/klasse-5/007/', blurb: '45–60 Minuten · drei Lernwege · Nilkarte und Jahreslauf · Herodot als Textquelle', cta: 'Modul öffnen' },
    '5-8': { url: '/geschichte/klasse-5/008/', blurb: '45–60 Minuten · drei Lernwege · Gesellschaftspyramide · Pyramidenbau · Turiner Streikpapyrus als Textquelle', cta: 'Modul öffnen' },
    '5-9': { url: '/geschichte/klasse-5/009/', blurb: '45–60 Minuten · drei Lernwege · Karte Griechenland · Olympische Spiele · Herodot als Textquelle', cta: 'Modul öffnen' },
    '5-10': { url: '/geschichte/klasse-5/010/', blurb: '45–60 Minuten · drei Lernwege · Zeitleiste Solon bis Perikles · Volksversammlung und Rat · Ostraka als Sachquelle', cta: 'Modul öffnen' },
    '5-11': { url: '/geschichte/klasse-5/011/', blurb: '45–60 Minuten · drei Lernwege · Oikos · Athen und Sparta im Vergleich · Xenophon als Textquelle', cta: 'Modul öffnen' },
    '5-12': { url: '/geschichte/klasse-5/012/', blurb: '45–60 Minuten · drei Lernwege · Sage und Archäologie · Zeitleiste und Karte · Livius als Textquelle', cta: 'Modul öffnen' },
    '5-13': { url: '/geschichte/klasse-5/013/', blurb: '45–60 Minuten · drei Lernwege · Reich und arm in Rom · Romanisierung · Funde von Kalkriese als Sachquelle', cta: 'Modul öffnen' },
    '5-14': { url: '/geschichte/klasse-5/014/', blurb: '45–60 Minuten · drei Lernwege · Ursachen von innen und außen · Münzen als Sachquelle · Laktanz als Textquelle', cta: 'Modul öffnen' },
    '5-15': { url: '/geschichte/klasse-5/015/', blurb: '45–60 Minuten · Abschluss-Lerncheck über die Module 001–014 · Zeitleiste · Quellenarten · Merksätze prüfen', cta: 'Lerncheck öffnen' },
    '6-1': local('/geschichte/klasse-6/001/', '50–60 Minuten · drei Lernwege · Übergang von der Antike zum Mittelalter · Quellenarbeit an Gregor von Tours'),
    '6-2': local('/geschichte/klasse-6/002/', '50–60 Minuten · drei Lernwege · Schutz und Land gegen Abgaben und Dienste · Quellenarbeit am Prümer Urbar'),
    '6-3': local('/geschichte/klasse-6/003/', '50–60 Minuten · drei Lernwege · Dorfgemeinschaft, Allmende und Dreifelderwirtschaft · Arbeit mit Monatsbildern'),
    '6-4': { url: '/geschichte/klasse-6/004/', blurb: '45–60 Minuten · drei Lernwege · Ermittlungsauftrag · Quelle Widukind I,35 · Burg als Ort von Schutz und Herrschaft', cta: 'Modul öffnen' },

    '6-5': { url: '/geschichte/klasse-6/005/', blurb: '45–60 Minuten · drei Lernwege · Kartenarbeit · Urkunde Freiburg 1120 · Merksatz auf dem Prüfstand', cta: 'Modul öffnen' },
    '6-6': { url: '/geschichte/klasse-6/006/', blurb: '45–60 Minuten · drei Lernwege · Klosterplan · Benediktsregel · Merkspruch ora et labora auf dem Prüfstand', cta: 'Modul öffnen' },
    '6-7': { url: '/geschichte/klasse-6/007/', blurb: '45–60 Minuten · drei Lernwege · Karte der Begegnung · Übersetzer von Toledo · Aussage über Al-Andalus auf dem Prüfstand', cta: 'Modul öffnen' },
    '6-8': { url: '/geschichte/klasse-6/008/', blurb: '45–60 Minuten · Lerncheck über die Module 001–007 · Landschaftskarte · Quellen- und Merksatzkritik · das finstere Mittelalter auf dem Prüfstand', cta: 'Lerncheck öffnen' },
    '6-9': { url: '/geschichte/klasse-6/009/', blurb: '45–60 Minuten · drei Lernwege · Italien-Karte · Quelle Pico Würde des Menschen 1486 · Renaissance auf dem Prüfstand', cta: 'Modul öffnen' },
    '6-10': { url: '/geschichte/klasse-6/010/', blurb: '45–60 Minuten · drei Lernwege · Druckwerkstatt · Gutenberg-Bibel als Sachquelle · Erfinderfrage auf dem Prüfstand', cta: 'Modul öffnen' },
    '6-11': { url: '/geschichte/klasse-6/011/', blurb: '45–60 Minuten · drei Lernwege · Ausrüstung & Karavelle · Cantino-Karte als Kartenquelle · Kolumbus-Mythos auf dem Prüfstand', cta: 'Modul öffnen' },
    '6-12': { url: '/geschichte/klasse-6/012/', blurb: '45–60 Minuten · drei Lernwege · Kolumbianischer Austausch · Bericht des Las Casas als Textquelle · Entdeckung oder Begegnung', cta: 'Modul öffnen' },
    '6-13': { url: '/geschichte/klasse-6/013/', blurb: '45–60 Minuten · drei Lernwege · Dreieckshandel · Bericht des Equiano als Textquelle · Reichtum für alle auf dem Prüfstand', cta: 'Modul öffnen' },
    '6-14': { url: '/geschichte/klasse-6/014/', blurb: '45–60 Minuten · drei Lernwege · Handelskompanien · Aktie der VOC als Sachquelle · Fortschritt für die Kolonien auf dem Prüfstand', cta: 'Modul öffnen' },
    '6-15': { url: '/geschichte/klasse-6/015/', blurb: '45–60 Minuten · Abschluss-Lerncheck · Zeitleiste · Quellenarten wiederholen · Merksätze kritisch prüfen', cta: 'Modul öffnen' },
    '7-1': { url: '/geschichte/klasse-7/001/', blurb: standard, cta: 'Modul öffnen' },
    '7-2': local('/geschichte/klasse-7/002/', '50–60 Minuten · drei Lernwege · Verbreitung der Reformation · Quellen- und Medienarbeit'),
    '7-3': local('/geschichte/klasse-7/003/'),
    '7-4': local('/geschichte/klasse-7/004/'),
    '7-5': local('/geschichte/klasse-7/005/'),
    '7-6': local('/geschichte/klasse-7/006/'),
    '7-7': local('/geschichte/klasse-7/007/'),
    '7-8': local('/geschichte/klasse-7/008/'),
    '7-9': local('/geschichte/klasse-7/009/'),
    '7-10': local('/geschichte/klasse-7/010/'),
    '7-11': local('/geschichte/klasse-7/011/', lerncheck),
    '7-12': local('/geschichte/klasse-7/012/'),
    '7-13': local('/geschichte/klasse-7/013/'),
    '7-14': local('/geschichte/klasse-7/014/'),
    '7-15': local('/geschichte/klasse-7/015/'),
    '7-16': local('/geschichte/klasse-7/016/'),
    '7-17': local('/geschichte/klasse-7/017/'),
    '7-18': local('/geschichte/klasse-7/018/', lerncheck),
    '7-19': local('/geschichte/klasse-7/019/'),
    '7-20': local('/geschichte/klasse-7/020/'),
    '7-21': local('/geschichte/klasse-7/021/'),
    '7-22': local('/geschichte/klasse-7/022/'),
    '7-23': local('/geschichte/klasse-7/023/'),
    '7-24': local('/geschichte/klasse-7/024/'),
    '7-25': local('/geschichte/klasse-7/025/'),
    '7-26': local('/geschichte/klasse-7/026/'),
    '7-27': local('/geschichte/klasse-7/027/', lerncheck),
    '8-1': { url: '/geschichte/klasse-8/001/', blurb: '45–60 Minuten · drei Lernwege · Voraussetzungen in England · Karte · Boswell über die Dampfmaschine', cta: 'Modul öffnen' },
    '8-2': { url: '/geschichte/klasse-8/002/', blurb: '45–60 Minuten · drei Lernwege · Handwerk und Fabrik · Fabrikordnung Bielefeld 1856 als Textquelle', cta: 'Modul öffnen' },
    '8-3': { url: '/geschichte/klasse-8/003/', blurb: '45–60 Minuten · drei Lernwege · Urbanisierung · Statistik als Quelle · Emslandbahn und Dortmund-Ems-Kanal', cta: 'Modul öffnen' },
    '8-4': { url: '/geschichte/klasse-8/004/', blurb: '45–60 Minuten · drei Lernwege · Haushaltsbuch und Mietskaserne · Leixner und Göhre als Textquellen', cta: 'Modul öffnen' },
    '8-5': { url: '/geschichte/klasse-8/005/', blurb: '45–60 Minuten · drei Lernwege · Aussage von Sarah Gooder 1842 · Preußisches Regulativ 1839 · Kinderarbeit heute', cta: 'Modul öffnen' },
    '8-6': { url: '/geschichte/klasse-8/006/', blurb: '45–60 Minuten · drei Lernwege · Gewerkschaften, Kirchen, Unternehmer und Staat · Kaiserliche Botschaft 1881', cta: 'Modul öffnen' },
    '8-7': { url: '/geschichte/klasse-8/007/', blurb: '45–60 Minuten · Lerncheck über die Module 001–006 · Zeitleiste · Quellen und Merksätze prüfen', cta: 'Lerncheck öffnen' },
    '8-8': { url: '/geschichte/klasse-8/008/', blurb: '45–60 Minuten · drei Lernwege · Nationalbewegung · Hambacher Fest 1832 · Lied der Deutschen 1841', cta: 'Modul öffnen' },
    '8-9': { url: '/geschichte/klasse-8/009/', blurb: '45–60 Minuten · drei Lernwege · Paulskirche und Grundrechte · Kaiserfrage · Brief Friedrich Wilhelms IV.', cta: 'Modul öffnen' },
    '8-10': { url: '/geschichte/klasse-8/010/', blurb: '45–60 Minuten · drei Lernwege · Einigungskriege · Kaiserproklamation 1871 · Gemälde Anton von Werners kritisch lesen', cta: 'Modul öffnen' },
    '8-11': { url: '/geschichte/klasse-8/011/', blurb: '45–60 Minuten · drei Lernwege · Reichsverfassung 1871 · Reichstag und Dreiklassenwahlrecht · Windthorst aus dem Emsland', cta: 'Modul öffnen' },
    '8-12': { url: '/geschichte/klasse-8/012/', blurb: '45–60 Minuten · drei Lernwege · Militarismus, Frauenbewegung, Schule · Hedwig Dohm 1876 · Auswanderung', cta: 'Modul öffnen' },
    '8-13': { url: '/geschichte/klasse-8/013/', blurb: '45–60 Minuten · Lerncheck über die Module 008–012 · Zeitleiste · Verfassungen vergleichen', cta: 'Lerncheck öffnen' },
    '8-14': { url: '/geschichte/klasse-8/014/', blurb: '45–60 Minuten · drei Lernwege · Motive des Imperialismus · Berliner Konferenz · Rede Jules Ferrys 1885', cta: 'Modul öffnen' },
    '8-15': { url: '/geschichte/klasse-8/015/', blurb: '45–60 Minuten · drei Lernwege · Perspektive der Kolonisierten · Brief Samuel Mahareros 1904 · Widerstand', cta: 'Modul öffnen' },
    '8-16': { url: '/geschichte/klasse-8/016/', blurb: '45–60 Minuten · drei Lernwege · Deutsche Kolonien · Bülow 1897 · Völkermord an Herero und Nama · Erinnerung heute', cta: 'Modul öffnen' },
    '8-17': { url: '/geschichte/klasse-8/017/', blurb: '45–60 Minuten · drei Lernwege · Rassismus als Rechtfertigung · Völkerschauen · Tagebuch Abraham Ulrikabs 1880', cta: 'Modul öffnen' },
    '8-18': { url: '/geschichte/klasse-8/018/', blurb: '45–60 Minuten · Lerncheck über die Module 014–017 · Karte · Quellen und Urteile prüfen', cta: 'Lerncheck öffnen' },
    '9-1': { url: '/geschichte/klasse-9/001/', blurb: '45–60 Minuten · drei Lernwege · Bündnisse, Wettrüsten, Julikrise · Karte Europa 1914 · Aufruf Wilhelms II. als Quelle', cta: 'Modul öffnen' },
    '9-2': { url: '/geschichte/klasse-9/002/', blurb: '45–60 Minuten · drei Lernwege · Grabenkrieg und Verdun · Hunger an der Heimatfront · Feldpostbrief und Tagebuch als Quellen', cta: 'Modul öffnen' },
    '9-3': { url: '/geschichte/klasse-9/003/', blurb: '45–60 Minuten · drei Lernwege · Kriegsniederlage, Matrosenaufstand, Revolution · Scheidemanns Rede vom 9. November 1918', cta: 'Modul öffnen' },
    '9-4': { url: '/geschichte/klasse-9/004/', blurb: '45–60 Minuten · drei Lernwege · Wahl 1919, Frauenwahlrecht, Verfassung · Rede von Marie Juchacz · Grundrechte', cta: 'Modul öffnen' },
    '9-5': { url: '/geschichte/klasse-9/005/', blurb: '45–60 Minuten · drei Lernwege · Versailler Vertrag, Dolchstoßlegende, Inflation 1923 · politische Morde · Rathenau', cta: 'Modul öffnen' },
    '9-6': { url: '/geschichte/klasse-9/006/', blurb: '45–60 Minuten · drei Lernwege · Arbeitslosigkeit und Not · Präsidialkabinette und Artikel 48 · Wahlen 1930 bis 1932', cta: 'Modul öffnen' },
    '9-7': { url: '/geschichte/klasse-9/007/', blurb: '45–60 Minuten · drei Lernwege · Lerncheck · Zeitleiste 1914 bis 1930 · Fachbegriffe · Quellen und Merksätze prüfen', cta: 'Modul öffnen' },
    '9-11': { url: '/geschichte/klasse-9/011/', blurb: '45–60 Minuten · drei Lernwege · Entrechtung, Pogrom, Deportation, Massenmord · Lebensgeschichten · Wannsee-Protokoll', cta: 'Modul öffnen' },
    '9-12': { url: '/geschichte/klasse-9/012/', blurb: '45–60 Minuten · drei Lernwege · Politische Gegner, Sinti und Roma, Menschen mit Behinderung, Homosexuelle · Esterwegen', cta: 'Modul öffnen' },
    '9-13': { url: '/geschichte/klasse-9/013/', blurb: '45–60 Minuten · drei Lernwege · Formen des Widerstands · Elser, Weiße Rose, 20. Juli · Galen und das Oldenburger Münsterland', cta: 'Modul öffnen' },
    '9-14': { url: '/geschichte/klasse-9/014/', blurb: '45–60 Minuten · drei Lernwege · Expansion und Appeasement · Überfall auf Polen 1939 · Quelle zu Hitlers Kriegszielen', cta: 'Modul öffnen' },
    '9-15': { url: '/geschichte/klasse-9/015/', blurb: '45–60 Minuten · drei Lernwege · Krieg gegen die Sowjetunion · Belagerung Leningrads · Tagebuch von Tanja Sawitschewa', cta: 'Modul öffnen' },
    '9-16': { url: '/geschichte/klasse-9/016/', blurb: '45–60 Minuten · drei Lernwege · Kriegsende 1945 · Kapitulation · Befreiung oder Niederlage? · Weizsäcker 1985', cta: 'Modul öffnen' },
    '9-18': { url: '/geschichte/klasse-9/018/', blurb: '45–60 Minuten · drei Lernwege · Gedenkorte im Emsland · Esterwegen und DIZ Papenburg · Formen verantwortlichen Erinnerns', cta: 'Modul öffnen' },
    '9-19': { url: '/geschichte/klasse-9/019/', blurb: '45–60 Minuten · drei Lernwege · Lerncheck · Nationalsozialismus, Krieg und Erinnerung · gemischte Aufgaben und Urteil', cta: 'Modul öffnen' },
    '9-8': { url: '/geschichte/klasse-9/008/', blurb: '45–60 Minuten · drei Lernwege · Ursachen und Wahlergebnisse · 30. Januar 1933 · Goebbels als Täterquelle', cta: 'Modul öffnen' },
    '9-9': { url: '/geschichte/klasse-9/009/', blurb: '45–60 Minuten · drei Lernwege · Ermächtigungsgesetz und Gleichschaltung · frühe Lager im Emsland · Rede von Otto Wels', cta: 'Modul öffnen' },
    '9-10': { url: '/geschichte/klasse-9/010/', blurb: '45–60 Minuten · drei Lernwege · Mittel der Propaganda · Schritte der Ausgrenzung · Nürnberger Gesetze als Quelle', cta: 'Modul öffnen' },
    '9-17': { url: 'https://edmundbruns.github.io/emslandlager/', blurb: 'Digitale Lernreise zu den Emslandlagern, regionaler Geschichte und Erinnerungskultur.', cta: 'Lernreise öffnen', ext: true }
  };

  document.title = `SOL Geschichte · Jahrgang ${n} | Dr. Edmund Bruns`;
  document.querySelector('#year').textContent = n;
  document.querySelector('#summary').textContent = y.summary;
  document.querySelector('#count').textContent = y.modules.length;
  const avail = y.modules.filter((_, i) => LIVE[`${n}-${i + 1}`]).length;
  const note = document.querySelector('.progress-note');
  if (note) {
    const total = y.modules.length;
    if (avail === total) note.innerHTML = `<strong>Verfügbar:</strong> ${total} aufeinander aufbauende SOL-Module mit drei differenzierten Lernwegen.`;
    else if (avail > 0) note.innerHTML = `<strong>Verfügbar:</strong> ${avail} von ${total} geplanten SOL-Modulen. Fertige Angebote sind als „verfügbar“ gekennzeichnet, die übrigen Themen folgen.`;
    else note.innerHTML = `<strong>Geplant:</strong> ${total} aufeinander aufbauende SOL-Module. Sie werden nach und nach freigeschaltet.`;
  }

  for (const [name, start, end] of y.groups) {
    const h = document.createElement('h2');
    h.className = 'block-title';
    h.textContent = name;
    root.append(h);
    const grid = document.createElement('div');
    grid.className = 'cards auto';
    for (let i = start; i <= end; i++) {
      const info = LIVE[n + '-' + i];
      const a = document.createElement('article');
      a.className = 'card accent-top module-card' + (info ? '' : ' future');
      a.innerHTML = `<div class="module-number">MODUL ${String(i).padStart(3, '0')}</div><div class="tags"><span class="${info ? 'badge' : 'tag plain'}">${info ? 'verfügbar' : 'in Vorbereitung'}</span></div><h3>${y.modules[i - 1]}</h3><p>${info ? info.blurb : 'Das Modul wird in der vorgesehenen Reihenfolge ergänzt.'}</p><div class="links">${info ? `<a class="btn" href="${info.url}"${info.ext ? ' target="_blank" rel="noopener"' : ''}>${info.cta}</a>` : '<span class="btn disabled">Folgt</span>'}</div>`;
      grid.append(a);
    }
    root.append(grid);
  }
})();
