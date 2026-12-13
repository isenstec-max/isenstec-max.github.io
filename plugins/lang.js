(function () {
  var saved = null;
  try { saved = localStorage.getItem('isenstec-lang'); } catch (e) {}
  var lang = saved || ((navigator.language || 'en').toLowerCase().indexOf('sk') === 0 ? 'sk' : 'en');
  function set(l) {
    lang = l;
    document.body.className = l;
    document.documentElement.lang = l;
    var b = document.querySelectorAll('.lang button');
    for (var i = 0; i < b.length; i++) b[i].className = b[i].getAttribute('data-set') === l ? 'on' : '';
    try { localStorage.setItem('isenstec-lang', l); } catch (e) {}
  }
  document.addEventListener('DOMContentLoaded', function () {
    var b = document.querySelectorAll('.lang button');
    for (var i = 0; i < b.length; i++) b[i].addEventListener('click', function () { set(this.getAttribute('data-set')); });
    set(lang);
  });
})();
