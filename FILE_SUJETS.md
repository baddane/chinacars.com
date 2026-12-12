# File de sujets — vehiculeschinois.com

Source : Search Console (export du 08/12/2026, 3 mois). Chaque sujet répond à des
recherches réelles qui n'ont pas encore de page dédiée, ou dont la page est mal nommée.

**Règle pour la routine quotidienne** : prendre le PREMIER sujet non coché, le traiter,
puis le cocher (`- [x]`) dans le même commit. Quand la liste est vide, revenir au choix libre
en suivant les règles anti-doublon ci-dessous.

## Règles anti-doublon (obligatoires)

- Ne JAMAIS créer à la fois un article `/actualites` et un duel `/comparateur` sur la même paire
  de voitures : Google n'en fait monter aucun des deux.
- Avant d'écrire un article « X vs Y », vérifier `src/data/duels.ts` et `src/data/articles.ts` :
  si la paire existe déjà (dans un sens ou dans l'autre), choisir un autre sujet.
- Le duel ajouté chaque jour dans `duels.ts` porte sur une paire qui n'a NI duel NI article.
- Le titre d'un article tient en 65 caractères avant les deux-points (« X vs Y : … »).
- Le modèle BYD Seagull s'appelle « Dolphin Surf » en France : utiliser ce nom.
- Images : uniquement les photos de `public/cars/` (sous licence, créditées). Jamais d'image
  chargée depuis un autre site (wandaloo.com ou autre).
- Pas d'essai, de prise en main ou de visite revendiqués : le site compare des fiches techniques
  et des prix publics, il le dit.

## Sujets (ordre de priorité)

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
