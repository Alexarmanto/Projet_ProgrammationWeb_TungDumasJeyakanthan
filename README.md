# Projet_ProgrammationWeb_TungDumasJeyakanthan

#  Site Vitrine - Département Informatique de l'EFREI


> **Projet Académique T1504N-INGE1-New** > Ce site a été réalisé dans le cadre du module de Programmation Web de 1ère année d'école d'ingénieur.

---

## L'Équipe Projet (Groupe ING1NEW1)

* **TUNG Alexandre** 
* **DUMAS Eloi** 
* **JEYAKANTHAN Matusun** 

---

##  Fonctionnalités Clés

Ce projet a été développé en **"Vanilla JS"** (sans framework ni librairie externe) pour démontrer notre maîtrise des technologies fondamentales du Web.

### 1.  Chatbot Intelligent
Un assistant virtuel capable de répondre aux questions fréquentes (Admissions, Stages, Contact).
* **Particularité Technique :** Les données sont intégrées directement dans le script pour contourner les restrictions de sécurité CORS des navigateurs. Le chatbot fonctionne ainsi **sans serveur local**, simplement en ouvrant le fichier HTML.

### 2.  Planning Dynamique (Persistance des données)
Sur la page *Vie Étudiante*, l'utilisateur peut créer son propre emploi du temps.
* **Technique :** Utilisation de l'API **LocalStorage** pour sauvegarder les données dans le navigateur. Les cours ajoutés restent visibles même après fermeture de la page.

### 3.  Accordéon des Formations
Sur la page *Formations*, un système de cartes interactives.
* **Technique :** Animation fluide réalisée via la manipulation de la propriété CSS `max-height` en JavaScript (calcul via `scrollHeight`).

### 4.  Carrousel "Infini"
Sur la page *Accueil*, un slider présentant les atouts du campus.
* **Technique :** Calcul dynamique de la largeur des cartes et translation CSS via JavaScript.

---

## Choix Techniques & Contraintes

* **Zéro Framework :** Conformément aux consignes, aucun framework (Bootstrap, Tailwind) n'a été utilisé. Tout le design est fait main.
* **CSS Grid & Flexbox :** L'architecture du site repose sur les standards modernes (`display: grid` pour les grilles de cartes, `flex` pour les alignements) pour assurer un **Responsive Design** natif (Mobile First).
* **Variables CSS :** Utilisation de `:root` pour harmoniser la charte graphique (Bleu EFREI `#1a2b56`).
* **W3C :** Le code respecte la sémantique HTML5 (Header, Nav, Section, Footer).

---
