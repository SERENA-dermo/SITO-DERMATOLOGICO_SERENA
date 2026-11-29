/*
  CONTATTI DEL SITO – modificare solo questo blocco.
  Scrivere i numeri con il prefisso internazionale, solo cifre (es. "393331234567").
  Finché un numero è vuoto (""), i relativi pulsanti restano nascosti,
  tranne in modalità anteprima (vedi sotto).
*/
const CONTATTI = {
  email: "dermatologiafederico@gmail.com",
  whatsapp: "",   // es. "393331234567"
  telefono: ""    // es. "390961123456"
};

/* true = sito in lavorazione: mostra comunque i pulsanti senza numero (non funzionanti).
   Mettere false prima della pubblicazione ufficiale. */
const MODALITA_ANTEPRIMA = true;

(function () {
  function mostra(selettore, href) {
    document.querySelectorAll(selettore).forEach(function (el) {
      if (href) { el.setAttribute("href", href); el.classList.remove("nascosto"); }
      else if (MODALITA_ANTEPRIMA) { el.setAttribute("href", "#"); el.setAttribute("title", "Numero in attivazione"); el.classList.remove("nascosto"); }
      else { el.classList.add("nascosto"); }
    });
  }
  mostra("[data-contatto='email']", CONTATTI.email ? "mailto:" + CONTATTI.email : "");
  mostra("[data-contatto='whatsapp']", CONTATTI.whatsapp ? "https://wa.me/" + CONTATTI.whatsapp : "");
  mostra("[data-contatto='telefono']", CONTATTI.telefono ? "tel:+" + CONTATTI.telefono : "");
})();
