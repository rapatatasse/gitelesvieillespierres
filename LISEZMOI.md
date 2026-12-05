# Site Les Vieilles Pierres – fichiers à mettre en ligne

Site statique (HTML/CSS/JS), sans base de données : il se dépose tel quel chez n'importe quel hébergeur
(OVH, o2switch, Netlify, Hostinger…) puis on fait pointer gitelesvieillespierres.com / .fr dessus.

- 9 pages en français à la racine : index (accueil), hebergements, tarifs, reserver, maison (histoire + galerie), region, avis, contact, mentions
- les 9 mêmes pages en anglais dans le dossier en/ (bouton FR / EN en haut à droite de chaque page)
- style.css et script.js : mise en page et petites fonctions (menu mobile, galerie, formulaires)
- img/ : photos optimisées (2 tailles) et logos détourés

## Avant la mise en ligne
1. Formulaires : aujourd'hui ils affichent le message de confirmation sans envoyer d'e-mail.
   Créer un formulaire gratuit sur formspree.io (ou équivalent) et coller l'adresse obtenue dans
   `data-endpoint=""` des 3 formulaires (reserver.html x2, contact.html), et pareil dans en/reserver.html et en/contact.html.
2. Encadrés pointillés « À compléter » : textes ou photos manquants listés dans le brief.
3. Photos de Satillieu : img/satillieu-panorama.jpg est utilisée sur l'accueil (droits confirmés par Aurélia le 2 décembre 2026). Alternatives gardées dans img/ : satillieu-vallee.jpg (cadrage plus serré sur la vallée boisée) et satillieu-collines.jpg (format portrait).
5. Référencement : robots.txt, sitemap.xml et llms.txt sont à la racine. Les balises (canonical, hreflang, Open Graph, JSON-LD) utilisent le domaine `https://www.gitelesvieillespierres.com`. Si le domaine final est différent, faire un rechercher/remplacer de cette adresse dans tout le dossier. Ensuite : déclarer le sitemap dans Google Search Console et Bing Webmaster Tools, et créer/compléter la fiche Google Business Profile.
4. Numéro de téléphone : vérifier lequel est le bon (voir message).


