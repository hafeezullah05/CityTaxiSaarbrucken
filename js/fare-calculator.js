(function(){
  function initCalculator(){
    const distanceInput = document.getElementById('distance');
    const waitingInput = document.getElementById('waiting');
    const extrasInput = document.getElementById('extras');
    const passengersInput = document.getElementById('passengers');
    const typeSelect = document.getElementById('timeType');
    const result = document.getElementById('result');
    const trigger = document.getElementById('calculateFare');

    if(!distanceInput || !typeSelect || !result) return;

    if(!distanceInput.value) distanceInput.value = '7.5';
    if(waitingInput && !waitingInput.value) waitingInput.value = '5';

    const calc = (dict) => {
      const dictionary = dict || window.CTS.getDict(window.CTS._lang || window.CTS.getLang('de'));
      const km = Math.max(0, parseFloat(distanceInput.value || '0'));
      const waitMin = Math.max(0, parseFloat(waitingInput?.value || '0'));
      const extras = Math.max(0, parseFloat(extrasInput?.value || '0'));
      const passengers = Math.max(1, parseInt(passengersInput?.value || '1', 10));
      const type = typeSelect.value || 'day';

      const base = 4.80;
      let distanceCost = 0;
      if(type === 'day'){
        if(km <= 3){ distanceCost = km * 3.10; }
        else if(km <= 10){ distanceCost = (3 * 3.10) + (km - 3) * 2.80; }
        else { distanceCost = (3 * 3.10) + (7 * 2.80) + (km - 10) * 2.60; }
      } else {
        if(km <= 3){ distanceCost = km * 3.10; }
        else { distanceCost = (3 * 3.10) + (km - 3) * 2.90; }
      }
      const waitCost = (32 / 60) * waitMin;
      const passengerSurcharge = passengers > 4 ? 10 : 0;
      const total = base + distanceCost + waitCost + extras + passengerSurcharge;

      const format = window.CTS.formatCurrency;
      const fragments = [
        `<div><strong>${dictionary.est_base}:</strong> ${format(base)}</div>`,
        `<div><strong>${dictionary.est_distance}:</strong> ${format(distanceCost)} <span class='muted'>(${km.toFixed(1)} km, ${type === 'day' ? dictionary.type_day : dictionary.type_night})</span></div>`,
        `<div><strong>${dictionary.est_waiting}:</strong> ${format(waitCost)} <span class='muted'>(${Math.round(waitMin)} ${dictionary.minutes} ${dictionary.perHour})</span></div>`
      ];
      if(extras) fragments.push(`<div><strong>${dictionary.est_add}:</strong> ${format(extras)}</div>`);
      if(passengerSurcharge) fragments.push(`<div><strong>${dictionary.pass_surcharge}:</strong> ${format(passengerSurcharge)}</div>`);
      fragments.push(`<hr style='border:none;border-top:1px solid var(--stroke);margin:8px 0'>`);
      fragments.push(`<div style='font-size:1.25rem'><strong>${dictionary.est_total}:</strong> ${format(total)}</div>`);

      result.innerHTML = fragments.join('');
    };

    trigger?.addEventListener('click', () => calc());
    window.CTS.onLangChange((lang, dict) => {
      if(typeSelect && dict.option_day && dict.option_night){
        if(typeSelect.options.length >= 2){
          typeSelect.options[0].text = dict.option_day;
          typeSelect.options[1].text = dict.option_night;
        }
      }
      calc(dict);
    });
    calc();
  }

  document.addEventListener('DOMContentLoaded', initCalculator);
})();
