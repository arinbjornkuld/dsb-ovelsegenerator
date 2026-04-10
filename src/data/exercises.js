// Complete exercise data for all valid parameter combinations.
// Valid activity keys: 1_hjemme_inne, 1_hjemme_ute, 2_hjemme_inne, 2_hjemme_ute,
//                      2_klasserom, 2_jobb, gruppe_klasserom, gruppe_jobb, gruppe_hjemme_inne
// Invalid (disabled in UI): 1_klasserom, 1_jobb, gruppe_hjemme_ute

const exercises = [
  {
    tema: 'strombrudd',
    tittel: 'Langvarig strømbrudd',
    ikon: '🔦',
    scenarioVarianter: {
      kort: 'Strømmen har nettopp gått. Det er mørkt ute og kaldt. Du vet ikke når den kommer tilbake.',
      middels: 'Strømmen har vært borte i 6 timer. Mobilbatteriet er nesten tomt, og det begynner å bli kaldt inne.',
      lang: 'Det er andre dag uten strøm. Maten i kjøleskapet begynner å bli dårlig. Mobilnettet er ustabilt.',
    },
    aktiviteter: {
      '1_hjemme_inne': {
        kort: 'Finn frem lommelykt, stearinlys og fyrstikker. Sjekk at batteriene fungerer. Legg alt på ett sted som er lett å finne i mørket.',
        middels: 'Gå gjennom hjemmet ditt med kun lommelykt. Finn ut: Hvor er varme klær? Har du nok vann lagret? Har du kontanter tilgjengelig? Lag en liste over hva som mangler i beredskapslageret ditt.',
        lang: 'Simuler et strømbrudd: Slå av sikringen i 2 timer. Prøv å lage et enkelt måltid uten strøm (f.eks. med primus eller stormkjøkken). Dokumenter hva som var vanskelig og hva du trenger å skaffe.',
      },
      '1_hjemme_ute': {
        kort: 'Sjekk sikringsskapet ditt — vet du hvor det er og hvordan det fungerer? Finn ut hvor nærmeste offentlige varmestue eller tilfluktsrom er.',
        middels: 'Gå en runde i nabolaget. Finn ut: Hvor er nærmeste butikk med nødstrøm? Finnes det et felles møtepunkt? Snakk med en nabo om dere kan hjelpe hverandre ved langvarig strømbrudd.',
        lang: 'Planlegg en alternativ varmeløsning for hjemmet ditt. Undersøk: Har du ved? Fungerer peisen? Kan du bruke en gassovn trygt innendørs? Test løsningen og vurder hva du trenger å investere i.',
      },
      '2_hjemme_inne': {
        kort: 'Gå sammen gjennom beredskapsutstyret hjemme. Diskuter: Hva har vi? Hva mangler? Fordel ansvar — hvem skaffer hva?',
        middels: 'En av dere slår av lyset. Prøv å finne alt beredskapsutstyret i mørket, kun med mobillommelykt. Diskuter etterpå: Var det lett å finne? Bør ting flyttes? Lag en felles beredskapsplan.',
        lang: 'Planlegg og gjennomfør en «strømfri kveld» sammen. Ingen strøm i 3 timer. Lag mat, hold dere varme, og finn underholdning uten strøm. Evaluer etterpå hva som fungerte og hva som var utfordrende.',
      },
      '2_hjemme_ute': {
        kort: 'Gå en tur sammen og finn ut: Hvor er nærmeste tilfluktsrom? Hvor får vi informasjon hvis nettet er nede? Diskuter hva dere ville gjort først ved langvarig strømbrudd.',
        middels: 'Besøk en nabo sammen og diskuter beredskap. Har noen av dere primus, ekstra ved, eller batteridrevet radio? Kan dere lage en uformell «naboavtale» om å hjelpe hverandre?',
        lang: 'Planlegg en beredskapsdag ute: Test primusen, fyll vannkanner, og lag en prioriteringsliste for de første 24 timene uten strøm. Gå gjennom hvem i familien/vennekretsen som trenger ekstra hjelp.',
      },
      '2_klasserom': {
        kort: 'Diskuter med partneren din: Hva ville dere gjort hvis strømmen gikk på skolen akkurat nå? Lag en liste over de tre viktigste tiltakene.',
        middels: 'Lag en «strømbrudd-plan» for en familie med to barn. Fordel roller: Hvem gjør hva de første 30 minuttene? Hva gjør dere etter 6 timer? Presenter planen for klassen.',
        lang: 'Pararbeid: Undersøk sammen hva som skjedde under et reelt langvarig strømbrudd i Norge (f.eks. ekstremværet i 2024). Lag en tidslinje over hendelsene og identifiser hva folk kunne gjort bedre. Presenter funn.',
      },
      '2_jobb': {
        kort: 'Diskuter med en kollega: Hva slutter å fungere her på jobben uten strøm? Hvilke tre ting bør vi sikre først?',
        middels: 'Gjennomgå sammen: Har arbeidsplassen UPS/nødstrøm? Hvor lenge varer den? Lag en enkel prioriteringsliste over systemer og oppgaver som må sikres.',
        lang: 'Gå gjennom arbeidsplassens sårbarhet for strømbrudd som et par. Kartlegg: Hvilke systemer er kritiske? Hvem varsles? Hva er backup-planen for kommunikasjon? Lag et forslag til beredskapsplan.',
      },
      'gruppe_hjemme_inne': {
        kort: 'Samle familien/husholdningen: Diskuter hva dere ville gjort hvis strømmen gikk nå. Hvem henter lommelykt? Hvem sjekker maten? Fordel oppgaver.',
        middels: 'Gjennomfør en «strømbruddsøvelse» med alle hjemme: Slå av hovedlyset i 30 minutter. Finn beredskapsutstyr, lag en plan for kvelden, og diskuter etterpå: Hva var overraskende?',
        lang: 'Familieøvelse: Simuler et realistisk strømbrudd i 2 timer — ingen strøm, ingen lading. Lag mat sammen med alternativ metode. Hold en «krisemøte» der alle bidrar. Evaluer etterpå og oppdater beredskapsplanen.',
      },
      'gruppe_klasserom': {
        kort: 'Diskuter i gruppen: Hva er det første dere ville gjort hvis strømmen gikk akkurat nå? Hva ville vært den største utfordringen? Bli enige om tre viktige steg.',
        middels: 'Del gruppen i to. Lag et scenario: Det er vinter, strømmen har vært borte i 12 timer, og dere har kun det som er i dette rommet. Hver gruppe lager en plan for de neste 24 timene og presenterer for de andre.',
        lang: 'Rollespill: Strømmen har vært borte i 48 timer i hele kommunen. Del roller — noen er familier, noen er eldre som bor alene, noen representerer kommunen. Spill ut hvordan dere håndterer situasjonen. Diskuter: Hvem trenger mest hjelp? Hvordan organiserer man seg?',
      },
      'gruppe_jobb': {
        kort: 'Diskuter: Hva skjer med arbeidsplassen vår uten strøm? Hvilke systemer slutter å fungere? Hvem har ansvar for hva i en slik situasjon?',
        middels: 'Kartlegg arbeidsplassens sårbarhet for strømbrudd. Lag en liste: Hva er kritisk (alarmsystemer, servere, kjøling)? Hva har UPS/nødstrøm? Lag en enkel beredskapsplan med konkrete roller.',
        lang: 'Simuler et strømbrudd-scenario: Det er fredag ettermiddag, strømmen går, og det er meldt storm hele helgen. Gruppen skal lage en komplett plan: Hvem varsles? Hva sikres først? Hvordan kommuniserer vi uten e-post? Presenter og diskuter planen.',
      },
    },
    refleksjon: {
      barn: [
        'Hva ville du gjort først hvis det ble helt mørkt hjemme?',
        'Vet du hvor lommelykten er hjemme hos deg?',
        'Hvem ville du ringt hvis du trengte hjelp?',
      ],
      student: [
        'Hvilke systemer i samfunnet er avhengige av strøm?',
        'Hvordan påvirker et langvarig strømbrudd sårbare grupper i samfunnet?',
        'Hva kan du gjøre for å være bedre forberedt?',
      ],
      voksen: [
        'Hva mangler i din beredskapsplan for strømbrudd?',
        'Har du tenkt på hvordan du ville hjulpet eldre naboer eller andre sårbare?',
        'Hvor lenge klarer du deg uten strøm med det du har hjemme nå?',
      ],
      eldre: [
        'Husker du en gang strømmen var borte lenge? Hva gjorde du da?',
        'Har du noen i nærheten som kan hjelpe deg ved langvarig strømbrudd?',
        'Har du en batteridrevet radio og lommelykt lett tilgjengelig?',
      ],
    },
    tips: [
      'Ha alltid lommelykt med ekstra batterier lett tilgjengelig — ikke bare på mobilen.',
      'Fyll vannflasker og -kanner mens du har strøm. Regn 3 liter per person per dag.',
      'En batteridrevet DAB-radio er uvurderlig for å få informasjon når nettet er nede.',
      'Kontanter er viktig — kortterminaler fungerer ikke uten strøm.',
      'Hold mobilen ladet og ha en powerbank klar. Sett telefonen i strømsparemodus tidlig.',
    ],
  },
  {
    tema: 'vannbrudd',
    tittel: 'Brudd i vannforsyningen',
    ikon: '💧',
    scenarioVarianter: {
      kort: 'Kommunen melder at vannforsyningen er brutt. Det er uklart når vannet kommer tilbake.',
      middels: 'Vannet har vært borte i et halvt døgn. Du har lite lagret vann, og butikkene begynner å gå tomme.',
      lang: 'Andre dag uten vann. Kommunen sier det kan ta flere dager. Du må finne alternative løsninger.',
    },
    aktiviteter: {
      '1_hjemme_inne': {
        kort: 'Sjekk hvor mye vann du har lagret hjemme akkurat nå. Tell flasker, sjekk om du har dunker. Regn ut: Holder det i 3 dager med 3 liter per person per dag?',
        middels: 'Lag en vannplan: Kartlegg alle vannkilder i hjemmet (varmtvannsbereder, isbiter, hermetikk-væske). Beregn forbruk og lag en prioriteringsliste: drikkevann først, så matlaging, deretter hygiene.',
        lang: 'Gjennomfør en full vannberedskapsdag: Steng hovedkranen og klare deg med kun lagret vann i 4–6 timer. Loggfør forbruket. Vurder etterpå: Hvor mye vann bruker du egentlig? Hva må du endre?',
      },
      '1_hjemme_ute': {
        kort: 'Finn ut: Hvor er nærmeste vannpost eller alternativ vannkilde i nærområdet? Har kommunen en plan for vanndistribusjon? Søk opp på kommunens nettsider.',
        middels: 'Gå en runde og kartlegg vannkilder i nabolaget: bekker, brønner, regnvannsoppsamling. NB: Vann fra naturen må renses. Finn ut om du har utstyr til vannrensing.',
        lang: 'Besøk en friluftsbutikk eller sjekk på nett: Hva finnes av vannrenseutstyr? Sammenlign filter, rensetabletter og koking. Test én metode og vurder om du bør investere i dette.',
      },
      '2_hjemme_inne': {
        kort: 'Gå gjennom vannlageret sammen. Diskuter: Har vi nok? Hvor kan vi skaffe mer? Bli enige om en plan for å alltid ha minimum 3 dagers vann lagret.',
        middels: 'Regn ut familiens vannforbruk for én dag — drikke, matlaging, tannpuss, toalett. Diskuter: Hva kan vi kutte? Hva er absolutt nødvendig? Lag en rasjoneringsplan.',
        lang: 'Lag mat sammen uten rennende vann. Bruk kun lagret vann — sparsomt. Diskuter etterpå: Hva lærte vi? Hva var overraskende vanskelig? Oppdater beredskapslageret basert på erfaringen.',
      },
      '2_hjemme_ute': {
        kort: 'Gå sammen til nærmeste butikk og kjøp vann til beredskapslageret. Snakk om: Hvor mange liter trenger vi egentlig? Hvor lagrer vi det?',
        middels: 'Finn sammen ut hvor kommunens vannfordelingspunkter ville vært ved krise. Sjekk kommunens beredskapsplan på nett. Diskuter: Hvordan ville vi fraktet vannet hjem?',
        lang: 'Planlegg en praktisk beredskapsøvelse: Gå til en vannkilde, hent vann, og test å rense det (koking eller rensetabletter). Diskuter hygiene og helsehensyn ved alternativt vann.',
      },
      '2_klasserom': {
        kort: 'Diskuter i par: Hva bruker vi vann til i løpet av én dag? Lag en felles liste og ranger fra viktigst til minst viktig.',
        middels: 'Pararbeid: Regn ut hvor mye vann en gjennomsnittlig norsk husholdning bruker daglig. Sammenlign med DSBs anbefaling for beredskapslagring (9 liter per person). Presenter funn.',
        lang: 'Lag sammen en detaljert «vannkriseplan» for en tenkt husholdning: Rasjonering, alternative kilder, hygiene uten rennende vann. Presenter planen for klassen og diskuter utfordringene.',
      },
      '2_jobb': {
        kort: 'Diskuter med en kollega: Hva på arbeidsplassen er avhengig av vann? Toaletter, kantine, kjøling — hva påvirkes først?',
        middels: 'Kartlegg sammen arbeidsplassens vannbehov. Hvor mange liter brukes daglig? Hva er kritisk (sprinkleranlegg, kjøling)? Lag en enkel oversikt.',
        lang: 'Lag en beredskapsplan for arbeidsplassen ved vannbrudd: Hvem varsles? Stenges bygget? Hva med ansatte med spesielle helsebehov? Presenter forslaget for ledelsen.',
      },
      'gruppe_hjemme_inne': {
        kort: 'Samle alle hjemme: Åpne skap og tell alt drikkevann dere har. Diskuter: Hvor lenge holder det? Hvem har ansvar for å handle inn mer?',
        middels: 'Familieøvelse: Steng kranen og klare dere med kun lagret vann i 2 timer. Hvert familiemedlem logger sitt forbruk. Diskuter etterpå: Var det overraskende mye?',
        lang: 'Gjennomfør en «vannfri dag» med familien. Alle samarbeider om å bruke minimalt med lagret vann. Lag mat, hold hygiene, fordel rettferdig. Evaluer: Hvor mye trengte dere? Oppdater beredskapslageret.',
      },
      'gruppe_klasserom': {
        kort: 'Diskuter: Hva bruker vi vann til i løpet av én dag? Lag en liste og ranger fra viktigst til minst viktig. Bli enige om hva som kuttes først ved vannmangel.',
        middels: 'Del klassen i grupper. Hver gruppe representerer en husholdning med 4 personer og 20 liter vann. Lag en plan for 3 dager. Presenter og sammenlign løsningene.',
        lang: 'Rollespill: Kommunen har vært uten vann i 3 dager. Del roller — familier, vannverk, helsepersonell, eldre. Spill ut utfordringene: Hvem prioriteres? Hvordan fordeles vann rettferdig? Hva med sykehus og skoler?',
      },
      'gruppe_jobb': {
        kort: 'Diskuter: Hva skjer på arbeidsplassen uten vann? Toaletter, kantine, brannslokkeutstyr — hva påvirkes? Hvem tar ansvar for hva?',
        middels: 'Kartlegg arbeidsplassens vannbehov: Hvor mye vann trenger vi daglig? Hva er kritisk (sprinkleranlegg, kjøling)? Lag en prioriteringsliste og en enkel beredskapsplan.',
        lang: 'Scenario: Vannet blir borte midt i arbeidsdagen og kommer ikke tilbake på 48 timer. Gruppen lager en komplett handlingsplan: Stenges arbeidsplassen? Hvem varsles? Hva med ansatte med helsebehov? Presenter planen.',
      },
    },
    refleksjon: {
      barn: [
        'Hva bruker du vann til hver dag som du kanskje ikke tenker over?',
        'Hva ville du drukket hvis det ikke kom vann i springen?',
        'Hvordan kunne du spart på vann hvis du hadde veldig lite?',
      ],
      student: [
        'Hvordan er vannforsyningen i kommunen din organisert? Hva kan gå galt?',
        'Hvilke samfunnsfunksjoner er helt avhengige av rent vann?',
        'Hva er forskjellen på vannmangel i Norge og i land med mindre infrastruktur?',
      ],
      voksen: [
        'Hvor mange liter vann har du lagret hjemme akkurat nå? Er det nok for 3 dager?',
        'Har du noen plan for vannforsyning i en krise, utover å stole på kommunen?',
        'Hva ville du gjort for å ivareta hygiene uten rennende vann?',
      ],
      eldre: [
        'Husker du at vannet har vært borte over lengre tid der du bor? Hva skjedde?',
        'Har du noen som kan hjelpe deg med å hente vann hvis det blir nødvendig?',
        'Har du medisiner som krever vann for tilberedning?',
      ],
    },
    tips: [
      'DSB anbefaler å lagre minimum 9 liter vann per person — det dekker 3 dager med 3 liter daglig.',
      'Varmtvannsberederen din inneholder 50–200 liter brukbart vann — lær deg hvordan du tapper den.',
      'Aldri drikk vann fra ukjent kilde uten rensing. Koking i minst 3 minutter dreper de fleste bakterier.',
      'Ha rensetabletter eller et vannfilter i beredskapslageret ditt.',
      'Fyll badekar og bøtter tidlig hvis du får varsel om mulig vannbrudd — det kan brukes til toalettspyling.',
    ],
  },
  {
    tema: 'evakuering',
    tittel: 'Evakuering fra bolig',
    ikon: '🏃',
    scenarioVarianter: {
      kort: 'Det lukter røyk i oppgangen. Brannalarmen går. Du må ut raskt.',
      middels: 'Politiet banker på døren: Området må evakueres på grunn av gasslekkasje. Du har 15 minutter.',
      lang: 'Flomvarsel: Kommunen ber alle i ditt område om å evakuere til høyere grunn innen 2 timer. Du vet ikke når du kan komme tilbake.',
    },
    aktiviteter: {
      '1_hjemme_inne': {
        kort: 'Gå gjennom boligen og finn alle utganger (dører, vinduer). Sjekk at de lar seg åpne. Planlegg to ulike rømningsveier fra soverommet ditt.',
        middels: 'Lag en «krisebag»: Pakk en sekk med det viktigste du trenger for 24 timer borte — ID, medisiner, lader, varme klær, vann, litt mat. Sett den ved utgangen.',
        lang: 'Gjennomfør en fullstendig evakueringsøvelse: Start en timer, pakk krisebagen, sikre viktige dokumenter (eller ta bilde av dem), steng av vann og gass, og forlat boligen. Mål tiden. Evaluer: Hva tok for lang tid?',
      },
      '1_hjemme_ute': {
        kort: 'Gå til det avtalte møtepunktet for nabolaget ditt (eller velg ett). Sjekk: Er det logisk? Lett å finne? Kjent for alle i husstanden?',
        middels: 'Gå gjennom evakueringsruten fra hjemmet til et trygt sted. Kartlegg: Finnes det hindringer? Er ruten tilgjengelig for barn, eldre, eller personer med nedsatt funksjonsevne?',
        lang: 'Planlegg to ulike evakueringsruter fra hjemmet: én til fots, én med bil. Gå/kjør begge. Vurder: Hvilken er raskest? Safest? Hva hvis hovedveien er sperret?',
      },
      '2_hjemme_inne': {
        kort: 'Gå gjennom boligen sammen og finn alle rømningsveier. Avtal et møtepunkt utenfor. Sjekk at dere begge vet hvor brannslokkeren er.',
        middels: 'Pakk hver deres krisebag og sammenlign. Har dere alt dere trenger? Fordel ansvar: Hvem tar dokumenter? Hvem tar førstehjelp? Hvem sørger for kjæledyr?',
        lang: 'Gjennomfør en felles evakueringsøvelse: Sett en alarm, og prøv å være ute av boligen med krisebager på under 10 minutter. Diskuter etterpå: Hva gikk bra? Hva var kaotisk? Lag en oppdatert plan.',
      },
      '2_hjemme_ute': {
        kort: 'Gå sammen til det nærmeste evakueringsstedet i kommunen. Vet dere begge hvor det er? Diskuter hva dere ville tatt med om dere hadde 5 minutter.',
        middels: 'Gå evakueringsruten sammen og vurder den kritisk. Er den trygg? Hva med rullestolbrukere? Finn et alternativt sted å søke tilflukt.',
        lang: 'Planlegg en full evakuering: Pakk bilen med kriseutstyr, kjør ruten til det planlagte tilfluktsstedet. Har vi nok drivstoff? Mat for 24 timer? Lag en skriftlig familieplan.',
      },
      '2_klasserom': {
        kort: 'Diskuter med partneren: Hva ville dere tatt med i en krisebag? Bli enige om de 5 viktigste tingene.',
        middels: 'Pararbeid: Planlegg en evakuering fra skolen for et gitt scenario (brann, flom, gasslekkasje). Lag rute, møtepunkt, og ansvarsliste. Presenter for klassen.',
        lang: 'Lag sammen en detaljert evakueringsplan for en tenkt boligblokk med 20 leiligheter. Hvem trenger ekstra hjelp? Hvor er flaskehalser? Lag et visuelt kart over rømningsveier.',
      },
      '2_jobb': {
        kort: 'Gå gjennom rømningsveiene sammen med en kollega. Kjenner dere begge alle utgangene? Hvor er møtepunktet?',
        middels: 'Gjennomfør en skrivebords-evakueringsøvelse for to: Scenario er brann i nabobygget. Diskuter: Hvem varsler? Hvem hjelper besøkende? Hvor møtes vi?',
        lang: 'Planlegg og dokumenter en evakueringsprosedyre for avdelingen. Inkluder varsling, rømningsveier, opptelling, og ansvar for besøkende. Presenter forslaget til leder.',
      },
      'gruppe_hjemme_inne': {
        kort: 'Samle familien og gå gjennom: Kjenner alle rømningsveiene? Hvor er møtepunktet? Hvem tar med hva? 2 minutter per person til å forklare sin rolle.',
        middels: 'Familieøvelse: Sett alarmen — alle skal være ute med krisebag innen 5 minutter. Debrief etterpå: Var alle klare? Hva må flyttes nærmere døren?',
        lang: 'Full evakueringsøvelse for familien: Scenario er gasslekkasje. Øv på varsling, pakking, sikring av boligen, og forflytning til møtepunkt. Evaluer tidsbruk og forbedringspunkter.',
      },
      'gruppe_klasserom': {
        kort: 'Diskuter: Hva ville dere tatt med i en krisebag? Bli enige om de 5 viktigste tingene. Er noe overraskende?',
        middels: 'Del gruppen i lag. Hvert lag planlegger en evakuering fra skolen for et gitt scenario (brann, flom, gasslekkasje). Presenter planen: Rute, møtepunkt, hvem trenger ekstra hjelp?',
        lang: 'Fullskala planøvelse: Klassen er en bydel som må evakueres. Del roller (familier, brannvesen, politi, sykehjem). Planlegg evakueringen steg for steg. Presenter og diskuter.',
      },
      'gruppe_jobb': {
        kort: 'Diskuter: Kjenner alle rømningsveiene her? Er det noen som har ansvar for evakuering? Gå gjennom branninstruksen sammen.',
        middels: 'Gjennomfør en skrivebords-evakueringsøvelse: Scenario er brann i nabobygget. Hvem varsler? Hvem hjelper besøkende? Hvor er møtepunktet?',
        lang: 'Planlegg og gjennomfør en realistisk evakueringsøvelse for arbeidsplassen. Inkluder varsling, evakuering, opptelling, og tilbakemelding. Evaluer: Hva fungerte? Hva må forbedres?',
      },
    },
    refleksjon: {
      barn: [
        'Hva ville du tatt med deg hvis du måtte forlate huset veldig fort?',
        'Vet du hvor du skal møte familien din hvis dere blir skilt?',
        'Hva gjør du hvis du hører brannalarmen og det er røyk i gangen?',
      ],
      student: [
        'Hvordan er evakueringsplanene der du bor — hybel, kollektiv, studentbolig?',
        'Hva er forskjellen på å evakuere fra brann vs. flom?',
        'Hvilke grupper i samfunnet er mest sårbare ved evakuering, og hvorfor?',
      ],
      voksen: [
        'Har du en oppdatert krisebag klar? Når sjekket du den sist?',
        'Har familien din et avtalt møtepunkt og en kommunikasjonsplan?',
        'Er viktige dokumenter digitalisert eller lett tilgjengelige?',
      ],
      eldre: [
        'Har du noen som kan hjelpe deg med å komme deg ut raskt?',
        'Er medisinene dine samlet på ett sted slik at de er lette å ta med?',
        'Kjenner du til evakueringsrutene der du bor?',
      ],
    },
    tips: [
      'Ha en ferdigpakket krisebag ved utgangen. Sjekk innholdet to ganger i året.',
      'Ta bilde av viktige dokumenter (pass, forsikringspapirer, resepter) og lagre i skyen.',
      'Avtal et møtepunkt med familien — både nær hjemmet og et lenger unna.',
      'Lær deg to rømningsveier fra hvert rom i boligen din.',
      'Ikke bruk heis ved brann. Lukk dører bak deg for å bremse røyk og ild.',
    ],
  },
  {
    tema: 'beredskapslageret',
    tittel: 'Beredskapslageret hjemme',
    ikon: '🎒',
    scenarioVarianter: {
      kort: 'Du leser i nyhetene at det er varslet ekstremvær som kan føre til strømbrudd og stengte veier.',
      middels: 'Naboen forteller at kommunen anbefaler alle å ha forsyninger for minimum 3 dager. Du er usikker på hva du egentlig har hjemme.',
      lang: 'Myndighetene anbefaler nå at alle husstander har forsyninger for 7 dager. Du bestemmer deg for å ta en grundig gjennomgang.',
    },
    aktiviteter: {
      '1_hjemme_inne': {
        kort: 'Åpne skapene og sjekk: Har du mat som ikke trenger kjøling? Nok vann? Lommelykt og batterier? Kryss av på DSBs sjekkliste.',
        middels: 'Gå systematisk gjennom DSBs beredskapslager: Vann (9L per person), mat for 3 dager, medisiner, lommelykt, radio, fyrstikker, kontanter, varme klær. Lag en handleliste.',
        lang: 'Gjennomfør en komplett «beredskapsrevisjon»: Gå gjennom alt, sjekk holdbarhetsdatoer, organiser på ett sted, og lag en rotasjonsplan. Sett påminnelse for neste sjekk om 6 måneder.',
      },
      '1_hjemme_ute': {
        kort: 'Gå til nærmeste butikk og kjøp tre ting du mangler i beredskapslageret. Prioriter: Vann, lommelykt, hermetikk.',
        middels: 'Besøk en friluftsbutikk og sammenlign beredskapspakker — hva inneholder de? Hva mangler? Lag din egen tilpassede pakke.',
        lang: 'Lag et komplett beredskapslager: Handleliste basert på DSBs anbefalinger, kjøp inn alt som mangler, organiser hjemme. Dokumenter med bilder.',
      },
      '2_hjemme_inne': {
        kort: 'Åpne skapene sammen og sjekk beredskapslageret. Diskuter: Hva har vi? Hva mangler? Lag en felles handleliste.',
        middels: 'Gå gjennom DSBs sjekkliste sammen. Fordel ansvar: Hvem kjøper vann? Hvem sjekker holdbarhetsdatoer? Lag en felles plan.',
        lang: 'Gjør en «beredskapskveld»: Rydd ut et skap til beredskapsutstyr. Organiser alt, lag en komplett handleliste, og planlegg innkjøp. Sett kalendervarsel.',
      },
      '2_hjemme_ute': {
        kort: 'Gå til butikken sammen og kjøp de tre viktigste tingene dere mangler i beredskapslageret.',
        middels: 'Besøk en friluftsbutikk sammen og se på beredskapsutstyr. Diskuter: Hva er verdt å investere i? Kjøp det viktigste.',
        lang: 'Planlegg et komplett beredskapslager for husholdningen. Besøk butikker, sammenlign priser, handl inn. Organiser hjemme etterpå.',
      },
      '2_klasserom': {
        kort: 'Diskuter i par: Hva tror dere de fleste har hjemme? Hva mangler? Lag en «topp 5 ting alle bør ha»-liste.',
        middels: 'Pararbeid: Lag et beredskapslager for en student på budsjett (500 kr). Hva får du med? Presenter løsningen og sammenlign med andre par.',
        lang: 'Design sammen et «beredskapsstartpakke» for unge voksne på hybel. Hva bør den inneholde? Hva koster det? Lag en presentasjon som kan deles med medstudenter.',
      },
      '2_jobb': {
        kort: 'Diskuter med en kollega: Har arbeidsplassen et beredskapslager? Hva inneholder det? Er det tilstrekkelig?',
        middels: 'Gjennomgå arbeidsplassens beredskapsskap sammen. Sjekk: Førstehjelp? Vann? Lommelykter? Lag en sjekkliste og identifiser hull.',
        lang: 'Lag sammen en komplett oversikt over arbeidsplassens beredskapsbehov. Definer innkjøpsliste, ansvarsroller og vedlikeholdsplan. Presenter for ledelsen.',
      },
      'gruppe_hjemme_inne': {
        kort: 'Familiesjekk: Alle går til «sitt» skap og finner beredskapsutstyr. Samle alt på bordet. Hva har vi? Hva mangler? Fordel innkjøpsansvar.',
        middels: 'Familieøvelse: Lag en felles beredskapsoversikt. Hver person bidrar: mat, vann, medisiner, utstyr. Organiser alt på ett sted. Diskuter hva som mangler.',
        lang: 'Beredskapsdag for hele familien: Gå gjennom alt utstyr, sjekk datoer, sorter og organiser. Inkluder barna — la dem velge sin egen «krisebag». Lag en plan for halvårlig sjekk.',
      },
      'gruppe_klasserom': {
        kort: 'Diskuter i gruppen: Hva tror dere de fleste har hjemme? Hva mangler? Lag en «topp 5»-liste.',
        middels: 'Del gruppen i «husholdninger» med ulike budsjett (500, 1000, 2000 kr). Lag et beredskapslager innenfor budsjettet. Presenter og sammenlign.',
        lang: 'Prosjekt: Design et «beredskapsstartpakke» for studenter. Hva bør den inneholde? Hva koster det? Lag en presentasjon som kan deles.',
      },
      'gruppe_jobb': {
        kort: 'Diskuter: Har arbeidsplassen et beredskapslager? Hva inneholder det? Hvem har ansvar?',
        middels: 'Gjennomgå arbeidsplassens beredskapsplan og -utstyr. Lag sjekkliste: Førstehjelp? Vann? Lommelykter? Identifiser hull.',
        lang: 'Lag en komplett beredskapsplan for arbeidsplassen: Kartlegg behov, lag innkjøpsliste, definer roller, lag vedlikeholdsplan. Presenter for ledelsen.',
      },
    },
    refleksjon: {
      barn: [
        'Hvis du kunne velge 3 ting å ha i en krisebag, hva ville du valgt?',
        'Hvorfor er det lurt å ha mat og vann lagret hjemme?',
        'Hva ville vært vanskeligst å klare seg uten i 3 dager?',
      ],
      student: [
        'Er det realistisk for studenter å ha et beredskapslager? Hva er minimumspakken?',
        'Hvordan kan man bygge beredskap på et stramt budsjett?',
        'Hva sier det om samfunnets sårbarhet at myndighetene anbefaler 7 dagers lagring?',
      ],
      voksen: [
        'Når sjekket du sist holdbarhetsdatoene i beredskapslageret ditt?',
        'Har du tenkt på spesielle behov — medisiner, babymat, dyrefôr?',
        'Er beredskapslageret ditt lett tilgjengelig, eller ligger det gjemt bort?',
      ],
      eldre: [
        'Har du nok av medisinene dine til å klare deg noen dager ekstra?',
        'Er maten i beredskapslageret enkel å tilberede uten strøm?',
        'Har du noen som kan hjelpe deg med å handle inn beredskapsutstyr?',
      ],
    },
    tips: [
      'DSBs oppdaterte anbefaling er forsyninger for minst 7 dager — start med 3 og bygg opp.',
      'Roter matvarene: Bruk det eldste først og erstatt med nytt. Merk med dato.',
      'Husk medisiner, hygieneprodukter og kopier av viktige dokumenter.',
      'Et førstehjelpsskrin bør alltid være en del av beredskapslageret.',
      'Tenk på hele husstanden — inkludert babyer, kjæledyr og personer med spesielle behov.',
    ],
  },
  {
    tema: 'kommunikasjon',
    tittel: 'Kommunikasjon uten mobilnett',
    ikon: '📻',
    scenarioVarianter: {
      kort: 'Mobilnettet har falt ut. Du klarer ikke ringe, sende meldinger eller bruke internett.',
      middels: 'Mobilnettet har vært nede i 6 timer. Du vet ikke hva som skjer, og du er bekymret for familien.',
      lang: 'Andre dag uten mobilnett og internett. Rykter sprer seg i nabolaget. Du trenger pålitelig informasjon.',
    },
    aktiviteter: {
      '1_hjemme_inne': {
        kort: 'Finn ut: Har du en DAB-radio? Sjekk at den fungerer og at du har batterier. Finn NRK P1 — dette er kriseinformasjonskanalen.',
        middels: 'Lag en kommunikasjonsplan: Skriv ned viktige telefonnumre på papir. Finn ut hvor du kan få informasjon uten internett: radio, oppslagstavler, kommunehuset.',
        lang: 'Test en hel dag uten mobiltelefon. Bruk kun DAB-radio for nyheter. Dokumenter: Klarte du å holde deg orientert? Hva var vanskeligst?',
      },
      '1_hjemme_ute': {
        kort: 'Gå til en nabo og avtal et enkelt signalsystem: «Hvis det er krise, møtes vi ved postkassene kl. 9 og 17».',
        middels: 'Gå en runde i nabolaget: Er det noen som har walkie-talkie, amatørradio, eller fasttelefon? Kartlegg alternative kommunikasjonskanaler.',
        lang: 'Besøk kommunehuset eller sjekk kommunens nettsider: Hva er planen for krisekommunikasjon? Hvor settes det opp informasjonspunkter? Lag en oversikt.',
      },
      '2_hjemme_inne': {
        kort: 'Skriv ned hverandres viktigste kontaktpersoner — for hånd. Diskuter: Hvis mobilen dør, hvordan finner vi hverandre?',
        middels: 'Lag en felles kommunikasjonsplan: Avtal møtepunkter, tidspunkter, og alternative kontaktmetoder. Sjekk DAB-radio og batterier.',
        lang: 'Test en kveld uten telefoner. Bruk kun radio for nyheter. Diskuter etterpå: Hva savnet dere mest? Oppdater kommunikasjonsplanen.',
      },
      '2_hjemme_ute': {
        kort: 'Gå sammen og avtal med 2–3 naboer: Hvordan kommuniserer vi uten mobil? Et fast møtepunkt og tidspunkt kan være nok.',
        middels: 'Gå til en elektronikkbutikk og se på DAB-radioer og walkie-talkier. Diskuter hva som er verdt å investere i.',
        lang: 'Organiser et uformelt «naboberedskap»-møte: Inviter naboer, diskuter kommunikasjon uten nett, avtal møtepunkter og lag en enkel plan.',
      },
      '2_klasserom': {
        kort: 'Diskuter i par: Kan du telefonnummeret til familien din utenat? Skriv ned de 5 viktigste numrene fra minnet.',
        middels: 'Pararbeid: Design et «krisekommunikasjonssystem» for et nabolag uten teknologi. Presenter den kreative løsningen for klassen.',
        lang: 'Undersøk sammen: Hvordan kommuniserte folk under kriser før mobilalderen? Finn eksempler fra norsk historie. Lag en presentasjon med lærdom for i dag.',
      },
      '2_jobb': {
        kort: 'Diskuter med en kollega: Hvordan når vi hverandre hvis e-post, Teams og mobil er nede? Har vi en backup?',
        middels: 'Kartlegg sammen arbeidsplassens kommunikasjonslinjer. Hvem MÅ vi nå? Hvordan uten digital kommunikasjon? Lag en analog backup-plan.',
        lang: 'Lag en komplett plan for kommunikasjon uten digitale verktøy: Bud, oppslagstavler, møtepunkter, varslingskjeder. Presenter og test deler av den.',
      },
      'gruppe_hjemme_inne': {
        kort: 'Samle familien: Kan alle viktige telefonnumre utenat? Test hverandre! Skriv ned de viktigste på en lapp ved døren.',
        middels: 'Familieøvelse: Lag en kommunikasjonsplan for hele familien. Avtal møtepunkt, tidspunkter, og hvem som kontakter hvem. Skriv den ned og heng den opp.',
        lang: 'Familiens «radiosøndag»: Slå av alle telefoner i 3 timer. Bruk DAB-radio for nyheter. Diskuter etterpå: Hva var vanskelig? Hva kan vi endre? Oppdater familiens beredskapsplan.',
      },
      'gruppe_klasserom': {
        kort: 'Diskuter: Hvordan ville dere funnet ut hva som skjer uten internett eller mobil? Lag en liste over alternative informasjonskilder.',
        middels: 'Del klassen i grupper. Hver gruppe designer et «krisekommunikasjonssystem» for et nabolag uten teknologi. Presenter og stem på den beste.',
        lang: 'Rollespill: Mobilnettet er nede i hele kommunen. Gruppen er en krisestab som skal informere innbyggerne. Uten internett eller SMS — hvordan? Planlegg og spill ut.',
      },
      'gruppe_jobb': {
        kort: 'Diskuter: Hvordan kommuniserer vi internt hvis e-post, Teams og mobil er nede? Har vi en backup-plan?',
        middels: 'Kartlegg arbeidsplassens kommunikasjonslinjer. Hvem MÅ nås? Hvordan uten digital kommunikasjon? Lag en analog backup-plan.',
        lang: 'Scenario: All digital kommunikasjon nede i 48 timer. Lag en komplett plan for intern og ekstern kommunikasjon. Test deler av den.',
      },
    },
    refleksjon: {
      barn: [
        'Kan du telefonnummeret til mamma eller pappa utenat?',
        'Hva ville du gjort for å snakke med en venn uten telefon?',
        'Har du noen gang brukt en walkie-talkie?',
      ],
      student: [
        'Hvor avhengig er du av mobilen? Hva om den forsvant i 48 timer?',
        'Hva er forskjellen på informasjon via sosiale medier vs. offisielle kanaler i en krise?',
        'Hvordan spredte folk informasjon før mobiltelefonene?',
      ],
      voksen: [
        'Kan du de viktigste telefonnumrene utenat?',
        'Har familien din en avtalt plan for kontakt uten telefon?',
        'Har du en DAB-radio, og vet du hvordan du finner NRK P1?',
      ],
      eldre: [
        'Husker du hvordan man kommuniserte under tidligere kriser?',
        'Har du en radio som virker, og vet du hvor batteriene er?',
        'Kjenner naboene dine til at du bor alene, slik at de kan sjekke deg?',
      ],
    },
    tips: [
      'En batteridrevet DAB-radio er det viktigste kommunikasjonsverktøyet i en krise. NRK P1 er hovedkanalen.',
      'Skriv viktige telefonnumre på papir — mobilens kontaktliste hjelper ikke uten strøm.',
      'Avtal faste møtepunkter og tidspunkter med familien i tilfelle dere ikke kan ringe.',
      'Walkie-talkier kan fungere godt i nabolag og på kort avstand.',
      'Sjekk kommunens kriseinfo-side NÅ — så vet du hvor du finner den når du trenger den.',
    ],
  },
  {
    tema: 'ekstremvaer',
    tittel: 'Ekstremvær',
    ikon: '🌊',
    scenarioVarianter: {
      kort: 'Rødt farevarsel for kraftig storm i ditt område. Vindkast opp mot 40 m/s er ventet.',
      middels: 'Stormen har herjet i flere timer. Trær har falt, strømmen er borte, og veiene er stengt.',
      lang: 'Flomvarsel: Elven stiger raskt. Kommunen ber folk i lavereliggende områder om å være klare til evakuering.',
    },
    aktiviteter: {
      '1_hjemme_inne': {
        kort: 'Gå gjennom «værvett»-sjekklisten: Sikre løse gjenstander ute, sjekk at vinduer er lukket, finn lommelykt og radio.',
        middels: 'Lag en handlingsplan: FØRST sikre ute, DERETTER forberede inne, TIL SLUTT holde deg oppdatert via radio. Sjekk beredskapsutstyret og fyll opp vann.',
        lang: 'Komplett stormforberedelse: Sikre utendørs, trekk fra vinduer, forbered nødbelysning, fyll badekar med vann, lag mat uten strøm, ha klar krisebag.',
      },
      '1_hjemme_ute': {
        kort: 'Sjekk: Er det løse gjenstander som kan blåse vekk? Hagemøbler, søppeldunker, trampoliner? Sikre eller ta dem inn.',
        middels: 'Sjekk rundt huset: Takstein, takrenner, gjerder — er noe løst? Sjekk at kjelleren har fungerende drenering. Finn ut om du bor i flom-/skredutsatt område (NVE).',
        lang: 'Kartlegg hjemmets sårbarhet for ekstremvær: Tak, vinduer, kjeller, trær. Lag en prioritert liste over forbedringer. Sjekk forsikringen — dekker den flom?',
      },
      '2_hjemme_inne': {
        kort: 'Gå gjennom stormsjekklisten sammen: Vinduer lukket? Enheter ladet? Lommelykt klar? Fordel oppgaver.',
        middels: 'Lag en felles stormplan: Hvem sikrer hva? Prioritet 1, 2, 3? Sjekk beredskapslager og radio. Avtal hva dere gjør hvis dere mister kontakt.',
        lang: 'Forbered dere sammen på stormscenario: Sikre utendørs, forbered innendørs, pakk krisebag. Diskuter: Hva hvis taket lekker? Hva hvis vi må evakuere? Lag skriftlig plan.',
      },
      '2_hjemme_ute': {
        kort: 'Gå rundt huset sammen og sikre alt som kan blåse vekk. Sjekk taket visuelt. Flytt bilen vekk fra trær.',
        middels: 'Sjekk nabolaget for åpenbare farer: Løse gjenstander, dårlige trær, tette sluk. Snakk med naboer — noen som trenger hjelp?',
        lang: 'Kartlegg nabolagets sårbarhet: Trær som kan falle? Områder som oversvømmes? Sjekk NVEs flomkart. Organiser felles forberedelse med naboene.',
      },
      '2_klasserom': {
        kort: 'Diskuter i par: Hva er forskjellen på gult, oransje og rødt farevarsel? Hva bør man gjøre på hvert nivå?',
        middels: 'Pararbeid: Undersøk sammen et reelt ekstremværhendelse i Norge (f.eks. Hans 2023). Kartlegg: Hva skjedde? Hva gikk galt? Hva fungerte? Presenter funn.',
        lang: 'Lag sammen en «ekstremvær-beredskapsguide» for studenter. Inkluder: Farevarsler, sjekklister, rømningsruter, viktige lenker. Design den som en enkel brosjyre.',
      },
      '2_jobb': {
        kort: 'Diskuter med en kollega: Hva er arbeidsplassens plan ved ekstremvær? Stenger vi? Hvem bestemmer? Hvordan varsles ansatte?',
        middels: 'Gå gjennom arbeidsplassens sårbarhet sammen: Tak, vinduer, IT, strøm. Lag en sjekkliste for «stormforberedelse» for deres lokaler.',
        lang: 'Scenario: Rødt farevarsel for i morgen. Lag en komplett plan: Hvem kommer? Hva sikres? Hjemmekontor? Kundemøter? Presenter for ledelsen.',
      },
      'gruppe_hjemme_inne': {
        kort: 'Familiesjekk: Er alle vinduer lukket? Har vi lommelykt? Er mobilen ladet? Fordel oppgaver — en sjekker ute, en sjekker inne.',
        middels: 'Familieøvelse: Stormforberedelse som team. Gå gjennom sjekklisten sammen, sikre alt utendørs, forbered innendørs. Avtal: Hva gjør vi hvis strømmen går?',
        lang: 'Full stormøvelse for familien: Forbered hjemmet, pakk krisebag, avtal kommunikasjonsplan, og simuler at strømmen går i 1 time. Evaluer: Var vi klare?',
      },
      'gruppe_klasserom': {
        kort: 'Diskuter: Hva er forskjellen på gult, oransje og rødt farevarsel? Lag en felles huskeliste for hvert nivå.',
        middels: 'Del gruppen: Hvert lag forbereder seg på ulikt vær — storm, flom, snøkaos. Lag handlingsplan for «de siste 2 timene før det treffer». Presenter.',
        lang: 'Rollespill: Dere er kommunens krisestab under en 100-årsflom. Del roller. Hva prioriterer dere? Hvem evakueres først? Hvordan informerer dere? Gjennomfør og evaluer.',
      },
      'gruppe_jobb': {
        kort: 'Diskuter: Hva er arbeidsplassens plan ved ekstremvær? Stenger vi? Hvem bestemmer? Hvordan varsles ansatte?',
        middels: 'Gå gjennom arbeidsplassens sårbarhet: Tak, vinduer, IT, strøm. Lag en sjekkliste for stormforberedelse tilpasset lokalet.',
        lang: 'Scenario: Rødt farevarsel for i morgen. Lag komplett plan: Hvem kommer? Hva sikres? Hjemmekontor? Kundemøter? Presenter for ledelsen.',
      },
    },
    refleksjon: {
      barn: [
        'Hva gjør du hvis det stormer veldig og du er alene hjemme?',
        'Vet du hva et farevarsel er? Hvor finner du det?',
        'Hva ville vært skumlest med en veldig stor storm?',
      ],
      student: [
        'Hvordan påvirker klimaendringene hyppigheten av ekstremvær i Norge?',
        'Hvilke deler av infrastrukturen er mest sårbare for ekstremvær?',
        'Hva er kommunens ansvar vs. den enkeltes ansvar?',
      ],
      voksen: [
        'Dekker forsikringen din flom og naturskade?',
        'Vet du om du bor i et flom-, skred- eller stormfloutsatt område?',
        'Har du en plan for familien ved rødt farevarsel?',
      ],
      eldre: [
        'Husker du et spesielt kraftig uvær? Hva gjorde du?',
        'Har du noen som kan hjelpe deg med å sikre huset?',
        'Vet du hvor du finner oppdatert farevarsling?',
      ],
    },
    tips: [
      'Følg med på yr.no og varsom.no for oppdaterte farevarsler.',
      'Sikre løse gjenstander FØR stormen — hagemøbler, trampoliner, søppeldunker.',
      'Hold deg innendørs under stormen. Unngå vinduer og glassdører.',
      'Ha full tank på bilen i utsatte områder — du kan trenge å evakuere.',
      'Sjekk NVEs kart (nve.no) for flom- og skredutsatte områder.',
    ],
  },
  {
    tema: 'forstehjelp',
    tittel: 'Førstehjelp i hverdagen',
    ikon: '🩹',
    scenarioVarianter: {
      kort: 'En person i nærheten faller plutselig om. Du er den nærmeste.',
      middels: 'Et barn har skadet seg i parken — det blør kraftig fra et kutt. Foreldrene er ikke i nærheten.',
      lang: 'Under en tur i skogen får vennen din en alvorlig allergisk reaksjon. Dere er 30 minutter fra nærmeste vei.',
    },
    aktiviteter: {
      '1_hjemme_inne': {
        kort: 'Finn førstehjelpsskrinnet ditt. Sjekk innholdet: Har du plaster, bandasje, saks, desinfeksjon? Er noe utløpt? Lag en liste over hva som mangler.',
        middels: 'Øv på stabil sideleie med en pute eller bamse. Repeter: Sjekk bevissthet → Åpne luftveier → Ring 113. Gjør dette til det sitter i ryggmargen.',
        lang: 'Gjennomfør en komplett førstehjelps-repetisjon: Hjerte-lungeredning (bruk YouTube-instruksjon), stabil sideleie, sårbehandling, og håndtering av sjokk. Test deg selv: Husker du rekkefølgen?',
      },
      '1_hjemme_ute': {
        kort: 'Finn ut: Hvor er nærmeste hjertestarter (AED) i nabolaget ditt? Søk opp på 113.no/hjertestarterregisteret.',
        middels: 'Gå en tur og identifiser potensielle risikosituasjoner i nabolaget: Lekeplasser uten sikring, trafikkerte veier, bratte bakker. Tenk: Hva ville jeg gjort hvis noen skadet seg her?',
        lang: 'Planlegg en «beredskaps-tur»: Finn nærmeste hjertestarter, legevakt, og nødutgang fra offentlige bygg. Lag et kart med viktige punkter i nærområdet.',
      },
      '2_hjemme_inne': {
        kort: 'Finn førstehjelpsskrinnet sammen og gå gjennom innholdet. Kan dere begge bruke det? Øv på å legge en enkel bandasje.',
        middels: 'Øv stabil sideleie på hverandre. Repeter prosedyren: Bevissthet → Luftveier → 113. Bytt roller. Diskuter: Husker vi nok til å handle i en stressituasjon?',
        lang: 'Førstehjelpskurs hjemme: Bruk en YouTube-instruksjon og øv sammen på HLR, stabil sideleie, og sårbehandling. Test hverandre på prosedyrene.',
      },
      '2_hjemme_ute': {
        kort: 'Gå sammen og finn nærmeste hjertestarter (AED). Sjekk: Vet dere hvordan den brukes? Les instruksjonen på stedet.',
        middels: 'Gå en beredskapsrunde sammen: Finn hjertestarter, legevakt, og et trygt sted å utføre førstehjelp i nærområdet. Diskuter: Hva gjør vi hvis noen kollapser her?',
        lang: 'Planlegg og gå en «beredskapsrute» i nabolaget. Kartlegg: Hjertestarterplassering, legevakt, farlige punkt. Lag et felles kart og diskuter handlingsplaner for ulike scenarier.',
      },
      '2_klasserom': {
        kort: 'Diskuter i par: Hva er det første du gjør hvis noen besvimer? Skriv ned stegene uten å google.',
        middels: 'Øv stabil sideleie på hverandre. Gå gjennom prosedyren: Sjekk bevissthet → Åpne luftveier → Ring 113. Repeter til det sitter.',
        lang: 'Lag et «førstehjelps-oppslagsverk» for medstudenter: De 5 vanligste situasjonene (besvimelse, kutt, forbrenning, allergisk reaksjon, hjerteflimmer) med steg-for-steg-instruksjoner.',
      },
      '2_jobb': {
        kort: 'Diskuter: Vet du hvor førstehjelpsutstyret er på jobben? Finn det sammen og sjekk innholdet.',
        middels: 'Gjennomgå sammen: Hvem er bedriftshelsetjenestens førstehjelper? Hvor er nærmeste hjertestarter? Lag en oversikt for avdelingen.',
        lang: 'Planlegg en uformell førstehjelpstrening for kollegaene: Stabil sideleie, HLR-repetisjon, og gjennomgang av førstehjelpsutstyr. Lag et kort opplegg.',
      },
      'gruppe_hjemme_inne': {
        kort: 'Familiesjekk: Finn førstehjelpsskrinnet. Kan alle i familien ringe 113 og forklare hva som skjer? Øv med barna.',
        middels: 'Familiens førstehjelpskurs: Øv stabil sideleie, vis barna hvordan man legger en bandasje, og repeter: Ring 113, forklar, og følg instruksjonene.',
        lang: 'Gjør en hel førstehjelpskveldsøvelse: HLR-øvelse (bruk YouTube), stabil sideleie, sårbehandling. La alle familiemedlemmene prøve. Diskuter: Var noe overraskende vanskelig?',
      },
      'gruppe_klasserom': {
        kort: 'Diskuter: Hva gjør du FØRST hvis noen besvimer? Lag en felles steg-for-steg-liste uten å sjekke mobilen.',
        middels: 'Del gruppen i par og øv stabil sideleie. Deretter: Lag en «førstehjelps-quiz» med 10 spørsmål. Test de andre gruppene.',
        lang: 'Lag et rollespill: En person «skader seg», resten håndterer situasjonen — ring 113, førstehjelp, trygge området. Evaluer: Hva gikk bra? Hva ville vært farlig i virkeligheten?',
      },
      'gruppe_jobb': {
        kort: 'Diskuter: Vet alle hvor førstehjelpsutstyret er? Hvem har førstehjelpskurs? Lag en oversikt.',
        middels: 'Gjennomfør en rask HLR-repetisjon i gruppen. Bruk en stol eller pute for å demonstrere brystkompresjoner. Sjekk: Vet alle hvor hjertestarteren er?',
        lang: 'Planlegg og gjennomfør en førstehjelpsøvelse: Scenario er at en kollega kollapser. Test varsling, førstehjelp, og kommunikasjon med 113. Evaluer.',
      },
    },
    refleksjon: {
      barn: [
        'Vet du hvordan du ringer 113? Hva sier du til dem?',
        'Hva gjør du hvis noen blør fra et stort kutt?',
        'Har du noen gang hjulpet noen som har skadet seg?',
      ],
      student: [
        'Når tok du sist et førstehjelpskurs? Husker du prosedyrene?',
        'Hva hindrer folk fra å gripe inn ved akutte situasjoner? Hvordan kan vi redusere den barrieren?',
        'Bør førstehjelpskurs være obligatorisk i skolen hvert år?',
      ],
      voksen: [
        'Hvor er nærmeste hjertestarter fra hjemmet ditt? Fra jobben?',
        'Har du oppdatert førstehjelpskunnskap? Når tok du sist et kurs?',
        'Ville du følt deg trygg på å utføre HLR i en akutt situasjon?',
      ],
      eldre: [
        'Har du en måte å tilkalle hjelp raskt — trygghetsalarm, mobil, nabo?',
        'Har du opplevd en situasjon der førstehjelp var nødvendig? Hva lærte du?',
        'Vet de nærmeste dine om eventuelle medisinske tilstander du har?',
      ],
    },
    tips: [
      'Ring 113 ved alvorlige hendelser — de veileder deg gjennom førstehjelpen på telefonen.',
      'Finn nærmeste hjertestarter på 113.no — den kan redde liv.',
      'Stabil sideleie: Rull personen på siden, bøy øverste kne, og sjekk pusting.',
      'Ved HLR: 30 brystkompresjoner, 2 innblåsinger, repeter. Trykk hardt og fort midt på brystet.',
      'Oppdater førstehjelpsskrinnet minst én gang i året — sjekk utløpsdatoer.',
    ],
  },
]

export default exercises
