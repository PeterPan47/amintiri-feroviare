# 🚂 Amintiri Feroviare – Prima Pagină

Site static pentru prezentarea modelelor feroviare, aparițiilor noi, anunțurilor și catalogului Amintiri Feroviare.

---

## 📖 Cum vezi pagina

Deschide fișierul **`index.html`** cu dublu-click.

✅ Nu ai nevoie de server web  
✅ Nu ai nevoie de internet  
✅ Funcționează local din orice folder

---

## 📂 Structura proiectului

```text
index.html             Structura principală a paginii
data/continut.js       Tot conținutul editabil
assets/css/style.css   Aspect vizual (culori, dimensiuni)
assets/js/main.js      Construiește pagina din continut.js
assets/img/            Imagini și logo-uri
catalog/               Catalogul PDF
```

### Fișiere pe care le modifici în mod normal

- `data/continut.js`
- imaginile din `assets/img/`
- catalogul PDF din `catalog/`

### Fișiere care nu necesită modificări

- `index.html`
- `assets/js/main.js`

---

# 🖼️ 1. Logo și titlu

Înlocuiește fișierele din `assets/img/` păstrând **exact aceleași nume**:

| Fișier | Utilizare | Recomandare |
|----------|----------|----------|
| `logo.png` | Logo-ul din stânga sus | PNG transparent, ~300 px înălțime |
| `wordmark.png` | Textul „Amintiri Feroviare” din dreapta sus | ~900 px lățime |

> Fișierele existente sunt doar exemple temporare.

---

# 🚆 2. Adăugarea unui model nou

### Pasul 1

Pune fotografia în:

```text
assets/img/
```

Recomandări:

- format JPG
- maxim ~1600 px lățime
- sub 300 KB
- numele să fie referința produsului

Exemplu:

```text
10208.jpg
```

### Pasul 2

Deschide:

```text
data/continut.js
```

La secțiunea **ULTIMELE APARIȚII**:

1. Copiază șablonul din comentarii.
2. Lipește-l primul în lista `aparitii`.
3. Completează datele modelului.

### Pasul 3

Salvează și reîncarcă:

```text
index.html
```

în browser.

> Primul model din listă este afișat mare. Restul apar în grila de produse.

---

# 📢 3. Adăugarea unui anunț nou

Deschide:

```text
data/continut.js
```

La secțiunea **ANUNȚURI**:

1. Copiază șablonul existent.
2. Adaugă-l primul în listă.
3. Completează titlul și textul.

---

# 🔧 4. Simboluri NEM

Pentru fiecare model poți defini simboluri tehnice:

```javascript
nem: ["652", "lumini", "sunet"]
```

## Coduri recunoscute

| Cod | Semnificație |
|-------|-------------|
| 651 | NEM 651 |
| 652 | NEM 652 |
| 658 | PluX22 |
| dcc | DCC |
| dc | Curent continuu |
| lumini | Iluminare |
| sunet | Decoder cu sunet |

Orice alt text introdus va apărea ca etichetă normală.

Exemplu:

```javascript
nem: ["Next18", "lumini"]
```

> Simbolurile afișate momentan sunt orientative și trebuie verificate în catalog.

> Iconițele folosite sunt reprezentări grafice simple și **nu sunt pictogramele oficiale NEM**.

---

# 📄 5. Catalogul PDF

În prezent, butonul catalogului indică PDF-ul de pe site-ul vechi.

Pentru a folosi propriul catalog:

### Pasul 1

Copiază fișierul PDF în:

```text
catalog/
```

Exemplu:

```text
catalog/catalog-2026.pdf
```

### Pasul 2

În `continut.js` modifică:

```javascript
pdf: "catalog/catalog-2026.pdf"
```

---

# 🌐 6. Publicare

La publicare se încarcă **întregul conținut al folderului** pe hosting folosind:

- FTP
- cPanel File Manager
- alt sistem de upload pus la dispoziție de furnizorul de hosting

### Recomandări

1. Fă o copie completă a site-ului vechi.
2. Publică inițial pe un subdomeniu de test.
3. Verifică toate linkurile și imaginile.
4. Publică pe domeniul principal doar după aprobare.

---

# 📝 Note

### Font

Pagina folosește:

1. **Barlow** (dacă este instalat local)
2. fontul implicit al sistemului (fallback)

Dacă dorești folosirea garantată a fontului Barlow:

1. Descarcă fișierele `.woff2`.
2. Adaugă-le în proiect.
3. Configurează `@font-face` în:

```text
assets/css/style.css
```

### Verificare necesară

Modelul **10208** conține un link către Craftandhobby care pare să indice către:

```text
...10202
```

Verifică și corectează adresa dacă este necesar.

---

## ✅ Rezumat rapid

- Adaugi produse și anunțuri în `data/continut.js`
- Adaugi imagini în `assets/img/`
- Pui catalogul PDF în `catalog/`
- Deschizi `index.html` pentru testare locală
- Nu este necesar niciun server pentru vizualizare
