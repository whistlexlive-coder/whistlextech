{
const $=i=>document.getElementById(i);
const money=n=>n.toLocaleString('fr-CA',{style:'currency',currency:'CAD'});
const row=(a,b,c)=>`<div class="row"><span><b>${a}</b><small>${b}</small></span>${c}</div>`;
const tag=(t,k='')=>`<span class="tag ${k}">${t}</span>`;

const M={
construction:{n:'Construction',
 dev:['Réfection de galerie','Famille Gagnon',[['Démolition et transport',850],['Bois traité et quincaillerie',2340],['Main-d’œuvre, 32 h',2720]]],
 ges:['Chantiers d’aujourd’hui',[['7 h','Galerie Gagnon','Marc et Julie','En cours','ok'],['10 h','Livraison de bois','Cour arrière','En retard','hot'],['13 h','Visite, sous-sol','Mme Roy','Confirmé',''],['15 h 30','Inspection','Rue Principale','Confirmé','']]],
 cpt:['18 450 $','11 230 $',[['Famille Gagnon','Acompte','Payée','ok'],['Mme Roy','12 jours de retard','Relancer','hot'],['Quincaillerie','Reçu en photo','Classé','']]],
 ser:['Bonjour, allez-vous venir demain s’il pleut ?','Bonjour ! S’il pleut, on déplace à jeudi matin. Je vous confirme ce soir avant 18 h.','Report pour la pluie'],
 mkt:['Rappel de printemps','Votre galerie a passé l’hiver ? On réserve les visites d’avril dès maintenant.','Clients de l’an dernier'],
 ia:['Visite chez Mme Roy : sous-sol à finir, 600 pi², deux chambres, plancher flottant.','Brouillon de soumission',['Division et isolation','Gypse et joints','Plancher, 600 pi²']]},
garage:{n:'Garage',
 dev:['Freins avant','Honda Civic 2019',[['Disques et plaquettes',286],['Main-d’œuvre, 1,8 h',198],['Inspection des freins arrière',45]]],
 ges:['Baies d’aujourd’hui',[['8 h','Civic, freins avant','Baie 1','En cours','ok'],['9 h 30','F-150, suspension','Baie 2','Pièce à venir','hot'],['11 h','RAV4, vidange','Baie 1','Confirmé',''],['14 h','Mazda 3, diagnostic','Baie 2','Confirmé','']]],
 cpt:['24 180 $','15 640 $',[['Civic 2019','Freins avant','Payée','ok'],['Transport Morin','8 jours de retard','Relancer','hot'],['Fournisseur de pièces','Reçu en photo','Classé','']]],
 ser:['Mon auto est-elle prête ?','Presque ! L’essai routier est à 15 h. Vous recevrez un message dès que vous pouvez passer.','Suivi de réparation'],
 mkt:['Changement de pneus','Le 1er décembre approche. Choisissez votre heure avant la file d’attente.','Clients avec pneus entreposés'],
 ia:['Client dit : bruit en freinant, surtout le matin, volant qui vibre.','Bon de travail préparé',['Inspecter disques et plaquettes','Vérifier les étriers','Essai routier']]},
resto:{n:'Restauration',
 dev:['Buffet pour 40 personnes','Bureau Lavoie',[['Buffet froid, 40 couverts',960],['Desserts et café',280],['Livraison et montage',95]]],
 ges:['Service de ce soir',[['16 h','Mise en place','Karine','Terminé','ok'],['17 h','Commande de poisson','Fournisseur','En retard','hot'],['18 h 30','Table de 12','Salle arrière','Confirmé',''],['20 h','Table de 6','Terrasse','Confirmé','']]],
 cpt:['31 900 $','22 470 $',[['Bureau Lavoie','Buffet','Payée','ok'],['Club de golf','15 jours de retard','Relancer','hot'],['Fruits et légumes','Reçu en photo','Classé','']]],
 ser:['Avez-vous une table pour 8 samedi ? Une personne est allergique aux noix.','Oui, à 18 h ou à 20 h. L’allergie est notée, et la cuisine va vous le confirmer.','Réservation de groupe'],
 mkt:['Menu de la semaine','Le menu de saison arrive jeudi. Les habitués réservent en premier.','Abonnés à l’infolettre'],
 ia:['Réservation par courriel : 25 personnes, le 14, budget de 45 $ par tête, 3 végétariens.','Proposition préparée',['Menu à 45 $, 25 couverts','Option végétarienne, 3','Salle arrière à bloquer']]},
beaute:{n:'Coiffure et beauté',
 dev:['Forfait mariage','Sarah B.',[['Coiffure de la mariée',185],['Coiffure, 3 personnes',285],['Déplacement',60]]],
 ges:['Rendez-vous du jour',[['9 h','Coupe et couleur','Nadia','En cours','ok'],['11 h 30','Mise en plis','Place libérée','À combler','hot'],['13 h','Coupe homme','Léa','Confirmé',''],['14 h','Balayage','Nadia','Confirmé','']]],
 cpt:['9 760 $','5 310 $',[['Sarah B.','Acompte mariage','Payée','ok'],['Location de chaise','5 jours de retard','Relancer','hot'],['Produits','Reçu en photo','Classé','']]],
 ser:['Je dois annuler demain, désolée !','Aucun problème. J’ai une place vendredi à 10 h ou mardi à 14 h. Laquelle vous convient ?','Déplacer un rendez-vous'],
 mkt:['Ça fait huit semaines','Votre couleur mérite une retouche ? Voici les places de la semaine.','Clientes couleur'],
 ia:['Trois personnes sur la liste d’attente pour une mise en plis, une place libre à 11 h 30.','Messages préparés',['Offrir la place à Manon','Ensuite à Claire','Bloquer 45 minutes']]},
paysage:{n:'Paysagement',
 dev:['Entretien de saison','12, rang des Érables',[['Ouverture du terrain',340],['Tonte, 20 passages',1300],['Taille de haies',275]]],
 ges:['Route d’aujourd’hui',[['7 h 30','Rang des Érables','Équipe A','En cours','ok'],['9 h','Pavé, rue du Parc','Équipe B','Bris d’équipement','hot'],['12 h 30','Condos Bellevue','Équipe A','Confirmé',''],['15 h','Visite, muret','M. Côté','Confirmé','']]],
 cpt:['14 320 $','8 900 $',[['Condos Bellevue','Mois de juin','Payée','ok'],['M. Côté','21 jours de retard','Relancer','hot'],['Pépinière','Reçu en photo','Classé','']]],
 ser:['Passez-vous cette semaine ? Le gazon est rendu haut.','Oui, jeudi en avant-midi. La pluie nous a décalés d’une journée. Merci de votre patience !','Retard causé par la météo'],
 mkt:['Fermeture de terrain','Les feuilles s’en viennent. Réservez votre fermeture avant la mi-octobre.','Clients d’entretien'],
 ia:['Photo du terrain, 4 000 pi², haie de cèdres de 60 pi, client veut un prix pour la saison.','Brouillon de soumission',['Tonte hebdomadaire','Haie, 60 pi, 2 tailles','Fermeture d’automne']]}
};
const B={soumissions:'Soumissions',gestion:'Gestion',compta:'Comptabilité',service:'Service à la clientèle',marketing:'Marketing',ia:'IA'};

const V={
soumissions(m){const [t,c,l]=m.dev,s=l.reduce((a,x)=>a+x[1],0),r=x=>Math.round(x*100)/100,g=r(s*.05),q=r(s*.09975);
 return `<h3>${t}</h3><p class="sub">Soumission pour ${c}</p>`+l.map(x=>`<div class="row"><b>${x[0]}</b><span>${money(x[1])}</span></div>`).join('')
 +`<div class="row sm" style="margin-top:8px"><span>TPS 5 %</span><span>${money(g)}</span></div><div class="row sm"><span>TVQ 9,975 %</span><span>${money(q)}</span></div><div class="row tot"><span>Total</span><span>${money(s+g+q)}</span></div><div class="go">Envoyer au client</div><div class="go sec">Voir le document</div>`},
gestion(m){return `<h3>${m.ges[0]}</h3><p class="sub">4 au programme, 1 à surveiller</p>`+m.ges[1].map(x=>row(x[1],x[0]+', '+x[2],tag(x[3],x[4]))).join('')+`<div class="go">Ajouter</div><div class="go sec">Voir la semaine</div>`},
compta(m){return `<h3>Ce mois-ci</h3><p class="sub">Mis à jour aujourd’hui</p><div class="two"><div>Entrées<b>${m.cpt[0]}</b></div><div>Sorties<b>${m.cpt[1]}</b></div></div>`+m.cpt[2].map(x=>row(x[0],x[1],tag(x[2],x[3]))).join('')+`<div class="go">Photographier un reçu</div><div class="go sec">Envoyer au comptable</div>`},
service(m){return `<h3>Messages</h3><p class="sub">Réponse à approuver</p><div class="msg">${m.ser[0]}</div><div class="msg me">${m.ser[1]}</div><div class="box"><small>Réponse prête utilisée</small><br><b>${m.ser[2]}</b></div><div class="go">Envoyer</div><div class="go sec">Modifier avant d’envoyer</div>`},
marketing(m){return `<h3>${m.mkt[0]}</h3><p class="sub">Campagne prête à partir</p><div class="box">${m.mkt[1]}<div class="go">Réserver</div></div>${row('À qui',m.mkt[2],tag('Accord vérifié','ok'))}${row('Quand','Mardi, 9 h',tag('Planifié'))}<div class="go">Approuver l’envoi</div>`},
ia(m){return `<h3>Assistant</h3><p class="sub">Vous dictez, il prépare</p><div class="msg me">${m.ia[0]}</div><div class="box"><b>${m.ia[1]}</b>${m.ia[2].map(x=>`<div class="row"><span>${x}</span><span>À vérifier</span></div>`).join('')}</div><div class="go">Approuver</div><div class="go sec">Corriger</div>`}
};

const radios=(box,name,list,sel)=>{$(box).innerHTML=list.map(([k,t])=>`<label><input type="radio" name="${name}" id="${name}-${k}" value="${k}"${k===sel?' checked':''}><span>${t}</span></label>`).join('')};
const mets=Object.entries(M).map(([k,m])=>[k,m.n]),bes=Object.entries(B);
radios('metiers','m',mets,'construction');radios('besoins','b',bes,'soumissions');
$('met').innerHTML=mets.map(([k,t])=>`<option value="${k}">${t}</option>`).join('')+'<option value="autre">Autre domaine</option>';
$('bes').innerHTML=bes.map(([k,t])=>`<option value="${k}">${t}</option>`).join('')+'<option value="autre">Autre chose</option>';
$('met').value=$('bes').value='autre';
const val=n=>document.querySelector(`input[name=${n}]:checked`).value;
const draw=()=>{$('ecran').innerHTML='<div class="bar"><span>9:41</span><i></i><span>5G</span></div>'+V[val('b')](M[val('m')])};
for(const b of ['metiers','besoins'])$(b).addEventListener('change',draw);
draw();
$('veux').addEventListener('click',()=>{$('met').value=val('m');$('bes').value=val('b')});

const label=i=>$(i).selectedOptions[0].textContent;
const texte=()=>`Bonjour,\n\nNom : ${$('nom').value}\nEntreprise : ${$('ent').value||'(non précisée)'}\nDomaine : ${label('met')}\nBesoin : ${label('bes')}\n\n${$('txt').value}\n`;
$('demande').addEventListener('submit',e=>{e.preventDefault();
 location.href='mailto:info@whistlextech.ca?subject='+encodeURIComponent('Projet : '+($('ent').value||$('nom').value))+'&body='+encodeURIComponent(texte());
 $('etat').textContent='Si votre courriel ne s’ouvre pas, copiez le message et envoyez-le à info@whistlextech.ca.'});
$('copier').addEventListener('click',async()=>{if(!$('demande').reportValidity())return;
 try{await navigator.clipboard.writeText(texte());$('etat').textContent='Message copié. Collez-le dans un courriel à info@whistlextech.ca.'}
 catch{$('etat').textContent='La copie n’a pas fonctionné. Écrivez-nous à info@whistlextech.ca.'}});
}
