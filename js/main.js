// Power Hitters — shared site behaviour

// ---------- SUPABASE ----------
var SUPABASE_URL = 'https://icebgysininolvjbueet.supabase.co';
var SUPABASE_KEY = 'sb_publishable_h654diItHmAibeSCRd1y6w_iyLyPB-4';
var supabaseClient = null;

if (window.supabase) {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
}

document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav
  var burger = document.querySelector('.burger');
  var navlinks = document.querySelector('.navlinks');

  if (burger && navlinks) {
    burger.addEventListener('click', function () {
      navlinks.classList.toggle('open');
    });

    navlinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navlinks.classList.remove('open');
      });
    });
  }
});
