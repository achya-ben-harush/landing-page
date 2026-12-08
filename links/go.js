(function(){var s=document.currentScript,to=s.getAttribute("data-to"),p=new URLSearchParams(location.search),c=p.get("c");
if(c!==null){if(!p.get("utm_content")&&/^[A-Za-z0-9_-]{1,40}$/.test(c))p.set("utm_content",c);p.delete("c");}
var q=p.toString();if(q)to+=(to.indexOf("?")<0?"?":"&")+q;location.replace(to+location.hash);})();
