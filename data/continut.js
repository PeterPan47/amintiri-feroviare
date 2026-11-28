/* ===================================================================
   AICI MODIFICI CONȚINUTUL PAGINII. Deschide fișierul cu Notepad / VS Code.
   Respectă ghilimelele "..." și virgulele , dintre elemente.
   =================================================================== */
window.SITE = {

  /* ---------- CONTACT (lasă "" dacă nu vrei să apară) ---------- */
  contact: {
    email: "info@amintiriferoviare.com",
    telefon: "0767613262",
    adresa: "Str. Erou Slt. Olaru Cristian, Nr.34, Barlad, Romania, 731076"
  },

  /* ---------- CATALOGUL ---------- */
  catalog: {
    titlu: "Catalogul 2026",
    text: "Catalogul oficial în format PDF, cu toate modelele, referințele și noutățile anului.",
    coperta: "assets/img/catalog-2026.jpg",
    /* Dacă pui PDF-ul în folderul catalog/, scrie: "catalog/catalog-2026.pdf" */
    pdf: "https://www.amintiriferoviare.com/media/catalog.pdf"
  },

  /* ---------- ULTIMELE APARIȚII ----------
     Primul din listă apare mare. Pentru o apariție nouă: copiază un bloc
     { ... }, pune-l PRIMUL în listă și schimbă datele.
     nem: coduri disponibile -> "651" "652" "658" "dcc" "dc" "lumini" "sunet"
          (orice alt text apare ca etichetă simplă)
     Șablon de copiat:
       {
         eticheta: "Noutate 2026",
         titlu: "Titlul modelului",
         ref: "00000",
         epoca: "Epoca VI",
         scara: "H0 1:87",
         descriere: "Descriere scurtă.",
         poza: "assets/img/numele-pozei.jpg",
         nem: ["652", "lumini"],
         link: "https://...",
         buton: "Cumpără la Craftandhobby"
       },
  */
  aparitii: [
    {
      eticheta: "Noutate 2026",
      titlu: "CFR Călători – Locomotivă electrică TransMontana „Regele Carol”",
      ref: "10208 / 19208",
      epoca: "Epoca VI",
      scara: "H0 1:87",
      descriere: "Locomotivă electrică TransMontana în noua identitate vizuală CFR Călători, cu portretul regelui Carol pe flancuri și sigla PNRR. Detalii fine, pantograf și decoruri imprimate.",
      poza: "assets/img/10208.jpg",
      /* ATENȚIE: simbolurile de mai jos sunt un EXEMPLU – verifică-le în catalog */
      nem: ["652", "lumini"],
      /* ATENȚIE: verifică linkul – se termină în ...10202, modelul este 10208 / 19208 */
      link: "https://www.craftandhobby.ro/en/shop/pc/514/514/amintiri-feroviare-10202/",
      buton: "Cumpără la Craftandhobby"
    }
  ],

  /* ---------- ANUNȚURI ȘI COMUNICATE ----------
     Cele mai noi primele. Șablon de copiat:
       {
         data: "12 martie 2026",
         titlu: "Titlul anunțului",
         text: "Textul anunțului.",
         link: "https://...",          (opțional)
         buton: "Citește mai mult"      (opțional)
       },
  */
  anunturi: [
    {
      data: "2026",
      titlu: "Catalogul Amintiri Feroviare 2026",
      text: "Noul catalog H0 este disponibil în format PDF.",
      link: "https://www.amintiriferoviare.com/media/catalog.pdf",
      buton: "Deschide catalogul"
    }
  ]
};
