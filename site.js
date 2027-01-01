{
const $=i=>document.getElementById(i);
const choix=(id,l,autre)=>{$(id).innerHTML=[...l,autre].map(t=>`<option>${t}</option>`).join('');$(id).value=autre};
choix('met',['Construction','Garage','Restauration','Coiffure et beauté','Paysagement'],'Autre domaine');
choix('bes',['Soumission juste','Facturation et collecte','Marketing automatisé','Agents IA en gestion et administration','Tenue de livres'],'Autre chose');

const COUT=58240,MIN=55000,MAX=76000;
const gagnees=[2,4,5,6,7,8,9,10,11,12,13,15,17].map(x=>COUT*(1+x/100)),perdues=[6,11,14,16,18,19,20,21,23,25,28].map(x=>COUT*(1+x/100));
const pos=v=>(v-MIN)/(MAX-MIN)*100+'%',dol=n=>Math.round(n).toLocaleString('fr-CA')+' $';
for(const [id,l] of [['won',gagnees],['lost',perdues]])$(id).innerHTML=l.map(v=>`<i style="left:${pos(v)}" title="${dol(v)}"></i>`).join('');
$('floor').style.left=pos(COUT);$('fl').style.left=`calc(13px + (100% - 26px)*${(COUT-MIN)/(MAX-MIN)})`;
const prix=()=>{const p=+$('px').value,f=p-COUT,pres=l=>l.filter(v=>Math.abs(v-p)<=2000).length,g=pres(gagnees),n=g+pres(perdues);
 const a=Math.max(MIN,p-2000),b=Math.min(MAX,p+2000);
 $('cur').style.left=pos(p);$('near').style.left=pos(a);$('near').style.width=(b-a)/(MAX-MIN)*100+'%';
 $('pv').textContent=dol(p);$('px').setAttribute('aria-valuetext',dol(p));
 $('pf').textContent=dol(Math.abs(f));
 $('pl').textContent=f<0?'de perte, même si vous gagnez':`de profit, soit ${(f/p*100).toLocaleString('fr-CA',{maximumFractionDigits:1})} % du prix`;
 $('nw').textContent=n?`${g} sur ${n}`:'Aucune';
 $('say').textContent=f<0?'Sous votre coût complet. Gagner ce contrat vous coûterait de l’argent.'
  :!n?'Aucune soumission semblable près de ce prix. L’outil le dit au lieu de deviner.'
  :g===0?'Beau profit sur papier, mais vous n’avez jamais gagné près de ce prix.'
  :g/n>=.7?(f/p<.06?'Vous gagnez souvent à ce prix, mais il reste peu de place pour un imprévu.':'Vous gagnez souvent à ce prix, et le contrat reste payant.')
  :'Vous entrez dans la zone où vous perdez plus souvent. À vous de voir si le contrat en vaut le risque.'};
$('px').addEventListener('input',prix);prix();

const label=i=>$(i).selectedOptions[0].textContent;
const texte=()=>`Bonjour,\n\nNom : ${$('nom').value}\nEntreprise : ${$('ent').value||'(non précisée)'}\nDomaine : ${label('met')}\nBesoin : ${label('bes')}\n\n${$('txt').value}\n`;
$('demande').addEventListener('submit',e=>{e.preventDefault();
 location.href='mailto:info@whistlextech.ca?subject='+encodeURIComponent('Projet : '+($('ent').value||$('nom').value))+'&body='+encodeURIComponent(texte());
 $('etat').textContent='Si votre courriel ne s’ouvre pas, copiez le message et envoyez-le à info@whistlextech.ca.'});
$('copier').addEventListener('click',async()=>{if(!$('demande').reportValidity())return;
 try{await navigator.clipboard.writeText(texte());$('etat').textContent='Message copié. Collez-le dans un courriel à info@whistlextech.ca.'}
 catch{$('etat').textContent='La copie n’a pas fonctionné. Écrivez-nous à info@whistlextech.ca.'}});
}
