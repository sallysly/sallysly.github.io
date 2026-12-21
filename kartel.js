const artists=[['Hoan','Corée du Sud','hoan.jpg','Popping','13:00–14:30','Hoan est un danseur coréen reconnu pour sa maîtrise du popping. Il débute la danse en 2002, inspiré par les vidéos de Nam Hyun-joon. Au fil des années, il perfectionne son art et acquiert une reconnaissance importante au sein de la communauté de la danse.'],['Poppin’ Pete','États-Unis','pete.jpg','Popping','14:30–16:00','Poppin’ Pete, de son vrai nom Timothy Earl Solomon, est un danseur, chorégraphe et acteur américain. Figure majeure et pionnier du popping, il est membre du célèbre groupe The Electric Boogaloos.'],['Darren & Willis','France','darren-willis.jpg','Afro-house','16:00–17:30','Darren et Willis mêlent Jazz Rock, afro, house dance et hip-hop dans un style explosif. La fratrie apporte un vent de fraîcheur à la danse debout.'],['Larry Bourgeois','France','larry.jpg','Hip-hop · Les Twins','17:30–19:00','Larry Nicolas Bourgeois, alias Ca Blaze, est un danseur, chorégraphe, mannequin et acteur français, né le 6 décembre 1988 à Sarcelles. Il est mondialement connu pour le duo hip-hop Les Twins, qu’il forme avec son frère jumeau Laurent Bourgeois, alias Lil Beast.']];
const bios={en:['Hoan is a Korean dancer known for his mastery of popping. He began dancing in 2002, inspired by videos of Nam Hyun-joon, and developed his craft and recognition within the dance community.','Poppin’ Pete, born Timothy Earl Solomon, is an American dancer, choreographer and actor. A pioneer of popping, he is a member of The Electric Boogaloos.','Darren and Willis blend Jazz Rock with afro, house dance and hip-hop. The siblings bring a fresh energy to stand-up dance.','Larry Nicolas Bourgeois, also known as Ca Blaze, is a French dancer, choreographer, model and actor. He is known worldwide as one half of Les Twins, alongside his twin brother Laurent Bourgeois, also known as Lil Beast.'],de:['Hoan ist ein koreanischer Tänzer, bekannt für sein Können im Popping. Inspiriert von Videos von Nam Hyun-joon begann er 2002 zu tanzen und entwickelte seinen Stil über die Jahre weiter.','Poppin’ Pete, mit bürgerlichem Namen Timothy Earl Solomon, ist ein US-amerikanischer Tänzer, Choreograf und Schauspieler. Er ist Popping-Pionier und Mitglied von The Electric Boogaloos.','Darren und Willis verbinden Jazz Rock mit Afro, House Dance und Hip-Hop. Die Geschwister bringen frische Energie in den Tanz.','Larry Nicolas Bourgeois, alias Ca Blaze, ist ein französischer Tänzer, Choreograf, Model und Schauspieler. Weltweit bekannt ist er als Teil von Les Twins mit seinem Zwillingsbruder Laurent Bourgeois, alias Lil Beast.']};
const fr={};document.querySelectorAll('[data-i]').forEach(el=>fr[el.dataset.i]=el.textContent);
const translations={fr,en:{venue:'Venue',date:'27–28 FEBRUARY 2027 · B CLUB GENEVA',reserve:'Book my workshops ↗',join:'Register for the battle ↗',saturday:'SATURDAY 27 FEBRUARY',sunday:'SUNDAY 28 FEBRUARY',intro:'Five workshops. WE ARE ALMOST FULL. Individual workshops sold out — full pass CHF 100.',registration:'Online registration and payment will be available soon.',battleText:'The weekend continues with battles at B Club Geneva.',battleSoon:'Full programme and registration coming soon.',map:'Get directions ↗'},de:{venue:'Veranstaltungsort',date:'27.–28. FEBRUAR 2027 · B CLUB GENF',reserve:'Workshops buchen ↗',join:'Zum Battle anmelden ↗',saturday:'SAMSTAG, 27. FEBRUAR',sunday:'SONNTAG, 28. FEBRUAR',intro:'Fünf Workshops. WE ARE ALMOST FULL. Einzelworkshops ausgebucht — Komplettpass CHF 100.',registration:'Online-Anmeldung und Bezahlung sind bald verfügbar.',battleText:'Am Sonntag geht es mit den Battles im B Club Genf weiter.',battleSoon:'Detailliertes Programm und Anmeldung folgen.',map:'Route anzeigen ↗'}};
Object.assign(translations.fr,{"twintInfo":"TWINT : +41 79 814 67 00","twintPrices":"50 CHF par stage : SOLD OUT · Pass 5 workshops : 100 CHF.","twintNote":"Le formulaire d’inscription est en préparation. Attendez la confirmation de votre inscription avant de payer. Le paiement sera vérifié manuellement."});
Object.assign(translations.en,{"twintInfo":"TWINT: +41 79 814 67 00","twintPrices":"CHF 50 per workshop: SOLD OUT · Full pass for five workshops: CHF 100.","twintNote":"The registration form is being prepared. Wait for your registration confirmation before paying. Payment will be checked manually."});
Object.assign(translations.de,{"twintInfo":"TWINT: +41 79 814 67 00","twintPrices":"CHF 50 pro Workshop: SOLD OUT · Pass für fünf Workshops: CHF 100.","twintNote":"Das Anmeldeformular wird vorbereitet. Bitte warten Sie vor der Zahlung auf Ihre Anmeldebestätigung. Die Zahlung wird manuell geprüft."});
Object.assign(translations.en,{sponsorThanks:"THANK YOU FOR YOUR SUPPORT",sponsorTitle:"Sponsors and partners",organizerLabel:"ORGANISER"});Object.assign(translations.de,{sponsorThanks:"VIELEN DANK FÜR EURE UNTERSTÜTZUNG",sponsorTitle:"Sponsoren und Partner",organizerLabel:"ORGANISATION"});
Object.assign(translations.en,{"donationEyebrow":"EVERY CONTRIBUTION COUNTS","donationTitle":"Support our association","donationIntro":"Would you like to support Association Esprit du Cercle? Donate any amount you choose.","donationFree":"Choose your amount in your payment app.","donationRevolut":"Donate with Revolut ↗","donationPayPal":"PayPal: sallysly@hotmail.com","donationTwint":"Donate with TWINT","donationReference":"Include “Don association” and your name in the payment message so we can identify your contribution.","donationRecipient":"Recipient displayed on PayPal and Revolut: Salley Afokossy.","donationNote":"This donation is separate from workshop registration and does not reserve a place. Receipt is checked manually; the site does not automatically confirm payment."});
Object.assign(translations.de,{"donationEyebrow":"JEDE UNTERSTÜTZUNG ZÄHLT","donationTitle":"Unseren Verein unterstützen","donationIntro":"Möchtest du die Association Esprit du Cercle unterstützen? Spende einen Betrag deiner Wahl.","donationFree":"Wähle den Betrag in deiner Zahlungs-App.","donationRevolut":"Mit Revolut spenden ↗","donationPayPal":"PayPal: sallysly@hotmail.com","donationTwint":"Mit TWINT spenden","donationReference":"Gib im Zahlungszweck „Don association“ und deinen Namen an, damit wir deine Unterstützung zuordnen können.","donationRecipient":"Angezeigter Empfänger bei PayPal und Revolut: Salley Afokossy.","donationNote":"Diese Spende ist unabhängig von der Workshop-Anmeldung und reserviert keinen Platz. Der Eingang wird manuell geprüft; die Website bestätigt die Zahlung nicht automatisch."});
translations.it={"venue":"Il luogo","date":"27–28 FEBBRAIO 2027 · B CLUB GINEVRA","reserve":"Iscriviti ai workshop ↗","join":"Iscriviti al battle ↗","saturday":"SABATO 27 FEBBRAIO","sunday":"DOMENICA 28 FEBBRAIO","intro":"Cinque workshop. WE ARE ALMOST FULL. Workshop singoli esauriti — pass completo 100 CHF.","registration":"Le iscrizioni e il pagamento online saranno disponibili prossimamente.","battleText":"Il fine settimana continua con i battle al B Club Ginevra.","battleSoon":"Programma dettagliato e iscrizioni prossimamente.","map":"Indicazioni stradali ↗","sponsorThanks":"GRAZIE PER IL VOSTRO SOSTEGNO","sponsorTitle":"Sponsor e partner","organizerLabel":"ORGANIZZAZIONE","donationEyebrow":"OGNI CONTRIBUTO CONTA","donationTitle":"Sostieni la nostra associazione","donationIntro":"Vuoi sostenere l’Association Esprit du Cercle? Fai una donazione dell’importo che preferisci.","donationFree":"Importo libero, da inserire nella tua app di pagamento.","donationRevolut":"Dona con Revolut ↗","donationPayPal":"PayPal: sallysly@hotmail.com","donationTwint":"Dona con TWINT","donationReference":"Nel messaggio del pagamento, indica « Don association » e il tuo nome per identificare il tuo contributo.","donationRecipient":"Beneficiario visualizzato su PayPal e Revolut: Salley Afokossy.","donationNote":"Questa donazione è indipendente dall’iscrizione ai workshop e non riserva alcun posto. La ricezione viene verificata manualmente; il sito non conferma automaticamente il pagamento."};bios.it=["Hoan è un ballerino coreano noto per la sua padronanza del popping. Ha iniziato a ballare nel 2002, ispirato dai video di Nam Hyun-joon, perfezionando la sua arte nel corso degli anni.","Poppin’ Pete, all’anagrafe Timothy Earl Solomon, è un ballerino, coreografo e attore statunitense. Pioniere del popping, fa parte del gruppo The Electric Boogaloos.","Darren e Willis uniscono Jazz Rock, afro, house dance e hip-hop. I due fratelli portano una nuova energia nella danza.","Larry Nicolas Bourgeois, conosciuto come Ca Blaze, è un ballerino, coreografo, modello e attore francese. È noto in tutto il mondo come membro dei Les Twins insieme al fratello gemello Laurent Bourgeois, detto Lil Beast."];
Object.assign(translations.fr,{"battleCategories":"CATÉGORIES · 1 VS 1","battlePopping":"Popping · 1 vs 1","battleHipHop":"Hip-Hop · 1 vs 1","battleKidz":"Super Kidz · 1 vs 1 · 17 ans maximum (inclus)","battleKrump":"Krump · 1 vs 1"});
Object.assign(translations.en,{"battleCategories":"CATEGORIES · 1 VS 1","battlePopping":"Popping · 1 vs 1","battleHipHop":"Hip-Hop · 1 vs 1","battleKidz":"Super Kidz · 1 vs 1 · Ages 17 and under","battleKrump":"Krump · 1 vs 1"});
Object.assign(translations.de,{"battleCategories":"KATEGORIEN · 1 VS 1","battlePopping":"Popping · 1 vs 1","battleHipHop":"Hip-Hop · 1 vs 1","battleKidz":"Super Kidz · 1 vs 1 · Bis einschließlich 17 Jahre","battleKrump":"Krump · 1 vs 1"});
Object.assign(translations.it,{"battleCategories":"CATEGORIE · 1 VS 1","battlePopping":"Popping · 1 vs 1","battleHipHop":"Hip-Hop · 1 vs 1","battleKidz":"Super Kidz · 1 vs 1 · Fino a 17 anni inclusi","battleKrump":"Krump · 1 vs 1"});
Object.assign(translations.fr,{"entryNav":"Entrée Battle","battleFree":"INSCRIPTION AU BATTLE GRATUITE","battleSelection":"Présélections à 11h le dimanche 28 février 2027.","battleAccess":"La participation au battle est gratuite. Si vous ne passez pas les présélections, vous devez acheter une entrée pour rester dans le public : 20 CHF en ligne ou 25 CHF sur place.","entryTitle":"Entrée Battle","entryDate":"DIMANCHE 28 FÉVRIER 2027 · B CLUB GENÈVE","entryPublic":"Ouverture au public dès 14h","entryOnline":"20 CHF en ligne","entryDoor":"25 CHF sur place","entryDescription":"Billet spectateur pour le battle du 28 février. L’entrée public est distincte des inscriptions aux workshops.","entryPending":"Le paiement des billets en ligne sera activé après la mise en place de la validation des paiements."});
Object.assign(translations.en,{"entryNav":"Battle tickets","battleFree":"FREE BATTLE REGISTRATION","battleSelection":"Preselections at 11am on Sunday 28 February 2027.","battleAccess":"Battle participation is free. If you do not qualify in the preselections, you must buy a spectator ticket to stay: CHF 20 online or CHF 25 at the door.","entryTitle":"Battle tickets","entryDate":"SUNDAY 28 FEBRUARY 2027 · B CLUB GENEVA","entryPublic":"Public admission from 2pm","entryOnline":"CHF 20 online","entryDoor":"CHF 25 at the door","entryDescription":"Spectator ticket for the battle on 28 February. Public admission is separate from workshop registration.","entryPending":"Online ticket payments will open once payment verification is in place."});
Object.assign(translations.de,{"entryNav":"Battle-Eintritt","battleFree":"KOSTENLOSE BATTLE-ANMELDUNG","battleSelection":"Vorauswahl am Sonntag, 28. Februar 2027, um 11 Uhr.","battleAccess":"Die Teilnahme am Battle ist kostenlos. Wer sich in der Vorauswahl nicht qualifiziert, benötigt ein Publikumsticket, um zu bleiben: CHF 20 online oder CHF 25 vor Ort.","entryTitle":"Battle-Eintritt","entryDate":"SONNTAG, 28. FEBRUAR 2027 · B CLUB GENF","entryPublic":"Einlass für das Publikum ab 14 Uhr","entryOnline":"CHF 20 online","entryDoor":"CHF 25 vor Ort","entryDescription":"Publikumsticket für das Battle am 28. Februar. Der Publikumseintritt ist unabhängig von der Workshop-Anmeldung.","entryPending":"Die Online-Bezahlung der Tickets wird aktiviert, sobald die Zahlungsprüfung eingerichtet ist."});
Object.assign(translations.it,{"entryNav":"Ingresso Battle","battleFree":"ISCRIZIONE AL BATTLE GRATUITA","battleSelection":"Preselezioni alle 11:00 di domenica 28 febbraio 2027.","battleAccess":"La partecipazione al battle è gratuita. Chi non supera le preselezioni deve acquistare un ingresso per rimanere tra il pubblico: 20 CHF online o 25 CHF sul posto.","entryTitle":"Ingresso Battle","entryDate":"DOMENICA 28 FEBBRAIO 2027 · B CLUB GINEVRA","entryPublic":"Ingresso al pubblico dalle 14:00","entryOnline":"20 CHF online","entryDoor":"25 CHF sul posto","entryDescription":"Biglietto spettatore per il battle del 28 febbraio. L’ingresso del pubblico è distinto dall’iscrizione ai workshop.","entryPending":"Il pagamento online dei biglietti sarà attivato dopo l’implementazione della verifica dei pagamenti."});
Object.assign(translations.fr,{"ticketName":"Nom et prénom","ticketEmail":"Adresse e-mail","ticketMethod":"Moyen de paiement","ticketConsent":"J’accepte la transmission de mes coordonnées à l’Association Esprit du Cercle via Formspree pour gérer ma demande de billet.","ticketSubmit":"Continuer vers le paiement — 20 CHF","ticketInfo":"Une entrée public pour le 28 février 2027, dès 14h. Le billet sera confirmé par l’organisation après vérification du paiement.","ticketReference":"Indique ton nom et la référence ci-dessous dans le paiement. Montant : 20 CHF.","ticketSuccess":"Demande de billet transmise. Effectue le paiement ci-dessous ; ton billet n’est pas encore confirmé.","ticketError":"Impossible de confirmer l’envoi. Vérifie ta connexion et réessaie.","ticketSending":"Envoi en cours…","ticketOpen":"Ouvrir le paiement","ticketPayPal":"PayPal : sallysly@hotmail.com"});
Object.assign(translations.en,{"ticketName":"Full name","ticketEmail":"Email address","ticketMethod":"Payment method","ticketConsent":"I agree to send my contact details to Association Esprit du Cercle via Formspree to manage my ticket request.","ticketSubmit":"Continue to payment — CHF 20","ticketInfo":"One spectator admission on 28 February 2027 from 2pm. The organiser will confirm the ticket after verifying payment.","ticketReference":"Include your name and the reference below in the payment. Amount: CHF 20.","ticketSuccess":"Ticket request submitted. Complete payment below; your ticket is not yet confirmed.","ticketError":"We could not confirm submission. Check your connection and try again.","ticketSending":"Sending…","ticketOpen":"Open payment","ticketPayPal":"PayPal: sallysly@hotmail.com"});
Object.assign(translations.de,{"ticketName":"Vor- und Nachname","ticketEmail":"E-Mail-Adresse","ticketMethod":"Zahlungsart","ticketConsent":"Ich stimme der Übermittlung meiner Kontaktdaten über Formspree an die Association Esprit du Cercle zur Bearbeitung meiner Ticketanfrage zu.","ticketSubmit":"Weiter zur Zahlung — CHF 20","ticketInfo":"Ein Publikumseintritt am 28. Februar 2027 ab 14 Uhr. Die Organisation bestätigt das Ticket nach Prüfung der Zahlung.","ticketReference":"Gib deinen Namen und die untenstehende Referenz bei der Zahlung an. Betrag: CHF 20.","ticketSuccess":"Ticketanfrage übermittelt. Bitte bezahle unten; dein Ticket ist noch nicht bestätigt.","ticketError":"Die Übermittlung konnte nicht bestätigt werden. Prüfe deine Verbindung und versuche es erneut.","ticketSending":"Wird gesendet…","ticketOpen":"Zahlung öffnen","ticketPayPal":"PayPal: sallysly@hotmail.com"});
Object.assign(translations.it,{"ticketName":"Nome e cognome","ticketEmail":"Indirizzo e-mail","ticketMethod":"Metodo di pagamento","ticketConsent":"Acconsento alla trasmissione dei miei dati di contatto all’Association Esprit du Cercle tramite Formspree per gestire la mia richiesta di biglietto.","ticketSubmit":"Continua al pagamento — 20 CHF","ticketInfo":"Un ingresso spettatore il 28 febbraio 2027 dalle 14:00. L’organizzazione confermerà il biglietto dopo aver verificato il pagamento.","ticketReference":"Indica il tuo nome e il riferimento qui sotto nel pagamento. Importo: 20 CHF.","ticketSuccess":"Richiesta di biglietto inviata. Effettua il pagamento qui sotto; il biglietto non è ancora confermato.","ticketError":"Impossibile confermare l’invio. Controlla la connessione e riprova.","ticketSending":"Invio in corso…","ticketOpen":"Apri il pagamento","ticketPayPal":"PayPal: sallysly@hotmail.com"});
translations.fr.juryLink="CLIQUE JURY ↗";
translations.en.juryLink="VIEW JURY ↗";
translations.de.juryLink="ZUR JURY ↗";
translations.it.juryLink="SCOPRI LA GIURIA ↗";
translations.fr.djLink="CLIQUE DJs ↗";
translations.en.djLink="VIEW DJs ↗";
translations.de.djLink="ZU DEN DJs ↗";
translations.it.djLink="SCOPRI I DJ ↗";
translations.fr.shopLink="BOUTIQUE T-SHIRTS ↗";
translations.en.shopLink="T-SHIRT SHOP ↗";
translations.de.shopLink="T-SHIRT-SHOP ↗";
translations.it.shopLink="NEGOZIO T-SHIRT ↗";
let language='fr';const video=document.getElementById('cover'),toggle=document.getElementById('video-toggle');
function videoLabel(){toggle.textContent=({fr:['Lire la vidéo','Mettre la vidéo en pause'],en:['Play video','Pause video'],de:['Video abspielen','Video pausieren'],it:['Riproduci il video','Metti in pausa il video']})[language][video.paused?0:1];toggle.setAttribute('aria-pressed',String(!video.paused));}
artists.push(['GreenTeck','Canada','greenteck.webp','Freestyle Session','21:00','Session freestyle avec GreenTeck (Canada).']);
bios.en.push('Freestyle session with GreenTeck (Canada).');
bios.de.push('Freestyle-Session mit GreenTeck (Kanada).');
bios.it.push('Sessione freestyle con GreenTeck (Canada).');
// The early-bird offer ends at midnight in Geneva after 4 January 2027.
// Keep the selected payment platform identifiable even if email software translates brand names.
const paymentPlatforms=Object.freeze({
 TWINT:{code:'TW-01',recipient:'+41 79 814 67 00'},
 PayPal:{code:'PP-02',recipient:'sallysly@hotmail.com'},
 Revolut:{code:'RV-03',recipient:'revolut.me/salleyxae5'}
});
function addPaymentPlatform(data,method,registrationType,amount){
 const platform=paymentPlatforms[method];
 if(!platform)throw new Error('Unknown payment platform');
 data.set('payment_method',method);
 data.set('plateforme_de_paiement',method+' ['+platform.code+'] — '+platform.recipient);
 data.set('code_plateforme',platform.code);
 data.set('_subject','Esprit du Cercle | '+registrationType+' | '+amount+' CHF | '+method+' ['+platform.code+'] | Paiement à vérifier');
}
const workshopPriceDeadline=Date.parse('2027-01-05T00:00:00+01:00');
const workshopPrice=(now=Date.now())=>now<workshopPriceDeadline?100:160;
const offerCopy={
 fr:{label:'OFFRE EXCEPTIONNELLE · PASS 5 WORKSHOPS',regular:'PASS 5 WORKSHOPS',deadline:'JUSQU’AU 4 JANVIER 2027 INCLUS',next:'DÈS LE 5 JANVIER : 160 CHF',cta:'RÉSERVE TON PASS ↗'},
 en:{label:'SPECIAL OFFER · 5-WORKSHOP PASS',regular:'5-WORKSHOP PASS',deadline:'UNTIL 4 JANUARY 2027 INCLUSIVE',next:'FROM 5 JANUARY: CHF 160',cta:'BOOK YOUR PASS ↗'},
 de:{label:'SONDERANGEBOT · PASS FÜR 5 WORKSHOPS',regular:'PASS FÜR 5 WORKSHOPS',deadline:'BIS EINSCHLIESSLICH 4. JANUAR 2027',next:'AB 5. JANUAR: CHF 160',cta:'JETZT PASS BUCHEN ↗'},
 it:{label:'OFFERTA SPECIALE · PASS 5 WORKSHOP',regular:'PASS 5 WORKSHOP',deadline:'FINO AL 4 GENNAIO 2027 INCLUSO',next:'DAL 5 GENNAIO: 160 CHF',cta:'PRENOTA IL TUO PASS ↗'}
};
function renderWorkshopOffer(lang){const p=workshopPrice(),t=offerCopy[lang];const early=p===100;document.querySelectorAll('[data-offer]').forEach(el=>{const key=el.dataset.offer;el.hidden=!early&&(key==='deadline'||key==='next');el.textContent=key==='price'?(lang==='en'||lang==='de'?'CHF '+p:p+' CHF'):key==='label'&&!early?t.regular:t[key];});}
function render(lang){renderWorkshopOffer(lang);language=lang;document.documentElement.lang=lang;document.querySelectorAll('[data-i]').forEach(el=>{if(translations[lang][el.dataset.i])el.textContent=['intro','twintPrices'].includes(el.dataset.i)?translations[lang][el.dataset.i].replace(/100/g,String(workshopPrice())):translations[lang][el.dataset.i];});document.getElementById('cards').innerHTML=artists.map((a,i)=>{const country=i===4?(lang==='de'?'Kanada':'Canada'):lang==='it'?['Corea del Sud','Stati Uniti','Francia','Francia'][i]:lang==='fr'?a[1]:i===0?(lang==='en'?'South Korea':'Südkorea'):i===1?'USA':lang==='de'?'Frankreich':'France';return `<article class="artist"><div class="portrait"><img src="assets/kartel/${a[2]}" alt="${a[0]}" loading="lazy"${i===4?' onerror="this.hidden=true;this.parentElement.style.background=\'linear-gradient(145deg,#292929,#111)\'"':''}><span class="number">0${i+1} / WORKSHOP</span></div><span class="button workshop-register" aria-disabled="true" style="opacity:.65;cursor:default">50 CHF · SOLD OUT</span><p class="workshop-pass"><a href="#inscriptions">${(lang==='it'?'Pass 5 workshop: 100 CHF':lang==='en'?'All five workshops: CHF 100':lang==='de'?'Alle fünf Workshops: CHF 100':'Pass 5 workshops : 100 CHF').replace('100',String(workshopPrice()))} ↗</a></p><p class="country">${country.toUpperCase()}</p><div class="artist-name-row"><h3>${a[0]}</h3><span aria-hidden="true">—</span><a class="artist-name-registration" href="#inscriptions">${lang==='it'?'PASS COMPLETO':lang==='en'?'FULL PASS':lang==='de'?'KOMPLETTPASS':'PASS COMPLET'} ↓</a></div><p class="style">${a[3]}</p><p class="time">${a[4]==='À confirmer'?(lang==='it'?'Orario da confermare':lang==='en'?'Time to be confirmed':lang==='de'?'Uhrzeit folgt':'Horaire à confirmer'):a[4]}${i===4?'':'<span>1h30</span>'}</p><details><summary>${lang==='it'?'Biografia':lang==='en'?'Biography':lang==='de'?'Biografie':'Biographie'}</summary><p>${lang==='fr'?a[5]:bios[lang][i]}</p></details></article>`;}).join('');videoLabel();}
document.getElementById('language').addEventListener('change',e=>render(e.target.value));toggle.addEventListener('click',()=>{if(video.paused)video.play().catch(videoLabel);else video.pause();});video.addEventListener('play',videoLabel);video.addEventListener('pause',videoLabel);if(matchMedia('(prefers-reduced-motion: reduce)').matches){video.autoplay=false;video.pause();}render('fr');
let displayedWorkshopPrice=workshopPrice();function refreshWorkshopPrice(){const p=workshopPrice();if(p===displayedWorkshopPrice)return;displayedWorkshopPrice=p;render(language);document.dispatchEvent(new Event('workshop-price-change'));}setInterval(refreshWorkshopPrice,15000);document.addEventListener('visibilitychange',refreshWorkshopPrice);


;(() => {
const text={"fr":{"title":"INSCRIPTIONS","intro":"Choisis ta formule, puis envoie ton inscription. Le paiement est vérifié manuellement par l’organisation.","name":"Nom et prénom","email":"Adresse e-mail","formula":"Ta formule","single":"Un stage — 50 CHF · SOLD OUT","all":"Pass 5 workshops — 100 CHF","stage":"Choisir un stage","method":"Moyen de paiement","pending":"à venir","privacy":"J’accepte la transmission de mes coordonnées et de mon choix de stages à l’Association Esprit du Cercle via Formspree pour gérer mon inscription.","submit":"Envoyer mon inscription","sending":"Envoi en cours…","total":"Total","success":"Inscription transmise. Elle reste soumise à la confirmation de l’organisation ; le paiement n’est pas encore vérifié.","error":"Impossible de confirmer l’envoi. Vérifie ta connexion et réessaie.","payment":"Paiement TWINT","payinfo":"Envoie le montant indiqué au +41 79 814 67 00 et indique ton nom ainsi que la référence ci-dessous dans le message du paiement.","ref":"Référence","note":"Conserve cette référence. Aucun e-mail de confirmation automatique ni contrôle automatique du paiement n’est garanti par ce formulaire."},"en":{"title":"REGISTRATION","intro":"Choose your option and submit your registration. Payment is checked manually by the organiser.","name":"Full name","email":"Email address","formula":"Your option","single":"One workshop — CHF 50 · SOLD OUT","all":"All five workshops — CHF 100","stage":"Choose a workshop","method":"Payment method","pending":"coming soon","privacy":"I agree to send my contact details and workshop selection to Association Esprit du Cercle via Formspree to manage my registration.","submit":"Submit registration","sending":"Sending…","total":"Total","success":"Registration submitted. Organiser confirmation is still required; payment has not been verified.","error":"We could not confirm submission. Check your connection and try again.","payment":"TWINT payment","payinfo":"Send the displayed amount to +41 79 814 67 00 and include your name and the reference below in the payment message.","ref":"Reference","note":"Keep this reference. This form does not guarantee an automatic confirmation email or automatic payment verification."},"de":{"title":"ANMELDUNG","intro":"Wähle dein Angebot und sende deine Anmeldung. Die Zahlung wird von der Organisation manuell geprüft.","name":"Vor- und Nachname","email":"E-Mail-Adresse","formula":"Dein Angebot","single":"Ein Workshop — CHF 50 · SOLD OUT","all":"Alle fünf Workshops — CHF 100","stage":"Workshop wählen","method":"Zahlungsart","pending":"folgt","privacy":"Ich stimme der Übermittlung meiner Kontaktdaten und Workshop-Auswahl über Formspree an die Association Esprit du Cercle zur Bearbeitung meiner Anmeldung zu.","submit":"Anmeldung senden","sending":"Wird gesendet…","total":"Gesamtbetrag","success":"Anmeldung übermittelt. Die Bestätigung der Organisation steht noch aus; die Zahlung wurde noch nicht geprüft.","error":"Die Übermittlung konnte nicht bestätigt werden. Prüfe deine Verbindung und versuche es erneut.","payment":"TWINT-Zahlung","payinfo":"Sende den angezeigten Betrag an +41 79 814 67 00 und gib deinen Namen und die untenstehende Referenz in der Zahlungsnachricht an.","ref":"Referenz","note":"Bewahre diese Referenz auf. Dieses Formular garantiert keine automatische Bestätigungs-E-Mail oder automatische Zahlungsprüfung."}};
text.it={"title":"ISCRIZIONI","intro":"Scegli la tua formula e invia l’iscrizione. Il pagamento viene verificato manualmente dall’organizzazione.","name":"Nome e cognome","email":"Indirizzo e-mail","formula":"La tua formula","single":"Un workshop — 50 CHF · SOLD OUT","all":"Tutti e cinque i workshop — 100 CHF","stage":"Scegli un workshop","method":"Metodo di pagamento","pending":"prossimamente","privacy":"Acconsento alla trasmissione dei miei dati di contatto e della scelta dei workshop all’Association Esprit du Cercle tramite Formspree per gestire la mia iscrizione.","submit":"Invia la mia iscrizione","sending":"Invio in corso…","total":"Totale","success":"Iscrizione trasmessa. Resta soggetta alla conferma dell’organizzazione; il pagamento non è ancora stato verificato.","error":"Impossibile confermare l’invio. Controlla la connessione e riprova.","payment":"Pagamento TWINT","payinfo":"Invia l’importo indicato al +41 79 814 67 00 e inserisci il tuo nome e il riferimento qui sotto nel messaggio del pagamento.","ref":"Riferimento","note":"Conserva questo riferimento. Il modulo non garantisce un’e-mail automatica di conferma né la verifica automatica del pagamento."};
const form=document.getElementById('registration-form');
if(!form)return;
const selector=document.getElementById('language');
const total=document.getElementById('registration-total');
const status=document.getElementById('registration-status');
const stage=document.getElementById('registration-stage');
let busy=false, sent=false, statusKey='', quotedAmount=null;
const reference='KARTEL-'+crypto.randomUUID().slice(0,8).toUpperCase();
const lang=()=>selector.value;
function update(){
 const t=text[lang()];
 const price=quotedAmount??workshopPrice();
 document.querySelectorAll('[data-r]').forEach(el=>el.textContent=el.dataset.r==='all'?t.all.replace('100',String(price)):t[el.dataset.r]);
 form.elements.formula.value='all';
 stage.disabled=true;
 document.getElementById('stage-field').hidden=true;
 total.textContent=price+' CHF';
 form.querySelector('button[type=submit]').textContent=busy?t.sending:t.submit;

 const method=form.elements.payment_method.value;
 const label=document.querySelector('[data-r="payment"]');
 const info=document.querySelector('[data-r="payinfo"]');
 label.textContent=({fr:'Paiement ',en:'Payment: ',de:'Zahlung: ',it:'Pagamento: '})[lang()]+method;
 if(method!=='TWINT')info.textContent=({
 it:method==='PayPal'?'Apri PayPal e invia il pagamento a sallysly@hotmail.com. Inserisci l’importo in CHF, il tuo nome e il riferimento dell’iscrizione.':'Apri il link Revolut qui sotto. Inserisci l’importo in CHF, il tuo nome e il riferimento dell’iscrizione.',
 fr:method==='PayPal'?'Ouvre PayPal et envoie le paiement à sallysly@hotmail.com. Saisis le montant en CHF et indique ton nom et la référence de ton inscription.':'Ouvre le lien Revolut ci-dessous. Saisis le montant en CHF et indique ton nom et la référence de ton inscription.',
 en:method==='PayPal'?'Open PayPal and send the payment to sallysly@hotmail.com. Enter the amount in CHF and include your name and registration reference.':'Open the Revolut link below. Enter the amount in CHF and include your name and registration reference.',
 de:method==='PayPal'?'Öffne PayPal und sende die Zahlung an sallysly@hotmail.com. Gib den Betrag in CHF, deinen Namen und die Anmeldereferenz an.':'Öffne den Revolut-Link. Gib den Betrag in CHF, deinen Namen und die Anmeldereferenz an.'
 })[lang()];
 document.getElementById('revolut-payment-link').hidden=method!=='Revolut';
 document.getElementById('paypal-payment-email').hidden=method!=='PayPal';
 if(statusKey)status.textContent=t[statusKey];
}
document.getElementById('cards').addEventListener('click',event=>{
 const link=event.target.closest('[data-workshop]');
 if(!link||busy||sent)return;
 const index=Number(link.dataset.workshop);
 if(!Number.isInteger(index)||!stage.options[index])return;
 form.elements.formula.value='all';
 stage.selectedIndex=index;
 update();
});
form.addEventListener('change',update);
selector.addEventListener('change',update);
 document.addEventListener('workshop-price-change',update);
form.addEventListener('submit',async e=>{
 e.preventDefault();
 if(busy||sent||!form.reportValidity())return;
 quotedAmount=workshopPrice();busy=true;statusKey='';status.textContent='';
 const button=form.querySelector('button[type=submit]');button.disabled=true;update();
 const amount=quotedAmount;
 const data=new FormData(form);
 addPaymentPlatform(data,form.elements.payment_method.value,'Pass 5 workshops',amount);
 data.set('formula','All five workshops');
 data.set('workshops',Array.from(stage.options).map(o=>o.value).join(' | '));
 data.set('amount_chf',String(amount));data.set('currency','CHF');
 data.set('reference',reference);data.set('language',lang());
 data.set('payment_status','Pending manual verification');
 const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),25000);
 try{
 const response=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'},signal:controller.signal});
 if(!response.ok)throw Error('Submission rejected');
 sent=true;statusKey='success';
 for(const el of form.elements)el.disabled=true;
 document.getElementById('payment-amount').textContent=amount+' CHF';
 document.getElementById('payment-reference').textContent=reference;
 const panel=document.getElementById('registration-payment');panel.hidden=false;panel.style.display='flex';
 }catch(error){quotedAmount=null;statusKey='error';button.disabled=false;}
 finally{clearTimeout(timeout);busy=false;update();}
});
update();
})();
;(()=>{
const form=document.getElementById('ticket-form');if(!form)return;
const status=document.getElementById('ticket-status'),selector=document.getElementById('language');
const button=form.querySelector('button[type=submit]');
let busy=false,sent=false,key='';
const reference='PUBLIC-'+crypto.randomUUID().slice(0,8).toUpperCase();
function refresh(){const dict=translations[selector.value];if(key)status.textContent=dict[key];button.textContent=dict[busy?'ticketSending':'ticketSubmit'];}
selector.addEventListener('change',refresh);
form.addEventListener('submit',async event=>{
event.preventDefault();if(busy||sent||!form.reportValidity())return;
busy=true;key='';status.textContent='';button.disabled=true;refresh();
const method=form.elements.payment_method.value;
const data=new FormData(form);
addPaymentPlatform(data,method,'Entrée Battle 28 février',20);
data.set('ticket_type','Spectator admission — 28 February 2027 — from 14:00');
data.set('quantity','1');data.set('amount_chf','20');data.set('currency','CHF');
data.set('reference',reference);data.set('language',selector.value);
data.set('payment_status','Pending manual verification — ticket not confirmed');
const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),25000);
try{
const response=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'},signal:controller.signal});
if(!response.ok)throw Error('Submission failed');
sent=true;key='ticketSuccess';
for(const field of form.elements)field.disabled=true;
document.getElementById('ticket-reference').textContent=reference;
document.getElementById('ticket-twint').hidden=method!=='TWINT';
document.getElementById('ticket-revolut').hidden=method!=='Revolut';
document.getElementById('ticket-paypal').hidden=method!=='PayPal';
document.getElementById('ticket-payment').hidden=false;
}catch(error){key='ticketError';button.disabled=false;}
finally{clearTimeout(timeout);busy=false;refresh();}
});
})();
;(()=>{
const texts={"fr":{"eyebrow":"DIMANCHE 28 FÉVRIER 2027 · B CLUB GENÈVE","title":"Inscription battle · 0 CHF","intro":"Inscris-toi gratuitement dans ta catégorie. Présélections à 11h. Super Kidz : 17 ans maximum inclus.","name":"Nom et prénom","danceName":"Nom de danseur / danseuse (facultatif)","email":"Adresse e-mail","category":"Catégorie","choose":"Choisir une catégorie","age":"Âge au 28 février 2027 (17 ans maximum)","price":"Inscription gratuite : 0 CHF","access":"Si tu ne passes pas les présélections, une entrée public est nécessaire pour rester : 20 CHF en ligne ou 25 CHF sur place.","consent":"J’accepte la transmission de mes coordonnées et de ma catégorie à l’Association Esprit du Cercle via Formspree pour gérer mon inscription au battle.","submit":"M’inscrire au battle — 0 CHF","nav":"Inscription battle · 0 CHF","cta":"Inscription battle · 0 CHF ↗","sending":"Envoi en cours…","success":"Ton inscription gratuite au battle a été transmise à l’organisation. Aucun paiement n’est demandé pour participer. Référence :","error":"Impossible de confirmer l’envoi. Vérifie ta connexion et réessaie. Référence :"},"en":{"eyebrow":"SUNDAY 28 FEBRUARY 2027 · B CLUB GENEVA","title":"Battle registration · CHF 0","intro":"Register for free in your category. Preselections at 11am. Super Kidz: ages 17 and under.","name":"Full name","danceName":"Dance name (optional)","email":"Email address","category":"Category","choose":"Choose a category","age":"Age on 28 February 2027 (17 maximum)","price":"Free registration: CHF 0","access":"If you do not qualify in the preselections, you need a spectator ticket to stay: CHF 20 online or CHF 25 at the door.","consent":"I agree to send my contact details and category to Association Esprit du Cercle via Formspree to manage my battle registration.","submit":"Register for the battle — CHF 0","nav":"Battle registration · CHF 0","cta":"Battle registration · CHF 0 ↗","sending":"Sending…","success":"Your free battle registration has been sent to the organiser. No payment is required to participate. Reference:","error":"We could not confirm submission. Check your connection and try again. Reference:"},"de":{"eyebrow":"SONNTAG, 28. FEBRUAR 2027 · B CLUB GENF","title":"Battle-Anmeldung · CHF 0","intro":"Melde dich kostenlos für deine Kategorie an. Vorauswahl um 11 Uhr. Super Kidz: bis einschließlich 17 Jahre.","name":"Vor- und Nachname","danceName":"Tanzname (optional)","email":"E-Mail-Adresse","category":"Kategorie","choose":"Kategorie auswählen","age":"Alter am 28. Februar 2027 (maximal 17 Jahre)","price":"Kostenlose Anmeldung: CHF 0","access":"Wer sich in der Vorauswahl nicht qualifiziert, benötigt ein Publikumsticket, um zu bleiben: CHF 20 online oder CHF 25 vor Ort.","consent":"Ich stimme der Übermittlung meiner Kontaktdaten und Kategorie über Formspree an die Association Esprit du Cercle zur Bearbeitung meiner Battle-Anmeldung zu.","submit":"Zum Battle anmelden — CHF 0","nav":"Battle-Anmeldung · CHF 0","cta":"Battle-Anmeldung · CHF 0 ↗","sending":"Wird gesendet…","success":"Deine kostenlose Battle-Anmeldung wurde an die Organisation übermittelt. Für die Teilnahme ist keine Zahlung erforderlich. Referenz:","error":"Die Übermittlung konnte nicht bestätigt werden. Prüfe deine Verbindung und versuche es erneut. Referenz:"},"it":{"eyebrow":"DOMENICA 28 FEBBRAIO 2027 · B CLUB GINEVRA","title":"Iscrizione battle · 0 CHF","intro":"Iscriviti gratuitamente nella tua categoria. Preselezioni alle 11:00. Super Kidz: fino a 17 anni inclusi.","name":"Nome e cognome","danceName":"Nome d’arte (facoltativo)","email":"Indirizzo e-mail","category":"Categoria","choose":"Scegli una categoria","age":"Età al 28 febbraio 2027 (massimo 17 anni)","price":"Iscrizione gratuita: 0 CHF","access":"Chi non supera le preselezioni deve acquistare un ingresso per rimanere tra il pubblico: 20 CHF online o 25 CHF sul posto.","consent":"Acconsento alla trasmissione dei miei dati di contatto e della categoria all’Association Esprit du Cercle tramite Formspree per gestire la mia iscrizione al battle.","submit":"Iscriviti al battle — 0 CHF","nav":"Iscrizione battle · 0 CHF","cta":"Iscrizione battle · 0 CHF ↗","sending":"Invio in corso…","success":"La tua iscrizione gratuita al battle è stata inviata all’organizzazione. Non è richiesto alcun pagamento per partecipare. Riferimento:","error":"Impossibile confermare l’invio. Controlla la connessione e riprova. Riferimento:"}};
const form=document.getElementById('battle-registration-form');
if(!form)return;
const selector=document.getElementById('language'),category=document.getElementById('battle-category'),age=document.getElementById('battle-age'),ageField=document.getElementById('battle-age-field'),status=document.getElementById('battle-registration-status'),button=form.querySelector('button[type=submit]');
const reference='BATTLE-'+crypto.randomUUID().slice(0,8).toUpperCase();
let busy=false,sent=false,statusKey='';
function refresh(){
 const t=texts[selector.value]||texts.fr;
 document.querySelectorAll('[data-b]').forEach(el=>el.textContent=t[el.dataset.b]);
 const kidz=category.value==='Super Kidz';
 ageField.hidden=!kidz;age.required=kidz;age.disabled=sent||!kidz;
 button.textContent=t[busy?'sending':'submit'];
 if(statusKey)status.textContent=t[statusKey]+' '+reference;
}
category.addEventListener('change',refresh);selector.addEventListener('change',refresh);
form.addEventListener('submit',async event=>{
 event.preventDefault();
 if(busy||sent||!form.reportValidity())return;
 const data=new FormData(form);
 data.set('reference',reference);data.set('language',selector.value);
 data.set('amount_chf','0');data.set('payment_status','Free — no payment required');
 quotedAmount=workshopPrice();busy=true;statusKey='';status.textContent='';button.disabled=true;refresh();
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),25000);
 try{
  const response=await fetch(form.action,{method:'POST',body:data,headers:{Accept:'application/json'},signal:controller.signal});
  if(!response.ok)throw new Error('Submission rejected');
  sent=true;statusKey='success';
  for(const field of form.elements)field.disabled=true;
 }catch(error){quotedAmount=null;statusKey='error';button.disabled=false;}
 finally{clearTimeout(timer);busy=false;refresh();}
});
refresh();
})();
