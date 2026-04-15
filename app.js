/**
 * ══════════════════════════════════════════════
 *  ROLLERZONE NOTICIAS — app.js
 *  Generador de clasificaciones para RRSS
 *  Versión: 1.0.0
 * ══════════════════════════════════════════════
 */

'use strict';

/* ──────────────────────────────────────────────
   DATOS DE DEMO
   Extraídos de los PDFs del Arena Geisingen
   International 2026
────────────────────────────────────────────── */
const DEMO_JSON = [
  // Youth Ladies
  { categoria: "Youth Ladies", dorsal: 1,  nombre: "Angelica Maria Rosero Valencia",        club: "Swings on Swings",          pais: "ESP" },
  { categoria: "Youth Ladies", dorsal: 2,  nombre: "Antonella Valentina Di Blasio Villamizar", club: "GYGYSKATE VENEZUELA",      pais: "VEN" },
  { categoria: "Youth Ladies", dorsal: 3,  nombre: "Danna Peña",                             club: "Sports Stars Club",          pais: "COL" },
  { categoria: "Youth Ladies", dorsal: 4,  nombre: "Kyeongmin Kim",                          club: "PIC",                        pais: "KOR" },
  { categoria: "Youth Ladies", dorsal: 5,  nombre: "Margareth Gainza",                       club: "ICPT WORD TEAM",             pais: "VEN" },
  { categoria: "Youth Ladies", dorsal: 6,  nombre: "Lakshitha Ranjith Kumar Sindhu",         club: "Team Simmons Rana Racing",   pais: "IND" },
  { categoria: "Youth Ladies", dorsal: 7,  nombre: "Mariasole Nolli",                        club: "Team Cipriani",              pais: "ITA" },
  { categoria: "Youth Ladies", dorsal: 8,  nombre: "Nora Carné",                             club: "Club Patinaje Paiporta",     pais: "ESP" },
  { categoria: "Youth Ladies", dorsal: 9,  nombre: "Sina Krockenberger",                     club: "TSV Bernhausen",             pais: "GER" },
  { categoria: "Youth Ladies", dorsal: 10, nombre: "Tvisha Bajaj",                           club: "AIRSS",                      pais: "IND" },
  { categoria: "Youth Ladies", dorsal: 11, nombre: "Valentina Wutte",                        club: "SC-Highlanders",             pais: "AUT" },

  // Youth Men
  { categoria: "Youth Men", dorsal: 1,  nombre: "Alberto Bragioto",      club: "Pattinatori Spinea",            pais: "ITA" },
  { categoria: "Youth Men", dorsal: 2,  nombre: "Damien Le Sabazec",     club: "USM Villeparisis",              pais: "FRA" },
  { categoria: "Youth Men", dorsal: 3,  nombre: "Dilan Ulcuango",        club: "Ecuador Mitad del Mundo",       pais: "ECU" },
  { categoria: "Youth Men", dorsal: 4,  nombre: "Jorge Esteban Arévalo", club: "Gabriela Cavalieri",            pais: "ECU" },
  { categoria: "Youth Men", dorsal: 5,  nombre: "Kafi Anjaba Malkan",    club: "DKI Jakarta",                   pais: "INA" },
  { categoria: "Youth Men", dorsal: 6,  nombre: "Kirby Barker",          club: "Wisbech Inline Speed Skating",  pais: "GBR" },
  { categoria: "Youth Men", dorsal: 7,  nombre: "Mikuláš Rybář",         club: "LUIGINO.cz",                    pais: "CZE" },

  // Juniors Ladies
  { categoria: "Juniors Ladies", dorsal: 1, nombre: "Eleonora Lucca", club: "ASD La Vangadina Mena", pais: "ITA" },
  { categoria: "Juniors Ladies", dorsal: 2, nombre: "Marley Geske",   club: "TCC / Xtreme Speed",    pais: "USA" },
  { categoria: "Juniors Ladies", dorsal: 3, nombre: "Iris Chen",      club: "TCC / PAC West",        pais: "USA" },
  { categoria: "Juniors Ladies", dorsal: 4, nombre: "Frieda Bielicki", club: "MANAO - FR Skates",    pais: "GER" },
  { categoria: "Juniors Ladies", dorsal: 5, nombre: "Anna Berczelly", club: "STU-Eisenstadt",        pais: "AUT" },

  // Juniors Men
  { categoria: "Juniors Men", dorsal: 1, nombre: "Axel Moore",         club: "TCC / California Speed",        pais: "USA" },
  { categoria: "Juniors Men", dorsal: 2, nombre: "Jose David Martinez",club: "ICPT WORD TEAM",                pais: "VEN" },
  { categoria: "Juniors Men", dorsal: 3, nombre: "Lenn Kusters",       club: "RSC Tienen",                    pais: "BEL" },
  { categoria: "Juniors Men", dorsal: 4, nombre: "Matteo Ponziani",    club: "Csen Roma Pattinaggio",         pais: "ITA" },
  { categoria: "Juniors Men", dorsal: 5, nombre: "Paul Lenglin",       club: "RSTC",                          pais: "FRA" },
  { categoria: "Juniors Men", dorsal: 6, nombre: "Taylor Barker",      club: "Wisbech Inline Speed Skating",  pais: "GBR" },
  { categoria: "Juniors Men", dorsal: 7, nombre: "Andrea Giolo",       club: "A.S.D. Pattinatori Spinea",    pais: "ITA" },

  // Seniors Ladies
  { categoria: "Seniors Ladies", dorsal: 1,  nombre: "Bart Swings",          club: "Powerslide Vesmaco World Team", pais: "BEL" }, // placeholder
  { categoria: "Seniors Ladies", dorsal: 2,  nombre: "Fran Vanhoutte",       club: "Powerslide Vesmaco World Team", pais: "BEL" },
  { categoria: "Seniors Ladies", dorsal: 3,  nombre: "Jorun Geerts",         club: "DOUBLEff World Inline Team",    pais: "BEL" },
  { categoria: "Seniors Ladies", dorsal: 4,  nombre: "Lianne van Loon",      club: "Powerslide Vesmaco World Team", pais: "NED" },
  { categoria: "Seniors Ladies", dorsal: 5,  nombre: "Jessica Rodrigues",    club: "CDR Prazeres",                  pais: "POR" },
  { categoria: "Seniors Ladies", dorsal: 6,  nombre: "Keily Delgado",        club: "Powerslide Vesmaco World Team", pais: "COL" },
  { categoria: "Seniors Ladies", dorsal: 7,  nombre: "Corinne Stoddard",     club: "arena geisingen Ka-Li",         pais: "USA" },
  { categoria: "Seniors Ladies", dorsal: 8,  nombre: "Maiwenn Julou",        club: "Powerslide Vesmaco World Team", pais: "FRA" },
  { categoria: "Seniors Ladies", dorsal: 9,  nombre: "Anabel Pesantez",      club: "Flash Wheels",                  pais: "ECU" },
  { categoria: "Seniors Ladies", dorsal: 10, nombre: "Cassandra Gerdin",     club: "TCC / Piedmont",                pais: "USA" },

  // Seniors Men
  { categoria: "Seniors Men", dorsal: 1,  nombre: "Bart Swings",            club: "Powerslide Vesmaco World Team", pais: "BEL" },
  { categoria: "Seniors Men", dorsal: 2,  nombre: "Germain Deschamps",      club: "Powerslide Vesmaco World Team", pais: "FRA" },
  { categoria: "Seniors Men", dorsal: 3,  nombre: "Arthur Lebeaupin",       club: "Bont World Team",               pais: "FRA" },
  { categoria: "Seniors Men", dorsal: 4,  nombre: "Daniel Uribe",           club: "TCC / Junk Wheels",             pais: "USA" },
  { categoria: "Seniors Men", dorsal: 5,  nombre: "Brecht Lippens",         club: "DOUBLEff",                      pais: "BEL" },
  { categoria: "Seniors Men", dorsal: 6,  nombre: "Jason Suttels",          club: "Powerslide Vesmaco World Team", pais: "BEL" },
  { categoria: "Seniors Men", dorsal: 7,  nombre: "Daan Soetaerts",         club: "Roll & Skate Leuven",           pais: "BEL" },
  { categoria: "Seniors Men", dorsal: 8,  nombre: "Hayden Groves",          club: "TCC / SS2 Wolverines",          pais: "USA" },
  { categoria: "Seniors Men", dorsal: 9,  nombre: "Chase Morpeth",          club: "Ka-Li Skate Team",              pais: "NZL" },
  { categoria: "Seniors Men", dorsal: 10, nombre: "Borja Martínez Corzo",   club: "CDT",                           pais: "ESP" },
  { categoria: "Seniors Men", dorsal: 11, nombre: "Camilo Acosta",          club: "arena geisingen Ka-Li",         pais: "GER" },
  { categoria: "Seniors Men", dorsal: 12, nombre: "Flavio Gross",           club: "Ka-Li Skate Team",              pais: "SUI" },

  // Cadets Ladies
  { categoria: "Cadets Ladies", dorsal: 1,  nombre: "Alexandra Pilat",         club: "arena geisingen InlineSport", pais: "GER" },
  { categoria: "Cadets Ladies", dorsal: 2,  nombre: "Ambra Boldi",             club: "Piace Skaters",               pais: "ITA" },
  { categoria: "Cadets Ladies", dorsal: 3,  nombre: "Amélie Gurk",             club: "arena geisingen InlineSport", pais: "GER" },
  { categoria: "Cadets Ladies", dorsal: 4,  nombre: "Aurora Tagliabue",        club: "ASD BRIANZA INLINE",          pais: "ITA" },
  { categoria: "Cadets Ladies", dorsal: 5,  nombre: "Aylén Fernández Santibáñez", club: "Powerslide",              pais: "CHI" },

  // Cadets Men
  { categoria: "Cadets Men", dorsal: 1,  nombre: "Ádám Bira",               club: "BudaSkate",                    pais: "HUN" },
  { categoria: "Cadets Men", dorsal: 2,  nombre: "Adrián Astudillo",        club: "Club Gabriela Cavalieri",      pais: "ECU" },
  { categoria: "Cadets Men", dorsal: 3,  nombre: "Alessandro Enea Omegna", club: "A.S.D. ANPINLINE",             pais: "ITA" },
  { categoria: "Cadets Men", dorsal: 4,  nombre: "Anurag Paul",             club: "NL Racing",                    pais: "IND" },
  { categoria: "Cadets Men", dorsal: 5,  nombre: "Ayush Nandavadekar",      club: "TSuGV Großbettlingen",         pais: "GER" },
];

/* ──────────────────────────────────────────────
   FLAG EMOJI HELPER
   Convierte código ISO-2 a bandera emoji
────────────────────────────────────────────── */
function countryFlag(isoCode) {
  if (!isoCode || isoCode.length !== 3) {
    // Try with 2-letter fallback mapping
    const map3to2 = {
      ESP: 'ES', FRA: 'FR', ITA: 'IT', GER: 'DE', BEL: 'BE',
      NED: 'NL', USA: 'US', COL: 'CO', VEN: 'VE', ECU: 'EC',
      CHI: 'CL', ARG: 'AR', MEX: 'MX', POR: 'PT', GBR: 'GB',
      AUT: 'AT', SUI: 'CH', CZE: 'CZ', POL: 'PL', HUN: 'HU',
      IND: 'IN', KOR: 'KR', TPE: 'TW', NZL: 'NZ', AUS: 'AU',
      INA: 'ID', DEN: 'DK', NOR: 'NO', GUA: 'GT', ESA: 'SV',
      PAR: 'PY', NOR: 'NO', MAS: 'MY', IRI: 'IR', KEN: 'KE',
      ALG: 'DZ', JAM: 'JM', SVK: 'SK', ESA: 'SV'
    };
    const iso2 = map3to2[isoCode] || isoCode;
    if (iso2 && iso2.length === 2) {
      return iso2.toUpperCase().replace(/./g, c =>
        String.fromCodePoint(c.charCodeAt(0) + 127397)
      );
    }
    return '';
  }
  return '';
}

/* Overloaded flag helper that handles 3-letter codes */
function getFlag(iso3) {
  const map = {
    ESP: 'ES', FRA: 'FR', ITA: 'IT', GER: 'DE', BEL: 'BE',
    NED: 'NL', USA: 'US', COL: 'CO', VEN: 'VE', ECU: 'EC',
    CHI: 'CL', ARG: 'AR', MEX: 'MX', POR: 'PT', GBR: 'GB',
    AUT: 'AT', SUI: 'CH', CZE: 'CZ', POL: 'PL', HUN: 'HU',
    IND: 'IN', KOR: 'KR', TPE: 'TW', NZL: 'NZ', AUS: 'AU',
    INA: 'ID', DEN: 'DK', NOR: 'NO', GUA: 'GT', ESA: 'SV',
    PAR: 'PY', MAS: 'MY', IRI: 'IR', KEN: 'KE', ALG: 'DZ',
    JAM: 'JM', SVK: 'SK', SWE: 'SE', RUS: 'RU', JPN: 'JP',
    CHN: 'CN', BRA: 'BR', CAN: 'CA', RSA: 'ZA', UKR: 'UA',
    PER: 'PE', URU: 'UY', BOL: 'BO', CRC: 'CR', PAN: 'PA',
    HON: 'HN', NCA: 'NI', CUB: 'CU', DOM: 'DO', PUR: 'PR',
  };
  const iso2 = map[iso3] || (iso3.length === 2 ? iso3 : null);
  if (!iso2) return '';
  return iso2.toUpperCase().replace(/./g, c =>
    String.fromCodePoint(c.charCodeAt(0) + 127397)
  );
}

/* ──────────────────────────────────────────────
   APP STATE
────────────────────────────────────────────── */
let participantsByCategory = {}; // { "Youth Ladies": [...], ... }
let currentCategory = '';

/* ──────────────────────────────────────────────
   DOM REFERENCES
────────────────────────────────────────────── */
const jsonInput      = document.getElementById('jsonInput');
const btnLoadDemo    = document.getElementById('btnLoadDemo');
const btnParseJSON   = document.getElementById('btnParseJSON');
const loadStatus     = document.getElementById('loadStatus');
const selectCategory = document.getElementById('selectCategory');
const eventNameInput = document.getElementById('eventName');
const btnGenerate    = document.getElementById('btnGenerate');
const btnDownload    = document.getElementById('btnDownload');

const posInputs   = [1,2,3,4,5].map(n => document.getElementById(`pos${n}`));
const previews    = [1,2,3,4,5].map(n => document.getElementById(`preview${n}`));

const cardRanking  = document.getElementById('cardRanking');
const cardCategory = document.getElementById('cardCategory');
const cardEvent    = document.getElementById('cardEvent');
const rankingCard  = document.getElementById('rankingCard');

/* ──────────────────────────────────────────────
   POSITION DECORATORS
────────────────────────────────────────────── */
const POSITIONS = [
  { icon: '🥇', label: '1º', dim: false },
  { icon: '🥈', label: '2º', dim: false },
  { icon: '🥉', label: '3º', dim: false },
  { icon: '4º',  label: '4º', dim: true  },
  { icon: '5º',  label: '5º', dim: true  },
];

/* ──────────────────────────────────────────────
   LOAD DEMO DATA
────────────────────────────────────────────── */
btnLoadDemo.addEventListener('click', () => {
  jsonInput.value = JSON.stringify(DEMO_JSON, null, 2);
  parseJSON();
});

/* ──────────────────────────────────────────────
   PARSE JSON
────────────────────────────────────────────── */
btnParseJSON.addEventListener('click', parseJSON);

function parseJSON() {
  const raw = jsonInput.value.trim();
  if (!raw) {
    showStatus('El campo JSON está vacío.', true);
    return;
  }

  let data;
  try {
    data = JSON.parse(raw);
  } catch (e) {
    showStatus('❌ JSON inválido: ' + e.message, true);
    return;
  }

  if (!Array.isArray(data) || data.length === 0) {
    showStatus('❌ El JSON debe ser un array de participantes.', true);
    return;
  }

  // Group by category
  participantsByCategory = {};
  data.forEach(p => {
    if (!p.categoria) return;
    if (!participantsByCategory[p.categoria]) {
      participantsByCategory[p.categoria] = [];
    }
    participantsByCategory[p.categoria].push(p);
  });

  const cats = Object.keys(participantsByCategory);
  if (cats.length === 0) {
    showStatus('❌ No se encontraron categorías en el JSON.', true);
    return;
  }

  // Populate category selector
  selectCategory.innerHTML = '<option value="">— Selecciona categoría —</option>';
  cats.forEach(cat => {
    const opt = document.createElement('option');
    opt.value = cat;
    opt.textContent = `${cat} (${participantsByCategory[cat].length} patinadores)`;
    selectCategory.appendChild(opt);
  });

  selectCategory.disabled = false;

  showStatus(`✓ ${data.length} participantes en ${cats.length} categorías cargados.`, false);
}

/* ──────────────────────────────────────────────
   CATEGORY CHANGE
────────────────────────────────────────────── */
selectCategory.addEventListener('change', () => {
  currentCategory = selectCategory.value;

  // Enable/disable pos inputs
  const hasCategory = !!currentCategory;
  posInputs.forEach(inp => inp.disabled = !hasCategory);
  btnGenerate.disabled = !hasCategory;

  // Clear inputs and previews
  posInputs.forEach((inp, i) => {
    inp.value = '';
    clearPreview(i);
  });

  // Update card category title
  if (hasCategory) {
    cardCategory.textContent = `TOP 5 — ${currentCategory.toUpperCase()}`;
    resetCardRows();
  }
});

/* ──────────────────────────────────────────────
   LIVE SEARCH (while typing in position inputs)
────────────────────────────────────────────── */
posInputs.forEach((inp, idx) => {
  inp.addEventListener('input', () => {
    const found = findParticipant(inp.value, currentCategory);
    if (found) {
      showPreview(idx, found);
    } else {
      clearPreview(idx);
      if (inp.value.trim()) {
        previews[idx].textContent = '? No encontrado';
        previews[idx].className = 'rank-preview error';
      }
    }
  });
});

/* ──────────────────────────────────────────────
   FIND PARTICIPANT
   Busca por dorsal (número) o por nombre parcial
────────────────────────────────────────────── */
function findParticipant(query, category) {
  const participants = participantsByCategory[category];
  if (!participants) return null;

  const q = query.trim().toLowerCase();
  if (!q) return null;

  // Try dorsal first (number match)
  const dorsalNum = parseInt(q, 10);
  if (!isNaN(dorsalNum)) {
    const byDorsal = participants.find(p => p.dorsal === dorsalNum);
    if (byDorsal) return byDorsal;
  }

  // Try name match (partial, case-insensitive)
  const byName = participants.find(p =>
    p.nombre.toLowerCase().includes(q)
  );
  return byName || null;
}

/* ──────────────────────────────────────────────
   PREVIEW HELPERS
────────────────────────────────────────────── */
function showPreview(idx, participant) {
  const flag = getFlag(participant.pais);
  previews[idx].textContent = `${flag} ${participant.nombre} · ${participant.club}`;
  previews[idx].className = 'rank-preview';
}

function clearPreview(idx) {
  previews[idx].textContent = '';
  previews[idx].className = 'rank-preview';
}

/* ──────────────────────────────────────────────
   STATUS MESSAGE
────────────────────────────────────────────── */
function showStatus(msg, isError) {
  loadStatus.textContent = msg;
  loadStatus.className = 'status-msg' + (isError ? ' error' : '');
}

/* ──────────────────────────────────────────────
   GENERATE RANKING CARD
────────────────────────────────────────────── */
btnGenerate.addEventListener('click', generateCard);

function generateCard() {
  if (!currentCategory) return;

  // Collect the 5 positions
  const results = posInputs.map((inp, i) => {
    const found = findParticipant(inp.value, currentCategory);
    return found || null;
  });

  // Check at least 1 is filled
  if (results.every(r => r === null)) {
    showStatus('⚠ Introduce al menos un participante.', true);
    return;
  }

  // Update card event label
  cardEvent.textContent = eventNameInput.value || 'Arena Geisingen International 2026';

  // Update card title
  cardCategory.textContent = `TOP 5 — ${currentCategory.toUpperCase()}`;

  // Render rows
  renderCardRows(results);

  // Show download button
  btnDownload.style.display = 'inline-flex';

  showStatus('✓ Clasificación generada.', false);
}

/* ──────────────────────────────────────────────
   RENDER CARD ROWS
────────────────────────────────────────────── */
function renderCardRows(results) {
  cardRanking.innerHTML = '';

  results.forEach((participant, idx) => {
    const pos = POSITIONS[idx];
    const row = document.createElement('div');
    row.className = `card-row animate-in${pos.dim ? ' cr-dim' : ''}`;

    // Position emoji / label
    const posEl = document.createElement('span');
    posEl.className = 'cr-pos' + (pos.dim ? ' cr-num' : '');
    posEl.textContent = pos.icon;

    // Info block
    const infoEl = document.createElement('span');
    infoEl.className = 'cr-info';

    const nameEl = document.createElement('span');
    nameEl.className = 'cr-name';

    const metaEl = document.createElement('span');
    metaEl.className = 'cr-meta';

    if (participant) {
      const flag = getFlag(participant.pais);
      nameEl.textContent = participant.nombre;
      metaEl.innerHTML = `<span class="cr-flag">${flag}</span>${participant.club} · ${participant.pais}`;
    } else {
      nameEl.textContent = '—';
      row.style.opacity = '0.18';
    }

    infoEl.appendChild(nameEl);
    if (participant) infoEl.appendChild(metaEl);

    row.appendChild(posEl);
    row.appendChild(infoEl);

    cardRanking.appendChild(row);
  });
}

/* ──────────────────────────────────────────────
   RESET CARD TO PLACEHOLDER STATE
────────────────────────────────────────────── */
function resetCardRows() {
  cardRanking.innerHTML = '';
  POSITIONS.forEach(pos => {
    const row = document.createElement('div');
    row.className = `card-row placeholder-row${pos.dim ? ' cr-dim' : ''}`;

    const posEl = document.createElement('span');
    posEl.className = 'cr-pos' + (pos.dim ? ' cr-num' : '');
    posEl.textContent = pos.icon;

    const infoEl = document.createElement('span');
    infoEl.className = 'cr-info';
    const nameEl = document.createElement('span');
    nameEl.className = 'cr-name';
    nameEl.textContent = '—';
    infoEl.appendChild(nameEl);

    row.appendChild(posEl);
    row.appendChild(infoEl);
    cardRanking.appendChild(row);
  });
}

/* ──────────────────────────────────────────────
   DOWNLOAD PNG (using html2canvas)
────────────────────────────────────────────── */
btnDownload.addEventListener('click', downloadCard);

async function downloadCard() {
  btnDownload.disabled = true;
  btnDownload.textContent = '⏳ Generando...';

  try {
    // Temporarily force the card to its defined pixel size for export
    const card = rankingCard;
    const originalWidth  = card.style.width;
    const originalHeight = card.style.height;

    card.style.width  = '540px';
    card.style.height = '540px';

    const canvas = await html2canvas(card, {
      width:       540,
      height:      540,
      scale:       2,           // retina quality
      useCORS:     true,
      backgroundColor: null,
      logging:     false,
    });

    // Restore
    card.style.width  = originalWidth;
    card.style.height = originalHeight;

    // Build filename
    const catSlug = currentCategory.toLowerCase().replace(/\s+/g, '-');
    const dateStr = new Date().toISOString().slice(0,10);
    const filename = `rollerzone-top5-${catSlug}-${dateStr}.png`;

    // Trigger download
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();

    showStatus(`✓ Imagen descargada: ${filename}`, false);

  } catch (err) {
    showStatus('❌ Error al generar la imagen: ' + err.message, true);
    console.error(err);
  } finally {
    btnDownload.disabled = false;
    btnDownload.textContent = '↓ Descargar PNG';
  }
}

/* ──────────────────────────────────────────────
   EVENT NAME LIVE UPDATE
────────────────────────────────────────────── */
eventNameInput.addEventListener('input', () => {
  cardEvent.textContent = eventNameInput.value || 'Arena Geisingen International 2026';
});

/* ──────────────────────────────────────────────
   INIT — Auto-load demo on page load
────────────────────────────────────────────── */
(function init() {
  // Pre-populate textarea with demo data hint
  jsonInput.placeholder =
    'Pega aquí un array JSON de participantes.\n' +
    'Cada objeto debe tener: categoria, dorsal, nombre, club, pais\n\n' +
    'Pulsa "Cargar demo" para ver un ejemplo con datos reales\n' +
    'del Arena Geisingen International 2026.';

  // Keep download button hidden until generation
  btnDownload.style.display = 'none';

  console.log('⚡ Rollerzone Noticias v1.0 — listo.');
})();
