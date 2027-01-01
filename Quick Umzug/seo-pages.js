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
(() => {
  'use strict';
  const form=document.getElementById('volume-calc');
  if(!form)return;
  const de=document.documentElement.lang==='de', rows=document.getElementById('volume-rows');
  const result=document.getElementById('volume-result'), summary=document.getElementById('volume-summary');
  const add=document.getElementById('volume-add');
  const initial=rows.querySelector('fieldset').cloneNode(true);
  const number=new Intl.NumberFormat(de?'de-DE':'en-GB',{minimumFractionDigits:2,maximumFractionDigits:3});
  const clear=()=>{result.textContent='';summary.value='';summary.hidden=true;};
  const refresh=()=>{
    const fields=[...rows.querySelectorAll('fieldset')];
    fields.forEach((f,i)=>{
      f.querySelector('legend').textContent=(de?'Gegenstand ':'Item ')+(i+1);
      f.querySelector('[data-remove]').hidden=fields.length===1;
    });
    add.disabled=fields.length>=80;
    clear();
  };
  add.addEventListener('click',()=>{
    if(rows.querySelectorAll('fieldset').length>=80)return;
    const field=initial.cloneNode(true);
    field.querySelectorAll('input').forEach(input=>input.value=input.name==='quantity'?'1':'');
    rows.appendChild(field);refresh();field.querySelector('input').focus();
  });
  rows.addEventListener('click',event=>{
    const button=event.target.closest('[data-remove]');
    if(button&&rows.querySelectorAll('fieldset').length>1){button.closest('fieldset').remove();refresh();}
  });
  form.addEventListener('input',clear);
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    let total=0;const lines=[];
    for(const [i,f] of [...rows.querySelectorAll('fieldset')].entries()){
      const val=n=>f.querySelector('input[name="'+n+'"]').value.trim();
      const q=Number(val('quantity')),l=Number(val('length')),w=Number(val('width')),h=Number(val('height'));
      if(![q,l,w,h].every(Number.isFinite)||!Number.isInteger(q)||q<1||q>999||[l,w,h].some(v=>v<1||v>2000))return;
      const volume=q*l*w*h/1e6;
      total+=volume;
      lines.push((val('item')||((de?'Gegenstand ':'Item ')+(i+1)))+': '+q+' × '+l+' × '+w+' × '+h+' cm = '+number.format(volume)+' m³');
    }
    const label=(de?'Geschätztes geometrisches Gesamtvolumen: ':'Estimated geometric total volume: ')+number.format(total)+' m³';
    result.textContent=label;
    summary.value=lines.join('\n')+'\n'+label;
    summary.hidden=false;
  });
  form.hidden=false;
  refresh();
})();
