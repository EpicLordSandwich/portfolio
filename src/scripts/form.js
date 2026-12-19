(function(){var f=document.getElementById("cf");if(!f)return;
f.addEventListener("submit",function(e){e.preventDefault();if(!f.reportValidity())return;
var d=new FormData(f),body="Meno: "+d.get("n")+"\nE-mail: "+d.get("e")+"\nTyp: "+d.get("t")+"\nRozpočet: "+d.get("b")+"\n\n"+d.get("m"),
a=document.createElement("a");a.href="mailto:hello@dvojbodka.sk?subject="+encodeURIComponent("Nový projekt: "+d.get("t")+" ("+d.get("n")+")")+"&body="+encodeURIComponent(body);document.body.appendChild(a);a.click();a.remove();
document.getElementById("st").textContent="Otváram e-mail… ak sa neotvorí, napíšte na hello@dvojbodka.sk"})})();
