/* about.html : 접는 글을 스르륵 열고 닫기 */
document.querySelectorAll('.about-project').forEach(function (d) {
  var sum = d.querySelector('summary');
  var box = d.querySelector('.about-members');
  var anim = null;
  var DUR = 380, EASE = 'cubic-bezier(.22,.61,.36,1)';

  function finish() { box.style.overflow = ''; anim = null; }

  sum.addEventListener('click', function (e) {
    e.preventDefault();
    if (anim) anim.cancel();
    box.style.overflow = 'hidden';
    if (!d.open) {
      d.open = true;
      d.classList.remove('closing');
      var h = box.scrollHeight;
      anim = box.animate({ height: ['0px', h + 'px'], opacity: [0, 1] }, { duration: DUR, easing: EASE });
      anim.onfinish = finish;
      anim.oncancel = finish;
    } else {
      d.classList.add('closing');
      var h0 = box.offsetHeight;
      anim = box.animate({ height: [h0 + 'px', '0px'], opacity: [1, 0] }, { duration: DUR, easing: EASE });
      anim.onfinish = function () { d.open = false; d.classList.remove('closing'); finish(); };
      anim.oncancel = finish;
    }
  });
});
