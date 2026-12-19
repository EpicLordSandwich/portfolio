(function(){var f=document.getElementById("cf");if(!f)return;var s=document.getElementById("contact"),L=JSON.parse(s.dataset.l);
f.addEventListener("submit",function(e){e.preventDefault();if(!f.reportValidity())return;
var d=new FormData(f),body=L[0]+": "+d.get("n")+"\n"+L[1]+": "+d.get("e")+"\n"+L[2]+": "+d.get("t")+"\n\n"+d.get("m"),
a=document.createElement("a");a.href="mailto:hello@kreativnemedia.sk?subject="+encodeURIComponent(s.dataset.subj+": "+d.get("t")+" ("+d.get("n")+")")+"&body="+encodeURIComponent(body);document.body.appendChild(a);a.click();a.remove();
document.getElementById("st").textContent=s.dataset.open})})();
