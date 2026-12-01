# Génère plan-images.json (décision de Claude : quelle image va où, alt, note de beauté).
import json
R = 'recu/site/erwanrio-recu/'
plan = []
def e(nom, src, role, ratio, larg, beaute, alt, **kw):
    d = {"source": R + src if not src.startswith('recu/') else src, "nom": nom, "role": role, "ratio": ratio, "largeurs": larg, "beaute": beaute, "alt": alt}
    d.update(kw); plan.append(d)

# Hublot de l'accueil (carré, tourne dans un disque)
H = [640, 960, 1280]
e('h-gemmyo', 'gemmyo-erwanrio-15.jpg', 'galerie', '1:1', H, 5, "Longue table dressée sous un lustre, bougies et rideaux de velours, pour Gemmyo")
e('h-tara', 'tara-jarmon-erwanrio-11.jpg', 'galerie', '1:1', H, 5, "Invitée en léopard derrière une caméra d'époque, plateau télé des années 70, pour Tara Jarmon")
e('h-hermes', 'hermes-erwanrio-2.png', 'galerie', '1:1', H, 5, "Silhouette qui court dans la neige en tirant une valise, pour Hermès")
e('h-videoclub', 'video-club-erwanrio-2.jpg', 'galerie', '1:1', H, 4, "Chambre rose et bleue éclairée au néon, pour l'album Euphories de Vidéo Club")
e('h-coiff', 'coiff-co-erwanrio-18.jpg', 'galerie', '1:1', H, 4, "Trois modèles devant des aplats lilas et bleus, pour Coiff & Co")
e('h-atelier', 'atelier-intermede-erwanrio-3.jpg', 'galerie', '1:1', H, 4, "Salon d'atelier chaleureux, canapé et grandes fenêtres, pour Atelier Intermède")

# Six univers (cartes 4:3)
U = [480, 820, 1100]
e('u-photo', 'gemmyo-erwanrio-11.jpg', 'vignette', '4:3', U, 5, "Mains baguées croisées sous le menton, séance Gemmyo", cadrage=[50, 52])
e('u-pub', 'pubs.jpg', 'vignette', '4:3', U, 4, "Décor de jungle construit en studio, cabane de branchages, pour un billboard SeLoger.com")
e('u-brand', 'louboutin-2.png', 'vignette', '4:3', U, 4, "Pouf rouge sur fond gris bleuté, plateau Louboutin")
e('u-web', 'maxresdefault-20.jpg', 'vignette', '4:3', U, 3, "Quatre personnalités devant une arche de fleurs, décor d'une vidéo web")
e('u-events', 'events.png', 'vignette', '4:3', U, 4, "Salon rose aux coussins à motifs, la Yéyé Room")
e('u-textures', 'yves-rocher-2-erwanrio-8.jpg', 'vignette', '4:3', U, 4, "Trait de crème dans lequel sont écrits les mots « Renforce la barrière cutanée », pour Yves Rocher")

# Séries photo (rangée de l'accueil, 4:5)
S = [480, 800, 1100]
e('s-gemmyo', 'gemmyo-erwanrio-14.jpg', 'galerie', '4:5', S, 5, "Dîner aux chandelles, convives en tenue de soirée, pour Gemmyo")
e('s-tara', 'tara-jarmon-erwanrio-2.jpg', 'galerie', '4:5', S, 5, "Studio télé vintage, moniteur et rideaux de velours, pour Tara Jarmon")
e('s-hermes', 'hermes-erwanrio.png', 'galerie', '4:5', S, 5, "Luge rouge et silhouette allongée dans la neige, pour Hermès")
e('s-videoclub', 'video-club-erwanrio.jpg', 'galerie', '4:5', S, 4, "Pochette de l'album Euphories de Vidéo Club, chambre rose et bleue")
e('s-coiff', 'coiff-co-erwanrio-9.jpg', 'galerie', '4:5', S, 4, "Portrait devant un cercle lilas, pour Coiff & Co")
e('s-atelier', 'atelier-intermede-erwanrio-2.jpg', 'galerie', '4:5', S, 4, "Modèle sur un canapé dans un salon d'atelier, pour Atelier Intermède")
e('s-shine', 'shine-erwanrio-12.jpg', 'galerie', '4:5', S, 4, "Grand bureau lumineux, tables et bancs rouges, pour Shine")

# Image qui s'ouvre jusqu'au plein écran (accueil)
e('pe-tara', 'tara-jarmon-erwanrio-18.jpg', 'section-fond', '16:9', [960, 1440, 2000], 5, "Le plateau de télévision construit pour Tara Jarmon : rideaux de velours, fauteuils, caméras d'époque", mobile='9:16', source_mobile=R + 'tara-jarmon-erwanrio-12.jpg')

# Brand content (vignettes carrées)
B = [400, 700, 1010]
for nom, src, b, alt in [
    ('bc-dior', 'brand-content.png', 4, "Fenêtre en noir et blanc où s'affiche le nom Dior"),
    ('bc-dior-2', 'dior.png', 4, "Entretien filmé en noir et blanc, caméra sur trépied, pour Dior"),
    ('bc-louboutin', 'louboutin.png', 4, "Jambes en collants bleus et escarpins à semelle rouge devant un panneau, pour Louboutin"),
    ('bc-louboutin-2', 'louboutin-2.png', 5, "Modèle assise sur un pouf rouge, plateau gris bleuté, pour Louboutin"),
    ('bc-louboutin-3', 'louboutin-3.png', 4, "Silhouette en manteau noir à côté d'un grand 7, pour Louboutin"),
    ('bc-louboutin-4', 'louboutin-4.png', 4, "Escarpin argenté posé sur une planche de skate, pour Louboutin"),
    ('bc-louboutin-6', 'louboutin-6.png', 4, "Babies vernies et fauteuil de cuir, pour Louboutin"),
    ('bc-louis-xiii', 'provencale-2.png', 4, "Carafe de cognac dans un anneau de laiton, pour Louis XIII"),
    ('bc-kenzo', 'kenzo.png', 4, "Œil géant au centre d'une roue « Truth or Dare », pour Kenzo"),
    ('bc-kenzo-2', 'caudalie-2.png', 4, "Flacons de verre et coquelicots rouges sur fond blanc, pour Kenzo"),
    ('bc-caudalie', 'prime-video-x-fraiches.png', 4, "Main tenant un pot de crème rose près d'un réveil, fond rose, pour Caudalie"),
    ('bc-caudalie-2', 'dior-2.png', 3, "Salle de bains bleu pâle où pose une invitée, pour Caudalie"),
    ('bc-hr', 'one-blade-x-filip.png', 3, "Pot de crème Helena Rubinstein en très gros plan"),
    ('bc-avene', 'helena-rubinstein.png', 3, "Tube Avène sur fond rose à motifs"),
    ('bc-elseve', 'maybelline-2.png', 4, "Modèle rousse et téléphone rose vintage, pour Elsève"),
    ('bc-loreal', 'avene.png', 4, "Portrait blond platine sur fond clair, pour L'Oréal Paris"),
    ('bc-hermes', 'hermes.png', 4, "Modèle assis dans la neige, gants rouges, pour Hermès"),
    ('bc-hermes-2', 'provencale.png', 4, "Luge de bois en mouvement dans la neige, pour Hermès"),
    ('bc-yves-rocher', 'tutos-cnam.png', 3, "Flacon et pot bleus Yves Rocher sur fond clair"),
    ('bc-castorama', 'castorama.png', 3, "Homme devant un miroir de salle de bains éclairé, pour Castorama"),
    ('bc-castorama-2', 'castorama-2.png', 3, "Scène de salle de bains, pour Castorama"),
]:
    e(nom, src, 'vignette', '1:1', B, b, alt)

# Publicités (16:9)
P = [480, 800, 1280]
for nom, src, b, alt in [
    ('p-seloger', 'pubs.jpg', 4, "Décor de jungle en studio pour SeLoger.com, billboard avant Koh-Lanta"),
    ('p-123', 'se-loger.jpg', 3, "Conductrice au volant, pour 123 Pare-Brise"),
    ('p-reghalal', '123-pare-brise.jpg', 3, "Boîte de nuggets posée dans une cuisine, pour Réghalal"),
    ('p-infotri', 'bold.jpg', 3, "Famille réunie autour d'une table, campagne « Chaque geste compte », Info Tri"),
    ('p-infotri-2', 'reghalal.jpg', 3, "Partie de pétanque dans un jardin, campagne Info Tri"),
    ('p-spartoo', 'tetes-brulees.jpg', 3, "Bottine posée sur un socle turquoise, pour Spartoo"),
    ('p-tetes', 'riviera-bar.jpg', 3, "Salle de classe encadrée de bandes jaunes et noires, pour Têtes Brûlées"),
    ('p-riviera', 'risques-pro.jpg', 3, "Chef en toque dans une cuisine, pour Riviera & Bar"),
    ('p-match', 'impekkable.jpg', 3, "Rayon fruits et légumes d'un supermarché, pour Match"),
    ('p-impekkable', 'cosima.jpg', 3, "Grand sac bleu Impekkable porté dans une rue"),
    ('p-mikit', 'ldlc.jpg', 3, "Maison neuve et perroquet géant sur la pelouse, pour Mikit"),
    ('p-lovys', 'ldlc-2.jpg', 3, "Jeune homme assis au milieu de cartons de déménagement, pour Lovys"),
    ('p-dgfip', 'match.jpg', 3, "Trois jeunes penchés sur un projet dans un garage, pour la DGFIP"),
]:
    e(nom, src, 'vignette', '16:9', P, b, alt)

# Web (miniatures YouTube, 16:9)
for nom, src, alt in [
    ('w-purplemind', 'maxresdefault.webp', "Miniature de la vidéo PurpleMind"),
    ('w-temps', 'maxresdefault-2.jpg', "Miniature du clip Monsieur Temps d'Emy LTR"),
    ('w-suderis', 'maxresdefault-7.jpg', "Miniature de Sudéris II"),
    ('w-djilsi', 'maxresdefault-8.webp', "Miniature de Djilsi : s'échapper d'un camion qui roule vers l'eau"),
    ('w-talent', 'maxresdefault-12.webp', "Miniature du Pachas Talent Show de Mayadorable"),
    ('w-lena', 'maxresdefault-13.jpg', "Miniature de Léna Situations, record du monde"),
    ('w-pachas', 'maxresdefault-14.webp', "Miniature des Pachas, création de leur studio"),
    ('w-eve', 'maxresdefault-15.webp', "Miniature d'Ève et sa quête"),
    ('w-boite', 'maxresdefault-17.webp', "Miniature de C'est dans la boîte, Amazon Prime Video"),
    ('w-4potes', 'maxresdefault-19.jpg', "Miniature de 4 potes et 1 bouton, Prime Video"),
    ('w-vieux', 'maxresdefault-21.webp', "Miniature d'Océane, 5 vieux contre 1 jeune caché"),
    ('w-glucose', 'maxresdefault-24.webp', "Miniature de la MasterClass Glucose Goddess"),
    ('w-canal', 'maxresdefault-25.jpg', "Miniature de Loup-Garou, Canal+"),
    ('w-royal', 'custom-88a4e52f-bc60-479d.jpg', "Miniature de la Royal Watch Party, Amazon"),
    ('w-tomorrow', 'custom-84240f6e-c777-46f5.jpg', "Miniature de la Watch Party The Tomorrow War, Amazon"),
    ('w-primetime', 'custom-7754bf7c-5379-4f68.jpg', "Miniature de Prime Time pour Amazon"),
]:
    e(nom, src, 'vignette', '16:9', P, 3, alt)

# Événements
e('ev-yeye', 'events.png', 'vignette', '1:1', B, 4, "Salon rose, coussins à motifs et cœurs rouges, la Yéyé Room")
e('ev-nintendo', 'yeye-room.png', 'vignette', '1:1', B, 3, "Mur violet où s'affiche « Everybody 1-2-Switch », pour Nintendo")

# Page Photo : ouverture et séries
G = [480, 800, 1200]
e('ph-ouverture', 'hermes-erwanrio-3.png', 'galerie', '4:5', [640, 960, 1400], 5, "Vue du dessus : une silhouette couchée au centre d'un cercle tracé dans la neige, pour Hermès")
def serie(prefixe, liste):
    for i, (src, ratio, b, alt) in enumerate(liste, 1):
        e(f'{prefixe}-{i}', src, 'galerie', ratio, G, b, alt)
serie('ph-gemmyo', [
    ('gemmyo-erwanrio-15.jpg', '2:3', 5, "Longue table sous un lustre, bougies et velours, pour Gemmyo"),
    ('gemmyo-erwanrio-17.jpg', '16:9', 5, "Convives attablés à la lueur des bougies, pour Gemmyo"),
    ('gemmyo-erwanrio-11.jpg', '2:3', 5, "Portrait souriant, mains baguées, pour Gemmyo"),
    ('gemmyo-erwanrio-12.jpg', '2:3', 5, "Table dressée, chandeliers, verres ciselés et écrin, pour Gemmyo"),
    ('gemmyo-erwanrio-9.jpg', '2:3', 4, "Main au bracelet doré sur une nappe verte, pour Gemmyo"),
    ('gemmyo-erwanrio-6.jpg', '3:2', 5, "Invitée assise dans un fauteuil doré, pour Gemmyo"),
])
serie('ph-tara', [
    ('tara-jarmon-erwanrio-18.jpg', '16:9', 5, "Plateau de télévision vintage, deux invitées et caméras, pour Tara Jarmon"),
    ('tara-jarmon-erwanrio-3.jpg', '2:3', 5, "Caméra d'époque devant une invitée en vert, pour Tara Jarmon"),
    ('tara-jarmon-erwanrio-16.jpg', '2:3', 5, "Veste à carreaux et col à pois, pour Tara Jarmon"),
    ('tara-jarmon-erwanrio-10.jpg', '3:2', 4, "Image en noir et blanc sur un moniteur de régie, pour Tara Jarmon"),
    ('tara-jarmon-erwanrio-11.jpg', '2:3', 5, "Invitée en léopard derrière une caméra, pour Tara Jarmon"),
    ('tara-jarmon-erwanrio-21.jpg', '16:9', 4, "Bureau de présentateur et invitées en plateau, pour Tara Jarmon"),
])
serie('ph-hermes', [
    ('hermes-erwanrio.png', '4:5', 5, "Luge rouge dans la neige, pour Hermès"),
    ('hermes-erwanrio-2.png', '4:5', 5, "Course dans la neige avec une valise, pour Hermès"),
    ('hermes-erwanrio-3.png', '4:5', 5, "Cercle tracé dans la neige vu du dessus, pour Hermès"),
    ('hermes-erwanrio-4.png', '4:5', 5, "Foulard soulevé par le vent sur la neige, pour Hermès"),
])
serie('ph-vc', [
    ('video-club-erwanrio-2.jpg', '1:1', 4, "Couple dans une chambre rose et bleue, Vidéo Club"),
    ('video-club-erwanrio-4.jpg', '4:3', 4, "Guitare et ampli baignés de lumière bleue, Vidéo Club"),
    ('video-club-erwanrio-8.jpg', '3:2', 4, "Chambre d'adolescent rose, guitariste assis, Vidéo Club"),
    ('video-club-erwanrio-13.jpg', '3:2', 4, "Dinosaure blanc posé sur une console rose, Vidéo Club"),
    ('video-club-erwanrio.jpg', '1:1', 4, "Pochette de l'album Euphories de Vidéo Club"),
])
serie('ph-coiff', [
    ('coiff-co-erwanrio-10.jpg', '3:2', 4, "Modèle assise devant des aplats pastel, pour Coiff & Co"),
    ('coiff-co-erwanrio-18.jpg', '2:3', 4, "Trois amis devant un fond lilas et bleu, pour Coiff & Co"),
    ('coiff-co-erwanrio-15.jpg', '2:3', 4, "Profil devant un cercle vert et un aplat violet, pour Coiff & Co"),
    ('coiff-co-erwanrio-22.jpg', '2:3', 4, "Couple devant des aplats bleu et lilas, pour Coiff & Co"),
    ('coiff-co-erwanrio-4.jpg', '2:3', 4, "Dos nu et robe orange sur fond jaune, pour Coiff & Co"),
    ('coiff-co-erwanrio-24.jpg', '2:3', 4, "Deux amies qui rient devant des aplats vert et lilas, pour Coiff & Co"),
])
serie('ph-atelier', [
    ('atelier-intermede-erwanrio-3.jpg', '3:4', 4, "Trois modèles sur un canapé, salon d'atelier, pour Atelier Intermède"),
    ('atelier-intermede-erwanrio-5.jpg', '3:4', 4, "Modèle en veste marine sur un canapé, pour Atelier Intermède"),
    ('atelier-intermede-erwanrio-9.jpg', '3:4', 4, "Modèle assise sur un tapis de laine, pour Atelier Intermède"),
    ('atelier-intermede-erwanrio-12.jpg', '3:4', 4, "Modèle en combinaison crème contre un mur de pierre, pour Atelier Intermède"),
    ('atelier-intermede-erwanrio-4.jpg', '3:4', 4, "Modèle assise sur une table ronde, échelle et chevalets, pour Atelier Intermède"),
    ('atelier-intermede-erwanrio-14.jpg', '3:4', 4, "Modèle en robe kaki assise sur un banc de bois, pour Atelier Intermède"),
])
serie('ph-shine', [
    ('shine-erwanrio-12.jpg', '4:5', 4, "Open space lumineux, tables et bancs rouges, pour Shine"),
    ('shine-erwanrio-3.jpg', '4:5', 4, "Réunion autour d'une table bleue devant un rideau rose, pour Shine"),
    ('shine-erwanrio-18.jpg', '4:5', 4, "Femme qui passe une porte rouge, pour Shine"),
    ('shine-erwanrio-10.jpg', '4:5', 4, "Atelier d'expédition, cartons et tablette, pour Shine"),
    ('shine-erwanrio-16.jpg', '4:5', 4, "Bureau vu d'en haut, équipe au travail, pour Shine"),
])
serie('ph-yr', [
    ('yves-rocher-2-erwanrio-7.jpg', '4:5', 4, "Trait de crème sur fond vert où l'on lit « 100 h d'hydratation », pour Yves Rocher"),
    ('yves-rocher-2-erwanrio-8.jpg', '4:5', 4, "Crème où sont écrits les mots « Renforce la barrière cutanée », pour Yves Rocher"),
    ('yves-rocher-2-erwanrio-9.jpg', '4:5', 4, "Fond de teint étalé où l'on lit « FPS 50 », pour Yves Rocher"),
    ('yves-rocher-2-erwanrio-2.jpg', '4:5', 4, "Pot de crème bleu ouvert, texture fouettée, pour Yves Rocher"),
    ('yves-rocher-erwanrio-2.jpg', '4:5', 4, "Mains dans des cheveux mouillés, gamme Réparation d'Yves Rocher"),
])
serie('ph-nora', [
    ('nora-hamzawi-erwanrio-7.jpg', '1:1', 3, "Couverture du roman-photo « Couple » de Nora Hamzawi"),
    ('nora-hamzawi-erwanrio-3.jpg', '4:5', 3, "Page du roman-photo : un couple à table dans une cuisine"),
    ('nora-hamzawi-erwanrio-5.jpg', '1:1', 3, "Page du roman-photo : « T'as pas vu mes t-shirts blancs ? »"),
])
e('ph-bonnemaman-1', 'tara-jarmon-2.png', 'galerie', '1:1', G, 4, "Mains d'enfant tenant un pot de confiture décoré de fleurs, pour Bonne Maman")

e('pr-visuel', 'gemmyo-erwanrio-16.jpg', 'galerie', '4:5', S, 4, "Lampe de laiton, coupe de champagne et écrin à bague sur une console, pour Gemmyo")

# Références : ouverture
e('ref-ouverture', 'tara-jarmon-erwanrio-5.jpg', 'galerie', '2:3', [640, 960, 1333], 4, "Moniteur Sony d'époque qui affiche une invitée en plateau, séance Tara Jarmon")

# Images générées (Grok) : très peu, ambiances seulement
GR = 'recu/grok/'
e('grok/studio', GR + 'studio.jpg', 'section-fond', '16:9', [960, 1440, 1920], 5, "Studio photo vide au fond blanc arrondi, tabouret de bois et projecteurs éteints (illustration générée)",
  mobile='9:16', source_mobile=GR + 'studio-mobile.jpg', page='contact', emplacement="Contact : ouverture (grand fond, texte à gauche)", priorite='indispensable', zone_texte='gauche', gabarit='ouverture',
  consigne_scene="a wide empty professional photo studio with a seamless white cyclorama wall curving into the floor, a single bare wooden stool off-center on the right, two softbox lights on stands switched off, a few strips of blue gaffer tape marking positions on the pale grey floor, coiled black cables, soft daylight from a high side window, calm and clean, the left third of the frame is plain pale wall for a title")
e('grok/table', GR + 'table.jpg', 'galerie', '4:5', [640, 960, 1200], 4, "Table de travail de décorateur : échantillons de tissus, nuancier, mètre ruban, croquis (illustration générée)",
  page='contact', emplacement="Contact : section « Pour un premier échange » (image à droite)", priorite='conseillee', gabarit='scene-metier',
  consigne_scene="top-down view of a set designer's work table: fabric swatches in muted colours, a paint colour fan deck, a yellow measuring tape, a cutter, small wooden furniture samples, loose sheets of blank tracing paper, a coffee cup, warm natural light, cobalt blue accents on one swatch")
e('grok/atelier', GR + 'atelier.jpg', 'galerie', '4:5', [640, 960, 1200], 4, "Coin d'atelier de décor : châssis de bois, pots de peinture et toile blanche (illustration générée)",
  page='404', emplacement="Page 404 : image à droite du titre", priorite='conseillee', gabarit='404',
  consigne_scene="a corner of a film set construction workshop: an unpainted plywood wall flat on its wooden frame leaning against a white wall, a half-built doorway frame, paint cans and rollers on a drop cloth, a stepladder, a single work lamp, quiet and empty, nobody in the frame")

json.dump(plan, open('plan-images.json', 'w'), ensure_ascii=False, indent=1)
print(len(plan), 'entrées')
