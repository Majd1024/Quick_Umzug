(() => {
  'use strict';
  const german = document.documentElement.lang === 'de';
  const t = (de, en) => german ? de : en;
  const form = document.getElementById('moving-quote');
  if (!form) return;
  const fields = form.elements;
  const service = fields.namedItem('service');
  const requested = new URLSearchParams(location.search).get('leistung');
  if (requested && [...service.options].some(o => o.value === requested)) service.value = requested;
  const date = fields.namedItem('date');
  const today = new Date();
  date.min = [today.getFullYear(), String(today.getMonth()+1).padStart(2,'0'), String(today.getDate()).padStart(2,'0')].join('-');
  const get = name => fields.namedItem(name).value.trim();
  const option = name => {
    const field = fields.namedItem(name);
    return field.value ? field.selectedOptions[0].textContent : t('Noch offen','Not specified');
  };
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const extras = [...form.querySelectorAll('input[name=extra]:checked')].map(e=>e.parentElement.textContent.trim());
    const address = prefix => [
      get(prefix+'Postcode') + ' ' + get(prefix+'City'),
      t('Etage: ','Floor: ') + option(prefix+'Floor'),
      t('Aufzug: ','Lift: ') + option(prefix+'Lift')
    ].join(', ');
    const message = [
      t('Hallo QuickUmzug24, ich möchte ein unverbindliches Umzugsangebot anfragen.','Hello QuickUmzug24, I would like to request a no-obligation moving quote.'),
      '',
      t('Leistung: ','Service: ') + option('service'),
      t('Termin: ','Date: ') + (get('date') || t('Noch offen','Not specified')),
      t('Abholung: ','Pickup: ') + address('from'),
      t('Ziel: ','Destination: ') + address('to'),
      t('Umfang: ','Scope: ') + option('rooms'),
      t('Zusatzleistungen: ','Additional services: ') + (extras.join(', ') || t('Keine ausgewählt','None selected')),
      ...(get('phone') ? [t('Telefon: ','Phone: ') + get('phone')] : []),
      ...(get('notes') ? [t('Weitere Angaben: ','Other details: ') + get('notes')] : []),
      '',
      t('Vielen Dank!','Thank you!')
    ].join('\n');
    // No network call or submission before the visitor explicitly opens WhatsApp.
    // The visitor must then send the message in WhatsApp themselves.
    location.assign('https://wa.me/4917657990309?text=' + encodeURIComponent(message));
  });
  form.hidden = false;
})();
