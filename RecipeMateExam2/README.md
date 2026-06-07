\# RecipeMate



RecipeMate is een mobiele recepten-app gebouwd met \*\*Expo\*\* en \*\*React Native\*\* voor de examenopdracht van \*\*Web Expert 2\*\* binnen het Graduaat Digitale Vormgeving.



De app laat gebruikers recepten zoeken via een publieke REST API, receptdetails bekijken, recepten favoriet maken, favorieten offline bewaren en recepten delen via de native share-functionaliteit van het toestel.



\---



\## Installatie



Clone de repository:



```bash

git clone <jouw-github-repository-url>

cd RecipeMateExam2

```



Installeer de dependencies:



```bash

npm install

```



Start het Expo-project:



```bash

npx expo start -c

```



\---



\## Project starten



Voor ontwikkeling werd gebruikgemaakt van een Android Studio emulator.



1\. Open Android Studio.

2\. Start een emulator via \*\*Virtual Device Manager\*\*.

3\. Start Expo in de terminal:



```bash

npx expo start -c

```



4\. Druk in de terminal op:



```bash

a

```



De app opent daarna op de Android emulator.



\---



\## Gebruikte technologieën



De applicatie gebruikt:



\- Expo

\- React Native

\- JavaScript

\- React Navigation

\- Native Stack Navigator

\- Bottom Tab Navigator

\- Drawer Navigator

\- Context API

\- AsyncStorage

\- Expo SecureStore

\- Expo Crypto

\- React Native Reanimated

\- TheMealDB REST API

\- Native Share API van React Native



\---



\## API-documentatie



De app gebruikt de publieke REST API van \*\*TheMealDB\*\*.



\### Base URL



```txt

https://www.themealdb.com/api/json/v1/1

```



\### Recepten zoeken



```txt

GET /search.php?s={zoekterm}

```



Voorbeeld:



```txt

https://www.themealdb.com/api/json/v1/1/search.php?s=chicken

```



Dit endpoint geeft recepten terug op basis van een zoekterm.



\### Receptdetails ophalen



```txt

GET /lookup.php?i={idMeal}

```



Voorbeeld:



```txt

https://www.themealdb.com/api/json/v1/1/lookup.php?i=52772

```



Dit endpoint geeft de details van één recept terug, zoals titel, afbeelding, categorie, regio, ingrediënten, hoeveelheden en bereidingsinstructies.



\---



\## Architectuur



De app volgt deze mapstructuur:



```txt

src/

├── api/

│   └── mealsApi.js

├── components/

│   ├── AnimatedPressable.js

│   ├── AppButton.js

│   ├── EmptyState.js

│   ├── ErrorMessage.js

│   ├── LoadingView.js

│   └── RecipeCard.js

├── context/

│   ├── AuthContext.js

│   └── FavoritesContext.js

├── navigation/

│   ├── AuthNavigator.js

│   ├── HomeStack.js

│   ├── MainDrawer.js

│   └── MainTabs.js

├── screens/

│   ├── AboutScreen.js

│   ├── FavoritesScreen.js

│   ├── HomeScreen.js

│   ├── LoginScreen.js

│   ├── ProfileScreen.js

│   ├── RecipeDetailScreen.js

│   ├── RegisterScreen.js

│   └── SettingsScreen.js

├── storage/

│   ├── asyncStorage.js

│   └── secureStore.js

├── theme/

│   └── colors.js

└── utils/

&#x20;   ├── recipeUtils.js

&#x20;   └── validation.js

```



\---



\## Navigatiestructuur



De app gebruikt drie soorten navigatie:



\- Stack navigation

\- Tab navigation

\- Drawer navigation



Structuur:



```txt

App

├── AuthNavigator

│   ├── LoginScreen

│   └── RegisterScreen

│

└── MainDrawer

&#x20;   ├── MainTabs

&#x20;   │   ├── HomeStack

&#x20;   │   │   ├── HomeScreen

&#x20;   │   │   └── RecipeDetailScreen

&#x20;   │   ├── FavoritesScreen

&#x20;   │   └── ProfileScreen

&#x20;   │

&#x20;   ├── SettingsScreen

&#x20;   └── AboutScreen

```



\---



\## Geïmplementeerde functies



De app bevat:



\- Registreren

\- Inloggen

\- Uitloggen

\- Auth-sessie bewaren

\- Recepten zoeken via REST API

\- Receptdetails bekijken

\- Ingrediënten tonen

\- Bereidingsinstructies tonen

\- Recepten favoriet maken

\- Favorieten verwijderen

\- Favorieten offline bewaren

\- Aantal favorieten tonen op profielpagina

\- API-cache opslaan

\- Offline fallback tonen

\- Cache wissen via instellingen

\- Native share-functionaliteit

\- Loading states

\- Error handling

\- Formuliervalidatie

\- Drawer navigation

\- Tab navigation

\- Stack navigation

\- Safe area ondersteuning

\- Reanimated knopanimaties

\- Reanimated card animaties

\- App icon en splash screen configuratie



\---



\## Native functionaliteit



De app gebruikt de native \*\*Share API\*\* van React Native.



Op de detailpagina van een recept kan de gebruiker op \*\*Deel recept\*\* klikken. Daarna opent Android het native share-menu, waarmee het recept gedeeld kan worden via beschikbare apps op het toestel.



Deze keuze is privacyvriendelijk omdat er geen gevoelige permissies zoals camera of locatie nodig zijn.



\---



\## Authenticatie



De app bevat lokale demo-authenticatie.



Gebruikers kunnen:



\- een account registreren

\- inloggen

\- uitloggen

\- ingelogd blijven na herstart van de app



De actieve sessie wordt opgeslagen via \*\*Expo SecureStore\*\*.



Wachtwoorden worden lokaal gehasht met \*\*Expo Crypto\*\* voordat ze worden opgeslagen.



\### Demo-account



Bij eerste gebruik moet een account worden aangemaakt.



Voorbeeld:



```txt

Naam: Demo Student

E-mail: demo@recipemate.be

Wachtwoord: demo123

```



Daarna kan met deze gegevens opnieuw worden ingelogd.



\---



\## Offline functionaliteit



De app heeft minimale offline functionaliteit.



\### Favorieten



Favoriete recepten worden lokaal opgeslagen via AsyncStorage. Daardoor blijven ze beschikbaar na het sluiten van de app en kunnen ze offline bekeken worden.



\### API-cache



Wanneer recepten succesvol worden opgehaald via de API, worden ze lokaal opgeslagen als cache.



Als de API of internetverbinding niet beschikbaar is, probeert de app de laatst opgeslagen recepten te tonen.



De gebruiker krijgt dan een melding:



```txt

Je bekijkt offline opgeslagen recepten.

```



Via de instellingenpagina kan de cache gewist worden.



\---



\## Animaties



De app gebruikt animaties met \*\*React Native Reanimated\*\*.



\### Knopanimatie



Knoppen gebruiken een scale-animatie wanneer de gebruiker erop drukt. De knop wordt kort kleiner en keert daarna terug naar de normale grootte.



\### Receptkaartanimatie



Receptkaarten verschijnen met een fade/slide animatie. Ze komen licht van onder naar boven binnen en worden geleidelijk zichtbaar.



\---



\## Privacy



De app gebruikt geen:



\- camera

\- microfoon

\- locatie

\- contacten

\- push notificaties



Alle gebruikersdata blijft lokaal op het toestel.



Opgeslagen data:



| Data | Opslag |

|---|---|

| Auth-sessie | Expo SecureStore |

| Lokale demo-gebruikers | Expo SecureStore |

| Favorieten | AsyncStorage |

| API-cache | AsyncStorage |



Er wordt geen echte backend gebruikt en er wordt geen persoonlijke data doorgestuurd naar een eigen server.



\---



\## Teststrategie



De app werd manueel getest op een Android emulator via Android Studio.



Geteste flows:



\### Authenticatie



\- Registreren met geldige gegevens

\- Registreren met ongeldig e-mailadres

\- Registreren met te kort wachtwoord

\- Registreren met verschillende wachtwoorden

\- Inloggen met correcte gegevens

\- Inloggen met fout wachtwoord

\- Uitloggen

\- App herstarten en sessie behouden



\### Navigatie



\- Navigeren via drawer

\- Navigeren via tabs

\- Navigeren van Home naar detailpagina

\- Terug navigeren van detailpagina naar Home

\- Navigeren naar Settings

\- Navigeren naar About



\### API



\- Recepten laden bij opstart

\- Zoeken op `chicken`

\- Zoeken op `pasta`

\- Zoeken op `beef`

\- Zoeken met ongeldige zoekterm

\- Error state tonen wanneer geen recepten gevonden zijn



\### Favorieten



\- Recept favoriet maken

\- Favoriet verwijderen

\- Favorieten bekijken in favorietentab

\- Aantal favorieten controleren op profielpagina

\- Favorieten behouden na app herstart



\### Offline functionaliteit



\- Recepten laden en cache opslaan

\- Internetverbinding simuleren als offline

\- Offline cache tonen

\- Cache wissen via instellingen

\- Controleren dat favorieten offline beschikbaar blijven



\### Native functionaliteit



\- Share-knop openen op detailpagina

\- Native Android share-menu controleren



\### UI/UX



\- Loading states controleren

\- Error messages controleren

\- Formuliervalidatie controleren

\- Animaties controleren

\- Responsive layout controleren op Android emulator



\---



\## Bekende problemen en beperkingen



\- Authenticatie is lokaal en bedoeld voor demonstratie.

\- Er is geen echte backend.

\- Er is geen synchronisatie tussen toestellen.

\- Favorieten zijn toestelgebonden.

\- API-cache bevat enkel de laatst succesvol geladen receptenlijst.

\- Offline detailpagina’s kunnen opnieuw API-data nodig hebben als het recept niet volledig lokaal beschikbaar is.

\- Push notificaties zijn niet geïmplementeerd.

\- Er zijn geen automatische unit tests toegevoegd.



\---



\## Toekomstige verbeteringen



Mogelijke uitbreidingen:



\- Echte backend-authenticatie

\- Cloudopslag voor gebruikersdata

\- Synchronisatie tussen toestellen

\- Donkere modus

\- Boodschappenlijstje

\- Meal planner

\- Push notificaties

\- Filteren op categorie

\- Filteren op regio

\- Favorieten sorteren

\- Recepten volledig offline beschikbaar maken

\- Unit tests en integratietests toevoegen

\- UI-tests voor belangrijke gebruikersflows toevoegen



\---



\## Evaluatievereisten afgevinkt



| Vereiste | Status |

|---|---|

| Minstens 3 hoofdschermen | Geïmplementeerd |

| Stack navigation | Geïmplementeerd |

| Tab navigation | Geïmplementeerd |

| Drawer navigation | Geïmplementeerd |

| Safe area context | Geïmplementeerd |

| Duidelijke projectstructuur | Geïmplementeerd |

| Context API | Geïmplementeerd |

| App icon en splash config | Geconfigureerd |

| Responsive design | Geïmplementeerd |

| Minstens 2 animaties | Geïmplementeerd |

| Formuliervalidatie | Geïmplementeerd |

| Error handling | Geïmplementeerd |

| Loading states | Geïmplementeerd |

| Minstens 3 custom components | Geïmplementeerd |

| AsyncStorage | Geïmplementeerd |

| SecureStore | Geïmplementeerd |

| REST API | Geïmplementeerd |

| Native device feature | Share functionaliteit |

| Authenticatie | Geïmplementeerd |

| Logout | Geïmplementeerd |

| Caching | Geïmplementeerd |

| Offline basisfunctionaliteit | Geïmplementeerd |



\---



\## Auteur



Gemaakt door:



```txt

Mathijs Jammaers

```



Voor:



```txt

Graduaat Digitale Vormgeving

Web Expert 2

React Native Examenopdracht

```

