(function(){
  // Search box above long lists (coffee symbols, dreams).
  var boxes = document.querySelectorAll('input[data-filter]');
  for (var b = 0; b < boxes.length; b++) (function(box){
    var list = document.getElementById(box.getAttribute('data-filter'));
    var empty = document.getElementById(box.getAttribute('data-filter') + '-empty');
    if (!list) return;
    var norm = function(t){ return (t || '').toLocaleLowerCase('tr'); };
    box.addEventListener('input', function(){
      var q = norm(box.value.trim()), shown = 0, items = list.children;
      for (var i = 0; i < items.length; i++) {
        var hit = !q || norm(items[i].textContent).indexOf(q) > -1;
        items[i].style.display = hit ? '' : 'none';
        if (hit) shown++;
      }
      if (empty) empty.style.display = shown ? 'none' : 'block';
    });
  })(boxes[b]);
})();
(function(){
  // When opened straight from disk, folder links need an explicit index.html.
  if (location.protocol !== 'file:') return;
  var links = document.querySelectorAll('a[href]');
  for (var i = 0; i < links.length; i++) {
    var h = links[i].getAttribute('href');
    if (/^[a-z]+:/i.test(h) || h.charAt(0) === '#') continue;
    var hash = '';
    var k = h.indexOf('#');
    if (k > -1) { hash = h.slice(k); h = h.slice(0, k); }
    if (h === '.' || h === '..') h += '/';
    if (h.slice(-1) === '/') links[i].setAttribute('href', h + 'index.html' + hash);
  }
})();
