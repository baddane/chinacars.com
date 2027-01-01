# File de sujets — vehiculeschinois.com

## RÈGLES DE LA ROUTINE (à lire en entier avant toute publication)

Contexte : le 12/12/2026, AdSense a refusé le site pour « contenu à faible valeur
informative ». Le site publiait trop de pages courtes et répétitives. Jusqu'à nouvel ordre :

1. **Rythme** : publier UNIQUEMENT le lundi, le mercredi et le vendredi (heure de Paris).
   Les autres jours, ne rien modifier et ne rien committer.
2. **Un seul contenu par passage**, de **900 mots minimum** (hors balises), qui apporte une
   information utile introuvable dans le tableau du duel : à qui convient chaque voiture,
   calculs de coût sur 15 000 et 30 000 km par an, limites des chiffres homologués, etc.
3. **Ne plus ajouter de duel** dans `src/data/duels.ts`. Les 175 duels existants suffisent.
4. Prendre le PREMIER élément non coché, dans l'ordre A, B, C ci-dessous, et le cocher
   (`- [x]`) dans le même commit.
5. Chiffres : uniquement ceux de `src/data/cars.ts` (les mêmes que le tableau du duel) ou d'une
   source officielle citée. Aucun essai, prise en main ou visite revendiqués. Pas de date de
   publication antidatée : `publishedAt` = le jour du passage.
6. Images : uniquement `public/cars/`. Modèle BYD Seagull = « Dolphin Surf » en France.

### Comment écrire l'analyse d'un duel (section A)

Ajouter un article en TÊTE de `src/data/articles.ts` dont le **slug commence exactement par
le slug du duel** suivi d'un tiret (ex. duel `jaecoo-7-vs-toyota-rav4` → slug
`jaecoo-7-vs-toyota-rav4-hybride-rechargeable-ou-hybride`). Le site l'intègre alors
automatiquement dans la page du duel (section « Notre analyse ») et redirige l'URL de
l'article vers le duel : il n'y a PAS de page article séparée, donc pas de doublon.
L'`excerpt` (2-3 phrases chiffrées) sert d'introduction à la page du duel.
Modèles à suivre : `hyundai-tucson-vs-jaecoo-7-hybride-ou-hybride-rechargeable` et
`byd-seal-u-vs-hyundai-tucson-electrique-ou-hybride`.

### Comment étoffer un article (section B)

Réécrire le `body` de l'article existant (même slug) pour dépasser 900 mots, en corrigeant
toute affirmation non vérifiable ; mettre à jour `publishedAt` n'est pas nécessaire. Un article
de moins de 600 mots que Google ne montre pas est retiré de l'index (`src/lib/editorial.ts`) ;
une fois étoffé, il revient automatiquement.

## A. Analyses des duels qui reçoivent du trafic (priorité 1)

- [x] Analyse du duel `hyundai-tucson-vs-jaecoo-7` (501 impressions en 3 mois) — fait le 12/12
- [x] Analyse du duel `byd-seal-u-vs-hyundai-tucson` (212 impressions en 3 mois) — fait le 12/12
- [x] Analyse du duel `jaecoo-7-vs-toyota-rav4` (171 impressions en 3 mois) — fait le 21/12
- [x] Analyse du duel `mg3-hybrid-vs-toyota-yaris` (170 impressions en 3 mois) — fait le 23/12
- [x] Analyse du duel `mg-zs-hybrid-vs-toyota-yaris-cross` (162 impressions en 3 mois) — fait le 25/12
- [x] Analyse du duel `jaecoo-7-vs-vw-tiguan` (160 impressions en 3 mois) — fait le 28/12
- [x] Analyse du duel `jaecoo-7-vs-dacia-bigster` (139 impressions en 3 mois) — fait le 30/12
- [x] Analyse du duel `byd-atto-3-vs-renault-megane-e-tech` (137 impressions en 3 mois) — fait le 01/01
- [ ] Analyse du duel `peugeot-e-208-vs-byd-seagull` (127 impressions en 3 mois)
- [ ] Analyse du duel `byd-seal-vs-zeekr-001` (121 impressions en 3 mois)
- [ ] Analyse du duel `xpeng-g6-vs-byd-sealion-7` (103 impressions en 3 mois)
- [ ] Analyse du duel `byd-seal-u-vs-toyota-rav4` (94 impressions en 3 mois)
- [ ] Analyse du duel `byd-seal-u-vs-vw-tiguan` (92 impressions en 3 mois)
- [ ] Analyse du duel `dacia-duster-vs-toyota-yaris-cross` (75 impressions en 3 mois)
- [ ] Analyse du duel `jaecoo-7-vs-peugeot-3008` (74 impressions en 3 mois)
- [ ] Analyse du duel `byd-tang-vs-chery-tiggo-8-pro` (73 impressions en 3 mois)
- [ ] Analyse du duel `mg-zs-hybrid-vs-omoda-5-shs-h` (69 impressions en 3 mois)
- [ ] Analyse du duel `zeekr-x-vs-xpeng-g6` (60 impressions en 3 mois)
- [ ] Analyse du duel `xpeng-g6-vs-vw-tiguan` (52 impressions en 3 mois)
- [ ] Analyse du duel `byd-atto-3-vs-peugeot-2008` (38 impressions en 3 mois)
- [ ] Analyse du duel `xpeng-g6-vs-peugeot-3008` (37 impressions en 3 mois)
- [ ] Analyse du duel `toyota-rav4-vs-hyundai-tucson` (35 impressions en 3 mois)
- [ ] Analyse du duel `byd-atto-3-vs-dacia-duster` (32 impressions en 3 mois)
- [ ] Analyse du duel `omoda-5-shs-h-vs-toyota-c-hr` (31 impressions en 3 mois)
- [ ] Analyse du duel `byd-atto-3-vs-toyota-c-hr` (31 impressions en 3 mois)
- [ ] Analyse du duel `omoda-5-shs-h-vs-dacia-duster` (30 impressions en 3 mois)
- [ ] Analyse du duel `mg3-hybrid-vs-dacia-sandero-stepway` (30 impressions en 3 mois)
- [ ] Analyse du duel `byd-seal-vs-byd-han` (30 impressions en 3 mois)

## B. Articles de référence à étoffer (très cités dans le site, aujourd'hui retirés de l'index)

- [ ] `chery-tiggo-8-pro-suv-7-places` (88 impressions, encore indexé mais 390 mots vagues, sans aucun chiffre) — fiche chiffrée depuis cars.ts
- [ ] `garantie-7-ans-10-ans-constructeurs-chinois-comparatif` (lié depuis 100 pages)
- [ ] `securite-voitures-chinoises-niveau-europeen-2026` (95 liens) — sourcer chaque note sur euroncap.com
- [ ] `decote-voitures-chinoises-risque-mg-byd-2026` (59 liens)
- [ ] `hybride-vs-phev-comparatif-mg-byd` (47 liens)
- [ ] `charge-800v-zeekr-xpeng-humilient-constructeurs-historiques` (28 liens) — titre à rendre factuel
- [ ] `top-10-voitures-chinoises-meilleure-autonomie-2026` (20 liens)
- [ ] `entretien-voiture-chinoise-france-reseaux-sav` (9 liens)
- [ ] `bonus-ecologique-2026-voitures-chinoises-eligibles` (9 liens) — vérifier sur service-public.fr

## C. Sujets nouveaux (Search Console)

- [x] BYD Atto 3 Evo vs Peugeot e-2008 : lequel choisir ? (requête « byd atto 3 vs peugeot e-2008 », pos. 15) — ignoré : la paire a déjà un duel et un article (règle anti-doublon)
- [x] Dacia ou MG : quelle marque choisir en 2026 ? (« dacia vs mg », 155 impressions, pos. 46) — article marque contre marque, pas un duel de modèles
- [x] Dacia ou Leapmotor : Spring contre T03, Duster contre B10 (« dacia vs leapmotor », 155 impressions)
- [x] BYD ou Zeekr : quelle marque électrique chinoise choisir ? (« zeekr vs byd », 38 impressions)
- [ ] BYD ou XPeng : les deux approches de l'électrique chinois (« xpeng vs byd »)
- [ ] BYD ou Xiaomi : qui fait la meilleure berline électrique ? (« xiaomi vs byd »)
- [ ] SUV chinois 7 places : Tang, Tiggo 8 Pro, MG S9, comparatif 2026 (« byd 7 places », « chery tiggo 8 7 places »)
- [ ] Jaecoo 7 SHS : prix, autonomie électrique, consommation réelle annoncée (« jaecoo 7 shs »)
- [ ] Jaecoo 5 ou Jaecoo 7 : lequel choisir ? (« jaecoo 5 ou 7 »)
- [ ] Omoda ou Jaecoo : quelles différences entre les deux marques de Chery ? (« omoda ou jaecoo »)
- [ ] Acheter une BYD en 0 km chez un mandataire : prix, garantie, pièges (« byd atto 3 zero-km », « byd sealion 7 zero-km »)
- [ ] Jaecoo E5 vs Hyundai Tucson (« hyundai tucson vs jaecoo e5 », pos. 8,7) — vérifier d'abord le nom commercial en France (Omoda E5 / Jaecoo E5)
- [ ] Omoda 5 SHS-H : prix, consommation et avis (« omoda 5 shs-h »)
