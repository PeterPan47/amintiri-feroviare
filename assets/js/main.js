/* Construiește pagina din data/continut.js. De regulă NU trebuie modificat. */
(function () {
  var S = window.SITE || {};
  var PH = "assets/img/placeholder.svg";
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* Biblioteca de simboluri. Cheia = ce scrii în  nem: ["652", "lumini"]  */
  var ICON = {
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    speaker: '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
    plug: '<path d="M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0V8zM12 18v3"/>'
  };
  var NEM = {
    "651":    { t: "NEM 651",  d: "Interfață digitală cu 6 poli", i: "chip" },
    "652":    { t: "NEM 652",  d: "Interfață digitală cu 8 poli", i: "chip" },
    "658":    { t: "PluX22",   d: "Interfață PluX (NEM 658)", i: "chip" },
    "dcc":    { t: "DCC",      d: "Pregătit pentru digital DCC", i: "chip" },
    "dc":     { t: "DC",       d: "Curent continuu, 2 șine", i: "plug" },
    "lumini": { t: "Lumini",   d: "Iluminat în funcție de sensul de mers", i: "bulb" },
    "sunet":  { t: "Sunet",    d: "Cu decoder de sunet", i: "speaker" }
  };
  function badge(code) {
    var k = String(code).toLowerCase(), n = NEM[k];
    if (!n) return '<b>' + esc(code) + '</b>';           // cod necunoscut: apare ca text
    return '<b title="' + esc(n.d) + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + ICON[n.i] + '</svg>' + esc(n.t) + '</b>';
  }

  function img(src, alt) {
    return '<img src="' + esc(src || PH) + '" alt="' + esc(alt) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + PH + '\'">';
  }

  function model(m, big) {
    var meta = [m.epoca, m.scara].filter(Boolean).map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("");
    var nem = (m.nem || []).map(badge).join("");
    return '<article class="' + (big ? "feat" : "card") + '">' +
      '<div class="pic">' + img(m.poza, m.titlu) + '</div><div class="txt">' +
      (m.eticheta ? '<span class="tagnew">' + esc(m.eticheta) + '</span>' : "") +
      '<h3>' + esc(m.titlu) + '</h3>' +
      (m.ref ? '<div class="ref">Ref. ' + esc(m.ref) + '</div>' : "") +
      (m.descriere ? '<p class="desc">' + esc(m.descriere) + '</p>' : "") +
      (meta ? '<div class="meta">' + meta + '</div>' : "") +
      (nem ? '<div class="nem">' + nem + '</div>' : "") +
      (m.link ? '<a class="btn" href="' + esc(m.link) + '" target="_blank" rel="noopener">' + esc(m.buton || "Vezi modelul") + '</a>' : "") +
      '</div></article>';
  }

  /* Ultimele apariții: primul = mare, restul în grilă */
  var ap = S.aparitii || [], box = document.getElementById("aparitii-lista");
  if (box) {
    box.innerHTML = ap.length ? model(ap[0], true) +
      (ap.length > 1 ? '<div class="grid">' + ap.slice(1).map(function (m) { return model(m, false); }).join("") + '</div>' : "")
      : "<p>Nu sunt apariții de afișat.</p>";
  }

  /* Anunțuri */
  var an = S.anunturi || [], ab = document.getElementById("anunturi-lista");
  if (ab) {
    ab.innerHTML = an.length ? an.map(function (a) {
      return '<article class="anunt"><time>' + esc(a.data) + '</time><div><h3>' + esc(a.titlu) + '</h3>' +
        (a.text ? '<p>' + esc(a.text) + '</p>' : "") +
        (a.link ? '<a class="more" href="' + esc(a.link) + '"' + (/^https?:/.test(a.link) ? ' target="_blank" rel="noopener"' : "") + '>' + esc(a.buton || "Citește mai mult") + ' →</a>' : "") +
        '</div></article>';
    }).join("") : "<p>Nu sunt anunțuri.</p>";
  }

  /* Catalog */
  var c = S.catalog, cb = document.getElementById("catalog-box");
  if (c && cb) {
    cb.innerHTML = '<a href="' + esc(c.pdf) + '" target="_blank" rel="noopener">' + img(c.coperta, c.titlu) + '</a>' +
      '<div><h2>' + esc(c.titlu) + '</h2><p>' + esc(c.text) + '</p>' +
      '<a class="btn" href="' + esc(c.pdf) + '" target="_blank" rel="noopener">Deschide catalogul PDF</a></div>';
  }

  /* Contact (apare doar dacă e completat în continut.js) */
  var k = S.contact || {}, kb = document.getElementById("contact-box"), parts = [];
  if (k.email) parts.push('<div><b>E-mail</b><br><a href="mailto:' + esc(k.email) + '">' + esc(k.email) + '</a></div>');
  if (k.telefon) parts.push('<div><b>Telefon</b><br>' + esc(k.telefon) + '</div>');
  if (k.adresa) parts.push('<div><b>Adresă</b><br>' + esc(k.adresa) + '</div>');
  if (kb) kb.innerHTML = parts.join("");
})();
