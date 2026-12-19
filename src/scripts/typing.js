(function(){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
var els=[].slice.call(document.querySelectorAll(".ty"));
els.forEach(function(el){el._t=el.textContent;el.textContent=""});
function go(el){var t=el._t,i=0;el.classList.add("typing");var iv=setInterval(function(){el.textContent=t.slice(0,++i);if(i>=t.length){clearInterval(iv);setTimeout(function(){el.classList.remove("typing")},1400)}},45)}
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){io.unobserve(x.target);go(x.target)}})},{threshold:.5});
els.forEach(function(e){io.observe(e)})})();
