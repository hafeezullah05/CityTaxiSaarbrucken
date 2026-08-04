(function(){
  function initCalculator(){
    const distanceInput = document.getElementById('distance');
    const distanceValue = document.getElementById('distanceValue');
    const waitingInput = document.getElementById('waiting');
    const extrasInput = document.getElementById('extras');
    const dayBtn = document.getElementById('calcDayBtn');
    const nightBtn = document.getElementById('calcNightBtn');
    const result = document.getElementById('result');
    const trigger = document.getElementById('calculateFare');

    if(!distanceInput || !dayBtn || !nightBtn || !result) return;

    let hasCalculated = false;
    let activeType = 'day';

    const updateDistanceLabel = () => {
      if(distanceValue) distanceValue.textContent = `${parseFloat(distanceInput.value || '0').toFixed(1)} km`;
    };
    updateDistanceLabel();
    distanceInput.addEventListener('input', updateDistanceLabel);

    dayBtn.addEventListener('click', () => {
      activeType = 'day';
      dayBtn.classList.add('active');
      nightBtn.classList.remove('active');
      if(hasCalculated) calc();
    });
    nightBtn.addEventListener('click', () => {
      activeType = 'night';
      nightBtn.classList.add('active');
      dayBtn.classList.remove('active');
      if(hasCalculated) calc();
    });

    const calc = (dict) => {
      const dictionary = dict || window.CTS.getDict(window.CTS._lang || window.CTS.getLang('de'));
      const km = Math.max(0, parseFloat(distanceInput.value || '0'));
      const extras = Math.max(0, parseFloat(extrasInput?.value || '0'));
      const grossraum = waitingInput?.checked ? 10 : 0;
      const type = activeType;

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
      const total = base + distanceCost + extras + grossraum;

      const format = window.CTS.formatCurrency;
      const makeLine = (label, value, detail) => {
        const row = document.createElement('div');
        const strong = document.createElement('strong');
        strong.textContent = `${label}:`;
        row.appendChild(strong);
        row.append(` ${value}`);
        if(detail){
          const muted = document.createElement('span');
          muted.className = 'muted';
          muted.textContent = ` (${detail})`;
          row.appendChild(muted);
        }
        return row;
      };

      result.hidden = false;
      result.replaceChildren();
      result.appendChild(makeLine(dictionary.est_base, format(base)));
      result.appendChild(makeLine(
        dictionary.est_distance,
        format(distanceCost),
        `${km.toFixed(1)} km, ${type === 'day' ? dictionary.type_day : dictionary.type_night}`
      ));
      result.appendChild(makeLine(dictionary.est_waiting, format(grossraum), grossraum ? dictionary.grossraum_on : dictionary.grossraum_off));
      if(extras) result.appendChild(makeLine(dictionary.est_add, format(extras)));

      const separator = document.createElement('hr');
      separator.style.border = 'none';
      separator.style.borderTop = '1px solid var(--stroke)';
      separator.style.margin = '8px 0';
      result.appendChild(separator);

      const totalRow = document.createElement('div');
      totalRow.style.fontSize = '1.25rem';
      const totalStrong = document.createElement('strong');
      totalStrong.textContent = `${dictionary.est_total}:`;
      totalRow.appendChild(totalStrong);
      totalRow.append(` ${format(total)}`);
      result.appendChild(totalRow);
    };

    trigger?.addEventListener('click', () => {
      hasCalculated = true;
      calc();
    });
    window.CTS.onLangChange((lang, dict) => {
      if(hasCalculated) calc(dict);
    });
  }

  document.addEventListener('DOMContentLoaded', initCalculator);
})();
