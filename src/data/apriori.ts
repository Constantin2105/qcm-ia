import type { QCM } from './types';

export const aprioriQCM: QCM = {
  id: 'apriori',
  title: 'Apriori - Règles d\'association',
  totalQuestions: 50,
  questions: [
    { id: 1, text: "Dans quel paradigme de l'apprentissage automatique l'algorithme Apriori s'inscrit-il ?", options: [
      { id: 'A', text: "Apprentissage supervisé par classification discriminante" },
      { id: 'B', text: "Apprentissage supervisé par régression linéaire" },
      { id: 'C', text: "Apprentissage non supervisé pour l'extraction de structures latentes" },
      { id: 'D', text: "Apprentissage par renforcement basé sur les processus de décision de Markov" }
    ], correct: 'C' },
    { id: 2, text: "Quelle est la définition formelle d'une règle d'association dans le cadre de cet algorithme ?", options: [
      { id: 'A', text: "Une corrélation linéaire entre deux variables continues" },
      { id: 'B', text: "Une implication logique de la forme X → Y, où X et Y sont des ensembles d'items disjoints (X ∩ Y = ∅)" },
      { id: 'C', text: "Une fonction de partitionnement regroupant des transactions par similarité cosinus" },
      { id: 'D', text: "Une structure hiérarchique de dépendances bayésiennes sans contrainte de disjonction" }
    ], correct: 'B' },
    { id: 3, text: "Qu'est-ce qu'une « transaction » au sens théorique de la fouille de données ?", options: [
      { id: 'A', text: "Un transfert de flux entre deux nœuds d'un graphe" },
      { id: 'B', text: "Une itération du processus de mise à jour des poids synaptiques" },
      { id: 'C', text: "Un ensemble fini d'items (articles, événements ou comportements) identifié de manière unique dans une base de données" },
      { id: 'D', text: "Une opération atomique de modification d'un index inversé" }
    ], correct: 'C' },
    { id: 4, text: "La nature des bases de données exploitées par Apriori est généralement qualifiée de :", options: [
      { id: 'A', text: "Base transactionnelle creuse (sparse), où chaque entrée ne contient qu'une fraction des items possibles" },
      { id: 'B', text: "Base relationnelle normalisée au sens de la troisième forme normale (3NF)" },
      { id: 'C', text: "Base de données vectorielle optimisée pour la recherche de plus proches voisins" },
      { id: 'D', text: "Matrice de covariance dense issue d'une réduction de dimensionnalité" }
    ], correct: 'A' },
    { id: 5, text: "Comment définit-on un « k-itemset » ?", options: [
      { id: 'A', text: "Un ensemble de règles possédant un lift supérieur à un seuil k" },
      { id: 'B', text: "Une combinaison composée de précisément k items distincts" },
      { id: 'C', text: "Le nombre de scans nécessaires pour valider la fréquence d'un item" },
      { id: 'D', text: "Une partition de la base de données divisée en k sous-ensembles" }
    ], correct: 'B' },
    { id: 6, text: "Sur quelle propriété mathématique repose l'efficacité de l'élagage dans l'algorithme Apriori ?", options: [
      { id: 'A', text: "La convergence stochastique vers l'optimum global" },
      { id: 'B', text: "La propriété d'anti-monotonie du support" },
      { id: 'C', text: "L'indépendance conditionnelle des variables aléatoires" },
      { id: 'D', text: "La linéarité de l'espérance mathématique" }
    ], correct: 'B' },
    { id: 7, text: "Selon le principe d'anti-monotonie, si un ensemble d'items S est jugé fréquent, que peut-on affirmer ?", options: [
      { id: 'A', text: "Tous les super-ensembles de S sont également fréquents" },
      { id: 'B', text: "Tous les sous-ensembles de S sont également fréquents" },
      { id: 'C', text: "Le lift de tout sous-ensemble de S est supérieur à 1" },
      { id: 'D', text: "La confiance des règles dérivées de S est maximale" }
    ], correct: 'B' },
    { id: 8, text: "Si un ensemble d'items X est non fréquent par rapport au seuil min_support, quelle est la conséquence pour ses super-ensembles ?", options: [
      { id: 'A', text: "Ils doivent être évalués individuellement au prochain scan" },
      { id: 'B', text: "Ils sont nécessairement non fréquents et peuvent être élagués a priori" },
      { id: 'C', text: "Leur support est égal au support de X divisé par le nombre d'items" },
      { id: 'D', text: "Ils deviennent fréquents si le min_confidence est abaissé" }
    ], correct: 'B' },
    { id: 9, text: "Quel est l'impact de la propriété d'Apriori sur l'espace de recherche ?", options: [
      { id: 'A', text: "Elle garantit l'obtention d'un optimum global sans exploration exhaustive" },
      { id: 'B', text: "Elle réduit drastiquement le nombre de candidats à évaluer en élaguant les branches infructueuses" },
      { id: 'C', text: "Elle permet de traiter des variables continues sans discrétisation préalable" },
      { id: 'D', text: "Elle limite la profondeur des règles d'association à deux items maximum" }
    ], correct: 'B' },
    { id: 10, text: "La métrique du support est dite « monotone décroissante ». Cela signifie que :", options: [
      { id: 'A', text: "L'ajout d'un item à un ensemble ne peut qu'augmenter son support" },
      { id: 'B', text: "Le support d'un ensemble d'items est toujours inférieur ou égal au support de ses sous-ensembles" },
      { id: 'C', text: "Le support diminue linéairement avec le nombre de transactions de la base" },
      { id: 'D', text: "La fréquence d'un item est inversement proportionnelle à son rang de fréquence" }
    ], correct: 'B' },
    { id: 11, text: "Que mesure rigoureusement le Support d'un itemset X ?", options: [
      { id: 'A', text: "La fiabilité de l'implication X → Y" },
      { id: 'B', text: "La probabilité jointe P(X) estimée par la fréquence relative d'apparition de X dans la base" },
      { id: 'C', text: "La corrélation entre les items au sein de l'ensemble X" },
      { id: 'D', text: "La probabilité conditionnelle P(X|Y)" }
    ], correct: 'B' },
    { id: 12, text: "Quelle est la formulation mathématique exacte de la Confiance d'une règle X → Y ?", options: [
      { id: 'A', text: "Support(X) / Support(X ∪ Y)" },
      { id: 'B', text: "Support(X ∪ Y) / Support(X)" },
      { id: 'C', text: "Support(X ∪ Y) / Support(Y)" },
      { id: 'D', text: "Support(X) × Support(Y)" }
    ], correct: 'B' },
    { id: 13, text: "La Confiance peut être interprétée comme une mesure de :", options: [
      { id: 'A', text: "Probabilité conditionnelle P(Y|X), soit la probabilité que Y soit présent sachant que X l'est" },
      { id: 'B', text: "Dépendance statistique entre X et Y" },
      { id: 'C', text: "Fréquence globale de la règle dans la base de données" },
      { id: 'D', text: "Variance résiduelle du modèle d'association" }
    ], correct: 'A' },
    { id: 14, text: "Quelle est la fonction principale de la métrique Lift ?", options: [
      { id: 'A', text: "Évaluer la rareté d'une règle d'association" },
      { id: 'B', text: "Mesurer le degré de dépendance ou d'intérêt d'une règle en la comparant au hasard" },
      { id: 'C', text: "Calculer le temps CPU nécessaire à la génération de la règle" },
      { id: 'D', text: "Déterminer le nombre d'items contenus dans l'antécédent" }
    ], correct: 'B' },
    { id: 15, text: "Un Lift strictement supérieur à 1 (Lift > 1) indique :", options: [
      { id: 'A', text: "Une indépendance statistique totale entre les ensembles" },
      { id: 'B', text: "Une association positive, où la présence de X augmente la probabilité de présence de Y" },
      { id: 'C', text: "Une association négative, suggérant que X et Y s'excluent mutuellement" },
      { id: 'D', text: "Que le support de la règle est inférieur au minimum requis" }
    ], correct: 'B' },
    { id: 16, text: "Quelle est l'étape initiale obligatoire de l'algorithme Apriori ?", options: [
      { id: 'A', text: "La génération de paires d'items (2-itemsets)" },
      { id: 'B', text: "Le décompte du support des items individuels (1-itemsets)" },
      { id: 'C', text: "Le partitionnement de la base de données en k clusters" },
      { id: 'D', text: "Le calcul du lift de toutes les combinaisons possibles" }
    ], correct: 'B' },
    { id: 17, text: "L'algorithme Apriori est qualifié d'itératif « niveau par niveau » car :", options: [
      { id: 'A', text: "Il traite les transactions une par une jusqu'à épuisement" },
      { id: 'B', text: "Il explore les itemsets de taille k avant de passer à ceux de taille k+1" },
      { id: 'C', text: "Il augmente le seuil de support à chaque scan de la base" },
      { id: 'D', text: "Il utilise des réseaux de neurones à plusieurs couches" }
    ], correct: 'B' },
    { id: 18, text: "Quel est le critère d'arrêt naturel de l'algorithme Apriori ?", options: [
      { id: 'A', text: "Lorsque le temps de calcul dépasse une limite prédéfinie" },
      { id: 'B', text: "Lorsqu'aucun nouvel itemset fréquent ne peut plus être généré" },
      { id: 'C', text: "Dès que 50 règles d'association ont été extraites" },
      { id: 'D', text: "Lorsque le lift moyen des règles atteint son maximum" }
    ], correct: 'B' },
    { id: 19, text: "Dans l'étape de génération de candidats (k → k+1), comment sont formés les nouveaux itemsets ?", options: [
      { id: 'A', text: "Par sélection aléatoire dans la base transactionnelle" },
      { id: 'B', text: "Par combinaison d'itemsets fréquents de taille k partageant un préfixe commun" },
      { id: 'C', text: "Par union de tous les items non fréquents du niveau précédent" },
      { id: 'D', text: "Par soustraction des items ayant un support maximal" }
    ], correct: 'B' },
    { id: 20, text: "L'étape de jointure (self-join) vise à produire :", options: [
      { id: 'A', text: "Des règles d'association à partir des 1-itemsets" },
      { id: 'B', text: "Des candidats de taille k+1 potentiellement fréquents" },
      { id: 'C', text: "Une base de données compressée au format binaire" },
      { id: 'D', text: "Un index des transactions les plus longues" }
    ], correct: 'B' },
    { id: 21, text: "À quel moment précis les règles d'association sont-elles générées ?", options: [
      { id: 'A', text: "Simultanément au calcul du support des 1-itemsets" },
      { id: 'B', text: "Uniquement après l'identification complète de tous les itemsets fréquents" },
      { id: 'C', text: "Avant l'étape d'élagage pour maximiser le nombre de règles" },
      { id: 'D', text: "Lors de la phase de prétraitement One-Hot Encoding" }
    ], correct: 'B' },
    { id: 22, text: "Pourquoi l'algorithme doit-il effectuer plusieurs scans de la base de données ?", options: [
      { id: 'A', text: "Pour corriger les erreurs de mesure du support" },
      { id: 'B', text: "Pour valider le support réel des candidats générés à chaque itération k" },
      { id: 'C', text: "Pour s'assurer que les transactions sont triées par ordre alphabétique" },
      { id: 'D', text: "Pour recalculer la taille de la matrice binaire" }
    ], correct: 'B' },
    { id: 23, text: "Le passage d'un itemset fréquent {A, B} à une règle d'association nécessite de :", options: [
      { id: 'A', text: "Calculer le support de {A} et {B} séparément" },
      { id: 'B', text: "Évaluer la confiance de l'implication vis-à-vis du seuil min_confidence" },
      { id: 'C', text: "Vérifier que A et B ne sont pas dans la même transaction" },
      { id: 'D', text: "Normaliser le support par le logarithme du nombre d'items" }
    ], correct: 'B' },
    { id: 24, text: "Quel est l'ordre logique des opérations pour un niveau k donné ?", options: [
      { id: 'A', text: "Élagage → Jointure → Calcul du support" },
      { id: 'B', text: "Jointure (Génération) → Élagage (Pruning) → Calcul du support (Scan)" },
      { id: 'C', text: "Calcul du support → Génération de règles → Élagage" },
      { id: 'D', text: "Scan de la base → Définition des seuils → Jointure" }
    ], correct: 'B' },
    { id: 25, text: "Quelle est la contrainte de formatage des données indispensable à l'exécution d'Apriori ?", options: [
      { id: 'A', text: "Les données doivent être normalisées entre 0 et 1 selon une loi normale" },
      { id: 'B', text: "Les données doivent être encodées sous forme d'une matrice transactionnelle binaire (One-Hot Encoding)" },
      { id: 'C', text: "Les données doivent être structurées en séries temporelles continues" },
      { id: 'D', text: "Les items doivent être transformés en composantes principales (PCA)" }
    ], correct: 'B' },
    { id: 26, text: "L'interprétabilité d'Apriori est due au fait que :", options: [
      { id: 'A', text: "Il utilise des fonctions d'activation non linéaires" },
      { id: 'B', text: "Les règles produites sont des implications logiques simples (X → Y) intelligibles" },
      { id: 'C', text: "Les résultats sont présentés sous forme de vecteurs de caractéristiques abstraits" },
      { id: 'D', text: "L'algorithme fournit une explication probabiliste basée sur la densité de noyau" }
    ], correct: 'B' },
    { id: 27, text: "Les métriques de classification classiques (Accuracy, Precision) ne sont pas applicables ici car :", options: [
      { id: 'A', text: "Il n'y a pas de variable cible (label) à prédire dans l'apprentissage non supervisé" },
      { id: 'B', text: "Le support est une métrique supérieure en toute circonstance" },
      { id: 'C', text: "Les règles d'association ne concernent que des données textuelles" },
      { id: 'D', text: "L'algorithme Apriori est déterministe et non probabiliste" }
    ], correct: 'A' },
    { id: 28, text: "Si la covariance entre deux variables est proche de zéro, cela signifie :", options: [
      { id: 'A', text: "Elles sont fortement liées" },
      { id: 'B', text: "Elles sont indépendantes d'un point de vue linéaire" },
      { id: 'C', text: "Elles ont la même échelle" },
      { id: 'D', text: "Elles sont parfaitement corrélées" }
    ], correct: 'B' },
    { id: 29, text: "Un Lift inférieur à 1 (Lift < 1) suggère que :", options: [
      { id: 'A', text: "La présence de l'antécédent diminue la probabilité d'apparition du conséquent (corrélation négative)" },
      { id: 'B', text: "La règle est statistiquement plus forte que la moyenne" },
      { id: 'C', text: "La confiance est supérieure au support du conséquent" },
      { id: 'D', text: "Les items apparaissent ensemble plus souvent que par pur hasard" }
    ], correct: 'A' },
    { id: 30, text: "Pourquoi la Confiance seule peut-elle être trompeuse pour évaluer une règle ?", options: [
      { id: 'A', text: "Elle ne prend pas en compte la fréquence de base du conséquent Y" },
      { id: 'B', text: "Elle est mathématiquement instable sur de petites bases de données" },
      { id: 'C', text: "Elle ne permet pas de distinguer l'antécédent du conséquent" },
      { id: 'D', text: "Elle est toujours égale au Lift multiplié par le Support" }
    ], correct: 'A' },
    { id: 31, text: "Quel est l'effet technique d'un seuil min_support extrêmement bas sur la performance ?", options: [
      { id: 'A', text: "Une réduction de l'espace mémoire utilisé" },
      { id: 'B', text: "Une explosion combinatoire du nombre de candidats et une augmentation drastique du temps de calcul" },
      { id: 'C', text: "Une convergence accélérée vers les itemsets de grande taille" },
      { id: 'D', text: "Une simplification des règles d'association extraites" }
    ], correct: 'B' },
    { id: 32, text: "Comment réagit l'algorithme si le seuil min_confidence est fixé à une valeur très élevée ?", options: [
      { id: 'A', text: "Le nombre de règles générées diminue, ne conservant que les implications les plus robustes" },
      { id: 'B', text: "Le temps de scan de la base de données augmente linéairement" },
      { id: 'C', text: "L'élagage des itemsets fréquents devient impossible" },
      { id: 'D', text: "Le support des items individuels est automatiquement recalculé" }
    ], correct: 'A' },
    { id: 33, text: "Quelle caractéristique de la base de données influence le plus la consommation mémoire d'Apriori ?", options: [
      { id: 'A', text: "La couleur des étiquettes d'items" },
      { id: 'B', text: "Le nombre total d'items distincts et la longueur maximale des transactions" },
      { id: 'C', text: "La version du logiciel d'encodage binaire utilisé" },
      { id: 'D', text: "L'ordre chronologique des transactions dans le fichier CSV" }
    ], correct: 'B' },
    { id: 34, text: "Que signifie la sensibilité d'Apriori aux « bases volumineuses » mentionnée dans la littérature ?", options: [
      { id: 'A', text: "L'algorithme perd en précision statistique sur les gros volumes" },
      { id: 'B', text: "Le coût computationnel lié aux multiples scans de la base devient prohibitif" },
      { id: 'C', text: "Les règles d'association deviennent illisibles après 1000 transactions" },
      { id: 'D', text: "Le format One-Hot Encoding n'est plus supporté au-delà d'un certain seuil de lignes" }
    ], correct: 'B' },
    { id: 35, text: "Dans la structure d'une règle X → Y, la condition de disjonction X ∩ Y = ∅ est nécessaire pour :", options: [
      { id: 'A', text: "Garantir que le support soit toujours positif" },
      { id: 'B', text: "Éviter les règles triviales où un item impliquerait sa propre présence" },
      { id: 'C', text: "Réduire la complexité temporelle du calcul du lift" },
      { id: 'D', text: "Permettre l'usage de variables continues dans l'antécédent" }
    ], correct: 'B' },
    { id: 36, text: "La métrique de Support sert principalement à filtrer :", options: [
      { id: 'A', text: "Les règles peu fiables" },
      { id: 'B', text: "Les règles statistiquement insignifiantes ou trop rares" },
      { id: 'C', text: "Les règles ayant un lift proche de 1" },
      { id: 'D', text: "Les transactions contenant trop d'items" }
    ], correct: 'B' },
    { id: 37, text: "Une règle d'association générée par Apriori exprime :", options: [
      { id: 'A', text: "Une causalité déterministe entre les items" },
      { id: 'B', text: "Une tendance statistique ou une co-occurrence observée" },
      { id: 'C', text: "Une corrélation d'ordre supérieur dans un espace de Hilbert" },
      { id: 'D', text: "Une loi physique immuable régissant les transactions" }
    ], correct: 'B' },
    { id: 38, text: "Si le Lift d'une règle est égal à 1 (Lift = 1), que peut-on conclure sur les ensembles X et Y ?", options: [
      { id: 'A', text: "Ils sont parfaitement corrélés" },
      { id: 'B', text: "Ils sont statistiquement indépendants" },
      { id: 'C', text: "Ils sont disjoints mais fortement associés" },
      { id: 'D', text: "Ils ne peuvent pas former une règle d'association valide" }
    ], correct: 'B' },
    { id: 39, text: "Une confiance de 1,0 (ou 100 %) pour une règle X → Y implique que :", options: [
      { id: 'A', text: "X et Y sont parfaitement indépendants" },
      { id: 'B', text: "Chaque transaction contenant X contient systématiquement Y" },
      { id: 'C', text: "Chaque transaction contenant Y contient systématiquement X" },
      { id: 'D', text: "Le support de X est égal au nombre total de transactions" }
    ], correct: 'B' },
    { id: 40, text: "L'appellation « Apriori » fait référence au fait que l'algorithme :", options: [
      { id: 'A', text: "Utilise la connaissance des itemsets fréquents de taille k pour limiter la génération de candidats de taille k+1" },
      { id: 'B', text: "Nécessite une classification manuelle préalable des transactions" },
      { id: 'C', text: "Suppose une distribution de probabilité normale sur les items" },
      { id: 'D', text: "Évalue les règles avant même de considérer le support des items" }
    ], correct: 'A' },
    { id: 41, text: "Lors de la génération de candidats de taille k, un ensemble est immédiatement éliminé si :", options: [
      { id: 'A', text: "Son lift est inférieur à 1" },
      { id: 'B', text: "L'un de ses sous-ensembles de taille k-1 n'est pas fréquent" },
      { id: 'C', text: "Il contient plus de deux items issus de la même transaction" },
      { id: 'D', text: "Sa confiance estimée est inférieure au seuil de support" }
    ], correct: 'B' },
    { id: 42, text: "Qu'advient-il d'un candidat de taille k+1 si l'un de ses sous-ensembles n'a pas été validé comme fréquent au niveau k ?", options: [
      { id: 'A', text: "Son support est estimé par interpolation" },
      { id: 'B', text: "Il est élagué avant même tout comptage du support (pruning)" },
      { id: 'C', text: "Il est conservé uniquement si son lift est élevé" },
      { id: 'D', text: "Il est marqué comme « itemset candidat faible »" }
    ], correct: 'B' },
    { id: 43, text: "Pourquoi l'algorithme Apriori est-il jugé moins performant sur des bases de données dites « denses » ?", options: [
      { id: 'A', text: "Car le nombre d'itemsets fréquents devient massif, rendant l'étape de génération saturante" },
      { id: 'B', text: "Car il ne peut pas traiter plus de 10 items par transaction" },
      { id: 'C', text: "Car il nécessite une connexion internet permanente pour accéder aux métadonnées" },
      { id: 'D', text: "Car la confiance des règles y est structurellement nulle" }
    ], correct: 'A' },
    { id: 44, text: "Dans l'évaluation de la performance d'Apriori, on privilégie :", options: [
      { id: 'A', text: "Le score F1 et la courbe AUC-ROC" },
      { id: 'B', text: "Le temps de calcul, l'interprétabilité des règles et leur pertinence métier" },
      { id: 'C', text: "L'erreur quadratique moyenne (MSE) des supports" },
      { id: 'D', text: "La distance euclidienne entre les itemsets fréquents" }
    ], correct: 'B' },
    { id: 45, text: "Un « mauvais » choix des hyperparamètres (seuils) peut aboutir à :", options: [
      { id: 'A', text: "Une corruption irréversible des données sources" },
      { id: 'B', text: "Soit une absence totale de résultats, soit un volume de règles inexploitable par un humain" },
      { id: 'C', text: "Un changement automatique du type d'apprentissage vers le supervisé" },
      { id: 'D', text: "Une modification de la distribution de probabilité des items" }
    ], correct: 'B' },
    { id: 46, text: "Comment interpréter un support élevé pour une règle d'association ?", options: [
      { id: 'A', text: "La règle représente un comportement marginal mais systématique" },
      { id: 'B', text: "La règle est statistiquement représentative car elle concerne une part significative de la population" },
      { id: 'C', text: "La règle possède un fort pouvoir prédictif sur des données inédites" },
      { id: 'D', text: "La règle est nécessairement le résultat d'une corrélation positive" }
    ], correct: 'B' },
    { id: 47, text: "Quel est l'effet de l'élagage (pruning) sur le nombre de scans de la base de données ?", options: [
      { id: 'A', text: "Il permet de valider tous les itemsets en un scan unique, quelle que soit leur taille" },
      { id: 'B', text: "Il réduit le nombre de candidats dont le support doit être compté lors de chaque scan itératif" },
      { id: 'C', text: "Il augmente le nombre de scans pour garantir la précision statistique" },
      { id: 'D', text: "Il supprime la nécessité de scanner la base pour les 1-itemsets" }
    ], correct: 'B' },
    { id: 48, text: "Si l'on remplaçait le support par une métrique non monotone, l'algorithme Apriori :", options: [
      { id: 'A', text: "Conserverait la même efficacité algorithmique" },
      { id: 'B', text: "Ne pourrait plus utiliser l'élagage préventif des candidats" },
      { id: 'C', text: "Convergerait plus rapidement vers les règles fortes" },
      { id: 'D', text: "Deviendrait un algorithme d'apprentissage supervisé" }
    ], correct: 'B' },
    { id: 49, text: "Sans la propriété d'anti-monotonie, la complexité de l'extraction d'itemsets fréquents serait :", options: [
      { id: 'A', text: "Linéaire par rapport au nombre d'items" },
      { id: 'B', text: "Exponentielle (2^d), rendant le calcul impossible sur de larges catalogues d'items" },
      { id: 'C', text: "Constante, car le support est une métrique simple" },
      { id: 'D', text: "Logarithmique par rapport au nombre de transactions" }
    ], correct: 'B' },
    { id: 50, text: "Quel est le risque associé à une règle possédant une Confiance élevée mais un Lift proche de 1 ?", options: [
      { id: 'A', text: "La règle est fausse et doit être supprimée" },
      { id: 'B', text: "L'association apparente est probablement due au hasard (indépendance)" },
      { id: 'C', text: "La règle est trop rare pour être exploitable" },
      { id: 'D', text: "Le calcul du support a échoué" }
    ], correct: 'B' },
  ],
};
