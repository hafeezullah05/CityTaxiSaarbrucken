(function(){
  window.CTS_CHATBOT_KB = {
    en: {
      greeting: 'Hi! I\'m the City Taxi Saarbrücken assistant. Ask me about tariffs, booking, our fleet, payment, or how to reach us — or tap a topic below.',
      fallback: 'I don\'t have an answer for that yet. For anything I can\'t help with, please call or WhatsApp us at +49 155 607 770 77 — we\'re available 24/7.',
      entries: [
        {
          id: 'tariff',
          chip: 'Tariffs & fares',
          keywords: ['tariff','tariffs','fare','fares','price','prices','cost','how much','rate','rates','day tariff','night tariff','km price'],
          answer: 'Day tariff (06:00–22:00): basic fee €4.80, up to 3 km €3.10/km, 3.01–10 km €2.80/km, from 10.01 km €2.60/km.\n\nNight tariff (22:00–06:00) and Sundays/holidays: basic fee €4.80, up to 3 km €3.10/km, over 3 km €2.90/km, plus a €10.00 large-vehicle surcharge if requested.\n\nBilling is exclusively via taximeter, per official Saarland regulation.'
        },
        {
          id: 'fare_estimate',
          chip: 'Estimate my fare',
          keywords: ['estimate','calculator','calculate','how much will it cost','fare calculator'],
          answer: 'Scroll down to the "Tariff & Fare Calculator" section on this page — enter your distance and tariff type and it will estimate your fare instantly.'
        },
        {
          id: 'services',
          chip: 'Our services',
          keywords: ['services','what do you offer','airport','corporate','intra-city','city ride','medical','krankenfahrten','db voucher','db vouchers'],
          answer: 'We offer:\n• Airport Pickup — SCN transfers with live flight tracking\n• Corporate Pickup — professional drivers, punctual, invoices on request\n• Intra-City rides — fast trips anywhere in Saarbrücken\n• Krankenfahrten — reliable transport to medical appointments\n• We accept DB vouchers for train-to-taxi journeys'
        },
        {
          id: 'fleet',
          chip: 'Our fleet',
          keywords: ['fleet','car','cars','vehicle','vehicles','van','how many passengers','seats','seater'],
          answer: 'Our fleet:\n• VW Touran – 7-seater, room for extra luggage\n• Mercedes-Benz E-Klasse 200 – executive limousine, quiet and comfortable ride'
        },
        {
          id: 'payment',
          chip: 'Payment options',
          keywords: ['payment','pay','card','cash','paypal','contactless','invoice','receipt'],
          answer: 'We accept cash, card, contactless payment, and PayPal. Invoices and digital receipts are available on request.'
        },
        {
          id: 'booking',
          chip: 'How to book',
          keywords: ['book','booking','reserve','reservation','how do i book','schedule a ride'],
          answer: 'You can book online using the form in the Booking section of this page, or for the fastest confirmation, call or WhatsApp us directly at +49 155 607 770 77.'
        },
        {
          id: 'contact',
          chip: 'Contact us',
          keywords: ['contact','phone','number','call','whatsapp','email','reach you'],
          answer: 'Call or WhatsApp us at +49 155 607 770 77, or email citytaxisaarbruecken@gmail.com. We\'re available 24/7.'
        },
        {
          id: 'hours',
          chip: 'Opening hours',
          keywords: ['hours','open','opening hours','24/7','available','night service'],
          answer: 'We operate 24/7, every day of the year — including nights, Sundays, and public holidays.'
        },
        {
          id: 'address',
          keywords: ['address','location','where are you','find you','office'],
          answer: 'Our business address is Jakob Str. 2, 66115 Saarbrücken, Germany. See the Find Us section for a map.'
        },
        {
          id: 'languages',
          keywords: ['language','languages','english','german','french','deutsch','francais','français'],
          answer: 'This site is available in English, German, and French — use the EN / DE / FR buttons in the header.'
        },
        {
          id: 'jobs',
          keywords: ['job','jobs','hiring','driver job','work for you','career','license','licence'],
          answer: 'We occasionally hire professional drivers holding a valid German passenger transport license. Call us to ask about current openings.'
        },
        {
          id: 'reviews',
          keywords: ['review','reviews','rating','ratings','google review','feedback'],
          answer: 'You can read our Google reviews or leave your own in the Reviews section of this page.'
        },
        {
          id: 'help',
          chip: 'What can you do?',
          keywords: ['help','what can you do','options','menu','what can i ask'],
          answer: 'I can help with: tariffs & fares, booking, our fleet, payment options, opening hours, our address, and how to reach us. Tap a topic below or just type your question.'
        },
        {
          id: 'identity',
          keywords: ['are you a bot','are you human','are you real','are you ai','who are you','are you a real person'],
          answer: 'I\'m an automated assistant for City Taxi Saarbrücken, here to answer common questions from our website content. For anything more personal, call or WhatsApp us at +49 155 607 770 77.'
        },
        {
          id: 'thanks',
          keywords: ['thanks','thank you','thx','cheers','appreciate it'],
          answer: 'You\'re welcome! Is there anything else I can help with?'
        },
        {
          id: 'bye',
          keywords: ['bye','goodbye','see you','have a good day','farewell'],
          answer: 'Thanks for stopping by — safe travels! Call or WhatsApp us anytime at +49 155 607 770 77.'
        },
        {
          id: 'lost_item',
          chip: 'Lost an item?',
          keywords: ['lost','left my','forgot my','lost property','lost and found','left something'],
          answer: 'If you left something in one of our taxis, please call us right away at +49 155 607 770 77 so we can check with the driver.'
        },
        {
          id: 'complaint',
          keywords: ['complaint','complain','bad experience','rude driver','unhappy','issue with my ride','disappointed'],
          answer: 'We\'re sorry to hear that. Please call us or email citytaxisaarbruecken@gmail.com with details so we can look into it and make it right.'
        },
        {
          id: 'emergency',
          keywords: ['emergency','accident','urgent help','danger','sos'],
          answer: 'If this is a genuine emergency, please call 112 (EU emergency number) first. For urgent taxi matters, call us directly at +49 155 607 770 77.'
        },
        {
          id: 'accessibility',
          chip: 'Accessibility',
          keywords: ['wheelchair','child seat','baby seat','accessible','disability','mobility'],
          answer: 'Please call us in advance at +49 155 607 770 77 so we can arrange the right vehicle for child seats or accessibility needs.'
        },
        {
          id: 'coverage_area',
          keywords: ['frankfurt airport','luxembourg','france','how far','other cities','outside saarbrucken','outside saarbrücken','cross border'],
          answer: 'We primarily serve Saarbrücken and the surrounding area, including cross-border trips towards France and Luxembourg on request. Call us to confirm availability for longer trips.'
        },
        {
          id: 'wait_time',
          keywords: ['how long','eta','wait time','how fast','how quickly','how soon'],
          answer: 'Wait times depend on your location and demand, but we aim to reach you as quickly as possible. Call or WhatsApp us for a live estimate.'
        }
      ]
    },
    de: {
      greeting: 'Hallo! Ich bin der Assistent von City Taxi Saarbrücken. Fragen Sie mich zu Tarifen, Buchung, unserer Flotte, Zahlung oder Kontakt — oder tippen Sie unten ein Thema an.',
      fallback: 'Dazu habe ich noch keine Antwort. Für alles andere erreichen Sie uns telefonisch oder per WhatsApp unter +49 155 607 770 77 — rund um die Uhr.',
      entries: [
        {
          id: 'tariff',
          chip: 'Tarife & Preise',
          keywords: ['tarif','tarife','preis','preise','kosten','wie viel','wieviel','gebühr','tagtarif','nachttarif','km preis'],
          answer: 'Tagtarif (06:00–22:00): Grundgebühr 4,80 €, bis 3 km 3,10 €/km, 3,01–10 km 2,80 €/km, ab 10,01 km 2,60 €/km.\n\nNachttarif (22:00–06:00) sowie Sonn- & Feiertage: Grundgebühr 4,80 €, bis 3 km 3,10 €/km, über 3 km 2,90 €/km, zzgl. 10,00 € Großraum-Zuschlag bei Bedarf.\n\nDie Abrechnung erfolgt ausschließlich über das Taxameter nach dem amtlichen Tarif für das Saarland.'
        },
        {
          id: 'fare_estimate',
          chip: 'Fahrpreis schätzen',
          keywords: ['fahrpreisrechner','rechner','schätzen','berechnen','was kostet'],
          answer: 'Scrollen Sie zum Abschnitt „Tarif & Fahrpreisrechner" auf dieser Seite — geben Sie Entfernung und Tarifart ein, um sofort eine Schätzung zu erhalten.'
        },
        {
          id: 'services',
          chip: 'Unsere Leistungen',
          keywords: ['leistungen','angebot','flughafen','firmenfahrten','stadtfahrten','krankenfahrten','db gutschein','db-gutscheine'],
          answer: 'Unsere Leistungen:\n• Flughafentransfer — SCN-Transfers mit Live-Flugverfolgung\n• Firmenfahrten — professionelle Fahrer, pünktlich, Rechnung auf Wunsch\n• Stadtfahrten — schnelle Fahrten in ganz Saarbrücken\n• Krankenfahrten — zuverlässiger Transport zu Arztterminen\n• Wir akzeptieren DB-Gutscheine für Ihre Zug-zum-Taxi-Fahrt'
        },
        {
          id: 'fleet',
          chip: 'Unsere Flotte',
          keywords: ['flotte','auto','autos','fahrzeug','fahrzeuge','van','wie viele personen','sitzplätze','sitzer'],
          answer: 'Unsere Flotte:\n• VW Touran – 7-Sitzer, Platz für zusätzliches Gepäck\n• Mercedes-Benz E-Klasse 200 – Exekutiv-Limousine, ruhige und komfortable Fahrt'
        },
        {
          id: 'payment',
          chip: 'Zahlungsmethoden',
          keywords: ['zahlung','bezahlen','karte','bar','paypal','kontaktlos','rechnung','quittung'],
          answer: 'Wir akzeptieren Bargeld, Karte, kontaktlose Zahlung und PayPal. Rechnungen und digitale Quittungen sind auf Wunsch erhältlich.'
        },
        {
          id: 'booking',
          chip: 'So buchen Sie',
          keywords: ['buchen','buchung','reservieren','reservierung','wie buche ich'],
          answer: 'Sie können online über das Formular im Buchungsbereich dieser Seite buchen, oder für die schnellste Bestätigung rufen Sie uns an oder schreiben Sie uns per WhatsApp: +49 155 607 770 77.'
        },
        {
          id: 'contact',
          chip: 'Kontakt',
          keywords: ['kontakt','telefon','nummer','anrufen','whatsapp','email','e-mail','erreichen'],
          answer: 'Rufen Sie uns an oder schreiben Sie uns per WhatsApp unter +49 155 607 770 77, oder per E-Mail an citytaxisaarbruecken@gmail.com. Wir sind rund um die Uhr erreichbar.'
        },
        {
          id: 'hours',
          chip: 'Öffnungszeiten',
          keywords: ['öffnungszeiten','geöffnet','24/7','verfügbar','nachtdienst'],
          answer: 'Wir sind rund um die Uhr im Einsatz, jeden Tag im Jahr — auch nachts, sonn- und feiertags.'
        },
        {
          id: 'address',
          keywords: ['adresse','standort','wo seid ihr','wo befindet sich','büro'],
          answer: 'Unsere Geschäftsadresse ist Jakob Str. 2, 66115 Saarbrücken. Eine Karte finden Sie im Bereich „Anfahrt".'
        },
        {
          id: 'languages',
          keywords: ['sprache','sprachen','englisch','deutsch','französisch','english','french'],
          answer: 'Diese Website ist auf Englisch, Deutsch und Französisch verfügbar — nutzen Sie die Buttons EN / DE / FR im Kopfbereich.'
        },
        {
          id: 'jobs',
          keywords: ['job','jobs','stellenangebot','fahrer gesucht','arbeiten','karriere','führerschein','personenbeförderungsschein'],
          answer: 'Wir stellen gelegentlich professionelle Fahrer mit gültigem deutschen Personenbeförderungsschein ein. Rufen Sie uns für aktuelle offene Stellen an.'
        },
        {
          id: 'reviews',
          keywords: ['bewertung','bewertungen','rezension','feedback','google bewertung'],
          answer: 'Sie können unsere Google-Bewertungen lesen oder selbst eine Rezension im Bewertungsbereich dieser Seite hinterlassen.'
        },
        {
          id: 'help',
          chip: 'Was kannst du?',
          keywords: ['hilfe','was kannst du','optionen','menü','was kann ich fragen'],
          answer: 'Ich kann helfen bei: Tarifen, Buchung, unserer Flotte, Zahlungsmethoden, Öffnungszeiten, unserer Adresse und Kontakt. Tippen Sie unten ein Thema an oder stellen Sie einfach Ihre Frage.'
        },
        {
          id: 'identity',
          keywords: ['bist du ein bot','bist du ein mensch','bist du echt','bist du ki','wer bist du','bist du eine person'],
          answer: 'Ich bin ein automatisierter Assistent von City Taxi Saarbrücken und beantworte häufige Fragen zu unserer Website. Für alles Persönlichere rufen Sie uns an oder schreiben Sie per WhatsApp: +49 155 607 770 77.'
        },
        {
          id: 'thanks',
          keywords: ['danke','vielen dank','dankeschön','danke schön'],
          answer: 'Gern geschehen! Kann ich noch etwas für Sie tun?'
        },
        {
          id: 'bye',
          keywords: ['tschüss','auf wiedersehen','bis bald','ciao'],
          answer: 'Danke für Ihren Besuch — gute Fahrt! Rufen Sie uns jederzeit an oder schreiben Sie per WhatsApp: +49 155 607 770 77.'
        },
        {
          id: 'lost_item',
          chip: 'Etwas verloren?',
          keywords: ['verloren','liegen gelassen','vergessen','fundsache','fundbüro'],
          answer: 'Falls Sie etwas in einem unserer Taxis vergessen haben, rufen Sie uns bitte sofort an: +49 155 607 770 77, damit wir beim Fahrer nachfragen können.'
        },
        {
          id: 'complaint',
          keywords: ['beschwerde','beschweren','schlechte erfahrung','unfreundlicher fahrer','unzufrieden','enttäuscht'],
          answer: 'Das tut uns leid. Bitte rufen Sie uns an oder schreiben Sie an citytaxisaarbruecken@gmail.com mit den Details, damit wir uns darum kümmern können.'
        },
        {
          id: 'emergency',
          keywords: ['notfall','unfall','dringend','gefahr'],
          answer: 'Bei einem echten Notfall wählen Sie bitte zuerst die 112 (EU-Notruf). Für dringende Taxi-Anliegen rufen Sie uns direkt an: +49 155 607 770 77.'
        },
        {
          id: 'accessibility',
          chip: 'Barrierefreiheit',
          keywords: ['rollstuhl','kindersitz','babysitz','barrierefrei','behinderung'],
          answer: 'Rufen Sie uns bitte vorab an unter +49 155 607 770 77, damit wir das passende Fahrzeug für Kindersitze oder besondere Bedürfnisse organisieren können.'
        },
        {
          id: 'coverage_area',
          keywords: ['frankfurt flughafen','luxemburg','frankreich','wie weit','andere städte','außerhalb saarbrücken','grenzüberschreitend'],
          answer: 'Wir bedienen vor allem Saarbrücken und die Umgebung, auf Anfrage auch grenzüberschreitende Fahrten nach Frankreich und Luxemburg. Rufen Sie uns an, um längere Fahrten zu bestätigen.'
        },
        {
          id: 'wait_time',
          keywords: ['wie lange','wartezeit','wie schnell'],
          answer: 'Die Wartezeit hängt von Ihrem Standort und der Nachfrage ab, wir sind aber so schnell wie möglich bei Ihnen. Rufen Sie uns an oder schreiben Sie per WhatsApp für eine aktuelle Schätzung.'
        }
      ]
    },
    fr: {
      greeting: 'Bonjour ! Je suis l\'assistant de City Taxi Saarbrücken. Posez-moi vos questions sur les tarifs, la réservation, notre flotte, le paiement ou comment nous joindre — ou touchez un sujet ci-dessous.',
      fallback: 'Je n\'ai pas encore de réponse à cela. Pour tout le reste, appelez-nous ou contactez-nous sur WhatsApp au +49 155 607 770 77 — disponibles 24h/24.',
      entries: [
        {
          id: 'tariff',
          chip: 'Tarifs',
          keywords: ['tarif','tarifs','prix','coût','cout','combien','combien ça coûte','tarif de jour','tarif de nuit'],
          answer: 'Tarif de jour (06h00–22h00) : prise en charge 4,80 €, jusqu\'à 3 km 3,10 €/km, 3,01–10 km 2,80 €/km, au-delà de 10,01 km 2,60 €/km.\n\nTarif de nuit (22h00–06h00) et dimanches/jours fériés : prise en charge 4,80 €, jusqu\'à 3 km 3,10 €/km, au-delà de 3 km 2,90 €/km, plus un supplément grand véhicule de 10,00 € si demandé.\n\nLa facturation se fait exclusivement au taximètre, selon le tarif officiel de la Sarre.'
        },
        {
          id: 'fare_estimate',
          chip: 'Estimer ma course',
          keywords: ['estimation','calculateur','calculer','combien va coûter'],
          answer: 'Faites défiler jusqu\'à la section « Tarifs & Calculateur » de cette page — indiquez la distance et le type de tarif pour obtenir une estimation instantanée.'
        },
        {
          id: 'services',
          chip: 'Nos services',
          keywords: ['services','que proposez-vous','aéroport','aeroport','entreprise','ville','médical','medical','bon db'],
          answer: 'Nos services :\n• Transfert aéroport — transferts SCN avec suivi de vol en temps réel\n• Prise en charge entreprise — chauffeurs professionnels, ponctuels, factures sur demande\n• Trajets en ville — rapides, partout à Sarrebruck\n• Transport médical — fiable pour vos rendez-vous médicaux\n• Nous acceptons les bons DB pour vos trajets train-taxi'
        },
        {
          id: 'fleet',
          chip: 'Notre flotte',
          keywords: ['flotte','voiture','voitures','véhicule','vehicule','véhicules','combien de places','sièges'],
          answer: 'Notre flotte :\n• VW Touran – 7 places, espace pour bagages supplémentaires\n• Mercedes-Benz E-Klasse 200 – berline exécutive, trajet calme et confortable'
        },
        {
          id: 'payment',
          chip: 'Moyens de paiement',
          keywords: ['paiement','payer','carte','espèces','especes','paypal','sans contact','facture','reçu','recu'],
          answer: 'Nous acceptons les espèces, la carte, le paiement sans contact et PayPal. Factures et reçus numériques disponibles sur demande.'
        },
        {
          id: 'booking',
          chip: 'Comment réserver',
          keywords: ['réserver','reserver','réservation','reservation','comment réserver'],
          answer: 'Vous pouvez réserver en ligne via le formulaire de la section Réservation de cette page, ou pour une confirmation immédiate, appelez-nous ou contactez-nous sur WhatsApp au +49 155 607 770 77.'
        },
        {
          id: 'contact',
          chip: 'Nous contacter',
          keywords: ['contact','téléphone','telephone','numéro','numero','appeler','whatsapp','email','e-mail','joindre'],
          answer: 'Appelez-nous ou écrivez-nous sur WhatsApp au +49 155 607 770 77, ou par e-mail à citytaxisaarbruecken@gmail.com. Nous sommes disponibles 24h/24.'
        },
        {
          id: 'hours',
          chip: 'Horaires',
          keywords: ['horaires','ouvert','24/7','disponible','service de nuit'],
          answer: 'Nous sommes disponibles 24h/24, tous les jours de l\'année — y compris la nuit, les dimanches et jours fériés.'
        },
        {
          id: 'address',
          keywords: ['adresse','emplacement','où êtes-vous','ou etes vous','bureau'],
          answer: 'Notre adresse est Jakob Str. 2, 66115 Sarrebruck, Allemagne. Consultez la section « Nous trouver » pour la carte.'
        },
        {
          id: 'languages',
          keywords: ['langue','langues','anglais','allemand','français','francais','english','german'],
          answer: 'Ce site est disponible en anglais, allemand et français — utilisez les boutons EN / DE / FR dans l\'en-tête.'
        },
        {
          id: 'jobs',
          keywords: ['emploi','emplois','recrutement','chauffeur','travailler','carrière','carriere','permis'],
          answer: 'Nous recrutons occasionnellement des chauffeurs professionnels titulaires d\'une licence allemande de transport de personnes valide. Appelez-nous pour connaître les postes disponibles.'
        },
        {
          id: 'reviews',
          keywords: ['avis','évaluation','evaluation','note','retour','avis google'],
          answer: 'Vous pouvez lire nos avis Google ou en laisser un vous-même dans la section Avis de cette page.'
        },
        {
          id: 'help',
          chip: 'Que peux-tu faire ?',
          keywords: ['aide','que peux-tu faire','options','menu','que puis-je demander'],
          answer: 'Je peux vous aider avec : les tarifs, la réservation, notre flotte, les moyens de paiement, les horaires, notre adresse et le contact. Touchez un sujet ci-dessous ou posez votre question.'
        },
        {
          id: 'identity',
          keywords: ['es-tu un bot','es-tu humain','es-tu réel','es-tu ia','qui es-tu','es-tu une personne'],
          answer: 'Je suis un assistant automatisé de City Taxi Saarbrücken, ici pour répondre aux questions courantes de notre site. Pour toute chose plus personnelle, appelez-nous ou contactez-nous sur WhatsApp au +49 155 607 770 77.'
        },
        {
          id: 'thanks',
          keywords: ['merci','merci beaucoup','merci bien'],
          answer: 'Avec plaisir ! Puis-je vous aider avec autre chose ?'
        },
        {
          id: 'bye',
          keywords: ['au revoir','à bientôt','bonne journée','salut'],
          answer: 'Merci de votre visite — bonne route ! Appelez-nous ou contactez-nous sur WhatsApp à tout moment au +49 155 607 770 77.'
        },
        {
          id: 'lost_item',
          chip: 'Objet perdu ?',
          keywords: ['perdu','oublié','objets trouvés','j\'ai oublié'],
          answer: 'Si vous avez oublié quelque chose dans l\'un de nos taxis, appelez-nous immédiatement au +49 155 607 770 77 afin que nous puissions vérifier auprès du chauffeur.'
        },
        {
          id: 'complaint',
          keywords: ['réclamation','plainte','mauvaise expérience','chauffeur impoli','mécontent','déçu'],
          answer: 'Nous en sommes désolés. Merci d\'appeler ou d\'écrire à citytaxisaarbruecken@gmail.com avec les détails afin que nous puissions résoudre le problème.'
        },
        {
          id: 'emergency',
          keywords: ['urgence','accident','danger'],
          answer: 'En cas d\'urgence réelle, composez d\'abord le 112 (numéro d\'urgence européen). Pour une question urgente liée au taxi, appelez-nous directement au +49 155 607 770 77.'
        },
        {
          id: 'accessibility',
          chip: 'Accessibilité',
          keywords: ['fauteuil roulant','siège enfant','accessible','handicap','siège bébé'],
          answer: 'Merci de nous appeler à l\'avance au +49 155 607 770 77 afin que nous puissions organiser le véhicule adapté pour un siège enfant ou des besoins d\'accessibilité.'
        },
        {
          id: 'coverage_area',
          keywords: ['aéroport de francfort','luxembourg','france','jusqu\'où','autres villes','transfrontalier'],
          answer: 'Nous desservons principalement Sarrebruck et ses environs, avec des trajets transfrontaliers vers la France et le Luxembourg sur demande. Appelez-nous pour confirmer la disponibilité pour les longs trajets.'
        },
        {
          id: 'wait_time',
          keywords: ['combien de temps','temps d\'attente','délai','rapidement'],
          answer: 'Le temps d\'attente dépend de votre emplacement et de la demande, mais nous faisons de notre mieux pour arriver rapidement. Appelez-nous ou contactez-nous sur WhatsApp pour une estimation en direct.'
        }
      ]
    }
  };
})();
