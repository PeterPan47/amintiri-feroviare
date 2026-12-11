# Amintiri Feroviare — Ghid rapid

Acest ghid explică pe înțelesul tuturor cum să obții o copie a site-ului, să-l deschizi și ce trebuie verificat înainte de a publica modificări.

## Pe scurt

- Site-ul are interfață statică: **nu necesită `npm` sau compilare**. Administrarea online folosește opțional Supabase pentru autentificare și salvarea catalogului.
- Pagina principală este `index.html`.
- Produsele pot fi gestionate din modul ADMIN după configurarea Supabase; datele inițiale sunt în `window.SITE` din `index.html`.
- Păstrează alături de pagină folderele `assets/` și `catalog/`; conțin imaginile și fișierele PDF folosite de site.

## 1. Obține o copie a proiectului

Ai nevoie de acces la depozitul GitHub al proiectului. Cere responsabilului tehnic adresa depozitului; în acest README nu este trecută o adresă, deoarece trebuie folosită adresa oficială a organizației.

### Varianta recomandată: GitHub Desktop

1. Instalează și deschide GitHub Desktop.
2. Alege **File → Clone repository…**.
3. Deschide fila **URL**, lipește adresa oficială a depozitului și selectează folderul în care vrei să salvezi proiectul.
4. Apasă **Clone**.
5. După clonare, apasă **Show in Finder** pentru a deschide folderul local.

### Varianta din Terminal (macOS)

Înlocuiește adresa exemplificativă cu URL-ul real copiat din GitHub, din butonul **Code → HTTPS**:

```bash
git clone https://github.com/ORGANIZATIE/REPO.git
cd REPO
open index.html
```

Dacă proiectul este deja clonat, nu repeta `git clone`. Deschide folderul proiectului și continuă cu pasul următor.

## 2. Deschide și pornește site-ul

**Cea mai simplă metodă pe macOS:** în Finder, deschide folderul proiectului și fă dublu-click pe `index.html`. Pagina se va deschide în browserul implicit.

Pentru a deschide din Terminal, intră în folderul proiectului și rulează:

```bash
open index.html
```

Nu există un pas separat de instalare sau pornire. După editarea și salvarea fișierului, reîncarcă pagina în browser cu **⌘R**.

> Pentru previzualizare locală nu este necesară conexiune la internet. Fontul Barlow este preluat online; fără internet pagina folosește fontul de rezervă. Linkurile către magazine și WhatsApp necesită internet.

## 3. Ce se poate modifica

### Conținutul site-ului

Datele inițiale sunt în blocul `window.SITE` din `index.html`. După configurarea Supabase, catalogul de produse salvat acolo este folosit pe site și poate fi actualizat din modul ADMIN.

- **Produse:** din ADMIN poți adăuga, edita și elimina produse, încărca o fotografie, edita descrierile și bifa caracteristici precum AC, MTC21, NEM 362, PluX12/16, raza minimă R1–R4, Analog și Lumini în cabină. Pentru sunet, selectează varianta disponibilă sau indisponibilă. Epoca, scara și caracteristicile tehnice sunt afișate împreună; „Noutate 2026” și „Noutate 2027” sunt indicatori separați pentru sliderul de pe prima pagină.
- **Date inițiale:** în lista `modele`, fiecare obiect reprezintă un card. Proprietatea `etichete` păstrează selecția completă a caracteristicilor; dacă lipsește, etichetele existente sunt generate din `epoca`, `scara` și `nem`.
- **Descriere extinsă:** `descriere` este textul scurt de pe card. `descriereDetaliata`, dacă este prezentă ca listă de paragrafe, se afișează în pagina „Detalii”; altfel se folosește descrierea scurtă.
- **Apariții pe prima pagină:** proprietatea `eticheta` poate fi `"Noutate 2026"` sau `"Noutate 2027"` și include modelul în sliderul „Ultimele apariții”, care afișează maximum primele trei modele etichetate.
- **Contact:** emailul și adresa sunt în proprietatea `contact`.
- **Catalog și arhivă:** coperta și PDF-ul trebuie să existe la căile specificate în date și în folderul `catalog/`.

### Fotografii și fișiere

- Logo-uri și imagini generale: `assets/img/`.
- Fotografii pentru modele: `assets/img/locos/`.
- Cataloage PDF: `catalog/`.

Copiază fotografia în folderul potrivit și folosește în `index.html` calea relativă exactă, de exemplu `assets/img/locos/numele-pozei.jpg`. Pe hosting, literele mari și mici din numele fișierului pot conta.

Fotografiile încărcate prin ADMIN sunt stocate în bucket-ul public `product-images` din Supabase. Catalogul însuși este public, dar modificarea lui și încărcarea imaginilor sunt protejate de politici RLS.

### Configurarea modului ADMIN (Supabase)

1. Creează un proiect Supabase și rulează [supabase/schema.sql](./supabase/schema.sql) în **SQL Editor**.
2. În **Authentication → Users**, creează utilizatorul administrator. Dezactivează înregistrarea publică de utilizatori.
3. Marchează contul administrator în **SQL Editor**, înlocuind emailul:

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
   where email = 'admin@exemplu.ro';
   ```

4. În `index.html`, completează `window.SUPABASE_CONFIG` cu **Project URL** și cheia **publishable** (sau legacy `anon`) din setările proiectului. Aceste valori sunt folosite în browser și nu se injectează automat când legi proiectul Supabase la un branch GitHub. Nu introduce niciodată cheia secretă `service_role`/`sb_secret` în site.
5. Publică site-ul pe HTTPS și adaugă domeniul în configurația URL/CORS a proiectului Supabase. Panoul nu apare în navigația publică: administratorul îl accesează direct la `/admin`, apoi se autentifică. Cât timp sesiunea ADMIN este validă, linkul **ADMIN** apare în navigație pentru a reveni la panou. Pentru GitHub Pages, păstrează `404.html` în rădăcina site-ului; acesta încarcă pagina principală pentru ruta `/admin`, inclusiv pe un site de proiect precum `/amintiri-feroviare/admin`. Pentru Apache sau Netlify, folosește regulile de rewrite din `.htaccess` sau `_redirects`. Reautentifică utilizatorul după schimbarea rolului.

Ruta `/admin` nu este un secret și poate fi accesată de oricine; contul și politicile RLS din Supabase sunt cele care protejează operațiile de administrare. Site-ul poate fi previzualizat fără configurare, dar autentificarea, salvarea comună și încărcarea fotografiilor nu sunt disponibile până când proiectul Supabase nu este configurat. Catalogul este public pentru citire; drepturile de scriere sunt verificate de RLS în baza de date, nu doar ascunse în interfață.

### Aspectul paginii

Stilurile, codul de afișare și configurarea Supabase sunt incluse direct în `index.html`. Fișierele `assets/css/style.css` și `assets/js/main.js` nu sunt încărcate de pagina curentă; modificările făcute doar în aceste fișiere nu schimbă site-ul.

## 4. Verificări înainte de publicare

După orice modificare, reîncarcă `index.html` și verifică:

1. Pagina Acasă, sliderul și descrierile modelelor.
2. Pagina „Produse”, categoriile din meniu și fotografiile.
3. Pagina „Arhivă” și deschiderea cataloagelor PDF.
4. Linkurile de cumpărare și datele de contact.
5. Afișarea pe un ecran de telefon, dacă este posibil.
6. După configurarea Supabase: conectarea unui cont ADMIN, adăugarea/editarea/ștergerea unui produs și afișarea modificărilor după reîncărcare.

Dacă o imagine nu apare, verifică numele și calea fișierului, inclusiv extensia `.jpg`/`.png` și literele mari sau mici.

## 5. Publicare și păstrarea unei copii sigure

Înainte de modificări, păstrează o copie a versiunii aprobate. Pentru publicare, se încarcă **întregul conținut al proiectului**, nu doar `index.html`, astfel încât paginile să găsească imaginile și PDF-urile.

Publicarea pe hosting sau pe domeniul oficial ar trebui făcută de persoana responsabilă de site. Recomandat:

1. Verifică modificările local.
2. Publică mai întâi într-un mediu de test, dacă este disponibil.
3. Confirmă că linkurile, imaginile și PDF-urile funcționează online.
4. Publică pe domeniul principal după aprobare.

## Structura relevantă

```text
index.html                 Pagina principală și configurarea folosită de ea
assets/img/                Logo-uri și imagini
assets/img/locos/          Fotografii cu locomotive
catalog/                   Cataloage PDF
supabase/schema.sql        Tabelele și politicile RLS pentru administrare
README.md                  Acest ghid
```
