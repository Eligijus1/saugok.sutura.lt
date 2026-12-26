/* saugok.sutura.lt kainų skaičiuoklė.
   Kainos imamos iš HTML (formos data-p1, data-p2), kad keičiant kainą užtektų pakeisti HTML.
   Be šio skripto forma lieka paslėpta (atributas hidden). */

(function () {
  'use strict';

  var form = document.querySelector('.calc');
  if (!form) {
    return;
  }

  var p1 = Number(form.getAttribute('data-p1'));
  var p2 = Number(form.getAttribute('data-p2'));
  var cur = form.getAttribute('data-cur') || '{n} €';
  var n1 = form.querySelector('[name="n1"]');
  var n2 = form.querySelector('[name="n2"]');
  var months = form.querySelector('[name="months"]');
  var outMonth = form.querySelector('[data-out="month"]');
  var outTotal = form.querySelector('[data-out="total"]');

  function value(input) {
    var v = parseInt(input.value, 10);
    var min = Number(input.min);
    var max = Number(input.max);
    if (isNaN(v)) {
      v = min;
    }
    return Math.min(max, Math.max(min, v));
  }

  function money(n) {
    return cur.replace('{n}', String(n));
  }

  function update() {
    var perMonth = value(n1) * p1 + value(n2) * p2;
    outMonth.textContent = money(perMonth);
    outTotal.textContent = money(perMonth * value(months));
  }

  form.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-step]');
    if (!b) {
      return;
    }
    var input = b.parentNode.querySelector('input');
    input.value = value(input) + Number(b.getAttribute('data-step'));
    input.value = value(input);
    update();
  });

  form.addEventListener('input', update);

  // Išėjus iš laukelio sutvarkoma reikšmė (tuščia, per didelė ar neigiama).
  form.addEventListener('change', function (e) {
    if (e.target.tagName === 'INPUT') {
      e.target.value = value(e.target);
      update();
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
  });

  form.hidden = false;
  update();
})();
