export interface TheoryCategory {
  id: string;
  label: string;
  color: string;
  text: string;
}

export interface TheoryQuestion {
  id: string;
  kat: string;
  tresc: string;
  // Znaczniki układu są filtrowane przez skrypt importu.
  trescHtml?: string;
  odpowiedzi: string[];
  poprawna: number;
  media?: { kind: "image" | "video"; src: string };
  wyjasnienie: string;
}

export const THEORY_CATEGORIES: TheoryCategory[] = [
  { id: "oop", label: "OOP", color: "#ff00ff", text: "#ffff00" },
  { id: "sql", label: "SQL / BAZY", color: "#00ffff", text: "#000000" },
  { id: "testy", label: "TESTY", color: "#00ff00", text: "#000000" },
  { id: "algo", label: "ALGORYTMY", color: "#ffff00", text: "#ff0000" },
  { id: "mobile", label: "MOBILE", color: "#ff0000", text: "#ffff00" },
  { id: "cpp", label: "KOD", color: "#0000ff", text: "#ffff00" },
  { id: "web", label: "WEB", color: "#ff8800", text: "#000000" },
  { id: "sieci", label: "SIECI", color: "#3aa757", text: "#000000" },
  { id: "sprzet", label: "SPRZĘT", color: "#8a6a3b", text: "#ffffff" },
  { id: "bhp", label: "BHP / PRAWO", color: "#9900ff", text: "#ffff00" },
  { id: "projekt", label: "PROJEKT", color: "#a86ad9", text: "#ffffff" },
];

export const THEORY_QUESTIONS: TheoryQuestion[] = [
  {
    "id": "inf04-1",
    "kat": "web",
    "tresc": "Co to jest JWT (JSON Web Token)?",
    "odpowiedzi": [
      "Otwarty standard do bezpiecznego przekazywania informacji między stronami jako obiekt JSON",
      "Biblioteka JavaScript do manipulacji danymi JSON",
      "Format przechowywania danych w bazach NoSQL",
      "Protokół komunikacji między frontendem a backendem"
    ],
    "poprawna": 0,
    "wyjasnienie": "JWT, czyli JSON Web Token, to otwarty standard (RFC 7519), który definiuje sposób bezpiecznego przekazywania informacji między stronami jako obiekt JSON. Głównym celem JWT jest zapewnienie autoryzacji i integralności danych. Token składa się z trzech części: nagłówka, ładunku i podpisu. Nagłówek określa algorytm użyty do podpisu, ładunek zawiera dane użytkownika (np. identyfikator, role), a podpis umożliwia weryfikację, że token nie został zmieniony po jego wydaniu. Dzięki tej strukturze JWT jest popularny w aplikacjach webowych, gdzie użytkownicy muszą być autoryzowani w różnych sekcjach aplikacji. Praktycznym zastosowaniem JWT jest autoryzacja API, gdzie serwery mogą weryfikować tożsamość użytkowników na podstawie tokenów przesyłanych w nagłówkach HTTP, co zwiększa bezpieczeństwo i elastyczność w komunikacji między systemami. Warto podkreślić, że JWT powinny być używane zgodnie z najlepszymi praktykami, takimi jak stosowanie HTTPS, aby chronić dane przed przechwyceniem, oraz regularne odnawianie tokenów, aby zminimalizować ryzyko ich wykorzystywania przez osoby nieuprawnione."
  },
  {
    "id": "inf04-2",
    "kat": "web",
    "tresc": "Jakie metody umożliwiają przesyłanie danych z serwera do aplikacji front-end?",
    "odpowiedzi": [
      "formatu JSON",
      "biblioteki jQuery",
      "metody POST",
      "protokołem SSH"
    ],
    "poprawna": 0,
    "wyjasnienie": "JSON, czyli JavaScript Object Notation, to dość lekki format wymiany danych. Jest prosty do zrozumienia zarówno dla ludzi, jak i komputerów. To dlatego jest tak popularny w aplikacjach webowych, gdzie przesyła się dane między serwerem a klientem. Dzięki strukturze klucz-wartość łatwo jest mapować obiekty w JavaScript, co przyspiesza cały proces z danymi. Pomysł na zastosowanie? Na przykład, gdy przesyłasz dane użytkownika z serwera do swojej aplikacji, to często zamieniasz obiekt JavaScript na format JSON i wysyłasz go przez AJAX. A co ważne, JSON jest zgodny z różnymi standardami, więc możesz go używać praktycznie wszędzie. Co ciekawe, w nowoczesnych aplikacjach JSON jest zdecydowanie bardziej popularny niż XML, bo jest prostszy i mniej obciążający dla sieci. To wszystko sprawia, że strony ładują się szybciej, a użytkownicy mają lepsze doświadczenia."
  },
  {
    "id": "inf04-3",
    "kat": "sieci",
    "tresc": "Jaki typ złośliwego oprogramowania funkcjonuje w tle, zbierając dane o wprowadzanych hasłach?",
    "odpowiedzi": [
      "Keylogger",
      "Adware",
      "Trojan",
      "Spyware"
    ],
    "poprawna": 0,
    "wyjasnienie": "Keylogger to takie złośliwe oprogramowanie, które działa w tle i rejestruje wszystkie naciśnięcia klawiszy. To naprawdę niebezpieczne, bo może przechwytywać hasła i inne ważne dane osobowe. Keyloggery mogą się dostawać na komputer na różne sposoby, na przykład przez zainfekowane pliki, złośliwe reklamy albo w ramach innych niebezpiecznych programów. Przykładami takich keyloggerów są Spyrix czy Perfect Keylogger, które mogą monitorować, co robisz na komputerze. Z punktu widzenia bezpieczeństwa, standardy takie jak ISO/IEC 27001 mówią, jak ważna jest ochrona informacji. Dlatego tak istotne jest, żeby użytkownicy mieli świadomość zagrożeń, jakie niosą keyloggery i używali dobrego oprogramowania antywirusowego, żeby chronić swoje urządzenia i dane."
  },
  {
    "id": "inf04-4",
    "kat": "sql",
    "tresc": "W jakim modelu Cyklu Życia Projektu Informatycznego znajduje się etap analizy ryzyka?",
    "odpowiedzi": [
      "W spiralnym",
      "W modelu Fry’ego",
      "W kaskadowym",
      "W modelu z prototypem"
    ],
    "poprawna": 0,
    "wyjasnienie": "Model spiralny to taki nietypowy sposób prowadzenia projektów informatycznych, gdzie ryzyko traktuje się całkiem poważnie i systemowo. Główna różnica, moim zdaniem, w porównaniu do klasycznego modelu kaskadowego czy prototypowego, polega na tym, że każda pętla spirali zaczyna się właśnie od identyfikacji i analizy ryzyka. To nie jest tylko jakaś teoria - w praktyce, na przykład w dużych projektach bankowych czy medycznych, zanim zespół zabierze się za kodowanie czy projektowanie, musi rozpoznać potencjalne zagrożenia, np. możliwe opóźnienia, niedoszacowanie kosztów, czy brak interoperacyjności systemów. Model ten mocno wpisuje się w dobre praktyki zarządzania projektami IT, bo umożliwia adaptację w trakcie realizacji, a nie dopiero na samym końcu, gdy czasami już za późno na zmiany. Według Boehma, twórcy tego modelu, analiza ryzyka jest krytyczna, bo pozwala wcześnie wykryć błędy i unikać kosztownych pomyłek. To też łączy się z zasadą iteracyjności - każda nowa faza bazuje na wnioskach z poprzedniej, co zwiększa szansę na sukces projektu. Z mojego doświadczenia wynika, że tam, gdzie analiza ryzyka jest na poważnie traktowana, projekty rzadziej zaliczają spektakularne wpadki, a zespoły są lepiej przygotowane na niespodzianki. No i szczerze mówiąc, sam model spiralny jest często bardziej przyjazny, bo pozwala na eksperymentowanie przy jednoczesnym zabezpieczeniu projektu przed katastrofą."
  },
  {
    "id": "inf04-5",
    "kat": "oop",
    "tresc": "Który z wymienionych poniżej przykładów ilustruje prawidłowy szkielet zarządzania wyjątkami w języku C++?",
    "odpowiedzi": [
      "try { kod } catch { obsługa }",
      "try { kod } except { obsługa }",
      "try { kod } finally { obsługa }",
      "try { kod } handle { obsługa }"
    ],
    "poprawna": 0,
    "wyjasnienie": "Jak to wygląda w C++? Kluczowym elementem jest szkielet z blokami 'try' i 'catch'. W bloku 'try' piszesz kod, który może spowodować błąd, a 'catch' zajmuje się sytuacjami, kiedy coś pójdzie nie tak. Dzięki temu nie musisz się martwić, że program nagle przestanie działać, bo masz kontrolę nad tym, jak reagować w trudnych momentach. Obsługa wyjątków to naprawdę ważna sprawa w programowaniu, bo pomaga wyłapać różne problemy, czy to z danymi, z pamięcią, czy z plikami. Z mojego doświadczenia, to po prostu sprawia, że aplikacje są bardziej stabilne i działa to na korzyść zarówno programisty, jak i użytkownika."
  },
  {
    "id": "inf04-6",
    "kat": "cpp",
    "tresc": "Zajmując się pracą w zespole oraz dbając o jego efektywne funkcjonowanie, nie powinniśmy",
    "odpowiedzi": [
      "skupiać się jedynie na własnych korzyściach",
      "przyjmować odpowiedzialności za swoje decyzje",
      "sumiennie i w ustalonym terminie realizować swoje zadania",
      "wspierać się nawzajem"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dokładnie o to chodzi - skupianie się tylko na własnych korzyściach prawie zawsze działa na szkodę zespołu. W praktyce, gdy ktoś patrzy wyłącznie na siebie, najczęściej zaniedbuje współpracę, co prowadzi do napięć i spadku efektywności grupy. W zespole liczy się wspólny cel, a nie indywidualne interesy, bo to właśnie dzięki wzajemnemu wsparciu i otwartej komunikacji można osiągnąć lepsze wyniki. Z mojego doświadczenia wynika, że projekty, w których członkowie współpracowali i dzielili się odpowiedzialnością, szły sprawniej i bez zbędnych spięć. Profesjonalne standardy, np. metodyki Scrum czy Agile, akcentują wartość pracy zespołowej i transparentności - jeśli każdy ciągnie w swoją stronę, cały model współpracy się sypie. Warto pamiętać, że nawet najlepszy specjalista sam nie pociągnie projektu, jeśli nie będzie działał fair wobec innych. Najlepiej się sprawdza takie podejście, gdzie ludzie podchodzą do pracy z otwartością, potrafią poprosić o pomoc i wspólnie świętują sukcesy, a nie tylko skupiają się na własnych liczbach czy bonusach. To naprawdę widać w praktyce - zespoły, gdzie nie liczy się tylko własny interes, mają zwykle znacznie lepsze efekty i atmosferę pracy."
  },
  {
    "id": "inf04-7",
    "kat": "algo",
    "tresc": "W jakich sytuacjach zastosowanie rekurencji może być bardziej korzystne niż użycie iteracji?",
    "odpowiedzi": [
      "Gdy algorytm wymaga naturalnego podziału na mniejsze podproblemy",
      "Kiedy program jest uruchamiany w środowisku wielowątkowym",
      "Kiedy liczba iteracji przewyższa maksymalny zakres zmiennej licznikowej",
      "Gdy kod źródłowy ma być zoptymalizowany dla starszych kompilatorów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Rekurencja jest bardziej efektywna od iteracji, gdy algorytm można naturalnie podzielić na mniejsze podproblemy. Przykładami są algorytmy podziału i zwycięzcy (divide and conquer), takie jak wyszukiwanie binarne, sortowanie szybkie (quick sort) czy obliczanie wartości liczb Fibonacciego. Rekurencja pozwala na bardziej eleganckie i przejrzyste rozwiązanie problemów, które mają strukturę rekurencyjną. W takich przypadkach kod jest krótszy i bardziej czytelny, co ułatwia jego konserwację i rozwój."
  },
  {
    "id": "inf04-8",
    "kat": "cpp",
    "tresc": "W zestawieniu przedstawiono doświadczenie zawodowe członków zespołu IT. Osobą odpowiedzialną za stworzenie aplikacji front-end powinna być:",
    "odpowiedzi": [
      "Krzysztof",
      "Patryk",
      "Ewa",
      "Anna"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybór Krzysztofa jako osoby odpowiedzialnej za stworzenie aplikacji front-end jest zdecydowanie trafiony. Angular to obecnie jedno z najpopularniejszych frameworków do budowy zaawansowanych aplikacji webowych, które wykorzystują wiele komponentów, obsługują dynamiczne interfejsy użytkownika i muszą być skalowalne. Angular pozwala efektywnie zarządzać logiką front-endu, stanami aplikacji oraz integracją z backendem. Z mojego doświadczenia wynika, że osoby znające Angulara są w stanie nie tylko napisać klasyczny interfejs w HTML i CSS, ale również wdrożyć bardziej rozbudowane rozwiązania zgodne ze współczesnymi standardami, takimi jak SPA (single-page application). Praktyka pokazuje, że projekty front-endowe na dużą skalę, bez frameworków takich jak Angular, React czy Vue, bardzo szybko stają się nieczytelne i trudne w utrzymaniu. Krzysztof, mając doświadczenie z Angularem, będzie też znał TypeScript, który jest już właściwie standardem w dużych projektach front-endowych. To daje też lepszą kontrolę nad błędami i czytelność kodu, a to się liczy w zespole. Co ciekawe, w ofertach pracy na front-end developera, znajomość Angulara jest jednym z najczęściej wymienianych wymagań, właśnie przez wzgląd na szeroki zakres zastosowań i wsparcie społeczności. Tak naprawdę, jeżeli zależy nam na wydajnym, nowoczesnym i dobrze zaprojektowanym interfejsie użytkownika, Krzysztof jest tutaj najlepszym wyborem. Często początkujący myślą, że wystarczy sam HTML i CSS, ale prawdziwa praca front-endowca to już zupełnie wyższa liga. Szczerze mówiąc, mając taką osobę w zespole, można spać spokojnie, że front-end będzie wykonany zgodnie z branżowymi standardami.",
    "trescHtml": "W zestawieniu przedstawiono doświadczenie zawodowe członków zespołu IT. Osobą odpowiedzialną za stworzenie aplikacji front-end powinna być: <br><br> <table><tr><th>Pracownik</th><th>Znajomość technologii/programów</th></tr><tr><td>Anna</td><td>Inscape, Corel Draw</td></tr><tr><td>Krzysztof</td><td>Angular</td></tr><tr><td>Patryk</td><td>HTML, CSS</td></tr><tr><td>Ewa</td><td>Django, .NET</td></tr></table>"
  },
  {
    "id": "inf04-9",
    "kat": "testy",
    "tresc": "Jaką rolę odgrywa program Jira?",
    "odpowiedzi": [
      "Planowanie, śledzenie oraz raportowanie zadań projektowych",
      "Zarządzanie edycjami systemu operacyjnego",
      "Produkcja grafik 3D",
      "Modyfikowanie arkuszy kalkulacyjnych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Jira to jedno z najpopularniejszych narzędzi do zarządzania projektami, wykorzystywane głównie w metodykach Agile i Scrum. Umożliwia planowanie, monitorowanie i raportowanie zadań projektowych na różnych etapach ich realizacji. Dzięki elastycznym tablicom kanban i sprintom, Jira pozwala zespołom programistycznym śledzić postępy, zarządzać backlogiem oraz efektywnie przydzielać zasoby. Funkcjonalności takie jak automatyzacja procesów, śledzenie błędów (bug tracking) i integracja z innymi narzędziami (np. GitHub, Bitbucket) sprawiają, że Jira jest wszechstronnym rozwiązaniem do zarządzania nawet najbardziej złożonymi projektami. Dzięki generowanym raportom i wykresom burndown, menedżerowie mogą dokładnie analizować tempo pracy i podejmować decyzje w oparciu o dane."
  },
  {
    "id": "inf04-10",
    "kat": "algo",
    "tresc": "Który z wymienionych typów kolekcji pozwala na dostęp do ostatnio dodanego elementu w pierwszej kolejności?",
    "odpowiedzi": [
      "Stos",
      "Lista",
      "Tablica dwuwymiarowa",
      "Kolejka"
    ],
    "poprawna": 0,
    "wyjasnienie": "Stos to struktura danych działająca na zasadzie LIFO (Last In First Out), co oznacza, że ostatnio dodany element jest usuwany jako pierwszy. Stos znajduje zastosowanie w implementacji mechanizmu wywołań rekurencyjnych, zarządzaniu pamięcią oraz w operacjach związanych z cofaniem i przywracaniem stanu (np. cofanie operacji w edytorach tekstów). Dzięki swojej prostocie stosy są fundamentalnym elementem w programowaniu, szczególnie w językach niskopoziomowych."
  },
  {
    "id": "inf04-11",
    "kat": "oop",
    "tresc": "Jaki będzie wynik działania poniższego kodu w języku C#?",
    "odpowiedzi": [
      "Suma 5 i 10 wynosi 15",
      "Suma x i y wynosi 15",
      "Error: niewłaściwa składnia",
      "Suma 5 i 10 wynosi x + y"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kod w języku C# wykonuje operację dodawania dwóch zmiennych, x i y, oraz wyświetla wynik w sformatowanym ciągu tekstowym. Poprawna odpowiedź to 'Suma 5 i 10 wynosi 15', ponieważ zmienna x ma wartość 5, a zmienna y ma wartość 10. Kiedy dodajemy te dwie liczby, otrzymujemy 15. Warto zwrócić uwagę na wykorzystanie interpolacji ciągów, co jest istotnym elementem w nowoczesnym C#. Umożliwia to w prosty sposób łączyć tekst z wartościami zmiennych, co zwiększa czytelność kodu. Interpolacja jest szczególnie przydatna w kontekście generowania komunikatów użytkownika i raportów. Przykład zastosowania może obejmować aplikacje, które prezentują wyniki obliczeń lub statystyki, gdzie ważne jest, aby w przyjazny sposób przedstawiać dane. Dobre praktyki programistyczne sugerują, aby unikać twardego kodowania wartości zamiast tego używać zmiennych, co ułatwia późniejsze modyfikacje i utrzymanie kodu.",
    "trescHtml": "Jaki będzie wynik działania poniższego kodu w języku C#? <pre>int x = 5;\nint y = 10;\nConsole.WriteLine($&quot;Suma {x} i {y} wynosi {x + y}&quot;);\r</pre>"
  },
  {
    "id": "inf04-12",
    "kat": "sql",
    "tresc": "Jakie informacje zawiera dokumentacja realizacji projektu?",
    "odpowiedzi": [
      "Dane dotyczące faz wdrożenia aplikacji w środowisku produkcyjnym",
      "Podręcznik użytkownika dla końcowych odbiorców aplikacji",
      "Zestawienie błędów wykrytych w trakcie testów",
      "Strategia marketingowa aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dokumentacja wdrożenia projektu zawiera informacje o etapach implementacji aplikacji w środowisku produkcyjnym. Obejmuje ona szczegółowe procedury instalacji, konfiguracji serwerów, zależności systemowych oraz sposób integracji aplikacji z innymi narzędziami. Tego rodzaju dokumentacja jest niezbędna dla zespołów DevOps i administratorów systemów, ponieważ umożliwia płynne przenoszenie aplikacji z etapu testowego do środowiska produkcyjnego. Zawiera również instrukcje dotyczące kopii zapasowych, planów awaryjnych oraz sposobów monitorowania aplikacji po wdrożeniu. Prawidłowo przygotowana dokumentacja wdrożeniowa minimalizuje ryzyko błędów i przyspiesza proces uruchamiania aplikacji na serwerach produkcyjnych."
  },
  {
    "id": "inf04-13",
    "kat": "algo",
    "tresc": "Która z poniższych nie jest zasadą czystego kodu (clean code)?",
    "odpowiedzi": [
      "Maksymalna złożoność funkcji",
      "Jedna odpowiedzialność funkcji",
      "Konsekwentne nazewnictwo",
      "Samodokumentujący się kod"
    ],
    "poprawna": 0,
    "wyjasnienie": "Maksymalna złożoność funkcji to pojęcie, które odnosi się do zasady, że funkcje powinny być jak najmniej złożone, aby były zrozumiałe i łatwe w utrzymaniu. Czysty kod promuje ideę, że każda funkcja powinna mieć jasno określoną odpowiedzialność, co w praktyce oznacza ograniczenie jej złożoności. Przykładem może być rozdzielenie złożonej logiki biznesowej na kilka prostszych funkcji, co ułatwia ich testowanie i ponowne wykorzystanie. Warto zwrócić uwagę, że zgodnie z zasadą KISS (Keep It Simple, Stupid) dąży się do prostoty w projektowaniu kodu, co nie tylko zwiększa jego czytelność, ale także minimalizuje ryzyko błędów. Dobrze napisany kod powinien być również samodokumentujący się, co oznacza, że jego struktura i nazwy zmiennych powinny jasno wskazywać na ich funkcjonalność. Przestrzeganie zasady maksymalnej złożoności funkcji jest kluczowe w kontekście długoterminowego utrzymania aplikacji, ponieważ zmniejsza koszty związane z modyfikacjami oraz poprawkami."
  },
  {
    "id": "inf04-14",
    "kat": "mobile",
    "tresc": "Jaki język programowania został stworzony z myślą o tworzeniu aplikacji na system Android?",
    "odpowiedzi": [
      "Java",
      "Objective-C",
      "Swift",
      "Python"
    ],
    "poprawna": 0,
    "wyjasnienie": "Java to taki język, który jest głównie używany do robienia aplikacji na Androida. Od początku Androida, Java była jego podstawowym językiem, dlatego jest tak popularna i dobrze opisana w dokumentacji. Kiedy tworzysz aplikacje na Androida w Javie, to korzystasz z Android SDK oraz API, które świetnie integrują się z funkcjami urządzeń, jak GPS czy kamera. Teraz trochę więcej mówi się o Kotlinie jako nowoczesnej alternatywie dla Javy, ale Java wciąż ma swoje mocne miejsce w tworzeniu aplikacji i Google dalej ją wspiera."
  },
  {
    "id": "inf04-15",
    "kat": "cpp",
    "tresc": "W wyniku realizacji zaprezentowanego kodu na ekranie pojawią się:",
    "odpowiedzi": [
      "elementy tablicy o indeksach: 1, 2, 4, 5, 7, 8",
      "wszystkie elementy tablicy, które mają wartość nieparzystą",
      "wszystkie elementy tablicy, które są wielokrotnością 3",
      "elementy z indeksów tablicy, które są podzielne przez 3"
    ],
    "poprawna": 0,
    "wyjasnienie": "W tym zadaniu najważniejsze było zrozumienie warunku if oraz sposobu działania instrukcji for. Kod przechodzi po wszystkich elementach tablicy o 10 pozycjach, ale wyświetla tylko te, dla których indeks nie jest podzielny przez 3. Sprawdzenie tego realizuje się przez resztę z dzielenia: i % 3 != 0. Czyli dla i=0,3,6,9 warunek nie zostanie spełniony, więc te elementy zostaną pominięte. Zostaną więc wyświetlone elementy o indeksach 1, 2, 4, 5, 7, 8. To jest bardzo popularny patent w programowaniu, kiedy chcemy pominąć pewne elementy w tablicy lub kolekcji na podstawie prostego warunku logicznego. Często używa się podobnych konstrukcji przy analizie danych, np. przy wykluczaniu co któregoś rekordu z przetwarzania, czy też przy operacjach na grafach lub macierzach. Moim zdaniem warto zapamiętać taki sposób sprawdzania, bo pozwala pisać kod bardziej czytelny i łatwy do modyfikacji. Z mojego doświadczenia, gdy programuje się coś na konkursy albo optymalizuje zadania, takie triki z modulo przyspieszają proces myślowy. Dodam jeszcze, że domyślne wartości w tablicy typu int nie są zainicjalizowane, więc wynik jest zależny od środowiska, ale w tym pytaniu chodzi tylko o indeksy, nie wartości.",
    "trescHtml": "W wyniku realizacji zaprezentowanego kodu na ekranie pojawią się: <pre>\nint tablica[10];\n\nfor (int i = 0; i &lt; 10; i++) {\n    if (i % 3 != 0)\n        std::cout &lt;&lt; tablica[i] &lt;&lt; &quot;, &quot;;\n}\r</pre>"
  },
  {
    "id": "inf04-16",
    "kat": "algo",
    "tresc": "Jaką strukturę danych można zrealizować, korzystając jedynie z wymienionych poniżej metod:",
    "odpowiedzi": [
      "stos",
      "drzewo binarne",
      "kolejka",
      "tablica"
    ],
    "poprawna": 0,
    "wyjasnienie": "Stos to jedna z najbardziej podstawowych i jednocześnie użytecznych struktur danych. Wszystkie wymienione metody - push, pop, peek oraz isEmpty - są klasycznymi operacjami definiującymi właśnie stos (czyli tzw. LIFO, czyli Last-In-First-Out). Oznacza to, że ostatni element, który został dodany do stosu, będzie pierwszym usuniętym. Z mojego doświadczenia wynika, że stosy są bardzo często wykorzystywane w praktyce, na przykład przy realizacji algorytmów rekurencyjnych (zarówno w kodzie, jak i na niższym poziomie, jak stos wywołań funkcji w pamięci programu), co jest zgodne ze standardami języków programowania, takich jak C, Java czy Python. W praktycznych zastosowaniach stosów używa się m.in. przy sprawdzaniu poprawności nawiasów w wyrażeniach matematycznych, przy parsowaniu kodu, cofnięciach operacji w edytorach tekstu czy realizacji algorytmu przeszukiwania w głąb (DFS). Co ciekawe, stos można łatwo zaimplementować zarówno na tablicach dynamicznych, jak i na listach jednokierunkowych. Dobre praktyki branżowe zalecają, aby stos wykorzystywać zawsze tam, gdzie potrzebny jest szybki dostęp do ostatnio dodanego elementu i nie zachodzi potrzeba dostępu w inny sposób. Moim zdaniem, zrozumienie działania stosu to fundament dla każdego, kto serio podchodzi do programowania i algorytmiki.",
    "trescHtml": "Jaką strukturę danych można zrealizować, korzystając jedynie z wymienionych poniżej metod: <br><br> <table><tr><td>push(arg) - dodaje element</td></tr><tr><td>pop() - usuwa ostatnio dodany element</td></tr><tr><td>peek() - zwraca ostatnio dodany element bez usuwania</td></tr><tr><td>isEmpty() - sprawdza czy istnieją dane w strukturze</td></tr></table>"
  },
  {
    "id": "inf04-17",
    "kat": "projekt",
    "tresc": "Który z faz cyklu życia projektu wiąże się z identyfikacją wymagań użytkownika?",
    "odpowiedzi": [
      "Analiza",
      "Etap planowania",
      "Wdrażanie",
      "Przeprowadzanie testów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Analiza to etap cyklu życia projektu, podczas którego określane są wymagania użytkownika. W tej fazie zespół projektowy przeprowadza badania, konsultacje i warsztaty, aby zrozumieć potrzeby klienta i użytkowników końcowych. Wynikiem analizy jest szczegółowa specyfikacja funkcjonalna i niefunkcjonalna, która stanowi podstawę do projektowania i implementacji. Prawidłowo przeprowadzona analiza minimalizuje ryzyko nieporozumień oraz zapewnia, że finalny produkt będzie odpowiadał na realne potrzeby użytkowników."
  },
  {
    "id": "inf04-18",
    "kat": "mobile",
    "tresc": "Jakie z poniższych narzędzi wspomaga projektowanie interfejsu użytkownika w aplikacjach mobilnych?",
    "odpowiedzi": [
      "Android Studio Layout Editor",
      "Kompilator Javy",
      "Narzędzie do zarządzania bazami danych",
      "PyCharm Debugger"
    ],
    "poprawna": 0,
    "wyjasnienie": "Android Studio Layout Editor to narzędzie umożliwiające projektowanie interfejsu użytkownika aplikacji mobilnych w sposób wizualny, za pomocą metody 'przeciągnij i upuść'. Layout Editor pozwala na szybkie tworzenie responsywnych interfejsów, które automatycznie dostosowują się do różnych rozmiarów ekranów i rozdzielczości. Dzięki niemu programiści mogą łatwo dodawać elementy UI, takie jak przyciski, pola tekstowe, listy czy obrazy, oraz dostosowywać ich właściwości bez konieczności pisania dużych fragmentów kodu XML. Narzędzie to jest kluczowe dla szybkiego prototypowania aplikacji oraz iteracyjnego podejścia do budowy interfejsu użytkownika w środowisku Android Studio."
  },
  {
    "id": "inf04-19",
    "kat": "testy",
    "tresc": "Jakie cechy posiada model prototypowy w zakresie zarządzania projektami?",
    "odpowiedzi": [
      "Przygotowaniem wersji systemu w ograniczonym zakresie w celu uzyskania opinii od użytkownika",
      "Realizowaniem pełnej wersji produktu przed przeprowadzeniem testów",
      "Rozwojem produktu w sposób iteracyjny w krótkich cyklach",
      "Szczegółowym planowaniem każdego etapu projektu przed jego realizacją"
    ],
    "poprawna": 0,
    "wyjasnienie": "Model prototypowy w zarządzaniu projektami to taka sprytna technika, gdzie tworzymy coś w rodzaju wczesnej wersji systemu, czyli prototypu. To nam pozwala zebrać opinie od użytkowników i przetestować różne pomysły zanim w ogóle weźmiemy się za pełną wersję. Fajną sprawą jest to, że gdy mamy ten prototyp, to łatwiej wyłapać błędy, zanim wszystko zostanie w pełni zbudowane. Największa zaleta? Możemy dostosować i poprawiać aplikację na podstawie tego, co mówią użytkownicy. Dzięki temu ryzyko, że stworzymy coś, co nie spełnia ich oczekiwań, jest znacznie mniejsze. Prototypy to często chleb powszedni w projektach UX/UI, aplikacjach webowych czy oprogramowaniu dla firm, gdzie tak istotne jest, by dobrze trafiać w potrzeby końcowych użytkowników."
  },
  {
    "id": "inf04-20",
    "kat": "sql",
    "tresc": "Która z poniższych technologii służy do tworzenia interaktywnych aplikacji webowych bez przeładowania strony?",
    "odpowiedzi": [
      "AJAX",
      "SQL",
      "CSS3",
      "HTML5"
    ],
    "poprawna": 0,
    "wyjasnienie": "AJAX, czyli Asynchronous JavaScript and XML, to technologia umożliwiająca tworzenie interaktywnych aplikacji webowych bez konieczności przeładowywania całej strony. Dzięki AJAX, możliwe jest asynchroniczne przesyłanie danych pomiędzy klientem a serwerem, co pozwala na dynamiczne aktualizowanie treści na stronie bez interakcji użytkownika w postaci odświeżania. Przykładem wykorzystania AJAX może być formularz kontaktowy, który po wysłaniu nie przeładowuje całej strony, ale zamiast tego zaktualizowuje tylko wybraną sekcję, informując użytkownika o sukcesie lub błędzie. AJAX jest wykorzystywany w wielu nowoczesnych aplikacjach webowych, takich jak Gmail czy Facebook, gdzie interaktywność i szybkość są kluczowe. W kontekście standardów, AJAX najlepiej współpracuje z technologiami takimi jak RESTful API oraz JSON, co optymalizuje wymianę danych. Przy implementacji AJAX ważne jest również przestrzeganie zasad związanych z wydajnością i bezpieczeństwem, takich jak unikanie ataków XSS oraz odpowiednie zarządzanie sesjami użytkowników."
  },
  {
    "id": "inf04-21",
    "kat": "bhp",
    "tresc": "Który z wymienionych składników wchodzi w skład podstawowego wyposażenia środowiska IDE?",
    "odpowiedzi": [
      "Kompilator, edytor kodu, debugger",
      "Kompilator, serwer webowy, system kontroli wersji",
      "Edytor tekstowy, przeglądarka internetowa, translator",
      "Edytor graficzny, przeglądarka kodu, narzędzia analityczne"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kompilator, edytor kodu i debugger to podstawowe narzędzia, które stanowią fundament każdego środowiska IDE (Integrated Development Environment). Kompilator tłumaczy kod źródłowy na pliki wykonywalne, edytor kodu umożliwia tworzenie i modyfikowanie kodu, a debugger pomaga w analizowaniu i eliminowaniu błędów. Współdziałanie tych narzędzi pozwala programiście na pełny cykl tworzenia aplikacji - od pisania kodu, przez testowanie, aż po finalne wdrożenie. Dzięki integracji tych narzędzi w jednym środowisku, praca staje się bardziej efektywna i intuicyjna."
  },
  {
    "id": "inf04-22",
    "kat": "cpp",
    "tresc": "Jakie cechy powinien posiadać skuteczny negocjator?",
    "odpowiedzi": [
      "intuicja, cierpliwość, asertywność",
      "asertywność, pesymizm, buta",
      "lojalność, nieśmiałość, uczciwość",
      "dobra reputacja, przekora, porywczość"
    ],
    "poprawna": 0,
    "wyjasnienie": "Skuteczny negocjator powinien mieć zestaw cech, które pozwolą mu osiągać kompromisy, rozwiązywać konflikty i dążyć do korzystnych rozwiązań dla obu stron. Intuicja pozwala wyczuć nastroje rozmówcy, wychwycić niewerbalne sygnały i przewidywać możliwe zagrożenia czy okazje jeszcze zanim druga strona je wprost zasygnalizuje. Cierpliwość jest kluczowa, bo proces dochodzenia do porozumienia bywa żmudny, a presja czasu często prowadzi do pochopnych decyzji. Często miałem okazję obserwować, że ci, którzy potrafią zaczekać na ruch drugiej strony, zyskują przewagę negocjacyjną. Asertywność natomiast pozwala jasno wyrażać swoje oczekiwania i granice, bez agresji i bez uległości - to klasyka wśród dobrych praktyk negocjacyjnych, choć nadal niedoceniana w wielu branżach. Asertywność pomaga uniknąć niedomówień i manipulacji, a także buduje szacunek. W praktyce, na sali negocjacyjnej czy nawet przy codziennych rozmowach z klientami, zestaw tych trzech cech daje naprawdę mocną pozycję. Moim zdaniem nie ma jednego uniwersalnego szablonu, ale właśnie intuicja, cierpliwość i asertywność pojawiają się prawie zawsze w podręcznikach czy na szkoleniach dedykowanych profesjonalistom. Warto je ćwiczyć na co dzień, nawet poza pracą, bo to się po prostu opłaca."
  },
  {
    "id": "inf04-23",
    "kat": "oop",
    "tresc": "W sekcji, która odpowiada za obsługę wyjątku wygenerowanego przez aplikację, należy to zdefiniować",
    "odpowiedzi": [
      "catch",
      "finally",
      "try",
      "throw"
    ],
    "poprawna": 0,
    "wyjasnienie": "Sekcja catch jest dokładnie tą częścią bloku obsługi wyjątków, która przechwytuje wyjątki wygenerowane w sekcji try. Moim zdaniem to podstawowa rzecz, którą musi znać każdy programista, bo obsługa wyjątków to codzienność, zwłaszcza jak pracuje się z zewnętrznymi bibliotekami czy systemami operacyjnymi. W praktyce catch pozwala nam napisać kod, który zareaguje na konkretne typy błędów, np. wyświetli komunikat użytkownikowi albo zapisze log do pliku. Warto też pamiętać o dobrych praktykach - nie łap wszystkich wyjątków jednym ogólnym catch, bo łatwo wtedy ukryć poważniejsze błędy. Lepiej tworzyć osobne sekcje catch dla różnych typów wyjątków. Przykład z życia: kiedy czytasz plik z dysku, może wystąpić FileNotFoundException lub IOException - można wtedy każdy z tych przypadków obsłużyć osobno. Standardy programowania, zwłaszcza w językach takich jak Java czy C#, wyraźnie zalecają stosowanie catch do obsługi określonych i przewidywalnych wyjątków, a nie do łapania wszystkiego na ślepo. Fajnie też podkreślić, że w niektórych językach catch może przyjmować różne formy, np. except w Pythonie, ale logika pozostaje podobna. Cały blok try-catch sprawia, że program jest bardziej odporny na nieoczekiwane sytuacje - dla mnie to podstawa solidnego kodu."
  },
  {
    "id": "inf04-24",
    "kat": "cpp",
    "tresc": "Po wykonaniu poniższego kodu na konsoli zostanie wyświetlona liczba:",
    "odpowiedzi": [
      "115",
      "108",
      "73",
      "0"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wartość 0x73 w kodzie oznacza liczbę zapisaną w systemie szesnastkowym (heksadecymalnym). To bardzo często wykorzystywana notacja w programowaniu, szczególnie gdy pracuje się z pamięcią, kodowaniem kolorów lub niskopoziomową obsługą sprzętu. 0x73 to po prostu 7 * 16 + 3, co daje 115 w systemie dziesiętnym. Gdy taki zapis przekażesz do cout, kompilator automatycznie prezentuje tę wartość jako liczbę w systemie dziesiętnym, czyli właśnie 115. Szczerze mówiąc, moim zdaniem warto jak najczęściej ćwiczyć odczytywanie i zamianę wartości pomiędzy systemami liczbowymi, bo to się naprawdę przydaje przy analizie kodu, debugowaniu czy choćby rozumieniu dokumentacji technicznej. Taka umiejętność jest praktycznie niezbędna w embedded, ale i w zwykłym C++ można czasem natknąć się na takie zapisy - szczególnie w kodzie legacy. Osobiście uważam, że dobrze od razu rozpoznawać takie zapisy i nie tracić czasu na kalkulatory. Warto też pamiętać, że podobnie działają inne systemy: np. 0b1101 to binarny, a 0x to zawsze heksadecymalny. W standardzie C++ zapis z prefiksem 0x jest w pełni poprawny i zalecany przy pracy z wartościami bitowymi. Fajnie, jak ktoś łapie takie rzeczy od razu, bo później w pracy nad większymi projektami to ogromne ułatwienie.",
    "trescHtml": "Po wykonaniu poniższego kodu na konsoli zostanie wyświetlona liczba: <pre>int a = 0x73;\ncout &lt;&lt; a;</pre>"
  },
  {
    "id": "inf04-25",
    "kat": "web",
    "tresc": "Zgodnie z dokumentacją dotyczącą menu Navbar z biblioteki Bootstrap 4, w celu stworzenia menu należy zdefiniować listę",
    "odpowiedzi": [
      "< ul class=\"navbar-nav\" > ... < /ul>",
      "< ol class=\"navbar-nav\" > ... < /ol>",
      "< ol class=\"a, .nav-item\" > ... < /ol>",
      "< ul class=\"a, .nav-item\" > ... < /ul>"
    ],
    "poprawna": 0,
    "wyjasnienie": "W Bootstrapie 4 linki nawigacyjne umieszcza się w elemencie listy z klasą navbar-nav, a poszczególne pozycje jako elementy li z klasą nav-item zawierające odnośnik z klasą nav-link, dlatego to właśnie ten znacznik listy tworzy strukturę menu.",
    "trescHtml": "Zgodnie z dokumentacją dotyczącą menu Navbar z biblioteki Bootstrap 4, w celu stworzenia menu należy zdefiniować listę <br><br> <table><tr><td>A standard navigation bar is created with the .navbar class, followed by a responsive collapsing class: .navbar-expand-xl|lg|md|sm (stacks the navbar vertically on extra large, large, medium or small screens). To add links inside the navbar, use a &lt;ul&gt; element with class=&quot;navbar-nav&quot;. Then add &lt;li&gt; elements with a .nav-item class followed by a &lt;a&gt; element with a .nav-link class... Use any of the .bg-color classes to change the background color of the navbar (.bg-primary, .bg-success, .bg-info, .bg-warning, .bg-danger, .bg-secondary, .bg-dark and .bg-light) Tip: Add a white text color to all links in the navbar with the .navbar-dark class, or use the .navbar-light class to add a black text color.</td></tr><tr><td>Źródło: https://www.w3schools.com/bootstrap4</td></tr></table>"
  },
  {
    "id": "inf04-26",
    "kat": "sprzet",
    "tresc": "Jakie znaczenie ma deklaracja zmiennej w programowaniu?",
    "odpowiedzi": [
      "Określenie typu oraz nazwy zmiennej w kodzie programu",
      "Stworzenie nowej wartości w bazie danych",
      "Zarezerwowanie miejsca w pamięci dla wyników operacji arytmetycznych",
      "Przypisanie zmiennej wartości domyślnej"
    ],
    "poprawna": 0,
    "wyjasnienie": "Deklaracja zmiennej to podstawowy krok w programowaniu, który polega na określeniu typu oraz nazwy zmiennej, zanim zostanie do niej przypisana wartość. W językach takich jak C++, Java, czy C# deklaracja wygląda na przykład tak: `int liczba;`. Określenie typu zmiennej pozwala kompilatorowi lub interpreterowi zarezerwować odpowiednią ilość pamięci oraz kontrolować, jakie operacje mogą być na niej wykonywane. Deklaracja zmiennej zwiększa czytelność kodu, umożliwia wykrywanie błędów na wczesnym etapie kompilacji i jest kluczowa w zarządzaniu zasobami aplikacji."
  },
  {
    "id": "inf04-27",
    "kat": "oop",
    "tresc": "Co to jest polimorfizm w programowaniu obiektowym?",
    "odpowiedzi": [
      "Zdolność obiektów różnych klas do reagowania na tę samą metodę w sposób odpowiedni dla ich klasy",
      "Proces tworzenia nowej klasy na podstawie istniejącej",
      "Mechanizm ukrywania szczegółów implementacji przed zewnętrznymi klasami",
      "Zdolność klasy do posiadania wielu konstruktorów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Polimorfizm jest fundamentalnym pojęciem w programowaniu obiektowym, które pozwala obiektom różnych klas na reagowanie na tę samą metodę w sposób odpowiedni dla ich konkretnej klasy. Przykładowo, jeśli mamy klasę `Zwierze` z metodą `dźwięk()`, a następnie klasy `Pies` i `Kot`, każda z tych klas może implementować metodę `dźwięk()` w inny sposób: pies może wydawać dźwięk 'Hau', podczas gdy kot 'Miau'. Dzięki temu, gdy wywołujemy `dźwięk()` na obiekcie typu `Zwierze`, a dokładnie na obiekcie, który może być różnego typu, uzyskujemy różne wyniki w zależności od klasy. Polimorfizm zwiększa elastyczność i skalowalność kodu, co jest zgodne z zasadami SOLID, szczególnie z zasadą otwarte-zamknięte. W praktyce polimorfizm umożliwia programistom tworzenie bardziej złożonych systemów, w których obiekty mogą być używane zamiennie, co ułatwia ich rozwój i konserwację."
  },
  {
    "id": "inf04-28",
    "kat": "oop",
    "tresc": "Sposób deklaracji Klasa2 wskazuje, że",
    "odpowiedzi": [
      "Klasa2 dziedziczy od Klasa1",
      "Klasa1 jest dzieckiem Klasy2",
      "Klasa1 dziedziczy od Klasa2",
      "Klasa2 stanowi klasę bazową"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dwukropek po nazwie klasy pochodnej w C++ i C#, słowo kluczowe extends w Javie oraz nazwa klasy bazowej w nawiasie w Pythonie to różne składniowe sposoby zapisania dziedziczenia, dzięki czemu klasa pochodna przejmuje pola i metody klasy bazowej.",
    "trescHtml": "Sposób deklaracji Klasa2 wskazuje, że<br><br><table><tr><td>W C++ i C#:</td><td>class Klasa2 : Klasa1</td></tr><tr><td>W Java:</td><td>class Klasa2 extends Klasa1</td></tr><tr><td>W Python:</td><td>class Klasa2(Klasa1):</td></tr></table>"
  },
  {
    "id": "inf04-29",
    "kat": "sprzet",
    "tresc": "Jedną z dolegliwości, która pojawia się u programistów w wyniku długotrwałego korzystania z myszki komputerowej lub klawiatury, objawiającą się bólami, drętwieniem oraz zaburzeniami czucia w obszarze 1-3 palca dłoni jest",
    "odpowiedzi": [
      "zespól cieśni kanału nadgarstka",
      "kifoza",
      "Dyskopatia",
      "zespół suchego oka"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zespół cieśni kanału nadgarstka to schorzenie, które powstaje w wyniku ucisku na nerw pośrodkowy w kanale nadgarstka. Jest to wąski tunel utworzony przez kości nadgarstka oraz więzadła, przez który przechodzą ścięgna oraz nerwy odpowiedzialne za czucie i ruch w dłoni. Objawy zespołu cieśni kanału nadgarstka obejmują bóle, drętwienie oraz zaburzenia czucia, szczególnie w obszarze pierwszych trzech palców ręki. Praca z myszą komputerową i klawiaturą przez długi czas, szczególnie w niewłaściwej ergonomicznej pozycji, może prowadzić do nadmiernego obciążenia i zapalenia tkanek otaczających nerw pośrodkowy. W praktyce, osoby cierpiące na to schorzenie często skarżą się na problemy z chwytaniem przedmiotów, a także na osłabienie siły uchwytu. W leczeniu zespołu cieśni kanału nadgarstka zaleca się m.in. unikanie czynników przyczynowych, stosowanie ortez, fizjoterapię oraz w niektórych przypadkach leczenie chirurgiczne. Należy również zwrócić uwagę na ergonomię stanowiska pracy, co może znacząco zredukować ryzyko wystąpienia tej dolegliwości. Zarządzanie czasem spędzanym przy komputerze oraz regularne przerwy są kluczowe w prewencji tego schorzenia."
  },
  {
    "id": "inf04-30",
    "kat": "sieci",
    "tresc": "Jaką właściwość ma sieć synchroniczna?",
    "odpowiedzi": [
      "Transmisja danych odbywa się w wyznaczonych interwałach czasowych",
      "Nie jest konieczna synchronizacja zegarów",
      "Gwarantuje większą elastyczność w przesyłaniu danych",
      "Przekazywanie danych zachodzi w sposób niesystematyczny"
    ],
    "poprawna": 0,
    "wyjasnienie": "Sieć synchroniczna charakteryzuje się tym, że transmisja danych odbywa się w ustalonych odstępach czasu, co oznacza, że wszystkie urządzenia w sieci są zsynchronizowane do jednego zegara. Taki sposób przesyłania danych pozwala na precyzyjne określenie momentu, w którym dane są wysyłane i odbierane, co redukuje opóźnienia i błędy w komunikacji. Przykładem sieci synchronicznej jest system TDM (Time Division Multiplexing), który dzieli czas na różne sloty, przydzielając każdy slot konkretnemu użytkownikowi lub urządzeniu. Dzięki temu każdy uczestnik sieci ma gwarancję, że w swoim czasie dostanie dostęp do medium transmisyjnego. Standardy takie jak SONET (Synchronous Optical Network) i SDH (Synchronous Digital Hierarchy) są przykładami technologii, które wykorzystują synchronizację do efektywnego przesyłania danych na dużych odległościach. Takie podejście jest powszechnie stosowane w telekomunikacji, gdzie wysoka wydajność i niezawodność transmisji są kluczowe dla jakości usług."
  },
  {
    "id": "inf04-31",
    "kat": "web",
    "tresc": "Zapis w języku C# przedstawia definicję klasy Car, która: public class Car:Vehicle { ... }",
    "odpowiedzi": [
      "odziedzicza po Vehicle",
      "jest klasą podstawową (nie dziedziczy po innej klasie)",
      "używa pól prywatnych klasy Vehicle",
      "jest zaprzyjaźniona z klasą Vehicle"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dwukropek po nazwie klasy Car w C# oznacza dziedziczenie, więc klasa Car przejmuje składowe klasy Vehicle i staje się jej klasą pochodną."
  },
  {
    "id": "inf04-32",
    "kat": "web",
    "tresc": "Co to jest JWT (JSON Web Token)?",
    "odpowiedzi": [
      "Standard definiujący sposób bezpiecznego przekazywania informacji jako obiekt JSON",
      "Protokół komunikacyjny do transferu danych między klientem a serwerem",
      "Biblioteka JavaScript do walidacji formularzy webowych",
      "Format zapisu danych używany w bazach NoSQL"
    ],
    "poprawna": 0,
    "wyjasnienie": "JWT to otwarty standard opisujący sposób zakodowania i podpisania danych w postaci zwięzłego obiektu JSON, który można bezpiecznie przesyłać między stronami, na przykład w celu uwierzytelniania użytkownika."
  },
  {
    "id": "inf04-33",
    "kat": "web",
    "tresc": "Aby wykorzystać framework Django, należy pisać w języku",
    "odpowiedzi": [
      "Python",
      "C#",
      "Java",
      "JavaScript"
    ],
    "poprawna": 0,
    "wyjasnienie": "Framework Django został zaprojektowany specjalnie dla języka Python i z tego powodu wszystkie projekty, aplikacje czy rozszerzenia w Django realizuje się właśnie w tym języku. To nie jest przypadek - Python od lat cieszy się ogromną popularnością w branży webowej, między innymi dzięki swojej czytelności i elastyczności. Moim zdaniem to właśnie ta prostota składni Pythona sprawia, że tak łatwo zacząć nawet większe projekty - nie trzeba tracić czasu na walkę z zawiłościami języka. W praktyce programiści korzystający z Django piszą zarówno widoki, modele, jak i całą logikę aplikacji w Pythonie, wykorzystując przy tym liczne biblioteki i narzędzia tego ekosystemu. Django jest zgodny z filozofią DRY (Don’t Repeat Yourself), co oznacza, że kod w Pythonie staje się bardzo zwięzły i przejrzysty. Często można spotkać się z opinią, że nauka Django to świetny sposób na wejście w świat programowania webowego - sam się z tym zgadzam. Warto wiedzieć, że ogromna społeczność Pythona i Django oferuje mnóstwo wsparcia, dokumentacji oraz gotowych rozwiązań, co na co dzień ułatwia pracę. Tylko w Pythonie zbudujesz pełnoprawną aplikację w Django, bo framework ten nie wspiera innych języków - to się po prostu nie uda, nawet jeśli ktoś próbuje kombinować z integracjami. Widać to choćby po oficjalnych tutorialach i dokumentacji - wszystko, od konfiguracji po deployment, opiera się na pythonowych narzędziach."
  },
  {
    "id": "inf04-34",
    "kat": "sql",
    "tresc": "Wskaż poprawny pod względem składniowym kod dla formatu JSON, który jest używany do wymiany danych między backendem a frontendem aplikacji.",
    "odpowiedzi": [
      "Kod2",
      "Kod1",
      "Kod4",
      "Kod3"
    ],
    "poprawna": 0,
    "wyjasnienie": "Poprawny zapis JSON wymaga, aby wszystkie klucze były ujęte w cudzysłów, a wartości liczbowe zapisywano bez cudzysłowu, co spełnia jedynie wskazany fragment; pozostałe warianty łamią te reguły lub w ogóle nie są zapisem JSON.",
    "trescHtml": "Wskaż poprawny pod względem składniowym kod dla formatu JSON, który jest używany do wymiany danych między backendem a frontendem aplikacji.<br><br><table><tr><td>osoby: [\n  {imię: &#x27;Anna&#x27;, wiek: &#x27;31&#x27; },\n  {imię: &#x27;Krzysztof&#x27;, wiek: &#x27;25&#x27; }\n]</td><td>&quot;osoby&quot;: [\n  {&quot;imię&quot;: &quot;Anna&quot;, &quot;wiek&quot;: 31 },\n  {&quot;imię&quot;: &quot;Krzysztof&quot;, &quot;wiek&quot;: 25 }\n]</td></tr><tr><td>Kod 1</td><td>Kod 2</td></tr><tr><td>&lt;osoby&gt;\n  &lt;imie&gt;Anna&lt;/imie&gt;\n  &lt;wiek&gt;31&lt;/wiek&gt;\n  &lt;imie&gt;Krzysztof&lt;/imie&gt;\n  &lt;wiek&gt;25&lt;/wiek&gt;\n&lt;/osoby&gt;</td><td>struct osoby {\n  imie: {Anna}, wiek:{31};\n  imie: {Krzysztof}, wiek:{25}\n};</td></tr><tr><td>Kod 3</td><td>Kod 4</td></tr></table>"
  },
  {
    "id": "inf04-35",
    "kat": "bhp",
    "tresc": "Jaką rolę odgrywa interpreter w kontekście programowania?",
    "odpowiedzi": [
      "Przekłada kod źródłowy na język maszynowy w trakcie działania programu",
      "Łączy kod źródłowy z zewnętrznymi bibliotekami",
      "Zoptymalizowuje wydajność aplikacji w środowisku produkcyjnym",
      "Generuje plik wykonywalny dla systemu operacyjnego"
    ],
    "poprawna": 0,
    "wyjasnienie": "Interpreter tłumaczy kod źródłowy na język maszynowy instrukcja po instrukcji, co oznacza, że każda linia kodu jest analizowana i wykonywana na bieżąco. Dzięki temu programy interpretowane, takie jak te w Pythonie, Ruby czy JavaScript, mogą być szybko testowane i uruchamiane bez konieczności wcześniejszej kompilacji. Interpretacja pozwala na elastyczność w procesie rozwoju, ponieważ zmiany w kodzie są widoczne natychmiast po zapisaniu pliku. To czyni interpreter idealnym narzędziem do prototypowania i budowania aplikacji w dynamicznych środowiskach."
  },
  {
    "id": "inf04-36",
    "kat": "sprzet",
    "tresc": "Programem służącym do monitorowania błędów oraz organizacji projektów jest:",
    "odpowiedzi": [
      "Jira",
      "Git",
      "Jasmine",
      "Bugzilla"
    ],
    "poprawna": 0,
    "wyjasnienie": "Jira to narzędzie, które zdecydowanie wyróżnia się w kwestii zarządzania projektami programistycznymi oraz monitorowania błędów. Z mojego doświadczenia wynika, że praktycznie każda większa firma IT używa Jiry do śledzenia zgłoszeń, tzw. ticketów, które mogą dotyczyć zarówno zadań, jak i błędów do naprawienia. Co istotne, Jira pozwala na bardzo rozbudowaną konfigurację - można tworzyć workflow, automatyzować przypisania zadań, integrować ją z repozytoriami kodów (np. GitHub, Bitbucket), testami automatycznymi, a nawet narzędziami do continuous integration. Standardem branżowym jest prowadzenie rejestru błędów (bug tracker) i backlogu zadań właśnie w Jirze, bo wszystko odbywa się w jednym miejscu, a zespół ma przejrzysty widok postępów. Bardzo fajna jest opcja generowania raportów - łatwo można sprawdzić, ile błędów zostało naprawionych, ile czeka na poprawki czy jak poszczególni członkowie zespołu realizują swoje zadania. Jira jest też zgodna z metodykami Agile, np. Scrum czy Kanban, co dodatkowo ułatwia zarządzanie sprintami, planowanie i retrospektywy. Uważam, że znajomość tego narzędzia to podstawa dla każdego, kto myśli o pracy w branży IT na poważnie. Warto też wiedzieć, że Jira obsługuje zarówno małe zespoły, jak i międzynarodowe projekty, bo jest bardzo skalowalna i można ją dostosować praktycznie do każdego procesu."
  },
  {
    "id": "inf04-37",
    "kat": "cpp",
    "tresc": "Narzędzie przeznaczone do rozwijania aplikacji w systemie WPf (ang. Windows Presentation Foundation) to",
    "odpowiedzi": [
      "Visual Studio",
      "XamarinStudio",
      "PyCharm",
      "NetBeans"
    ],
    "poprawna": 0,
    "wyjasnienie": "Visual Studio to narzędzie, które według mnie jest praktycznie niezbędne do profesjonalnej pracy z WPF (Windows Presentation Foundation). WPF to technologia Microsoftu do budowania nowoczesnych, graficznych interfejsów użytkownika na platformie Windows. Visual Studio posiada wbudowane wsparcie dla projektów WPF - od kreatora nowych aplikacji, przez podpowiedzi składni XAML, aż po graficzny edytor interfejsów, tzw. designer. Na co dzień, gdy projektuję UI w WPF, doceniam funkcje takie jak live preview, debugger XAML czy możliwość natychmiastowego podglądu zmian. Z Visual Studio korzystają praktycznie wszyscy programiści .NET na świecie, bo daje ono dostęp nie tylko do edycji kodu, ale też do narzędzi takich jak NuGet, integracja z systemami kontroli wersji (np. Git), testowanie jednostkowe czy automatyczne refaktoryzacje. Warto wiedzieć, że Microsoft stale rozwija Visual Studio pod kątem WPF, dbając nie tylko o nowości w językach C# i VB.NET, ale też o wygodę pracy z XAML-em oraz wsparcie dla wzorców projektowych, takich jak MVVM. Z praktycznego punktu widzenia, jeśli chcesz tworzyć prawdziwie profesjonalne aplikacje WPF, to Visual Studio jest - moim zdaniem - bezkonkurencyjne. Często nawet początkujący szybko zauważają, jak bardzo przyspiesza ono codzienną pracę i rozwiązywanie problemów typowych dla tej technologii."
  },
  {
    "id": "inf04-38",
    "kat": "testy",
    "tresc": "Co następuje, gdy błąd nie zostanie uchwycony przez blok catch?",
    "odpowiedzi": [
      "Program zakończy działanie z błędem",
      "Program kontynuuje działanie, pomijając błąd",
      "Błąd zostanie zignorowany przez kompilator",
      "Instrukcja throw zostanie automatycznie wykreślona"
    ],
    "poprawna": 0,
    "wyjasnienie": "Jeśli wyjątek nie zostanie przechwycony przez blok 'catch', program zakończy działanie z błędem i wygeneruje komunikat o nieobsłużonym wyjątku. Jest to domyślne zachowanie w C++ i innych językach obsługujących wyjątki, co ma na celu zapobieganie dalszemu wykonywaniu kodu, który mógłby prowadzić do nieprzewidywalnych rezultatów. Obsługa wyjątków jest kluczowym elementem zapewniania stabilności i bezpieczeństwa aplikacji - brak jej implementacji może prowadzić do awarii programu. Dlatego zaleca się, aby zawsze stosować odpowiednie bloki 'try-catch' wokół kodu, który może generować wyjątki."
  },
  {
    "id": "inf04-39",
    "kat": "web",
    "tresc": "Jakie znaczenie ma framework w kontekście programowania?",
    "odpowiedzi": [
      "Zbiór gotowych bibliotek, narzędzi i zasad ułatwiających tworzenie aplikacji",
      "Moduł do zarządzania systemami baz danych",
      "Program do graficznego projektowania interfejsów użytkownika",
      "System operacyjny, który umożliwia uruchamianie aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Framework to zbiór gotowych bibliotek, narzędzi i reguł, które wspierają tworzenie aplikacji poprzez dostarczanie struktury ułatwiającej pracę programistów. Frameworki definiują standardowe komponenty aplikacji, umożliwiając programistom skoncentrowanie się na logice biznesowej zamiast na podstawowej architekturze aplikacji. Przykłady popularnych frameworków to .NET, Angular, Django i Spring. Frameworki przyspieszają proces programowania, poprawiają jakość kodu i wspierają skalowalność aplikacji, co czyni je nieodłącznym elementem nowoczesnego programowania."
  },
  {
    "id": "inf04-40",
    "kat": "web",
    "tresc": "Jaki będzie wynik działania poniższego kodu JavaScript?",
    "odpowiedzi": [
      "510",
      "15",
      "undefined",
      "error"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wynik działania podanego kodu to 510, co może być zaskakujące dla osób nieznających typów danych w JavaScript. W tym przypadku zmienna x jest liczbą całkowitą (5), a zmienna y jest łańcuchem tekstowym ('10'). Kiedy używamy operatora + w JavaScript, następuje tzw. \"przesunięcie typów\". Gdy jeden z operandów jest łańcuchem, to JavaScript konwertuje pozostałe typy na łańcuch, a następnie wykonuje konkatenację. W efekcie 5 konwertowane jest na '5', a wynik końcowy to '5' + '10', co daje '510'. To zachowanie jest zgodne z regułami języka JavaScript i jego dynamicznym typowaniem. Warto zwrócić uwagę, że taka konwersja może prowadzić do niezamierzonych wyników, dlatego ważne jest, aby zrozumieć, kiedy i jak działają operatory w JavaScript. Dla większej jasności, w sytuacjach, gdy chcemy dodać dwie liczby, lepiej jest upewnić się, że obie zmienne mają ten sam typ danych, np. przez użycie funkcji parseInt() lub parseFloat().",
    "trescHtml": "Jaki będzie wynik działania poniższego kodu JavaScript? <pre>let x = 5;\nlet y = &#x27;10&#x27;;\nconsole.log(x + y);</pre>"
  },
  {
    "id": "inf04-41",
    "kat": "cpp",
    "tresc": "Które słowo kluczowe w C++ służy do definiowania klasy nadrzędnej?",
    "odpowiedzi": [
      "class",
      "public",
      "base",
      "virtual"
    ],
    "poprawna": 0,
    "wyjasnienie": "Słowo kluczowe 'class' jest podstawowym elementem języka C++ i służy do deklarowania klasy. Definiuje ono strukturę zawierającą pola (zmienne) oraz metody (funkcje członkowskie), które określają zachowanie obiektu. 'Class' pozwala na enkapsulację danych, co oznacza ukrywanie implementacji wewnętrznej i udostępnianie interfejsu publicznego. Dzięki temu klasy stanowią podstawę programowania obiektowego, umożliwiając organizację kodu w logiczne jednostki. Przykładowa deklaracja klasy w C++ wygląda następująco: 'class Samochod { public: void Jedz(); private: int predkosc; };'."
  },
  {
    "id": "inf04-42",
    "kat": "sprzet",
    "tresc": "Jakie działania można podjąć, aby uniknąć pogorszenia wzroku podczas korzystania z komputera?",
    "odpowiedzi": [
      "Używać filtrów przeciwodblaskowych na ekranie",
      "Stosować ergonomiczne podkładki pod ręce",
      "Zachować stałą temperaturę w biurze",
      "Korzytać ze słuchawek tłumiących dźwięki"
    ],
    "poprawna": 0,
    "wyjasnienie": "Stosowanie filtrów przeciwodblaskowych na monitorze to skuteczny sposób na zapobieganie pogorszeniu wzroku podczas pracy przy komputerze. Filtry te redukują odbicia światła, zmniejszając zmęczenie oczu i poprawiając komfort pracy. Długotrwała praca przy komputerze bez odpowiedniej ochrony może prowadzić do zespołu suchego oka, bólu głowy i problemów z widzeniem. Filtry przeciwodblaskowe to prosty, ale bardzo efektywny sposób na poprawę ergonomii stanowiska pracy. W połączeniu z odpowiednim ustawieniem monitora, regularnymi przerwami oraz ćwiczeniami wzrokowymi, pomagają one w utrzymaniu zdrowia oczu."
  },
  {
    "id": "inf04-43",
    "kat": "sql",
    "tresc": "Rozpoczęcie tworzenia procedury składowej o nazwie dodajUsera w MS SQL wymaga użycia poleceń",
    "odpowiedzi": [
      "create procedure dodajUsera",
      "add procedure dodajUsera",
      "create dodajUsera procedure",
      "add dodajUsera procedure"
    ],
    "poprawna": 0,
    "wyjasnienie": "Polecenie 'create procedure dodajUsera' to właśnie ten sposób, w jaki w Microsoft SQL Server deklaruje się początek nowej procedury składowanej. Wynika to bezpośrednio ze składni T-SQL, gdzie słowo 'create' inicjuje tworzenie nowego obiektu w bazie danych, a 'procedure' określa typ obiektu - procedurę składowaną. Dalej podaje się nazwę, tu akurat 'dodajUsera'. Moim zdaniem, to jedno z podstawowych, ale i najważniejszych poleceń dla każdego, kto chce serio pracować z SQL Serverem, bo bez zrozumienia tej składni bardzo szybko można się pogubić nawet przy prostych operacjach. T-SQL od lat nie zmienia tej konwencji i to jest bardzo wygodne - można śmiało korzystać z tutoriali czy dokumentacji sprzed kilku wersji serwera, bo tu akurat niewiele się zmienia. Przykład praktyczny: gdybyś chciał dodać prostą procedurę, która wstawia użytkownika do tabeli, zacząłbyś właśnie tak: 'create procedure dodajUsera AS BEGIN --tutaj kod END'. Warto wiedzieć, że dobrym zwyczajem jest zawsze nazywać procedury zgodnie z tym, co robią, a nie jakoś przypadkowo, i też często dodawać prefix, np. 'usp_' (od 'user stored procedure'), żeby potem łatwo było je odróżnić od funkcji czy triggerów. Przy dużym projekcie pozwala to zachować porządek. No i nie można zapominać o wersjonowaniu takich procedur - w firmach często stosuje się repozytoria kodu SQL. Generalnie, w środowisku produkcyjnym, każda nowa procedura powinna zaczynać się właśnie od 'create procedure', bez żadnych skrótów czy zamienników."
  },
  {
    "id": "inf04-44",
    "kat": "algo",
    "tresc": "Które z poniższych twierdzeń najlepiej charakteryzuje bibliotekę w kontekście programowania?",
    "odpowiedzi": [
      "Zestaw funkcji i klas, które mogą być wykorzystywane w aplikacjach",
      "Plik wykonywalny, który funkcjonuje jako odrębny program",
      "Zbiór zmiennych globalnych, które są dostępne w trakcie działania aplikacji",
      "Zbiór kodu źródłowego, który jest stosowany wyłącznie w fazie kompilacji aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Biblioteka w programowaniu to taka paczka różnych funkcji i klas, które można wykorzystać w wielu projektach. Dzięki nim programiści mają łatwiej, bo korzystają z gotowych rozwiązań, co oszczędza czas na pisanie aplikacji. W bibliotekach można znaleźć przeróżne moduły - od prostych funkcji matematycznych po skomplikowane narzędzia do obsługi grafiki, sieci czy baz danych. Znam parę popularnych bibliotek, takich jak React.js w JavaScript, NumPy w Pythonie czy STL w C++. Używanie bibliotek sprawia, że praca programisty jest efektywniejsza, a tworzenie bardziej złożonych aplikacji idzie szybciej, bo nie musisz wszystkiego pisać od podstaw."
  },
  {
    "id": "inf04-45",
    "kat": "cpp",
    "tresc": "W przedstawionej ramce znajduje się fragment opisu metody compile języka Java wykorzystywanej w kontekście wyrażeń regularnych. Który symbol powinien być użyty, aby znaleźć dopasowanie na końcu tekstu?",
    "odpowiedzi": [
      "$",
      ".",
      "|",
      "^"
    ],
    "poprawna": 0,
    "wyjasnienie": "Znak dolara $ w wyrażeniach regularnych w języku Java jest używany do oznaczenia końca ciągu znaków. Jeśli chcemy sprawdzić, czy konkretny wzorzec występuje na końcu danego tekstu, używamy właśnie tego metaznaku. Przykładowo, wyrażenie regularne World$ dopasuje tekst, w którym słowo World pojawia się na samym końcu. Jest to przydatne w wielu scenariuszach, takich jak walidacja struktury tekstu czy filtrowanie logów, gdzie ważna jest pozycja występowania wzorca. Konwencja ta jest zgodna z ogólnymi standardami regex, co czyni ją intuicyjną i uniwersalną w zastosowaniu. Dolar pełni kluczową rolę w automatyzacji procesów w przetwarzaniu tekstu, umożliwiając efektywne dopasowywanie końcowych wzorców w aplikacjach Java. Użycie $ jest zgodne z dobrymi praktykami kodowania, szczególnie w kontekście walidacji danych wejściowych, gdzie określenie końca ciągu jest często wymagane. Jest to także popularne w analizie danych, gdzie dane muszą spełniać określone kryteria co do ich zakończenia, takie jak rozszerzenia plików czy określone etykiety tekstowe.",
    "trescHtml": "W przedstawionej ramce znajduje się fragment opisu metody compile języka Java wykorzystywanej w kontekście wyrażeń regularnych. Który symbol powinien być użyty, aby znaleźć dopasowanie na końcu tekstu? <br><br> <table><tr><th>Metacharacter</th><th>Description</th></tr><tr><td>|</td><td>Find a match for any one of the patterns separated by | as in: cat|dog|fish</td></tr><tr><td>.</td><td>Find just one instance of any character</td></tr><tr><td>^</td><td>Finds a match as the beginning of a string as in: ^Hello</td></tr><tr><td>$</td><td>Finds a match at the end of the string as in: World$</td></tr><tr><td>\\d</td><td>Find a digit</td></tr><tr><td>\\s</td><td>Find a whitespace character</td></tr><tr><td>\\b</td><td>Find a match at the beginning of a word like this: \\bWORD, or at the end of a word like this: WORD\\b</td></tr><tr><td>\\uxxxx</td><td>Find the Unicode character specified by the hexadecimal number xxxx</td></tr><tr><td colspan=\"2\">Źródło https://www.w3schools.com/java/java_regex.asp dostęp 20.08.2020</td></tr></table>"
  },
  {
    "id": "inf04-46",
    "kat": "algo",
    "tresc": "Jaki jest wymagany sposób do realizacji algorytmu sortowania bąbelkowego na n-elementowej tablicy?",
    "odpowiedzi": [
      "dwie pętle działające na najwyżej n-elementach każda",
      "n-liczby warunków",
      "jedna pętla operująca na 2n elementach oraz warunek",
      "dwie pętle funkcjonujące na co najmniej (n+1) elementach każda"
    ],
    "poprawna": 0,
    "wyjasnienie": "Aby zaimplementować algorytm sortowania bąbelkowego, potrzebne są dwie pętle iteracyjne, które porównują i zamieniają miejscami elementy tablicy. Zewnętrzna pętla iteruje po całej tablicy, natomiast wewnętrzna pętla wykonuje kolejne porównania i przestawia elementy, jeśli są one w nieprawidłowej kolejności. Algorytm sortowania bąbelkowego charakteryzuje się prostotą, ale jego złożoność obliczeniowa wynosi O(n²), co czyni go mało efektywnym dla dużych zbiorów danych. Niemniej jednak, jest to jedno z pierwszych ćwiczeń programistycznych, które wprowadza do zagadnień algorytmicznych i uczy podstaw iteracji oraz manipulacji tablicami. Pomimo swojej niskiej wydajności, sortowanie bąbelkowe jest często wykorzystywane do celów edukacyjnych oraz w przypadkach, gdy prostota implementacji ma większe znaczenie niż szybkość działania."
  },
  {
    "id": "inf04-47",
    "kat": "sprzet",
    "tresc": "Jedną z dolegliwości, która pojawia się u programistów w wyniku długotrwałego korzystania z myszki komputerowej lub klawiatury, objawiającą się bólem, drętwieniem oraz zaburzeniami czucia w rejonie 1-3 palca ręki jest",
    "odpowiedzi": [
      "zespół cieśni kanału nadgarstka",
      "kifoza",
      "zespół suchego oka",
      "dyskopatia"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zespół cieśni kanału nadgarstka to jedna z najczęstszych chorób zawodowych wśród osób pracujących przy komputerze, zwłaszcza programistów czy grafików. Objawia się on bólem, drętwieniem oraz czasem nawet zaburzeniami czucia w obrębie pierwszych trzech palców ręki - dokładnie tak, jak opisano w pytaniu. Dzieje się tak dlatego, że nerw pośrodkowy, który przebiega przez wąski kanał w nadgarstku, jest uciskany na skutek długotrwałego powtarzania tych samych ruchów albo nieprawidłowego ułożenia dłoni na myszce czy klawiaturze. Moim zdaniem temat jest mega ważny, bo wiele osób bagatelizuje drobne drętwienia, a potem kończy się to nawet koniecznością zabiegu! W praktyce najlepiej stosować ergonomiczną klawiaturę i myszkę, robić krótkie przerwy co godzinę i ćwiczyć rozluźnianie nadgarstków. W branży IT coraz częściej zwraca się uwagę na profilaktykę tych schorzeń - nawet firmy zapewniają konsultacje z fizjoterapeutą, a niektórzy znajomi mają specjalne podkładki pod nadgarstki. No i jeszcze jedno - ignorowanie objawów może prowadzić do trwałego uszkodzenia nerwu, więc naprawdę warto od razu reagować na pierwsze sygnały. W literaturze branżowej (np. w wytycznych BHP dla programistów) podkreśla się, że ergonomiczne miejsce pracy i właściwe nawyki to klucz, żeby nie nabawić się tej przypadłości. Z mojego doświadczenia, nawet zmiana kąta nachylenia klawiatury potrafi zrobić dużą różnicę."
  },
  {
    "id": "inf04-48",
    "kat": "oop",
    "tresc": "Jakie znaczenie ma termin \"przesłanianie metody\" w kontekście programowania obiektowego?",
    "odpowiedzi": [
      "Zastosowanie tej samej nazwy metody w klasie bazowej i pochodnej, ale z inną implementacją w klasie pochodnej",
      "Przenoszenie metod z jednej klasy do drugiej",
      "Tworzenie nowej metody w klasie bazowej",
      "Zmiana metody prywatnej na metodę publiczną"
    ],
    "poprawna": 0,
    "wyjasnienie": "Przesłanianie metody to mechanizm, w którym metoda w klasie pochodnej ma taką samą nazwę, typ zwracany i listę parametrów jak metoda w klasie bazowej, ale zawiera inną implementację. To kluczowy element polimorfizmu, umożliwiający dostosowanie zachowania klasy pochodnej do jej specyficznych potrzeb, przy zachowaniu spójnego interfejsu. Przesłanianie metod pozwala na elastyczne projektowanie kodu i jest szeroko stosowane w dużych projektach, aby umożliwić rozszerzalność oraz ponowne wykorzystanie istniejącej logiki. W C++ przesłanianie osiąga się za pomocą słowa kluczowego 'virtual' w klasie bazowej, a następnie redefinicji metody w klasie pochodnej."
  },
  {
    "id": "inf04-49",
    "kat": "testy",
    "tresc": "Które narzędzie najlepiej nadaje się do analizy wydajności aplikacji JavaScript?",
    "odpowiedzi": [
      "Chrome DevTools Performance",
      "Webpack",
      "npm",
      "Babel"
    ],
    "poprawna": 0,
    "wyjasnienie": "Chrome DevTools Performance to potężne narzędzie, które jest integralną częścią przeglądarki Google Chrome i służy do analizy wydajności aplikacji JavaScript. Dzięki niemu możemy monitorować czas ładowania, identyfikować wąskie gardła w kodzie oraz analizować, jak różne elementy strony wpływają na ogólną wydajność. Narzędzie to umożliwia nagrywanie sesji wydajności, co pozwala na szczegółowe zbadanie, jak różne operacje wpływają na czas odpowiedzi aplikacji. Przykładowo, możemy użyć DevTools do analizy, które skrypty zajmują najwięcej czasu lub które zadania blokują wątek główny, co jest kluczowe dla zapewnienia płynności interfejsu użytkownika. Dodatkowo, narzędzie to oferuje różne metryki, takie jak FPS (frames per second), co jest niezbędne do oceny płynności animacji. Warto również podkreślić, że DevTools jest zgodne z najlepszymi praktykami branżowymi, a jego umiejętne wykorzystanie może znacząco poprawić jakość aplikacji."
  },
  {
    "id": "inf04-50",
    "kat": "sprzet",
    "tresc": "W jaki sposób procesor nawiązuje komunikację z pamięcią podręczną (cache)?",
    "odpowiedzi": [
      "Poprzez linie danych w magistrali systemowej",
      "Za pomocą systemu przerwań",
      "Bezpośrednio, omijając mostki systemowe",
      "Używając wyłącznie pamięci RAM"
    ],
    "poprawna": 0,
    "wyjasnienie": "Procesor komunikuje się z pamięcią podręczną (cache) za pomocą linii danych w magistrali systemowej, co jest kluczowym elementem architektury komputerowej. Magistrala systemowa to zestaw ścieżek, które umożliwiają przesyłanie danych pomiędzy różnymi komponentami systemu, w tym procesorem, pamięcią RAM oraz pamięcią podręczną. Pamięć podręczna działa jako bufor, który przechowuje najczęściej używane dane, co pozwala na znaczne zwiększenie szybkości operacji, ponieważ dostęp do pamięci cache jest znacznie szybszy niż dostęp do pamięci RAM. W standardach takich jak Intel's QuickPath Interconnect (QPI) czy AMD's HyperTransport, linie danych odgrywają kluczową rolę w efektywnej komunikacji, co przekłada się na ogólną wydajność systemu. Przykładowo, w nowoczesnych procesorach wielordzeniowych, każda rdzeń może mieć własną pamięć podręczną, a komunikacja za pomocą magistrali pozwala na synchronizację danych pomiędzy tymi rdzeniami oraz współdzielenie zasobów. Efektywne zarządzanie pamięcią podręczną i magistralą jest kluczowe dla osiągnięcia wysokiej wydajności w obliczeniach oraz przetwarzaniu danych."
  },
  {
    "id": "inf04-51",
    "kat": "algo",
    "tresc": "W systemie RGB kolor Pale Green przedstawia się jako RGB(152, 251, 152). Jaki jest szesnastkowy kod tego koloru?",
    "odpowiedzi": [
      "98FB98",
      "98 FE98",
      "AO FB AO",
      "AO FE AO"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kolor Pale Green w systemie RGB jest reprezentowany przez wartości RGB(152, 251, 152). Aby przekształcić te wartości na format szesnastkowy, należy każdy z komponentów koloru (czerwony, zielony, niebieski) przekształcić na format heksadecymalny. Wartość 152 w systemie dziesiętnym odpowiada 98 w systemie szesnastkowym, a 251 w systemie dziesiętnym odpowiada FE w systemie szesnastkowym. Dlatego, łącząc te wartości w kolejności od komponentu czerwonego, zielonego, do niebieskiego, uzyskujemy kod szesnastkowy 98FE98. Kod ten może być używany w projektach graficznych oraz w CSS do definiowania kolorów tła, tekstów i innych elementów. Użycie formatu szesnastkowego w projektowaniu stron internetowych oraz w aplikacjach jest zgodne z zasadami standardu W3C dotyczącego kolorów w HTML i CSS, co zapewnia spójność wizualną i ułatwia pracę z kolorami."
  },
  {
    "id": "inf04-52",
    "kat": "sprzet",
    "tresc": "Jaka będzie zawartość zmiennej filteredItems po wykonaniu poniższego kodu? const items = [\n  { id:1, name:'phone', price:500},\n  { id:2, name:'laptop', price:1000},\n  { id:3, name:'tablet', price:750}\n];\n\nconst filteredItems =items.filter(item =>item.price >600)\n                          .map(item =>item.name);",
    "odpowiedzi": [
      "['laptop', 'tablet']",
      "[{id: 2, name: 'laptop', price: 1000}, {id: 3, name: 'tablet', price: 750}]",
      "['phone']",
      "['laptop', 'tablet', 'phone']"
    ],
    "poprawna": 0,
    "wyjasnienie": "Metoda filter zostawia tylko elementy, których cena przekracza 600, czyli laptop i tablet, a następnie map zamienia te obiekty na same nazwy, dając tablicę z tymi dwoma produktami."
  },
  {
    "id": "inf04-53",
    "kat": "web",
    "tresc": "Która biblioteka JavaScript jest najczęściej używana do tworzenia testowalnych funkcji asynchronicznych?",
    "odpowiedzi": [
      "Axios",
      "Underscore.js",
      "D3.js",
      "Moment.js"
    ],
    "poprawna": 0,
    "wyjasnienie": "Axios jest jedną z najpopularniejszych bibliotek JavaScript używanych do obsługi żądań HTTP, zwłaszcza w kontekście asynchronicznych operacji. Umożliwia łatwe tworzenie funkcji asynchronicznych, które mogą komunikować się z serwerami. Dzięki wsparciu dla obietnic (Promises), Axios pozwala na prostsze zarządzanie wynikami operacji asynchronicznych. Przykładowo, można użyć go do wykonywania zapytań do API w aplikacjach webowych. Przy pomocy Axios, developerzy mogą łatwo wysyłać żądania GET, POST i inne, a także obsługiwać odpowiedzi i błędy. Z perspektywy dobrych praktyk, Axios wspiera interceptory, które pozwalają na globalne zarządzanie zapytaniami i odpowiedziami, co jest szczególnie przydatne w dużych aplikacjach. Co więcej, Axios obsługuje również anulowanie żądań, co może być istotne w kontekście użytkowników, którzy mogą na przykład zmienić zdanie przed zakończeniem operacji. Takie cechy czynią Axios narzędziem niezwykle przydatnym w nowoczesnym programowaniu JavaScript."
  },
  {
    "id": "inf04-54",
    "kat": "oop",
    "tresc": "Jaki modyfikator dostępu umożliwia dostęp do pól klasy tylko za pomocą jej metod?",
    "odpowiedzi": [
      "Private",
      "Protected",
      "Public",
      "Static"
    ],
    "poprawna": 0,
    "wyjasnienie": "Modyfikator `private` w językach takich jak C++, Java i C# pozwala na ograniczenie dostępu do pól i metod klasy, umożliwiając ich wykorzystanie wyłącznie w obrębie tej samej klasy. Pola `private` są ukryte przed innymi klasami i mogą być modyfikowane lub odczytywane jedynie poprzez metody publiczne (gettery i settery). Przykład w C++: `class Konto { private: double saldo; public: void ustawSaldo(double s) { saldo = s; } }`. Dzięki temu mechanizmowi dane są chronione przed nieautoryzowanymi zmianami, co zwiększa bezpieczeństwo aplikacji i minimalizuje ryzyko błędów."
  },
  {
    "id": "inf04-55",
    "kat": "testy",
    "tresc": "Który z wymienionych typów testów najlepiej ocenia odporność aplikacji na intensywne obciążenie?",
    "odpowiedzi": [
      "Testy obciążeniowe",
      "Testy bezpieczeństwa",
      "Testy funkcjonalne",
      "Testy zgodności"
    ],
    "poprawna": 0,
    "wyjasnienie": "Testy obciążeniowe to rodzaj testów, które sprawdzają, jak aplikacja radzi sobie z dużym ruchem użytkowników lub przetwarzaniem dużych ilości danych. Celem testów obciążeniowych jest wykrycie potencjalnych wąskich gardeł, identyfikacja problemów z wydajnością oraz określenie maksymalnej przepustowości aplikacji. Testy te są kluczowe dla aplikacji o wysokim natężeniu ruchu, takich jak sklepy internetowe czy systemy bankowe, gdzie stabilność pod obciążeniem jest krytyczna dla sukcesu."
  },
  {
    "id": "inf04-56",
    "kat": "web",
    "tresc": "Co to jest BEM w kontekście CSS?",
    "odpowiedzi": [
      "Metodologia nazewnictwa klas CSS: Block, Element, Modifier",
      "Browser Extension Module - moduł rozszerzeń przeglądarki",
      "Bootstrap Element Manager - narzędzie do zarządzania elementami Bootstrap",
      "Backend Encryption Method - metoda szyfrowania danych w backendzie"
    ],
    "poprawna": 0,
    "wyjasnienie": "BEM, czyli Block, Element, Modifier, to metodologia służąca do organizacji i strukturyzacji kodu CSS, co znacząco ułatwia zarządzanie i rozwijanie projektów internetowych. W BEM każda klasa CSS jest zbudowana w sposób, który jasno definiuje jej rolę w kontekście całej aplikacji. Na przykład, blok to niezależny komponent, taki jak 'navbar' czy 'button', element to część bloku, która nie ma sensu sama w sobie, jak 'navbar__item', a modyfikator wskazuje na różne stany lub warianty bloku lub elementu, jak 'button--primary' lub 'button--disabled'. Zastosowanie BEM pozwala na lepszą czytelność kodu oraz unikanie konfliktów nazw, co jest kluczowe w dużych projektach. Praktyka ta jest szeroko stosowana w branży, a wiele frameworków CSS, takich jak Bootstrap, przyjmuje zasady BEM dla swoich komponentów, co wspiera stworzenie spójnego i łatwego w utrzymaniu stylu. Zrozumienie BEM jest fundamentem dla programistów front-end, ponieważ pozwala na efektywniejszą współpracę w zespole oraz lepszą organizację kodu."
  },
  {
    "id": "inf04-57",
    "kat": "algo",
    "tresc": "Które z wymienionych oznaczeń wskazuje na liniową złożoność algorytmu?",
    "odpowiedzi": [
      "O(n)",
      "O(log n)",
      "O(1)",
      "O(n²)"
    ],
    "poprawna": 0,
    "wyjasnienie": "Złożoność O(n) oznacza liniową zależność czasu wykonania algorytmu od rozmiaru danych wejściowych. Oznacza to, że dla każdego dodatkowego elementu algorytm wykonuje jedną dodatkową operację. Algorytmy liniowe są jednymi z najczęściej stosowanych w praktyce, ponieważ oferują dobrą równowagę między szybkością a złożonością implementacji. Przykłady algorytmów o złożoności O(n) to przeszukiwanie liniowe (Linear Search), sumowanie elementów tablicy oraz niektóre algorytmy sortowania, takie jak Counting Sort dla określonych warunków. Liniowa złożoność czyni te algorytmy bardzo efektywnymi przy przetwarzaniu dużych zbiorów danych."
  },
  {
    "id": "inf04-58",
    "kat": "bhp",
    "tresc": "Który z wymienionych objawów może sugerować nagłe zagrożenie dla zdrowia?",
    "odpowiedzi": [
      "Ostry ból w klatce piersiowej",
      "Zwiększona efektywność pracy",
      "Obniżony nastrój w ciągu dnia",
      "Intensywne pocenie się w gorącym otoczeniu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Ostry ból w klatce piersiowej to jeden z najbardziej alarmujących objawów wskazujących na nagłe zagrożenie zdrowotne, takie jak zawał serca lub zatorowość płucna. Tego rodzaju ból jest często opisywany jako gniotący, ściskający lub rozlewający się na inne części ciała, takie jak ramię, szyja czy żuchwa. W takich przypadkach kluczowe jest szybkie wezwanie pomocy medycznej, ponieważ każda minuta opóźnienia może zwiększyć ryzyko powikłań lub śmierci. Edukacja w zakresie rozpoznawania tego objawu może uratować życie, dlatego tak ważne jest rozróżnianie go od innych mniej groźnych objawów."
  },
  {
    "id": "inf04-59",
    "kat": "testy",
    "tresc": "Przedstawione w filmie działania wykorzystują narzędzie",
    "odpowiedzi": [
      "generatora GUI przekształcającego kod do języka XAML",
      "kompilatora dla interfejsu graficznego",
      "debuggera analizującego wykonujący kod",
      "generatora kodu java"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybrana odpowiedź jest trafna, bo faktycznie narzędzie pokazane w filmie to generator GUI, który potrafi przekształcać kod do języka XAML. XAML (czyli Extensible Application Markup Language) jest powszechnie używany do deklaratywnego opisywania interfejsów użytkownika, na przykład w aplikacjach WPF czy UWP na platformie .NET. Jak dla mnie, korzystanie z takich generatorów to ogromna wygoda, bo pozwala błyskawicznie przenosić projekt graficzny do formatu czytelnego dla platformy Microsoftu. Z mojego doświadczenia, wiele zespołów programistycznych stosuje takie rozwiązania, żeby oszczędzić czas na ręcznym pisaniu XAML-a (co potrafi być naprawdę żmudne przy dużych projektach). Co ciekawe, takie narzędzia bardzo dobrze współpracują z designerskimi edytorami UI i potrafią zautomatyzować konwersję nawet z innych formatów graficznych, np. Sketch czy Adobe XD do XAML-a. Branżowe standardy zalecają, by wykorzystywać generatorów GUI właśnie do tego celu, bo minimalizuje to liczbę błędów, przyspiesza wdrożenie zmian i ułatwia współpracę między programistami a projektantami. Warto pamiętać, że XAML jest bardzo elastyczny i umożliwia potem ręczną edycję wygenerowanego kodu - czasem powstają drobne poprawki, ale ogólnie to naprawdę przydatne narzędzie. Ogólnie - jeśli tylko projektujesz UI pod .NET, to automatyczna konwersja do XAML-a to jest coś, co warto znać i wykorzystywać w praktyce.",
    "media": {
      "kind": "video",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/inf04-59.mp4"
    }
  },
  {
    "id": "inf04-60",
    "kat": "cpp",
    "tresc": "Który z przedstawionych poniżej przykładów ilustruje prawidłową deklarację zmiennej typu całkowitego w języku C++?",
    "odpowiedzi": [
      "int liczba;",
      "bool liczba;",
      "char liczba;",
      "float liczba;"
    ],
    "poprawna": 0,
    "wyjasnienie": "W języku C++ zmienna typu całkowitego jest deklarowana za pomocą słowa kluczowego `int`. Przykładowa poprawna deklaracja to `int liczba;`, co oznacza, że `liczba` jest zmienną, która może przechowywać wartości całkowite, takie jak 1, 42 lub -15. Deklarowanie zmiennych w C++ pozwala na statyczne typowanie, co oznacza, że każda zmienna ma określony typ i nie może przechowywać wartości innego typu. Dzięki temu kod jest bardziej przejrzysty i mniej podatny na błędy związane z niezgodnością typów."
  },
  {
    "id": "inf04-61",
    "kat": "cpp",
    "tresc": "Wskaż kod, który jest funkcjonalnie równoważny zaprezentowanemu poniżej:",
    "odpowiedzi": [
      "Kod 2.",
      "Kod 4.",
      "Kod 3.",
      "Kod 1."
    ],
    "poprawna": 0,
    "wyjasnienie": "Instrukcja switch porównuje wartość zmiennej kolejno ze stałymi i wykonuje pierwszy pasujący przypadek, co dokładnie odpowiada łańcuchowi instrukcji if-else if porównujących tę samą zmienną z każdą wartością po kolei.",
    "trescHtml": "Wskaż kod, który jest funkcjonalnie równoważny zaprezentowanemu poniżej:<br><br><table><tr><td colspan=\"2\">switch(nrTel) {\n    case 999: opis = &quot;Pogotowie&quot;; break;\n    case 998: opis = &quot;Straż&quot;; break;\n    case 997: opis = &quot;Policja&quot;; break;\n    default: opis = &quot;Inny numer&quot;;\n}</td></tr><tr><td>Kod 1. with nrTel {\n    if (999) opis = &quot;Pogotowie&quot;;\n    if (998) opis = &quot;Straż&quot;;\n    if (997) opis = &quot;Policja&quot;;\n    else opis = &quot;Inny numer&quot;;\n}</td><td>Kod 2. if (nrTel == 999)\n    opis = &quot;Pogotowie&quot;;\nelse if (nrTel == 998)\n    opis = &quot;Straż&quot;;\nelse if (nrTel == 997)\n    opis = &quot;Policja&quot;;\nelse opis = &quot;Inny numer&quot;;</td></tr><tr><td>Kod 3. if (nrTel == 999)\n    opis = &quot;Pogotowie&quot;;\nif (nrTel == 998)\n    opis = &quot;Straż&quot;;\nif (nrTel == 997)\n    opis = &quot;Policja&quot;;\nelse\n    opis = &quot;Inny numer&quot;;</td><td>Kod 4. Opis =\n    if (nrTel == 999) =&gt; &quot;Pogotowie&quot;;\n    else if (nrTel == 998) =&gt; &quot;Straż&quot;;\n    else if (nrTel == 997) =&gt; &quot;Policja&quot;;\n    else =&gt; &quot;Inny numer&quot;;</td></tr></table>"
  },
  {
    "id": "inf04-62",
    "kat": "cpp",
    "tresc": "Ile kilobajtów (KB) znajduje się w jednym megabajcie (MB)?",
    "odpowiedzi": [
      "1024",
      "10",
      "100",
      "1000"
    ],
    "poprawna": 0,
    "wyjasnienie": "W informatyce jednostki pamięci są często używane do określenia pojemności danych. 1 megabajt (MB) równa się 1024 kilobajtom (KB) w systemie binarnym, który jest podstawowym systemem liczbowym używanym w komputerach. Wynika to z faktu, że komputery operują w systemie binarnym, gdzie wartości są potęgami liczby 2. Z definicji, 1 MB to 2 do potęgi 20 bajtów, co daje 1048576 bajtów. Kiedy dzielimy tę wartość przez 1024, otrzymujemy 1024 kilobajty. W praktyce, ta konwersja jest niezwykle istotna w kontekście zarządzania pamięcią oraz określania rozmiarów plików. Na przykład, przy pobieraniu plików z internetu, znając tę konwersję, można lepiej oszacować czas pobierania oraz zarządzanie przestrzenią dyskową. Warto również zauważyć, że niektóre systemy operacyjne i producenci sprzętu używają systemu dziesiętnego, w którym 1 MB to 1000 KB, co prowadzi do nieporozumień. Dlatego znajomość różnic między systemami binarnym i dziesiętnym jest kluczowa dla zrozumienia pojemności pamięci komputerowej i odpowiednich jednostek."
  },
  {
    "id": "inf04-63",
    "kat": "web",
    "tresc": "Przedstawiono funkcjonalnie równoważne fragmenty kodu aplikacji Angular oraz React.js.",
    "odpowiedzi": [
      "obsługę zdarzenia przesłania formularza",
      "funkcję, która zapisuje do zmiennych f lub e dane z pola <input> formularza",
      "funkcję, która wypełnia dane w formularzu podczas jego inicjalizacji",
      "wyświetlanie w konsoli przeglądarki danych pobranych z pól formularza w czasie rzeczywistym, gdy użytkownik je wypełnia"
    ],
    "poprawna": 0,
    "wyjasnienie": "W obu fragmentach kod uruchamiany jest w reakcji na wysłanie formularza (ngSubmit w Angularze, onSubmit w React) i odczytuje wprowadzone dane, więc oba realizują obsługę zdarzenia przesłania formularza.",
    "trescHtml": "Przedstawiono funkcjonalnie równoważne fragmenty kodu aplikacji Angular oraz React.js.<br><br><table><tr><td>Angular</td><td>submit(f) {\n    console.log(f.value); \n}\n&lt;form #f=&quot;ngForm&quot; (ngSubmit)=&quot;submit(f)&quot;&gt;\n    &lt;input ngModel name=&quot;tytul&quot; type=&quot;text&quot; id=&quot;tytul&quot;&gt;\n    &lt;button&gt;Dodaj&lt;/button&gt;\n&lt;/form&gt;</td></tr><tr><td>React</td><td>handleSubmit = e =&gt; {\n    e.preventDefault();\n    console.log(&#x27;tytul: &#x27; + e.currentTarget.tytul.value);\n};\nrender() {\n    return (\n        &lt;div&gt;\n            &lt;form onSubmit={this.handleSubmit}&gt;\n                &lt;input type=&quot;text&quot; id=&quot;tytul&quot; /&gt;\n                &lt;button&gt;Dodaj&lt;/button&gt;\n            &lt;/form&gt;\n        &lt;/div&gt;\n    );\n}</td></tr></table>"
  },
  {
    "id": "inf04-64",
    "kat": "sql",
    "tresc": "Jakie oznaczenie posiada norma krajowa w Polsce?",
    "odpowiedzi": [
      "PN",
      "EN",
      "ISO",
      "IEC"
    ],
    "poprawna": 0,
    "wyjasnienie": "Polska Norma, czyli PN, to taki nasz krajowy znak, który mówi, jakie powinny być standardy jakości i techniczne dla różnych produktów i usług w Polsce. Normy PN są dostosowane do tego, czego potrzebujemy na rynku, ale często są oparte na międzynarodowych normach, takich jak ISO czy europejskich EN. Choć wdrażanie tych norm jest dobrowolne, to w wielu branżach ich przestrzeganie jest wręcz konieczne, jeśli chcemy zdobyć odpowiednie certyfikaty jakości. Warto je znać, bo dzięki nim możemy czuć się bezpieczniej, a jakość produktów staje się lepsza. To też wspiera rozwój nowych technologii w Polsce."
  },
  {
    "id": "inf04-65",
    "kat": "bhp",
    "tresc": "Jakie zagrożenie związane z użytkowaniem cyberprzestrzeni ma wpływ na zdrowie fizyczne?",
    "odpowiedzi": [
      "Problemy z kręgosłupem wynikające z długotrwałego siedzenia",
      "Rozpowszechnianie nieprawdziwych informacji",
      "Depresja spowodowana cyberprzemocą",
      "Uzależnienie od gier komputerowych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Problemy z kręgosłupem wynikające z długotrwałego siedzenia to realne zagrożenie związane z użytkowaniem cyberprzestrzeni, które ewidentnie wpływa na zdrowie fizyczne. Dzisiaj, gdy większość naszej pracy, nauki czy rozrywki przenosi się do internetu, coraz częściej zapominamy o tym, że wielogodzinne siedzenie przed komputerem czy z telefonem w ręku odbija się na naszym ciele. Sam kiedyś miałem tak, że po kilku dniach intensywnej nauki online zaczęły mnie boleć plecy i kark. To typowy objaw, bo siedzenie w nieprawidłowej pozycji prowadzi do przeciążenia kręgosłupa, zwłaszcza w odcinku lędźwiowym i szyjnym. Branża IT już od lat podkreśla konieczność stosowania ergonomicznych stanowisk pracy - odpowiednie krzesło, wysokość monitora, przerwy co 45 minut. Standardy BHP bardzo mocno akcentują takie aspekty, zwłaszcza przy pracy zdalnej. Fajnie jest też stosować technikę 20-20-20, czyli co 20 minut patrzymy przez 20 sekund na coś oddalonego o 20 stóp, żeby dać odpocząć oczom i kręgosłupowi. Takie rzeczy naprawdę robią różnicę. Moim zdaniem, wielu ludzi lekceważy ten temat, a skutki siedzącego trybu życia mogą być odczuwalne już po kilku miesiącach. Warto więc od razu wyrobić sobie zdrowe nawyki - to inwestycja w siebie."
  },
  {
    "id": "inf04-66",
    "kat": "testy",
    "tresc": "Jakie narzędzie może zostać wykorzystane do automatyzacji testów aplikacji internetowych?",
    "odpowiedzi": [
      "Selenium",
      "Blender",
      "Visual Studio Code",
      "Postman"
    ],
    "poprawna": 0,
    "wyjasnienie": "Selenium to jedno z najpopularniejszych narzędzi do automatycznego testowania aplikacji webowych. Umożliwia symulowanie interakcji użytkownika z przeglądarką, takich jak kliknięcia, wypełnianie formularzy, przewijanie stron i nawigowanie po witrynie. Dzięki Selenium możliwe jest testowanie aplikacji w różnych przeglądarkach (np. Chrome, Firefox, Safari) oraz na różnych systemach operacyjnych. Narzędzie to jest nieocenione w testach regresyjnych, funkcjonalnych i integracyjnych, ponieważ pozwala na automatyzację powtarzalnych czynności, co znacząco przyspiesza proces testowania. Selenium integruje się z wieloma językami programowania, w tym Python, Java i C#, co czyni je wszechstronnym i uniwersalnym narzędziem w ekosystemie deweloperskim."
  },
  {
    "id": "inf04-67",
    "kat": "sieci",
    "tresc": "Która z poniższych właściwości odnosi się do sieci bezprzewodowej?",
    "odpowiedzi": [
      "Jest bardziej narażona na zakłócenia w przesyłaniu danych",
      "Nie potrzebuje zabezpieczeń, ponieważ jest domyślnie chroniona",
      "Wymaga zastosowania przewodów do łączenia urządzeń",
      "Nie funkcjonuje w obszarach z dużą liczbą urządzeń"
    ],
    "poprawna": 0,
    "wyjasnienie": "Sieci bezprzewodowe charakteryzują się tym, że wykorzystują fale radiowe do transmisji danych, co sprawia, że są bardziej podatne na zakłócenia. Zakłócenia te mogą pochodzić z różnych źródeł, takich jak inne urządzenia bezprzewodowe, mikrofalówki, czy nawet fizyczne przeszkody, takie jak ściany. W przypadku sieci Wi-Fi, które są powszechnie stosowane w domach i biurach, sygnał radiowy może być osłabiony przez metalowe obiekty oraz inne materiały budowlane. To zjawisko można zminimalizować, stosując nowoczesne standardy, takie jak IEEE 802.11ac, które oferują lepszą wydajność i stabilność sygnału. Praktycznym przykładem jest sytuacja, w której użytkownicy znajdują się w gęsto zabudowanym obszarze miejskim, gdzie wiele sieci Wi-Fi działa jednocześnie, co zwiększa ryzyko zakłóceń i wpływa na jakość połączenia. Zrozumienie tej cechy sieci bezprzewodowych jest kluczowe dla ich efektywnego użytkowania oraz projektowania."
  },
  {
    "id": "inf04-68",
    "kat": "oop",
    "tresc": "Które z poniższych twierdzeń najlepiej charakteryzuje metodę wirtualną?",
    "odpowiedzi": [
      "Metoda, która może być przesłonięta w klasie dziedziczącej",
      "Metoda, która jest zawsze stosowana w konstruktorach danej klasy",
      "Metoda, która działa wyłącznie dla statycznych pól danej klasy",
      "Metoda, która może być wywoływana tylko przez klasę nadrzędną"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wirtualna metoda to taka, która jest zdefiniowana w klasie bazowej i można ją nadpisać w klasie pochodnej. Fajna sprawa z tą metodą wirtualną jest taka, że działa na zasadzie dynamicznego wiązania, co w praktyce oznacza, że program decyduje w czasie działania, którą wersję metody wywołać. Dzięki temu mamy polimorfizm - możemy użyć różnych wersji tej samej metody, w zależności od typu obiektu, na którym pracujemy. To naprawdę ważny aspekt programowania obiektowego, bo pozwala na większą elastyczność i łatwiejsze rozwijanie kodu. W hierarchiach klas to się sprawdza, bo klasa bazowa ma ogólne metody, a klasy pochodne mogą je dostosować do swoich potrzeb."
  },
  {
    "id": "inf04-69",
    "kat": "web",
    "tresc": "Na podstawie definicji zamieszczonej w ramce, wskaż, który z rysunków ilustruje komponent Chip zdefiniowany w bibliotece Angular Material?",
    "odpowiedzi": [
      "Rysunek 4",
      "Rysunek 2",
      "Rysunek 1",
      "Rysunek 3"
    ],
    "poprawna": 0,
    "wyjasnienie": "Komponent Chip w bibliotece Angular Material to interaktywny element, który reprezentuje fragment informacji, tag lub wybór. Może zawierać tekst, ikonę lub być klikalny, co czyni go niezwykle użytecznym w projektowaniu nowoczesnych interfejsów użytkownika. Komponenty tego typu często wykorzystywane są w formularzach lub systemach tagowania, umożliwiając użytkownikowi intuicyjne dodawanie lub usuwanie elementów. Wyróżnia się swoją minimalistyczną formą i możliwością dostosowania do różnych potrzeb projektowych.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53838.jpg"
    }
  },
  {
    "id": "inf04-70",
    "kat": "web",
    "tresc": "Która z poniższych metod tablicowych w JavaScript nie modyfikuje oryginalnej tablicy?",
    "odpowiedzi": [
      "map()",
      "sort()",
      "push()",
      "splice()"
    ],
    "poprawna": 0,
    "wyjasnienie": "Metoda map() w JavaScript jest funkcją tablicową, która tworzy nową tablicę na podstawie wyników wywołania funkcji podanej jako argument dla każdego elementu oryginalnej tablicy. Kluczowym aspektem tej metody jest to, że nie modyfikuje oryginalnej tablicy, co czyni ją bezpiecznym narzędziem do transformacji danych. Zastosowanie map() jest szczególnie przydatne w sytuacjach, gdy chcemy przekształcić dane, ale zachować oryginał, na przykład w przypadku przetwarzania wyników z API lub operacji na danych wejściowych od użytkownika. Standardowe praktyki zalecają używanie map() w programowaniu funkcyjnym, co pozwala na bardziej deklaratywne podejście do manipulacji danymi. Przykład zastosowania: mając tablicę liczb, możemy użyć map() do stworzenia nowej tablicy, która zawiera tylko ich kwadraty: const numbers = [1, 2, 3]; const squares = numbers.map(num => num * num); W ten sposób oryginalna tablica numbers pozostaje nietknięta, co jest kluczowe w wielu aplikacjach, w których zachowanie stanu jest istotne."
  },
  {
    "id": "inf04-71",
    "kat": "cpp",
    "tresc": "Jakie będą skutki wykonania podanego fragmentu kodu w języku C++? vector <int> liczby;\nfor(int i=0; i<10; i++) {\n    liczby.push_back(2*i);\n}",
    "odpowiedzi": [
      "Do tablicy liczby, na jej końcu, dodawane są nowe wartości.",
      "Z tablicy liczby usuwane są elementy, z każdym obiegiem pętli eliminowany jest element z jej początku.",
      "Z tablicy liczby usuwane są elementy, z każdym obiegiem pętli eliminowany jest element z jej końca.",
      "Do tablicy liczby, na jej początku, dodawane są nowe wartości."
    ],
    "poprawna": 0,
    "wyjasnienie": "Metoda push_back dodaje kolejny element na koniec kontenera vector, więc pętla dziesięciokrotnie dopisuje na końcu tablicy liczby kolejne parzyste wartości 2*i."
  },
  {
    "id": "inf04-72",
    "kat": "web",
    "tresc": "Na podstawie treści zawartej w ramce, określ, który z rysunków ilustruje element odpowiadający klasie Badge zdefiniowanej w bibliotece Bootstrap?",
    "odpowiedzi": [
      "Rysunek 2",
      "Rysunek 4",
      "Rysunek 3",
      "Rysunek 1"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybór Rysunku 2 jest poprawny ponieważ przedstawia on elementy badge zdefiniowane w bibliotece Bootstrap Badge to niewielkie oznaczenia wizualne zazwyczaj zawierające liczby lub krótkie informacje które można umieścić obok linków lub innych elementów interfejsu użytkownika W Bootstrapie badge są implementowane za pomocą klasy .badge i można je stosować na przykład do wskazywania liczby nowych wiadomości lub powiadomień w aplikacjach webowych Dzięki temu użytkownik ma natychmiastowy dostęp do ważnych informacji bez konieczności wykonywania dodatkowych działań Przykładem zastosowania badge może być ikonka koperty z liczbą nieprzeczytanych wiadomości w skrzynce odbiorczej Co więcej badge można stylować za pomocą dodatkowych klas kolorystycznych takich jak .bg-primary .bg-success itd co pozwala na dostosowanie ich wyglądu do stylistyki całej aplikacji To praktyczne narzędzie w tworzeniu intuicyjnych interfejsów użytkownika które poprawia użyteczność i estetykę strony internetowej Zastosowanie badge zgodnie z dobrymi praktykami projektowania UX/UI wspiera lepszą organizację i dostępność informacji w aplikacjach internetowych",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53874.jpg"
    }
  },
  {
    "id": "inf04-73",
    "kat": "web",
    "tresc": "Co to jest local storage w kontekście aplikacji webowych?",
    "odpowiedzi": [
      "Mechanizm pozwalający na przechowywanie danych w przeglądarce użytkownika bez określonego czasu wygaśnięcia",
      "System plików tymczasowych używany przez przeglądarkę",
      "Baza danych NoSQL działająca na serwerze aplikacji",
      "Technologia przechowywania danych w pamięci RAM aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Local storage to mechanizm dostępny w przeglądarkach internetowych, który pozwala na przechowywanie danych w formacie klucz-wartość. W przeciwieństwie do cookies, które mają czas wygaśnięcia, dane w local storage są przechowywane bezterminowo, co oznacza, że pozostają dostępne nawet po zamknięciu przeglądarki. Dzięki temu deweloperzy mogą tworzyć aplikacje webowe, które pamiętają preferencje użytkowników, stany formularzy czy inne istotne informacje. Typowym zastosowaniem local storage może być zapisywanie ustawień użytkownika w grach przeglądarkowych lub aplikacjach do zarządzania zadaniami. Warto również wspomnieć, że local storage ma limit pojemności wynoszący zazwyczaj około 5 MB na domenę, co czyni go odpowiednim dla przechowywania małych ilości danych. Ponadto, korzystając z local storage, deweloperzy powinni pamiętać o kwestiach bezpieczeństwa, takich jak unikanie przechowywania wrażliwych danych, a także o stosowaniu technik takich jak serializacja danych w formacie JSON, co ułatwia ich późniejsze wykorzystanie."
  },
  {
    "id": "inf04-74",
    "kat": "web",
    "tresc": "Który operator w JavaScript sprawdza zarówno równość wartości jak i typu danych?",
    "odpowiedzi": [
      "===",
      "!=",
      "==",
      "="
    ],
    "poprawna": 0,
    "wyjasnienie": "Operator === w JavaScript jest powszechnie określany jako operator ścisłej równości. Jego główną zaletą jest to, że porównuje zarówno wartość, jak i typ danych dwóch operandów. Oznacza to, że jeśli porównujesz dwie zmienne, a jedna z nich jest liczbą, a druga łańcuchem znaków, operator ten zwróci false, ponieważ typy są różne. Dla przykładu, porównując 5 === '5', wynik będzie false, podczas gdy w przypadku operatora == wynik byłby true, co może prowadzić do niezamierzonych błędów w logice programu. Użycie operatora === jest zgodne z najlepszymi praktykami programistycznymi, ponieważ unika potencjalnych problemów związanych z automatycznym rzutowaniem typów. W praktyce, zawsze warto stosować operator ścisłej równości, aby zapewnić większą przewidywalność kodu oraz uniknąć trudnych do zdiagnozowania błędów. Dlatego operator === jest preferowany w nowoczesnym programowaniu w JavaScript."
  },
  {
    "id": "inf04-75",
    "kat": "testy",
    "tresc": "Jakie z wymienionych narzędzi służy do testowania aplikacji?",
    "odpowiedzi": [
      "Selenium",
      "Photoshop",
      "Git",
      "WordPress"
    ],
    "poprawna": 0,
    "wyjasnienie": "Selenium to potężne narzędzie do automatycznego testowania aplikacji webowych. Umożliwia ono symulowanie działań użytkownika na stronie internetowej, takich jak klikanie przycisków, wypełnianie formularzy czy nawigowanie po witrynie. Dzięki Selenium programiści mogą automatyzować testy funkcjonalne i regresyjne, co pozwala na szybkie wykrywanie błędów i sprawdzanie zgodności aplikacji z wymaganiami. Selenium obsługuje wiele języków programowania, takich jak Python, Java, C# czy JavaScript, co czyni je wszechstronnym narzędziem do testowania aplikacji webowych na różnych platformach i przeglądarkach. Jest to jedno z najważniejszych narzędzi w arsenale testerów oprogramowania i deweloperów dbających o jakość swoich produktów."
  },
  {
    "id": "inf04-76",
    "kat": "sieci",
    "tresc": "Jakie jest podstawowe zadanie firewalla w systemie komputerowym?",
    "odpowiedzi": [
      "Zarządzanie ruchem sieciowym i blokowanie nieautoryzowanego dostępu",
      "Zapobieganie wyciekom informacji na skutek awarii systemu",
      "Szyfrowanie danych przesyłanych w sieci",
      "Ochrona danych na poziomie aplikacji internetowych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Firewall to taki strażnik w sieci, który decyduje, co może wejść lub wyjść z naszego systemu. Główną jego rolą jest właśnie zarządzanie ruchem sieciowym - analizuje każde połączenie, każdy pakiet danych i na podstawie ustalonych reguł pozwala albo blokuje ruch. Z mojego doświadczenia wynika, że bez firewalla w firmowej sieci to jak zostawić otwarte drzwi na oścież, serio. To narzędzie nie tylko zatrzymuje nieautoryzowany dostęp z zewnątrz, ale czasem też może blokować ryzykowne próby połączeń wychodzących - na przykład, gdy jakiś wirus próbuje kontaktować się z serwerem złodziei danych. W praktyce najczęściej spotkasz firewalle sprzętowe w routerach firmowych oraz programowe na komputerach i serwerach. Branżowo przyjmuje się, że firewall działa na poziomie sieci (warstwa 3 i 4 modelu OSI), co jest najlepszym miejscem, żeby odsiać niepożądany ruch zanim w ogóle dotrze do cennych serwisów. Ważne jest też, że dobrze skonfigurowany firewall to podstawa każdej strategii bezpieczeństwa, zgodnie z normami ISO/IEC 27001. W sumie, moim zdaniem żaden admin nie wyobraża sobie bez niego sensownej ochrony sieci - to absolutna podstawa."
  },
  {
    "id": "inf04-77",
    "kat": "sprzet",
    "tresc": "Która z wymienionych metod najlepiej chroni komputer przed złośliwym oprogramowaniem?",
    "odpowiedzi": [
      "Właściwie zaktualizowany program antywirusowy",
      "Stosowanie mocnych haseł",
      "Unikanie używania publicznych sieci Wi-Fi",
      "Cykliczne wykonywanie kopii zapasowych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Program antywirusowy to naprawdę istotna rzecz, jeśli chodzi o ochronę komputerów przed złośliwym oprogramowaniem. On w zasadzie non stop monitoruje nasz system i ma za zadanie wyłapywać różne wirusy, trojany, a nawet ransomware, co jest bardzo ważne. Pamiętaj, żeby regularnie aktualizować bazy wirusów, bo dzięki temu będziesz miał zabezpieczenie przed najnowszymi zagrożeniami. Warto też zauważyć, że wiele programów antywirusowych ma dodatkowe opcje, jak na przykład monitorowanie stron www, czy skanowanie e-maili i plików, które pobierasz. To wszystko razem daje lepszą ochronę."
  },
  {
    "id": "inf04-78",
    "kat": "algo",
    "tresc": "Na schemacie widoczny jest fragment diagramu blokowego pewnego algorytmu. Ile razy zostanie zweryfikowany warunek n<7?",
    "odpowiedzi": [
      "6",
      "8",
      "7",
      "5"
    ],
    "poprawna": 0,
    "wyjasnienie": "Warunek 'n < 7' będzie sprawdzany dokładnie 6 razy. To dlatego, że w klasycznej pętli for czy while liczba powtórzeń jest zawsze o jeden mniejsza niż wartość graniczna. Jak widzisz, w takich schematach liczba porównań idzie w parze z liczbą iteracji, a pętla zatrzymuje się, jak tylko warunek zostanie spełniony.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53814.jpg"
    }
  },
  {
    "id": "inf04-79",
    "kat": "sql",
    "tresc": "Jakie cechy posiada kod dopełniający do dwóch?",
    "odpowiedzi": [
      "Umożliwia reprezentację liczb ujemnych w systemie binarnym",
      "Umożliwia konwersję systemu binarnego na szesnastkowy",
      "Reprezentuje liczbę w odwrotnej formie binarnej",
      "Służy do przekształcania liczb binarnych na dziesiętne"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kod uzupełnieniowy do dwóch jest powszechnie stosowany w systemach komputerowych do reprezentacji liczb całkowitych, w tym liczb ujemnych. W tym systemie najstarsza cyfra (bit) określa znak liczby, gdzie 0 oznacza liczbę dodatnią, a 1 liczbę ujemną. Aby uzyskać reprezentację liczby ujemnej w systemie binarnym, należy najpierw przedstawić jej wartość bezwzględną w postaci binarnej, a następnie odwrócić wszystkie bity i dodać 1 do wyniku, co daje nam liczbę w kodzie uzupełnieniowym do dwóch. Na przykład, aby uzyskać -5 w systemie 8-bitowym, zaczynamy od 5, co w postaci binarnej to 00000101. Następnie odwracamy bity, co daje 11111010, a dodając 1 uzyskujemy 11111011, co stanowi -5 w kodzie uzupełnieniowym do dwóch. Ta metoda umożliwia łatwe wykonywanie arytmetyki, ponieważ dodawanie i odejmowanie liczb ujemnych i dodatnich można realizować z użyciem tych samych operacji binarnych. Kod uzupełnieniowy do dwóch stał się standardem w większości architektur komputerowych, takich jak x86 czy ARM, dzięki swojej efektywności i prostocie."
  },
  {
    "id": "inf04-80",
    "kat": "bhp",
    "tresc": "Który z wymienionych składników jest charakterystyczny dla środowiska IDE przeznaczonego do tworzenia aplikacji mobilnych?",
    "odpowiedzi": [
      "Kompilator, debugger, emulator urządzenia mobilnego",
      "Narzędzia do analizy danych, serwer webowy, przeglądarka internetowa",
      "Edytor graficzny, narzędzia analityczne, klient FTP",
      "Edytor tekstowy, przeglądarka internetowa, system kontroli wersji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kompilator, debugger i emulator urządzenia mobilnego to podstawowe narzędzia w każdym środowisku IDE przeznaczonym do tworzenia aplikacji mobilnych. Kompilator jest odpowiedzialny za przekształcenie kodu źródłowego na plik wykonywalny, co pozwala na uruchomienie aplikacji na urządzeniu. Debugger umożliwia wykrywanie i eliminowanie błędów, co jest kluczowe dla prawidłowego działania aplikacji. Emulator pozwala na symulowanie działania aplikacji na różnych urządzeniach i systemach, co ułatwia testowanie bez potrzeby fizycznego dostępu do wielu modeli telefonów czy tabletów. Taki zestaw narzędzi jest standardem w Android Studio, XCode oraz Visual Studio, co umożliwia pełen cykl tworzenia aplikacji mobilnych - od kodowania, przez testowanie, aż po wdrażanie."
  },
  {
    "id": "inf04-81",
    "kat": "oop",
    "tresc": "Który z poniższych języków programowania jest statycznie typowany?",
    "odpowiedzi": [
      "TypeScript",
      "PHP",
      "JavaScript",
      "Ruby"
    ],
    "poprawna": 0,
    "wyjasnienie": "TypeScript jest językiem programowania, który został zaprojektowany jako nadzbiór JavaScriptu. Jednym z jego kluczowych wyróżników jest statyczne typowanie, co oznacza, że zmienne, funkcje i obiekty mogą mieć zdefiniowane typy, które są sprawdzane w czasie kompilacji, zanim kod zostanie uruchomiony. Dzięki temu programiści mogą wychwycić wiele typowych błędów, takich jak niezgodność typów, co zwiększa bezpieczeństwo kodu oraz ułatwia jego utrzymanie. TypeScript pozwala na korzystanie z typów prostych, obiektowych, a także umożliwia definiowanie własnych typów, co daje większą elastyczność. Przykładowo, definiując funkcję w TypeScript, można określić typy argumentów oraz typ zwracany, co jest zgodne z najlepszymi praktykami w programowaniu, zachęcając do bardziej strukturalnego podejścia do pisania kodu. W praktyce, projektowanie aplikacji w TypeScript pozwala na łatwiejsze wprowadzanie zmian i refaktoryzację, ponieważ zmiany w typach są automatycznie sprawdzane przez kompilator. Warto również zauważyć, że TypeScript jest szeroko stosowany w dużych projektach, zwłaszcza w kontekście aplikacji frontendowych opartych na frameworkach takich jak Angular czy React, gdzie zarządzanie złożonością kodu jest kluczowe."
  },
  {
    "id": "inf04-82",
    "kat": "oop",
    "tresc": "Jakie określenie w programowaniu obiektowym odnosi się do \"zmiennej klasy\"?",
    "odpowiedzi": [
      "Pole",
      "Konstruktor",
      "Metoda",
      "Obiekt"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pole (ang. field) to zmienna należąca do klasy, która przechowuje dane opisujące stan obiektu. Jest to integralna część definicji klasy, a każde wystąpienie klasy (obiekt) ma swoje własne kopie pól. Przykład w C++: `class Osoba { public: string imie; int wiek; }`. W tym przypadku `imie` i `wiek` to pola klasy `Osoba`, które opisują właściwości każdej osoby. Pola mogą mieć różne poziomy dostępu (`public`, `private`, `protected`), co umożliwia kontrolowanie, które części programu mają do nich dostęp. Dzięki polom obiekty przechowują swój stan i mogą zmieniać go podczas działania programu."
  },
  {
    "id": "inf04-83",
    "kat": "algo",
    "tresc": "Wynik dodawania liczb binarnych 1101 i 1001 to",
    "odpowiedzi": [
      "10110",
      "1001",
      "1110",
      "10111"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dodając liczby binarne 1101 i 1001, otrzymujemy wynik 10110. Wynika to z zasad dodawania bitów, gdzie sumujemy od prawej do lewej, pamiętając o przeniesieniu, gdy suma przekracza 1 (czyli tak jakby pojawia się „dwójka” w systemie dziesiętnym). Tutaj: 1+1=0 i przeniesienie 1, później 0+0+1=1, dalej 1+0=1, potem 1+1=0 i znowu przeniesienie 1, ostatni przeniesiony bit daje nam 1 na początku, więc cały wynik to 10110. Taki sposób sumowania jest podstawą działania procesorów - praktycznie w każdym sprzęcie elektronicznym obliczenia wykonują się właśnie binarnie. To nie tylko teoria - gdy programujesz mikrokontrolery albo pracujesz z układami cyfrowymi, te operacje to chleb powszedni. Moim zdaniem warto ogarnąć ten temat, bo dzięki temu łatwiej zrozumiesz działanie sumatorów w logice cyfrowej czy nawet podstawowe algorytmy komputerowe. W branży IT umiejętność szybkiego przeliczenia binarnego to raczej podstawa, szczególnie jak zabierasz się za elektronikę czy programowanie niskopoziomowe. Dla przykładu - większość protokołów sieciowych, maski IP itp. opiera się właśnie na operacjach binarnych, więc znajomość tego tematu zdecydowanie się przydaje. Poza tym, zgodnie z normami opisu algorytmów (np. IEEE), operacje na bitach są podstawową abstrakcją w projektowaniu sprzętu i oprogramowania."
  },
  {
    "id": "inf04-84",
    "kat": "web",
    "tresc": "Jaką nazwę nosi framework CSS, który służy do definiowania wyglądu stron internetowych i którego klasy zostały użyte w przedstawionym przykładzie?\n\n<div class=\"col-sm-3 col-md-6 col-lg-4\">\n  <button class=\"btn btn-primary dropdown-toggle\" type=\"button\">\n</button>\n</div>",
    "odpowiedzi": [
      "Bootstrap",
      "Angular",
      "Yaml",
      "Symfony"
    ],
    "poprawna": 0,
    "wyjasnienie": "Klasy takie jak btn, btn-primary, dropdown-toggle oraz siatka kolumn col-sm/col-md/col-lg pochodzą z frameworka Bootstrap, który dostarcza gotowe style i komponenty responsywnego interfejsu."
  },
  {
    "id": "inf04-85",
    "kat": "cpp",
    "tresc": "Która grupa typów zawiera wyłącznie typy złożone?",
    "odpowiedzi": [
      "class, struct, union",
      "char, struct, union",
      "class, struct, float",
      "unsigned, struct, float"
    ],
    "poprawna": 0,
    "wyjasnienie": "W tej odpowiedzi trafiłeś w sedno, bo class, struct oraz union to typowe przykłady typów złożonych w językach programowania takich jak C++ czy C. Każdy z nich służy do przechowywania bardziej skomplikowanych struktur danych niż zwykłe typy proste jak int czy float. Klasa (class) to podstawa programowania obiektowego. Pozwala łączyć dane i funkcje w jeden byt - obiekt. Z mojego doświadczenia korzystanie z klas daje ogromne możliwości, bo można ukrywać szczegóły implementacji czy stosować dziedziczenie - co jest nieocenione przy większych projektach. Struktura (struct) to taki trochę prostszy wariant klasy, szczególnie w C, gdzie nie obsługuje ona metod czy hermetyzacji, ale w C++ różnice się zacierają. Union natomiast pozwala na oszczędność pamięci - kilka pól dzieli ten sam obszar pamięci, czyli tylko jedno z nich jest aktywne w danej chwili. To się przydaje np. w programowaniu niskopoziomowym, obsłudze różnych protokołów czy pracy z rejestrami sprzętowymi. Według standardów ISO/IEC dla języka C++ (np. 14882:2017), właśnie te trzy typy należą bezdyskusyjnie do grupy złożonych, bo są zbudowane z innych typów i pozwalają lepiej modelować rzeczywistość. Warto pamiętać, że typy złożone są podstawą nowoczesnych technik projektowania oprogramowania. W praktyce, nawet w prostych aplikacjach, korzystanie z tych struktur podnosi czytelność i ułatwia przyszłą rozbudowę kodu."
  },
  {
    "id": "inf04-86",
    "kat": "sql",
    "tresc": "Co oznacza skrót CSRF w kontekście bezpieczeństwa aplikacji webowych?",
    "odpowiedzi": [
      "Cross-Site Request Forgery",
      "Cascading Style Rendering Form",
      "Client-Side Rendering Framework",
      "Cross-Site Response Filter"
    ],
    "poprawna": 0,
    "wyjasnienie": "CSRF, czyli Cross-Site Request Forgery, to typ ataku, który wykorzystuje zaufanie użytkownika do witryny internetowej. Atakujący może skłonić ofiarę do wysłania niezamierzonego żądania do innej witryny, na przykład za pomocą osadzonego linku w e-mailu lub w złośliwej stronie. W ten sposób można wykonać nieautoryzowane akcje, takie jak zmiana ustawień konta, przelewy finansowe czy inne działania, które powinny być chronione. Aby zabezpieczyć aplikacje przed tym rodzajem ataku, stosuje się różne techniki, takie jak tokeny CSRF, które są weryfikowane przy każdym żądaniu. W praktyce oznacza to, że aplikacja generuje unikalny token dla każdej sesji użytkownika, a ten token musi być dołączony do każdego żądania modyfikującego dane. Warto pamiętać o tym, że nie tylko same aplikacje, ale i przeglądarki muszą mieć odpowiednią konfigurację, aby skutecznie zapobiegać tego typu atakom, co jest zgodne z najlepszymi praktykami bezpieczeństwa w branży. Znajomość CSRF jest kluczowa dla każdego programisty czy specjalisty ds. bezpieczeństwa, ponieważ pozwala na skuteczne zabezpieczanie aplikacji webowych i chronienie danych użytkowników."
  },
  {
    "id": "inf04-87",
    "kat": "sql",
    "tresc": "Które z wymienionych atrybutów klasy mogą być dostępne wyłącznie w obrębie tej klasy oraz jej klas potomnych?",
    "odpowiedzi": [
      "Protected",
      "Static",
      "Private",
      "Public"
    ],
    "poprawna": 0,
    "wyjasnienie": "Modyfikator `protected` pozwala na dostęp do pól i metod klasy w ramach tej samej klasy oraz w klasach dziedziczących. Jest to pośredni poziom dostępu między `private` i `public`. Pola `protected` są ukryte przed innymi klasami spoza hierarchii dziedziczenia, ale pozostają dostępne w klasach pochodnych. Dzięki temu dziedziczenie staje się bardziej elastyczne, umożliwiając klasom potomnym korzystanie z chronionych elementów klasy bazowej. Przykład w C++: `class Pojazd { protected: int predkosc; }`. Klasy dziedziczące po `Pojazd` mogą używać `predkosc`, ale obiekty nie mają bezpośredniego dostępu do tego pola."
  },
  {
    "id": "inf04-88",
    "kat": "bhp",
    "tresc": "Jakie środowisko deweloperskie jest powszechnie wykorzystywane do produkcji aplikacji webowych w języku Java?",
    "odpowiedzi": [
      "Eclipse",
      "PyCharm",
      "Android Studio",
      "XCode"
    ],
    "poprawna": 0,
    "wyjasnienie": "Eclipse to jedno z najpopularniejszych środowisk programistycznych (IDE) wykorzystywanych do tworzenia aplikacji webowych w języku Java. Jest to potężne narzędzie, które wspiera zarówno tworzenie aplikacji desktopowych, jak i rozbudowanych systemów backendowych. Eclipse oferuje wiele wtyczek i rozszerzeń umożliwiających integrację z narzędziami do zarządzania bazami danych, serwerami aplikacji oraz systemami kontroli wersji. Dzięki temu programiści mogą efektywnie budować i testować aplikacje webowe napisane w Javie."
  },
  {
    "id": "inf04-89",
    "kat": "cpp",
    "tresc": "Metoda przeszukiwania w uporządkowanych tablicach, która polega na podzieleniu tablicy na kilka części i wykonywaniu wyszukiwania liniowego tylko w tej części, gdzie może znajdować się poszukiwany element, w języku angielskim jest określana jako",
    "odpowiedzi": [
      "Jump search",
      "Exponential search",
      "Binary search",
      "Ternary search"
    ],
    "poprawna": 0,
    "wyjasnienie": "Jump search to faktycznie ta metoda, która polega na przeszukiwaniu uporządkowanej tablicy przez podział jej na bloki o określonej długości (zazwyczaj o rozmiarze pierwiastka kwadratowego z n, gdzie n to liczba elementów w tablicy). Najpierw skaczemy po tych blokach, żeby szybko ograniczyć obszar poszukiwań, a potem wykonujemy liniowe przeszukiwanie już tylko w wybranym przedziale. To sprawia, że jump search jest czymś pomiędzy wyszukiwaniem liniowym a binarnym - daje przyzwoity kompromis między prostotą a wydajnością, szczególnie gdy dostęp do pamięci jest kosztowny albo tablica jest zbyt duża, by od razu dzielić ją na pół jak w binary search. W praktyce jump search czasem się wykorzystuje tam, gdzie dane są przechowywane na przykład na dyskach magnetycznych czy SSD, a koszt losowego odczytu jest znacznie wyższy od odczytu sekwencyjnego. To jest też niezła opcja, gdy masz narzucone ograniczenia na algorytmy lub nie możesz sobie pozwolić na pełne binarne wyszukiwanie z różnych powodów technicznych. Warto też zauważyć, że jump search dobrze ilustruje ogólną ideę ograniczania przestrzeni poszukiwań bez konieczności przechodzenia przez wszystkie elementy - czyli bardzo praktyczne podejście, które daje się rozwinąć w innych algorytmach. Szczerze? Moim zdaniem, każdy, kto myśli o optymalizacji prostych operacji na dużych zbiorach danych, powinien przynajmniej raz przetestować jump search na własnych danych - efekty bywają zaskakująco dobre, zwłaszcza przy większych strukturach."
  },
  {
    "id": "inf04-90",
    "kat": "mobile",
    "tresc": "Która z poniższych technologii służy do tworzenia aplikacji mobilnych za pomocą języków webowych?",
    "odpowiedzi": [
      "React Native",
      "Spring Boot",
      "Django",
      "ASP.NET Core"
    ],
    "poprawna": 0,
    "wyjasnienie": "React Native to popularna technologia opracowana przez Facebook, która umożliwia tworzenie aplikacji mobilnych z wykorzystaniem języków webowych, takich jak JavaScript oraz biblioteki React. React Native umożliwia programistom pisanie kodu raz i uruchamianie go na różnych platformach mobilnych, w tym iOS i Android, co znacząco przyspiesza proces developmentu. Dzięki temu, aplikacje stworzone w React Native zyskują natywną wydajność oraz dostęp do natywnych komponentów, co jest kluczowe dla uzyskania dobrego doświadczenia użytkownika. Przykłady zastosowania React Native obejmują znane aplikacje, takie jak Facebook, Instagram czy Skype, które wykorzystują tę technologię, aby szybko wprowadzać zmiany i aktualizacje. W branży uznaje się, że stosowanie React Native przyczynia się do oszczędności czasu i zasobów, a także wspiera dobre praktyki związane z wielokrotnym użyciem kodu. Warto również zauważyć, że React Native wspiera hot reloading, co pozwala programistom na bieżąco obserwować zmiany w kodzie bez potrzeby ponownego uruchamiania aplikacji."
  },
  {
    "id": "inf04-91",
    "kat": "testy",
    "tresc": "Zaprezentowany wykres ilustruje wyniki przeprowadzonych testów",
    "odpowiedzi": [
      "wydajności",
      "użyteczności",
      "funkcjonalności",
      "ochrony"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wykres przedstawia czasy odpowiedzi strony internetowej co jest kluczowe w kontekście testów wydajnościowych. Testy wydajnościowe mają na celu zmierzenie jak system radzi sobie pod określonym obciążeniem i jak szybko potrafi odpowiedzieć na zapytania użytkowników. Tego typu analiza pomaga zidentyfikować potencjalne wąskie gardła w infrastrukturze IT. Przykładowo jeżeli czasy odpowiedzi DNS lub połączenia są zbyt długie może to wskazywać na potrzebę optymalizacji serwerów DNS lub infrastruktury sieciowej. Testy te są nieodłącznym elementem zapewnienia jakości oprogramowania a ich prawidłowe wykonanie wpływa na doświadczenia użytkowników końcowych. Dobra praktyka w branży IT zakłada regularne przeprowadzanie testów wydajnościowych w celu monitorowania stabilności systemu w warunkach zbliżonych do rzeczywistych. Warto również zauważyć że narzędzia takie jak JMeter czy LoadRunner są powszechnie używane do przeprowadzania takich testów co umożliwia symulację różnorodnych scenariuszy obciążenia i analizę wyników w czasie rzeczywistym.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53888.jpg"
    }
  },
  {
    "id": "inf04-92",
    "kat": "bhp",
    "tresc": "Jakie środowisko jest natywne do tworzenia aplikacji desktopowych w języku C#?",
    "odpowiedzi": [
      "MS Visual Studio",
      "Eclipse",
      "NetBeans",
      "PyCharm"
    ],
    "poprawna": 0,
    "wyjasnienie": "MS Visual Studio to zdecydowanie najczęściej wykorzystywane środowisko do tworzenia aplikacji desktopowych w języku C#. Moim zdaniem, trudno znaleźć lepsze narzędzie, jeśli chodzi o wsparcie dla Windows Forms, WPF czy nawet najnowszego .NET MAUI. Visual Studio zapewnia nie tylko bardzo wygodny edytor kodu, ale też bogaty zestaw narzędzi do projektowania interfejsów, debugowania i testowania aplikacji. To właśnie tutaj Microsoft wdraża wszystkie najnowsze funkcje związane z platformą .NET - co daje przewagę pod kątem zgodności i stabilności projektu. Z własnego doświadczenia mogę powiedzieć, że Visual Studio pozwala szybko budować nawet bardziej zaawansowane aplikacje desktopowe, korzystając z gotowych szablonów oraz podpowiedzi, które realnie ułatwiają życie programistom. Warto też dodać, że VS współpracuje z NuGetem, więc bez problemu można doinstalować popularne biblioteki czy frameworki. Profesjonaliści z branży zalecają właśnie to IDE, bo gwarantuje najlepszą integrację z narzędziami Microsoftu, jak choćby SQL Server czy Azure. W pracy zespołowej funkcje kontroli wersji (np. Git) też są dobrze wbudowane. Dzięki temu środowisku można dość szybko przejść od pomysłu do działającej aplikacji gotowej do wdrożenia na Windows. Nie ma się co oszukiwać - Visual Studio to po prostu standard dla .NET i C#."
  },
  {
    "id": "inf04-93",
    "kat": "sql",
    "tresc": "Jakie składniki są kluczowe w dynamicznym formularzu logowania?",
    "odpowiedzi": [
      "Pola tekstowe do wprowadzania danych użytkownika",
      "Nagłówek HTTP",
      "Plik graficzny",
      "Tabela w bazie danych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pola tekstowe do wprowadzania danych użytkownika są kluczowym elementem dynamicznego formularza logowania. Umożliwiają one użytkownikowi wprowadzenie informacji, takich jak nazwa użytkownika i hasło, co jest niezbędne do uwierzytelnienia w systemie. Formularze HTML wykorzystują tagi do tworzenia pól tekstowych, a ich interakcja z użytkownikiem może być wspierana przez JavaScript lub inne technologie frontendowe, które walidują dane i zapewniają bezpieczeństwo procesu logowania. Pola tekstowe mogą być wzbogacone o atrybuty, takie jak 'required', 'pattern' czy 'type', które dodatkowo zabezpieczają formularz i ułatwiają użytkownikowi poprawne wypełnienie danych."
  },
  {
    "id": "inf04-94",
    "kat": "oop",
    "tresc": "Czym jest klasa w programowaniu obiektowym?",
    "odpowiedzi": [
      "typ danych",
      "wskaźnik",
      "instrukcja",
      "zmienna"
    ],
    "poprawna": 0,
    "wyjasnienie": "Klasa w programowaniu obiektowym to w praktyce taki szablon, według którego tworzymy konkretne obiekty. To coś jak przepis, dzięki któremu programista może zdefiniować własny, złożony typ danych, opisujący realny byt czy problem. Klasa określa, jakie dane (pola, właściwości) oraz zachowania (metody, funkcje) mają mieć obiekty, które potem powstaną na jej podstawie. Programując w językach takich jak Java, C++ czy Python, właśnie klasy pozwalają nam zamknąć logikę i dane w jednym opakowaniu - to jest jeden z filarów OOP (programowania obiektowego). Moim zdaniem nie da się robić sensownych, skalowalnych projektów bez klas, bo to one pozwalają sensownie ogarnąć złożoność. Przykład? W aplikacji bankowej klasa KontoBankowe może mieć pola typu saldo, numer konta i metody do przelewów. Każde nowe konto to osobny obiekt tego typu, ale wszystkie zachowują się spójnie. Warto przy tym pamiętać, że dobra praktyka nakazuje projektować klasy tak, żeby były jak najbardziej uniwersalne, czyli zgodnie z zasadą DRY (Don’t Repeat Yourself) i SOLID. Często spotykam się z opinią, że klasa to „sztywny typ danych”, ale to nieprawda - dzięki dziedziczeniu czy polimorfizmowi można je elastycznie rozszerzać. Podsumowując, klasa to własny, często złożony typ danych stworzony specjalnie pod potrzeby danej aplikacji - i właśnie za to tak się je ceni."
  },
  {
    "id": "inf04-95",
    "kat": "cpp",
    "tresc": "Co zostanie wyświetlone w konsoli po wykonaniu poniższego kodu? let arr = [1,2,3,4,5];let result =arr.filter(num =>num %2 ===0);console.log(result);",
    "odpowiedzi": [
      "[2, 4]",
      "2,4",
      "[1, 3, 5]",
      "[1, 2, 3, 4, 5]"
    ],
    "poprawna": 0,
    "wyjasnienie": "Funkcja filter zwraca tylko elementy spełniające warunek num modulo 2 równe 0, czyli liczby parzyste z tablicy, co daje w wyniku tablicę [2, 4]."
  },
  {
    "id": "inf04-96",
    "kat": "sql",
    "tresc": "Do form komunikacji werbalnej zalicza się",
    "odpowiedzi": [
      "mówienie",
      "wyraz twarzy",
      "gestykulacja",
      "pozycja ciała"
    ],
    "poprawna": 0,
    "wyjasnienie": "Mówienie to podstawowa forma komunikacji werbalnej - bez tego ciężko byłoby przekazać bardziej złożone treści, polecenia czy po prostu podzielić się informacjami w jasny i jednoznaczny sposób. Właśnie dlatego w większości branż technicznych, niezależnie czy rozmawiamy o pracy na budowie, czy w biurze projektowym, umiejętność jasnego i zrozumiałego mówienia jest często kluczowa. W praktyce komunikacja werbalna opiera się na słowach, które przekazujemy ustnie. Moim zdaniem najważniejsze jest to, że pozwala uniknąć nieporozumień i usprawnia współpracę w zespole - szczególnie gdy pracujemy przy dużych projektach, gdzie każdy detal ma znaczenie. W codziennych sytuacjach, takich jak prowadzenie spotkań, omawianie problemów technicznych czy instruowanie nowych pracowników, mówienie okazuje się nieocenione. Dodatkowo, standardy komunikacji interpersonalnej podkreślają, że skuteczny przekaz werbalny wymaga nie tylko odpowiedniego doboru słów, ale też umiejętności dostosowania tonu głosu i tempa mówienia do sytuacji. Warto też pamiętać, że mowa ludzka jest najdokładniejszym narzędziem do przekazywania informacji, bo daje możliwość dopytania, wyjaśnienia i natychmiastowej korekty, czego raczej nie da się osiągnąć tylko poprzez gesty czy mimikę. Z mojego doświadczenia wynika, że inwestowanie w rozwój umiejętności werbalnych zwraca się bardzo szybko w pracy technika czy specjalisty."
  },
  {
    "id": "inf04-97",
    "kat": "projekt",
    "tresc": "Pierwszym krokiem w procesie tworzenia aplikacji jest",
    "odpowiedzi": [
      "analiza wymagań klienta",
      "wybór zestawu typów i zmiennych dla aplikacji",
      "stworzenie przypadków testowych",
      "opracowanie architektury systemu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Analiza wymagań klienta to taki trochę fundament całego procesu tworzenia aplikacji. Bez niej ciężko ruszyć dalej, bo nie wiadomo, co właściwie trzeba zbudować i jakie cele ma spełniać projekt. Z mojego doświadczenia wynika, że rozmowy z klientem potrafią odkryć wiele niewypowiedzianych oczekiwań - czasem nawet takie, o których sam klient nie pomyślał, ale są kluczowe dla sukcesu produktu. Bez szczegółowego zrozumienia, czego dokładnie potrzebuje użytkownik końcowy, łatwo wpaść w pułapkę budowania funkcjonalności na ślepo lub tworzenia rozwiązań, które nikomu się nie przydadzą. W branży IT mówi się, że im lepsza analiza na starcie, tym mniej poprawek i niespodzianek później w trakcie realizacji. Standardy takie jak IEEE 830 czy metodyki typu Agile i Scrum mocno podkreślają rolę rozmów z klientem oraz dokumentowania wymagań, zanim przejdzie się dalej. Praktycznie każda większa firma najpierw zbiera wymagania - czy to poprzez warsztaty, wywiady, czy analizę procesów biznesowych. Takie podejście pozwala lepiej zaplanować zakres projektu, oszacować koszty i ustalić priorytety. Bez tego nawet najlepsza architektura czy testy nie uratują projektu przed nieporozumieniami i opóźnieniami."
  },
  {
    "id": "inf04-98",
    "kat": "cpp",
    "tresc": "Po uruchomieniu poniższego kodu w języku C++ na konsoli zobaczymy następujący tekst:",
    "odpowiedzi": [
      "Wynik dodawania: 5 + 5.12 = 10.123450",
      "\"%s dodawania: %d + %.2f=%f\", \"Wynik\", a, b, w",
      "dodawania: 5+5.12345=10.123450 Wynik",
      "\"%s dodawania: %d + %.2f = %f\", \"Wynik\", 5, 5.12345, 10.123450"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zmienna a jest typu int, a b typu float, więc suma a+b jest liczbą zmiennoprzecinkową zapisaną w w; %d wypisuje 5, %.2f zaokrągla 5.12345 do dwóch miejsc jako 5.12, a %f domyślnie wypisuje sumę z sześcioma miejscami po przecinku jako 10.123450.",
    "trescHtml": "Po uruchomieniu poniższego kodu w języku C++ na konsoli zobaczymy następujący tekst:<pre>#include &lt;stdio.h&gt;\nint main() {\n    int a = 5;\n    float b = 5.12345;\n    double w;\n    w = a + b;\n    printf(&quot;%s dodawania: %d + %.2f = %f&quot;, &quot;Wynik&quot;, a, b, w);\n    return 0;\n}</pre>"
  },
  {
    "id": "inf04-99",
    "kat": "sql",
    "tresc": "Co będzie wynikiem działania poniższego kodu SQL?",
    "odpowiedzi": [
      "Liczba pracowników z pensją powyżej średniej",
      "Liczba pracowników z najwyższą pensją",
      "Błąd składni SQL",
      "Średnia pensja wszystkich pracowników"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź, że wynik działania zapytania SQL to liczba pracowników z pensją powyżej średniej, jest całkowicie poprawna. Zapytanie to korzysta z funkcji agregującej COUNT(*), która zlicza liczbę rekordów spełniających określony warunek. W tym przypadku warunkiem jest, że pensja pracownika jest większa od średniej pensji wszystkich pracowników, którą obliczamy za pomocą wewnętrznego zapytania (subquery). Tego rodzaju operacje są powszechnie stosowane w analizie danych w bazach danych, gdzie często musimy wykonać porównania względem wartości agregatów, takich jak średnia, mediana czy suma. Przykładowo, w analizie wynagrodzeń w danej firmie, można użyć podobnych zapytań do oceny, jaki odsetek pracowników jest wynagradzanych powyżej średniej, co może być istotne z punktu widzenia polityki płacowej oraz budżetowania. Pamiętaj, że dobre praktyki w pracy z bazami danych obejmują optymalizację zapytań oraz unikanie niepotrzebnych obliczeń, co może wpłynąć na wydajność systemu.",
    "trescHtml": "Co będzie wynikiem działania poniższego kodu SQL? <pre>SELECT COUNT(*)\nFROM employees\nWHERE salary &gt; (SELECT AVG(salary) FROM employees);</pre>"
  },
  {
    "id": "inf04-100",
    "kat": "oop",
    "tresc": "Co to jest klasa abstrakcyjna?",
    "odpowiedzi": [
      "Klasa, która może być dziedziczona, ale nie można jej instancjonować",
      "Klasa, która nie może posiadać żadnych metod",
      "Klasa, która może zawierać zarówno metody zdefiniowane, jak i niezdefiniowane (czysto wirtualne)",
      "Klasa, która zawsze dziedziczy z klasy bazowej"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź „Klasa, która może być dziedziczona, ale nie można jej instancjonować” jest poprawna, ponieważ najtrafniej oddaje istotę klasy abstrakcyjnej w programowaniu obiektowym. Klasa abstrakcyjna służy jako wzorzec lub szablon dla klas pochodnych, określając wspólne cechy i zachowania, które powinny zostać zaimplementowane w klasach dziedziczących. Nie tworzy się z niej bezpośrednio obiektów, ponieważ sama w sobie nie reprezentuje kompletnego bytu, lecz raczej koncepcję lub ogólny typ. Dzięki temu mechanizmowi programista może narzucić strukturę kodu, zwiększyć jego czytelność oraz ułatwić dalsze rozszerzanie aplikacji. Takie podejście sprzyja stosowaniu zasad programowania obiektowego, takich jak dziedziczenie i polimorfizm, a także pomaga w tworzeniu bardziej uporządkowanych i łatwiejszych w utrzymaniu projektów."
  },
  {
    "id": "inf04-101",
    "kat": "sprzet",
    "tresc": "Która z wymienionych metod może pomóc w walce z uzależnieniem od internetu?",
    "odpowiedzi": [
      "Wprowadzenie systematycznych przerw od używania urządzeń cyfrowych",
      "Zainstalowanie większej ilości aplikacji rozrywkowych",
      "Zwiększenie czasu spędzanego na mediach społecznościowych",
      "Używanie komputera jedynie w nocy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wprowadzenie systematycznych przerw od używania urządzeń cyfrowych to bardzo skuteczna metoda radzenia sobie z uzależnieniem od internetu. Rekomendują ją zarówno psychologowie, jak i specjaliści zajmujący się zdrowiem cyfrowym. W praktyce chodzi o to, żeby regularnie robić świadome przerwy od ekranu - na przykład ustawiając sobie limity czasowe, korzystając z aplikacji blokujących dostęp do określonych stron czy ustalając z góry pory dnia bez używania urządzeń elektronicznych. Takie działania mają mocno pozytywny wpływ na samodyscyplinę i pomagają odzyskać równowagę między życiem offline a online. Zresztą, nawet w poradnikach branżowych dla informatyków czy programistów można znaleźć zalecenia dotyczące odpoczynku od komputera, bo to poprawia koncentrację oraz ogólne samopoczucie. Moim zdaniem, warto przetestować różne sposoby tych przerw - czasem wystarczy wyjść na spacer, zrobić coś rękami albo po prostu porozmawiać z kimś na żywo. Regularność w tych czynnościach naprawdę robi różnicę. A co ciekawe, technika Pomodoro, znana z produktywności, świetnie sprawdza się także tutaj - 25 minut pracy, potem 5 minut przerwy bez żadnych ekranów. Z mojego doświadczenia, takie przerwy pomagają nie tylko ograniczyć korzystanie z internetu, ale też zadbać o swój wzrok i kręgosłup, co jest ważne zwłaszcza dla osób pracujących przy komputerze."
  },
  {
    "id": "inf04-102",
    "kat": "cpp",
    "tresc": "Który z poniższych elementów jest częścią architektury PWA (Progressive Web App)?",
    "odpowiedzi": [
      "Service Worker",
      "Virtual Machine",
      "DOM Renderer",
      "Media Encoder"
    ],
    "poprawna": 0,
    "wyjasnienie": "Service Worker to kluczowy element architektury Progressive Web App (PWA), który umożliwia działania offline, zarządzanie pamięcią podręczną oraz lepsze doświadczenie użytkownika. Działa on jako pośrednik między aplikacją a serwerem, co pozwala na interceptowanie zapytań sieciowych i dostarczanie zasobów z pamięci podręcznej, gdy sieć jest niedostępna. Dzięki temu użytkownicy mogą korzystać z aplikacji nawet w trybie offline. Service Workers są również odpowiedzialne za powiadomienia push, co zwiększa interaktywność aplikacji. W praktyce oznacza to, że można zbudować aplikację, która działa płynnie na różnych platformach (desktop, mobilne), zachowując przy tym szybkość i responsywność. Warto zaznaczyć, że Service Workers muszą być zarejestrowane na stronie obsługiwanej przez HTTPS, co jest jednym z wymogów bezpieczeństwa. Stosowanie Service Workerów jest zgodne z najlepszymi praktykami branżowymi, a ich implementacja znacząco podnosi jakość i użyteczność aplikacji webowych."
  },
  {
    "id": "inf04-103",
    "kat": "web",
    "tresc": "Która z poniższych metod HTTP służy do aktualizacji zasobu?",
    "odpowiedzi": [
      "PUT",
      "DELETE",
      "GET",
      "POST"
    ],
    "poprawna": 0,
    "wyjasnienie": "Metoda HTTP PUT jest używana do aktualizacji zasobów na serwerze. Zgodnie z zasadami protokołu HTTP, PUT wysyła zaktualizowane dane do określonego zasobu, co pozwala na jego modyfikację lub utworzenie nowego, jeśli zasób nie istnieje. Przykładem zastosowania PUT może być aktualizacja informacji o użytkowniku w systemie, gdzie wysyłane są dane użytkownika w formacie JSON do odpowiedniego endpointu API, przykładowo: PUT /api/users/123 z danymi {\"name\": \"Jan\", \"email\": \"jan@example.com\"}. W praktyce, korzystanie z metody PUT jest zgodne z zasadami RESTful API, które zaleca używanie tej metody do operacji aktualizacji. PUT jest idempotentne, co oznacza, że niezależnie od liczby razy, jakie zostanie wykonane, wynik operacji pozostaje taki sam. To różni się od POST, które służy do tworzenia nowych zasobów. Zrozumienie zastosowania metod HTTP jest kluczowe w projektowaniu i implementacji efektywnych interfejsów API."
  },
  {
    "id": "inf04-104",
    "kat": "cpp",
    "tresc": "W jaki sposób określa się wypadek związany z pracą?",
    "odpowiedzi": [
      "Nagłe zdarzenie związane z pracą, powodujące uraz lub śmierć",
      "Każdy incydent wynikający z działania osób trzecich",
      "Każde zdarzenie, które prowadzi do opóźnienia w wykonaniu obowiązków",
      "Każde zdarzenie, które wymaga interwencji technicznej w miejscu zatrudnienia"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wypadek przy pracy to nagłe zdarzenie związane z wykonywaną pracą, które powoduje uraz lub śmierć pracownika. Wypadki te mogą być wynikiem zaniedbań, nieprzestrzegania zasad BHP lub nieodpowiedniego zabezpieczenia stanowiska pracy. Przykładami wypadków przy pracy są upadki z wysokości, porażenia prądem, oparzenia chemiczne lub uszkodzenia ciała przez maszyny. Pracodawca jest zobowiązany do zgłaszania każdego wypadku przy pracy, prowadzenia dochodzenia w celu ustalenia przyczyn i wdrażania działań zapobiegających powtórzeniu się podobnych sytuacji. Wypadki przy pracy są jedną z głównych przyczyn absencji oraz roszczeń pracowniczych, dlatego prewencja i edukacja w zakresie BHP są niezwykle istotne."
  },
  {
    "id": "inf04-105",
    "kat": "mobile",
    "tresc": "Którego nagłówka używamy w C++ do obsługi plików?",
    "odpowiedzi": [
      "<fstream>",
      "<fileio.h>",
      "<stdio.h>",
      "<iostream>"
    ],
    "poprawna": 0,
    "wyjasnienie": "Nagłówek fstream udostępnia w C++ klasy ifstream, ofstream i fstream służące odpowiednio do odczytu, zapisu i jednoczesnej obsługi plików."
  },
  {
    "id": "inf04-106",
    "kat": "cpp",
    "tresc": "Na zaprezentowanych ilustracjach znajduje się okno aplikacji w wersji początkowej oraz po wprowadzeniu danych. Przyjmując, że pole \"Dostępne środki\" służy do wprowadzania wartości typu rzeczywistego, wskaż elementy struktury, które najlepiej odpowiadają tym danym?",
    "odpowiedzi": [
      "Kod 2",
      "Kod 1",
      "Kod 3",
      "Kod 4"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dla pola 'Dostępne środki', które powinno przechowywać wartości rzeczywiste, odpowiednią strukturą jest ta zawierająca typ danych float lub double. Są to typy zmiennoprzecinkowe umożliwiające przechowywanie liczb z częścią ułamkową, co jest kluczowe przy operacjach finansowych i precyzyjnych obliczeniach. Wybór odpowiedniej struktury danych gwarantuje dokładność i minimalizuje ryzyko błędów związanych z zaokrągleniami.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53839.jpg"
    }
  },
  {
    "id": "inf04-107",
    "kat": "projekt",
    "tresc": "Który z wymienionych składników charakteryzuje się typowym wystąpieniem w diagramie Gantta?",
    "odpowiedzi": [
      "Oś czasu oraz przedziały czasowe dla zadań",
      "Wykaz błędów w projekcie",
      "Model relacji pomiędzy tabelami w bazie danych",
      "Wykaz użytkowników w systemie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Diagram Gantta zawiera oś czasu i zakresy czasowe dla zadań, co pozwala na wizualizację całego harmonogramu projektu. Każde zadanie jest reprezentowane jako pasek na wykresie, którego długość odzwierciedla czas trwania zadania. Diagram ten jest szczególnie pomocny w zarządzaniu złożonymi projektami, gdzie istnieje wiele współzależnych zadań. Dzięki diagramowi Gantta można łatwo określić, które zadania są krytyczne dla terminowego zakończenia projektu oraz jakie są dostępne bufory czasowe. Jest to jedno z najczęściej używanych narzędzi w zarządzaniu projektami."
  },
  {
    "id": "inf04-108",
    "kat": "testy",
    "tresc": "Jakie jest wyjście działania kompilatora?",
    "odpowiedzi": [
      "Plik maszynowy gotowy do uruchomienia",
      "Kolekcja instrukcji w języku pośrednim",
      "Plik źródłowy w języku o wyższym poziomie",
      "Zestaw błędów występujących w kodzie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Plik maszynowy gotowy do uruchomienia jest wynikiem działania kompilatora. Po przekształceniu kodu źródłowego na język maszynowy tworzony jest plik binarny, który może być uruchomiony na komputerze bez konieczności ponownej kompilacji. Pliki te są szybkie i efektywne, ponieważ kod został wcześniej zoptymalizowany i przetworzony na instrukcje rozumiane przez procesor. Przykłady takich plików to .exe w systemie Windows lub pliki binarne w systemach Linux. Plik maszynowy to ostateczna forma programu, gotowa do dystrybucji i użytkowania."
  },
  {
    "id": "inf04-109",
    "kat": "oop",
    "tresc": "Który z komponentów interfejsu użytkownika umożliwia użytkownikowi wprowadzanie danych tekstowych?",
    "odpowiedzi": [
      "Pole tekstowe",
      "Dialog wyboru pliku",
      "Przycisk",
      "Pasek narzędziowy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pole tekstowe to element interfejsu użytkownika, który pozwala użytkownikowi na wprowadzanie danych tekstowych. Jest to jeden z najczęściej używanych komponentów UI w aplikacjach desktopowych, mobilnych i webowych. Pole tekstowe umożliwia wprowadzanie haseł, adresów e-mail, wiadomości i innych danych. W nowoczesnych aplikacjach często zawiera walidację, która sprawdza poprawność wpisywanych danych w czasie rzeczywistym. Dzięki swojej elastyczności, pola tekstowe mogą być wykorzystywane w różnorodnych formularzach, ankietach i systemach rejestracji użytkowników, co czyni je nieodzownym elementem aplikacji o dowolnym przeznaczeniu."
  },
  {
    "id": "inf04-110",
    "kat": "cpp",
    "tresc": "Dlaczego w wyniku działania tego kodu w języku C++ na ekranie pojawiła się wartość 0 zamiast 50?",
    "odpowiedzi": [
      "Argument funkcji został przekazany przez wartość, a nie przez referencję.",
      "Funkcja zwraca wartość, chociaż nie powinna jej zwracać.",
      "Niepoprawnie zdefiniowano działanie wewnątrz funkcji.",
      "Zmienna x powinna być inicjowana wartością równą 1, a nie 0."
    ],
    "poprawna": 0,
    "wyjasnienie": "W C++ funkcje standardowo dostają argumenty przez wartość, co znaczy, że dostają kopię tego, co do nich wysyłamy. W tym kodzie, jak widzisz, zmienna x idzie do funkcji oblicz jako kopia. To sprawia, że jakiekolwiek zmiany w x w tej funkcji nie mają wpływu na x w funkcji main. Dlatego po wywołaniu oblicz(x) wartość x w main zostaje taka sama. Jeśli chcesz, żeby zmiany wewnątrz funkcji były widoczne w funkcji, która ją wywołuje, to musisz użyć przekazywania przez referencję. Robisz to, dodając & w deklaracji parametru funkcji, czyli robisz to tak: void oblicz(int &x). Przekazywanie przez referencję to dobra praktyka, gdy chcesz, aby funkcja mogła zmieniać wartość argumentu. A dodatkowo jest to efektywniejsze, bo unikasz kopiowania danych, co bywa kosztowne, szczególnie przy dużych strukturach danych.",
    "trescHtml": "Dlaczego w wyniku działania tego kodu w języku C++ na ekranie pojawiła się wartość 0 zamiast 50? <br><br> <pre>\nint oblicz(int x)  {\n    int i = 50;\n    x = x + i;\n    return i;\n}\n\nint main()  {\n    int x = 0;\n    int wynik = oblicz(x);\n    std::cout &lt;&lt; x;\n}\r</pre>"
  },
  {
    "id": "inf04-111",
    "kat": "oop",
    "tresc": "Co oznacza termin 'polimorfizm' w programowaniu obiektowym?",
    "odpowiedzi": [
      "Zdolność do przyjmowania wielu form przez obiekt",
      "Dziedziczenie metod z klasy bazowej",
      "Ograniczenie do jednej formy dla obiektu",
      "Ustanowienie tylko jednego typu dla klasy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Polimorfizm to jedno z fundamentalnych pojęć w programowaniu obiektowym, które pozwala na tworzenie elastycznych i skalowalnych aplikacji. Dzięki polimorfizmowi możemy pisać kod, który operuje na obiektach, nie znając ich dokładnego typu w momencie kompilacji. To bardzo przydatne, gdy mamy do czynienia z hierarchią klas, gdzie różne klasy dziedziczą po jednej bazowej. Praktycznym przykładem może być system, w którym mamy klasę bazową 'Zwierzę' i klasy pochodne, takie jak 'Pies' i 'Kot'. Dzięki polimorfizmowi możemy stworzyć funkcję, która przyjmuje parametr typu 'Zwierzę', a następnie wywołuje metodę, która jest specyficzna dla danej klasy pochodnej. To umożliwia nam pisanie bardziej ogólnego i mniej związanego z konkretnymi typami kodu. Polimorfizm pozwala również na wdrażanie wzorców projektowych, takich jak strategia czy fabryka, które zwiększają modularność i reużywalność kodu. Korzystanie z polimorfizmu jest zgodne z zasadami SOLID, szczególnie zasadą podstawienia Liskov, która mówi, że obiekty klasy bazowej mogą być zastępowane obiektami klasy pochodnej bez wpływu na poprawność działania programu."
  },
  {
    "id": "inf04-112",
    "kat": "algo",
    "tresc": "Który algorytm sortowania opiera się na metodzie \"dziel i zwyciężaj\"?",
    "odpowiedzi": [
      "Sortowanie szybkie (QuickSort)",
      "Sortowanie przez wybór",
      "Sortowanie bąbelkowe",
      "Sortowanie przez wstawianie"
    ],
    "poprawna": 0,
    "wyjasnienie": "QuickSort to algorytm sortowania wykorzystujący podejście 'dziel i zwyciężaj', co oznacza, że dzieli tablicę na mniejsze części wokół elementu zwanego pivotem, a następnie rekurencyjnie sortuje każdą z tych części. Ta strategia pozwala na efektywne sortowanie dużych zbiorów danych w czasie O(n log n) w większości przypadków. Dziel i zwyciężaj to potężne narzędzie algorytmiczne, które znajduje zastosowanie w wielu innych algorytmach, takich jak Merge Sort i algorytmy wyszukiwania binarnego. QuickSort jest często używany w aplikacjach wymagających szybkiego przetwarzania dużych ilości danych."
  },
  {
    "id": "inf04-113",
    "kat": "web",
    "tresc": "Jakie jest główne zadanie portali społecznościowych?",
    "odpowiedzi": [
      "Udostępnianie informacji i interakcja między użytkownikami",
      "Tworzenie kopii zapasowych plików",
      "Zarządzanie handlem produktami i usługami",
      "Analiza rezultatów działalności gospodarczej"
    ],
    "poprawna": 0,
    "wyjasnienie": "Główna funkcja portali społecznościowych polega na umożliwieniu użytkownikom tworzenia, udostępniania oraz wymiany treści, a także komunikacji w czasie rzeczywistym. Portale takie jak Facebook, Twitter czy Instagram pozwalają na interakcję poprzez posty, komentarze, polubienia oraz wiadomości prywatne. Użytkownicy mogą dzielić się zdjęciami, filmami, artykułami lub osobistymi przemyśleniami, co sprzyja budowaniu społeczności i nawiązywaniu relacji. Funkcjonalności te są zgodne z najlepszymi praktykami UX/UI, które kładą nacisk na intuicyjność i łatwość obsługi. W kontekście SEO, portale społecznościowe są także ważne ze względu na możliwość generowania ruchu na zewnętrzne strony internetowe poprzez linki i udostępnienia. Przykładem może być wykorzystanie platformy Instagram do promocji produktów, gdzie użytkownicy mogą kliknąć w linki do sklepu. Takie działania zwiększają widoczność marki w Internecie oraz angażują odbiorców, co jest kluczowe dla efektywnej strategii marketingowej."
  },
  {
    "id": "inf04-114",
    "kat": "oop",
    "tresc": "Jakie znaczenie ma termin \"hierarchia dziedziczenia\" w kontekście programowania obiektowego?",
    "odpowiedzi": [
      "Układ klas w strukturę, w której klasy pochodne dziedziczą cechy od klas bazowych",
      "Układ klas, który ogranicza występowanie dziedziczenia wielokrotnego",
      "Zespół metod i pól posiadających ten sam modyfikator dostępu",
      "Zbiór klas, które nie mają wspólnych powiązań"
    ],
    "poprawna": 0,
    "wyjasnienie": "Hierarchia dziedziczenia to fundamentalna koncepcja programowania obiektowego, polegająca na organizacji klas w strukturę, w której klasy pochodne dziedziczą właściwości (pola i metody) od klas bazowych. Pozwala to na wielokrotne wykorzystanie kodu, co zwiększa jego modularność i zmniejsza redundancję. Klasa bazowa dostarcza ogólne cechy i metody, podczas gdy klasy pochodne rozszerzają lub modyfikują tę funkcjonalność, dostosowując ją do bardziej specyficznych wymagań. Przykładem jest klasa 'Pojazd', po której mogą dziedziczyć klasy 'Samochód' i 'Motocykl', zachowując wspólne atrybuty, takie jak 'maksymalna prędkość' czy 'masa'."
  },
  {
    "id": "inf04-115",
    "kat": "testy",
    "tresc": "Jakie narzędzie najlepiej wykorzystać do testowania API REST?",
    "odpowiedzi": [
      "Postman",
      "Selenium",
      "Git",
      "Jasmine"
    ],
    "poprawna": 0,
    "wyjasnienie": "Postman to jedno z najpopularniejszych narzędzi do testowania API REST, które oferuje wiele funkcji ułatwiających pracę z interfejsami programistycznymi. Jego intuicyjny interfejs użytkownika pozwala na łatwe wysyłanie zapytań HTTP, takich jak GET, POST, PUT, DELETE, co jest kluczowe w testowaniu API. Dzięki wsparciu dla kolekcji zapytań, użytkownicy mogą organizować i grupować swoje testy, co ułatwia zarządzanie projektem i iteracyjne testowanie. Ponadto, Postman umożliwia automatyzację testów poprzez skrypty testowe, które można uruchomić po wykonaniu zapytania, co pozwala na szybką weryfikację odpowiedzi API i ich zgodności z oczekiwaniami. Narzędzie wspiera także integracje z CI/CD, co czyni je idealnym dla zespołów pracujących w metodykach Agile. Postman jest zgodny z najlepszymi praktykami branżowymi, takimi jak RESTful API design, co czyni go niezbędnym w każdym projekcie wykorzystującym API."
  },
  {
    "id": "inf04-116",
    "kat": "web",
    "tresc": "Jaki framework jest powszechnie wykorzystywany do rozwijania aplikacji desktopowych w języku C++?",
    "odpowiedzi": [
      "Qt",
      "WPF",
      "Flutter",
      "Node.js"
    ],
    "poprawna": 0,
    "wyjasnienie": "Qt to jeden z najczęściej używanych frameworków do tworzenia aplikacji desktopowych w języku C++. Dzięki Qt programiści mogą budować aplikacje wieloplatformowe (Windows, macOS, Linux) z jednolitym interfejsem użytkownika. Qt oferuje szeroką gamę narzędzi do tworzenia graficznych interfejsów użytkownika (GUI), obsługi baz danych, aplikacji sieciowych oraz animacji. Framework ten jest ceniony za wydajność, stabilność i możliwość pisania kodu raz, a następnie kompilowania go na różne platformy. Qt umożliwia również tworzenie aplikacji mobilnych i wbudowanych, co czyni go niezwykle uniwersalnym narzędziem dla programistów C++."
  },
  {
    "id": "inf04-117",
    "kat": "cpp",
    "tresc": "Jaką wartość jest w stanie przechować tablica jednowymiarowa?",
    "odpowiedzi": [
      "Wiele wartości pod różnymi indeksami",
      "Wartość logiczną true lub false",
      "Jedną wartość",
      "Wiele wartości pod tym samym indeksem"
    ],
    "poprawna": 0,
    "wyjasnienie": "Tablica jednowymiarowa przechowuje wiele wartości pod różnymi indeksami. Każdy element tablicy jest dostępny za pomocą indeksu, co pozwala na szybkie i efektywne przechowywanie oraz przetwarzanie danych. W programowaniu tablice jednowymiarowe są podstawą do implementacji algorytmów sortowania, wyszukiwania oraz przechowywania sekwencji danych. Tego rodzaju tablice są niezwykle użyteczne w organizowaniu danych o powtarzalnej strukturze, takich jak listy imion, wyniki testów czy współrzędne."
  },
  {
    "id": "inf04-118",
    "kat": "testy",
    "tresc": "Które z poniższych nie jest frameworkiem do testowania w JavaScript?",
    "odpowiedzi": [
      "Express",
      "Jest",
      "Jasmine",
      "Mocha"
    ],
    "poprawna": 0,
    "wyjasnienie": "Express jest popularnym frameworkiem do budowania aplikacji webowych na platformie Node.js, a nie narzędziem do testowania. Jego głównym celem jest ułatwienie tworzenia serwerów HTTP oraz zarządzanie routingiem i middleware w aplikacjach. W praktyce, Express pozwala na szybkie i efektywne tworzenie API, co jest kluczowe w nowoczesnym rozwoju aplikacji. W kontekście testowania aplikacji, mogą być stosowane inne frameworki, takie jak Mocha, Jest czy Jasmine, które oferują funkcjonalności dedykowane do pisania i uruchamiania testów. Dobrą praktyką jest oddzielanie logiki testowej od logiki aplikacji, co osiąga się przy użyciu odpowiednich narzędzi, takich jak wspomniane frameworki testowe. Zrozumienie różnicy między serwerowymi frameworkami, jak Express, a frameworkami do testowania, jest istotne dla każdego programisty, aby efektywnie dobierać narzędzia do pracy."
  },
  {
    "id": "inf04-119",
    "kat": "web",
    "tresc": "Który z poniższych aspektów najlepiej definiuje działanie e-sklepu?",
    "odpowiedzi": [
      "System obsługi koszyka oraz realizacji zamówień",
      "Zarządzanie serwerem e-mail",
      "Dostęp do bazy danych klientów",
      "Mechanizm generowania grafiki 3D"
    ],
    "poprawna": 0,
    "wyjasnienie": "System zarządzania koszykiem i realizacją zamówień to kluczowy element każdej aplikacji e-commerce (sklepu internetowego). Umożliwia użytkownikom dodawanie produktów do koszyka, zarządzanie ich ilością, a następnie finalizację transakcji poprzez proces realizacji zamówienia i płatności. Tego typu funkcjonalność wymaga integracji z bazą danych oraz systemami płatności online, co zapewnia bezpieczeństwo i wygodę użytkownika. Systemy koszyków zakupowych często oferują zaawansowane funkcje, takie jak kupony rabatowe, kody promocyjne czy integracje z magazynami i systemami logistycznymi. Realizacja zamówienia obejmuje procesy takie jak autoryzacja płatności, generowanie faktur oraz śledzenie zamówień, co jest podstawą funkcjonowania nowoczesnych platform e-commerce."
  },
  {
    "id": "inf04-120",
    "kat": "oop",
    "tresc": "Na podstawie zamieszczonego fragmentu kodu można stwierdzić, że element o nazwie rysunek jest MojaKlasa obj1 =new MojaKlasa();\nobj1.rysunek();",
    "odpowiedzi": [
      "metodą w klasie",
      "obiektem",
      "polem w klasie",
      "konstruktorem"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wywołanie obj1.rysunek() na obiekcie klasy MojaKlasa oznacza wykonanie funkcji składowej tej klasy, czyli rysunek jest metodą zdefiniowaną w MojaKlasa."
  },
  {
    "id": "inf04-121",
    "kat": "cpp",
    "tresc": "Jaki będzie wynik działania poniższego kodu w języku Python?",
    "odpowiedzi": [
      "[1], [1, 2], [3], [1, 2, 4]",
      "[1], [1, 2], [3], [3, 4]",
      "[1], [2], [3], [4]",
      "[1], [2], [3], [4, 3]"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wynik działania tego kodu jest poprawny i wynika z zrozumienia, jak Python obsługuje domyślne argumenty funkcji. W momencie, gdy funkcja 'fun' jest wywoływana po raz pierwszy z argumentem 1, lista 'l' jest pusta i dodawany jest do niej element 1, co skutkuje wynikiem [1]. Przy kolejnym wywołaniu z argumentem 2, lista 'l' nie jest tworzona na nowo, a zamiast tego używane jest to samo odniesienie do istniejącej listy, co oznacza, że 2 zostaje dodane do listy, przekształcając ją w [1, 2]. W trzecim wywołaniu funkcji, przekazujemy nową, pustą listę, więc wynik to [3]. Kiedy po raz czwarty wywołujemy funkcję z argumentem 4, znowu używamy tej samej listy, do której dodano już 1 i 2, co daje nam wynik [1, 2, 4]. Kluczowe jest zrozumienie, że domyślne argumenty w Pythonie są tworzone raz, więc nie są resetowane przy kolejnych wywołaniach funkcji. Takie zarządzanie pamięcią w Pythonie jest zgodne z dobrymi praktykami programistycznymi oraz pozwala na efektywne użycie zasobów.",
    "trescHtml": "Jaki będzie wynik działania poniższego kodu w języku Python? <pre>def fun(x, l=[]):\n    l.append(x)\n    return l\n\nprint(fun(1))\nprint(fun(2))\nprint(fun(3, []))\nprint(fun(4))\r</pre>"
  },
  {
    "id": "inf04-122",
    "kat": "testy",
    "tresc": "Jakie narzędzie służy do zarządzania wersjami?",
    "odpowiedzi": [
      "Git",
      "Bugzilla",
      "Trello",
      "Jira"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dokładnie tak - Git to obecnie najpopularniejsze narzędzie do zarządzania wersjami kodu źródłowego. Wykorzystuje się go praktycznie w każdej większej firmie IT, a nawet w małych zespołach projektowych. Git pozwala śledzić wszelkie zmiany w projekcie, przywracać starsze wersje plików czy nawet łączyć pracę wielu osób nad tym samym kodem bez ryzyka konfliktów. Największą przewagą Gita nad starszymi systemami jak SVN jest rozproszony charakter - każdy programista ma lokalną kopię całej historii projektu i może pracować offline, a dopiero potem synchronizować zmiany. Z mojego doświadczenia przechodzenie na Gita wymaga chwili nauki, ale to narzędzie daje ogromną kontrolę nad kodem i bezpieczeństwo - nie ma się co bać eksperymentowania, bo zawsze można wrócić do wcześniejszej wersji. W praktyce, na przykład na Githubie czy GitLabie, Git jest podstawą do pracy zespołowej, code review i automatycznych testów. Warto też wspomnieć, że znajomość Gita jest już niemal wymaganiem na rynku pracy, nie tylko wśród programistów, ale też administratorów, testerów czy nawet projektantów dokumentacji. Generalnie, jeśli chodzi o zarządzanie wersjami - Git to złoty standard."
  },
  {
    "id": "inf04-123",
    "kat": "sql",
    "tresc": "Jakie informacje zawiera zestaw instrukcji (ISA) danego procesora?",
    "odpowiedzi": [
      "Instrukcje, które procesor jest w stanie wykonać",
      "Układ połączeń między procesorem a innymi elementami",
      "Typy danych, które są trzymane w pamięci",
      "Metodę obsługi pamięci podręcznej"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zestaw instrukcji, znany jako ISA, to taki jakby słownik poleceń, które procesor potrafi zrozumieć i wykonać. To mega ważny element w projektowaniu komputerów, bo to właśnie od niego zależy, jak dobrze i szybko działa system. Mamy różne rodzaje instrukcji, na przykład te do wykonywania działań matematycznych, logicznych, czy do przenoszenia danych. Popularne zestawy jak x86 albo ARM pokazują, jak programy rozmawiają z procesorem. Jak zrozumiesz ISA, to będzie łatwiej pisać lepszy kod i dostosowywać aplikacje do różnych architektur. No i co ważne, ISA też mówi, jak procesor interpretuje te instrukcje i zarządza danymi, co ma ogromny wpływ na to, jak wydajnie wszystko działa."
  },
  {
    "id": "inf04-124",
    "kat": "sql",
    "tresc": "Który z poniższych składników NIE jest konieczny do stworzenia klasy w C++?",
    "odpowiedzi": [
      "Definicja destruktora",
      "Zastosowanie słowa kluczowego class",
      "Deklaracja atrybutów klasy",
      "Definicja funkcji członkowskich klasy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Do utworzenia klasy w C++ nie jest wymagana definicja destruktora. Destruktor to specjalna metoda klasy, która jest wywoływana automatycznie w momencie zniszczenia obiektu, ale jego obecność jest opcjonalna. Klasy, które nie operują bezpośrednio na zasobach zewnętrznych, takich jak dynamiczna pamięć lub pliki, często nie potrzebują destruktora, ponieważ domyślny destruktor generowany przez kompilator jest wystarczający. Aby utworzyć klasę, wystarczy deklaracja pól i metod oraz użycie słowa kluczowego 'class'. To sprawia, że C++ pozwala na szybkie definiowanie prostych klas, które można później rozwijać w miarę potrzeby."
  },
  {
    "id": "inf04-125",
    "kat": "web",
    "tresc": "Jakie są typowe frameworki/biblioteki używane w aplikacjach webowych?",
    "odpowiedzi": [
      "ASP.NET Core, Django, Angular, React.js, Node.js",
      "ASP.NET Core, jQuery, Joomla!, Wordpress, Angular",
      "jquery, Joomla!, Wordpress, android Studio, Xamarin",
      "Visual Studio, Eclipse, angular, React.js, Node.js"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybrana grupa frameworków i bibliotek - ASP.NET Core, Django, Angular, React.js, Node.js - to w praktyce jedne z najbardziej rozpoznawalnych i szeroko wykorzystywanych rozwiązań w branży tworzenia aplikacji webowych. Każdy z nich pełni trochę inną rolę, co powoduje, że są stosowane na różnych warstwach aplikacji. Na przykład ASP.NET Core oraz Django to frameworki po stronie serwera, obsługujące backend, logikę biznesową i komunikację z bazą danych. Są bardzo popularne zwłaszcza tam, gdzie liczy się szybkość wdrożenia i bezpieczeństwo. Node.js również zalicza się do backendowych technologii, z tym że pozwala pisać po stronie serwera w JavaScript, co bywa ogromnym plusem, gdy zespół jest mocno frontendowy. Angular i React.js to natomiast narzędzia, które pomagają budować rozbudowane, interaktywne interfejsy użytkownika po stronie klienta. Takie podejście, gdzie backend i frontend są rozdzielone, to obecnie standard - tzw. architektura SPA (Single Page Application) albo nawet JAMstack. Warto pamiętać, że dobrym zwyczajem jest korzystać właśnie z takich nowoczesnych frameworków, bo zapewniają solidne wsparcie społeczności, regularne aktualizacje i kompatybilność z nowymi standardami webowymi. Moim zdaniem, jeżeli myśli się poważnie o pracy jako developer webowy, to znajomość przynajmniej dwóch z wymienionych narzędzi to absolutny must-have. Przy okazji - wiele firm prowadzi projekty wieloplatformowe, więc umiejętność korzystania z tych frameworków można łatwo przenieść również do świata mobilnego czy nawet IoT."
  },
  {
    "id": "inf04-126",
    "kat": "algo",
    "tresc": "Który fragment kodu ilustruje zastosowanie rekurencji?",
    "odpowiedzi": [
      "Blok 1",
      "Blok 2",
      "Blok 4",
      "Blok 3"
    ],
    "poprawna": 0,
    "wyjasnienie": "Blok 1 to typowy przykład rekurencji, czyli sytuacji, gdy funkcja wywołuje samą siebie z innym argumentem (tutaj fn(a-1)). Takie podejście pojawia się w programowaniu bardzo często, szczególnie przy rozwiązywaniu problemów, gdzie rozwiązanie można rozbić na mniejsze, podobne zadania. W Bloku 1 mamy tzw. przypadek bazowy (if(a==1) return 1), czyli moment, w którym dalsza rekurencja się zatrzymuje - bez tego każdy program rekurencyjny skończyłby się przepełnieniem stosu i błędem. Moim zdaniem, dobrze rozumiana rekurencja to jedna z podstaw algorytmiki - spotyka się ją choćby przy obliczaniu silni, ciągu Fibonacciego czy w algorytmach przeszukiwania struktur drzewiastych, np. w operacjach na drzewach binarnych. W praktyce branżowej warto wiedzieć, że rekurencja bywa bardzo elegancka i skraca kod, ale trzeba ją stosować z głową - łatwo przekroczyć limity stosu przy zbyt głębokim wywołaniu albo zapomnieć o przypadku bazowym, przez co program nie kończy działania. W standardach wielu języków (np. C, Java) rekurencja jest narzędziem jak każde inne, ale zawsze powinna być projektowana z myślą o czytelności i efektywności rozwiązania. Często spotykam się z sytuacją, gdzie początkujący próbują wszystko rozwiązywać rekurencyjnie, a to nie zawsze jest optymalne - niektóre problemy lepiej rozwiązać iteracyjnie, choćby ze względu na wydajność. W tym konkretnym kodzie zastosowanie rekurencji jest klasyczne i poprawne, więc zdecydowanie jest to dobry wzór do nauki.",
    "trescHtml": "Który fragment kodu ilustruje zastosowanie rekurencji? <br><br> <table><tr><td>Blok 1: int fn(int a) {\n  if(a==1) return 1;\n  return fn(a-1)+2;\n}</td><td>Blok 2: int fn(int a) {\n  if(a==1) return 1;\n  return (a-1)+2;\n}</td></tr><tr><td>Blok 3: int fn(int a) {\n  if(a==1) return 1;\n  return fun(a-1)+2;\n}</td><td>Blok 4: int fn(int a) {\n  if(a==1) return 1;\n  return 2;\n}</td></tr></table>"
  },
  {
    "id": "inf04-127",
    "kat": "web",
    "tresc": "Co oznacza pojęcie 'hoisting' w JavaScript?",
    "odpowiedzi": [
      "Proces podnoszenia deklaracji zmiennych i funkcji na górę zakresu",
      "Technika optymalizacji kodu przez silnik JavaScript",
      "Metoda ładowania skryptów z zewnętrznych źródeł",
      "Mechanizm zarządzania pamięcią w przeglądarce"
    ],
    "poprawna": 0,
    "wyjasnienie": "Hoisting to mechanizm w JavaScript, który polega na tym, że deklaracje zmiennych i funkcji są przenoszone na górę zakresu, w którym zostały zadeklarowane. Oznacza to, że możesz używać zmiennych i funkcji przed ich faktyczną deklaracją w kodzie. Na przykład, jeśli zadeklarujesz zmienną za pomocą 'var' lub funkcję, możesz odwołać się do niej wcześniej, a JavaScript zrozumie, o co chodzi. Przykład: jeśli napiszesz 'console.log(x); var x = 5;', to nie dostaniesz błędu, ponieważ 'x' jest hoistowane na górę, jednak jej wartość będzie 'undefined' do momentu przypisania jej wartości. Zrozumienie hoistingu jest kluczowe dla pisania poprawnego kodu w JavaScript, ponieważ może to prowadzić do zaskakujących rezultatów. Warto wiedzieć, że hoisting nie działa w ten sam sposób dla deklaracji 'let' i 'const'. Te zmienne są hoistowane, ale nie mogą być używane przed ich deklaracją, co prowadzi do błędu 'Temporal Dead Zone'. Dlatego zaleca się unikanie deklaracji zmiennych w sposób, który może prowadzić do nieporozumień, i zawsze deklarować zmienne na początku zakresu, w którym będą używane."
  },
  {
    "id": "inf04-128",
    "kat": "sprzet",
    "tresc": "Jakie kroki należy podjąć, aby skutecznie zabezpieczyć dane na komputerze?",
    "odpowiedzi": [
      "Systematycznie aktualizować oprogramowanie i wykonywać kopie zapasowe",
      "Przechowywać dane na niezabezpieczonych nośnikach przenośnych",
      "Nie używać kopii zapasowych",
      "Dzielić się hasłami do plików z współpracownikami"
    ],
    "poprawna": 0,
    "wyjasnienie": "Regularne aktualizowanie oprogramowania oraz tworzenie kopii zapasowych to kluczowe działania zapewniające bezpieczeństwo danych na komputerze. Aktualizacje łatają luki w zabezpieczeniach i eliminują błędy, które mogą zostać wykorzystane przez hakerów. Kopie zapasowe chronią dane przed utratą spowodowaną awarią sprzętu, atakiem ransomware lub przypadkowym usunięciem. Najlepszą praktyką jest przechowywanie kopii zapasowych w różnych miejscach - lokalnie i w chmurze - co dodatkowo zwiększa poziom zabezpieczenia przed nieprzewidzianymi sytuacjami."
  },
  {
    "id": "inf04-129",
    "kat": "web",
    "tresc": "Celem mechanizmu obietnic (ang. promises) w języku JavaScript jest",
    "odpowiedzi": [
      "zarządzanie funkcjonalnością związaną z kodem asynchronicznym",
      "zastąpienie mechanizmu dziedziczenia w programowaniu obiektowym",
      "ulepszenie czytelności kodu synchronicznego",
      "zarządzanie przechwytywaniem błędów aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Mechanizm obietnic (promises) w JavaScript to, moim zdaniem, jedno z najważniejszych udogodnień, które pojawiły się w języku, żeby ogarnąć cały ten chaos wokół asynchroniczności. Typowa sytuacja kiedyś wyglądała tak, że w kodzie robiło się „callback hell” - zagnieżdżone funkcje wywołujące się nawzajem, co mocno utrudniało życie. Promise pozwala na o wiele czytelniejsze i wygodniejsze zarządzanie operacjami, które kończą się „kiedyś”, np. pobieraniem danych z API, zapisem do pliku, czy czekaniem na odpowiedź użytkownika. Z mojego doświadczenia wynika, że dzięki promises jest dużo łatwiej obsłużyć zarówno sukces, jak i błędy - możesz skorzystać z then(), catch(), a nawet łańcuchować kilka asynchronicznych zadań bez gubienia się w kodzie. Szczególnie przydatne jest to w pracy z fetch(), gdzie bez promises cała obsługa sieci wyglądałaby strasznie topornie. Dodatkowo promises są w pełni zgodne ze standardem ECMAScript 2015 (ES6) i stanowią podstawę dla nowocześniejszych rozwiązań, takich jak async/await. Praktycznie każdy zawodowy frontendowiec czy backendowiec pracujący z Node.js powinien je znać, bo to już nie fanaberia, a codzienność. Dobra praktyka to właśnie korzystanie z promises tam, gdzie tylko mamy do czynienia z nieblokującymi operacjami. Takie podejście nie tylko poprawia czytelność kodu, ale znacząco ułatwia jego utrzymanie i debugowanie."
  },
  {
    "id": "inf04-130",
    "kat": "web",
    "tresc": "Która z metod zarządzania projektem jest oparta na przyrostach realizowanych w sposób iteracyjny?",
    "odpowiedzi": [
      "Metodyki zwinne (Agile)",
      "Model spiralny",
      "Model prototypowy",
      "Model wodospadowy (waterfall)"
    ],
    "poprawna": 0,
    "wyjasnienie": "Metodyki zwinne, czyli Agile, są naprawdę ciekawe, bo stawiają na iteracyjne podejście. To znaczy, że po trochu, krok po kroku realizujemy projekt, a każda iteracja dostarcza nam kawałek działającego produktu. Dzięki temu możemy łatwo dostosować się do zmieniających się wymagań klienta. W moim doświadczeniu, to świetny sposób na rozwijanie aplikacji, bo pozwala nam regularnie testować i wprowadzać zmiany. W Agile najważniejsza jest współpraca z klientem i szybkie dostarczanie wartości, co czyni ten model bardzo efektywnym, zwłaszcza w szybko zmieniających się warunkach."
  },
  {
    "id": "inf04-131",
    "kat": "mobile",
    "tresc": "W jaki sposób można zmniejszyć liczbę danych zbieranych przez aplikacje mobilne?",
    "odpowiedzi": [
      "Weryfikować i regulować uprawnienia aplikacji w ustawieniach",
      "Używać aplikacji bez sprawdzania ich źródła",
      "Nie blokować aplikacjom dostępu do lokalizacji oraz kontaktów",
      "Udostępniać aplikacjom wszystkie niezbędne informacje"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dostosowanie uprawnień aplikacji w ustawieniach swojego telefonu to naprawdę dobry sposób na ograniczenie tego, co aplikacje mogą o nas wiedzieć. Wiele z nich, jak np. te do robienia zdjęć, prosi o dostęp do lokalizacji czy kontaktów, ale nie zawsze jest to potrzebne. Warto co jakiś czas sprawdzić, czy jakieś aplikacje nie mają za dużo uprawnień. Dzięki temu lepiej zabezpieczymy swoją prywatność i zmniejszymy ryzyko, że nasze dane wyciekną. Lepiej też unikać aplikacji z nieznanych źródeł, bo mogą one zbierać więcej informacji, niż byśmy chcieli."
  },
  {
    "id": "inf04-132",
    "kat": "sprzet",
    "tresc": "Który z poniższych opisów najlepiej definiuje kompilator?",
    "odpowiedzi": [
      "Narzędzie przekształcające kod źródłowy na plik wykonywalny",
      "Program łączący dynamiczne biblioteki z kodem źródłowym",
      "Narzędzie do analizy kodu w czasie rzeczywistym",
      "System monitorujący zmiany w kodzie źródłowym"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kompilator to narzędzie, które przekształca kod źródłowy napisany w języku programowania na plik wykonywalny (binarny), który może być uruchomiony bez potrzeby ponownej kompilacji. Proces ten obejmuje kilka etapów, takich jak analiza leksykalna, analiza składniowa, optymalizacja kodu oraz generowanie kodu maszynowego. Kompilator jest nieodzownym elementem w językach takich jak C, C++ czy Java. Generowany plik wykonywalny może działać szybciej niż kod interpretowany, ponieważ nie wymaga tłumaczenia w czasie rzeczywistym."
  },
  {
    "id": "inf04-133",
    "kat": "algo",
    "tresc": "Wskaż fragment kodu, który stanowi realizację przedstawionego algorytmu w języku C++.",
    "odpowiedzi": [
      "kod 4",
      "kod 1",
      "kod 2",
      "kod 3"
    ],
    "poprawna": 0,
    "wyjasnienie": "Aby warunek kończący sumowanie był sprawdzany przed każdą iteracją, a wypisanie wyniku nastąpiło dopiero po zakończeniu całej pętli, potrzebna jest zwykła pętla while sprawdzająca warunek na wstępie, co realizuje kod 4; do-while sprawdza warunek dopiero po wykonaniu instrukcji, if wykona się co najwyżej raz, a for połączony z instrukcją else nie ma tu poprawnego sensu.",
    "trescHtml": "Wskaż fragment kodu, który stanowi realizację przedstawionego algorytmu w języku C++.<br><br><table><tr><td>Kod 1do {\n  suma = suma + i;\n} while (suma &lt;= liczba);\ncout &lt;&lt; suma;</td><td>Kod 2if (suma &lt;= liczba) {\n  suma = suma + i;\n  i++;\n}\nelse\n  cout &lt;&lt; suma;</td></tr><tr><td>Kod 3for (i = suma; i &lt;= liczba; i++)\n  suma = suma + i;\nelse\n  cout &lt;&lt; suma;</td><td>Kod 4while (suma &lt;= liczba) {\n  suma = suma + i;\n  i++;\n}\ncout &lt;&lt; suma;</td></tr></table>",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/59106.png"
    }
  },
  {
    "id": "inf04-134",
    "kat": "cpp",
    "tresc": "1 terabajt (TB) to ile gigabajtów (GB)?",
    "odpowiedzi": [
      "1024",
      "2048",
      "512",
      "1000"
    ],
    "poprawna": 0,
    "wyjasnienie": "No to fajnie, że trafiłeś w temat! 1 terabajt (TB) to 1024 gigabajty (GB), co wynika z systemu binarnego, który w IT jest najczęściej używany. Trochę technicznie mówiąc, 1 TB to tak naprawdę 2^40 bajtów, co daje nam ogromną liczbę - dokładnie 1 099 511 627 776 bajtów. Jak podzielisz to przez 1 073 741 824 bajtów, które to są 1 GB, to wyjdzie 1024 GB. Warto wiedzieć, że w świecie komputerów i systemów operacyjnych operujemy głównie na tym systemie binarnym. Ale uwaga, bo producenci dysków często podają pojemności w systemie dziesiętnym, i wtedy 1 TB to jakby 1 000 GB. To może wprowadzać zamieszanie, więc dobrze jest sprawdzać specyfikacje i mieć to na uwadze, żeby nie było nieporozumień. Większość systemów, jak Windows czy Linux, działa w tym binarnym, więc warto to znać, gdyż to ułatwia pracę zarówno użytkownikom, jak i fachowcom z branży IT."
  },
  {
    "id": "inf04-135",
    "kat": "algo",
    "tresc": "Kiedy w programie występuje problem z działaniem, a programista musi zweryfikować wartości znajdujące się w zmiennych w momencie działania aplikacji, to w tym celu należy zastosować",
    "odpowiedzi": [
      "debugger",
      "analizator składni",
      "wirtualną maszynę",
      "interpreter"
    ],
    "poprawna": 0,
    "wyjasnienie": "Debugger to jedno z podstawowych narzędzi, bez którego praktycznie żaden programista nie wyobraża sobie efektywnej pracy przy diagnozowaniu usterek w kodzie. Pozwala on na zatrzymanie wykonania programu w wybranym miejscu (tzw. breakpoint), podgląd wartości zmiennych, śledzenie stosu wywołań i krokowe przechodzenie przez kod. Praca z debuggerem znacznie skraca czas poszukiwania przyczyn błędów, pozwalając od razu zobaczyć, co dokładnie dzieje się „pod maską” aplikacji w konkretnym momencie jej działania. W mojej opinii - i myślę, że większość osób z branży się tu zgodzi - opanowanie obsługi debuggera to absolutna podstawa, jeśli ktoś myśli poważnie o programowaniu. Narzędzia te są dostępne w praktycznie każdym środowisku IDE, zarówno do języków kompilowanych jak i interpretowanych. Można dzięki nim sprawdzać nawet bardzo złożone przypadki, które trudno byłoby wychwycić samym czytaniem kodu albo przez dodawanie tymczasowych printów. Debugger umożliwia też dynamiczne modyfikowanie wartości w trakcie działania programu, co czasem bardzo się przydaje przy testowaniu różnych scenariuszy. Branżowe dobre praktyki wręcz zalecają regularne wykorzystywanie debuggera podczas pracy z większymi projektami, bo to po prostu ogromna oszczędność czasu i nerwów."
  },
  {
    "id": "inf04-136",
    "kat": "testy",
    "tresc": "Jakie z wymienionych narzędzi jest szeroko stosowane do debugowania aplikacji internetowych?",
    "odpowiedzi": [
      "Chrome DevTools",
      "Blender",
      "Postman",
      "Git"
    ],
    "poprawna": 0,
    "wyjasnienie": "Chrome DevTools to potężne narzędzie wbudowane w przeglądarkę Google Chrome, które umożliwia debugowanie aplikacji webowych. Umożliwia ono analizowanie struktury DOM, monitorowanie sieci, profilowanie wydajności oraz inspekcję kodu JavaScript. Chrome DevTools pozwala na śledzenie błędów w czasie rzeczywistym, edytowanie stylów CSS oraz modyfikowanie HTML bezpośrednio w przeglądarce, co znacznie przyspiesza proces rozwoju i testowania aplikacji webowych."
  },
  {
    "id": "inf04-137",
    "kat": "bhp",
    "tresc": "Które z wymienionych stanowi przykład zagrożenia fizycznego w miejscu pracy?",
    "odpowiedzi": [
      "Promieniowanie UV",
      "Nieodpowiednie relacje w zespole",
      "Obciążenie psychiczne",
      "Brak ergonomicznych miejsc pracy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zagrożenia fizyczne w środowisku pracy obejmują czynniki, które mogą prowadzić do obrażeń ciała lub problemów zdrowotnych. Przykładem takiego zagrożenia jest promieniowanie UV, które może powodować oparzenia skóry, uszkodzenia oczu oraz zwiększać ryzyko nowotworów skóry. Ochrona przed promieniowaniem UV jest kluczowa w zawodach wymagających pracy na zewnątrz lub przy urządzeniach emitujących intensywne światło UV. Stosowanie odpowiednich środków ochrony, takich jak okulary przeciwsłoneczne z filtrem UV, odzież ochronna i kremy z filtrem, jest niezbędne do minimalizacji ryzyka. Pracodawcy są zobowiązani do wdrażania procedur bezpieczeństwa i zapewniania odpowiednich środków ochrony pracowników narażonych na działanie promieniowania UV."
  },
  {
    "id": "inf04-138",
    "kat": "sql",
    "tresc": "Co to jest IndexedDB?",
    "odpowiedzi": [
      "Niskopoziomowe API do przechowywania dużych ilości danych w przeglądarce użytkownika",
      "System zarządzania bazami SQL w aplikacjach backendowych",
      "Indeks danych używany przez wyszukiwarki internetowe",
      "Format indeksowania danych w bazach NoSQL"
    ],
    "poprawna": 0,
    "wyjasnienie": "IndexedDB to niskopoziomowe API, które umożliwia przechowywanie dużych ilości danych bezpośrednio w przeglądarce użytkownika. Dzięki temu programiści mogą tworzyć aplikacje webowe, które wykorzystują lokalne bazy danych, co pozwala na szybki dostęp do informacji, a także na pracę offline. IndexedDB jest asynchroniczny, co oznacza, że operacje na bazie danych nie blokują interfejsu użytkownika, co jest zgodne z dobrymi praktykami w tworzeniu responsywnych aplikacji webowych. Przykłady zastosowania to aplikacje e-commerce, które mogą przechowywać historię zakupów czy koszyk użytkownika lokalnie, co zwiększa wydajność i komfort użytkowania. Warto również zwrócić uwagę, że IndexedDB obsługuje obiekty JavaScript, co umożliwia przechowywanie złożonych struktur danych. Standardy związane z IndexedDB są częścią W3C i są szeroko wspierane przez nowoczesne przeglądarki, co czyni tę technologię wiarygodnym rozwiązaniem do przetwarzania danych w aplikacjach webowych."
  },
  {
    "id": "inf04-139",
    "kat": "oop",
    "tresc": "Który z języków programowania jest powszechnie stosowany do tworzenia interfejsów użytkownika przy użyciu XAML?",
    "odpowiedzi": [
      "C#",
      "Objective-C",
      "C++",
      "Java"
    ],
    "poprawna": 0,
    "wyjasnienie": "C# to język programowania szeroko stosowany w tworzeniu aplikacji desktopowych, w tym do budowy interfejsów użytkownika przy użyciu XAML. XAML (Extensible Application Markup Language) to język znaczników wykorzystywany w środowisku WPF (Windows Presentation Foundation) oraz UWP (Universal Windows Platform) do projektowania graficznych interfejsów użytkownika. C# i XAML doskonale się uzupełniają, pozwalając na tworzenie nowoczesnych, interaktywnych aplikacji desktopowych, w których logika (C#) jest oddzielona od warstwy wizualnej (XAML). Dzięki tej separacji możliwe jest szybkie prototypowanie i łatwa rozbudowa aplikacji, co czyni je preferowanym wyborem dla deweloperów pracujących w ekosystemie Microsoftu."
  },
  {
    "id": "inf04-140",
    "kat": "bhp",
    "tresc": "Cytat zaprezentowany powyżej dotyczy metodyki RAD. Co oznacza ten skrót w języku polskim?",
    "odpowiedzi": [
      "szybki rozwój aplikacji",
      "zintegrowane środowisko deweloperskie",
      "środowisko do tworzenia aplikacji",
      "środowisko błyskawicznego programowania"
    ],
    "poprawna": 0,
    "wyjasnienie": "RAD czyli Rapid Application Development to podejście do tworzenia oprogramowania które skupia się na szybkim wytwarzaniu aplikacji. Kluczowym elementem tej metodyki jest minimalizacja czasu spędzanego na planowaniu i projektowaniu na rzecz szybkiego prototypowania i elastycznego dostosowywania się do zmieniających się wymagań. W praktyce RAD wykorzystuje krótkie cykle rozwoju oraz intensywną współpracę z użytkownikami końcowymi co pozwala na szybkie reagowanie na ich potrzeby. W porównaniu do tradycyjnych metod RAD zapewnia większą elastyczność i skrócenie czasu dostarczenia produktu co jest szczególnie wartościowe w dynamicznie zmieniających się środowiskach biznesowych. Dobre praktyki w RAD obejmują użycie narzędzi do szybkiego prototypowania oraz zaangażowanie użytkowników w proces testowania co pozwala na bieżące wprowadzanie zmian i udoskonaleń. Dzięki temu uzyskuje się produkt lepiej dopasowany do oczekiwań użytkowników co zwiększa jego użyteczność i satysfakcję końcową. RAD jest często stosowany w projektach gdzie czas dostarczenia jest krytycznym czynnikiem sukcesu co odzwierciedla jego praktyczne zastosowanie w wielu branżach",
    "trescHtml": "Cytat zaprezentowany powyżej dotyczy metodyki RAD. Co oznacza ten skrót w języku polskim? <br><br> <table><tr><td>... (RAD) .... is a general term for adaptive software development approaches, and the name for James Martin&#x27;s method of rapid development. In general, RAD approaches to software development put less emphasis on planning and more emphasis on an adaptive process. Prototypes are often used in addition to or sometimes even instead of design specifications. Źródło: https://en.wikipedia.org/wiki Dostęp: 25.03.2021</td></tr></table>"
  },
  {
    "id": "inf04-141",
    "kat": "web",
    "tresc": "Które z poniższych pojęć nie jest związane z React.js?",
    "odpowiedzi": [
      "Directives",
      "JSX",
      "Virtual DOM",
      "Hooks"
    ],
    "poprawna": 0,
    "wyjasnienie": "Directives to pojęcie związane głównie z frameworkiem Angular, a nie z React.js. W kontekście Angular, dyrektywy są używane do rozszerzania HTML-a o nowe funkcje, co pozwala na bezpośrednią manipulację DOM-em i tworzenie niestandardowych znaczników. React.js natomiast korzysta z zupełnie innej filozofii, w której komponenty są podstawowym budulcem aplikacji. W React.js używamy JSX, co jest syntaktycznym rozszerzeniem JavaScriptu, pozwalającym na pisanie kodu w sposób przypominający HTML. Dodatkowo, React korzysta z Virtual DOM, co zwiększa wydajność poprzez minimalizację operacji na prawdziwym DOM-ie. React wprowadził także mechanizm Hooks, który pozwala na użycie stanu i efektów ubocznych w komponentach funkcyjnych, co jest istotne w nowoczesnym podejściu do tworzenia aplikacji. Zrozumienie różnic pomiędzy tymi podejściami jest kluczowe dla efektywnego korzystania z odpowiednich narzędzi w zależności od wymagań projektu."
  },
  {
    "id": "inf04-142",
    "kat": "oop",
    "tresc": "Który z paradygmatów programowania najbardziej akcentuje dziedziczenie oraz polimorfizm?",
    "odpowiedzi": [
      "Programowanie obiektowe",
      "Programowanie funkcyjne",
      "Programowanie proceduralne",
      "Programowanie strukturalne"
    ],
    "poprawna": 0,
    "wyjasnienie": "Programowanie obiektowe (OOP) to paradygmat, który kładzie największy nacisk na dziedziczenie i polimorfizm. Dziedziczenie pozwala na tworzenie nowych klas na podstawie już istniejących, co umożliwia ponowne wykorzystanie kodu i jego rozszerzanie. Polimorfizm umożliwia definiowanie metod o tej samej nazwie, ale z różnym zachowaniem w zależności od kontekstu lub obiektu, co zwiększa elastyczność i modularność kodu. Programowanie obiektowe jest szeroko stosowane w językach takich jak Java, C++, Python czy C#, ponieważ pozwala na budowanie skalowalnych i łatwych w utrzymaniu aplikacji."
  },
  {
    "id": "inf04-143",
    "kat": "sieci",
    "tresc": "Co to jest CORS (Cross-Origin Resource Sharing)?",
    "odpowiedzi": [
      "Mechanizm bezpieczeństwa określający, które domeny mogą uzyskiwać dostęp do zasobów na serwerze",
      "System zarządzania plikami statycznymi w aplikacjach SPA",
      "Protokół komunikacji między różnymi bazami danych",
      "Metoda kompresji danych w aplikacjach webowych"
    ],
    "poprawna": 0,
    "wyjasnienie": "CORS, czyli Cross-Origin Resource Sharing, to mechanizm bezpieczeństwa, który pozwala kontrolować, które domeny mają dostęp do zasobów na serwerze. Jest to niezwykle ważne w kontekście aplikacji webowych, które często korzystają z zasobów z różnych źródeł. Dzięki CORS serwery mogą definiować, które domeny mogą wysyłać żądania HTTP i uzyskiwać odpowiedzi z ich zasobów. Na przykład, jeśli Twoja aplikacja webowa działa na domenie 'example.com', ale potrzebuje danych z API na 'api.example.org', CORS pozwala na skonfigurowanie serwera API, aby zezwalał na te żądania. CORS jest kluczowy dla bezpieczeństwa aplikacji, ponieważ zapobiega atakom typu cross-site scripting (XSS) i innym nieautoryzowanym dostępom. Praktyczne zastosowanie CORS wprowadza nagłówki HTTP, takie jak 'Access-Control-Allow-Origin', które informują przeglądarki, jakie domeny mają prawo do interakcji z danym zasobem. Korzystanie z CORS jest uznawane za dobrą praktykę w budowaniu bezpiecznych aplikacji webowych, co podkreśla znaczenie jego implementacji."
  },
  {
    "id": "inf04-144",
    "kat": "cpp",
    "tresc": "Jaki będzie wynik działania poniższego kodu w języku Java?",
    "odpowiedzi": [
      "true, false, true",
      "false, false, true",
      "true, true, true",
      "true, false, false"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wynik działania kodu to true, false, true. Pierwsza linia kodu, gdzie porównujemy zmienne 'a' i 'b' przy użyciu operatora '==', zwraca true, ponieważ obie zmienne wskazują na ten sam obiekt w pamięci, co jest efektem optymalizacji JVM dla literałów typu String. W przypadku drugiej linii, gdzie porównujemy 'a' i 'c', wynik to false, ponieważ 'c' to nowy obiekt utworzony przy pomocy operatora 'new', a więc ma inną referencję w pamięci. W trzeciej linii używamy metody 'equals()', która porównuje wartości obiektów, a nie ich referencje. W tym przypadku porównywane są wartości stringów i ponieważ wszystkie mają tę samą treść, wynik to true. Zrozumienie różnicy między operatorem '==' a metodą 'equals()' jest kluczowe w programowaniu w Javie. Przy pracy z obiektami, zawsze warto stosować 'equals()' do porównywania zawartości, aby uniknąć nieporozumień związanych z referencjami.\"",
    "trescHtml": "Jaki będzie wynik działania poniższego kodu w języku Java? <pre>String a = &quot;hello&quot;;\nString b = &quot;hello&quot;;\nString c = new String(&quot;hello&quot;);\nSystem.out.println(a == b);\nSystem.out.println(a == c);\nSystem.out.println(a.equals(c));</pre>"
  },
  {
    "id": "inf04-145",
    "kat": "oop",
    "tresc": "Wskaż właściwość charakterystyczną dla metody abstrakcyjnej?",
    "odpowiedzi": [
      "nie ma implementacji w klasie bazowej",
      "zawsze jest prywatna",
      "jest pusta w klasie nadrzędnej",
      "jest pusta w klasach dziedziczących"
    ],
    "poprawna": 0,
    "wyjasnienie": "Metoda abstrakcyjna to taki specjalny rodzaj metody, który pojawia się w programowaniu obiektowym, głównie w językach jak Java, C# czy Python (tam nazywa się abstractmethod). Jej kluczową właściwością jest to, że nie ma własnej implementacji w klasie bazowej, czyli tej nadrzędnej. To trochę jakby ktoś powiedział: 'Hej, tutaj powinna być jakaś funkcja, ale jeszcze nie wiem, jak dokładnie ma działać - niech ktoś, kto będzie po mnie dziedziczył po tej klasie, sam ją zdefiniuje.' Dzięki temu daje się klasom pochodnym jasny sygnał, że muszą tę metodę zaimplementować, żeby klasa mogła poprawnie funkcjonować. W praktyce, jeśli próbujesz stworzyć obiekt klasy bazowej zawierającej metody abstrakcyjne, kompilator się obrazi (no, rzuci wyjątkiem albo nawet nie pozwoli na kompilację). Moim zdaniem to bardzo praktyczne podejście, bo wymusza spójność w architekturze kodu - każdy, kto dziedziczy po klasie bazowej, nie może zapomnieć o kluczowych metodach. Standardy branżowe, jak SOLID, promują taką separację odpowiedzialności i abstrakcję, dzięki czemu kod jest czytelniejszy i łatwiejszy do rozbudowy. Przykładowo, jeśli masz klasę abstrakcyjną 'Figura', to metoda obliczPole() nie ma sensu bez konkretnej figury, więc w klasie bazowej zostaje abstrakcyjna, a dopiero w 'Kwadracie' czy 'Kole' dostaje realną implementację. Z mojego doświadczenia, takie podejście bardzo pomaga, kiedy projekt robi się większy, bo jasno wiadomo, co jeszcze trzeba dopisać w klasach pochodnych. Jest to wręcz obowiązkowe w wielu wzorcach projektowych, na przykład w strategii albo szablonie metody."
  },
  {
    "id": "inf04-146",
    "kat": "cpp",
    "tresc": "Wskaż uproszczoną wersję kodu XAML dla elementów w pokazanym oknie dialogowym?",
    "odpowiedzi": [
      "Kod 2",
      "Kod 4",
      "Kod 3",
      "Kod 1"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dobrze jest znać podstawowe różnice pomiędzy ListBox, ComboBox, CheckBox, RadioButton oraz Label w XAML. W tym oknie dialogowym widać wyraźnie, że po lewej stronie użytkownik ma możliwość wyboru gatunku zwierzęcia spośród kilku opcji wyświetlonych jednocześnie. Takie zadanie najlepiej spełnia ListBox, bo umożliwia wygodną selekcję z widocznej listy. U góry po prawej jest pole tekstowe do wpisania imienia zwierzaka, więc TextBox jak najbardziej pasuje. Poniżej mamy dwa pola wyboru - „Zaszczepiony?” i „Na diecie?” - to są typowe przypadki na CheckBoxy: można zaznaczyć dowolne lub oba naraz. Kluczowe jest to, że CheckBox pozwala użytkownikowi wybrać dowolną kombinację, a nie tylko jedną opcję jak RadioButton. Z mojego doświadczenia często początkujący mylą ComboBox z ListBoxem, ale tu akurat lista jest zawsze widoczna, co jest typowe dla ListBoxa. Stosowanie CheckBoxów dla takich dwustanowych opcji też jest zgodne z dobrymi praktykami UX i standardami opisu formularzy w XAML. W pracy zawodowej często się to wykorzystuje, bo kod jest czytelny i łatwo go rozszerzać. Właśnie taki zestaw - ListBox, TextBox, CheckBox - jest najbardziej przejrzysty i zgodny z zamysłem projektanta interfejsów. Fajnie jest to zapamiętać, bo ta kombinacja pojawia się w wielu firmowych projektach.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53805.jpg"
    }
  },
  {
    "id": "inf04-147",
    "kat": "cpp",
    "tresc": "Jaką wartość będzie miała zmienna result po wykonaniu poniższego kodu PHP? $array = [5,1,8,3,7];\n$result =0;\nforeach ($array as $value) {\n  if ($value >$result) {\n    $result =$value;\n  }\n}",
    "odpowiedzi": [
      "8",
      "7",
      "24",
      "5"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pętla foreach przechodzi po wszystkich elementach tablicy i za każdym razem, gdy napotkana wartość jest większa od dotychczasowego result, podmienia result na tę wartość, więc po przejściu całej tablicy result przyjmuje jej największą wartość, czyli 8."
  },
  {
    "id": "inf04-148",
    "kat": "sprzet",
    "tresc": "Programista tworzy system zarządzania buforem drukowania dokumentów. Najnowsze zlecenie drukowania dodawane jest na koniec kolejki, a najstarsze z nich są przekazywane do drukarki. Jaką strukturę danych najłatwiej zastosować w tej sytuacji?",
    "odpowiedzi": [
      "FIFO",
      "LIFO",
      "Stos",
      "Sterta"
    ],
    "poprawna": 0,
    "wyjasnienie": "FIFO (First In, First Out) to struktura danych idealnie pasująca do implementacji kolejki wydruku, gdzie zadania są przetwarzane w kolejności ich zgłoszenia. Najstarsze zadanie (pierwsze dodane) jest przetwarzane jako pierwsze, co odwzorowuje rzeczywisty sposób działania kolejek drukowania. FIFO znajduje szerokie zastosowanie w wielu dziedzinach informatyki, takich jak programowanie systemów operacyjnych, zarządzanie buforami oraz implementacja kolejek sieciowych. Dzięki temu zadania są obsługiwane w przewidywalnej kolejności, co jest kluczowe dla zachowania porządku i efektywności przetwarzania."
  },
  {
    "id": "inf04-149",
    "kat": "algo",
    "tresc": "Dokumentacja, która została przedstawiona, dotyczy algorytmu sortowania",
    "odpowiedzi": [
      "bąbelkowe",
      "szybkie (Quicksort)",
      "przez wybór",
      "przez wstawianie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Opisany w pytaniu algorytm to właśnie sortowanie bąbelkowe (ang. bubble sort). Polega ono na wielokrotnym przechodzeniu przez zbiór danych i zamienianiu miejscami sąsiadujących elementów, jeśli są w złej kolejności. Czynność ta powtarzana jest do momentu, gdy cały zbiór zostanie uporządkowany i żadne zamiany nie będą już potrzebne. Moim zdaniem, to chyba jeden z najbardziej intuicyjnych algorytmów sortowania, jakie się poznaje na początku nauki programowania - łatwo go zaimplementować, bo wymaga właściwie tylko dwóch pętli i porównania sąsiednich elementów. W praktyce bubble sort raczej rzadko używa się w profesjonalnych projektach, bo jego złożoność czasowa to O(n^2), co przy dużych zbiorach jest nieefektywne. Jednak czasami, na bardzo małych listach albo gdy szybko trzeba zrobić prosty prototyp, to można sięgnąć po „bąbelki”. Z mojego doświadczenia wynika też, że sortowanie bąbelkowe dobrze obrazuje podstawowe zasady algorytmiki, na przykład jak działa iteracja czy wymiana miejscami zmiennych - to przydatne w nauce. W wielu językach programowania, nawet tych nowoczesnych, można spotkać przykłady z bubble sort jako ilustrację podstaw. To taki klasyk - mało kto używa go zawodowo, ale każdy programista powinien wiedzieć, jak działa. Warto też pamiętać, że istnieją optymalizacje bubble sortu, np. wcześniejsze zakończenie, gdy w danej iteracji nie wystąpiła żadna zamiana. No i taka ciekawostka: choć algorytm nie jest specjalnie szybki, to bardzo łatwo go zaimplementować nawet w językach niskopoziomowych, bo nie wymaga dodatkowej pamięci.",
    "trescHtml": "Dokumentacja, która została przedstawiona, dotyczy algorytmu sortowania <br><br> <table><tr><td>To prosta metoda sortowania opierająca się na cyklicznym porównywaniu par sąsiadujących ze sobą elementów i zamianie ich miejscami w przypadku, kiedy kryterium porządkowe zbioru nie zostanie spełnione. Operacje te wykonywane są dopóki występują zmiany, czyli tak długo, aż cały zbiór zostanie posortowany.</td></tr></table>"
  },
  {
    "id": "inf04-150",
    "kat": "web",
    "tresc": "Zaznaczone elementy w przedstawionych obramowaniach mają na celu:\n Fragment kodu w WPF/XAML: <Windows Title=\"Tekst\"...> Fragment kodu w Java: public class Okno extends JFrame {\n    ...\n    public Okno() {\n        super();\n        this.setTitle(\"Tekst\");\n    }\n    ...",
    "odpowiedzi": [
      "ustawienie tytułu okna na \"Tekst\"",
      "przypisanie nazwy obiektu obrazującego okno aplikacji",
      "uzyskanie nazwy obiektu obrazującego okno aplikacji",
      "zapisanie tytułu okna do obiektu Tekst"
    ],
    "poprawna": 0,
    "wyjasnienie": "Ustawienie właściwości Title w XAML oraz wywołanie setTitle w konstruktorze klasy dziedziczącej po JFrame w Javie służą do nadania oknu aplikacji tytułu wyświetlanego na jego pasku."
  },
  {
    "id": "inf04-151",
    "kat": "bhp",
    "tresc": "Przedstawione logo praw Creative Commons umożliwia bezpłatne użytkowanie dzieła:",
    "odpowiedzi": [
      "w celu modyfikacji lub remiksowania",
      "pod warunkiem udostępnienia go na tej samej zasadzie licencyjnej",
      "pod warunkiem zachowania go w oryginalnej formie",
      "w działaniach komercyjnych"
    ],
    "poprawna": 0,
    "wyjasnienie": "To, że odpowiedź dotycząca modyfikacji i remiksowania jest poprawna, wynika bezpośrednio z zasad licencji Creative Commons, a w tym przypadku - oznaczenia BY-NC. Licencja ta pozwala na używanie utworów, w tym także ich przerabianie i tworzenie nowych dzieł pochodnych, pod warunkiem podania autora i nieużywania do celów komercyjnych. W praktyce oznacza to, że możesz wziąć na przykład czyjąś grafikę na tej licencji, przerobić ją, dodać coś od siebie, zrobić z tego plakat na szkolną wystawę lub użyć fragmentu w prezentacji - o ile tylko przestrzegasz warunków. Z mojego doświadczenia wynika, że wiele osób myli się co do tego, że modyfikacja jest zabroniona - a właśnie Creative Commons daje tutaj spore pole do popisu. Zasada remiksowania jest wręcz promowana, bo pozwala rozwijać kulturę. Oczywiście, cały czas trzeba pamiętać o atrybucji twórcy i nie używać dzieła do zarabiania, bo wtedy łamiesz warunki licencji. W środowisku technicznym to jest bardzo praktyczne - możesz wzorować się na czyjejś pracy, rozwijać ją i poprawiać, co w branży IT, grafiki czy edukacji jest na porządku dziennym. Warto też zerkać do oficjalnych wytycznych Creative Commons: one wprost potwierdzają, że modyfikacja i adaptacja są dozwolone przy BY-NC, pod warunkiem braku komercji. W sumie - świetna opcja na rozwój własnych projektów!",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53775.jpg"
    }
  },
  {
    "id": "inf04-152",
    "kat": "oop",
    "tresc": "Modyfikator dostępu znajdujący się przed definicją metody Dodaj() w klasie Kalkulator sprawia, że:",
    "odpowiedzi": [
      "jest ona dostępna zarówno w samej klasie, jak i w klasach dziedziczących po klasie Kalkulator",
      "nie jest ona dostępna z poziomu klas, które są zaprzyjaźnione z klasą Kalkulator",
      "jest ona możliwa do wykorzystania w programie głównym i można ją wywołać na instancji klasy Kalkulator",
      "nie jest ona osiągalna w klasach, które dziedziczą po klasie Kalkulator"
    ],
    "poprawna": 0,
    "wyjasnienie": "Modyfikator protected w językach takich jak C# czy Java oznacza, że metoda jest dostępna zarówno w tej samej klasie, jak i w każdej klasie, która po niej dziedziczy - niezależnie od tego, w którym miejscu projektu ta klasa pochodna się znajduje. To jest bardzo praktyczne, bo pozwala pisać tzw. szkieletowe klasy bazowe, udostępniając pewne funkcjonalności tylko klasom potomnym, a jednocześnie ukrywając je przed kodem zewnętrznym. Takie podejście umożliwia budowanie bezpiecznych i elastycznych struktur dziedziczenia, gdzie konkretne działania mogą być modyfikowane lub rozszerzane tylko tam, gdzie trzeba. Bardzo często spotyka się protected w dużych projektach, gdzie kluczowe funkcje mają być używane wyłącznie w rodzinie klas, a nie dostępne dla całego świata. Moim zdaniem, to świetny sposób na wymuszanie architektury i porządku w kodzie, no bo wiadomo, jak każdy miałby dostęp do wszystkiego, to zaraz byłby bałagan. Przykład praktyczny: pisząc klasę bazową Kalkulator, możesz mieć protected Dodaj(), a publicznie udostępnić tylko ogólną metodę Oblicz(). Dzięki temu masz większą kontrolę, co i jak jest wykorzystywane. Branżowo przyjęło się, że protected to taki złoty środek pomiędzy public a private, gwarantując odpowiednią enkapsulację i możliwość dziedziczenia. Warto to stosować świadomie, żeby potem nie mieć niespodzianek w dużych projektach.",
    "trescHtml": "Modyfikator dostępu znajdujący się przed definicją metody Dodaj() w klasie Kalkulator sprawia, że: <pre>protected void Dodaj() {}</pre>"
  },
  {
    "id": "inf04-153",
    "kat": "oop",
    "tresc": "Wzorzec projektowy \"Metoda szablonowa\" (Template method) stosuje się do:",
    "odpowiedzi": [
      "określenia szkieletu algorytmu i pozostawienia szczegółów implementacji dla podklas",
      "organizowania obiektów w hierarchiczne struktury drzewiaste",
      "centralizacji zarządzania wieloma instancjami obiektów",
      "gromadzenia obiektów w jednorodnej kolekcji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wzorzec projektowy 'Metoda szablonowa' to naprawdę sprytna sprawa, szczególnie w programowaniu obiektowym. Ten wzorzec pozwala zdefiniować ogólną strukturę algorytmu w klasie bazowej, a szczegóły implementacji przekazać do podklas. Brzmi jak coś z teorii, ale w praktyce często się przydaje, bo daje kontrolę nad przepływem działania algorytmu, nie tracąc elastyczności. To taki kompromis: masz szkielet (np. metoda w klasie abstrakcyjnej), ale nie zamykasz drogi na własne pomysły w podklasach. Typowym przykładem może być system obsługi płatności: cała procedura (np. przetwarzanie zamówienia) jest ustalona, ale poszczególne kroki typu 'autoryzuj', 'zrealizuj' czy 'zatwierdź' można nadpisywać. Daje to porządek i spójność kodu, a przy okazji nie zamyka na zmiany. Moim zdaniem, jeśli w projekcie pojawia się powtarzalny schemat postępowania, który tylko w detalach się różni, to Metoda szablonowa jest jednym z najczystszych rozwiązań. Warto pamiętać, że to podejście zgodne z zasadą Hollywood: „Don’t call us, we’ll call you” - to szkielet decyduje, kiedy wywołać szczegóły. Wielu seniorów poleca ten wzorzec, bo upraszcza utrzymanie i rozwijanie kodu, a IDE typu IntelliJ czy Visual Studio świetnie ogarniają takie abstrakcyjne klasy. Szczerze - w wielu firmach to po prostu standard."
  },
  {
    "id": "inf04-154",
    "kat": "web",
    "tresc": "Co to jest event bubbling w JavaScript?",
    "odpowiedzi": [
      "Proces, w którym zdarzenie zaczyna się od najbardziej szczegółowego elementu i propaguje w górę hierarchii DOM",
      "System powiadomień o błędach w konsoli JavaScript",
      "Technika optymalizacji wydajności zdarzeń na stronie",
      "Metoda zarządzania kolejką zdarzeń w aplikacjach asynchronicznych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Event bubbling to kluczowy mechanizm w modelu zdarzeń JavaScript, który polega na tym, że gdy zdarzenie zostaje wywołane na danym elemencie DOM, propaguje się ono w górę hierarchii DOM, zaczynając od najniższego elementu (czyli elementu, który bezpośrednio wywołuje zdarzenie) i kierując się ku elementom nadrzędnym. To podejście umożliwia efektywne zarządzanie zdarzeniami, gdyż pozwala na przypisanie pojedynczej funkcji obsługi zdarzeń do elementu nadrzędnego, zamiast do każdego z podrzędnych elementów. Na przykład, jeśli mamy listę elementów w , możemy ustawić jeden nasłuchiwacz zdarzeń na , co pozwoli na przechwytywanie kliknięć na wszystkich , wykorzystując obiekt Event do określenia, który element został kliknięty. W praktyce, event bubbling przyczynia się do zmniejszenia liczby nasłuchiwaczy zdarzeń i optymalizacji wydajności aplikacji webowych, a także ułatwia organizację kodu. Warto również pamiętać o metodzie stopPropagation(), która może być używana, aby zatrzymać propagację zdarzenia, gdy zajdzie taka potrzeba. Zrozumienie event bubbling jest istotne w kontekście standardów W3C, które definiują zasady dla przetwarzania zdarzeń."
  },
  {
    "id": "inf04-155",
    "kat": "algo",
    "tresc": "Programista pragnie wybrać algorytm, który najszybciej przetwarza dane w jego aplikacji. Na podstawie złożoności obliczeniowej przedstawionej w tabeli, należy wskazać algorytm numer",
    "odpowiedzi": [
      "4",
      "2 lub 3",
      "3",
      "1 lub 5"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybierając algorytm o najniższej złożoności obliczeniowej, zawsze warto patrzeć na oznaczenia w notacji dużego O. O(n) oznacza, że czas wykonywania algorytmu rośnie liniowo wraz z rozmiarem danych wejściowych. To zdecydowanie najlepszy wynik z dostępnych, szczególnie jeśli porównać do O(n²), O(n³) albo już totalnie niepraktycznego przy większych n: O(n!). Dlatego Algorytm 4, który ma złożoność O(n), to najrozsądniejszy wybór, jeśli zależy nam na szybkości działania programu. Z mojego doświadczenia, właśnie takie algorytmy są wykorzystywane np. do przetwarzania dużych zbiorów danych w aplikacjach webowych albo w sytuacjach, gdzie liczy się czas odpowiedzi dla użytkownika końcowego. W branży IT, jeśli tylko można zejść poniżej złożoności kwadratowej - raczej zawsze warto to zrobić. Oczywiście, sama złożoność to nie wszystko - czasem prostszy, liniowy algorytm może mieć duże stałe ukryte w implementacji, ale w praktyce O(n) to standard optymalny. Warto też pamiętać, że w rekrutacjach często padają pytania o takie porównania złożoności, bo to podstawowa wiedza każdego programisty. Takie podejście pozwala budować skalowalne systemy, które nie „duszą się” przy większej ilości danych. Moim zdaniem, to jedna z tych rzeczy, które naprawdę się przydają w codziennej pracy.",
    "trescHtml": "Programista pragnie wybrać algorytm, który najszybciej przetwarza dane w jego aplikacji. Na podstawie złożoności obliczeniowej przedstawionej w tabeli, należy wskazać algorytm numer <br><br> <table><tr><td>Algorytm 1</td><td>O(n²)</td></tr><tr><td>Algorytm 2</td><td>O(n!)</td></tr><tr><td>Algorytm 3</td><td>O(n³)</td></tr><tr><td>Algorytm 4</td><td>O(n)</td></tr><tr><td>Algorytm 5</td><td>O(n²)</td></tr></table>"
  },
  {
    "id": "inf04-156",
    "kat": "bhp",
    "tresc": "Jakie środowisko deweloperskie jest najczęściej wykorzystywane do budowy aplikacji na platformę Android?",
    "odpowiedzi": [
      "Android Studio",
      "Visual Studio",
      "PyCharm",
      "XCode"
    ],
    "poprawna": 0,
    "wyjasnienie": "Android Studio to oficjalne środowisko programistyczne (IDE) do tworzenia aplikacji na system Android. Zostało opracowane przez Google i zapewnia pełne wsparcie dla języków takich jak Java, Kotlin oraz C++. Android Studio oferuje narzędzia do projektowania interfejsu użytkownika (UI), emulatory urządzeń, a także debugger i profiler, które pozwalają na testowanie i optymalizację aplikacji. IDE to jest zintegrowane z Android SDK, co ułatwia dostęp do API systemu Android oraz narzędzi takich jak ADB (Android Debug Bridge). Android Studio to kluczowe narzędzie dla deweloperów mobilnych, umożliwiające szybkie wdrażanie aplikacji na różne urządzenia oraz publikację w Google Play Store."
  },
  {
    "id": "inf04-157",
    "kat": "mobile",
    "tresc": "W aplikacji mobilnej, aby określić warianty grafiki w zależności od wielkości ekranu, należy (uwaga: odpowiedzi wariantowe dla dwóch systemów - sugerować się systemem omawianym na zajęciach)",
    "odpowiedzi": [
      "iOS: dodać do nazw plików sufiksy @2x, @3x. Android: umieścić grafikę w odpowiednich folderach drawable: -hdpi, -xhpi, xxhdpi",
      "iOS: dodać do nazw sufiksy oznaczające rozdzielczość, np. 32ppi. Android: umieścić grafikę w odpowiednich katalogach: 32ppi, 64ppi, 96ppi",
      "iOS: dodać do nazw sufiksy #2x, #3x. Android: dodać do nazw sufiks rozdzielczości: -32x32, -64x64, -96x96",
      "iOS: utworzyć katalogi hdpi, lhpi, xhpi i dodać do nich grafiki. Android: utworzyć katalogi 32x32, 64x64, 96x96 i dodać do nich grafiki"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kiedy chcemy, żeby grafiki w aplikacjach mobilnych wyglądały dobrze na różnych ekranach, musimy zastosować odpowiednie strategie, które zależą od platformy. Na iOS używa się przyrostków @2x lub @3x, co oznacza, że grafiki są przygotowane dla ekranów Retina, które mają wyższą gęstość pikseli. Na Androidzie z kolei, grafiki umieszcza się w folderach drawable z takimi nazwami jak -hdpi, -xhdpi czy -xxhdpi. Dzięki temu system wie, jaką wersję grafiki wybrać w zależności od rozdzielczości urządzenia. Moim zdaniem, taki system pozwala na super jakość obrazów i lepszą wydajność aplikacji."
  },
  {
    "id": "inf04-158",
    "kat": "oop",
    "tresc": "Które z wymienionych stanowi przykład struktury dziedziczenia?",
    "odpowiedzi": [
      "Klasa Samochód ma dziedziczenie od klasy Pojazd",
      "Klasa Samochód i Pojazd nie są ze sobą powiązane",
      "Klasa Pojazd nie dziedziczy z żadnej klasy",
      "Klasa Pojazd ma dziedziczenie od klasy Samochód"
    ],
    "poprawna": 0,
    "wyjasnienie": "Hierarchia dziedziczenia to struktura klas, w której klasa pochodna dziedziczy właściwości i metody klasy bazowej. Klasa 'Samochód' dziedzicząca po klasie 'Pojazd' jest przykładem prawidłowej hierarchii dziedziczenia - klasa 'Samochód' rozszerza klasę 'Pojazd', dziedzicząc ogólne właściwości pojazdu, takie jak prędkość czy typ silnika. Dziedziczenie umożliwia rozszerzanie istniejącej funkcjonalności bez konieczności przepisywania tego samego kodu, co jest jednym z fundamentów programowania obiektowego."
  },
  {
    "id": "inf04-159",
    "kat": "algo",
    "tresc": "W którym przypadku algorytm sortowania bąbelkowego działa z optymalną wydajnością?",
    "odpowiedzi": [
      "Dla tablicy uporządkowanej rosnąco",
      "Dla tablicy z dużą liczbą powtórzeń",
      "Dla tablicy uporządkowanej malejąco",
      "Dla tablicy losowej"
    ],
    "poprawna": 0,
    "wyjasnienie": "Algorytm sortowania bąbelkowego działa z optymalną wydajnością w przypadku, gdy tablica jest już posortowana rosnąco. W takiej sytuacji algorytm wykona jedynie jedno przejście przez tablicę, bez konieczności dokonywania zamian, co sprawia, że jego złożoność wynosi O(n). To znacząco zwiększa jego efektywność w przypadku niemal posortowanych danych, choć nadal pozostaje mniej wydajny niż algorytmy takie jak QuickSort czy MergeSort dla dużych zbiorów. Sortowanie bąbelkowe jest jednak łatwe do zrozumienia i implementacji, co czyni je popularnym narzędziem edukacyjnym."
  },
  {
    "id": "inf04-160",
    "kat": "cpp",
    "tresc": "Reguła zaangażowania i konsekwencji jako jedna z zasad wpływania na innych odnosi się",
    "odpowiedzi": [
      "do doprowadzania spraw do końca",
      "do kierowania się zdaniem danej grupy",
      "do uległości wobec autorytetów",
      "do odwzajemniania się osobie, która nam pomogła"
    ],
    "poprawna": 0,
    "wyjasnienie": "Reguła zaangażowania i konsekwencji, o której tu mowa, faktycznie odnosi się do potrzeby doprowadzania spraw do końca. To jedna z podstawowych zasad psychologicznych wykorzystywanych w wpływaniu na decyzje i zachowania ludzi, szczególnie w sprzedaży czy negocjacjach. Kiedy już się na coś zgodzimy lub podejmiemy pierwsze, nawet drobne zobowiązanie, automatycznie pojawia się w nas silna potrzeba zachowania spójności z wcześniejszymi deklaracjami - tak po prostu działa ludzka psychika. Z mojego doświadczenia wynika, że firmy bardzo często to wykorzystują, np. prosząc klienta o drobną przysługę, podpis czy mikroakceptację, bo potem jest większa szansa, że pójdzie za ciosem i zdecyduje się na większy krok. W psychologii społecznej ten mechanizm uznaje się za bardzo skuteczny - zresztą Robert Cialdini w swoich książkach szeroko o tym pisze. Na rynku pracy też to widać, bo pracodawcy chętniej powierzają ważne zadania osobom, które mają zwyczaj kończyć to, co zaczęły. W praktyce, jeśli ktoś raz się w coś zaangażuje - nawet formalnie nie podpisując żadnej umowy - to potem z dużym prawdopodobieństwem wytrwa przy swojej decyzji. Dlatego znajomość tej zasady jest nie tylko teoretycznie ciekawa, ale daje konkretne narzędzia do skuteczniejszego działania w relacjach międzyludzkich, marketingu czy zarządzaniu projektami."
  },
  {
    "id": "inf04-161",
    "kat": "testy",
    "tresc": "Algorytm przedstawiony powyżej może zostać zaimplementowany w języku Java z wykorzystaniem instrukcji:",
    "odpowiedzi": [
      "while",
      "switch",
      "try",
      "if"
    ],
    "poprawna": 0,
    "wyjasnienie": "Instrukcja 'while' w Javie działa tak, że powtarza blok kodu, aż warunek, który podasz, będzie prawdziwy. To jedna z podstawowych rzeczy w programowaniu i super przydaje się, kiedy nie wiesz z góry, ile razy coś ma się powtórzyć. Na przykład, możesz to wykorzystać, gdy szukasz czegoś w danych albo gdy chcesz, żeby coś wydarzyło się wielokrotnie, jak obsługa kliknięć na stronie.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53761.jpg"
    }
  },
  {
    "id": "inf04-162",
    "kat": "algo",
    "tresc": "Który z wymienionych algorytmów sortowania jest najskuteczniejszy w przypadku dużych zbiorów danych w przeważającej liczbie sytuacji?",
    "odpowiedzi": [
      "Sortowanie szybkie (QuickSort)",
      "Sortowanie przez wstawianie",
      "Sortowanie przez zliczanie",
      "Sortowanie bąbelkowe"
    ],
    "poprawna": 0,
    "wyjasnienie": "QuickSort to algorytm sortowania, który jest najbardziej efektywny dla dużych zbiorów danych, osiągając średnią złożoność obliczeniową O(n log n). Wykorzystuje strategię 'dziel i zwyciężaj', co pozwala na szybkie podzielenie tablicy na mniejsze części wokół elementu zwanego pivotem. Dzięki temu QuickSort jest wyjątkowo szybki, nawet w przypadku dużych i losowo rozłożonych zbiorów danych. Jego zaletą jest niskie zużycie pamięci oraz możliwość sortowania w miejscu (in-place), co oznacza, że nie wymaga dodatkowej przestrzeni poza rekurencyjnym stosowaniem wywołań. Algorytm ten jest szeroko stosowany w aplikacjach bazodanowych, systemach operacyjnych i analizie danych."
  },
  {
    "id": "inf04-163",
    "kat": "cpp",
    "tresc": "Która z wymienionych sytuacji stanowi naruszenie praw autorskich?",
    "odpowiedzi": [
      "Udostępnianie filmu objętego prawami autorskimi bez zgody właściciela",
      "Używanie programu typu open-source zgodnie z warunkami licencji",
      "Nabycie licencji na oprogramowanie",
      "Tworzenie kopii zapasowej legalnie zakupionego programu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Publikowanie filmu chronionego prawami autorskimi bez zgody właściciela jest naruszeniem praw autorskich. Prawa autorskie chronią twórców przed nieuprawnionym kopiowaniem, dystrybucją i rozpowszechnianiem ich dzieł. W przypadku filmów, muzyki czy oprogramowania, każde użycie bez odpowiednich licencji lub zgody właściciela jest niezgodne z prawem. Twórcy mają prawo do wynagrodzenia za swoją pracę, a naruszenia mogą skutkować wysokimi grzywnami, a nawet postępowaniem sądowym. Przestrzeganie praw autorskich wspiera rozwój kultury i technologii, chroniąc interesy twórców."
  },
  {
    "id": "inf04-164",
    "kat": "testy",
    "tresc": "Co to jest dokumentacja instruktażowa programu?",
    "odpowiedzi": [
      "Instrukcją opisującą, jak używać funkcji programu",
      "Dokumentem przedstawiającym plany rozwoju oprogramowania",
      "Kolekcją testów jednostkowych oraz ich wyników",
      "Zbiorem szczegółów technicznych dotyczących kodu źródłowego"
    ],
    "poprawna": 0,
    "wyjasnienie": "Instrukcja wyjaśniająca, jak korzystać z funkcji programu, to podstawowy element dokumentacji pomocy programu. Tego rodzaju dokumentacja jest skierowana do użytkowników końcowych i zawiera opisy interfejsu, funkcji oraz dostępnych narzędzi. Instrukcja użytkownika może obejmować zrzuty ekranu, filmy instruktażowe oraz FAQ (często zadawane pytania), co ułatwia szybkie wdrożenie w obsługę aplikacji. Celem dokumentacji pomocy jest nie tylko wyjaśnienie podstawowych funkcji programu, ale także zwiększenie komfortu użytkownika i minimalizacja problemów związanych z obsługą oprogramowania. Przejrzysta i dobrze napisana instrukcja wpływa na pozytywne doświadczenia użytkowników, redukując liczbę zgłoszeń do działu wsparcia technicznego."
  },
  {
    "id": "inf04-165",
    "kat": "mobile",
    "tresc": "Który z wymienionych elementów UI w aplikacjach mobilnych jest odpowiedzialny za przechodzenie pomiędzy ekranami?",
    "odpowiedzi": [
      "Navigation Drawer",
      "ListView",
      "Przycisk",
      "Pasek narzędziowy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Navigation Drawer to jeden z najczęściej stosowanych komponentów interfejsu użytkownika w aplikacjach mobilnych na platformie Android. Pozwala na stworzenie bocznego menu nawigacyjnego, które użytkownik może wysunąć z lewej (lub rzadziej z prawej) krawędzi ekranu. Drawer umożliwia szybki dostęp do różnych sekcji aplikacji, co poprawia nawigację i organizację interfejsu. Navigation Drawer jest szeroko wykorzystywany w aplikacjach mobilnych takich jak Gmail, YouTube czy Google Maps, ponieważ zapewnia przejrzysty i intuicyjny sposób poruszania się po aplikacji, zachowując minimalistyczny wygląd interfejsu. Dzięki niemu użytkownik ma dostęp do wielu opcji bez konieczności zaśmiecania głównego ekranu aplikacji przyciskami nawigacyjnymi. W Android Studio Navigation Drawer można zaimplementować poprzez gotowe szablony lub za pomocą komponentu DrawerLayout."
  },
  {
    "id": "inf04-166",
    "kat": "web",
    "tresc": "Który z poniższych opisów najlepiej charakteryzuje Node.js?",
    "odpowiedzi": [
      "Środowisko uruchomieniowe JavaScript poza przeglądarką, używające silnika V8 z Chrome",
      "System zarządzania bazami danych NoSQL",
      "Biblioteka do tworzenia interfejsów użytkownika w aplikacjach webowych",
      "Framework do budowania aplikacji mobilnych przy użyciu JavaScript"
    ],
    "poprawna": 0,
    "wyjasnienie": "Node.js to środowisko uruchomieniowe JavaScript, które działa na serwerze, a nie tylko w przeglądarkach. Jest zbudowane na silniku V8, który jest również używany w przeglądarce Google Chrome. Dzięki temu, Node.js pozwala na wykonywanie kodu JavaScript na serwerze, co otwiera nowe możliwości dla programistów. Aplikacje napisane w Node.js są zazwyczaj asynchroniczne i oparte na zdarzeniach, co sprawia, że są one wydajne i responsywne. Przykłady zastosowania Node.js obejmują tworzenie serwisów webowych, API oraz aplikacji w czasie rzeczywistym, jak czaty czy gry online. Node.js zapewnia również bogaty ekosystem bibliotek i frameworków, takich jak Express.js, co pozwala na szybkie i efektywne tworzenie aplikacji. Zastosowanie standardów, takich jak RESTful API, w połączeniu z architekturą mikroserwisów, jest przykładami dobrych praktyk przy używaniu Node.js w projektach komercyjnych."
  },
  {
    "id": "inf04-167",
    "kat": "bhp",
    "tresc": "Cytat przedstawia charakterystykę metodyki RAD. Pełne znaczenie tego skrótu można przetłumaczyć na język polski jako:",
    "odpowiedzi": [
      "środowisko szybkiego rozwoju aplikacji",
      "zintegrowane środowisko programistyczne",
      "środowisko refaktoryzacji aplikacji",
      "prototypowanie wsparte testami jednostkowymi"
    ],
    "poprawna": 0,
    "wyjasnienie": "RAD, czyli Rapid Application Development, tłumaczy się na polski najczęściej jako „środowisko szybkiego rozwoju aplikacji” albo „metodyka szybkiego wytwarzania oprogramowania”. To podejście stawia na błyskawiczne prototypowanie i szybkie iteracje zamiast długiego, formalnego planowania. Bardziej niż na dokumentacji, skupia się na tworzeniu działających wersji aplikacji, które można testować i na bieżąco modyfikować zgodnie z tym, czego oczekuje klient lub zespół użytkowników. W praktyce, przykładowy projekt w RAD to np. budowa aplikacji, gdzie klient dostaje wstępny prototyp po tygodniu, a nie po miesiącu - i od razu może zgłaszać uwagi. Bardzo często stosuje się narzędzia typu CASE (Computer-Aided Software Engineering), które pozwalają szybko generować kod i prototypy GUI bez żmudnego pisania wszystkiego od zera. W świecie profesjonalnych firm IT, RAD jest chętnie wykorzystywany, kiedy czas wdrożenia jest kluczowy, na przykład w startupach, które muszą szybko przetestować swój pomysł rynkowy. Moim zdaniem, nawet jeśli nie wszystkie projekty się do tego nadają, to znajomość RAD jest bardzo przydatna dla każdego programisty - pozwala lepiej zrozumieć, jak można pracować zwinnie i elastycznie, bez zbędnego formalizmu. RAD to nie tylko metodyka, ale też praktyczny styl myślenia o aplikacjach - szybciej, więcej, elastyczniej. Warto się tym zainteresować, szczególnie jeśli komuś zależy na czasie i wczesnych efektach pracy.",
    "trescHtml": "Cytat przedstawia charakterystykę metodyki RAD. Pełne znaczenie tego skrótu można przetłumaczyć na język polski jako: <br><br> <table><tr><td>...(RAD)..., is both a general term for adaptive software development approaches, and the name for James Martin&#x27;s method of rapid development. In general, RAD approaches to software development put less emphasis on planning and more emphasis on an adaptive process. Prototypes are often used in addition to or sometimes even instead of design specifications. Źródło: https://en.wikipedia.org/</td></tr></table>"
  },
  {
    "id": "inf04-168",
    "kat": "algo",
    "tresc": "Jaką wartość dziesiętną reprezentuje liczba binarna 1010?",
    "odpowiedzi": [
      "10",
      "8",
      "14",
      "12"
    ],
    "poprawna": 0,
    "wyjasnienie": "Liczba binarna 1010 to wartość dziesiętna, która wynosi 10. Aby dokonać konwersji liczby binarnej na system dziesiętny, należy zrozumieć, że każda cyfra w systemie binarnym reprezentuje potęgę liczby 2, zaczynając od prawej strony, gdzie najniższa pozycja ma wartość 2^0. W przypadku 1010, mamy następujące pozycje: 1 * 2^3 (co daje 8), 0 * 2^2 (co daje 0), 1 * 2^1 (co daje 2) oraz 0 * 2^0 (co daje 0). Sumując te wartości: 8 + 0 + 2 + 0, otrzymujemy 10. W praktyce konwersja z systemu binarnego na dziesiętny jest niezwykle przydatna w programowaniu i elektronice, gdzie liczby binarne są powszechnie stosowane. Przykładowo, w obliczeniach komputerowych oraz w projektowaniu układów cyfrowych, znajomość tych konwersji jest kluczowa. Odnosi się to również do standardów, takich jak IEEE 754, które definiują reprezentację liczb zmiennoprzecinkowych w formatach binarnych."
  },
  {
    "id": "inf04-169",
    "kat": "cpp",
    "tresc": "Jaka będzie wartość zmiennej x po wykonaniu poniższego kodu? let x = 0;\nfor (let i = 0;i < 10;i++) {\n  if (i % 2 === 0) continue;\n  x += i;\n}",
    "odpowiedzi": [
      "25",
      "45",
      "20",
      "30"
    ],
    "poprawna": 0,
    "wyjasnienie": "Instrukcja continue pomija dodawanie do x dla parzystych wartości i, więc sumowane są tylko nieparzyste liczby od 1 do 9, czyli 1+3+5+7+9, co daje 25."
  },
  {
    "id": "inf04-170",
    "kat": "web",
    "tresc": "Co to jest XSS (Cross-Site Scripting)?",
    "odpowiedzi": [
      "Luka bezpieczeństwa pozwalająca na wstrzyknięcie złośliwego kodu do stron przeglądanych przez innych użytkowników",
      "Protokół komunikacyjny używany w aplikacjach internetowych",
      "Framework do tworzenia responsywnych stron internetowych",
      "Technika optymalizacji kodu JavaScript do zwiększenia wydajności strony"
    ],
    "poprawna": 0,
    "wyjasnienie": "Cross-Site Scripting (XSS) to luka bezpieczeństwa, która umożliwia atakującym wstrzykiwanie złośliwego kodu JavaScript do stron internetowych, które są następnie przeglądane przez innych użytkowników. W wyniku tego ataku, złośliwy kod może być wykonany w kontekście przeglądarki ofiary, co może prowadzić do kradzieży sesji, danych osobowych, czy też przejęcia kontroli nad kontem użytkownika. Aby zapobiegać XSS, programiści powinni stosować techniki takie jak walidacja i oczyszczanie danych wejściowych, a także korzystanie z nagłówków HTTP, takich jak Content Security Policy (CSP). Przykładem może być sytuacja, gdy aplikacja webowa przyjmuje dane w formularzach bez odpowiedniego sprawdzenia, co pozwala na umieszczenie skryptu, który zyskuje dostęp do cookies użytkownika. Zrozumienie i zabezpieczenie się przed XSS jest kluczowe w kontekście budowania bezpiecznych aplikacji webowych, co jest zgodne z najlepszymi praktykami branżowymi."
  },
  {
    "id": "inf04-171",
    "kat": "sql",
    "tresc": "Jakie narzędzie można wykorzystać do stworzenia mobilnej aplikacji cross-platform w języku C#?",
    "odpowiedzi": [
      "platformę Xamarin",
      "bibliotekę React Native",
      "środowisko Android Studio",
      "środowisko XCode"
    ],
    "poprawna": 0,
    "wyjasnienie": "Platforma Xamarin to naprawdę ciekawe narzędzie, które pozwala tworzyć aplikacje mobilne na różne platformy (np. Android, iOS) przy użyciu języka C#. Z mojego doświadczenia wynika, że Xamarin jest bardzo ceniony wśród programistów, którzy już znają .NET, bo w zasadzie pozwala używać tej samej logiki biznesowej w kodzie na wszystkie ważne systemy mobilne. To znacznie przyspiesza pracę, bo nie musisz oddzielnie pisać aplikacji na iOS i Androida, tylko duża część kodu jest współdzielona - zwłaszcza modele danych, logika, a nawet część interfejsu jeśli korzystasz z Xamarin.Forms. Przykładowo, budując prostą aplikację do zarządzania zadaniami, można stworzyć praktycznie cały kod w C#, a potem tylko lekko dostosować szczegóły UI pod każdą platformę. Co ważne, Xamarin udostępnia dostęp do natywnych API każdego systemu przez tzw. bindings, więc nie jesteś ograniczony do najprostszych scenariuszy. Microsoft mocno wspiera to rozwiązanie, a jego integracja z Visual Studio jest naprawdę wygodna. Moim zdaniem, jeśli ktoś zna C# i chce robić mobilki, to Xamarin jest jednym z rozsądniejszych wyborów. Oczywiście, obecnie coraz większą popularność zdobywa .NET MAUI, czyli następca Xamarin.Forms, który idzie jeszcze dalej i oferuje wsparcie również dla desktopów. Ale w praktyce, znajomość Xamarina to wciąż bardzo przydatna rzecz."
  },
  {
    "id": "inf04-172",
    "kat": "testy",
    "tresc": "Przedstawione kody zawierają realizację funkcji oraz jeden zdefiniowany test automatyczny, który weryfikuje działanie funkcji w przypadku, gdy argumentem jest liczba ujemna. W miejsce kropek należy dodać drugi test, który sprawdzi funkcjonalność funkcji, kiedy argumentem jest liczba dodatnia. Który z poniższych kodów jest odpowiedni do tego testu?",
    "odpowiedzi": [
      "Odpowiedź C",
      "Odpowiedź A",
      "Odpowiedź B",
      "Odpowiedź D"
    ],
    "poprawna": 0,
    "wyjasnienie": "Poprawna odpowiedź to C ponieważ funkcja fun1 zwraca liczbę taką jaka jest z wyjątkiem sytuacji gdy liczba jest ujemna wtedy zwraca jej wartość bezwzględną Test C sprawdza wartość dodatnią 2 gdzie rezultat jest zgodny z oczekiwaniami i funkcja zwraca 2 co jest poprawnym wynikiem To testowanie zgodne z zasadą jednostkowych testów gdzie ważne jest aby funkcje były testowane na różne przypadki brzegowe w tym na wartości ujemne i dodatnie Implementacja jednostkowych testów pozwala na automatyczne sprawdzanie poprawności działania kodu co jest dobrą praktyką w programowaniu Szczególnie ważne jest aby testować funkcje krytyczne i te które mają potencjał do wystąpienia błędów związanych z nieoczekiwanymi danymi wejściowymi Przykład ten pokazuje jak ważne jest aby testy były dokładne i pokrywały różnorodne scenariusze użytkowania co pozwala na wczesne wychwycenie błędów i zapewnienie stabilności aplikacji W tej sytuacji testując wartość 2 zapewniamy że funkcja zachowuje się poprawnie dla wartości dodatnich co jest zgodne z oczekiwaniami programistycznymi",
    "trescHtml": "Przedstawione kody zawierają realizację funkcji oraz jeden zdefiniowany test automatyczny, który weryfikuje działanie funkcji w przypadku, gdy argumentem jest liczba ujemna. W miejsce kropek należy dodać drugi test, który sprawdzi funkcjonalność funkcji, kiedy argumentem jest liczba dodatnia. Który z poniższych kodów jest odpowiedni do tego testu? <br><br> <table><tr><td colspan=\"2\">export function fun1(number) {\n    if (number &lt; 0)\n        number = number * (-1);\n    return number;\n}</td><td colspan=\"2\">describe(&#x27;fun1&#x27;, () =&gt; {\n    it(&#x27;test1&#x27;, () =&gt; {\n        const result = fun1(-1);\n        expect(result).toBe(1);\n    })\n    ...\n})</td></tr><tr><td>it(&#x27;test2&#x27;, () =&gt; {\n    const result = fun1(1);\n    expect(result).toBe(result+1);\n})</td><td>A.</td><td>it(&#x27;test2&#x27;, () =&gt; {\n    const result = fun1(2);\n    expect(result).toBe(-2);\n})</td><td>B.</td></tr><tr><td>it(&#x27;test2&#x27;, () =&gt; {\n    const result = fun1(2);\n    expect(result).toBe(2);\n})</td><td>C.</td><td>it(&#x27;test2&#x27;, () =&gt; {\n    const result = fun1(1);\n    expect(result).toBe(-1);\n})</td><td>D.</td></tr></table>"
  },
  {
    "id": "inf04-173",
    "kat": "cpp",
    "tresc": "Wskaż fragment kodu, który wykreuje przedstawioną kontrolkę?",
    "odpowiedzi": [
      "Kod3",
      "Kod1",
      "Kod2",
      "Kod4"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiednim kodem do wygenerowania przedstawionej kontrolki jest Kod3 który korzysta z klasy RatingBar w Androidzie. RatingBar to bardzo przydatny element interfejsu użytkownika pozwalający użytkownikom na ocenę w skali gwiazdek. W tym przypadku RatingBar posiada atrybut android:rating ustawiony na 2.5 co oznacza że kontrolka wyświetli dwie pełne gwiazdki i jedną połowę co odpowiada przedstawionej grafice. Dodatkowo atrybut android:progressTint ustawiony na #4682B4 zmienia kolor gwiazdek na niebieski. Użycie RatingBar jest standardową praktyką w aplikacjach mobilnych dla zbierania opinii użytkowników. Ważne jest aby pamiętać że RatingBar może być konfigurowany do obsługi różnych wartości minimalnych i maksymalnych oraz do dostosowywania wyglądu za pomocą stylów i tematów. Dobrym zwyczajem jest dbanie o czytelność i intuicyjność interfejsu co osiąga się m.in. przez odpowiednie oznaczanie i rozmieszczanie kontrolek takich jak RatingBar.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53862.jpg"
    }
  },
  {
    "id": "inf04-174",
    "kat": "algo",
    "tresc": "Jaka jest złożoność obliczeniowa poniższego algorytmu?",
    "odpowiedzi": [
      "O(n³)",
      "O(n log n)",
      "O(n²)",
      "O(n)"
    ],
    "poprawna": 0,
    "wyjasnienie": "Trzy zagnieżdżone pętle, z których każda wykonuje się n razy, dają łączną liczbę operacji proporcjonalną do n podniesionego do trzeciej potęgi, czyli złożoność O(n³).",
    "trescHtml": "Jaka jest złożoność obliczeniowa poniższego algorytmu?\n<pre>for (int i = 0; i &lt; n; i++) {\n    for (int j = 0; j &lt; n; j++) {\n        for (int k = 0; k &lt; n; k++) {\n            array[i][j][k] = i + j + k;\n        }\n    }\n}</pre>"
  },
  {
    "id": "inf04-175",
    "kat": "testy",
    "tresc": "Jaki typ testów ocenia funkcjonalność aplikacji z punktu widzenia użytkownika końcowego?",
    "odpowiedzi": [
      "Testy użyteczności",
      "Testy zgodności",
      "Testy obciążeniowe",
      "Testy funkcjonalne"
    ],
    "poprawna": 0,
    "wyjasnienie": "Testy użyteczności to kluczowy element w procesie tworzenia aplikacji, który koncentruje się na analizie i ocenie interakcji użytkownika z produktem. Celem testów użyteczności jest sprawdzenie, jak łatwa i intuicyjna w obsłudze jest aplikacja, czy użytkownik jest w stanie efektywnie osiągnąć swoje cele oraz jakie są potencjalne bariery w korzystaniu z aplikacji. Testy te dostarczają cennych informacji na temat UX (User Experience) i pozwalają na wczesne wykrycie problemów związanych z designem oraz funkcjonalnością."
  },
  {
    "id": "inf04-176",
    "kat": "cpp",
    "tresc": "Jakie są różnice między kompilatorem a interpretem?",
    "odpowiedzi": [
      "Kompilator przekształca kod źródłowy na język maszynowy przed uruchomieniem aplikacji",
      "Kompilator przetwarza kod na język maszynowy w momencie jego wykonywania",
      "Interpreter tworzy plik wykonywalny, który funkcjonuje niezależnie od otoczenia",
      "Interpreter konwertuje kod źródłowy na język maszynowy przed jego kompilacją"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kompilator zamienia kod źródłowy na język maszynowy zanim program się uruchomi. W efekcie dostajemy plik wykonywalny, taki jak .exe w Windowsie. To fajne, bo po skompilowaniu aplikacja działa samodzielnie i nie potrzeba jej tłumaczyć od nowa. Dzięki temu programy, które są skompilowane, są zazwyczaj dużo szybsze i lepiej zoptymalizowane niż te, które są interpretowane. Warto wiedzieć, że kompilatory są wykorzystywane w językach takich jak C, C++ czy Java. Kompilacja ma też tę zaletę, że można wykrywać błędy jeszcze przed uruchomieniem programu, co jest naprawdę przydatne."
  },
  {
    "id": "inf04-177",
    "kat": "cpp",
    "tresc": "Zestaw operatorów przedstawiony poniżej należy do kategorii operatorów:",
    "odpowiedzi": [
      "arytmetycznych",
      "logicznymi",
      "porównawczymi",
      "przypisania"
    ],
    "poprawna": 0,
    "wyjasnienie": "Operatorzy tacy jak *, /, ++, -- czy % należą do grupy operatorów arytmetycznych, ponieważ służą bezpośrednio do wykonywania operacji matematycznych na liczbach. To właśnie dzięki nim programista może realizować podstawowe działania, takie jak mnożenie, dzielenie, inkrementacja, dekrementacja oraz obliczanie reszty z dzielenia. W praktyce codziennej, np. przy obliczeniach faktur, przetwarzaniu danych liczbowych czy algorytmach związanych z obliczaniem średnich, te operatory są wręcz niezastąpione. Moim zdaniem bez solidnego zrozumienia operatorów arytmetycznych trudno ruszyć dalej w programowaniu, bo pojawiają się niemal we wszystkich zadaniach, od najprostszych po najbardziej zaawansowane. Warto też pamiętać, że zgodnie ze standardami języków takich jak C++, Java czy Python, te operatory mają swoje określone priorytety i kolejność wykonywania, którą trzeba znać, żeby uniknąć błędów logicznych. Przykładowo, operator ++ jest często wykorzystywany w pętlach do zwiększania wartości liczników, a % pozwala sprawdzić parzystość liczby. Osobiście uważam, że nawet jeśli na początku wydają się proste, to ich niuanse, np. różnice między ++i a i++, potrafią zaskoczyć, szczególnie w bardziej złożonych wyrażeniach.",
    "trescHtml": "Zestaw operatorów przedstawiony poniżej należy do kategorii operatorów: <pre>*      /      ++      --      %</pre>"
  },
  {
    "id": "inf04-178",
    "kat": "web",
    "tresc": "Które narzędzie służy do zarządzania zależnościami w projekcie JavaScript?",
    "odpowiedzi": [
      "npm",
      "git",
      "postman",
      "docker"
    ],
    "poprawna": 0,
    "wyjasnienie": "npm, czyli Node Package Manager, jest kluczowym narzędziem w ekosystemie JavaScript, którego głównym celem jest zarządzanie zależnościami projektów. Umożliwia to instalowanie, aktualizowanie oraz usuwanie paczek (modułów), które są niezbędne do budowy aplikacji. Przykładowo, jeśli twój projekt wymaga biblioteki React, możesz ją łatwo zainstalować za pomocą polecenia `npm install react`, co automatycznie dodaje ją do pliku 'package.json', co ułatwia późniejsze zarządzanie wersjami. Dodatkowo, npm wspiera skrypty, co pozwala na automatyzację wielu procesów, takich jak testowanie czy budowanie aplikacji. Stosowanie npm jest zgodne z najlepszymi praktykami, ponieważ pozwala na utrzymanie spójności w projekcie oraz ułatwia współpracę zespołową, ułatwiając innym programistom instalowanie tych samych zależności w identycznych wersjach. Obecnie npm jest standardem wśród menedżerów pakietów dla JavaScript, co czyni go niezbędnym narzędziem dla każdego developera."
  },
  {
    "id": "inf04-179",
    "kat": "oop",
    "tresc": "Jakie zasady stosuje programowanie obiektowe?",
    "odpowiedzi": [
      "Rozwiązywanie problemów poprzez modelowanie ich przy pomocy klas i obiektów",
      "Podział kodu na funkcje i procedury",
      "Tworzenie aplikacji z wykorzystaniem relacyjnych baz danych",
      "Zastosowanie wyłącznie algorytmów heurystycznych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Programowanie obiektowe polega na rozwiązywaniu problemów poprzez modelowanie ich za pomocą klas i obiektów. Klasy definiują strukturę i zachowanie obiektów, które są instancjami tych klas. Obiekty przechowują stan (dane) w polach i realizują funkcjonalność poprzez metody. Programowanie obiektowe pozwala na odwzorowanie rzeczywistych systemów, dziedziczenie cech, polimorfizm oraz hermetyzację danych, co prowadzi do bardziej modułowego i skalowalnego kodu. Przykłady języków obiektowych to C++, Java i Python."
  },
  {
    "id": "inf04-180",
    "kat": "sprzet",
    "tresc": "Złośliwe oprogramowanie stworzone w celu przyznania hakerom uprawnień administracyjnych do komputera ofiary bez jej świadomości, to",
    "odpowiedzi": [
      "rootkit",
      "robak",
      "keylogger",
      "wirus"
    ],
    "poprawna": 0,
    "wyjasnienie": "Rootkit to specyficzny rodzaj złośliwego oprogramowania, który został stworzony właśnie po to, żeby uzyskać i utrzymać nieautoryzowane uprawnienia administracyjne na systemie ofiary, a jednocześnie pozostać jak najbardziej niezauważonym. W praktyce, rootkit pozwala atakującemu przejąć pełną kontrolę nad komputerem - może wtedy instalować inne szkodliwe programy, kraść dane czy omijać zabezpieczenia bez wiedzy użytkownika. Co ważne, rootkity są często wykorzystywane przez cyberprzestępców do tzw. eskalacji uprawnień, czyli podniesienia poziomu dostępu z konta zwykłego użytkownika do administratora (roota), co w świecie Linuksa i Unixa jest dość powszechną strategią. Moim zdaniem, to jeden z najtrudniejszych do wykrycia typów malware - potrafi modyfikować systemowe procesy, a nawet podszywać się pod pliki systemowe, co sprawia, że standardowe antywirusy często go nie wykrywają. W branży IT mówi się wręcz o konieczności korzystania z zaawansowanych narzędzi forensics, np. rootkit detectors i regularnym monitorowaniu integralności systemu, zgodnie z zaleceniami CIS Controls. Jeśli ktoś chce się dobrze zabezpieczyć, to naprawdę warto zwracać uwagę na nieoczywiste symptomy: podejrzane procesy, zmiany w kluczowych plikach systemowych czy dziwne aktywności sieciowe. Rootkit to prawdziwy koszmar administratorów i świetny „przykład z życia” na to, jak ważna jest segmentacja uprawnień i stosowanie zasady najmniejszych uprawnień."
  },
  {
    "id": "inf04-181",
    "kat": "web",
    "tresc": "Która z poniższych nie jest poprawną metodą HTTP?",
    "odpowiedzi": [
      "SEARCH",
      "GET",
      "DELETE",
      "POST"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź SEARCH jest prawidłowa, ponieważ metoda ta nie jest uznawana za standardową metodę HTTP określoną w dokumentach specyfikacji HTTP. W protokole HTTP, który jest podstawą komunikacji w Internecie, istnieje zestaw standardowych metod, takich jak GET, POST i DELETE. GET służy do pobierania zasobów z serwera, POST do wysyłania danych na serwer, a DELETE do usuwania zasobów. Metoda SEARCH nie znajduje się w dokumentacji IETF dotyczącej HTTP, co oznacza, że nie jest zdefiniowana ani szeroko stosowana w praktyce. Warto zwrócić uwagę na to, że standardowe metody HTTP są kluczowe w projektowaniu API oraz architekturze aplikacji webowych, ponieważ zapewniają one spójność i przewidywalność w interakcji z serwerami. Znajomość tych metod jest niezbędna dla programistów pracujących z RESTful API, gdzie poprawne użycie metod HTTP ma kluczowe znaczenie dla efektywności i bezpieczeństwa aplikacji."
  },
  {
    "id": "inf04-182",
    "kat": "testy",
    "tresc": "Jakie narzędzie jest najbardziej odpowiednie do identyfikacji błędów w trakcie działania programu?",
    "odpowiedzi": [
      "Debugger",
      "Interpreter",
      "Linker",
      "Kompilator"
    ],
    "poprawna": 0,
    "wyjasnienie": "Debugger to narzędzie przeznaczone do wyszukiwania błędów w czasie wykonywania programu. Pozwala na zatrzymywanie aplikacji w wybranych miejscach, analizowanie wartości zmiennych i śledzenie przepływu sterowania, co umożliwia szybkie wykrywanie błędów logicznych i błędów czasu wykonania. Debugger jest niezbędny w procesie rozwoju oprogramowania, ponieważ pomaga programistom w zrozumieniu, jak ich kod działa w rzeczywistości i jak różne warunki wpływają na jego funkcjonowanie."
  },
  {
    "id": "inf04-183",
    "kat": "sql",
    "tresc": "Który z wymienionych przykładów przedstawia typ rekordowy?",
    "odpowiedzi": [
      "struct w języku C++",
      "float w języku C",
      "int w języku Python",
      "bool w języku Java"
    ],
    "poprawna": 0,
    "wyjasnienie": "Typ 'struct' w języku C++ jest przykładem typu rekordowego, który pozwala na grupowanie zmiennych różnego typu pod jedną nazwą. Struktury pozwalają na przechowywanie powiązanych danych, np. informacji o pracowniku (imię, nazwisko, wiek) w jednym obiekcie. Struktury są kluczowe w programowaniu proceduralnym i obiektowym, umożliwiając efektywne zarządzanie danymi złożonymi. Typy rekordowe pozwalają na budowanie bardziej złożonych i zorganizowanych aplikacji, co zwiększa ich czytelność i ułatwia zarządzanie kodem."
  },
  {
    "id": "inf04-184",
    "kat": "web",
    "tresc": "Jakie są kluczowe korzyści z wykorzystania frameworków podczas programowania aplikacji desktopowych?",
    "odpowiedzi": [
      "Skracają czas tworzenia aplikacji dzięki gotowym komponentom i narzędziom",
      "Redukują zapotrzebowanie na pamięć operacyjną aplikacji",
      "Gwarantują dostęp do niskopoziomowego kodu systemowego",
      "Ułatwiają kontrolę nad wersjami systemu operacyjnego"
    ],
    "poprawna": 0,
    "wyjasnienie": "Jedną z głównych zalet stosowania frameworków w programowaniu aplikacji desktopowych jest znaczne skrócenie czasu tworzenia oprogramowania dzięki gotowym komponentom i narzędziom. Frameworki dostarczają struktury, która standaryzuje rozwój aplikacji i minimalizuje konieczność pisania kodu od podstaw. Frameworki takie jak WPF, Qt czy Electron umożliwiają szybkie tworzenie interfejsów użytkownika, obsługę zdarzeń oraz integrację z bazami danych i API. Ponadto frameworki wspierają modularność i umożliwiają łatwe zarządzanie dużymi projektami, co przekłada się na lepszą organizację kodu i wyższą jakość oprogramowania."
  },
  {
    "id": "inf04-185",
    "kat": "web",
    "tresc": "Który framework jest powszechnie wykorzystywany do tworzenia aplikacji internetowych w języku Python?",
    "odpowiedzi": [
      "Django",
      "React.js",
      "ASP.NET Core",
      "Angular"
    ],
    "poprawna": 0,
    "wyjasnienie": "Django to framework stworzony specjalnie do budowy aplikacji webowych w języku Python. Jest jednym z najbardziej popularnych i zaawansowanych frameworków typu full-stack, który oferuje szeroki wachlarz narzędzi umożliwiających szybkie i efektywne tworzenie aplikacji internetowych. Django pozwala na tworzenie aplikacji zgodnych z zasadą DRY (Don't Repeat Yourself), co oznacza minimalizację powtarzalnego kodu. Posiada wbudowany panel administracyjny, system ORM (Object-Relational Mapping) oraz zabezpieczenia przed atakami CSRF i XSS. Dzięki Django programiści mogą skupić się na rozwijaniu logiki biznesowej, a nie na konfiguracji podstawowych funkcji aplikacji, co znacznie skraca czas wdrożenia gotowego produktu."
  },
  {
    "id": "inf04-186",
    "kat": "sieci",
    "tresc": "Która zasada zwiększa bezpieczeństwo w sieci?",
    "odpowiedzi": [
      "Korzystanie z mocnych, unikalnych haseł",
      "Zaniedbywanie aktualizacji systemu operacyjnego",
      "Dzielnie się hasłami z przyjaciółmi",
      "Pobieranie plików z niepewnych źródeł"
    ],
    "poprawna": 0,
    "wyjasnienie": "Używanie silnych, unikalnych haseł jest fundamentalną zasadą poprawiającą bezpieczeństwo w sieci. Silne hasło to takie, które składa się z co najmniej 12 znaków, zawiera wielkie i małe litery, cyfry oraz znaki specjalne. Takie hasła są trudne do złamania przez ataki brute force, które wykorzystują algorytmy do próbowania różnych kombinacji znaków. Przykładem silnego hasła może być 'P@ssw0rd!2023', które łączy różnorodne typy znaków. Używanie unikalnych haseł dla różnych kont jest równie ważne, ponieważ w przypadku naruszenia bezpieczeństwa jednego konta, inne pozostają zabezpieczone. Standardy takie jak NIST (National Institute of Standards and Technology) zalecają tworzenie haseł w sposób, który ogranicza ich przewidywalność. Narzędzia do zarządzania hasłami, takie jak LastPass czy 1Password, mogą pomóc w generowaniu i przechowywaniu silnych haseł, co dodatkowo redukuje ryzyko. Stosowanie tej zasady jest kluczowe w kontekście ochrony danych osobowych oraz zapobiegania kradzieży tożsamości."
  },
  {
    "id": "inf04-187",
    "kat": "algo",
    "tresc": "Technika konstruowania algorytmu polegająca na rozbiciu na dwa lub więcej mniejszych podproblemów, aż do momentu, gdy ich części będą wystarczająco proste do bezpośredniego rozwiązania, nosi nazwę:",
    "odpowiedzi": [
      "dziel i zwyciężaj",
      "najkrótszej trasy",
      "komiwojażera",
      "heurystycznej"
    ],
    "poprawna": 0,
    "wyjasnienie": "Technika „dziel i zwyciężaj” (ang. divide and conquer) to jedno z tych podejść, które moim zdaniem warto naprawdę dobrze rozumieć, bo spotyka się je praktycznie wszędzie w informatyce. Chodzi tutaj o rozbijanie dużego problemu na mniejsze, bardziej strawne kawałki, które rozwiązujemy niezależnie, a potem składamy wyniki w całość. To bardzo eleganckie, bo pozwala np. mocno uprościć złożone zadania, a przy okazji często optymalizuje czas działania algorytmu. Przykładem mogą być sortowanie szybkie (quicksort) czy sortowanie przez scalanie (merge sort). W praktyce branżowej, kiedy pracuje się nad dużymi systemami albo algorytmami operującymi na wielkich zbiorach danych, taki sposób myślenia bardzo się przydaje, bo pozwala łatwo podzielić pracę nawet między kilku programistów. Standardy branżowe, zwłaszcza w kontekście rozwiązań algorytmicznych czy projektowania systemów, promują właśnie takie modularne podejście. Sam kiedyś przekonałem się, że dużo łatwiej jest testować i utrzymywać kod, kiedy trzyma się tej zasady. Fajnie wiedzieć, że często to właśnie „dziel i zwyciężaj” leży u podstaw wielu struktur danych, algorytmów wyszukiwania czy nawet analizy obrazu, nie tylko w typowym programowaniu. Warto pamiętać, że to nie tylko teoria - w codziennej pracy taki styl rozwiązywania problemów pozwala szybciej wychwytywać i naprawiać błędy, a to przecież kluczowe w projektach IT."
  },
  {
    "id": "inf04-188",
    "kat": "bhp",
    "tresc": "Zaprezentowany symbol odnosi się do",
    "odpowiedzi": [
      "domeny publicznej",
      "praw autorskich",
      "Creative Commons",
      "prawa cytatu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Ten symbol to międzynarodowe oznaczenie domeny publicznej - często nazywany jest też symbolem Public Domain. Moim zdaniem to bardzo przydatna rzecz, bo jednoznacznie komunikuje, że utwór nie jest chroniony prawem autorskim, więc można go swobodnie wykorzystywać bez pytania kogokolwiek o zgodę. To szczególnie ważne, gdy pracujesz nad projektami komercyjnymi albo edukacyjnymi i musisz mieć pewność, że nie naruszasz czyichś praw. W praktyce spotkasz to oznaczenie na stronach z grafikami, muzyką czy tekstami, np. na Wikimedia Commons albo w niektórych bazach zdjęć stockowych - wtedy od razu wiesz, że możesz pobierać, edytować czy publikować materiał na własnych zasadach. Kluczowe jest jednak, żeby nie mylić tego symbolu z licencjami Creative Commons - tam nadal obowiązują konkretne warunki. W branży IT oraz przy pracy twórczej rozpoznawanie takich oznaczeń jest wręcz podstawą dobrych praktyk, bo znacząco minimalizuje ryzyko prawne. Z mojego doświadczenia wynika, że wielu początkujących myli domenę publiczną z wolnymi licencjami - a to nie to samo. Oznaczenie Public Domain jasno pokazuje: nie ma ograniczeń, korzystaj śmiało i nie musisz podawać autora, choć czasami jest to mile widziane z punktu widzenia etyki.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53786.jpg"
    }
  },
  {
    "id": "inf04-189",
    "kat": "mobile",
    "tresc": "Z podanej definicji pola licznik można wywnioskować, iż",
    "odpowiedzi": [
      "bieżąca wartość pola jest wspólna dla wszystkich instancji klasy",
      "bieżąca wartość pola jest wspólna dla wszystkich instancji klasy i nie może być zmieniana",
      "pole jest związane z określoną instancją klasy i jego wartość jest unikalna tylko dla tej instancji",
      "pole nie może być zmieniane w kodzie klasy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Prawidłowa odpowiedź wynika bezpośrednio z zastosowania słów kluczowych static oraz private w definicji pola licznik. W praktyce oznacza to, że zmienna licznik nie należy do konkretnej instancji klasy, ale do samej klasy jako całości. Innymi słowy - ilekroć tworzysz nowy obiekt typu MojaKlasa, to nie powstaje nowy licznik, tylko wszystkie te obiekty korzystają ze wspólnej „puli”. To zachowanie jest kluczowe na przykład wtedy, gdy chcemy zliczać, ile obiektów danej klasy zostało utworzonych - licznik rośnie globalnie, niezależnie od tego, ile razy utworzymy nową instancję. Często stosuje się takie pola w implementacjach wzorców projektowych typu singleton czy manager zasobów. Static wprowadza też pewną odpowiedzialność - trzeba pamiętać, że modyfikując licznik w jednym miejscu, od razu wypływa to na wszystkie potencjalne obiekty. Z mojego punktu widzenia, to świetny przykład na zrozumienie różnicy między polem statycznym (klasowym), a polem instancyjnym (prywatnym dla każdego obiektu osobno). Pole licznik jest także prywatne, więc bezpośredni dostęp do niego mają tylko metody tej klasy. Zwracam uwagę, że w wielu branżowych projektach takie podejście to wręcz standard, no i bardzo przydaje się, jeśli chcemy wdrożyć licznik globalnie dostępny lub przechowywać konfiguracje wspólne dla wszystkich instancji.",
    "trescHtml": "Z podanej definicji pola licznik można wywnioskować, iż <pre>class MojaKlasa\n{\n    private static int licznik;\n    ...</pre>"
  },
  {
    "id": "inf04-190",
    "kat": "cpp",
    "tresc": "Jaką wartość przyjmie etykieta label po wykonaniu poniższego kodu, gdy zostanie on uruchomiony po naciśnięciu przycisku w aplikacji?",
    "odpowiedzi": [
      "suma liczb parzystych z przedziału od 0 do 100",
      "suma liczb z przedziału od 0 do 100",
      "liczby z przedziału od 0 do 100",
      "liczby parzyste z przedziału od 0 do 100"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kod, który został podany w pytaniu, wykorzystuje pętlę for do obliczenia sumy wszystkich liczb parzystych z przedziału od 0 do 100 włącznie. Zmienna tmp pełni tutaj rolę akumulatora, który z każdą iteracją powiększa swoją wartość o kolejną liczbę parzystą. Startujemy od zera, a dzięki i+=2 pętla przechodzi tylko przez liczby parzyste (0, 2, 4, ..., 100). To bardzo typowy sposób, żeby wyliczyć sumę konkretnego zbioru liczb - w tym przypadku parzystych z określonego zakresu. Moim zdaniem warto zauważyć, że takie podejście świetnie sprawdza się w prostych kalkulatorach, prostych analizach danych czy nawet w grach, gdzie czasem trzeba sumować tylko wybrane wartości. W praktyce, szczególnie w większych projektach, lepiej opakować takie operacje w osobne metody lub korzystać np. z funkcji agregujących LINQ w C#. Ale zasada jest ta sama - najpierw określamy, co konkretnie chcemy sumować (tutaj: liczby parzyste), a potem realizujemy to w pętli. Ten fragment kodu jest też niezłym przykładem, jak optymalnie można przechodzić przez dane, jeśli nie musimy analizować wszystkich możliwych wartości (tutaj: wystarczy co drugi krok). Takie sumowanie przydaje się w pracy z raportami, zestawieniami i w miejscach, gdzie liczy się wydajność przetwarzania danych.",
    "trescHtml": "Jaką wartość przyjmie etykieta label po wykonaniu poniższego kodu, gdy zostanie on uruchomiony po naciśnięciu przycisku w aplikacji? <pre>private void Button_click(object sender, routedEventArgs e) {\n    int tmp = 0;\n    for (int i=0; i&lt;=100; i+=2) {\n        tmp += i;\n    }\n    label.Content = tmp;\n}</pre>"
  },
  {
    "id": "inf04-191",
    "kat": "oop",
    "tresc": "Który z wymienionych terminów dotyczy klasy, która stanowi podstawę dla innych klas, lecz nie może być tworzona w instancji?",
    "odpowiedzi": [
      "Klasa abstrakcyjna",
      "Klasa statyczna",
      "Klasa pochodna",
      "Klasa finalna"
    ],
    "poprawna": 0,
    "wyjasnienie": "Klasa abstrakcyjna to klasa, która nie może być instancjonowana i służy jako szablon dla innych klas. Definiuje ona ogólną strukturę oraz interfejs, który klasy pochodne muszą zaimplementować. Klasy abstrakcyjne mogą zawierać zarówno metody z ciałem (zdefiniowane), jak i metody czysto wirtualne (bez implementacji), które muszą być przesłonięte w klasach pochodnych. W C++ deklaracja czysto wirtualnej metody odbywa się za pomocą '= 0'. Klasa abstrakcyjna zapewnia spójność interfejsu i narzuca implementację określonych metod we wszystkich klasach dziedziczących, co prowadzi do bardziej przewidywalnego i bezpiecznego kodu."
  },
  {
    "id": "inf04-192",
    "kat": "mobile",
    "tresc": "Na ilustracji pokazano fragment emulacji iOS z elementem kontrolnym. Który fragment kodu XAML opisuje ten element?",
    "odpowiedzi": [
      "<Switch IsToggled= \"true\" />",
      "<Slider Maximum= \"255\" />",
      "<Entry IsPassword= \"true\" />",
      "<Stepper Increment= \"1\" />"
    ],
    "poprawna": 0,
    "wyjasnienie": "Przełącznik widoczny na zrzucie ekranu z systemem iOS odpowiada kontrolce Switch w XAML, a jego stan włączony lub wyłączony ustawia się przez właściwość IsToggled.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53757.png"
    }
  },
  {
    "id": "inf04-193",
    "kat": "oop",
    "tresc": "Która z wymienionych cech dotyczy klasy statycznej?",
    "odpowiedzi": [
      "Może zawierać wyłącznie statyczne pola i metody",
      "Nie może zawierać ani zmiennych, ani metod",
      "Jest automatycznie usuwana po zakończeniu działania programu",
      "Może być dziedziczona przez klasy potomne"
    ],
    "poprawna": 0,
    "wyjasnienie": "Klasa statyczna to klasa, która może zawierać tylko statyczne pola i metody. Tego rodzaju klasy są często wykorzystywane do implementacji narzędziowych funkcji, które nie wymagają tworzenia instancji obiektu. Klasy statyczne są typowe dla języków takich jak C# czy Java, gdzie mogą one pełnić rolę kontenerów na metody pomocnicze (np. klasa 'Math' w C#). Główną zaletą klas statycznych jest to, że można je wywoływać bez konieczności tworzenia instancji, co znacząco upraszcza kod i zwiększa jego czytelność. Klasy statyczne zapewniają również bezpieczeństwo w dostępie do danych, ponieważ eliminują ryzyko przypadkowego zmodyfikowania instancji obiektu."
  },
  {
    "id": "inf04-194",
    "kat": "oop",
    "tresc": "W przedstawionym filmie ukazano kreator interfejsu użytkownika, dla którego automatycznie powstaje",
    "odpowiedzi": [
      "kod XML",
      "obsługa przycisku ekranu dotykowego",
      "kod Java",
      "obsługa wciśniętego przycisku"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kod XML jest obecnie najczęściej stosowanym formatem do definiowania wyglądu interfejsów użytkownika w takich narzędziach jak Android Studio czy różnego rodzaju designery graficzne. Kiedy projektujesz layout aplikacji mobilnej albo desktopowej, duża część nowoczesnych narzędzi tworzy właśnie pliki XML, które następnie są interpretowane przez system w czasie uruchamiania aplikacji. Ułatwia to rozdzielenie logiki aplikacji od jej prezentacji, co wydaje się fundamentalne przy większych projektach. Moim zdaniem takie podejście daje ogromne korzyści - można łatwo modyfikować wygląd bez dotykania kodu źródłowego. W praktyce, jeśli używasz np. Android Studio, zbudujesz interfejs przeciągając przyciski czy pola tekstowe, a pod spodem dostaniesz czytelny plik XML. To przyspiesza pracę, zwiększa czytelność projektu i pozwala na późniejsze automatyczne generowanie dokumentacji albo testów interfejsu. Takie standardy są rekomendowane nie tylko przez Google, ale też szeroko stosowane w innych środowiskach, jak chociażby XAML w Microsoft czy FXML w JavaFX. Przezroczystość działania tych narzędzi sprawia, że łatwiej jest pracować zespołowo, bo każdy może szybko zorientować się w strukturze UI patrząc na XML-a. Samo generowanie kodu XML przez narzędzia graficzne to duży krok w kierunku lepszej organizacji pracy i zgodności ze współczesnymi praktykami branżowymi.",
    "media": {
      "kind": "video",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/inf04-194.mp4"
    }
  },
  {
    "id": "inf04-195",
    "kat": "algo",
    "tresc": "Który z poniższych kodów realizuje przedstawiony fragment algorytmu?",
    "odpowiedzi": [
      "Kod 3",
      "Kod 1",
      "Kod 2",
      "Kod 4"
    ],
    "poprawna": 0,
    "wyjasnienie": "Bardzo dobrze wychwycone! Kod 3 idealnie odwzorowuje logikę algorytmu przedstawioną na schemacie blokowym. Pętla while sprawdza warunek y != 100 i dopóki jest spełniony, wykonuje instrukcję y = a + b. Zarówno przebieg pętli, jak i wyjście z niej odpowiadają dokładnie temu, co prezentuje ten diagram blokowy - czyli wykonujemy przypisanie y = a + b, jeśli warunek jest prawdziwy, a gdy przestaje być, wychodzimy z pętli. Takie podejście jest bardzo typowe w programowaniu, nie tylko w szkolnych zadaniach, ale też w praktyce, gdy musimy powtarzać akcję do momentu spełnienia konkretnego warunku. Moim zdaniem, dobrze jest tutaj zauważyć, że pętle while są preferowane, gdy nie znamy z góry liczby powtórzeń, a warunek wejścia ma być sprawdzany przed każdym przebiegiem - to klasyczna konstrukcja w językach takich jak C, Java czy Python. Tego typu algorytmy można spotkać choćby podczas obsługi wejścia użytkownika (np. powtarzaj pytanie, aż użytkownik poda poprawną wartość) albo w sterowaniu urządzeniami, gdy czekamy na określony sygnał wejściowy. Warto też pamiętać, że w profesjonalnym kodzie dobrze jest dbać o czytelność i jednoznaczność takich fragmentów - a ten kod właśnie taki jest. Swoją drogą, czasem warto dodać jeszcze zabezpieczenia, by uniknąć tzw. nieskończonej pętli, ale tutaj, jak widać, intencja jest jasna i zgodna ze standardami branżowymi.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53832.jpg"
    }
  },
  {
    "id": "inf04-196",
    "kat": "cpp",
    "tresc": "Co zostanie wyświetlone po wykonaniu poniższego kodu?",
    "odpowiedzi": [
      "Rex barks.",
      "Error: speak is not defined",
      "undefined",
      "Rex makes a noise."
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź \"Rex barks.\" jest prawidłowa, ponieważ kod definiuje klasę Dog, która dziedziczy po klasie Animal. W klasie Animal mamy metodę speak(), która zwraca tekst wskazujący na dźwięk wydawany przez zwierzę. Kiedy tworzymy instancję klasy Dog, przekazujemy jej imię 'Rex'. Następnie, kiedy wywołujemy metodę speak() na obiekcie dog, zostaje użyta metoda zdefiniowana w klasie Dog, a nie ta z klasy Animal. To dlatego zwracany tekst to 'Rex barks.', co jest poprawnym i oczekiwanym wynikiem. Przykładowo, w praktycznych zastosowaniach, jeśli miałbyś różne klasy zwierząt, można by je zdefiniować w podobny sposób, gdzie każde zwierzę mogłoby mieć swoją unikalną implementację metody speak(), co wprowadza elastyczność i możliwości rozszerzalności w kodowaniu.",
    "trescHtml": "Co zostanie wyświetlone po wykonaniu poniższego kodu? <pre>class Animal {\n  constructor(name) {\n    this.name = name;\n  }\n  speak() {\n    return `${this.name} makes a noise.`;\n  }\n}\n\nclass Dog extends Animal {\n  speak() {\n    return `${this.name} barks.`;\n  }\n}\n\nlet dog = new Dog(&#x27;Rex&#x27;);\nconsole.log(dog.speak());</pre>"
  },
  {
    "id": "inf04-197",
    "kat": "algo",
    "tresc": "W jakiej sytuacji wykorzystanie stosu będzie korzystniejsze niż lista podczas projektowania zestawu danych?",
    "odpowiedzi": [
      "Gdy kolejność przetwarzania danych jest odwrócona (LIFO)",
      "Gdy dane muszą być uporządkowane",
      "Gdy ważne jest szybkie znajdowanie elementów",
      "Gdy chcemy usunąć element z końca"
    ],
    "poprawna": 0,
    "wyjasnienie": "Stos to struktura danych działająca na zasadzie LIFO (Last In First Out), co oznacza, że ostatni dodany element jest przetwarzany jako pierwszy. Jest to niezwykle efektywne rozwiązanie w przypadkach, gdy dane muszą być przetwarzane w odwrotnej kolejności niż były dodane. Stos jest szeroko wykorzystywany w implementacji algorytmów rekurencyjnych, obsłudze wywołań funkcji oraz w systemach zarządzania historią (np. w przeglądarkach internetowych lub edytorach tekstu). Stos zapewnia szybki dostęp do ostatnio dodanych danych i efektywne zarządzanie pamięcią, co czyni go niezastąpionym w wielu aplikacjach informatycznych."
  },
  {
    "id": "inf04-198",
    "kat": "sieci",
    "tresc": "Który z protokołów w modelu TCP/IP odpowiada za pewne przesyłanie danych?",
    "odpowiedzi": [
      "TCP",
      "HTTP",
      "UDP",
      "IP"
    ],
    "poprawna": 0,
    "wyjasnienie": "Protokół TCP (Transmission Control Protocol) jest kluczowym elementem modelu TCP/IP, odpowiedzialnym za zapewnienie niezawodnego i uporządkowanego przesyłania danych między urządzeniami w sieci. TCP działa na poziomie transportu i gwarantuje, że dane są dostarczane w odpowiedniej kolejności oraz bez błędów. Protokół ten wykorzystuje mechanizmy takie jak kontrola przepływu, retransmisja utraconych pakietów oraz potwierdzenia odbioru, co czyni go idealnym do aplikacji wymagających wysokiej niezawodności, takich jak przesyłanie plików czy komunikacja w sieciach WWW. Na przykład, gdy przeglądarka internetowa pobiera stronę, TCP segmentuje dane na mniejsze pakiety, które są następnie przesyłane do użytkownika, a każdy z nich jest potwierdzany przez odbiorcę. Jeśli pakiet nie zostanie potwierdzony w określonym czasie, TCP automatycznie go retransmituje. Protokół ten jest zgodny z standardami RFC 793 oraz RFC 1122, które definiują jego działanie oraz zasady dotyczące niezawodnego przesyłania danych w sieciach komputerowych."
  },
  {
    "id": "inf04-199",
    "kat": "mobile",
    "tresc": "W frameworkach do budowy aplikacji mobilnych lub desktopowych znajduje zastosowanie wzorzec MVVM, oznaczający Model-View-ViewModel. Te podejście do programowania oznacza, że",
    "odpowiedzi": [
      "interfejs użytkownika oraz logika aplikacji są oddzielone",
      "w aplikacji obecny jest jedynie interfejs użytkownika",
      "interfejs użytkownika i logika aplikacji są umieszczone w jednym pliku",
      "kontrolki i widoki interfejsu użytkownika są zintegrowane z logiką aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wzorzec MVVM, czyli Model-View-ViewModel, jest jednym z kluczowych podejść w architekturze aplikacji, szczególnie w kontekście aplikacji mobilnych i desktopowych. Zakłada on wyraźne rozdzielenie logiki aplikacji (Model) od warstwy prezentacji (View), z pomocą komponentu ViewModel, który działa jako mediator. Dzięki temu programiści mogą łatwiej zarządzać kodem, testować poszczególne komponenty oraz wprowadzać zmiany w interfejsie użytkownika bez wpływu na logikę aplikacji. Przykładem zastosowania MVVM jest framework WPF (Windows Presentation Foundation), w którym dane są wiązane do kontrolek w interfejsie użytkownika, co pozwala na automatyczną aktualizację widoków w przypadku zmian w modelu. Standardy takie jak Data Binding w WPF oraz Reactive Programming w Xamarin i Avalonia, pokazują, jak MVVM ułatwia rozwój aplikacji poprzez separację odpowiedzialności, co prowadzi do większej przejrzystości kodu i łatwości w jego utrzymywaniu."
  },
  {
    "id": "inf04-200",
    "kat": "oop",
    "tresc": "Jaką jednostkę zaleca się stosować przy projektowaniu interfejsu aplikacji?",
    "odpowiedzi": [
      "dp",
      "px",
      "pt",
      "mm"
    ],
    "poprawna": 0,
    "wyjasnienie": "No i właśnie, dp (density-independent pixels) to taki trochę złoty standard przy projektowaniu interfejsów na Androida. W praktyce chodzi o to, żeby elementy UI wyglądały podobnie na różnych urządzeniach - niezależnie czy ktoś ma ekran gęsty jak sito, czy telefon z bardzo dużymi pikselami. Używanie dp pozwala unikać sytuacji, gdzie tekst albo przyciski na jednym urządzeniu są czytelne i wygodne w obsłudze, a na innym są mikroskopijne lub przeciwnie - przesadnie wielkie. Oczywiście, wszystko to wynika z tego, że piksele na różnych ekranach mają inną fizyczną wielkość - tzw. density. Stosując dp, projektanci mogą być pewni, że rozmiary będą proporcjonalnie takie same niezależnie od sprzętu. Sam system Android automatycznie przelicza dp na odpowiednią liczbę pikseli na danym urządzeniu. To bardzo wygodne! Moim zdaniem każdy, kto zaczyna projektować aplikacje mobilne, powinien od razu przyzwyczajać się do pracy z dp, bo to po prostu ułatwia życie i ogranicza potem poprawki. To też zgodne z oficjalnymi wytycznymi Google - praktycznie każda dokumentacja do Material Design kładzie na to nacisk. Warto jeszcze pamiętać, że inne jednostki jak px, pt czy mm mogą się sprawdzić w wyjątkowych sytuacjach, ale raczej tylko wtedy, gdy faktycznie zależy nam na absolutnych rozmiarach - a to w UI mobilnym prawie się nie zdarza."
  },
  {
    "id": "inf04-201",
    "kat": "sql",
    "tresc": "Co będzie wynikiem wykonania poniższego kodu w języku C#? string text =\"hello world\";\nvar result =string.Join(\"\",text.Split(' ').Select(s =>char.ToUpper(s[0]) +s.Substring(1)));\nConsole.WriteLine(result);",
    "odpowiedzi": [
      "HelloWorld",
      "helloworld",
      "Hello World",
      "HELLO WORLD"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kod dzieli tekst na słowa po spacji, dla każdego słowa zamienia pierwszą literę na wielką i dokleja resztę wyrazu, a następnie łączy wszystkie wyrazy bez separatora, co z hello world daje HelloWorld."
  },
  {
    "id": "inf04-202",
    "kat": "bhp",
    "tresc": "Wskaż język programowania, który pozwala na stworzenie aplikacji mobilnej w środowisku Android Studio?",
    "odpowiedzi": [
      "Java",
      "Swift",
      "C++",
      "Objective-C"
    ],
    "poprawna": 0,
    "wyjasnienie": "Java to jeden z podstawowych języków programowania używanych do tworzenia aplikacji mobilnych na platformę Android. Jest to język, który został stworzony przez firmę Sun Microsystems, a jego pierwsza wersja została wydana w 1995 roku. Java charakteryzuje się silnym typowaniem, obiektowością oraz wsparciem dla programowania wielowątkowego, co czyni go idealnym do tworzenia wydajnych aplikacji mobilnych. Android Studio, oficjalne zintegrowane środowisko programistyczne (IDE) dla Androida, oferuje pełne wsparcie dla Javy, w tym możliwość korzystania z bibliotek Android SDK. Dzięki temu programiści mogą łatwo tworzyć interfejsy użytkownika, zarządzać zasobami oraz implementować logikę aplikacji. Przykładowo, pisząc aplikację do zarządzania zadaniami, programista może użyć Javy do stworzenia klas modelujących zadania oraz do obsługi interfejsu graficznego z wykorzystaniem XML i Java. Ponadto, Java jest zgodna z zasadami programowania obiektowego, co pozwala na łatwe zarządzanie kodem i jego ponowne wykorzystanie. Warto również zaznaczyć, że Java jest wspierana przez dużą społeczność, co zapewnia bogaty ekosystem bibliotek oraz narzędzi, ułatwiających rozwój aplikacji na Androida."
  },
  {
    "id": "inf04-203",
    "kat": "sql",
    "tresc": "Jaki jest główny cel normalizacji baz danych?",
    "odpowiedzi": [
      "Eliminacja redundancji danych i zapewnienie integralności danych",
      "Przyśpieszenie zapytań kosztem zwiększenia redundancji",
      "Zmniejszenie rozmiaru bazy danych kosztem integralności",
      "Zwiększenie liczby tabel w celu lepszej organizacji danych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Głównym celem normalizacji baz danych jest eliminacja redundancji danych oraz zapewnienie ich integralności. Proces ten polega na przekształceniu danych w taki sposób, aby zminimalizować powielanie informacji, co przekłada się na oszczędność miejsca oraz poprawę wydajności bazy. Normalizacja wyodrębnia dane w sposób, który pozwala na ich logiczne i spójne uporządkowanie, co ułatwia aktualizację oraz usuwanie danych bez ryzyka wprowadzenia niezgodności. Przykładem praktycznego zastosowania normalizacji jest system zarządzania danymi klientów, gdzie informacje o klientach, zamówieniach i produktach są przechowywane w odrębnych tabelach. Dzięki temu można łatwo wprowadzać zmiany w danych klientów, bez wpływu na dane zamówień czy produktów. W branży baz danych, standardy takie jak ACID (Atomicity, Consistency, Isolation, Durability) i zasady dotyczące normalizacji, jak pierwsza, druga czy trzecia forma normalna, stanowią fundamenty dobrych praktyk projektowania baz danych. Zastosowanie tych zasad wpływa na zwiększenie efektywności operacji CRUD (Create, Read, Update, Delete) i zapewnia integralność danych w dłuższym okresie."
  },
  {
    "id": "inf04-204",
    "kat": "bhp",
    "tresc": "Podstawowym celem środowisk IDE takich jak: IntelliJ IDEA, Eclipse, NetBeans jest programowanie w języku:",
    "odpowiedzi": [
      "Java",
      "Python",
      "C#",
      "C++"
    ],
    "poprawna": 0,
    "wyjasnienie": "IDE, czyli Zintegrowane Środowiska Programistyczne, takie jak IntelliJ IDEA, Eclipse czy NetBeans, od lat są uznawane za najważniejsze narzędzia do tworzenia aplikacji w języku Java. Te środowiska zostały od podstaw zaprojektowane właśnie z myślą o programistach Javy - wspierają typowe projekty Java SE, Java EE czy nawet JavaFX. Moim zdaniem, ich integracja z narzędziami takimi jak Maven, Gradle, testami jednostkowymi JUnit albo debuggerami Javy to prawdziwy game-changer. Na co dzień korzysta się tam z podpowiedzi składni, automatycznego refaktoringu, generatorów kodu i systemów kontroli wersji. Przykładowo, większość firm w Polsce, które tworzą oprogramowanie korporacyjne, wybiera właśnie te IDE do pracy z Java Spring Boot czy Hibernate. Nawet podczas nauki w technikum często pierwsze projekty Java robi się właśnie w Eclipse albo IntelliJ. Pewnie, można dorzucić pluginy do innych języków, ale to Java jest sercem tych środowisk i to dla niej są one najbardziej zaawansowane, zgodnie z najlepszymi wzorcami branżowymi. Jak patrzę na ogłoszenia o pracę, to praktycznie każda oferta na programistę Java zakłada znajomość choć jednego z tych IDE. To jasno pokazuje, że ich podstawowym celem jest ułatwienie i przyspieszenie tworzenia oprogramowania właśnie w tym języku."
  },
  {
    "id": "inf04-205",
    "kat": "web",
    "tresc": "Zapisany kod w języku Python ilustruje pierwiastki ={\"N\": \"Azot\", \"O\": \"Tlen\", \"P\": \"Fosfor\", \"Si\": \"Siarka\"}",
    "odpowiedzi": [
      "tablicę asocjacyjną (słownik)",
      "stos",
      "kolejkę (LIFO)",
      "strukturę"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zapis w nawiasach klamrowych z parami klucz-wartość jest w Pythonie definicją słownika (dict), czyli odpowiednikiem tablicy asocjacyjnej znanej z innych języków programowania."
  },
  {
    "id": "inf04-206",
    "kat": "web",
    "tresc": "Jaki będzie wynik działania poniższego kodu w języku JavaScript?",
    "odpowiedzi": [
      "undefined, 1",
      "ReferenceError, 1",
      "1, 1",
      "undefined, undefined"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zmienna zadeklarowana przez var jest hoistowana na początek funkcji, ale bez przypisanej jeszcze wartości, dlatego pierwszy console.log wypisuje undefined, a dopiero po przypisaniu a=1 drugi console.log wypisuje 1.",
    "trescHtml": "Jaki będzie wynik działania poniższego kodu w języku JavaScript? <pre>function foo() {\n  console.log(a);\n  var a = 1;\n  console.log(a);\n}\nfoo();</pre>"
  },
  {
    "id": "inf04-207",
    "kat": "oop",
    "tresc": "W przypadku przedstawionego fragmentu kodu Java, wyjątek zostanie zgłoszony, gdy wartość zmiennej index wyniesie: try {\n    int[]liczby = {1,2,3,4,5,6};\n    System.out.println(liczby[index]);\n}\ncatch (Exception e) {\n    System.out.println(\"wystąpił błąd.\");\n}",
    "odpowiedzi": [
      "7",
      "1",
      "0",
      "5"
    ],
    "poprawna": 0,
    "wyjasnienie": "Tablica liczby ma sześć elementów o indeksach od 0 do 5, więc odwołanie się do indeksu 7 wykracza poza jej zakres i powoduje zgłoszenie wyjątku."
  },
  {
    "id": "inf04-208",
    "kat": "oop",
    "tresc": "Które z wymienionych poniżej błędów podczas wykonywania programu można obsłużyć poprzez zastosowanie wyjątków?",
    "odpowiedzi": [
      "Błąd dzielenia przez zero",
      "Błąd kompilacyjny",
      "Niekompatybilność typów danych w kodzie",
      "Błąd w składni"
    ],
    "poprawna": 0,
    "wyjasnienie": "W języku C++ wyjątki pozwalają na obsługę błędów wykonania, takich jak dzielenie przez zero. Jest to klasyczny przykład błędu, który może prowadzić do nieprzewidywalnych rezultatów lub awarii programu. Dzięki użyciu wyjątków można zapobiec katastrofalnym skutkom takich błędów, przekierowując sterowanie do odpowiedniego bloku 'catch', gdzie można podjąć działania naprawcze lub zakończyć program w kontrolowany sposób. Obsługa błędów takich jak dzielenie przez zero jest kluczowa w programowaniu niskopoziomowym i aplikacjach wymagających wysokiej niezawodności."
  },
  {
    "id": "inf04-209",
    "kat": "algo",
    "tresc": "Jakie korzyści płyną z użycia pseudokodu przy tworzeniu algorytmu?",
    "odpowiedzi": [
      "Zrozumiałość dla osób nieznających się na programowaniu",
      "Generowanie dynamicznych struktur danych",
      "Możliwość szybkie zrealizowania algorytmu w którymkolwiek języku",
      "Łatwość w zmianie kodu maszynowego"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zaletą wykorzystania pseudokodu podczas projektowania algorytmu jest jego czytelność i prostota, dzięki czemu jest zrozumiały nawet dla osób, które nie są biegłe w programowaniu. Pseudokod pozwala skupić się na logice działania algorytmu bez konieczności przestrzegania ścisłej składni konkretnego języka programowania. Dzięki temu proces projektowania jest szybszy, a algorytm można łatwo przełożyć na dowolny język programowania. Pseudokod ułatwia również współpracę między programistami i analitykami, wspierając tworzenie i dokumentowanie złożonych rozwiązań."
  },
  {
    "id": "inf04-210",
    "kat": "web",
    "tresc": "Jaki rodzaj ataku hakerskiego polega na bombardowaniu serwera ogromną ilością żądań, co prowadzi do jego przeciążenia?",
    "odpowiedzi": [
      "DDoS",
      "Man-in-the-Middle",
      "Phishing",
      "SQL Injection"
    ],
    "poprawna": 0,
    "wyjasnienie": "Atak DDoS (Distributed Denial of Service) polega na zasypywaniu serwera dużą ilością zapytań, co prowadzi do jego przeciążenia i unieruchomienia. W tym rodzaju ataku, hakerzy wykorzystują sieć skompromitowanych komputerów, znanych jako botnety, aby wysłać ogromne ilości nieautoryzowanych żądań do docelowego serwera w krótkim czasie. Celem DDoS jest spowodowanie, że serwer nie jest w stanie odpowiedzieć na prawidłowe zapytania od autentycznych użytkowników, co skutkuje awarią usługi. Przykłady ataków DDoS obejmują SYN Flood, UDP Flood oraz HTTP Flood, gdzie każdy z tych typów wykorzystuje różne protokoły i metody do zablokowania normalnego ruchu. Standardy takie jak RFC 793 definiują protokół TCP, który może być narażony na ataki SYN Flood. Ważne jest, aby organizacje stosowały odpowiednie środki zabezpieczające, takie jak systemy detekcji intruzów (IDS), firewalle, oraz usługi ochrony DDoS, aby minimalizować ryzyko i skutki tych ataków."
  },
  {
    "id": "inf04-211",
    "kat": "testy",
    "tresc": "Testy mające na celu identyfikację błędów w interfejsach między modułami bądź systemami nazywane są testami",
    "odpowiedzi": [
      "integracyjnymi",
      "bezpieczeństwa",
      "jednostkowymi",
      "wydajnościowymi"
    ],
    "poprawna": 0,
    "wyjasnienie": "Testy integracyjne mają na celu wykrycie błędów w interfejsach i połączeniach między modułami lub systemami. Głównym celem tych testów jest sprawdzenie, czy różne komponenty aplikacji współpracują ze sobą zgodnie z oczekiwaniami. Testy integracyjne są przeprowadzane po testach jednostkowych, ale przed testami systemowymi. W praktyce testy te obejmują scenariusze, w których kilka modułów wymienia dane lub współdziała w ramach wspólnego procesu. Integracja jest kluczowa dla zapewnienia, że cały system działa jako spójna całość, co minimalizuje ryzyko błędów na etapie produkcji i poprawia jakość końcowego produktu. Przykładem może być test komunikacji między modułem autoryzacji użytkowników a modułem płatności w aplikacji e-commerce."
  },
  {
    "id": "inf04-212",
    "kat": "mobile",
    "tresc": "Aplikacje funkcjonujące w systemach Android do komunikacji z użytkownikiem wykorzystują klasę",
    "odpowiedzi": [
      "Activity",
      "Fragments",
      "Windows",
      "Screens"
    ],
    "poprawna": 0,
    "wyjasnienie": "W systemie Android klasa Activity to absolutna podstawa komunikacji aplikacji z użytkownikiem. To właśnie ona reprezentuje jeden ekran interfejsu użytkownika, coś w stylu okna dialogowego w klasycznych aplikacjach desktopowych. Cały cykl życia aplikacji, obsługa zdarzeń, wyświetlanie elementów graficznych czy reagowanie na akcje użytkownika - wszystko to ogarnia Activity. Bez niej praktycznie żadna aplikacja nie ruszy, bo to właśnie Activity zarządza np. wywołaniem widoku, obsługą kliknięć czy przekazywaniem danych pomiędzy różnymi ekranami. Moim zdaniem, jeśli ktoś chce programować na Androida, najpierw powinien dobrze przyswoić, jak działa Activity i jej cykl życia (onCreate, onStart itd.), bo to pozwala tworzyć aplikacje zgodne z założeniami platformy. W praktyce deweloperzy bardzo często korzystają z dziedziczenia po klasie Activity, aby rozszerzyć funkcjonalność swoich aplikacji, a także używają jej do uruchamiania nowych ekranów oraz zarządzania nawigacją. Warto jeszcze pamiętać, że dobra znajomość Activity pomaga unikać typowych problemów z zarządzaniem pamięcią czy nieprawidłowym obsługiwaniem powrotów do aplikacji po przerwie. Z mojego doświadczenia, zrozumienie działania Activity to taka baza, bez której trudno iść dalej w temacie Androida."
  },
  {
    "id": "inf04-213",
    "kat": "mobile",
    "tresc": "Jakie znaczenie ma poziom dostępności AAA w WCAG 2.0?",
    "odpowiedzi": [
      "Najwyższy poziom dostępności",
      "Średni standard dostępności",
      "Najnizszy poziom dostępności",
      "Dostosowanie tylko do użytkowników mobilnych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Poziom dostępności AAA w WCAG 2.0 oznacza najwyższy standard dostępności, który ma na celu zapewnienie, że treści internetowe są dostępne dla wszystkich użytkowników, w tym osób z różnymi rodzajami niepełnosprawności. WCAG, czyli Wytyczne dotyczące dostępności treści internetowych, są międzynarodowym standardem, który definiuje, jak tworzyć dostępne treści. Poziom AAA obejmuje wszystkie wytyczne z poziomów A i AA oraz dodatkowe wymagania, które są bardziej rygorystyczne. Przykładem może być konieczność zapewnienia alternatywnych opisów dla wszystkich mediów, w tym dla materiałów wideo i audio, a także użycie odpowiednich kontrastów kolorystycznych. W praktyce oznacza to, że strony internetowe muszą być projektowane z myślą o właściwej nawigacji, dostępnym oprogramowaniu czytającym oraz dostosowanych formatach tekstowych, które są łatwe do przetwarzania przez osoby z różnymi ograniczeniami. Wdrożenie poziomu AAA jest wyzwaniem, ale przyczynia się do bardziej inkluzywnego środowiska online."
  },
  {
    "id": "inf04-214",
    "kat": "sql",
    "tresc": "Co to jest Docker?",
    "odpowiedzi": [
      "Platforma do tworzenia, wdrażania i uruchamiania aplikacji w kontenerach",
      "Framework JavaScript do tworzenia aplikacji mobilnych",
      "Narzędzie do automatyzacji procesu tworzenia dokumentacji",
      "System zarządzania bazami danych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Docker to platforma, która umożliwia tworzenie, wdrażanie i uruchamianie aplikacji w kontenerach. Kontenery to lekkie, przenośne jednostki, które zawierają wszystko, co potrzebne do uruchomienia aplikacji, w tym kod źródłowy, biblioteki i zależności. Dzięki Dockerowi programiści mogą łatwo tworzyć środowiska, które są zgodne z produkcją, co zmniejsza ryzyko błędów związanych z różnicami między tymi środowiskami. Przykładowo, jeśli tworzysz aplikację webową, możesz użyć Dockera do uruchomienia bazy danych w kontenerze, co pozwala na łatwe zarządzanie jej wersjami oraz konfiguracją. Docker staje się standardem w wielu firmach i projektach open source, ponieważ umożliwia szybsze wdrażanie aplikacji oraz automatyzację wielu procesów. Dzięki konteneryzacji można również łatwo skalować aplikacje, co jest niezwykle ważne w przypadku rosnącego ruchu użytkowników."
  },
  {
    "id": "inf04-215",
    "kat": "web",
    "tresc": "Jakie polecenie w Gicie jest używane do zapisywania zmian w lokalnym repozytorium?",
    "odpowiedzi": [
      "git commit",
      "git pull",
      "git push",
      "git clone"
    ],
    "poprawna": 0,
    "wyjasnienie": "Polecenie 'git commit' zapisuje zmiany w lokalnym repozytorium Git. Jest to kluczowy krok w procesie kontroli wersji, ponieważ każdy commit tworzy nową migawkę (snapshot) projektu, która może być w przyszłości przywrócona lub porównana z innymi wersjami. Polecenie to jest często używane razem z opcją -m, która umożliwia dodanie wiadomości opisującej zmiany. Dzięki temu możliwe jest efektywne śledzenie historii zmian w projekcie i przywracanie wcześniejszych wersji w razie potrzeby. Git commit to podstawowe narzędzie w pracy zespołowej nad kodem, szczególnie w środowisku deweloperskim, gdzie wersjonowanie jest niezbędne do zapewnienia stabilności kodu i łatwej współpracy."
  },
  {
    "id": "inf04-216",
    "kat": "algo",
    "tresc": "Który z poniższych elementów UI umożliwia graficzną nawigację pomiędzy różnymi sekcjami aplikacji?",
    "odpowiedzi": [
      "Menu",
      "Przycisk opcji",
      "Rozwijana lista",
      "Obszar tekstowy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pasek menu to kluczowy element interfejsu użytkownika, który umożliwia wizualną nawigację pomiędzy różnymi sekcjami aplikacji. Paski menu są powszechnie stosowane w aplikacjach desktopowych i mobilnych, ponieważ pozwalają na szybki dostęp do różnych funkcji oraz ustawień. Dzięki ich hierarchicznej strukturze użytkownicy mogą łatwo odnaleźć potrzebne narzędzia i opcje, co zwiększa intuicyjność i wygodę korzystania z aplikacji."
  },
  {
    "id": "inf04-217",
    "kat": "algo",
    "tresc": "Jakie obliczenia można wykonać za pomocą poniższego algorytmu, który operuje na dodatnich liczbach całkowitych?",
    "odpowiedzi": [
      "liczbę cyfr w wprowadzonej liczbie",
      "sumę wprowadzonych liczb",
      "sumę cyfr wprowadzonej liczby",
      "największy wspólny dzielnik wprowadzonej liczby"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybierając odpowiedź dotyczącą liczby cyfr w wprowadzonej liczbie, pokazujesz dobre zrozumienie tego, jak działa prezentowany algorytm. W praktyce bardzo często spotyka się podobne rozwiązania, gdy trzeba np. zliczyć, ile znaków ma PESEL, numer telefonu lub numer identyfikacyjny w bazie danych. Algorytm wykonuje bardzo prostą, ale jednocześnie sprytną operację - dzieli podaną liczbę przez 10 (zawsze całkowicie, bez reszty), aż ta liczba się wyzeruje. Za każdym obrotem pętli zwiększa licznik, więc po zakończeniu działania licznik wskazuje, ile razy można było podzielić liczbę przez 10, czyli ile było w niej cyfr. To dokładnie odpowiada liczbie cyfr w zapisie dziesiętnym. Podejście to jest bardzo efektywne, bo nie wymaga konwersji liczby na tekst ani używania dodatkowych struktur danych. W profesjonalnym kodzie często preferuje się takie rozwiązania - są szybkie i niezawodne. Moim zdaniem warto znać ten wzorzec, bo przydaje się zarówno w algorytmice, jak i analizie danych czy podczas implementacji walidacji pól liczbowych w bazach danych lub formularzach. Dodatkowo, zgodnie z dobrymi praktykami, algorytm nie ulega błędom związanym z nietypowymi danymi - działa dla każdej dodatniej liczby całkowitej. Warto zapamiętać takie sztuczki, bo potem życie programisty jest łatwiejsze.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53799.jpg"
    }
  },
  {
    "id": "inf04-218",
    "kat": "sql",
    "tresc": "Który z wymienionych poniżej przykładów ilustruje użycie systemu informatycznego w działalności gospodarczej?",
    "odpowiedzi": [
      "E-sklep",
      "System sterowania ruchem miejskim",
      "System nawigacji GPS",
      "System wentylacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "E-sklep, jako przykład zastosowania systemu informatycznego w działalności biznesowej, reprezentuje złożony ekosystem technologiczny, który umożliwia przedsiębiorstwom sprzedaż produktów i usług w Internecie. E-sklepy wykorzystują różnorodne technologie, takie jak systemy zarządzania treścią (CMS), bazy danych oraz systemy płatności, co pozwala na efektywne zarządzanie ofertą, realizację zamówień oraz obsługę klienta. Przykładem może być platforma Shopify, która oferuje funkcjonalności umożliwiające łatwe tworzenie i zarządzanie sklepem online. E-sklepy są zgodne z różnymi standardami, takimi jak PCI DSS, które zapewniają bezpieczeństwo transakcji płatniczych. Dzięki integracji z systemami analitycznymi, właściciele e-sklepów mogą śledzić zachowania użytkowników, co pozwala na optymalizację oferty oraz strategii marketingowej. Tego rodzaju rozwiązania informatyczne fundamentalnie zmieniają sposób, w jaki przedsiębiorstwa prowadzą działalność i komunikują się z klientami, czyniąc procesy bardziej wydajnymi i zautomatyzowanymi."
  },
  {
    "id": "inf04-219",
    "kat": "sql",
    "tresc": "Jakie rozwiązanie jest najbardziej odpowiednie przy projektowaniu aplikacji, która ma funkcjonować na różnych systemach operacyjnych?",
    "odpowiedzi": [
      "Wykorzystanie technik responsywnego projektowania interfejsu",
      "Opracowanie dedykowanego kodu dla każdej platformy",
      "Pełne dopasowanie aplikacji do systemu Windows",
      "Koncentrowanie się wyłącznie na estetyce aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wykorzystanie technik responsywnego projektowania interfejsu to obecnie jedno z najskuteczniejszych rozwiązań, jeśli chodzi o tworzenie aplikacji działających na różnych systemach operacyjnych. Moim zdaniem, to podejście daje największą elastyczność i wygodę zarówno dla użytkownika, jak i dla samego zespołu developerskiego. Responsywność nie sprowadza się tylko do zmiany rozmiaru okna, ale także do automatycznego dostosowania elementów interfejsu do różnych rozdzielczości, DPI czy nawet gestów obsługiwanych przez konkretne urządzenia. Dzięki temu aplikacja może wyglądać i działać spójnie niezależnie od tego, czy uruchamiana jest na Windowsie, MacOS, Linuksie czy nawet na mobilnych systemach operacyjnych. W praktyce często korzysta się z frameworków takich jak Flutter, React Native albo Electron, które już \"z pudełka\" oferują narzędzia do tworzenia responsywnych, wieloplatformowych aplikacji. Branżowe standardy, szczególnie te, które dotyczą UX/UI (na przykład wytyczne Material Design czy Human Interface Guidelines od Apple), mocno podkreślają wagę responsywności i uniwersalności rozwiązań. Co ciekawe, dobrze zaprojektowana responsywna aplikacja jest też łatwiejsza w utrzymaniu i rozwoju, bo zamiast kilku osobnych wersji kodu, mamy jedną, dobrze przemyślaną bazę. To oszczędza czas, zasoby i minimalizuje ryzyko powstawania błędów. Sam przećwiczyłem wiele takich przypadków i widać, że inżynieria oprogramowania idzie właśnie w stronę uniwersalnych, \"adaptacyjnych\" rozwiązań."
  },
  {
    "id": "inf04-220",
    "kat": "sprzet",
    "tresc": "Jakie oprogramowanie służy do monitorowania błędów oraz zarządzania projektami?",
    "odpowiedzi": [
      "Jira",
      "Git",
      "Jasmine",
      "Bugzilla"
    ],
    "poprawna": 0,
    "wyjasnienie": "Jira to zaawansowane oprogramowanie do zarządzania projektami oraz śledzenia błędów, stworzone przez firmę Atlassian. Jest powszechnie stosowane w zespołach zajmujących się rozwijaniem oprogramowania, ale również znajduje zastosowanie w różnych dziedzinach, takich jak zarządzanie projektami, wsparcie techniczne oraz śledzenie zadań. Jira oferuje bogaty zestaw funkcji, które umożliwiają planowanie sprintów, monitorowanie postępów prac, zarządzanie backlogiem oraz raportowanie wydajności zespołu. Użytkownicy mogą tworzyć niestandardowe workflow, co pozwala dostosować procesy pracy do specyficznych potrzeb organizacji. Dzięki integracji z innymi narzędziami Atlassian, takimi jak Confluence czy Bitbucket, Jira jest elementem ekosystemu, który wspiera współpracę w zespołach. Przykładem zastosowania Jira może być zarządzanie cyklem życia produktu, gdzie zespół deweloperski wykorzystuje to narzędzie do śledzenia błędów, zarządzania wymaganiami oraz planowania wydań. Korzystanie z Jira wspiera podejście Agile, co jest zgodne z nowoczesnymi standardami zarządzania projektami."
  },
  {
    "id": "inf04-221",
    "kat": "algo",
    "tresc": "Jaką technologię stosuje się do powiązania aplikacji internetowej z systemem baz danych?",
    "odpowiedzi": [
      "SQL",
      "JavaScript",
      "CSS",
      "HTTP"
    ],
    "poprawna": 0,
    "wyjasnienie": "SQL, czyli język do zarządzania danymi, to mega ważna rzecz, jeśli chodzi o relacyjne bazy danych. Dzięki niemu można tworzyć, modyfikować, a nawet usuwać tabele. To taki most, który łączy aplikacje webowe z bazą danych. Dzięki SQL programiści mogą łatwo przechowywać i przetwarzać różne informacje na serwerze. Przykłady? Można generować listy produktów, ogarniać użytkowników czy analizować dane z transakcji. Właściwie bez SQL-a nie dałoby się zbudować solidnych aplikacji, na przykład tych, które działają na MySQL, PostgreSQL czy Microsoft SQL Server. Chociaż pewnie o tym wiesz, ale warto to zaznaczyć."
  },
  {
    "id": "inf04-222",
    "kat": "testy",
    "tresc": "W zamieszczonej ramce znajdują się notatki testera dotyczące przeprowadzanych testów aplikacji. Jakiego typu testy planuje przeprowadzić tester?",
    "odpowiedzi": [
      "Wydajnościowe",
      "Bezpieczeństwa",
      "Jednostkowe",
      "Interfejsu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Testy wydajnościowe są kluczowe dla zapewnienia, że system działa sprawnie pod różnym obciążeniem. Są one wykonywane, aby zrozumieć, jak aplikacja zachowuje się w warunkach rzeczywistych, kiedy wiele użytkowników korzysta z niej jednocześnie. W pytaniu wymienione zostały zadania takie jak mierzenie czasu logowania się użytkowników oraz sprawdzanie, czy czas ten wzrasta wraz ze wzrostem liczby użytkowników. To typowe aspekty testów wydajnościowych. Takie testy pomagają określić limity skalowalności i zapewniają, że aplikacja może obsługiwać oczekiwaną liczbę użytkowników bez spadku wydajności. Standardy branżowe, takie jak ISO/IEC 25010, zwracają uwagę na konieczność testowania wydajności, by zidentyfikować potencjalne wąskie gardła i zapewnić satysfakcjonujące doświadczenia użytkownikom. Dobrymi praktykami są używanie narzędzi takich jak JMeter czy LoadRunner, które umożliwiają symulację obciążenia i analizę wyników w celu optymalizacji kodu i infrastruktury. Tego typu testy są nieodzowne przed wdrożeniem aplikacji produkcyjnej, aby zapewnić jej niezawodne działanie.",
    "trescHtml": "W zamieszczonej ramce znajdują się notatki testera dotyczące przeprowadzanych testów aplikacji. Jakiego typu testy planuje przeprowadzić tester? <br><br> <table><tr><td>zmierzyć czas zalogowania się użytkownikaustalić domyślną liczbę produktów na stronie, dla której renderowanie jest akceptowalne czasowoczy wizualizacja danych na mapie przebiega bez opóźnień?czy czas logowania wzrasta znacznie przy logowaniu 10 użytkowników, 100, 1000?jaka minimalna prędkość pobierania jest wymagana, aby aplikacja była zaakceptowana przez klienta?</td></tr></table>"
  },
  {
    "id": "inf04-223",
    "kat": "algo",
    "tresc": "Do implementacji w aplikacji jednokierunkowej funkcji skrótu, zwanej funkcją haszującą, można wykorzystać algorytm",
    "odpowiedzi": [
      "MD5",
      "DES",
      "RSA",
      "AES"
    ],
    "poprawna": 0,
    "wyjasnienie": "MD5 to przykład klasycznej funkcji skrótu, czyli właśnie tej funkcji, która generuje z dowolnie długych danych wejściowych stałej długości skrót (hash). Funkcje haszujące są szeroko stosowane w informatyce, szczególnie tam, gdzie potrzebna jest szybka weryfikacja integralności danych albo przechowywanie haseł w bazie danych w sposób bezpieczny (chociaż MD5 dziś już nie poleca się do haseł przez znane luki bezpieczeństwa - lepsze są SHA-256 czy bcrypt). To, co wyróżnia funkcje skrótu jak MD5, to ich jednokierunkowość: znając wynik, praktycznie nie jesteśmy w stanie odtworzyć oryginalnych danych wejściowych, a nawet minimalnie różniące się dane dają zupełnie inne hashe. Przykład praktyczny? Sprawdzenie sumy kontrolnej pliku po pobraniu z internetu - porównujemy hash MD5 z podanym na stronie wydawcy i mamy pewność, że plik nie został podmieniony. W praktyce branżowej, zgodnie z normami bezpieczeństwa jak np. ISO/IEC 27001, funkcje haszujące są podstawą wielu procesów kryptograficznych. Moim zdaniem, znajomość takich algorytmów jak MD5, nawet jeśli już nie jest zalecany w nowych systemach, to podstawa do zrozumienia ogólnego działania funkcji skrótu i różnicy między nimi a szyfrowaniem. Często spotykałem się z myleniem tych pojęć, więc warto to dobrze rozumieć."
  },
  {
    "id": "inf04-224",
    "kat": "bhp",
    "tresc": "Które z wymienionych działań stanowi zagrożenie dla emocjonalnego dobrostanu człowieka w sieci?",
    "odpowiedzi": [
      "Cyberstalking",
      "Nadmierne korzystanie z mediów społecznościowych",
      "Przesyłanie niezaszyfrowanych plików",
      "Zła postawa podczas pracy przy komputerze"
    ],
    "poprawna": 0,
    "wyjasnienie": "Cyberstalking to groźne zjawisko polegające na uporczywym prześladowaniu, nękaniu lub groźbach w przestrzeni internetowej. Może prowadzić do poważnych problemów emocjonalnych, takich jak lęki, depresja, a nawet zespół stresu pourazowego (PTSD). Cyberstalking narusza prywatność ofiary, wywołując poczucie zagrożenia i bezradności. Walka z tym zjawiskiem obejmuje zgłaszanie przypadków organom ścigania, blokowanie prześladowców i korzystanie z narzędzi ochrony prywatności."
  },
  {
    "id": "inf04-225",
    "kat": "oop",
    "tresc": "Które z wymienionych sytuacji jest przykładem hermetyzacji w programowaniu obiektowym?",
    "odpowiedzi": [
      "Ograniczenie dostępu do pól klasy poprzez modyfikatory dostępu",
      "Tworzenie wielu metod o tej samej nazwie w różnych klasach",
      "Wykorzystanie klasy nadrzędnej w innej klasie",
      "Tworzenie klasy abstrakcyjnej"
    ],
    "poprawna": 0,
    "wyjasnienie": "Hermetyzacja (ang. encapsulation) to mechanizm programowania obiektowego, który polega na ukrywaniu wewnętrznych danych obiektu oraz udostępnianiu dostępu do nich tylko za pośrednictwem metod publicznych (gettery i settery). Dzięki hermetyzacji dane klasy są chronione przed bezpośrednią modyfikacją, co zwiększa bezpieczeństwo i stabilność kodu. Przykład w C++: `class Konto { private: double saldo; public: void wplata(double kwota) { saldo += kwota; } }` - saldo jest polem prywatnym, które można modyfikować tylko poprzez metody publiczne, co zapobiega nieautoryzowanemu dostępowi."
  },
  {
    "id": "inf04-226",
    "kat": "projekt",
    "tresc": "Które z poniższych nie jest systemem kontroli wersji?",
    "odpowiedzi": [
      "MongoDB",
      "SVN",
      "Git",
      "Mercurial"
    ],
    "poprawna": 0,
    "wyjasnienie": "MongoDB jest systemem zarządzania bazami danych, który nie jest systemem kontroli wersji. Jego głównym celem jest przechowywanie i zarządzanie danymi w formacie dokumentów, co czyni go idealnym rozwiązaniem w aplikacjach wymagających elastyczności w strukturze danych. W odróżnieniu od systemów kontroli wersji, takich jak Git, SVN czy Mercurial, MongoDB nie śledzi zmian w kodzie źródłowym, a zamiast tego skupia się na operacjach na danych. W praktyce, MongoDB znajduje zastosowanie w projektach, gdzie wymagana jest szybka iteracja i przetwarzanie dużych zbiorów danych, takich jak aplikacje mobilne, platformy e-commerce czy analizy danych. Dobre praktyki wskazują, że przy budowie nowoczesnych aplikacji warto korzystać z rozwiązań NoSQL, takich jak MongoDB, w połączeniu z systemami kontroli wersji, aby efektywnie zarządzać zarówno kodem, jak i danymi."
  },
  {
    "id": "inf04-227",
    "kat": "oop",
    "tresc": "W programowaniu obiektowym odpowiednikami zmiennych oraz funkcji w programowaniu strukturalnym są",
    "odpowiedzi": [
      "pola i metody",
      "pola i kwalifikatory dostępu",
      "hermetyzacja oraz dziedziczenie",
      "metody statyczne i abstrakcyjne"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pola i metody to absolutna podstawa, jeśli chodzi o programowanie obiektowe. Właśnie one są najbliższym odpowiednikiem zmiennych i funkcji z podejścia strukturalnego. Moim zdaniem, gdy uczysz się OOP, warto od razu wyłapać tę analogię - pola (czyli inaczej: atrybuty, właściwości, fields) przechowują stan obiektu, a metody (czyli funkcje w klasie) definiują, co obiekt potrafi zrobić. Przykład z życia: klasa Samochód ma pole kolor, które opisuje jego cechę oraz metodę jedź(), która realizuje jakąś akcję. W praktyce programiści bardzo często modelują swoje klasy tak, aby pola były prywatne (zgodnie z zasadą hermetyzacji), a dostęp do nich zapewniały metody publiczne - tzw. gettery i settery. Standardy branżowe, np. JavaBeans w Javie czy konwencje C#, też polegają na tym, że pola odzwierciedlają dane, a metody operacje na tych danych. Z mojego doświadczenia wynika, że rozumienie tej relacji ułatwia zarówno pisanie czytelnego kodu, jak i jego dalsze rozwijanie. To właśnie dzięki rozdzieleniu na pola i metody klasy mogą odwzorowywać obiekty z realnego świata i ich zachowania, co jest głównym celem programowania obiektowego."
  },
  {
    "id": "inf04-228",
    "kat": "sql",
    "tresc": "Co to jest garbage collection w programowaniu?",
    "odpowiedzi": [
      "Automatyczne zarządzanie pamięcią, które zwalnia pamięć zajmowaną przez nieużywane obiekty",
      "Proces usuwania nieużywanych elementów z interfejsu użytkownika",
      "Technika optymalizacji algorytmów sortowania danych",
      "Metoda kompresji danych w bazach SQL"
    ],
    "poprawna": 0,
    "wyjasnienie": "Garbage collection (GC) to kluczowy proces w wielu językach programowania, takich jak Java, C# czy Python, odpowiedzialny za automatyczne zarządzanie pamięcią. Dzięki mechanizmowi GC możliwe jest wykrywanie oraz zwalnianie pamięci zajmowanej przez obiekty, które nie są już używane w aplikacji. W praktyce oznacza to, że programista nie musi ręcznie zarządzać cyklem życia obiektów, co minimalizuje ryzyko wycieków pamięci i poprawia stabilność aplikacji. Mechanizm ten działa zazwyczaj w tle, analizując dostępność obiektów w pamięci oraz ich referencje. Przykładem zastosowania GC jest optymalizacja pamięci w aplikacjach serwerowych, gdzie długotrwałe działanie i efektywne zarządzanie zasobami są krytyczne. Użycie garbage collection zgodnie z dobrymi praktykami pozwala na pisanie bardziej przejrzystego i łatwiejszego w utrzymaniu kodu, co jest szczególnie ważne w projektach realizowanych w zespołach. Warto również wspomnieć, że różne implementacje GC (np. generacyjne kolekcje, inkrementalne zbieranie śmieci) mają różne podejścia do zarządzania pamięcią, co może wpływać na wydajność aplikacji."
  },
  {
    "id": "inf04-229",
    "kat": "web",
    "tresc": "Co to jest framework?",
    "odpowiedzi": [
      "platforma programistyczna oferująca określone komponenty oraz narzucająca szkielet lub metodologię tworzenia aplikacji",
      "zbiór procedur, danych oraz złożonych typów danych używanych w kodzie źródłowym aplikacji",
      "oprogramowanie, które za pomocą metody drag and drop pozwala na stworzenie interfejsu aplikacji",
      "narzędzie przeznaczone do opracowywania, edytowania, testowania i uruchamiania oprogramowania"
    ],
    "poprawna": 0,
    "wyjasnienie": "Framework to coś więcej niż zwykły zestaw bibliotek czy narzędzi. To cała platforma programistyczna, która oferuje gotowe komponenty, ale przede wszystkim narzuca określony sposób tworzenia aplikacji - taki szkielet, według którego trzeba się poruszać. Przykładowo, w świecie frontendu świetnym przypadkiem jest React albo Angular. Programista nie pisze wszystkiego od zera, tylko korzysta z gotowych mechanizmów, jak obsługa routingu, zarządzanie stanem czy komponenty UI. Ale framework wymusza też określony styl pracy - określa, gdzie i w jaki sposób powinny być implementowane poszczególne elementy aplikacji (np. kontrolery, modele, widoki, serwisy). Z mojego doświadczenia to bardzo ułatwia rozwój większych projektów, bo narzuca porządek i pozwala trzymać się dobrych praktyk. Taka architektura jest zgodna ze standardami branżowymi - jak MVC czy architektura warstwowa. Dobrze zaprojektowany framework pozwala skupić się na logice biznesowej zamiast na technikaliach i powtarzalnych zadaniach. W praktyce bardzo przyspiesza wdrożenie zespołu i utrzymanie projektu, bo każdy wie, czego się spodziewać po strukturze kodu. To trochę jak korzystanie z planu budynku zamiast budowania domku bez projektu - mniej chaosu, więcej przewidywalności."
  },
  {
    "id": "inf04-230",
    "kat": "web",
    "tresc": "Aplikacje webowe stworzone z użyciem frameworka Angular lub biblioteki React, działające na standardowych portach, można uruchomić na lokalnym serwerze, wpisując w przeglądarkę",
    "odpowiedzi": [
      "localhost:3000 (React) lub localhost:4200 (Angular)",
      "localhost:8080 (React) lub localhost:8000 (Angular)",
      "localhost:5001 (React) lub localhost:8080 (Angular)",
      "localhost:8000 (React) lub localhost:49887 (Angular)"
    ],
    "poprawna": 0,
    "wyjasnienie": "React domyślnie startuje na porcie 3000, a Angular na 4200 - to są takie standardy, które praktycznie wszyscy w branży znają i stosują. Kiedy zaczynasz nowy projekt w React, korzystając na przykład z create-react-app, serwer deweloperski po prostu nasłuchuje na http://localhost:3000. Analogicznie, jak generujesz projekt w Angular CLI i odpalasz ng serve, wtedy aplikacja wystartuje na http://localhost:4200. To są domyślne porty - nie musisz nic specjalnie ustawiać, wystarczy wpisać te adresy w przeglądarce. Z mojego doświadczenia, dobrze jest zapamiętać te ustawienia, bo praktycznie na każdym warsztacie czy bootcampie te adresy padają od ręki. Jeśli chodzi o praktykę, czasami port jest już zajęty i wtedy narzędzie zaproponuje inny, ale te wartości startowe to taka baza. Warto pamiętać, że zmiana portu wynika zazwyczaj z konfliktu, a nie z jakiejś specjalnej potrzeby. Dodatkowo, rozpoznanie tych portów pozwala szybciej debugować problemy z uruchomieniem aplikacji - jak coś nie wstaje na tych adresach, to od razu wiadomo, gdzie szukać. Ogólnie rzecz biorąc, korzystanie z tych domyślnych portów przyspiesza współpracę w zespole, bo każdy wie, gdzie szukać aplikacji, więc nie trzeba się rozpisywać w README, na jakim porcie coś działa. Moim zdaniem, to jeden z tych drobnych szczegółów, które składają się na dobre nawyki programistyczne."
  },
  {
    "id": "inf04-231",
    "kat": "web",
    "tresc": "Co to jest CSS Grid?",
    "odpowiedzi": [
      "Dwuwymiarowy system układu elementów na stronie oparty na siatkach",
      "Metoda optymalizacji plików CSS dla lepszej wydajności strony",
      "Format plików graficznych obsługiwany przez CSS3",
      "Biblioteka komponentów wizualnych dla aplikacji webowych"
    ],
    "poprawna": 0,
    "wyjasnienie": "CSS Grid to nowoczesny, dwuwymiarowy system układu elementów na stronie internetowej, który umożliwia projektantom i deweloperom łatwe i elastyczne tworzenie skomplikowanych układów. Dzięki CSS Grid możemy definiować zarówno kolumny, jak i wiersze, co pozwala na precyzyjne umieszczanie elementów w kontekście całego układu. Przykładem zastosowania CSS Grid może być stworzenie responsywnej galerii zdjęć, gdzie można łatwo zmieniać liczbę kolumn w zależności od szerokości ekranu. CSS Grid jest zgodny z najnowszymi standardami W3C i stał się kluczowym elementem w nowoczesnym web designie. Dzięki właściwościom takim jak grid-template-areas, grid-template-columns, czy grid-auto-rows, projektanci mogą w intuicyjny sposób organizować treści, co poprawia zarówno estetykę, jak i użyteczność stron. Ponadto, korzystanie z CSS Grid pozwala na zmniejszenie zależności od zewnętrznych bibliotek JavaScript do układania elementów, co podnosi wydajność i usprawnia proces tworzenia stron."
  },
  {
    "id": "inf04-232",
    "kat": "projekt",
    "tresc": "Który z wymienionych programów jest przeznaczony do zarządzania projektami przy pomocy tablic kanban?",
    "odpowiedzi": [
      "Trello",
      "Photoshop",
      "Word",
      "Jira"
    ],
    "poprawna": 0,
    "wyjasnienie": "Trello to narzędzie do zarządzania projektami, które wykorzystuje tablice kanban do organizacji i monitorowania zadań. Użytkownicy mogą tworzyć karty reprezentujące poszczególne zadania, które następnie są przenoszone między kolumnami odzwierciedlającymi etapy realizacji. Dzięki swojej prostocie i intuicyjności Trello jest szeroko stosowane zarówno w małych zespołach, jak i dużych organizacjach. Umożliwia efektywne zarządzanie projektami, planowanie sprintów oraz monitorowanie bieżącego statusu prac. Tablice kanban pomagają wizualizować przepływ pracy, co ułatwia identyfikację wąskich gardeł i zarządzanie priorytetami."
  },
  {
    "id": "inf04-233",
    "kat": "projekt",
    "tresc": "Który z dokumentów stosowanych w metodologii Agile zawiera listę funkcjonalności produktu uporządkowanych według ich ważności?",
    "odpowiedzi": [
      "Product backlog",
      "Harmonogram projektu",
      "Backlog sprintu",
      "Diagram Gantta"
    ],
    "poprawna": 0,
    "wyjasnienie": "Product backlog to dokument zawierający listę funkcjonalności produktu uporządkowanych według priorytetów. Jest to jedno z głównych narzędzi w metodykach Agile, szczególnie w Scrumie, gdzie backlog stanowi podstawę do planowania sprintów. Zawiera on wszystkie elementy, które muszą zostać zaimplementowane, w tym nowe funkcje, poprawki błędów oraz zadania techniczne. Priorytety są ustalane przez właściciela produktu (Product Ownera) i dostosowywane na bieżąco w zależności od zmieniających się wymagań i potrzeb biznesowych. Dzięki backlogowi zespół może skupić się na dostarczaniu najważniejszych funkcji, co pozwala na szybkie reagowanie na feedback i rozwój aplikacji zgodnie z oczekiwaniami klienta."
  },
  {
    "id": "inf04-234",
    "kat": "sql",
    "tresc": "Które z wymienionych działań, które są częścią procesu kreowania prostej galerii zdjęć w formie aplikacji mobilnej, powinno być realizowane przez zespół?",
    "odpowiedzi": [
      "Stworzenie dokumentacji kodu aplikacji",
      "Przygotowanie testu jednostkowego dla funkcji przegladajZdjecia()",
      "Wdrożenie funkcji dodajZdjecie()",
      "Przygotowanie i konfiguracja repozytorium dla projektu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Utworzenie dokumentacji kodu aplikacji jest zadaniem zespołowym, gdyż wymaga współpracy kilku osób, które muszą zrozumieć ogólną architekturę projektu oraz zasady, jakie powinny zostać zastosowane w dokumentacji. Dokumentacja kodu jest kluczowa dla przyszłej konserwacji i rozwoju aplikacji, a jej przygotowanie powinno obejmować nie tylko opis funkcji i klas, ale także konwencje nazewnictwa, style kodowania oraz strategie testowania. Przykładem może być zastosowanie standardu JSDoc, który pozwala na generowanie dokumentacji z komentarzy w kodzie, co ułatwia zrozumienie struktury i funkcjonowania aplikacji. Dobra dokumentacja zapewnia, że nowi członkowie zespołu będą mogli szybko odnaleźć się w projekcie. Zespołowa praca nad dokumentacją gwarantuje, że wszystkie aspekty projektu zostaną uwzględnione i odpowiednio udokumentowane, co jest niezbędne dla efektywności projektu."
  },
  {
    "id": "inf04-235",
    "kat": "oop",
    "tresc": "Który z wymienionych przykładów ilustruje projektowanie interfejsu zgodnego z zasadami user experience (UX)?",
    "odpowiedzi": [
      "Użycie czytelnych czcionek i intuicyjnego układu elementów",
      "Brak opcji cofnięcia już wykonanej akcji",
      "Przycisk umieszczony w przypadkowym miejscu aplikacji",
      "Zastosowanie jedynie jednego koloru w całym interfejsie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Użycie czytelnych czcionek i intuicyjnego układu elementów to kluczowe zasady projektowania zgodne z user experience (UX). Przejrzystość i estetyka interfejsu zwiększają komfort użytkownika i ułatwiają korzystanie z aplikacji. Intuicyjny układ elementów pozwala na szybkie odnalezienie potrzebnych funkcji, co redukuje frustrację użytkownika i skraca czas potrzebny na realizację zadania. UX opiera się na badaniach dotyczących zachowań użytkowników i dostosowywaniu projektu do ich potrzeb."
  },
  {
    "id": "inf04-236",
    "kat": "web",
    "tresc": "Szablon MojaTablica oferuje funkcjonalność tablicy z indeksami oraz elementami różnych typów. W oparciu o pokazany kod, który wykorzystuje ten szablon do tworzenia tablicy asocjacyjnej, wskaż definicję, która posługuje się szablonem do zainicjowania tablicy, gdzie indeksami są liczby całkowite, a elementami są napisy?",
    "odpowiedzi": [
      "MojaTablica tab2 = new MojaTablica()",
      "int tab2[] = new MojaTablica()",
      "int tab2 = new MojaTablica()",
      "MojaTablica tab2 = MOjaTablica()"
    ],
    "poprawna": 0,
    "wyjasnienie": "Aby utworzyć tablicę asocjacyjną w oparciu o szablon, należy zainicjalizować ją przy użyciu właściwej składni: MojaTablica tab2 = new MojaTablica();. Tego typu deklaracja tworzy obiekt tablicy, gdzie klucze są liczbami całkowitymi, a wartości przechowywane w tablicy to napisy. Tablice asocjacyjne to potężne narzędzie pozwalające na szybkie wyszukiwanie i przechowywanie danych, bazujące na unikalnych kluczach, co umożliwia efektywne zarządzanie złożonymi strukturami danych.",
    "trescHtml": "Szablon MojaTablica oferuje funkcjonalność tablicy z indeksami oraz elementami różnych typów. W oparciu o pokazany kod, który wykorzystuje ten szablon do tworzenia tablicy asocjacyjnej, wskaż definicję, która posługuje się szablonem do zainicjowania tablicy, gdzie indeksami są liczby całkowite, a elementami są napisy?<br><pre>MojaTablica tab1 = new MojaTablica&lt;string, string&gt;();\ntab1[&quot;good&quot;] = &quot;dobry&quot;;</pre>"
  },
  {
    "id": "inf04-237",
    "kat": "oop",
    "tresc": "W jaki sposób definiuje się konstruktor kopiujący w ramach klasy?",
    "odpowiedzi": [
      "Tworzy nowy obiekt jako wierną kopię innego obiektu",
      "Generuje nowy obiekt klasy bez przypisywania wartości",
      "Generuje nowy obiekt i usuwa wcześniejszy",
      "Inicjuje obiekt klasy na podstawie klasy dziedziczącej"
    ],
    "poprawna": 0,
    "wyjasnienie": "Konstruktor kopiujący to specjalny typ konstruktora, który tworzy nowy obiekt będący dokładną kopią innego obiektu tej samej klasy. Jest to niezwykle przydatne, gdy chcemy zduplikować istniejący obiekt, zachowując jego stan i wartości wszystkich składowych. Konstruktor kopiujący przyjmuje jako argument referencję do obiektu tej samej klasy, co pozwala na kopiowanie zarówno podstawowych typów danych, jak i dynamicznie alokowanych zasobów. Jego zastosowanie jest kluczowe w sytuacjach, gdy musimy pracować z obiektami dynamicznymi lub kopiować obiekty zarządzające wskaźnikami, aby uniknąć problemów związanych z wielokrotnym zwalnianiem tej samej pamięci."
  },
  {
    "id": "inf04-238",
    "kat": "cpp",
    "tresc": "Jaką funkcję pełnią okna dialogowe niemodalne?",
    "odpowiedzi": [
      "zarządzania ustawieniami aplikacji, jako okno, które pozostaje widoczne na ekranie przez cały czas trwania aplikacji",
      "prezentowania komunikatów, które wymagają potwierdzenia, aby kontynuować działanie aplikacji",
      "wstrzymywania działania aplikacji w czasie wprowadzania oraz zatwierdzania danych",
      "zarządzania stanem aplikacji za pomocą systemów menu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Okna dialogowe niemodalne, czasem zwane też oknami narzędziowymi albo pomocniczymi, to bardzo praktyczny element interfejsu użytkownika. To, co wyróżnia je spośród innych typów okien, to fakt, że użytkownik może korzystać równocześnie zarówno z tego okna, jak i z głównej aplikacji. Nie blokuje ono działania programu - wszystko jest dostępne w tym samym czasie. Najczęściej takie okna służą do zarządzania ustawieniami aplikacji albo wywoływania funkcji, które użytkownik może modyfikować na bieżąco, bez konieczności zamykania tego okna po każdej zmianie. Przykład z życia: paleta warstw w programach graficznych (np. GIMP czy Photoshop) albo okno stylów w edytorze tekstu. Dla mnie osobiście, taki model pracy jest dużo wygodniejszy niż korzystanie z okien modalnych, bo pozwala płynnie zmieniać ustawienia bez przerywania pracy. Dobrą praktyką w branży jest, żeby okna niemodalne nie zasłaniały kluczowych elementów interfejsu i były jasno oznaczone, by użytkownik wiedział, że może je w każdej chwili zamknąć, nie tracąc postępów. Takie podejście jest wręcz rekomendowane w wytycznych projektowania UX publikowanych przez Apple czy Microsoft (np. Human Interface Guidelines). Okna niemodalne są szczególnie ważne w aplikacjach wymagających ciągłego dostępu do narzędzi lub parametrów, np. edytorach grafiki, IDE czy programach CAD. Warto o tym pamiętać, projektując bardziej złożone systemy."
  },
  {
    "id": "inf04-239",
    "kat": "web",
    "tresc": "Co to jest debouncing w JavaScript?",
    "odpowiedzi": [
      "Technika ograniczająca częstotliwość wywoływania funkcji poprzez opóźnienie jej wykonania",
      "Mechanizm zarządzania pamięcią dla zmiennych globalnych",
      "Proces optymalizacji kodu JavaScript podczas kompilacji",
      "Metoda usuwania zduplikowanych zdarzeń w kodzie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Debouncing to technika programistyczna stosowana w JavaScript, która ma na celu ograniczenie częstotliwości wywoływania funkcji poprzez wprowadzenie opóźnienia w jej wykonaniu. Zazwyczaj jest wykorzystywana w kontekście zdarzeń, takich jak przewijanie, zmiana rozmiaru okna czy wprowadzanie danych do formularzy. Przykładowo, przy użyciu debouncingu w funkcji, która wykonuje zapytanie do serwera podczas pisania w polu tekstowym, można ustawić opóźnienie, które uniemożliwi wielokrotne wywołanie funkcji przed upływem określonego czasu. Taki zabieg pozwala na zredukowanie liczby niepotrzebnych zapytań, co z kolei zmniejsza obciążenie serwera i poprawia wydajność aplikacji. W praktyce implementacja debouncingu często korzysta z techniki setTimeout, gdzie po każdym wywołaniu funkcji z resetowaniem timera czeka się na ostatnie wywołanie przed wykonaniem funkcji. Dobrym przykładem jest sytuacja, gdy użytkownik wpisuje tekst w polu wyszukiwania: zamiast wysyłać zapytanie za każdym razem, gdy zmienia się jego zawartość, można ustawić debouncing na 300 milisekund, co pozwala na wysłanie zapytania tylko po zakończeniu pisania, gdy użytkownik przestaje wprowadzać dane."
  },
  {
    "id": "inf04-240",
    "kat": "mobile",
    "tresc": "Które z podanych logo reprezentuje narzędzie, które nie jest używane do tworzenia aplikacji mobilnych?",
    "odpowiedzi": [
      "2",
      "4",
      "3",
      "1"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybrałeś odpowiedź nr 4, czyli logo Xcode. To rzeczywiście poprawny wybór, bo Xcode to środowisko programistyczne stworzone przez Apple głównie do tworzenia aplikacji na systemy iOS, macOS, watchOS oraz tvOS. W praktyce Xcode jest praktycznie niezbędny, jeśli chodzi o natywny rozwój aplikacji mobilnych na iPhone’a czy iPada - zresztą Apple wymaga używania tego narzędzia do publikowania aplikacji w App Store. Jednak gdy spojrzymy na pozostałe loga: Android Studio (1), Xamarin (3) oraz Angular (2), to tylko Angular nie jest narzędziem do budowy natywnych aplikacji mobilnych. Angular to framework frontendowy, używany głównie do tworzenia aplikacji webowych typu SPA (Single Page Application). Oczywiście, da się użyć Angulara z Cordovą czy Ionicem, żeby zrobić hybrydową aplikację na telefon, ale to nie jest to samo, co pełnoprawny toolchain do mobilnych aplikacji natywnych. W branży panuje przekonanie, że lepiej korzystać z narzędzi dedykowanych platformie, bo to daje lepszą wydajność i stabilność, a Angular to rozwiązanie, które jest bliżej weba niż mobile. Takie rozróżnienie jest ważne zwłaszcza przy podejmowaniu decyzji o technologii przy większych projektach mobilnych.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53826.jpg"
    }
  },
  {
    "id": "inf04-241",
    "kat": "bhp",
    "tresc": "Co to jest GraphQL?",
    "odpowiedzi": [
      "Język zapytań do API oraz środowisko wykonawcze do obsługi tych zapytań",
      "Biblioteka do tworzenia grafów i diagramów w aplikacjach webowych",
      "Format danych podobny do JSON używany w komunikacji między aplikacjami",
      "System zarządzania bazami grafowymi"
    ],
    "poprawna": 0,
    "wyjasnienie": "GraphQL to innowacyjny język zapytań do API oraz środowisko wykonawcze, które umożliwia efektywne i elastyczne pobieranie oraz manipulowanie danymi. W przeciwieństwie do tradycyjnych API REST, gdzie każde zapytanie zwraca predefiniowany zbiór danych, GraphQL pozwala klientowi na zdefiniowanie dokładnie tego, co chce otrzymać. Oznacza to, że aplikacja może uniknąć nadmiarowych danych lub wielokrotnych zapytań do serwera. Przykładowo, w aplikacji mobilnej, która wyświetla profil użytkownika, możemy za pomocą jednego zapytania uzyskać wszystkie potrzebne informacje, takie jak imię, nazwisko, zdjęcie oraz listę znajomych, zamiast wysyłać osobne zapytania dla każdego z tych elementów. Tego rodzaju elastyczność jest kluczowa w skalowalnych architekturach, gdzie różne klienci mogą potrzebować różnych zbiorów danych. GraphQL promuje również dobre praktyki w zakresie wersjonowania API, umożliwiając jego rozwój bez wprowadzania niekompatybilnych zmian dla bieżących klientów."
  },
  {
    "id": "inf04-242",
    "kat": "web",
    "tresc": "Co to jest destructuring assignment w JavaScript?",
    "odpowiedzi": [
      "Składnia pozwalająca na rozpakowanie wartości z tablic lub obiektów do oddzielnych zmiennych",
      "Technika optymalizacji kodu przez kompilator",
      "Metoda usuwania nieużywanych zmiennych z kodu",
      "Proces konwersji typów danych w JavaScript"
    ],
    "poprawna": 0,
    "wyjasnienie": "Destructuring assignment w JavaScript to technika, która pozwala na wygodne i intuicyjne rozpakowywanie wartości z tablic oraz obiektów, co znacząco ułatwia pracę z danymi. Używając tej składni, możemy przypisywać wartości do zmiennych w bardziej przejrzysty sposób. Na przykład, jeśli mamy obiekt z danymi użytkownika, zamiast pisać wiele linii kodu, aby uzyskać dostęp do poszczególnych właściwości, możemy użyć destructuring. Przykład: const user = { name: 'Jan', age: 30 }; const { name, age } = user; Teraz mamy bezpośredni dostęp do zmiennych name i age, co poprawia czytelność kodu. Destructuring jest również przydatny w kontekście funkcji, gdzie możemy rozpakowywać argumenty w sposób bardziej zrozumiały. Jest to zgodne z najlepszymi praktykami programowania w JavaScript, co sprawia, że kod jest bardziej zwięzły oraz łatwiejszy do utrzymania. Dodatkowo, technika ta wspiera rozwój złożonych aplikacji, gdzie zarządzanie danymi i ich struktura odgrywają kluczową rolę."
  },
  {
    "id": "inf04-243",
    "kat": "cpp",
    "tresc": "W przedsiębiorstwie IT obowiązują określone zasady dotyczące zarządzania projektami, co wskazuje, że firma wykorzystuje model zarządzania",
    "odpowiedzi": [
      "zwinny",
      "kaskadowy",
      "spiralny",
      "prototypowy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybrałeś zarządzanie zwinne - i to jest strzał w dziesiątkę. W praktyce, podejścia zwinne, jak Scrum czy Kanban, opierają się właśnie na podziale pracy na krótkie iteracje, czyli tzw. sprinty. W opisie z pytania mamy tygodniowe sprinty, czyli czas, gdy zespół skupia się na realizacji konkretnego, małego fragmentu produktu. Rozpoczęcie sprintu to planowanie i dyskusja w zespole, a zakończenie - akceptacja przez klienta, zazwyczaj po przeprowadzeniu testów. Takie podejście jest w IT bardzo cenione, bo pozwala szybko reagować na zmiany i stale dostarczać działające fragmenty aplikacji. Z mojego doświadczenia, firmy IT prawie zawsze wybierają taki model, jeśli klient wymaga elastyczności. Typowe dla zwinnnych metod są też codzienne spotkania (daily stand-up), retrospektywy i bliski kontakt z klientem, który daje feedback na bieżąco. Warto wiedzieć, że metody zwinne są opisane np. w Agile Manifesto i są rekomendowane przez wiele organizacji branżowych, takich jak PMI Agile czy Scrum.org. Dzięki temu zespoły mogą szybciej dostarczać wartość, minimalizować ryzyko i lepiej zarządzać wymaganiami klienta. Co istotne, zwinność to nie tylko sposób pracy, ale cały sposób myślenia o projekcie - nastawienie na ciągłą poprawę i współpracę. Tak naprawdę, większość nowoczesnych projektów IT nie wyobraża sobie dziś pracy inaczej niż w modelu zwinnym.",
    "trescHtml": "W przedsiębiorstwie IT obowiązują określone zasady dotyczące zarządzania projektami, co wskazuje, że firma wykorzystuje model zarządzania <br><br> <table><tbody><tr><td>Prace dzielimy na sprinty 1 tygodniowe.Każdy sprint obejmuje mały fragment funkcjonalności aplikacji.Sprint rozpoczynamy od podziału prac i dyskusji.Sprint kończymy na zatwierdzeniu testów przez klienta.</td></tr></tbody></table>"
  },
  {
    "id": "inf04-244",
    "kat": "oop",
    "tresc": "Podejście obiektowe w rozwiązywaniu problemów obejmuje między innymi:",
    "odpowiedzi": [
      "klasy, obiekty oraz hermetyzację",
      "zmienne, procedury oraz funkcje",
      "pola, metody, rekurencję oraz kwerendy",
      "wyzwalacze i polimorfizm"
    ],
    "poprawna": 0,
    "wyjasnienie": "Podejście obiektowe, zwane też programowaniem obiektowym (OOP), naprawdę opiera się na takich pojęciach jak klasy, obiekty i hermetyzacja. Klasa to taki szablon, z którego tworzy się obiekty - czyli konkretne instancje tej klasy działające w pamięci komputera. Hermetyzacja polega na tym, że ukrywamy szczegóły implementacji i wystawiamy na zewnątrz tylko niezbędne interfejsy. Moim zdaniem to jest jeden z najważniejszych aspektów OOP, bo pozwala nam lepiej zarządzać złożonością dużych systemów. Przykładowo, w językach takich jak Java czy C#, klasa samochód może mieć prywatne pola (np. numer VIN), a dostęp do nich uzyskujemy tylko przez określone publiczne metody (gettery i settery). To bardzo pomaga, gdy w zespole kilka osób pracuje nad tym samym kodem - nie trzeba wiedzieć wszystkiego o wnętrzu klasy, by z niej korzystać. W praktyce, modelowanie problemów za pomocą obiektów i klas pozwala odwzorować realne byty z rzeczywistego świata w oprogramowaniu. Standardy branżowe, jak SOLID czy zasada pojedynczej odpowiedzialności, podkreślają konieczność stosowania hermetyzacji, bo to przekłada się na elastyczność i łatwość utrzymania kodu. Z mojego doświadczenia, jeśli dobrze opanujesz te podstawy OOP, dużo szybciej zrozumiesz bardziej zaawansowane koncepty, jak dziedziczenie czy polimorfizm. To naprawdę solidny fundament, z którego korzysta praktycznie każdy nowoczesny język programowania."
  },
  {
    "id": "inf04-245",
    "kat": "cpp",
    "tresc": "Jaką wartość ma zmienna b po wykonaniu poniższego kodu?",
    "odpowiedzi": [
      "5",
      "11",
      "2",
      "20"
    ],
    "poprawna": 0,
    "wyjasnienie": "Warunek a<=10 jest spełniony dla a przyjmującego kolejno wartości 1, 3, 5, 7 i 9, czyli pętla wykonuje się pięć razy, za każdym razem odejmując od b wartość c równą 3, więc b maleje z 20 do 5.",
    "trescHtml": "Jaką wartość ma zmienna b po wykonaniu poniższego kodu?<br><br><pre>int a = 1, b = 20, c = 3;\nwhile (a &lt;= 10) {\n    b = b - c;\n    a += 2;\n}</pre>"
  },
  {
    "id": "inf04-246",
    "kat": "bhp",
    "tresc": "Środowiskiem dedykowanym do tworzenia aplikacji mobilnych dla urządzeń Apple i wykorzystującym do tego celu różne języki programowania w tym Java i Objective C jest",
    "odpowiedzi": [
      "XCode",
      "Android Studio",
      "NetBeans",
      "React Native"
    ],
    "poprawna": 0,
    "wyjasnienie": "XCode to środowisko, które faktycznie jest fundamentem tworzenia aplikacji na urządzenia Apple, czyli iPhone’y, iPady czy nawet MacBooki. Apple od lat inwestuje w rozwój XCode i właśnie tam programiści mogą budować zarówno aplikacje natywne, jak i np. gry - i to z wykorzystaniem różnych języków, takich jak Objective-C i Swift. Co ciekawe, dawniej używano też Objective-C prawie wyłącznie, ale od kilku lat Apple promuje Swift, bo jest nowocześniejszy i dużo przyjemniej się w nim pisze. Moim zdaniem XCode to taki niezbędnik - bez niego praktycznie nie da się pisać porządnych aplikacji na iOS czy macOS. Samo środowisko jest zintegrowane ze wszystkimi narzędziami Apple: symulatorem urządzeń, Interface Builderem do projektowania graficznego oraz narzędziami do debugowania i testowania. Z mojego doświadczenia, jak ktoś zaczyna przygodę z aplikacjami mobilnymi dla Apple, to właśnie XCode jest pierwszym programem, z którym spędzi dużo czasu. I trochę ułatwia życie, bo automatycznie konfiguruje projekty pod standardy Apple, nie trzeba nic ręcznie ustawiać. To też świetne miejsce do nauki, bo dokumentacja jest wprost wbudowana w środowisko. Co ważne, XCode jest wymagany, żeby wrzucić gotową aplikację do App Store - tak jest po prostu zrobiony ekosystem Apple i żadna alternatywa nie daje tyle integracji i wsparcia dla natywnych rozwiązań Apple."
  },
  {
    "id": "inf04-247",
    "kat": "bhp",
    "tresc": "Jakie są kluczowe etapy resuscytacji krążeniowo-oddechowej?",
    "odpowiedzi": [
      "30 uciśnięć klatki piersiowej na przemian z 2 wdechami ratowniczymi",
      "20 uciśnięć klatki piersiowej na przemian z 5 wdechami ratowniczymi",
      "10 uciśnięć klatki piersiowej bez wdechów",
      "30 wdechów ratowniczych bez uciśnięć"
    ],
    "poprawna": 0,
    "wyjasnienie": "30 uciśnięć klatki piersiowej na przemian z 2 wdechami ratowniczymi to standardowy protokół resuscytacji krążeniowo-oddechowej (RKO) zgodny z wytycznymi Europejskiej Rady Resuscytacji (ERC). Uciśnięcia wykonywane są na głębokość około 5-6 cm w tempie 100-120 uciśnięć na minutę. Po 30 uciśnięciach wykonuje się 2 wdechy ratownicze, które powinny być wykonywane z odpowiednią siłą, aby unieść klatkę piersiową poszkodowanego. Taka sekwencja jest podstawą pierwszej pomocy i może uratować życie osoby, u której doszło do zatrzymania akcji serca. Resuscytację należy kontynuować do momentu przybycia służb ratunkowych lub odzyskania przytomności przez poszkodowanego."
  },
  {
    "id": "inf04-248",
    "kat": "web",
    "tresc": "Który język programowania jest używany do stylizacji stron internetowych?",
    "odpowiedzi": [
      "CSS",
      "JavaScript",
      "HTML",
      "PHP"
    ],
    "poprawna": 0,
    "wyjasnienie": "CSS, czyli Cascading Style Sheets, jest językiem stylizacji, który służy do opisywania wyglądu dokumentów napisanych w HTML i XML. Umożliwia on oddzielenie treści od prezentacji, co jest kluczowe w tworzeniu nowoczesnych, responsywnych i estetycznie atrakcyjnych stron internetowych. Dzięki CSS można definiować różne aspekty stylów, takie jak kolory, czcionki, marginesy, a także układ elementów na stronie. Przykładowo, za pomocą prostych reguł CSS można zmienić kolor tła na zielony, a tekst na biały, co można osiągnąć przy pomocy następującego kodu: `body { background-color: green; color: white; }`. Współczesne standardy CSS, jak CSS3, wprowadzają także zaawansowane techniki, takie jak animacje czy przejścia, co daje jeszcze większe możliwości w stylizacji stron. Ponadto, dobre praktyki obejmują użycie arkuszy stylów w zewnętrznych plikach, co pozwala na ich ponowne wykorzystanie i lepszą organizację kodu, a także ułatwia zarządzanie stylem w dużych projektach."
  },
  {
    "id": "inf04-249",
    "kat": "sql",
    "tresc": "Z jakiej kolekcji powinno się korzystać, aby przechowywać informacje związane z elementem interfejsu użytkownika w taki sposób, aby ten element był informowany przez kolekcję o dodaniu, usunięciu lub zmianie jej zawartości?",
    "odpowiedzi": [
      "ObservableCollection",
      "ReadOnlyCollection",
      "KeyedCollection",
      "Collection"
    ],
    "poprawna": 0,
    "wyjasnienie": "ObservableCollection to zdecydowanie najlepszy wybór w sytuacji, gdy zachodzi potrzeba powiadamiania elementów interfejsu użytkownika o zmianach w kolekcji. W praktyce, kiedy pracujesz np. z WPF, UWP albo MAUI, to ObservableCollection automatycznie informuje UI o dodaniu, usunięciu czy modyfikacji elementów. Wszystko dzięki temu, że implementuje interfejs INotifyCollectionChanged. Moim zdaniem praktyczne zastosowanie jest mega - gdy masz np. listę produktów, która wyświetla się użytkownikowi, to po prostu dokładasz lub usuwasz elementy z ObservableCollection i nie musisz ręcznie odświeżać widoku. Framework sam ogarnia powiązanie danych, bo kolekcja emituje zdarzenia CollectionChanged. Takie podejście jest spójne z zasadami MVVM i ogólnie promowane przez Microsoft w oficjalnych dokumentacjach. Często spotkać można rozwiązania, gdzie ktoś używa zwykłej List lub Collection, ale wtedy tracisz te automatyczne powiadomienia i pojawia się masa kodu-boilerplate. Szczerze mówiąc, nie widzę sensu kombinować z innymi kolekcjami, jeśli zależy Ci na dynamicznym, responsywnym UI. ObservableCollection to po prostu standard branżowy w .NET, jak dla mnie nie ma lepszej opcji na takie zastosowania."
  },
  {
    "id": "inf04-250",
    "kat": "oop",
    "tresc": "W C++ mechanizm programowania obiektowego, który wykorzystuje funkcje wirtualne (ang. Virtual) i umożliwia programiście pominięcie kontroli klasy pochodnej podczas wywoływania metod, nazywa się",
    "odpowiedzi": [
      "polimorfizmem",
      "dziedziczeniem",
      "hermetyzacją",
      "przeciążeniem"
    ],
    "poprawna": 0,
    "wyjasnienie": "Polimorfizm to mechanizm w programowaniu obiektowym, który pozwala na wywoływanie metod na obiektach różnych klas przez wspólny interfejs lub klasę bazową. Dzięki temu programista może pisać bardziej elastyczny i modułowy kod, w którym konkretna implementacja metody jest wybierana w czasie działania programu. Kluczową rolę w polimorfizmie odgrywają funkcje wirtualne (virtual), które umożliwiają nadpisanie metod w klasach dziedziczących. Polimorfizm upraszcza rozbudowę aplikacji i minimalizuje potrzebę wielokrotnego pisania tego samego kodu, co jest istotne w dużych projektach programistycznych. Przykładem jest klasa Figura, która może mieć metody obliczania pola powierzchni, a klasy dziedziczące, takie jak Kolo i Kwadrat, implementują te metody w sposób specyficzny dla swojej geometrii."
  },
  {
    "id": "inf04-251",
    "kat": "algo",
    "tresc": "Która metoda wyszukiwania potrzebuje posortowanej listy do prawidłowego działania?",
    "odpowiedzi": [
      "Wyszukiwanie binarne",
      "Wyszukiwanie liniowe",
      "Wyszukiwanie sekwencyjne",
      "Wyszukiwanie z hashem"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wyszukiwanie binarne wymaga posortowanej tablicy do działania, co pozwala na dzielenie tablicy na pół przy każdym kroku, redukując liczbę operacji do O(log n). Algorytm ten działa poprzez porównanie poszukiwanego elementu ze środkowym elementem tablicy - jeśli element jest mniejszy, wyszukiwanie kontynuuje w lewej części tablicy, a jeśli większy, w prawej. Dzięki tej efektywności, wyszukiwanie binarne jest szeroko stosowane w bazach danych, systemach plików oraz aplikacjach, które operują na dużych zbiorach danych. Wyszukiwanie binarne jest prostym, ale potężnym algorytmem, który znacząco skraca czas przeszukiwania dużych zbiorów."
  },
  {
    "id": "inf04-252",
    "kat": "sprzet",
    "tresc": "Jak określa się proces transferu danych z lokalnego komputera na serwer?",
    "odpowiedzi": [
      "Wysyłanie danych",
      "Przesyłanie danych",
      "Streaming",
      "Pobieranie danych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Proces przesyłania danych z komputera lokalnego na serwer nazywany jest wysyłaniem danych. To kluczowy element komunikacji w sieciach komputerowych, który wskazuje na transfer informacji z jednego punktu do drugiego. Wysyłanie danych odbywa się za pomocą różnych protokołów, takich jak FTP (File Transfer Protocol), HTTP (Hypertext Transfer Protocol) czy SFTP (Secure File Transfer Protocol). Przykładem może być przesyłanie plików z komputera na zdalny serwer, co jest powszechnie wykorzystywane w przypadku tworzenia stron internetowych. W kontekście aplikacji, wysyłanie danych może dotyczyć również przesyłania formularzy do bazy danych. Ważne jest, aby dane były odpowiednio pakowane i kodowane w celu zapewnienia ich integralności oraz bezpieczeństwa. Stosowanie protokołów szyfrowania, takich jak SSL/TLS, dodatkowo zabezpiecza proces, co jest istotne w dobie rosnących zagrożeń cybernetycznych. Zbierając wszystkie te elementy, wysyłanie danych jest fundamentalnym procesem w architekturze nowoczesnych systemów informatycznych."
  },
  {
    "id": "inf04-253",
    "kat": "algo",
    "tresc": "Który z poniższych problemów jest najczęściej rozwiązywany z zastosowaniem algorytmu rekurencyjnego?",
    "odpowiedzi": [
      "Generowanie ciągu Fibonacciego",
      "Wyszukiwanie binarne w uporządkowanej tablicy",
      "Obliczanie sumy elementów w tablicy",
      "Sortowanie za pomocą metody QuickSort"
    ],
    "poprawna": 0,
    "wyjasnienie": "Generowanie ciągu Fibonacciego to klasyczny przykład problemu, który najczęściej rozwiązuje się za pomocą algorytmu rekurencyjnego. Algorytm rekurencyjny wywołuje sam siebie, dzieląc problem na mniejsze podproblemy, aż do osiągnięcia przypadku bazowego. W przypadku Fibonacciego każda liczba jest sumą dwóch poprzednich, a algorytm rekurencyjny odwzorowuje to wprost poprzez wywołania fib(n-1) + fib(n-2). Rekurencja jest intuicyjna i często stosowana w zadaniach matematycznych, takich jak obliczanie silni czy rozwiązywanie problemów związanych z przeszukiwaniem drzew. Choć rekurencja jest elegancka, dla dużych n może prowadzić do nadmiarowych obliczeń, dlatego często optymalizuje się ją za pomocą pamięci podręcznej (memoizacji) lub iteracyjnych wersji algorytmu."
  },
  {
    "id": "inf04-254",
    "kat": "oop",
    "tresc": "W języku C# szablon List zapewnia funkcjonalność listy. Z tworzenia obiektu typu List wynika, że jego składnikami są: List<int> wykaz = new List<int>();",
    "odpowiedzi": [
      "liczby całkowite",
      "elementy typu List",
      "liczby rzeczywiste",
      "elementy o nieokreślonym typie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Deklaracja List<int> tworzy listę generyczną, w której parametr typu int określa, że przechowywanymi elementami mogą być wyłącznie liczby całkowite."
  },
  {
    "id": "inf04-255",
    "kat": "bhp",
    "tresc": "Co oznacza akronim IDE w kontekście programowania?",
    "odpowiedzi": [
      "Integrated Development Environment",
      "Zintegrowane Środowisko Debugowania",
      "Interaktywny Edytor Debugowania",
      "Interaktywny Silnik Programistyczny"
    ],
    "poprawna": 0,
    "wyjasnienie": "IDE, czyli Zintegrowane Środowisko Programistyczne, to naprawdę przydatne narzędzie. Zajmuje się nie tylko edytowaniem kodu, ale łączy w sobie kompilator, debugger i wiele innych rzeczy, które pomagają w tworzeniu oprogramowania. Dzięki IDE można szybciej pisać programy i lepiej ogarniać projekty. A najpopularniejsze z nich, jak Visual Studio, IntelliJ IDEA czy Eclipse, wspierają różne języki programowania, więc są bardzo uniwersalne. Moim zdaniem, korzystanie z IDE to prawie obowiązek dla każdego programisty!"
  },
  {
    "id": "inf04-256",
    "kat": "web",
    "tresc": "Fragment kodu w języku JavaScript to",
    "odpowiedzi": [
      "Definicja funkcji strzałkowej",
      "Prototyp metody klasy",
      "Definicja zmiennej typu tablicowego",
      "Prototyp interfejsu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Ten fragment kodu w JavaScript to klasyczny przykład funkcji strzałkowej, czyli tzw. arrow function. To funkcja zdefiniowana w bardzo nowoczesny, oszczędny sposób, który pojawił się wraz z ES6 (ECMAScript 2015). Taki zapis pozwala na szybkie tworzenie prostych funkcji anonimowych, bez potrzeby używania słowa kluczowego 'function'. Ma to ogromne znaczenie np. przy pracy z wyrażeniami funkcyjnymi, callbackami albo wszędzie tam, gdzie liczy się zwięzłość kodu. Samo 'let modulo = (x, y) => x % y;' oznacza, że tworzymy zmienną 'modulo', która przechowuje funkcję przyjmującą dwa argumenty i od razu zwracającą resztę z dzielenia x przez y. Co ciekawe, funkcje strzałkowe różnią się od tradycyjnych tym, że nie mają własnego kontekstu this (dziedziczą go z otoczenia). To jest bardzo przydatne np. przy pracy w metodach klas lub obiektach, gdzie nie chcemy nieoczekiwanej zmiany kontekstu. Moim zdaniem warto nawykowo korzystać z tej składni, bo kod robi się dużo czytelniejszy i łatwiejszy w utrzymaniu. W różnych frameworkach (np. React) funkcje strzałkowe są wręcz codziennością - definiuje się tak np. proste event handlery czy filtry. No i jeszcze jedno: taka funkcja jest idealna, gdy chcemy przekazać logikę w jednym krótkim wyrażeniu bez robienia bałaganu w kodzie.",
    "trescHtml": "Fragment kodu w języku JavaScript to <pre>let modulo = (x, y) =&gt; x % y;</pre>"
  },
  {
    "id": "inf04-257",
    "kat": "sieci",
    "tresc": "Jaką cechą charakteryzuje się sieć asynchroniczna?",
    "odpowiedzi": [
      "Dane są przesyłane w sposób nieciągły, bez synchronizacji zegarów",
      "Dane są przesyłane jedynie w określonych przedziałach czasowych",
      "Jest bardziej niezawodna od sieci synchronicznej",
      "Wymaga synchronizacji zegarów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Sieci asynchroniczne to rodzaj systemów komunikacyjnych, w których dane są przesyłane w sposób nieciągły, co oznacza, że nie wymagają one synchronizacji zegarów pomiędzy urządzeniami. W takich sieciach, każda jednostka przesyła dane w dowolnym momencie, co zwiększa elastyczność i efektywność komunikacji. Przykładem zastosowania sieci asynchronicznych są systemy oparte na protokołach, takich jak UART (Universal Asynchronous Receiver-Transmitter), które są powszechnie używane w mikrokomputerach oraz różnych urządzeniach elektronicznych. W kontekście standardów, sieci asynchroniczne są często stosowane w komunikacji szeregowej, gdzie dane są przesyłane bez ustalonych ram czasowych, co pozwala na redukcję opóźnień i zwiększenie przepustowości. W praktyce, taki model komunikacji jest idealny w sytuacjach, gdzie ciągłość przesyłu danych nie jest kluczowa, jak w przypadku transmisji danych z czujników czy urządzeń IoT, gdzie urządzenia mogą nadawać dane, gdy są gotowe, a nie w ustalonych interwałach czasowych."
  },
  {
    "id": "inf04-258",
    "kat": "web",
    "tresc": "Które z poniższych NIE jest typem wartości zwracanej przez funkcję w języku JavaScript?",
    "odpowiedzi": [
      "Method",
      "Object",
      "Undefined",
      "Number"
    ],
    "poprawna": 0,
    "wyjasnienie": "W języku JavaScript funkcje mogą zwracać różne typy wartości, takie jak obiekty, liczby czy typ undefined. Wśród wymienionych opcji, 'Method' nie jest typem wartości zwracanej przez funkcję. W rzeczywistości, metoda w JavaScript to funkcja przypisana do obiektu. Jeżeli definiujemy funkcję wewnątrz obiektu, to możemy ją nazwać metodą tego obiektu, ale nie jest to typ wartości. Przykładowo, jeżeli mamy obiekt o nazwie 'person' i metodę 'greet', która zwraca powitanie: const person = { name: 'Jan', greet: function() { return 'Cześć, ' + this.name; } }; W powyższym przypadku, 'greet' jest metodą, ale jej wartością zwracaną jest typ string, co jest typowym zachowaniem funkcji. Dobrą praktyką jest zrozumienie różnicy między funkcjami a ich zastosowaniami w obiektach, co pozwala na lepsze projektowanie kodu oraz ukierunkowanie na zasady programowania obiektowego, które są kluczowe w JavaScript."
  },
  {
    "id": "inf04-259",
    "kat": "web",
    "tresc": "Podaj przykład incydentu w miejscu pracy?",
    "odpowiedzi": [
      "kontuzja stawu skokowego, która zdarzyła się w trakcie bezpośredniej drogi do miejsca zatrudnienia",
      "złamanie nogi w trakcie urlopu wypoczynkowego przyznanego przez pracodawcę",
      "złe samopoczucie spowodowane przewlekłą chorobą zatrudnionego, które wystąpiło w biurze",
      "oparzenie dłoni, które miało miejsce podczas nieobowiązkowego szkolenia w czasie prywatnym pracownika"
    ],
    "poprawna": 0,
    "wyjasnienie": "To właśnie sytuacja, gdy ktoś doznał kontuzji stawu skokowego podczas bezpośredniej drogi do pracy, jest klasycznym przykładem incydentu związanego z pracą, a konkretnie tzw. wypadku w drodze do pracy. Zgodnie z przepisami BHP oraz praktyką ubezpieczeniową, za incydent w miejscu pracy uznaje się nie tylko zdarzenia mające miejsce na terenie zakładu, ale także te występujące w drodze do lub z pracy - oczywiście pod warunkiem, że droga była bezpośrednia i nieprzerwana, bez załatwiania spraw prywatnych po drodze. Moim zdaniem ta kwestia jest często niedoceniana przez pracowników - wielu z nas zapomina, że wypadek w drodze do pracy daje podobne uprawnienia jak wypadek w zakładzie pracy, oczywiście po spełnieniu określonych wymogów formalnych, np. zgłoszenie incydentu pracodawcy, udokumentowanie miejsca i czasu zdarzenia. W praktyce wielu pracodawców i pracowników nie do końca rozumie, jakie sytuacje faktycznie podlegają pod te przepisy. Na przykład, jeśli ktoś skręcił nogę idąc prosto z domu do pracy i nie zatrzymywał się po drodze, to ten incydent kwalifikuje się jako wypadek w drodze do pracy. Warto znać te zasady, żeby nie przegapić swoich praw. Branżowe standardy, takie jak wytyczne PIP i ubezpieczycieli, jasno wskazują na obowiązek rejestrowania i analizowania takich zdarzeń, bo z punktu widzenia bezpieczeństwa pracy każde takie zdarzenie jest sygnałem do poprawy szeroko rozumianych warunków pracy, nawet jeśli zdarzy się poza samym biurem czy halą."
  },
  {
    "id": "inf04-260",
    "kat": "testy",
    "tresc": "Jakie elementy powinny być uwzględnione w scenariuszu testów aplikacji?",
    "odpowiedzi": [
      "Zestaw kroków do testowania, oczekiwanych rezultatów oraz warunków początkowych",
      "Strategia wdrożenia aplikacji w środowisku produkcyjnym",
      "Dokładne wytyczne dotyczące realizacji kodu",
      "Dokumentacja techniczna oprogramowania"
    ],
    "poprawna": 0,
    "wyjasnienie": "Scenariusz testowy aplikacji powinien zawierać szczegółowy opis kroków testowych, oczekiwane wyniki oraz warunki wstępne, które muszą być spełnione przed rozpoczęciem testu. Scenariusz testowy to kluczowy dokument w procesie testowania oprogramowania, który pozwala na systematyczne i dokładne sprawdzenie, czy aplikacja działa zgodnie z oczekiwaniami. Uwzględnienie kroków testowych pozwala na replikację testów, a opis warunków wstępnych zapewnia, że test jest przeprowadzany w odpowiednim środowisku."
  },
  {
    "id": "inf04-261",
    "kat": "oop",
    "tresc": "Które z wymienionych stwierdzeń najtrafniej charakteryzuje klasę dziedziczącą?",
    "odpowiedzi": [
      "Klasa, która wykorzystuje pola i metody innej klasy bez ich ponownej definicji",
      "Klasa, która dzieli swoje pola z klasami zaprzyjaźnionymi",
      "Klasa, która nie może posiadać konstruktorów ani destruktorów",
      "Klasa, która umożliwia wielokrotne dziedziczenie pól prywatnych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dziedziczenie w programowaniu obiektowym pozwala na tworzenie nowych klas na podstawie istniejących. Klasa dziedziczona (klasa pochodna) automatycznie uzyskuje dostęp do publicznych i chronionych pól oraz metod klasy bazowej, co eliminuje potrzebę ich ponownego definiowania. Dzięki dziedziczeniu można rozszerzać funkcjonalność istniejących klas, co prowadzi do bardziej efektywnego i modułowego kodu. Przykładem może być klasa 'Pojazd', po której dziedziczy klasa 'Samochód', zachowując wszystkie właściwości pojazdu i dodając specyficzne dla samochodu metody lub pola."
  },
  {
    "id": "inf04-262",
    "kat": "cpp",
    "tresc": "Jaką kategorię reprezentuje typ danych \"array\"?",
    "odpowiedzi": [
      "Typ danych złożony",
      "Typ wskaźników",
      "Typ logiczny",
      "Typ danych prosty"
    ],
    "poprawna": 0,
    "wyjasnienie": "Tablica ('array') jest przykładem złożonego typu danych, który pozwala na przechowywanie wielu wartości tego samego typu pod wspólną nazwą. Każdy element tablicy jest dostępny za pomocą indeksu, co umożliwia szybkie i efektywne operacje na dużych zbiorach danych. Tablice są szeroko wykorzystywane w programowaniu do przechowywania list, macierzy i innych struktur, gdzie konieczne jest przechowywanie dużych ilości danych tego samego rodzaju. Dzięki tablicom można zorganizować dane w sposób uporządkowany, co ułatwia ich przetwarzanie, sortowanie i wyszukiwanie."
  },
  {
    "id": "inf04-263",
    "kat": "web",
    "tresc": "Która metoda cyklu życia komponentu w React.js jest wywoływana tuż po zamontowaniu komponentu w DOM?",
    "odpowiedzi": [
      "componentDidMount()",
      "componentDidUpdate()",
      "componentWillMount()",
      "componentWillUnmount()"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź 'componentDidMount()' jest poprawna, ponieważ jest to metoda cyklu życia komponentu w React, która jest wywoływana tuż po zamontowaniu komponentu w DOM. To oznacza, że w tym momencie komponent jest już dostępny w drzewie DOM i możemy bezpiecznie wykonywać operacje, które wymagają dostępu do elementów DOM. Przykładem zastosowania tej metody może być wykonywanie zapytań do API w celu pobrania danych, które następnie będą renderowane w komponencie. Dobrą praktyką jest umieszczanie logiki inicjalizacyjnej, takiej jak ustawienie stanu komponentu na podstawie danych z API, w tej metodzie, co pozwala na odpowiednie zarządzanie cyklem życia komponentu. Dodatkowo, 'componentDidMount()' jest także idealnym miejscem do dodawania subskrypcji do zewnętrznych źródeł danych, takich jak sockety lub WebSocket, co również wymaga, aby komponent był zamontowany. Warto pamiętać, że metody cyklu życia są kluczowym elementem architektury React i mają istotny wpływ na wydajność oraz czytelność kodu."
  },
  {
    "id": "inf04-264",
    "kat": "cpp",
    "tresc": "Jakie oprogramowanie służy jako przykład programu do komunikacji audio-wideo?",
    "odpowiedzi": [
      "Microsoft Teams",
      "Notion",
      "Google Drive",
      "Slack"
    ],
    "poprawna": 0,
    "wyjasnienie": "Microsoft Teams to naprawdę fajne narzędzie do komunikacji. Łączy w sobie czat, wideo i audio, więc wszystko masz w jednym miejscu. Zostało stworzone przez Microsoft, żeby ułatwić współpracę w zespołach. To idealne, gdy trzeba prowadzić spotkania online z kilkoma osobami. Myślę, że to super rozwiązanie dla firm, które pracują zdalnie. Dzięki WebRTC jakość transmisji audio i wideo jest naprawdę wysoka. Można w nim organizować spotkania, webinary, a nawet stworzyć przestrzeń dla zespołów projektowych, gdzie można dzielić się plikami i prowadzić dyskusje. A jak jeszcze połączysz go z innymi aplikacjami Microsoft 365, jak OneNote czy SharePoint, to masz pełny zestaw do zarządzania projektami. Dobrze też, że Microsoft Teams dba o ochronę danych osobowych, więc jest bezpieczny dla różnych organizacji."
  },
  {
    "id": "inf04-265",
    "kat": "cpp",
    "tresc": "Które z wymienionych stwierdzeń najcelniej opisuje proces uruchamiania aplikacji?",
    "odpowiedzi": [
      "Wykonywanie programu na podstawie przetłumaczonego kodu maszynowego",
      "Przetwarzanie kodu źródłowego przez kompilator",
      "Tłumaczenie kodu źródłowego na język pośredni",
      "Generowanie pliku źródłowego"
    ],
    "poprawna": 0,
    "wyjasnienie": "Uruchomienie programu to naprawdę ważny moment, bo w tym czasie procesor zaczyna działać na kodzie maszynowym. Ten kod powstaje podczas kompilacji, która zamienia kod źródłowy na coś, co komputer rozumie. W tym etapie program trafia do pamięci, a także przygotowywane są różne dane do działania. Tak więc, to jest kluczowy krok w całej historii programu, bo decyduje, jak dobrze będzie działać."
  },
  {
    "id": "inf04-266",
    "kat": "mobile",
    "tresc": "Która z poniższych technologii służy do tworzenia interfejsu użytkownika zarówno dla aplikacji webowych jak i mobilnych?",
    "odpowiedzi": [
      "React Native",
      "Vue.js",
      "jQuery",
      "Angular"
    ],
    "poprawna": 0,
    "wyjasnienie": "React Native to framework stworzony przez Facebook, który pozwala na tworzenie natywnych aplikacji mobilnych przy użyciu JavaScriptu oraz React. Jego największą zaletą jest możliwość współdzielenia kodu pomiędzy aplikacjami mobilnymi a webowymi, co znacząco przyspiesza proces developmentu i redukuje koszty. React Native umożliwia wykorzystanie jednego kodu źródłowego do budowy aplikacji zarówno na systemy iOS, jak i Android, co jest idealnym rozwiązaniem w kontekście rosnącego zapotrzebowania na aplikacje wieloplatformowe. Framework ten korzysta z natywnych komponentów UI, co przekłada się na wysoką wydajność oraz natywne wrażenia użytkownika. Przykłady zastosowania React Native można znaleźć w popularnych aplikacjach, takich jak Instagram czy Airbnb, które z powodzeniem wykorzystują ten framework do tworzenia dynamicznych i responsywnych interfejsów. Dobre praktyki przy używaniu React Native obejmują optymalizację komponentów, stosowanie odpowiednich bibliotek do nawigacji oraz zarządzania stanem aplikacji."
  },
  {
    "id": "inf04-267",
    "kat": "algo",
    "tresc": "Kolor Pale Green w modelu RGB przedstawia się jako RGB(152, 251, 152). Jaki jest szesnastkowy kod tego koloru?",
    "odpowiedzi": [
      "98 FB 98",
      "98 FE 98",
      "A0 FB A0",
      "A0 FE A0"
    ],
    "poprawna": 0,
    "wyjasnienie": "Prawidłowa odpowiedź to RGB(152, 251, 152) zapisane w systemie szesnastkowym jako 98 FB 98. To nie jest przypadkowe - konwersja formatu RGB na HEX polega na przekształceniu każdej ze składowych (czerwony, zielony, niebieski) na odpowiadającą wartość heksadecymalną. W tym przypadku: 152 to 98 w systemie szesnastkowym, 251 to FB, a 152 znowu 98. W praktyce, takie zapisy są absolutną podstawą przy projektowaniu stron internetowych, stylów CSS albo aplikacji mobilnych, gdzie kolory opisuje się właśnie kodami HEX. Moim zdaniem, każdy kto chce działać w grafice komputerowej albo frontendzie, powinien mieć ten mechanizm w jednym palcu. Warto wiedzieć, że standardy W3C przewidują właśnie taki sposób zapisu i przyjmują zarówno notację z #, jak i bez spacji, czyli #98FB98. Często spotkasz ten format np. w plikach stylów LESS, SASS czy nawet podczas korzystania z generatorów palet. Sam nieraz miałem sytuację, że szybka konwersja RGB na HEX ratowała projekt, bo klient przesłał kolory tylko w jednym systemie. Dobrą praktyką jest też zawsze sprawdzać, czy konwersja nie zniekształciła zamierzonego koloru - niektóre programy graficzne lub biblioteki mogą dokonywać zaokrągleń, co minimalnie wpływa na odcień. Warto więc nie tylko ufać narzędziom, ale rozumieć manualnie, jak się to liczy. No, i to co ciekawe - Pale Green jest kolorem dość uniwersalnym, często spotykanym w projektowaniu UI, bo jest delikatny i nie męczy wzroku. Szczerze polecam pobawić się konwersją różnych kolorów, bo to po prostu się przydaje."
  },
  {
    "id": "inf04-268",
    "kat": "sql",
    "tresc": "Definicja konstruktora dla zaprezentowanej klasy w języku C++ może być sformułowana jak poniżej:",
    "odpowiedzi": [
      "Deklaracji 1",
      "Deklaracji 3",
      "Deklaracji 2",
      "Deklaracji 4"
    ],
    "poprawna": 0,
    "wyjasnienie": "Poprawna definicja konstruktora poza ciałem klasy wymaga w C++ operatora zasięgu Owoc:: oraz wskaźnika this-> do rozróżnienia pola klasy od parametru o tej samej nazwie, co spełnia jedynie deklaracja 1; pozostałe używają błędnej nazwy klasy lub składni this. właściwej innym językom.",
    "trescHtml": "Definicja konstruktora dla zaprezentowanej klasy w języku C++ może być sformułowana jak poniżej:<br><pre>class Owoc\n{\n    public:\n        double waga;\n        string nazwa;\n        Owoc(double waga, string nazwa);\n};</pre><br>Deklaracja 1:<br><pre>Owoc::Owoc(double waga, string nazwa) {\n    this -&gt; waga = waga;\n    this -&gt; nazwa = nazwa;\n}</pre><br>Deklaracja 2:<br><pre>Construct::Owoc(double waga, string nazwa) {\n    this -&gt; waga = waga;\n    this -&gt; nazwa = nazwa;\n}</pre><br>Deklaracja 3:<br><pre>Construct::Owoc(double waga, string nazwa) {\n    this.waga = waga;\n    this.nazwa = nazwa;\n}</pre><br>Deklaracja 4:<br><pre>Owoc::Owoc(double waga, string nazwa) {\n    this.waga = waga;\n    this.nazwa = nazwa;\n}</pre>"
  },
  {
    "id": "inf04-269",
    "kat": "testy",
    "tresc": "Co to jest lazy loading?",
    "odpowiedzi": [
      "Technika optymalizacji polegająca na ładowaniu zasobów dopiero wtedy, gdy są potrzebne",
      "Algorytm kompresji obrazów w aplikacjach webowych",
      "Metoda przechowywania danych w pamięci podręcznej przeglądarki",
      "Proces opóźnionego ładowania bibliotek JavaScript"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź wskazująca na technikę optymalizacji polegającą na ładowaniu zasobów dopiero wtedy, gdy są one potrzebne, jest prawidłowa, ponieważ lazy loading skutecznie zwiększa wydajność aplikacji webowych. Ta metoda minimalizuje ilość danych przesyłanych na początku ładowania strony, co znacząco poprawia czas ładowania oraz doświadczenie użytkownika. Przykładowo, w przypadku stron z dużą ilością obrazów, lazy loading zapewnia, że grafiki są pobierane tylko wtedy, gdy zbliżają się do obszaru widocznego w przeglądarce. To podejście jest zgodne z najlepszymi praktykami optymalizacji wydajności, jak określone w dokumentach Web Performance Optimization. W praktyce często implementuje się lazy loading za pomocą różnych bibliotek JavaScript, takich jak Intersection Observer API, co pozwala na efektywne zarządzanie zasobami oraz ich asynchroniczne ładowanie. Dzięki temu aplikacje mogą działać bardziej responsywnie, co jest kluczowe w czasie, gdy użytkownicy oczekują szybkiej oraz płynnej interakcji ze stronami internetowymi."
  },
  {
    "id": "inf04-270",
    "kat": "sprzet",
    "tresc": "W celu wdrożenia w aplikacji internetowej mechanizmu zbierania danych statystycznych na komputerach użytkowników, można użyć",
    "odpowiedzi": [
      "ciasteczka",
      "formulacje",
      "buforowanie",
      "sesje"
    ],
    "poprawna": 0,
    "wyjasnienie": "Ciasteczka, czyli tzw. cookies, to naprawdę podstawowy, a zarazem bardzo skuteczny mechanizm wykorzystywany w aplikacjach internetowych właśnie do zbierania i przechowywania danych statystycznych na komputerach użytkowników. Przeglądarki obsługują je praktycznie od zawsze i każda strona, która chce śledzić zachowanie odwiedzających, korzysta z cookies - choćby do zapamiętywania wizyt, identyfikowania użytkowników czy przechowywania preferencji. Co istotne, ciasteczka działają po stronie klienta, więc idealnie nadają się do przechowywania niewielkich ilości informacji bez konieczności ciągłego odpytywania serwera. W praktyce branżowej cookies są fundamentem dla narzędzi analitycznych, takich jak Google Analytics - to właśnie tam są zapisywane unikalne identyfikatory użytkowników, sesji czy kanałów ruchu. Z mojego doświadczenia mogę dodać, że jeśli ktoś kiedyś chciałby zbudować własny system analityczny, to zacznie właśnie od ciasteczek, bo są łatwo dostępne przez JavaScript i bardzo dobrze wspierane przez standardy sieciowe (np. RFC 6265). Warto też pamiętać o kwestiach prywatności i RODO, bo dzisiaj strony muszą informować użytkowników o użyciu cookies. Niemniej, jeśli chodzi o mechanizm zbierania statystyk na komputerze użytkownika, to cookies są wręcz nie do zastąpienia."
  },
  {
    "id": "inf04-271",
    "kat": "oop",
    "tresc": "W dwóch przypadkach opisano mechanizm znany jako Binding. Jego celem jest",
    "odpowiedzi": [
      "wiązać właściwości (property) elementu interfejsu użytkownika z danymi lub właściwością innego obiektu",
      "przetwarzanie zdarzeń kontrolek interfejsu użytkownika przez wywoływanie odpowiednich funkcji",
      "zarządzanie mechanizmem obietnic (promises) lub obserwatora (observable) w programowaniu asynchronicznym",
      "wiązanie oraz eksportowanie plików z różnych modułów aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "W obu przedstawionych przypadkach mechanizm bindingu łączy właściwość elementu interfejsu, na przykład tekst pola, z właściwością innego obiektu lub źródła danych, dzięki czemu zmiana danych automatycznie odzwierciedla się w interfejsie użytkownika.",
    "trescHtml": "W dwóch przypadkach opisano mechanizm znany jako Binding. Jego celem jest <table><tr><td>W Android Studio:</td></tr><tr><td>&lt;TextView android:text=&quot;@{viewmodel.userName}&quot; /&gt;</td></tr><tr><td>W XAML:</td></tr><tr><td>&lt;Label Text=&quot;{Binding Source={x:Reference slider2}, Path=Value}&quot; /&gt;</td></tr></table>"
  },
  {
    "id": "inf04-272",
    "kat": "bhp",
    "tresc": "Jakie jest główne zadanie ochrony danych osobowych?",
    "odpowiedzi": [
      "Zabezpieczenie danych osobowych przed nieautoryzowanym dostępem i ich wykorzystaniem",
      "Gwarantowanie anonimowości dla internautów",
      "Utrudnianie działalności organom ścigania",
      "Udostępnianie danych osobowych w celach marketingowych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Ochrona danych osobowych przed nieuprawnionym dostępem i wykorzystaniem to podstawowy cel ochrony danych osobowych. Zasady ochrony prywatności, takie jak RODO (GDPR), zapewniają użytkownikom prawo do kontroli nad swoimi danymi i decydowania, kto może je przetwarzać. Firmy i organizacje muszą wdrażać środki techniczne oraz organizacyjne, aby zabezpieczyć dane przed wyciekiem, kradzieżą i nadużyciami. Przestrzeganie tych zasad nie tylko chroni jednostki, ale również buduje zaufanie klientów do przedsiębiorstw."
  },
  {
    "id": "inf04-273",
    "kat": "sieci",
    "tresc": "W jakiej topologii sieciowe wszystkie urządzenia są bezpośrednio powiązane z każdym innym?",
    "odpowiedzi": [
      "Topologia siatki",
      "Topologia gwiazdy",
      "Topologia pierścienia",
      "Topologia magistrali"
    ],
    "poprawna": 0,
    "wyjasnienie": "Topologia siatki to jedna z najbardziej wydajnych i wszechstronnych struktur sieciowych, w której każde urządzenie (węzeł) jest połączone bezpośrednio z każdym innym węzłem. Tego typu topologia zapewnia wysoką dostępność i odporność na awarie, ponieważ awaria jednego połączenia nie wpływa na komunikację pozostałych węzłów. W praktyce ma to zastosowanie w dużych, zaawansowanych sieciach komputerowych, takich jak sieci miejskie (MAN) czy sieci szerokopasmowe. Istnieją dwie główne formy topologii siatki: siatka pełna, gdzie każde urządzenie ma bezpośrednie połączenia z wszystkimi innymi, oraz siatka częściowa, gdzie nie wszystkie węzły są ze sobą bezpośrednio połączone, ale komunikacja jest możliwa przez inne węzły. Topologia siatki, z uwagi na swoje zalety, jest często wykorzystywana w standardach sieciowych, takich jak Ethernet, oraz w systemach rozproszonych, gdzie kluczowe są niezawodność i efektywność przesyłania danych. Dodatkowo, w kontekście Internetu rzeczy (IoT), topologia siatki umożliwia efektywne zarządzanie dużą liczbą urządzeń, co jest kluczowe w inteligentnych miastach i automatyzacji domowej."
  },
  {
    "id": "inf04-274",
    "kat": "sql",
    "tresc": "Która technologia jest używana do tworzenia animacji na stronach internetowych?",
    "odpowiedzi": [
      "CSS Animations",
      "HTTP Headers",
      "XML Schema",
      "SQL Queries"
    ],
    "poprawna": 0,
    "wyjasnienie": "CSS Animations to technologia, która umożliwia tworzenie zaawansowanych efektów animacyjnych na stronach internetowych, bez konieczności użycia JavaScriptu. Dzięki CSS Animations, projektanci mogą definiować kluczowe klatki (keyframes), które określają stany stylów w określonym czasie. Przykładem praktycznego zastosowania może być animacja przycisku, który zmienia kolor i rozmiar po najechaniu na niego myszką. Tego rodzaju animacje są wspierane przez wszystkie nowoczesne przeglądarki i są zgodne z W3C, co czyni je standardem w branży. Dobrze zaprojektowane animacje poprawiają doświadczenia użytkowników, ułatwiając im interakcję z elementami strony. Warto również wspomnieć, że użycie CSS do animacji jest bardziej efektywne pod względem wydajności, ponieważ procesor graficzny (GPU) może lepiej obsługiwać animacje niż tradycyjne metody, takie jak JavaScript. W kontekście projektowania responsywnego, CSS Animations pozwala na płynniejsze i bardziej estetyczne przejścia między różnymi stanami interfejsu, co jest kluczowe dla utrzymania zaangażowania użytkowników."
  },
  {
    "id": "inf04-275",
    "kat": "oop",
    "tresc": "Jakie jest podstawowe zadanie konstruktora w klasie?",
    "odpowiedzi": [
      "Inicjalizacja obiektu w momencie jego tworzenia",
      "Wprowadzenie nowej metody do już istniejącej klasy",
      "Nadanie wartości polom obiektu po jego zniszczeniu",
      "Usuwanie instancji obiektów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Konstruktor to specjalna metoda klasy, która jest automatycznie wywoływana podczas tworzenia nowego obiektu. Jego głównym zadaniem jest inicjalizacja pól obiektu oraz przygotowanie go do użytku. Konstruktor ma tę samą nazwę co klasa i nie zwraca żadnej wartości. Przykład w C++: `class Samochod { public: Samochod() { marka = \"Nieznana\"; } }`. W tym przypadku konstruktor ustawia domyślną wartość dla pola `marka`. Dzięki konstruktorom programista może automatycznie ustawić początkowe wartości, co zwiększa czytelność kodu i eliminuje potrzebę ręcznego przypisywania wartości każdemu nowemu obiektowi."
  },
  {
    "id": "inf04-276",
    "kat": "bhp",
    "tresc": "Jakie są główne różnice między środowiskiem RAD (Rapid Application Development) a klasycznymi IDE?",
    "odpowiedzi": [
      "RAD pozwala na szybkie tworzenie prototypów i rozwijanie aplikacji przy minimalnej ilości kodu",
      "RAD koncentruje się tylko na testowaniu programów",
      "RAD funkcjonuje tylko w systemach operacyjnych Linux",
      "RAD nie oferuje żadnych narzędzi do debugowania"
    ],
    "poprawna": 0,
    "wyjasnienie": "RAD (Rapid Application Development) to metodologia tworzenia oprogramowania, która kładzie nacisk na szybkie prototypowanie i iteracyjne podejście do rozwoju aplikacji, minimalizując czas poświęcany na pisanie kodu od podstaw. Kluczowym aspektem RAD jest możliwość szybkiego dostosowywania aplikacji do zmieniających się wymagań biznesowych oraz ciągła interakcja z klientem. Narzędzia RAD, takie jak Visual Studio, Delphi czy OutSystems, pozwalają na budowanie aplikacji przy użyciu graficznych interfejsów, gotowych komponentów i automatycznego generowania kodu, co znacząco skraca czas wprowadzenia produktu na rynek. RAD doskonale sprawdza się w przypadku projektów o krótkim cyklu życia i wymagających szybkich zmian."
  },
  {
    "id": "inf04-277",
    "kat": "algo",
    "tresc": "Jakie jest rozwiązanie dla dodawania binarnego liczb 1011 oraz 110?",
    "odpowiedzi": [
      "10001",
      "11101",
      "11001",
      "10101"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dodawanie binarne to podstawowa operacja w systemie liczbowym, który używa tylko dwóch cyfr: 0 i 1. W przypadku dodawania liczb binarnych, proces ten przypomina dodawanie w systemie dziesiętnym, jednak z pewnymi różnicami ze względu na ograniczony zestaw cyfr. Gdy dodajemy liczby 1011 i 110, należy ustawić je w kolumnach, podobnie jak w dodawaniu dziesiętnym. Zaczynamy od najmniej znaczącej cyfry. W pierwszej kolumnie mamy 1 + 0, co daje 1. W drugiej kolumnie mamy 1 + 1, co daje 0, ale musimy przenieść 1 do następnej kolumny (przeniesienie jest kluczowym elementem w dodawaniu binarnym). W trzeciej kolumnie dodajemy 1 (przeniesienie) + 0 + 1, co daje 0 i przenosimy 1 do następnej kolumny. W czwartej kolumnie dodajemy przeniesienie 1 + 1 (z liczby 1011), co daje 10 w systemie binarnym, co oznacza 0 i przeniesienie 1. Końcowym wynikiem dodawania daje 10001 w systemie binarnym. To podejście jest zgodne z zasadami arytmetyki binarnej, które są fundamentem działania komputerów i systemów cyfrowych, w których operacje na danych są realizowane w systemie binarnym."
  },
  {
    "id": "inf04-278",
    "kat": "mobile",
    "tresc": "Co to jest PWA (Progressive Web App)?",
    "odpowiedzi": [
      "Aplikacja webowa działająca jak natywna aplikacja mobilna",
      "Biblioteka graficzna do tworzenia animacji",
      "System zarządzania treścią dla stron internetowych",
      "Framework do tworzenia aplikacji mobilnych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Progressive Web App (PWA) to aplikacja webowa, która łączy cechy stron internetowych i natywnych aplikacji mobilnych, oferując użytkownikom lepsze doświadczenia dzięki technologii webowej. PWA wykorzystują zaawansowane funkcje przeglądarek, takie jak Service Workers, aby zapewnić offline'ową funkcjonalność, powiadomienia push i lepsze zarządzanie pamięcią podręczną. Dzięki temu użytkownicy mogą korzystać z aplikacji niezależnie od jakości połączenia internetowego. Przykłady PWA obejmują aplikacje takie jak Twitter Lite, które umożliwiają użytkownikom przeglądanie treści nawet przy słabym sygnale sieciowym, a także Facebook Lite, który jest zoptymalizowany pod kątem urządzeń o ograniczonych zasobach. Warto również wspomnieć o zastosowaniach PWA w e-commerce, gdzie użytkownicy mogą szybko dodawać produkty do koszyka i dokonywać zakupów bez konieczności ładowania pełnej aplikacji mobilnej. Te właściwości sprawiają, że PWA są zgodne z najlepszymi praktykami branżowymi, zapewniając użytkownikom dostęp do funkcji, które wcześniej były zarezerwowane tylko dla natywnych aplikacji."
  },
  {
    "id": "inf04-279",
    "kat": "cpp",
    "tresc": "Który z poniższych przykładów ilustruje deklarację złożonego typu w języku C++?",
    "odpowiedzi": [
      "class Student {};",
      "float ocena = 4.5;",
      "bool status;",
      "int wynik = 100;"
    ],
    "poprawna": 0,
    "wyjasnienie": "Deklaracja `class Student {};` w języku C++ przedstawia przykład tworzenia typu złożonego w postaci klasy. Klasa to podstawowy element programowania obiektowego, który pozwala na łączenie danych (pól) i funkcji (metod) w jednej strukturze. Klasy umożliwiają modelowanie rzeczywistych obiektów i ich zachowań, co prowadzi do bardziej zorganizowanego i skalowalnego kodu. Klasy mogą być rozszerzane przez dziedziczenie, co jest kluczową zaletą programowania obiektowego."
  },
  {
    "id": "inf04-280",
    "kat": "sql",
    "tresc": "Jakie metody można wykorzystać do przechowywania informacji o użytkownikach w aplikacji mobilnej na systemie Android?",
    "odpowiedzi": [
      "Za pomocą plików SharedPreferences",
      "W rejestrze systemu",
      "Tylko w pamięci RAM",
      "Wyłącznie w zewnętrznych bazach danych"
    ],
    "poprawna": 0,
    "wyjasnienie": "SharedPreferences to jedno z najprostszych i najczęściej stosowanych narzędzi do przechowywania danych użytkownika w aplikacjach mobilnych na Androidzie. SharedPreferences umożliwia zapisywanie małych porcji danych w postaci par klucz-wartość. Jest to idealne rozwiązanie do przechowywania ustawień użytkownika, preferencji aplikacji oraz stanów interfejsu. Dane przechowywane w SharedPreferences są zapisywane w plikach XML i pozostają na urządzeniu nawet po zamknięciu aplikacji, co czyni je doskonałym narzędziem do przechowywania trwałych informacji. Deweloperzy cenią SharedPreferences za prostotę implementacji i wydajność, co sprawia, że jest to jedno z najbardziej uniwersalnych narzędzi do lokalnego przechowywania danych w aplikacjach mobilnych."
  },
  {
    "id": "inf04-281",
    "kat": "projekt",
    "tresc": "Który z wymienionych procesów NIE jest częścią etapu kompilacji?",
    "odpowiedzi": [
      "Analiza działania programu w czasie rzeczywistym",
      "Weryfikacja błędów składniowych",
      "Optymalizacja kodu",
      "Tłumaczenie kodu źródłowego na język maszynowy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Analiza działania programu w czasie rzeczywistym nie należy do etapu kompilacji, lecz do etapu wykonywania programu. Kompilacja obejmuje tłumaczenie kodu źródłowego na język maszynowy, optymalizację kodu i weryfikację błędów składniowych. Analiza w czasie rzeczywistym to rola debuggera, który działa na uruchomionym programie i umożliwia śledzenie jego działania krok po kroku."
  },
  {
    "id": "inf04-282",
    "kat": "oop",
    "tresc": "Jakie z wymienionych funkcji są typowe dla narzędzi służących do zarządzania projektami?",
    "odpowiedzi": [
      "Nadzorowanie postępu realizacji",
      "Opracowywanie diagramów przepływu",
      "Tworzenie interfejsu użytkownika",
      "Przeprowadzanie analizy statystycznej"
    ],
    "poprawna": 0,
    "wyjasnienie": "Monitorowanie postępu prac to jedna z kluczowych funkcji narzędzi do zarządzania projektami. Dzięki temu zespoły mogą śledzić realizację zadań, identyfikować opóźnienia oraz efektywnie alokować zasoby. Narzędzia takie jak Jira, Trello czy Asana pozwalają na wizualizację postępów, co ułatwia kontrolowanie harmonogramu oraz planowanie kolejnych etapów projektu. Monitorowanie postępu prac pomaga także w wykrywaniu wąskich gardeł i umożliwia szybkie podejmowanie decyzji, co znacząco zwiększa efektywność całego zespołu. Funkcja ta jest szczególnie istotna w zarządzaniu projektami IT, budowlanymi i kreatywnymi, gdzie koordynacja wielu zadań jest kluczowa dla sukcesu projektu."
  },
  {
    "id": "inf04-283",
    "kat": "sprzet",
    "tresc": "Co to jest wskaźnik w języku C?",
    "odpowiedzi": [
      "Zmienna przechowująca adres pamięci",
      "Zmienna przechowująca wartość logiczną",
      "Typ danych do zapisywania tekstów",
      "Funkcja do dynamicznej alokacji pamięci"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wskaźnik w języku C to zmienna przechowująca adres pamięci innej zmiennej. Umożliwia bezpośrednią manipulację pamięcią, co czyni wskaźniki niezwykle potężnym narzędziem w programowaniu niskopoziomowym. Dzięki wskaźnikom można dynamicznie alokować pamięć, przekazywać duże struktury danych do funkcji bez ich kopiowania oraz implementować struktury danych, takie jak listy, drzewa czy grafy. Wskaźniki umożliwiają także iterowanie po tablicach i efektywne zarządzanie zasobami systemowymi, co czyni je kluczowym elementem w programowaniu systemowym."
  },
  {
    "id": "inf04-284",
    "kat": "sql",
    "tresc": "Jakie jest podstawowe założenie normalizacji krajowej?",
    "odpowiedzi": [
      "Ujednolicenie wymagań technicznych i poprawa bezpieczeństwa",
      "Wzrost kosztów produkcji",
      "Zwiększenie ilości regulacji prawnych",
      "Utrudnienie handlu międzynarodowego"
    ],
    "poprawna": 0,
    "wyjasnienie": "Ujednolicenie wymagań technicznych i poprawa bezpieczeństwa to główne cele normalizacji krajowej. Normalizacja polega na opracowywaniu standardów, które są stosowane w różnych branżach w celu zapewnienia jakości, bezpieczeństwa i kompatybilności produktów oraz usług. Dzięki normalizacji producenci tworzą wyroby zgodne z określonymi normami, co zwiększa ich konkurencyjność na rynku krajowym i międzynarodowym. Wdrożenie jednolitych standardów wpływa także na bezpieczeństwo użytkowników, minimalizując ryzyko awarii lub niezgodności produktów."
  },
  {
    "id": "inf04-285",
    "kat": "web",
    "tresc": "Programista umieścił poniższą linię kodu w pliku HTML, aby <script src=\"jquery-3.5.1.min.js\"></script>",
    "odpowiedzi": [
      "skorzystać z funkcji biblioteki jQuery, która była wcześniej pobrana i zapisana lokalnie",
      "pobrać z Internetu w momencie otwierania strony i użyć biblioteki jQuery",
      "wstawić kod JavaScript pomiędzy znacznikami <script></script>",
      "zadeklarować własną funkcję JavaScript o nazwie min.js"
    ],
    "poprawna": 0,
    "wyjasnienie": "Znacznik script wskazujący na lokalny plik jquery-3.5.1.min.js dołącza wcześniej pobraną bibliotekę jQuery, dzięki czemu strona może korzystać z jej funkcji bez pobierania jej z zewnętrznego serwera przy każdym wczytaniu."
  },
  {
    "id": "inf04-286",
    "kat": "algo",
    "tresc": "Jakie jest podstawowe zastosowanie wzorca projektowego Singleton?",
    "odpowiedzi": [
      "Zapewnienie jednej instancji obiektu w aplikacji",
      "Optymalizacja pamięci poprzez dziedziczenie",
      "Tworzenie wielu instancji obiektu na podstawie klasy",
      "Szybsza komunikacja pomiędzy obiektami"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wzorzec projektowy Singleton jest jednym z najbardziej rozpoznawalnych wzorców w świecie programowania obiektowego. Jego głównym celem jest zapewnienie istnienia dokładnie jednej instancji danej klasy w całej aplikacji, co jest kluczowe w sytuacjach, gdy posiadanie wielu instancji mogłoby prowadzić do problemów z synchronizacją lub niepożądanymi skutkami w stanach programu. Singleton jest często stosowany w kontekście zarządzania zasobami, takimi jak połączenia z bazą danych, gdzie jednoczesne posiadanie wielu połączeń może prowadzić do nieefektywnego wykorzystania zasobów. Wzorzec ten jest również używany do implementowania globalnych punktów dostępu, co umożliwia centralne zarządzanie pewnymi zasobami lub stanami w aplikacji. Z punktu widzenia dobrych praktyk, ważne jest, aby Singleton był zaimplementowany w sposób bezpieczny dla wątków, aby uniknąć problemów z wyścigami, które mogą wystąpić, gdy wiele wątków próbuje jednocześnie utworzyć instancję Singletona. Stosowanie Singletona może wprowadzać pewne ograniczenia w testowaniu jednostkowym, z uwagi na jego globalny charakter, jednak odpowiednia konstrukcja kodu, na przykład poprzez wstrzykiwanie zależności, może pomóc w zachowaniu elastyczności testowania."
  },
  {
    "id": "inf04-287",
    "kat": "oop",
    "tresc": "W zaprezentowanym kodzie stworzono abstrakcyjną klasę Figura oraz klasę Prostokąt, która po niej dziedziczy, zawierającą określone pola i konstruktory. Wskaż najprostszą implementację sekcji /* metody klasy */ dla klasy Prostokąt",
    "odpowiedzi": [
      "Kod 1",
      "Kod 2",
      "Kod 4",
      "Kod 3"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kod 1 jest prawidłowy ponieważ zapewnia implementację abstrakcyjnych metod Pole i Obwod z klasy Figura co jest wymagane dla każdej klasy dziedziczącej po klasie abstrakcyjnej W Javie kiedy klasa dziedziczy po klasie abstrakcyjnej musi zaimplementować wszystkie jej abstrakcyjne metody Kod 1 definiuje metodę Pole która oblicza pole prostokąta jako iloczyn długości boków a i b oraz metodę Obwod która oblicza obwód jako sumę dwóch razy długości a i dwóch razy długości b Jest to zgodne z konwencjami programowania obiektowego które promują enkapsulację i polimorfizm Kod odnosi się bezpośrednio do konkretnego zastosowania jakim jest obliczanie parametrów prostokąta co jest częstym przypadkiem w programowaniu graficznym oraz w aplikacjach matematycznych Implementacja metod w ten sposób zapewnia prostotę oraz czytelność kodu co jest zgodne z dobrymi praktykami w inżynierii oprogramowania Ponadto dzięki poprawnej implementacji można z powodzeniem rozszerzać funkcjonalność obiektową programu umożliwiając jego łatwiejsze modyfikowanie i rozwijanie w przyszłości",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53881.jpg"
    }
  },
  {
    "id": "inf04-288",
    "kat": "cpp",
    "tresc": "W obrębie klasy pracownik zdefiniowano następujące metody:",
    "odpowiedzi": [
      "~pracownik",
      "pracownik",
      "operator==",
      "wypisz"
    ],
    "poprawna": 0,
    "wyjasnienie": "Destruktor klasy, oznaczony tyldą przed nazwą klasy, jest wywoływany automatycznie w momencie usuwania obiektu, więc to właśnie w nim umieszcza się komunikat diagnostyczny o usunięciu obiektu.",
    "trescHtml": "W obrębie klasy pracownik zdefiniowano następujące metody: <pre>pracownik() { ... }\nstatic void wypisz() { ... }\nint operator== (const pracownik &amp;prac) { ... }\n~pracownik() { ... }</pre>Którą z nich można, zgodnie z jej funkcją, rozszerzyć o element diagnostyczny o treści: cout &lt;&lt; &quot;Obiekt został usunięty&quot;;"
  },
  {
    "id": "inf04-289",
    "kat": "oop",
    "tresc": "Co to jest CI/CD w kontekście rozwoju oprogramowania?",
    "odpowiedzi": [
      "Ciągła integracja i ciągłe dostarczanie - praktyki automatyzujące proces wdrażania kodu",
      "Component Isolation/Component Deployment - izolacja i wdrażanie komponentów aplikacji",
      "Code Implementation/Code Delivery - metodyka implementacji i dostarczania kodu",
      "Customer Interface/Customer Design - projektowanie interfejsów zorientowane na klienta"
    ],
    "poprawna": 0,
    "wyjasnienie": "CI/CD, czyli ciągła integracja i ciągłe dostarczanie, to zbiór praktyk i narzędzi stosowanych w rozwoju oprogramowania w celu automatyzacji procesów budowy, testowania i wdrażania aplikacji. CI polega na regularnym integrowaniu kodu do wspólnego repozytorium, co pozwala na wczesne wykrywanie błędów i konfliktów. Umożliwia to zespołom deweloperskim wykrywanie problemów w kodzie na wczesnym etapie, co znacząco przyspiesza cykl rozwoju. CD natomiast odnosi się do automatyzacji procesu wdrażania aplikacji na środowiska produkcyjne, co minimalizuje czas potrzebny na dostarczenie nowych funkcji do użytkowników. Przykłady praktycznego zastosowania CI/CD obejmują użycie narzędzi takich jak Jenkins, GitLab CI, czy CircleCI, które umożliwiają automatyczne uruchamianie testów oraz wdrażanie aplikacji na różnych platformach. Dobre praktyki w CI/CD obejmują tworzenie małych i częstych aktualizacji, co pozwala na łatwiejsze zarządzanie projektami i szybsze reagowanie na potrzeby klientów."
  },
  {
    "id": "inf04-290",
    "kat": "bhp",
    "tresc": "Który z wymienionych aktów prawnych odnosi się do ochrony danych osobowych w krajach Unii Europejskiej?",
    "odpowiedzi": [
      "GDPR (RODO)",
      "DMCA",
      "Open Source Initiative",
      "Creative Commons"
    ],
    "poprawna": 0,
    "wyjasnienie": "GDPR (RODO) to akt prawny dotyczący ochrony danych osobowych w Unii Europejskiej. Wprowadza on jednolite zasady przetwarzania danych, zwiększając ochronę prywatności obywateli. RODO daje użytkownikom prawo do dostępu do swoich danych, ich poprawiania, a także żądania ich usunięcia (prawo do bycia zapomnianym). Firmy muszą transparentnie informować o celach przetwarzania danych oraz zapewniać odpowiedni poziom zabezpieczeń. Niezastosowanie się do przepisów RODO skutkuje wysokimi karami finansowymi."
  },
  {
    "id": "inf04-291",
    "kat": "bhp",
    "tresc": "W jakiej okoliczności należy umieścić poszkodowanego w pozycji bezpiecznej?",
    "odpowiedzi": [
      "Gdy poszkodowany jest nieprzytomny, ale oddycha",
      "Gdy poszkodowany cierpi na krwotok zewnętrzny",
      "Gdy poszkodowany jest świadomy, lecz ma uraz kończyny",
      "Gdy poszkodowany nie oddycha"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pozycja bezpieczna (czyli pozycja boczna ustalona) to jedno z kluczowych narzędzi w udzielaniu pierwszej pomocy. Stosuje się ją wtedy, gdy poszkodowany jest nieprzytomny, ale oddycha samodzielnie i nie ma podejrzenia urazu kręgosłupa. Chodzi przede wszystkim o zabezpieczenie dróg oddechowych przed ewentualnym zadławieniem np. przez ślinę, krew czy wymiociny. Niby proste, ale w praktyce często ludzie mają wątpliwości, czy powinni ruszać nieprzytomną osobę. Ja sam widziałem jak ktoś bał się tego zrobić, bo nie był pewny, czy to bezpieczne. Moim zdaniem lepiej tu działać niż zwlekać - oczywiście, jeśli nie podejrzewasz złamania kręgosłupa. Ważne jest, by pozycję bezpieczną stosować dopiero po sprawdzeniu oddechu - to naprawdę podstawa i tak uczą na wszystkich szkoleniach BLS według standardów Europejskiej Rady Resuscytacji. Przykład z życia: ktoś zasłabł na przystanku, jest nieprzytomny, ale oddycha. Przekręcasz go na bok, głowa odchylona, żeby język nie zablokował gardła - i masz spokój, dużo zmniejszone ryzyko uduszenia. Warto też pamiętać, że trzeba regularnie monitorować stan poszkodowanego, bo sytuacja może się pogorszyć, wtedy przechodzisz do resuscytacji. Pozycja bezpieczna to taki złoty środek kiedy nie musisz jeszcze reanimować, ale musisz chronić życie przez zabezpieczenie oddechu."
  },
  {
    "id": "inf04-292",
    "kat": "testy",
    "tresc": "Jakie są różnice między procesem kompilacji a interpretacją kodu?",
    "odpowiedzi": [
      "Kompilacja przekształca cały kod źródłowy przed jego wykonaniem, podczas gdy interpretacja tłumaczy kod na bieżąco",
      "Kompilacja jest stosowana jedynie w programowaniu obiektowym",
      "Kompilacja wymaga użycia debuggera, natomiast interpretacja tego nie potrzebuje",
      "Interpretacja umożliwia tworzenie bibliotek dynamicznych, a kompilacja bibliotek statycznych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kompilacja i interpretacja to dwa różne sposoby, żeby uruchomić kod. Kiedy kompilujesz, to cały kod jest zamieniany na język maszynowy przed uruchomieniem programu, a na końcu dostajesz plik, który można odpalić. Z kolei w interpretacji, kod jest analizowany i wykonywany linia po linii „na żywo”. Kompilacja jest bardziej typowa dla języków takich jak C czy C++, a interpretacja jest popularna w językach skryptowych jak Python czy JavaScript. Kompilacja daje większą wydajność, ale musisz poczekać, aż cały kod się skompiluje, a interpretacja pozwala na szybkie testowanie i łatwiejsze znajdowanie błędów."
  },
  {
    "id": "inf04-293",
    "kat": "mobile",
    "tresc": "Jakie są kluczowe zasady WCAG 2.0?",
    "odpowiedzi": [
      "Percepcyjna, operacyjna, zrozumiała, solidna",
      "Elastyczna, prosta, przejrzysta, trwała",
      "Ewolucyjna, interaktywna, efektywna",
      "Dostosowana, błyskawiczna, mobilna, dostępna"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zasady WCAG 2.0, czyli Wytycznych dotyczących dostępności treści internetowych, skupiają się na zapewnieniu, że strony internetowe są dostępne dla wszystkich użytkowników, niezależnie od ich zdolności. Główne zasady to percepcyjna, operacyjna, zrozumiała i solidna. Percepcyjna oznacza, że ​​wszystkie elementy na stronie muszą być przedstawione w sposób, który umożliwia ich percepcję przez różne zmysły, takie jak wzrok i słuch. Na przykład, tekst alternatywny dla obrazów pozwala osobom niewidomym zrozumieć zawartość wizualną. Operacyjna dotyczy interakcji użytkownika z treścią; nawigacja powinna być intuicyjna, a elementy interaktywne łatwo osiągalne. Zrozumiała oznacza, że ​​treść powinna być zrozumiała dla wszystkich użytkowników, co można osiągnąć poprzez prosty język i jasne instrukcje. Solidna koncentruje się na tym, aby treść była wystarczająco elastyczna, aby działała w różnych przeglądarkach i urządzeniach, co jest kluczowe w dobie różnorodności technologii. Przykładem wdrożenia tych zasad może być wykorzystanie ARIA (Accessible Rich Internet Applications), które wspomagają dostępność dynamicznych treści w aplikacjach internetowych."
  },
  {
    "id": "inf04-294",
    "kat": "oop",
    "tresc": "Modyfikator dostępu, który znajduje się przed definicją metody Dodaj() w klasie Kalkulator, powoduje, że",
    "odpowiedzi": [
      "jest ona dostępna zarówno wewnątrz klasy, jak i w klasach dziedziczących po klasie Kalkulator",
      "jest ona dostępna w programie głównym i może być wywoływana na rzecz instancji klasy Kalkulator",
      "nie jest ona dostępna w klasach, które dziedziczą po klasie Kalkulator",
      "nie jest ona dostępna z poziomu klas zaprzyjaźnionych z klasą Kalkulator"
    ],
    "poprawna": 0,
    "wyjasnienie": "Modyfikator protected udostępnia składową wewnątrz danej klasy oraz we wszystkich klasach, które po niej dziedziczą, natomiast pozostaje niedostępny poza tą hierarchią klas.",
    "trescHtml": "Modyfikator dostępu, który znajduje się przed definicją metody Dodaj() w klasie Kalkulator, powoduje, że<br><br><pre>protected void Dodaj() {}</pre>"
  },
  {
    "id": "inf04-295",
    "kat": "projekt",
    "tresc": "Który z poniższych aspektów najdokładniej określa cel realizacji projektu?",
    "odpowiedzi": [
      "Określenie problemu i metody jego rozwiązania",
      "Zidentyfikowanie technologii, które mogą być zastosowane",
      "Ocena postępów w czasie realizacji projektu",
      "Stworzenie harmonogramu działań"
    ],
    "poprawna": 0,
    "wyjasnienie": "Określenie problemu i sposobu jego rozwiązania to fundamentalny cel każdego projektu. Bez jasno zdefiniowanego problemu i sprecyzowanej metody jego rozwiązania, projekt może stać się chaotyczny i nieefektywny. Precyzyjna analiza problemu pozwala na wyznaczenie celów, które prowadzą do stworzenia wartościowego produktu lub usługi. Dzięki temu zespół może skupić się na kluczowych zadaniach i efektywnie zarządzać zasobami. Określenie problemu to pierwszy krok w metodykach Agile i Waterfall, który warunkuje sukces całego przedsięwzięcia."
  },
  {
    "id": "inf04-296",
    "kat": "bhp",
    "tresc": "Ergonomiczną oraz właściwą pozycję do pracy przy komputerze zapewni fotel, którego",
    "odpowiedzi": [
      "oparcie wspiera lordozę w dolnym odcinku pleców",
      "oparcie w rejonie szyi jest nachylone do przodu o 40ᵒ",
      "podłokietniki znajdują się 20 cm poniżej blatu",
      "podłokietniki są 30 cm powyżej blatu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Prawidłowa i ergonomiczna pozycja pracy przy komputerze jest kluczowa dla zdrowia i komfortu użytkownika. Oparcie krzesła, które zapewnia lordozę w odcinku lędźwiowym, jest niezbędne, ponieważ pozwala na zachowanie naturalnej krzywizny kręgosłupa. Lordoza lędźwiowa to naturalne wygięcie kręgosłupa w dolnej części pleców, które wspiera prawidłowe ułożenie ciała podczas siedzenia. Krzesło powinno być zaprojektowane tak, aby oparcie przylegało do krzywizny ciała, co minimalizuje ryzyko bólu pleców oraz przeciążeń. Praktycznym przykładem ergonomicznej pozycji jest ustawienie oparcia w taki sposób, aby jego dolna część była dostosowana do odcinka lędźwiowego. Zgodnie z normami ISO 9241, które dotyczą ergonomii miejsc pracy przy komputerze, krzesło powinno umożliwiać użytkownikowi przyjęcie wygodnej pozycji z podparciem dla dolnej części pleców. W odpowiedniej pozycji stopy powinny spoczywać płasko na podłodze, a kolana powinny być na poziomie bioder, co wspiera prawidłowe krążenie krwi oraz redukuje napięcia mięśniowe."
  },
  {
    "id": "inf04-297",
    "kat": "web",
    "tresc": "Wykorzystując jeden z dwóch zaprezentowanych sposobów inkrementacji w językach z rodziny C lub Java, można zauważyć, że  Zapis pierwszy:",
    "odpowiedzi": [
      "Wartość zmiennej b będzie wyższa po użyciu drugiego zapisu w porównaniu do pierwszego.",
      "Tylko przy użyciu pierwszego zapisu zmienna a zostanie zwiększona o 1.",
      "Drugi zapis nie jest zgodny ze składnią, co doprowadzi do błędów kompilacji.",
      "Bez względu na zastosowany sposób, w zmiennej b zawsze uzyskamy ten sam rezultat."
    ],
    "poprawna": 0,
    "wyjasnienie": "W językach programowania z rodziny C (w tym C++ i Java) istnieją dwie formy inkrementacji: preinkrementacja (++x) i postinkrementacja (x++). Preinkrementacja zwiększa wartość zmiennej przed jej użyciem w wyrażeniu, natomiast postinkrementacja zwiększa ją dopiero po zakończeniu aktualnej operacji. Oznacza to, że w przypadku postinkrementacji, wartość zmiennej przed zwiększeniem zostanie użyta w bieżącym wyrażeniu, a dopiero potem następuje jej zwiększenie o 1. Ta subtelna różnica ma istotne znaczenie, zwłaszcza w pętlach i wyrażeniach logicznych, gdzie każda iteracja wpływa na wynik. W praktyce preinkrementacja jest nieco bardziej efektywna, ponieważ nie wymaga przechowywania kopii pierwotnej wartości zmiennej, co przekłada się na minimalnie lepszą wydajność w niektórych przypadkach.",
    "trescHtml": "Wykorzystując jeden z dwóch zaprezentowanych sposobów inkrementacji w językach z rodziny C lub Java, można zauważyć, że<br> Zapis pierwszy: <pre>b = a++;</pre> Zapis drugi: <pre>b = ++a;</pre>"
  },
  {
    "id": "inf04-298",
    "kat": "mobile",
    "tresc": "Która z wymienionych aplikacji stanowi przykład prostego rozwiązania mobilnego?",
    "odpowiedzi": [
      "Aplikacja typu zegar",
      "Aplikacja do analizy danych finansowych",
      "Aplikacja z rozbudowanym systemem zarządzania projektami",
      "Aplikacja do monitorowania użycia pamięci RAM"
    ],
    "poprawna": 0,
    "wyjasnienie": "Aplikacja typu zegar to jeden z najprostszych przykładów aplikacji mobilnej. Jej podstawowa funkcjonalność polega na wyświetlaniu aktualnego czasu oraz alarmów, a dodatkowo może zawierać funkcje takie jak minutnik czy stoper. Tego rodzaju aplikacje charakteryzują się niewielką liczbą funkcji, przejrzystym interfejsem i minimalnym zapotrzebowaniem na zasoby sprzętowe. Dzięki swojej prostocie, aplikacje typu zegar są doskonałym przykładem na to, jak przy użyciu niewielkiej liczby komponentów można stworzyć przydatne narzędzie dla użytkownika."
  },
  {
    "id": "inf04-299",
    "kat": "oop",
    "tresc": "Jak zrealizować definiowanie własnego wyjątku w języku C++?",
    "odpowiedzi": [
      "Utworzyć klasę, która dziedziczy po std::exception",
      "Skorzystać z domyślnej metody obsługi błędów",
      "Wykorzystać blok try z pustym blokiem catch",
      "Automatycznie wywołać funkcję throw"
    ],
    "poprawna": 0,
    "wyjasnienie": "Aby zdefiniować własny wyjątek w języku C++, należy stworzyć klasę dziedziczącą po standardowej klasie 'std::exception' lub jednej z jej pochodnych. Klasa ta może zawierać własne metody i pola, dostosowując obsługę błędów do specyficznych potrzeb aplikacji. Dziedziczenie z 'std::exception' umożliwia korzystanie z funkcji takich jak 'what()', która zwraca opis błędu. Dzięki temu programista może precyzyjnie określić typ i przyczynę wyjątku, co prowadzi do bardziej czytelnego i łatwiejszego w utrzymaniu kodu. Tworzenie własnych wyjątków jest szczególnie przydatne w dużych projektach, gdzie występuje potrzeba kategoryzacji i obsługi różnych typów błędów w zależności od ich źródła."
  },
  {
    "id": "inf04-300",
    "kat": "cpp",
    "tresc": "Wynikiem wykonania poniższego fragmentu kodu jest wyświetlenie liczb z zakresu od 2 do 20, które są for (let number =2;number <=20;number++) {\n    let check =true;\n    for (let test =2;test <number;test++) {\n        if (number %test ===0) {\n            check =false;\n            break;\n        }\n    }\n    if (check)console.log(number);\n}",
    "odpowiedzi": [
      "pierwsze.",
      "parzyste.",
      "podzielne przez wartość zmiennej check.",
      "podzielne przez wartość zmiennej test."
    ],
    "poprawna": 0,
    "wyjasnienie": "Wewnętrzna pętla sprawdza podzielność liczby number przez każdą mniejszą liczbę od 2 wzwyż i przerywa działanie po znalezieniu dzielnika; jeśli żaden dzielnik nie zostanie znaleziony, liczba jest pierwsza, więc program wypisuje liczby pierwsze z zakresu od 2 do 20."
  },
  {
    "id": "inf04-301",
    "kat": "web",
    "tresc": "Która z poniższych technologii jest używana do tworzenia interfejsów użytkownika w aplikacjach React?",
    "odpowiedzi": [
      "JSX",
      "XML",
      "Markdown",
      "YAML"
    ],
    "poprawna": 0,
    "wyjasnienie": "JSX, czyli JavaScript XML, jest rozbudowanym rozszerzeniem składni JavaScript, które pozwala na pisanie kodu, który przypomina HTML. JSX jest kluczowym elementem w budowaniu interfejsów użytkownika w aplikacjach React, ponieważ łączy logikę z prezentacją. Dzięki JSX można tworzyć komponenty React w sposób bardziej intuicyjny i czytelny, co przyspiesza proces tworzenia aplikacji. Na przykład, zamiast używać funkcji `React.createElement()`, można po prostu zapisać komponent w formie znaczników, co sprawia, że kod jest bardziej zrozumiały. Dodatkowo, JSX umożliwia wstawianie kodu JavaScript bezpośrednio w znacznikach, co pozwala na dynamiczne renderowanie treści. Praktyka korzystania z JSX stała się standardem w ekosystemie React, ponieważ ułatwia zarządzanie stanem i właściwościami komponentów, co jest zgodne z najlepszymi praktykami branżowymi."
  },
  {
    "id": "inf04-302",
    "kat": "testy",
    "tresc": "Jakie stwierdzenie najlepiej tłumaczy cel podziału programu na funkcje (metody)?",
    "odpowiedzi": [
      "Ułatwia proces debugowania oraz ponowne wykorzystanie fragmentów kodu",
      "Umożliwia skrócenie kodu przez eliminację wszelkich komentarzy",
      "Eliminuje potrzebę korzystania ze zmiennych globalnych",
      "Gwarantuje automatyczną kompilację programu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dzielenie programu na funkcje (lub metody) jest jedną z kluczowych zasad programowania strukturalnego i obiektowego. Funkcje pozwalają na podzielenie dużych bloków kodu na mniejsze, łatwiejsze do zarządzania i ponownego wykorzystania fragmenty. Dzięki temu kod jest bardziej czytelny, zrozumiały i łatwiejszy do testowania. Ułatwia to także proces debugowania, ponieważ błędy można izolować w konkretnych funkcjach, zamiast przeszukiwać cały program. Ponadto funkcje umożliwiają wielokrotne używanie tego samego fragmentu kodu, co zwiększa efektywność i eliminuje konieczność powielania kodu, zmniejszając ryzyko błędów."
  },
  {
    "id": "inf04-303",
    "kat": "bhp",
    "tresc": "Jakie są różnice pomiędzy środowiskiem RAD a klasycznym IDE w kontekście aplikacji webowych?",
    "odpowiedzi": [
      "RAD umożliwia szybsze prototypowanie i rozwój aplikacji dzięki narzędziom wizualnym",
      "RAD funkcjonuje tylko w systemach Windows",
      "RAD nie wspiera żadnych języków backendowych",
      "RAD koncentruje się wyłącznie na budowie frontendu aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Środowiska RAD dostarczają wizualne kreatory formularzy i komponentów oraz automatyczne generowanie kodu, co pozwala szybciej tworzyć i prototypować aplikacje niż w klasycznym IDE opartym głównie na ręcznym pisaniu kodu."
  },
  {
    "id": "inf04-304",
    "kat": "cpp",
    "tresc": "Co zostanie wyświetlone po wykonaniu poniższego kodu w języku Python? data = [1, 2, 3, 4, 5]\nresult = list(map(lambda x:x*2,filter(lambda x:x % 2 == 0,data)))\nprint(result)",
    "odpowiedzi": [
      "[4, 8]",
      "[2, 4, 6, 8, 10]",
      "[1, 2, 3, 4, 5]",
      "[2, 6, 10]"
    ],
    "poprawna": 0,
    "wyjasnienie": "Filter pozostawia tylko liczby parzyste, czyli 2 i 4, a następnie map mnoży każdą z nich przez 2, dając w wyniku listę [4, 8]."
  },
  {
    "id": "inf04-305",
    "kat": "cpp",
    "tresc": "Wskaż odpowiedź, która używa parafrazowania jako metodę aktywnego słuchania, gdy klient mówi: \"Interesuje mnie aplikacja, która działa szybko, niezależnie od tego, czy korzysta z niej kilku czy tysiąc użytkowników\"?",
    "odpowiedzi": [
      "Jeśli dobrze zrozumiałam, chodzi o aplikację, która efektywnie obsługuje różne obciążenia",
      "Ilu użytkowników planuje z niej skorzystać?",
      "Dlaczego Pani potrzebuje takiej aplikacji?",
      "Czuję pewne wątpliwości w Pani głosie. Czy mogę zadać kilka pytań?"
    ],
    "poprawna": 0,
    "wyjasnienie": "Parafraza to świetna technika, która pomaga zrozumieć, co rozmówca ma na myśli. Jak w tym przypadku - odpowiedź, która mówi: 'Jeśli dobrze rozumiem, chodzi o aplikację, która radzi sobie z różnym obciążeniem,' naprawdę dobrze oddaje to, co klient próbował przekazać. Klient podkreśla, że ważne jest dla niego, aby aplikacja była wydajna, niezależnie od tego, ile osób z niej korzysta. Użycie terminu 'radzi sobie z obciążeniem' jest trafne, bo dotyczy zdolności systemu do przystosowywania się do zmieniającej się liczby użytkowników i ich aktywności. To pokazuje, że konsultant dobrze zrozumiał potrzeby klienta i otwiera możliwości do dalszej rozmowy o technicznych detalach aplikacji, a to jest kluczowe w sprzedaży i budowaniu dobrych relacji z klientem."
  },
  {
    "id": "inf04-306",
    "kat": "oop",
    "tresc": "Zamieszczony kawałek kodu w języku C# tworzy hasło. Wskaż prawdziwe stwierdzenie dotyczące cech tego hasła? var random = new Random();string pulaZnakow =\"abcdefghijklmnopqrstuwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789\";int dlPuli = pulaZnakow.Length -1;char znak;string wynik =\"\";for(int i = 0;i < 8;i++)  {znak = pulaZnakow[random.Next(0,dlPuli)];wynik += znak;\n}",
    "odpowiedzi": [
      "Może zawierać małe i wielkie litery oraz cyfry.",
      "Może zawierać małe oraz wielkie litery, cyfry i znaki specjalne.",
      "Ma maksymalną długość 7 znaków, co ustala zmienna i.",
      "Ma 8 znaków lub więcej i zawiera małe oraz wielkie litery, a także cyfry."
    ],
    "poprawna": 0,
    "wyjasnienie": "Pula znaków użyta do losowania zawiera zarówno małe, jak i wielkie litery oraz cyfry, a losowanie odbywa się z całej tej puli, więc wygenerowane hasło może zawierać znaki z każdej z tych trzech grup."
  },
  {
    "id": "inf04-307",
    "kat": "oop",
    "tresc": "Jakie znaczenie ma polimorfizm w programowaniu obiektowym?",
    "odpowiedzi": [
      "Umożliwia jednej metodzie działać w różnorodny sposób w zależności od klasy, do której należy",
      "Ogranicza dostęp do atrybutów klasy",
      "Dzieli program na klasy oraz obiekty",
      "Pozwala na tworzenie obiektów z wielu różnych klas równocześnie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Polimorfizm to zdolność obiektów do używania tej samej metody lub interfejsu, ale z różnymi implementacjami, w zależności od klasy obiektu. Dzięki polimorfizmowi można wywołać metodę `obiekt.wyswietl()`, która zachowuje się inaczej w klasie `Samochod` i inaczej w klasie `Motocykl`, mimo że nazwa metody pozostaje taka sama. Polimorfizm ułatwia rozbudowę aplikacji, ponieważ nowe klasy mogą być dodawane bez modyfikacji istniejącego kodu, co zwiększa elastyczność i rozszerzalność programu. Jest to jedna z najważniejszych zasad programowania obiektowego, obok dziedziczenia i hermetyzacji."
  },
  {
    "id": "inf04-308",
    "kat": "testy",
    "tresc": "Co należy do zadań interpretera?",
    "odpowiedzi": [
      "wykonanie skryptu instrukcja po instrukcji",
      "ulepszanie większej części kodu, aby przyspieszyć jego wykonanie",
      "sprawdzanie składni całego programu przed jego uruchomieniem",
      "przekładanie kodu na kod maszynowy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Interpreter to taki program, który odczytuje kod źródłowy i wykonuje go krok po kroku, instrukcja po instrukcji, bez wcześniejszego tłumaczenia całości na kod maszynowy. W praktyce oznacza to, że interpreter analizuje każdą linię lub blok kodu i natychmiast realizuje odpowiadające im działania na komputerze. Przykładem są języki takie jak Python czy JavaScript - tam właśnie interpreter gra główną rolę. Umożliwia to szybkie testowanie i prototypowanie, bo nie trzeba czekać na kompilację całego programu, wystarczy wpisać polecenie i od razu widzimy efekt. Moim zdaniem to genialne rozwiązanie zwłaszcza do nauki programowania czy pisania prostych skryptów systemowych, gdzie liczy się szybka informacja zwrotna. Warto wiedzieć, że interpreter nie generuje pliku wykonywalnego na stałe - każdy raz trzeba uruchomić kod za jego pośrednictwem. W branży często używa się interpreterów do automatyzacji zadań, analizy danych czy tworzenia narzędzi do testów. Z własnego doświadczenia wiem, że interpreter pozwala łatwo wyłapać błędy logiczne na bieżąco, chociażby w konsoli Pythona. To świetne narzędzie, gdy chcemy eksperymentować z kodem, bo nic nie stoi na przeszkodzie, żeby szybko coś zmodyfikować i od razu zobaczyć rezultat. Trzeba tylko pamiętać, że takie podejście czasem może być wolniejsze niż wykonanie kodu skompilowanego, ale w wielu zadaniach wygoda i elastyczność przeważają nad wydajnością."
  },
  {
    "id": "inf04-309",
    "kat": "web",
    "tresc": "Jaki tekst zostanie wyświetlony po uruchomieniu jednego z poniższych fragmentów kodu? \n Kod w React: <h2>{2+2}</h2> Kod w Angular: <h2>{{2+2}}</h2>",
    "odpowiedzi": [
      "4",
      "{{2+2}}",
      "{4}",
      "{2+2}"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zarówno wyrażenie w podwójnym nawiasie klamrowym w JSX w React, jak i podwójna klamra w Angularze to interpolacja, która oblicza podane wyrażenie arytmetyczne i wstawia jego wynik do znacznika, dając w obu przypadkach liczbę 4."
  },
  {
    "id": "inf04-310",
    "kat": "web",
    "tresc": "Jakie z wymienionych narzędzi pozwala na jednoczesne korzystanie z systemów BIN, DEC i HEX?",
    "odpowiedzi": [
      "Kalkulator systemowy",
      "Przeglądarka grafów",
      "GIMP",
      "Microsoft Word"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kalkulator systemowy to narzędzie, które umożliwia użytkownikom pracę z różnymi systemami liczbowymi, takimi jak system dziesiętny (DEC), binarny (BIN) oraz szesnastkowy (HEX). Jego funkcjonalność pozwala na konwersję wartości liczbowych pomiędzy tymi systemami, co jest niezwykle przydatne w kontekście programowania, inżynierii komputerowej oraz nauk przyrodniczych. Dzięki kalkulatorowi systemowemu, użytkownicy mogą wprowadzać liczby w jednym systemie, a następnie uzyskiwać ich odpowiedniki w pozostałych systemach, co znacznie ułatwia analizę danych. Na przykład, wpisując liczbę w systemie binarnym, można natychmiast zobaczyć jej reprezentację w systemie dziesiętnym i szesnastkowym, co jest kluczowe w zadaniach związanych z konwersją kodów czy obliczeniami w architekturze komputerowej. Ponadto, kalkulatory systemowe często zawierają funkcje umożliwiające przeprowadzanie bardziej skomplikowanych operacji, takich jak dodawanie czy odejmowanie w różnych systemach liczbowych, co czyni je nieocenionym narzędziem w programowaniu i obliczeniach naukowych. Narzędzia te są zgodne z powszechnie przyjętymi standardami, takimi jak IEEE 754 dla reprezentacji liczb zmiennoprzecinkowych, co zapewnia ich wysoką dokładność i niezawodność w obliczeniach."
  },
  {
    "id": "inf04-311",
    "kat": "sql",
    "tresc": "Która z wymienionych właściwości odnosi się do klasy pochodnej?",
    "odpowiedzi": [
      "Dziedziczy atrybuty i metody z klasy bazowej",
      "Nie może być zastosowana w strukturze dziedziczenia",
      "Jest automatycznie usuwana po zakończeniu działania programu",
      "Nie ma możliwości dodawania nowych metod"
    ],
    "poprawna": 0,
    "wyjasnienie": "Cechą klasy pochodnej jest dziedziczenie pól i metod z klasy bazowej, co oznacza, że klasa pochodna automatycznie uzyskuje dostęp do wszystkich publicznych i chronionych składowych klasy nadrzędnej. Dzięki temu programista może rozwijać i modyfikować funkcjonalność istniejących klas, tworząc bardziej wyspecjalizowane obiekty. Dziedziczenie to kluczowy mechanizm umożliwiający wielokrotne użycie kodu, co prowadzi do zmniejszenia duplikacji i zwiększenia efektywności w zarządzaniu projektem. Klasa pochodna może również nadpisywać metody klasy bazowej, dostosowując ich działanie do swoich specyficznych potrzeb."
  },
  {
    "id": "inf04-312",
    "kat": "cpp",
    "tresc": "W metodach klasy GoldCustomer dostępne są tylko pola",
    "odpowiedzi": [
      "GoldPoints, Name, Id",
      "GoldPoints, Name",
      "GoldPoints",
      "GoldPoints, Name, Id, Age"
    ],
    "poprawna": 0,
    "wyjasnienie": "Ta odpowiedź dobrze pokazuje, jak działa dziedziczenie i modyfikatory dostępu w C#. W klasie GoldCustomer masz dostęp do własnych pól, czyli GoldPoints, oraz do pól odziedziczonych po klasie bazowej Customer. Tutaj kluczowe jest rozumienie, które pola są faktycznie dostępne. Skoro Name jest publiczne, to bez żadnych kombinacji można się do niego dobrać z dowolnego miejsca - nawet spoza klasy. Id jest chronione (protected), więc według zasad OOP dostępne jest w klasie bazowej oraz wszystkich pochodnych - czyli właśnie w GoldCustomer. To bardzo praktyczne, bo często się zdarza, że potrzebujemy pracować na polach z klasy bazowej, ale nie chcemy, żeby były one widoczne na zewnątrz klasy (np. przez innych programistów korzystających z API). Age jest prywatne i tu już nie da się go bezpośrednio użyć w klasie pochodnej. Z mojego doświadczenia korzystanie z protected dla rzeczy, które mają być dostępne tylko w hierarchii dziedziczenia, to codzienność - pozwala zachować elastyczność, ale i bezpieczeństwo enkapsulacji. Praktycznie rzecz biorąc, jak piszesz klasy dziedziczące po innych, zawsze warto zerknąć na poziomy dostępu, bo od nich zależy, do czego masz dostęp i co możesz odziedziczyć. Wzorce projektowe, jak np. Template Method, mocno polegają na mechanizmach dziedziczenia i odpowiedniego ustawienia widoczności pól czy metod. Przemyślany dobór public, protected, private ułatwia utrzymanie kodu oraz chroni przed przypadkowym wykorzystaniem nieodpowiednich elementów klasy, co w większych projektach bywa naprawdę kluczowe.",
    "trescHtml": "W metodach klasy GoldCustomer dostępne są tylko pola <pre>public class Customer {\n    public string Name;\n    protected int Id;\n    private int Age;\n}\npublic class GoldCustomer: Customer {\n    private GoldPoints: int;\n}</pre>"
  },
  {
    "id": "inf04-313",
    "kat": "sprzet",
    "tresc": "Który komponent systemu komputerowego zajmuje się transferem danych pomiędzy procesorem a pamięcią RAM?",
    "odpowiedzi": [
      "Mostek północny (Northbridge)",
      "Kontroler DMA",
      "Zasilacz",
      "Karta graficzna"
    ],
    "poprawna": 0,
    "wyjasnienie": "Mostek północny, znany również jako Northbridge, jest kluczowym elementem architektury komputerowej, który odpowiada za komunikację pomiędzy procesorem a pamięcią RAM. Jego głównym zadaniem jest koordynowanie przepływu danych w systemie oraz zapewnienie szybkiego dostępu do pamięci, co jest niezbędne dla wydajności całego systemu. Mostek północny jest odpowiedzialny za zarządzanie magistralami danych, a także interfejsami, takimi jak PCI Express, które łączą różne komponenty. Dzięki zastosowaniu standardów, takich jak DDR (Double Data Rate), mostek północny umożliwia efektywne przesyłanie danych w wysokiej prędkości. Praktycznym przykładem działania mostka północnego jest sytuacja, kiedy procesor potrzebuje załadować dane z pamięci RAM do rejestrów - mostek północny zarządza tym procesem, minimalizując opóźnienia i maksymalizując wydajność. W nowoczesnych systemach komputerowych mostek północny jest często zintegrowany z procesorem, co dodatkowo zwiększa efektywność komunikacji oraz zmniejsza czas dostępu do danych."
  },
  {
    "id": "inf04-314",
    "kat": "bhp",
    "tresc": "Jakie środowisko deweloperskie jest najczęściej używane do programowania w C#?",
    "odpowiedzi": [
      "Visual Studio",
      "Eclipse",
      "PyCharm",
      "NetBeans"
    ],
    "poprawna": 0,
    "wyjasnienie": "Visual Studio to najczęściej wykorzystywane środowisko programistyczne (IDE) do tworzenia aplikacji w języku C#. Oferuje pełne wsparcie dla platformy .NET i umożliwia szybkie tworzenie aplikacji desktopowych, webowych i mobilnych. Visual Studio jest wyposażone w zaawansowane narzędzia do debugowania, projektowania interfejsów oraz integrację z systemami kontroli wersji. Dzięki rozbudowanemu ekosystemowi wtyczek i rozszerzeń Visual Studio jest idealnym rozwiązaniem zarówno dla początkujących, jak i zaawansowanych programistów, którzy tworzą aplikacje na system Windows oraz inne platformy."
  },
  {
    "id": "inf04-315",
    "kat": "web",
    "tresc": "Która z poniższych metod nie należy do cyklu życia komponentu w React.js?",
    "odpowiedzi": [
      "componentWillPublish()",
      "componentDidMount()",
      "componentWillUnmount()",
      "componentDidUpdate()"
    ],
    "poprawna": 0,
    "wyjasnienie": "Metoda componentWillPublish() nie jest częścią cyklu życia komponentu w React.js, co czyni ją poprawną odpowiedzią na to pytanie. W React.js istnieje szereg zdefiniowanych metod cyklu życia, które umożliwiają programistom zarządzanie stanem komponentów w określonych momentach ich istnienia. Do najbardziej istotnych z nich należą: componentDidMount(), componentDidUpdate() oraz componentWillUnmount(). Metoda componentDidMount() jest wywoływana po zamontowaniu komponentu w DOM, co pozwala na inicjalizację danych, takich jak pobieranie danych z API. Z kolei componentDidUpdate() jest wywoływana, gdy komponent zostaje zaktualizowany, co jest doskonałym momentem na reagowanie na zmiany w stanie lub propach. Metoda componentWillUnmount() jest wywoływana tuż przed odmontowaniem komponentu, co jest przydatne do czyszczenia zasobów, takich jak anulowanie subskrypcji lub usuwanie nasłuchiwaczy. Zrozumienie tych metod jest kluczowe dla efektywnego zarządzania cyklem życia komponentów w aplikacjach React, co prowadzi do lepszej wydajności i utrzymania kodu."
  },
  {
    "id": "inf04-316",
    "kat": "algo",
    "tresc": "Jak przedstawia się liczba dziesiętna 255 w systemie szesnastkowym?",
    "odpowiedzi": [
      "FF",
      "FE",
      "EF",
      "100"
    ],
    "poprawna": 0,
    "wyjasnienie": "Liczba dziesiętna 255 jest reprezentowana w systemie szesnastkowym jako FF. Aby zrozumieć, dlaczego tak jest, należy przyjrzeć się procesowi konwersji z systemu dziesiętnego na szesnastkowy. System dziesiętny oparty jest na podstawie 10, co oznacza, że używa dziesięciu cyfr od 0 do 9. W systemie szesnastkowym, który ma podstawę 16, używane są cyfry od 0 do 9 oraz litery od A do F, gdzie A odpowiada 10, B - 11, C - 12, D - 13, E - 14, a F - 15. Aby przeliczyć 255 na system szesnastkowy, dzielimy tę liczbę przez 16. Pierwsza operacja daje nam 15 jako wynik całkowity oraz 15 jako resztę, co w systemie szesnastkowym jest reprezentowane literą F. Dalsze dzielenie 15 przez 16 daje wynik 0 oraz resztę 15, co również jest reprezentowane jako F. Zatem, zapisując reszty w odwrotnej kolejności, otrzymujemy FF. Taki zapis jest używany w różnych standardach, takich jak HTML i CSS, gdzie kolory są przedstawiane w formacie szesnastkowym. Przykładem może być kolor czerwony, którego zapis to #FF0000, co oznacza maksymalną wartość czerwonego składnika i zera dla niebieskiego oraz zielonego. Warto znać te konwersje, zwłaszcza w programowaniu i projektowaniu stron internetowych, gdzie często pracuje się z wartościami szesnastkowymi."
  },
  {
    "id": "inf04-317",
    "kat": "projekt",
    "tresc": "Jakie czynniki powinny być brane pod uwagę podczas organizacji zasobów ludzkich w projekcie?",
    "odpowiedzi": [
      "Umiejętności oraz doświadczenie członków zespołu",
      "Wyłącznie techniczne wymagania projektu",
      "Budżet projektu, bez uwzględnienia kompetencji zespołu",
      "Jedynie dostępność technologii"
    ],
    "poprawna": 0,
    "wyjasnienie": "Podczas planowania zasobów ludzkich w projekcie kluczowe jest uwzględnienie umiejętności i doświadczenia członków zespołu. Odpowiednie dopasowanie kompetencji do wymagań projektu ma ogromny wpływ na jakość i tempo realizacji zadań. Zespół o różnorodnych umiejętnościach jest bardziej elastyczny i lepiej radzi sobie z napotkanymi wyzwaniami. Analiza umiejętności pozwala na efektywne przydzielanie zadań, co zwiększa produktywność i redukuje ryzyko opóźnień."
  },
  {
    "id": "inf04-318",
    "kat": "testy",
    "tresc": "Jaką rolę pełni debugger w trakcie programowania?",
    "odpowiedzi": [
      "Do wykrywania błędów w czasie działania programu",
      "Do kontrolowania wersji kodu źródłowego",
      "Do automatycznego generowania dokumentacji projektu",
      "Do konwersji kodu źródłowego na język maszynowy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Debugger to takie narzędzie, które pomaga programistom w znajdowaniu błędów i śledzeniu, co się dzieje z programem, kiedy go uruchamiamy. Można go zatrzymać w dowolnym momencie, co nazywamy breakpoints, i wtedy można zobaczyć, jakie zmienne mają jakie wartości. Dzięki temu można łatwiej dostrzegać błędy logiczne czy składniowe. Wydaje mi się, że to naprawdę ważne narzędzie w pracy każdego programisty, bo ułatwia życie!"
  },
  {
    "id": "inf04-319",
    "kat": "sprzet",
    "tresc": "Które z wymienionych stwierdzeń najtrafniej charakteryzuje WPF?",
    "odpowiedzi": [
      "Framework przeznaczony do budowy aplikacji stacjonarnych w systemie Windows",
      "Biblioteka do obróbki danych w Pythonie",
      "Framework umożliwiający zarządzanie urządzeniami IoT",
      "Framework przeznaczony do budowy aplikacji internetowych"
    ],
    "poprawna": 0,
    "wyjasnienie": "No dobra, WPF to framework, którego używamy, żeby robić aplikacje na Windowsa. Jest częścią platformy .NET i super się nadaje do tworzenia ładnych interfejsów z użyciem XAML, co jest takim językiem, który pozwala na zaprojektowanie interfejsu. Dzięki WPF możemy korzystać z fajnych animacji i ogólnie mieć niezłe wizualizacje. W dodatku, wspiera model MVVM, co ułatwia rozdzielenie logiki aplikacji od tego, co widzi użytkownik. Także w wielu firmach, gdzie potrzebna jest zaawansowana grafika, WPF jest chętnie wykorzystywane."
  },
  {
    "id": "inf04-320",
    "kat": "sql",
    "tresc": "Zastosowanie typu DECIMAL języka SQL wymaga wcześniejszego zdefiniowania długości (liczby cyfr) przed przecinkiem oraz długości cyfr po przecinku. Jest to zapis:",
    "odpowiedzi": [
      "stałoprzecinkowy",
      "łańcuchowym",
      "zmiennoprzecinkowy",
      "logicznym"
    ],
    "poprawna": 0,
    "wyjasnienie": "Poprawnie - typ DECIMAL w SQL to typ stałoprzecinkowy. Oznacza to, że już przy definicji kolumny musisz podać dwie wartości: całkowitą liczbę cyfr (PRECISION) oraz liczbę cyfr po przecinku (SCALE), np. DECIMAL(10,2). W praktyce oznacza to, że możesz przechowywać liczby z maksymalnie 10 cyframi, z czego 2 są po przecinku, czyli zakres jest kontrolowany i przewidywalny. Moim zdaniem to jest kluczowa cecha: stała dokładność i brak „pływania” wyniku. W relacyjnych bazach danych DECIMAL jest używany wszędzie tam, gdzie pieniądze, kursy walut, stawki VAT, ilości w magazynie itp. - wszędzie, gdzie liczy się precyzja i nie można sobie pozwolić na błędy zaokrągleń typowe dla typów zmiennoprzecinkowych (FLOAT, DOUBLE). Standard SQL właśnie dla takich zastosowań przewiduje typy numeryczne dokładne (exact numeric types), do których należy DECIMAL/NUMERIC. Dobre praktyki branżowe mówią wprost: kwoty finansowe trzymaj w DECIMAL, a nie w FLOAT. Warto też wiedzieć, że DECIMAL jest przechowywany w sposób „cyfrowy”, a nie binarny jak float, więc operacje arytmetyczne dają wyniki dokładne w zadanej skali. To bardzo ułatwia raportowanie, księgowość, rozliczenia między systemami. W wielu firmach spotkasz standardy projektowe w stylu: „wszystkie kwoty w systemie mają typ DECIMAL(18,2)” albo podobny. Taki zapis daje spójność danych, przewidywalne zużycie miejsca w bazie i mniejsze ryzyko błędów biznesowych. W skrócie: DECIMAL = stałoprzecinkowy, z góry określona liczba cyfr i powtarzalne wyniki obliczeń, co w systemach produkcyjnych jest bardzo ważne."
  },
  {
    "id": "inf04-321",
    "kat": "bhp",
    "tresc": "Jakie z przedstawionych rozwiązań może pomóc w unikaniu porażeń prądem w biurze?",
    "odpowiedzi": [
      "Systematyczne sprawdzanie instalacji elektrycznych",
      "Kontrolowanie jakości powietrza",
      "Wykorzystanie foteli o ergonomicznym kształcie",
      "Stosowanie monitorów LCD"
    ],
    "poprawna": 0,
    "wyjasnienie": "Regularne testowanie instalacji elektrycznych to podstawowy sposób zapobiegania porażeniom prądem w pracy biurowej. Testy te pozwalają wykryć uszkodzenia, przeciążenia i inne usterki, które mogą stanowić zagrożenie dla pracowników. Prawidłowo przeprowadzane przeglądy techniczne obejmują sprawdzanie stanu przewodów, gniazdek oraz urządzeń elektrycznych. Regularne kontrole zgodne z normami BHP oraz przepisami dotyczącymi instalacji elektrycznych są obowiązkowe i mają kluczowe znaczenie dla bezpieczeństwa pracy. Pamiętaj, że zaniedbanie testów elektrycznych może prowadzić do poważnych wypadków, takich jak pożary lub porażenia prądem."
  },
  {
    "id": "inf04-322",
    "kat": "bhp",
    "tresc": "Jakie jest wymagane minimalne natężenie światła w biurze na stanowisku pracy?",
    "odpowiedzi": [
      "500 lx",
      "200 lx",
      "800 lx",
      "100 lx"
    ],
    "poprawna": 0,
    "wyjasnienie": "Minimalne natężenie oświetlenia, jakie powinno być w biurze, to 500 lx (luksów). To taki standard, który ustalono w normach BHP i ergonomii. Dzięki temu lepiej się pracuje przy komputerze i łatwiej robić zadania, które wymagają dobrego wzroku. Odpowiednie oświetlenie zdecydowanie zmniejsza zmęczenie oczu i poprawia koncentrację, co jest istotne, żeby uniknąć bólów głowy i być bardziej efektywnym w pracy. Ważne, żeby światło było równomierne i nie odbijało się na monitorze, bo to może rozpraszać. Warto dbać o takie warunki, bo to zmniejsza ryzyko problemów ze wzrokiem, a komfort pracy jest mega ważny, zwłaszcza gdy ktoś spędza dużo czasu przed komputerem."
  },
  {
    "id": "inf04-323",
    "kat": "cpp",
    "tresc": "Co należy zrobić w sytuacji silnego krwawienia z rany?",
    "odpowiedzi": [
      "Założyć opatrunek uciskowy oraz unieść kończynę powyżej poziomu serca",
      "Poczekać, aż krwawienie ustanie samoistnie",
      "Nałożyć elastyczny bandaż bez ucisku",
      "Przepłukać ranę wodą utlenioną i zostawić do wyschnięcia"
    ],
    "poprawna": 0,
    "wyjasnienie": "Założenie opatrunku uciskowego i uniesienie kończyny powyżej poziomu serca to najskuteczniejszy sposób na zatrzymanie silnego krwotoku z rany. Opatrunek uciskowy powoduje mechaniczne zamknięcie naczyń krwionośnych, co spowalnia lub całkowicie zatrzymuje wypływ krwi. Podniesienie kończyny dodatkowo zmniejsza ciśnienie krwi w obszarze rany, co ogranicza krwawienie. Ważne jest, aby nie zdejmować opatrunku, nawet jeśli przesiąknie krwią - należy dołożyć kolejną warstwę materiału. W sytuacjach ekstremalnych, gdy opatrunek uciskowy nie zatrzymuje krwawienia, można zastosować opaskę uciskową (tzw. stazę), ale tylko w ostateczności, gdy inne metody zawiodą. Takie działania mogą zapobiec wstrząsowi krwotocznemu i uratować życie poszkodowanego."
  },
  {
    "id": "inf04-324",
    "kat": "testy",
    "tresc": "Który z wymienionych elementów NIE stanowi części instrukcji dla użytkownika programu?",
    "odpowiedzi": [
      "Opis testów jednostkowych",
      "Rozwiązywanie problemów związanych z użytkowaniem aplikacji",
      "Instrukcje dotyczące obsługi poszczególnych funkcji aplikacji",
      "Opis metody instalacji aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Instrukcja użytkownika programu zawiera opisy dotyczące sposobu instalacji aplikacji, konfiguracji oraz obsługi poszczególnych funkcji. Jest to kluczowy dokument pomagający użytkownikom w szybkim wdrożeniu się w pracę z oprogramowaniem. Zawiera również sekcje dotyczące rozwiązywania typowych problemów oraz wskazówki, jak efektywnie korzystać z narzędzi i funkcji aplikacji. Instrukcja użytkownika może być dostępna w formie elektronicznej (PDF, strony WWW) lub papierowej, a jej celem jest uproszczenie procesu wdrażania oraz ograniczenie liczby zgłoszeń do działu wsparcia technicznego. Dokumentacja tego typu stanowi również ważny element budowania pozytywnego doświadczenia użytkownika (UX)."
  },
  {
    "id": "inf04-325",
    "kat": "sql",
    "tresc": "Co to jest serverless computing?",
    "odpowiedzi": [
      "Model wykonywania kodu w chmurze bez konieczności zarządzania infrastrukturą serwerową",
      "Technika projektowania baz danych bez użycia serwera SQL",
      "Proces kompilacji kodu bezpośrednio w przeglądarce użytkownika",
      "Metoda tworzenia aplikacji bez użycia back-endu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Serverless computing to model dostarczania usług obliczeniowych, który pozwala programistom skupić się na pisaniu kodu, bez konieczności zarządzania serwerami czy infrastrukturą. W tym modelu, dostawcy usług chmurowych automatycznie przydzielają zasoby obliczeniowe w odpowiedzi na zdarzenia, co oznacza, że użytkownicy płacą jedynie za rzeczywistą moc obliczeniową, której używają, a nie za z góry ustalone zasoby. Przykładem zastosowania serverless computing może być wykorzystanie funkcji AWS Lambda, która uruchamia kod w odpowiedzi na zdarzenia, takie jak zmiany w bazie danych, przesyłanie plików do chmury czy wywołania API. Ten model jest zgodny z zasadami DevOps oraz architekturą mikroserwisów, które promują elastyczność i szybkość w dostarczaniu aplikacji. Dobrą praktyką jest również integrowanie serverless computing z systemami CI/CD, co pozwala na automatyczne wdrażanie i zarządzanie kodem w sposób efektywny."
  },
  {
    "id": "inf04-326",
    "kat": "sprzet",
    "tresc": "W jakim języku programowania kod źródłowy musi być skompilowany do kodu maszynowego konkretnej architektury procesora przed jego uruchomieniem?",
    "odpowiedzi": [
      "C++",
      "Java",
      "Perl",
      "PHP"
    ],
    "poprawna": 0,
    "wyjasnienie": "C++ to język programowania, który wymaga kompilacji do kodu maszynowego specyficznego dla danej architektury procesora. To znaczy, zanim uruchomisz program napisany w C++, musisz go najpierw przetworzyć przez kompilator (np. GCC albo MSVC), który tłumaczy kod źródłowy na instrukcje rozumiane bezpośrednio przez procesor, np. x86, ARM czy inne. Dzięki temu program działa bardzo wydajnie i wykorzystuje możliwości sprzętu. W praktyce takie podejście stosuje się tam, gdzie ważna jest szybkość działania, np. w grach komputerowych, systemach operacyjnych czy oprogramowaniu sterującym urządzeniami. Moim zdaniem warto znać ten mechanizm, bo to jedna z podstaw pracy programisty systemowego - wiedza o tym, jak kompilacja wpływa na przenośność kodu czy optymalizację. Dla porównania, języki takie jak PHP, Perl czy nawet Java działają inaczej - ich kod albo jest interpretowany, albo najpierw kompilowany do pośredniej postaci (jak bytecode w Javie), a nie bezpośrednio do kodu maszynowego. To właśnie ta różnica sprawia, że C++ jest tak powszechnie używany tam, gdzie liczy się pełna kontrola nad wydajnością i środowiskiem wykonania. Warto też pamiętać, że kompilacja w C++ pozwala na lepsze wykrywanie błędów przed uruchomieniem programu, co jest sporym ułatwieniem przy dużych projektach."
  },
  {
    "id": "inf04-327",
    "kat": "web",
    "tresc": "Co to jest WebSockets?",
    "odpowiedzi": [
      "Protokół komunikacyjny zapewniający dwukierunkową komunikację między przeglądarką a serwerem",
      "Format zapisu danych w bazach NoSQL",
      "Biblioteka JavaScript do manipulacji danymi JSON",
      "Metoda zabezpieczania połączeń HTTP"
    ],
    "poprawna": 0,
    "wyjasnienie": "WebSockets to protokół komunikacyjny, który umożliwia dwukierunkową, pełnodupleksową komunikację między klientem a serwerem. To oznacza, że zarówno przeglądarka, jak i serwer mogą wysyłać dane w dowolnym momencie, co znacząco różni się od tradycyjnego modelu HTTP, gdzie klient inicjuje każde połączenie. Przykładem zastosowania WebSockets jest aplikacja czatu w czasie rzeczywistym, gdzie użytkownicy mogą widzieć wiadomości natychmiastowo, bez potrzeby odświeżania strony. Dodatkowo, WebSockets zmniejszają opóźnienia w komunikacji, co jest kluczowe w aplikacjach wymagających szybkiej interakcji, takich jak gry online czy platformy do handlu. Warto zaznaczyć, że WebSockets są zdefiniowane w standardzie IETF jako RFC 6455, a ich wykorzystanie powinno być zgodne z najlepszymi praktykami w zakresie bezpieczeństwa, takimi jak użycie protokołu wSecure WebSockets (wss://) do zapewnienia bezpieczeństwa przesyłanych danych."
  },
  {
    "id": "inf04-328",
    "kat": "web",
    "tresc": "Zapisany fragment w C# wskazuje na definicję klasy Car, która:\npublic class Car:Vehicle {     ...   }",
    "odpowiedzi": [
      "dziedziczy po Vehicle",
      "stanowi klasę bazową (nie dziedziczy po żadnej klasie)",
      "jest powiązana z klasą Vehicle",
      "używa prywatnych pól klasy Vehicle"
    ],
    "poprawna": 0,
    "wyjasnienie": "Podobnie jak przy innych zapisach z dwukropkiem po nazwie klasy w C#, oznacza to, że klasa Car dziedziczy po klasie Vehicle, przejmując jej pola i metody."
  },
  {
    "id": "inf04-329",
    "kat": "bhp",
    "tresc": "Jakie jest podstawowe środowisko do tworzenia aplikacji desktopowych przy użyciu języka C#?",
    "odpowiedzi": [
      "MS Visual Studio",
      "NetBeans",
      "PyCharm",
      "Eclipse"
    ],
    "poprawna": 0,
    "wyjasnienie": "MS Visual Studio to potężne zintegrowane środowisko programistyczne (IDE) zaprojektowane przez firmę Microsoft, które oferuje pełne wsparcie dla języka C#. Dzięki bogatym funkcjom, takim jak IntelliSense, które ułatwia pisanie kodu poprzez podpowiadanie składni oraz dostępność narzędzi do debugowania, programiści mogą efektywnie rozwijać aplikacje desktopowe. MS Visual Studio obsługuje różne frameworki, takie jak .NET Framework oraz .NET Core, co pozwala na budowanie aplikacji o różnej architekturze. W praktyce, programiści mogą tworzyć aplikacje w oparciu o Windows Presentation Foundation (WPF) lub Windows Forms, co umożliwia tworzenie rozbudowanych interfejsów użytkownika. Dodatkowo, MS Visual Studio oferuje szereg narzędzi do współpracy zespołowej, integracji z systemami kontroli wersji oraz wsparcie dla testowania jednostkowego. Jako standard w branży, MS Visual Studio jest często preferowanym wyborem w projektach komercyjnych i korporacyjnych, z uwagi na jego wszechstronność oraz wsparcie ze strony społeczności programistycznej."
  },
  {
    "id": "inf04-330",
    "kat": "oop",
    "tresc": "Zasada programowania obiektowego, która polega na ukrywaniu elementów klasy tak, aby były one dostępne wyłącznie dla metod tej klasy lub funkcji zaprzyjaźnionych, to",
    "odpowiedzi": [
      "hermetyzacja",
      "polimorfizm",
      "wyjątki",
      "dziedziczenie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Hermetyzacja to taka esencja programowania obiektowego, która polega na ukrywaniu szczegółów implementacyjnych wewnątrz klasy. Dzięki temu tylko wybrane fragmenty kodu mają dostęp do danych czy metod, które faktycznie powinny być widoczne na zewnątrz. W praktyce sprowadza się to do korzystania z modyfikatorów dostępu, takich jak private, protected czy public, co jest podstawą w językach takich jak Java, C++ czy C#. Daje to ogromną przewagę, bo ochrania dane przed przypadkowymi (albo celowymi!) zmianami z zewnątrz. Z mojego doświadczenia wynika, że dobrze zaprojektowana hermetyzacja sprawia, że kod jest bardziej przejrzysty i łatwiejszy do testowania i utrzymania. Przykład? Załóżmy, że mamy klasę KontoBankowe i chcemy, żeby saldo dało się zmieniać tylko poprzez wpłatę i wypłatę, a nie żeby każdy mógł ustawić dowolną kwotę. Wtedy pole 'saldo' robimy private, a dostęp dajemy przez metody public wpłata() i wypłata(). Branżowe praktyki, np. SOLID, wręcz podkreślają wagę hermetyzacji. Ułatwia to też refaktoryzację - jeśli coś zmienisz w środku klasy, a interfejs zewnętrzny zostaje taki sam, reszta programu nawet nie zauważy. Także, moim zdaniem, bez hermetyzacji nie ma sensownego programowania obiektowego - to absolutna podstawa."
  },
  {
    "id": "inf04-331",
    "kat": "cpp",
    "tresc": "Który z warunków logicznych weryfikuje, czy zmienna całkowita x jest dodatnią liczbą składającą się z dwóch cyfr i jest podzielna przez 4?",
    "odpowiedzi": [
      "(x > 9 && x < 100) && (x % 4 == 0)",
      "(x > 0 && x < 100) || (x / 4 == 0)",
      "(x > 9 || x < 100) && (x / 4 == 0)",
      "(x > 9 && x < 100) || (x % 4 == 0)"
    ],
    "poprawna": 0,
    "wyjasnienie": "Ten warunek jest skonstruowany bardzo poprawnie, zarówno od strony logicznej, jak i praktycznej. Spójrz, jak działa: (x > 9 && x < 100) gwarantuje, że x musi być liczbą całkowitą większą od 9 i jednocześnie mniejszą od 100, a to oznacza, że jest to liczba dwucyfrowa (od 10 do 99). To się zgadza z typową definicją liczby dwucyfrowej w większości języków programowania, gdzie liczby są całkowite i nie mają zer wiodących. Druga część, czyli (x % 4 == 0), sprawdza podzielność przez 4 - operator modulo zwraca resztę z dzielenia, więc jeśli jest zero, to liczba jest faktycznie podzielna przez 4. Razem, połączenie tych dwóch warunków operatorem logicznym „i” (czyli &&) sprawia, że obie rzeczy muszą być spełnione jednocześnie - liczba jest dwucyfrowa i podzielna przez 4. To bardzo praktyczny sposób weryfikacji np. podczas walidacji danych wejściowych, generowania zadania dla użytkownika czy szybkiego filtrowania liczb. Spotyka się podobne zapisy w zadaniach rekrutacyjnych czy testach jednostkowych. Co ciekawe, taka konstrukcja jest bardzo czytelna dla innych programistów, co wpisuje się w dobre praktyki branżowe - kod łatwo się czyta i nie trzeba się długo zastanawiać, co autor miał na myśli. Moim zdaniem warto pamiętać, żeby właśnie takie warunki pisać w sposób przejrzysty i jednoznaczny. No i nie zapomnij - zawsze testuj swój warunek dla wartości brzegowych (np. 9, 10, 99, 100), żeby mieć pewność, że rzeczywiście działa tak, jak chcesz!"
  },
  {
    "id": "inf04-332",
    "kat": "testy",
    "tresc": "Jednym z kroków przy publikacji aplikacji mobilnej w sklepie Google Play są testy Beta, które charakteryzują się tym, że są one",
    "odpowiedzi": [
      "przeprowadzane przez grupę docelowych użytkowników aplikacji",
      "przeprowadzane na podstawie dokumentu zawierającego przypadki testowe",
      "realizowane przez zespół testerów zatrudnionych przez firmę Google",
      "podzielone na testy funkcjonalne, wydajnościowe oraz skalowalności"
    ],
    "poprawna": 0,
    "wyjasnienie": "Testy Beta są kluczowym etapem w procesie publikacji aplikacji mobilnej w sklepie Google Play, ponieważ pozwalają na uzyskanie cennych informacji zwrotnych od rzeczywistych użytkowników aplikacji. W tej fazie aplikacja jest udostępniana ograniczonej grupie docelowych użytkowników, którzy są zainteresowani testowaniem oprogramowania przed jego oficjalnym wydaniem. Użytkownicy ci mają możliwość zgłaszania błędów, proponowania ulepszeń oraz oceny funkcjonalności, co jest niezwykle ważne, aby zapewnić, że produkt spełnia wymagania rynku. Przykładem zastosowania testów Beta może być aplikacja społecznościowa, która w pierwszej fazie testowania pozwala wybranej grupie użytkowników na dzielenie się swoimi doświadczeniami. Otrzymane dane są następnie analizowane w celu wprowadzenia niezbędnych poprawek przed pełnym wprowadzeniem aplikacji na rynek. Ponadto, przeprowadzanie testów Beta jest zgodne z najlepszymi praktykami w branży oprogramowania, zgodnie z metodykami Agile, które podkreślają znaczenie interakcji z użytkownikami oraz ich wkładu w rozwój produktów."
  },
  {
    "id": "inf04-333",
    "kat": "cpp",
    "tresc": "Która z dokumentacji funkcji odpowiada przedstawionemu kodowi źródłowemu?",
    "odpowiedzi": [
      "Dokumentacja 2",
      "Dokumentacja 1",
      "Dokumentacja 4",
      "Dokumentacja 3"
    ],
    "poprawna": 0,
    "wyjasnienie": "Poprawna dokumentacja musi zgadzać się z rzeczywistym działaniem funkcji, a Abs zwraca wartość bezwzględną argumentu, czyli zamienia liczbę ujemną na dodatnią, co opisuje dokumentacja 2; pozostałe błędnie opisują funkcję jako liczącą potęgę lub pomijają zwracaną wartość.",
    "trescHtml": "Która z dokumentacji funkcji odpowiada przedstawionemu kodowi źródłowemu? <table><tr><td colspan=\"2\">static int Abs(int liczba)\n{\n    if (liczba &lt; 0)\n        liczba *= -1;\n    return liczba;\n}</td></tr><tr><td>Dokumentacja 1:\n/*******************\n* nazwa: Abs\n* opis: liczy wartość bezwzględną\n* zwracana: brak\n* argumenty: liczba całkowita\n*******************/</td><td>Dokumentacja 2:\n/*******************\n* nazwa: Abs\n* opis: liczy wartość bezwzględną\n* zwracana: wartość bezwzględna z liczby całkowitej\n* argumenty: liczba całkowita\n*******************/</td></tr><tr><td>Dokumentacja 3:\n/*******************\n* nazwa: Abs\n* opis: liczy potęgę liczby\n* zwracana: potęga z liczby całkowitej\n* argumenty: dwie liczby całkowite\n*******************/</td><td>Dokumentacja 4:\n/*******************\n* nazwa: Abs\n* opis: liczy potęgę liczby\n* zwracana: potęga z liczby całkowitej\n* argumenty: liczba całkowita\n*******************/</td></tr></table>"
  },
  {
    "id": "inf04-334",
    "kat": "sql",
    "tresc": "Jakie informacje mogą być zapisywane w cookies przeglądarki?",
    "odpowiedzi": [
      "Preferencje użytkownika, takie jak język lub styl strony",
      "Dane przechowywane w systemie baz danych",
      "Prywatne dane użytkownika, na przykład hasła",
      "Kod źródłowy aplikacji internetowej"
    ],
    "poprawna": 0,
    "wyjasnienie": "Preferencje użytkownika, takie jak język strony, motyw kolorystyczny lub preferencje dotyczące układu, są typowymi danymi przechowywanymi w ciasteczkach przeglądarki. Mechanizm ciasteczek pozwala na personalizację doświadczenia użytkownika i jest szeroko stosowany w aplikacjach webowych w celu dostosowania interfejsu do indywidualnych potrzeb. Cookies umożliwiają także zapamiętywanie sesji użytkownika, co pozwala uniknąć konieczności wielokrotnego logowania. Informacje te są przechowywane lokalnie w przeglądarce użytkownika i mogą być odczytywane przez aplikację podczas każdej wizyty. Stosowanie ciasteczek zgodnie z przepisami, takimi jak RODO (GDPR), wymaga informowania użytkownika o ich przeznaczeniu oraz uzyskiwania jego zgody na ich przechowywanie, co zapewnia transparentność i zgodność z prawem."
  },
  {
    "id": "inf04-335",
    "kat": "cpp",
    "tresc": "W zamieszczonym fragmencie kodu Java wskaż nazwę zmiennej, która może przechować wartość 'T'.",
    "odpowiedzi": [
      "zm3",
      "zm1",
      "zm2",
      "zm4"
    ],
    "poprawna": 0,
    "wyjasnienie": "Typem, który przechowuje pojedynczy znak w Javie, jest char, więc to zmienna zm3 może przyjąć wartość T.",
    "trescHtml": "W zamieszczonym fragmencie kodu Java wskaż nazwę zmiennej, która może przechować wartość &#x27;T&#x27;.<br><pre>int zm1;\nfloat zm2;\nchar zm3;\nboolean zm4;</pre>"
  },
  {
    "id": "inf04-336",
    "kat": "mobile",
    "tresc": "Zamieszczony fragment kodu w Android Studio wdraża metodę nasłuchującą dla obsługi zdarzenia: przycisk = (Button)findViewById(R.id.yes_button);\nprzycisk.setOnClickListener(new View.OnClickListener() { ... });",
    "odpowiedzi": [
      "naciśnięcia przycisku",
      "wybierania daty",
      "zmiany w polu tekstowym",
      "zmiany stanu kontrolki Switch"
    ],
    "poprawna": 0,
    "wyjasnienie": "Metoda setOnClickListener rejestruje obiekt nasłuchujący, który reaguje na kliknięcie, czyli naciśnięcie przycisku, wywołując wtedy przypisaną metodę obsługi zdarzenia."
  },
  {
    "id": "inf04-337",
    "kat": "oop",
    "tresc": "Celem zastosowania wzorca Obserwator w tworzeniu aplikacji WEB jest",
    "odpowiedzi": [
      "informowanie obiektów o modyfikacji stanu innych obiektów",
      "monitorowanie interakcji użytkownika i wysyłanie wyjątków",
      "dostosowanie interfejsu użytkownika do różnych typów odbiorców",
      "zarządzanie funkcjami synchronicznymi w kodzie aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wzorzec Obserwator, znany również jako Observer, jest fundamentem programowania związanego z aplikacjami webowymi, szczególnie w kontekście architektury MVC (Model-View-Controller). Jego głównym celem jest umożliwienie obiektom (zwanym obserwatorami) subskrybowania zmian stanu innych obiektów (zwanych obserwowanymi). Kiedy stan obiektu obserwowanego ulega zmianie, wszystkie powiązane obiekty obserwujące są automatycznie powiadamiane o tej zmianie. Takie podejście jest szczególnie użyteczne w aplikacjach, gdzie interfejs użytkownika musi być dynamicznie aktualizowany w odpowiedzi na zmiany danych, na przykład w przypadku aplikacji do zarządzania danymi w czasie rzeczywistym. Przykładem może być aplikacja czatu, w której nowe wiadomości są automatycznie wyświetlane użytkownikom, gdy tylko są dodawane przez innych. Wzorzec ten jest również zgodny z zasadami SOLID, zwłaszcza z zasadą otwarte-zamknięte, umożliwiając rozwijanie aplikacji bez konieczności modyfikowania istniejących klas. W różnych technologiach webowych, takich jak JavaScript z użyciem frameworków takich jak React czy Angular, wzorzec Obserwator jest implementowany przez mechanizmy takie jak stany komponentów, co przyczynia się do lepszej organizacji kodu i zachowania jego czytelności."
  },
  {
    "id": "inf04-338",
    "kat": "testy",
    "tresc": "Wskaż rodzaj testów, które przeprowadza się podczas fazy tworzenia kodu źródłowego",
    "odpowiedzi": [
      "testy jednostkowe",
      "testy kompatybilności",
      "testy wydajnościowe",
      "testy wdrożeniowe"
    ],
    "poprawna": 0,
    "wyjasnienie": "Testy jednostkowe to, moim zdaniem, absolutny fundament solidnego programowania. Są to niewielkie, automatyczne testy, które programista pisze zwykle równolegle z kodem albo nawet przed nim, jeśli stosuje się TDD (Test-Driven Development). Chodzi o to, żeby każda najmniejsza część programu - funkcja, metoda czy klasa - była dokładnie sprawdzona, czy zachowuje się zgodnie z założeniami już na etapie pisania kodu. W praktyce wygląda to tak: piszesz sobie funkcję, która np. liczy VAT, i od razu piszesz kilka testów, które sprawdzają, czy dla różnych wartości zwraca ona poprawne wyniki. Gdy coś się zmieni w kodzie, testy jednostkowe pozwalają od razu wychwycić, że coś zepsułeś (albo, oby nie, ktoś inny). Standardy branżowe, jak np. ISTQB czy wytyczne IEEE 829, bardzo mocno podkreślają wagę testów jednostkowych - bez nich zarządzanie jakością oprogramowania jest po prostu niemożliwe na dłuższą metę. W praktyce nawet proste projekty szybko bez nich zamieniają się w chaos. Co ciekawe, dobrze napisane testy jednostkowe ułatwiają refaktoryzację, bo masz pewność, że po zmianach wszystko działa jak należy. W mojej opinii, jeśli ktoś naprawdę poważnie myśli o pracy w branży IT, powinien umieć pisać testy jednostkowe z marszu."
  },
  {
    "id": "inf04-339",
    "kat": "web",
    "tresc": "Który element HTML5 służy do wyświetlania zawartości video?",
    "odpowiedzi": [
      "<video>",
      "<film>",
      "<media>",
      "<play>"
    ],
    "poprawna": 0,
    "wyjasnienie": "Znacznik video w HTML5 służy do osadzania i odtwarzania materiałów wideo bezpośrednio na stronie, bez potrzeby dodatkowych wtyczek."
  },
  {
    "id": "inf04-340",
    "kat": "web",
    "tresc": "Jaki framework umożliwia tworzenie interaktywnych interfejsów użytkownika w języku TypeScript?",
    "odpowiedzi": [
      "Angular",
      "Django",
      "ASP.NET Core",
      "jQuery"
    ],
    "poprawna": 0,
    "wyjasnienie": "Angular to popularny framework oparty na TypeScript, który umożliwia tworzenie dynamicznych i rozbudowanych interfejsów użytkownika. Jest rozwijany przez Google i używany do budowy aplikacji typu Single Page Applications (SPA), które cechują się płynnością działania i interaktywnością. Angular oferuje bogaty ekosystem narzędzi wspierających programistów, takich jak Angular CLI, który pozwala na szybkie generowanie komponentów, serwisów i modułów. Wsparcie dla TypeScript oznacza, że Angular pozwala na wykorzystywanie typów, interfejsów oraz zaawansowanych narzędzi do refaktoryzacji kodu, co przekłada się na większą czytelność i bezpieczeństwo aplikacji. Dzięki modularnej architekturze Angular wspiera tworzenie aplikacji, które są łatwe w utrzymaniu i skalowaniu. Jego dwukierunkowe wiązanie danych (two-way data binding) oraz możliwość dynamicznej aktualizacji widoków czynią go jednym z liderów na rynku frameworków frontendowych."
  },
  {
    "id": "inf04-341",
    "kat": "testy",
    "tresc": "Co to jest Service Worker w kontekście Progressive Web Apps?",
    "odpowiedzi": [
      "Skrypt działający w tle przeglądarki, niezależnie od strony webowej",
      "Narzędzie do testowania wydajności aplikacji",
      "Usługa hostingowa dla aplikacji webowych",
      "Protokół komunikacji między przeglądarką a serwerem"
    ],
    "poprawna": 0,
    "wyjasnienie": "Service Worker to skrypt działający w tle przeglądarki, który umożliwia tworzenie bardziej zaawansowanych funkcji w aplikacjach webowych. Działa on niezależnie od głównego wątku, co oznacza, że może obsługiwać różne zadania, takie jak zarządzanie pamięcią podręczną, synchronizacja w tle czy obsługa powiadomień push. Dzięki temu, aplikacje webowe stają się bardziej responsywne i mogą działać offline, co jest kluczowe w kontekście Progressive Web Apps (PWA). Przykładem zastosowania Service Workera może być umożliwienie użytkownikowi przeglądania treści, gdy nie ma dostępu do Internetu, poprzez cachowanie zasobów na urządzeniu. Warto zaznaczyć, że Service Worker jest zgodny z wieloma przeglądarkami i stanowi istotny element w projektowaniu nowoczesnych aplikacji webowych, zgodnych z najlepszymi praktykami branżowymi, takimi jak responsywność i dostępność."
  },
  {
    "id": "inf04-342",
    "kat": "sql",
    "tresc": "Który aspekt projektu aplikacji jest kluczowy dla zabezpieczenia danych użytkowników?",
    "odpowiedzi": [
      "Zastosowanie zaawansowanych systemów ochrony",
      "Pominięcie testowania aplikacji w etapie produkcji",
      "Tworzenie prostych formularzy do rejestracji",
      "Koncentracja na wyglądzie interfejsu użytkownika"
    ],
    "poprawna": 0,
    "wyjasnienie": "Stosowanie zaawansowanych mechanizmów bezpieczeństwa jest kluczowe dla ochrony danych użytkowników w aplikacjach. Wdrożenie technologii takich jak szyfrowanie, autoryzacja dwuskładnikowa (2FA), firewalle oraz regularne testy penetracyjne pozwala na minimalizację ryzyka ataków i naruszeń danych. Mechanizmy te nie tylko zabezpieczają dane, ale również budują zaufanie użytkowników do aplikacji, co jest niezwykle istotne w branżach takich jak bankowość, medycyna czy e-commerce."
  },
  {
    "id": "inf04-343",
    "kat": "sql",
    "tresc": "Jakie znaczenie ma krajowa normalizacja dla produktów i usług?",
    "odpowiedzi": [
      "Gwarantuje lepszą zgodność oraz jakość",
      "Usuwa konieczność przeprowadzania kontroli jakości",
      "Restrukcjonuje innowacje technologiczne",
      "Ogranicza liczbę dostępnych towarów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Normalizacja krajowa to świetny sposób na to, żeby produkty i usługi były bardziej spójne i lepszej jakości. Kiedy mamy standardy, to producenci mogą robić rzeczy, które są zgodne z wymaganiami technicznymi. To z kolei sprawia, że konsumenci mogą bardziej ufać produktom, a ryzyko, że coś będzie wadliwe, spada. Dzięki normalizacji zwiększa się bezpieczeństwo, poprawia interoperacyjność, a to wszystko wspiera rozwój technologiczny. No i jest jeszcze to, że łatwiej jest wymieniać produkty między różnymi rynkami, co ma pozytywny wpływ na całą gospodarkę."
  },
  {
    "id": "inf04-344",
    "kat": "testy",
    "tresc": "Które narzędzie służy do automatyzacji procesu budowania aplikacji?",
    "odpowiedzi": [
      "Jenkins",
      "Postman",
      "Swagger",
      "Figma"
    ],
    "poprawna": 0,
    "wyjasnienie": "Jenkins to jeden z najpopularniejszych narzędzi do automatyzacji procesów budowania aplikacji, znany z integracji ciągłej (Continuous Integration, CI) oraz dostarczania ciągłego (Continuous Delivery, CD). Dzięki swojej elastycznej architekturze oraz bogatej bibliotece wtyczek, Jenkins umożliwia automatyzację wielu zadań związanych z budowaniem, testowaniem i wdrażaniem oprogramowania. W praktyce, z Jenkins można skonfigurować zadania, które uruchamiają skrypty budujące po każdej zmianie w kodzie źródłowym, co pozwala na szybkie wykrywanie błędów i zapewnienie jakości. Dobrą praktyką jest definiowanie pipeline'ów (pipelining), które integrują różne etapy, takie jak budowanie, testowanie i wdrożenie w jeden zautomatyzowany proces. Jenkins wspiera wiele języków programowania i środowisk, a także integruje się z narzędziami do zarządzania wersjami, co czyni go niezastąpionym narzędziem w procesie DevOps."
  },
  {
    "id": "inf04-345",
    "kat": "cpp",
    "tresc": "Który z wymienionych elementów może stanowić część menu w aplikacji desktopowej?",
    "odpowiedzi": [
      "MenuItem",
      "ScrollBar",
      "Canvas",
      "CheckBox"
    ],
    "poprawna": 0,
    "wyjasnienie": "MenuItem to podstawowy komponent, który stanowi część systemu menu w aplikacjach desktopowych. Jest to element, który pojawia się w rozwijanym menu i pozwala na wykonywanie określonych akcji, takich jak otwieranie plików, zapisywanie danych czy wywoływanie funkcji aplikacji. MenuItem jest szeroko stosowany w aplikacjach Windows w połączeniu z WPF i WinForms. Tworzenie strukturalnego menu, które ułatwia nawigację po aplikacji, jest kluczowe dla zapewnienia dobrej użyteczności i intuicyjności oprogramowania."
  },
  {
    "id": "inf04-346",
    "kat": "sieci",
    "tresc": "Co oznacza skrót CDN w kontekście aplikacji webowych?",
    "odpowiedzi": [
      "Content Delivery Network - sieć rozproszona geograficznie, służąca do dostarczania treści",
      "Cross Domain Navigation - metoda nawigacji między domenami w aplikacjach webowych",
      "Content Definition Notation - notacja do definiowania treści w aplikacjach",
      "Compressed Data Node - węzeł kompresji danych w architekturze mikrousług"
    ],
    "poprawna": 0,
    "wyjasnienie": "Skrót CDN oznacza Content Delivery Network, czyli sieć dostarczania treści. Jest to architektura rozproszona geograficznie, która umożliwia efektywne dostarczanie zasobów internetowych, takich jak obrazy, filmy, skrypty czy pliki CSS. CDN składa się z wielu serwerów, które są rozmieszczone w różnych lokalizacjach na całym świecie. Gdy użytkownik próbuje uzyskać dostęp do treści, zapytanie jest kierowane do najbliższego geograficznie serwera w sieci CDN, co znacząco przyspiesza czas ładowania strony oraz zmniejsza obciążenie głównego serwera. Przykłady popularnych usług CDN to Cloudflare, Amazon CloudFront czy Akamai. Zastosowanie CDN ma kluczowe znaczenie dla poprawy wydajności aplikacji webowych, szczególnie w kontekście globalnych użytkowników, gdzie opóźnienia w dostępie do treści mogą wpływać na doświadczenia użytkowników. Ponadto, wykorzystanie sieci CDN może wspierać również optymalizację SEO, ponieważ szybko ładujące się strony są preferowane przez wyszukiwarki. W branży e-commerce, efektywne korzystanie z CDN jest standardem, który pozwala na utrzymanie wysokiej dostępności i wydajności aplikacji, co jest niezbędne dla sukcesu online."
  },
  {
    "id": "inf04-347",
    "kat": "mobile",
    "tresc": "Przeprowadzając analizę kodu interfejsu graficznego napisanego w języku XAML, można zauważyć, że: <StackLayout Orientation=\"Vertical\">\n  <Label Text=\"Fotograf\" />\n  <Image Source=\"obraz.jpg\" Aspect=\"AspectFill\" />\n  <StackLayout Orientation=\"Horizontal\">\n    <Button Text=\"Like\" />\n    <Button Text=\"Share\" />\n  </StackLayout>\n  <Label Text=\"Fotka z moich wakacji\" />\n</StackLayout>",
    "odpowiedzi": [
      "przyciski są ustawione poziomo obok siebie",
      "elementy: tekst, obraz, przycisk Like, przycisk Share, tekst są ułożone jeden pod drugim",
      "tekst \"Fotograf\" znajduje się po prawej stronie obrazu",
      "obraz znajduje się po lewej stronie, a pozostałe elementy po prawej"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wewnętrzny StackLayout ma ustawioną orientację Horizontal, więc umieszczone w nim przyciski Like i Share są wyświetlane obok siebie w poziomie, a nie jeden pod drugim."
  },
  {
    "id": "inf04-348",
    "kat": "sql",
    "tresc": "Wykorzystanie typu DECIMAL w MySQL wymaga wcześniejszego określenia długości (liczby cyfr) przed oraz po przecinku. Jak należy to zapisać?",
    "odpowiedzi": [
      "zmiennoprzecinkowy",
      "logiczny",
      "stałoprzecinkowy",
      "łańcuchowy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Typ DECIMAL w języku MySQL jest używany do przechowywania liczb dziesiętnych z określoną precyzją. Przy definiowaniu tego typu danych wymagane jest określenie dwóch głównych parametrów: długości całkowitej liczby, czyli liczby cyfr przed przecinkiem, oraz długości części dziesiętnej, czyli liczby cyfr po przecinku. Taki zapis ma postać DECIMAL(M, D), gdzie M to maksymalna liczba cyfr, a D to liczba cyfr po przecinku. Przykład zastosowania to: DECIMAL(10, 2), co oznacza, że liczba może mieć maksymalnie 10 cyfr, z czego 2 cyfry będą po przecinku. Typ DECIMAL jest szczególnie przydatny w aplikacjach finansowych, gdzie precyzja obliczeń jest kluczowa, aby uniknąć błędów zaokrągleń, które mogą występować w przypadku typów zmiennoprzecinkowych. Standardy dotyczące typów danych w SQL, takie jak SQL:2008, również uznają znaczenie precyzyjnych reprezentacji liczbowych, co sprawia, że DECIMAL jest preferowany w wielu zastosowaniach. Warto dodać, że MySQL pozwala na elastyczność w definiowaniu długości, co umożliwia optymalne dostosowanie do specyficznych wymagań aplikacji."
  },
  {
    "id": "inf04-349",
    "kat": "oop",
    "tresc": "Jaką rolę pełni element statyczny w klasie?",
    "odpowiedzi": [
      "Zachowuje wspólną wartość dla wszystkich instancji tej klasy",
      "Pozwala na dynamiczne dodawanie nowych metod",
      "Automatycznie likwiduje obiekty klasy po zakończeniu działania programu",
      "Ogranicza dostęp do metod publicznych w klasie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Składnik statyczny klasy przechowuje wartości współdzielone przez wszystkie obiekty tej klasy. Jest to jedno z najbardziej efektywnych narzędzi w programowaniu obiektowym, pozwalające na ograniczenie zużycia pamięci oraz zapewnienie spójności danych. Główna rola składnika statycznego polega na utrzymaniu jednej kopii zmiennej lub metody, która jest dostępna niezależnie od liczby instancji klasy. To oznacza, że zmiana wartości składowej statycznej jest natychmiast widoczna dla wszystkich obiektów klasy. Przykładem jest licznik instancji klasy lub konfiguracja globalna aplikacji, gdzie statyczność pozwala na scentralizowanie danych i ich jednolite zarządzanie."
  },
  {
    "id": "inf04-350",
    "kat": "oop",
    "tresc": "Jakie jest główne zadanie kontrolera w architekturze MVC (Model-View-Controller)?",
    "odpowiedzi": [
      "Obsługa logiki biznesowej i przetwarzanie danych wejściowych od użytkownika",
      "Zarządzanie sesją użytkownika",
      "Prezentowanie danych użytkownikowi",
      "Przechowywanie danych aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "W architekturze MVC kontroler pełni kluczową rolę w procesie przetwarzania danych aplikacji. Jego głównym zadaniem jest obsługa logiki biznesowej oraz przetwarzanie danych, które pochodzą od użytkownika. Kontroler działa jako pośrednik pomiędzy modelem a widokiem, odbierając żądania użytkownika, przetwarzając je (często z wykorzystaniem logiki biznesowej) i decydując, które dane modelu powinny być przekazane do widoku. W praktyce oznacza to, że kontroler interpretuje dane wejściowe, modyfikuje stan modelu na ich podstawie, a następnie wybiera odpowiedni widok do wyświetlenia wyników użytkownikowi. Takie podejście pozwala na lepszą organizację kodu i oddzielenie logiki aplikacji od interfejsu użytkownika, co jest zgodne z dobrymi praktykami projektowania oprogramowania. Dzięki temu aplikacje są bardziej skalowalne i łatwiejsze w utrzymaniu."
  },
  {
    "id": "inf04-351",
    "kat": "cpp",
    "tresc": "W programie desktopowym stworzono rozwijaną listę oraz przypisano cztery funkcje do obsługi zdarzeń tej kontrolki. Jaki komunikat pojawi się po dokonaniu wyboru w tej liście?   W XAML (uproszczona wersja):",
    "odpowiedzi": [
      "Zdarzenie 1",
      "Zdarzenie 2",
      "Zdarzenie 4",
      "Zdarzenie 3"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybrałeś dokładnie to, co trzeba. W tej sytuacji kluczowe jest rozpoznanie, że zdarzenie SelectionChanged jest wywoływane zawsze wtedy, gdy użytkownik wybierze inną pozycję z ComboBoxa. I to właśnie do tego zdarzenia przypisana jest metoda Funkcja1, która wyświetla komunikat \"Zdarzenie 1\". Trochę to wygląda niepozornie, ale SelectionChanged to jeden z najczęściej obsługiwanych eventów w aplikacjach desktopowych opartych na WPF czy UWP - praktycznie zawsze reagujemy na wybór użytkownika w kontrolkach ComboBox, ListBox albo nawet ListView. Z mojego doświadczenia wynika, że początkujący programiści często mylą to zdarzenie z innymi, jak LostFocus, które odpala się, gdy kontrolka traci fokus, albo z DragEnter (zupełnie inny przypadek, bo dotyczy przeciągania danych). Warto pamiętać, że KeyDown reaguje dopiero na naciśnięcie klawisza, a nie na wybór myszką. Takie rozróżnienie jest codziennością przy tworzeniu bardziej zaawansowanych interfejsów użytkownika. Praktyczna wskazówka: jeśli chcesz reagować na wybór użytkownika i np. ładować dodatkowe dane czy weryfikować coś po stronie aplikacji, to SelectionChanged jest strzałem w dziesiątkę. Standardy branżowe sugerują nie przesadzać z obsługą zbyt wielu eventów jednocześnie dla tej samej kontrolki, bo to może prowadzić do konfliktów i dziwnych zachowań UI. Mocno polecam samemu poeksperymentować - otworzyć Visual Studio, zrobić prostą aplikację WPF, podpiąć te eventy i zobaczyć, które kiedy się odpalają. Dzięki temu dużo szybciej utrwala się ta wiedza niż z samej teorii.",
    "trescHtml": "W programie desktopowym stworzono rozwijaną listę oraz przypisano cztery funkcje do obsługi zdarzeń tej kontrolki. Jaki komunikat pojawi się po dokonaniu wyboru w tej liście? <br> W XAML (uproszczona wersja): <pre>&lt;ComboBox SelectionChanged=&quot;Funkcja1&quot; DragEnter=&quot;Funkcja2&quot;\n    LostFocus=&quot;Funkcja3&quot; KeyDown=&quot;Funkcja4&quot;&gt;\n&lt;/ComboBox&gt;\r</pre> W kodzie: <pre>private void Funkcja1(object sender, SelectionChangedEventArgs e)\n{\n    MessageBox.Show(&quot;Zdarzenie 1&quot;);\n}\nprivate void Funkcja2(object sender, DragEventArgs e)\n{\n    MessageBox.Show(&quot;Zdarzenie 2&quot;);\n}\nprivate void Funkcja3(object sender, RoutedEventArgs e)\n{\n    MessageBox.Show(&quot;Zdarzenie 3&quot;);\n}\nprivate void Funkcja4(object sender, KeyEventArgs e)\n{\n    MessageBox.Show(&quot;Zdarzenie 4&quot;);\n}\r</pre>"
  },
  {
    "id": "inf04-352",
    "kat": "algo",
    "tresc": "Który z wymienionych algorytmów działających na tablicy jednowymiarowej ma złożoność obliczeniową \\( O(n^2) \\)?",
    "odpowiedzi": [
      "Sortowanie bąbelkowe",
      "Wyszukiwanie metodą binarną",
      "Wyświetlenie elementów",
      "Sortowanie szybkie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Sortowanie bąbelkowe to taki klasyczny algorytm, który ma złożoność \\( O(n^2) \\). Chociaż jest dość prosty w zrozumieniu, to nie za bardzo sprawdza się w większych zbiorach danych. Działa tak, że porównuje sąsiadujące ze sobą elementy i zamienia je miejscami, jeśli są w złej kolejności. Trochę to czasochłonne, ale warto znać ten algorytm, bo pokazuje podstawy sortowania."
  },
  {
    "id": "inf04-353",
    "kat": "cpp",
    "tresc": "Jakie mogą być konsekwencje długotrwałego narażenia na hałas w pracy?",
    "odpowiedzi": [
      "Uszkodzenie słuchu i zmęczenie",
      "Wzrost efektywności pracy",
      "Choroby skórne",
      "Obniżenie ostrości wzroku"
    ],
    "poprawna": 0,
    "wyjasnienie": "Długotrwały hałas w miejscu pracy może prowadzić do poważnych konsekwencji zdrowotnych, takich jak uszkodzenie słuchu oraz przewlekłe zmęczenie. Stała ekspozycja na hałas o wysokim natężeniu może powodować stopniową utratę słuchu, szumy uszne, a także zwiększać poziom stresu i obniżać koncentrację. Zmęczenie wynikające z hałasu wpływa negatywnie na produktywność i samopoczucie pracowników, prowadząc do spadku efektywności oraz wzrostu ryzyka popełniania błędów. W celu ochrony przed hałasem zaleca się stosowanie środków ochrony indywidualnej, takich jak nauszniki lub zatyczki do uszu, a także instalowanie ekranów dźwiękochłonnych i ograniczenie źródeł hałasu w środowisku pracy."
  },
  {
    "id": "inf04-354",
    "kat": "cpp",
    "tresc": "Który z wymienionych typów stanowi przykład typu znakowego?",
    "odpowiedzi": [
      "char",
      "float",
      "boolean",
      "string"
    ],
    "poprawna": 0,
    "wyjasnienie": "Typ 'char' to przykład typu znakowego, który przechowuje pojedynczy znak (litera, cyfra, symbol). W językach takich jak C++, Java czy C, typ 'char' zajmuje jeden bajt pamięci i jest podstawą do obsługi operacji tekstowych oraz przetwarzania danych wejściowych. Typy znakowe są często wykorzystywane do manipulacji łańcuchami tekstowymi, przechowywania kodów ASCII i pracy z danymi wejściowymi. Znaki są podstawowym elementem budowy tekstów i mogą być łączone w tablice (ciągi znaków) lub przetwarzane indywidualnie."
  },
  {
    "id": "inf04-355",
    "kat": "web",
    "tresc": "Co oznacza operator '===' w JavaScript?",
    "odpowiedzi": [
      "Porównanie wartości i typów",
      "Przypisanie wartości",
      "Porównanie wartości",
      "Konkatenacja stringów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Operator '===' w JavaScript jest używany do porównania wartości oraz ich typów. To znaczy, że aby dwa elementy uznano za równe, muszą mieć zarówno tę samą wartość, jak i ten sam typ. Przykładowo, porównanie liczby 5 i stringa '5' zwróci false, ponieważ różnią się typem. Używanie '===' jest zalecane w dobrych praktykach programistycznych, ponieważ eliminuje niejednoznaczności związane z równością luźną (operator '=='), która może prowadzić do nieprzewidywalnych wyników. Na przykład, '5' == 5 zwróci true, co może być mylące. Dlatego w sytuacjach, gdzie zależy nam na ścisłym porównaniu, powinno się zawsze stosować '===' dla jasności kodu i uniknięcia błędów. W kontekście profesjonalnego programowania, korzystanie z '===' zapewnia lepszą kontrolę typów danych, co jest kluczowe w większych projektach, gdzie błędy typów mogą prowadzić do poważnych problemów z debugowaniem i utrzymywaniem kodu."
  },
  {
    "id": "inf04-356",
    "kat": "web",
    "tresc": "Jakie operacje na plikach można uznać za podstawowe?",
    "odpowiedzi": [
      "Otwieranie, zapisywanie, odczytywanie, zamykanie",
      "Jedynie otwieranie oraz zamykanie plików",
      "Zmiana rozszerzenia plików podczas działania programu",
      "Usuwanie oraz tworzenie nowych plików"
    ],
    "poprawna": 0,
    "wyjasnienie": "Podstawowe operacje na plikach obejmują otwieranie, zapisywanie, odczytywanie i zamykanie. Te cztery operacje są fundamentem zarządzania plikami w programowaniu i pozwalają na efektywne przechowywanie oraz przetwarzanie danych. Otwarcie pliku umożliwia dostęp do jego zawartości, zapis pozwala na modyfikację lub tworzenie nowych plików, odczyt umożliwia pobieranie danych, a zamknięcie pliku zapewnia integralność danych i zwalnia zasoby systemowe. W wielu językach, takich jak C++, Java czy Python, operacje te są realizowane za pomocą dedykowanych funkcji i klas, co ułatwia ich implementację w kodzie."
  },
  {
    "id": "inf04-357",
    "kat": "oop",
    "tresc": "Jaki modyfikator umożliwia dostęp do elementu klasy z każdego miejsca w kodzie?",
    "odpowiedzi": [
      "Public",
      "Private",
      "Protected",
      "Static"
    ],
    "poprawna": 0,
    "wyjasnienie": "Modyfikator 'Public' umożliwia dostęp do składowych klasy z dowolnego miejsca w programie, zarówno w ramach tej samej klasy, jak i poza nią. To najbardziej otwarty modyfikator dostępu, który pozwala na tworzenie interfejsów API, umożliwiających korzystanie z publicznych metod i właściwości przez inne klasy oraz moduły. W praktyce oznacza to, że publiczne metody są widoczne globalnie, co pozwala na ich wywoływanie bez ograniczeń. Jest to przydatne w przypadkach, gdy dana funkcjonalność musi być dostępna w różnych częściach programu lub aplikacji."
  },
  {
    "id": "inf04-358",
    "kat": "algo",
    "tresc": "Do stworzenia zbioru danych potrzebnego do uruchomienia algorytmu sortowania bąbelkowego tablicy, wymagane są przynajmniej następujące typy:",
    "odpowiedzi": [
      "jeden tablicowy, dwa liczbowe do nadzorowania pętli, jeden do zamiany miejscami elementów",
      "dwa tablicowe, jeden liczbowy do nadzorowania pętli",
      "jeden tablicowy, jeden liczbowy do nadzorowania pętli, dwa do zamiany miejscami elementów",
      "dwa tablicowe, dwa do zamiany miejscami elementów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Sortowanie bąbelkowe to jeden z tych algorytmów, które wydają się proste, ale wymagają solidnego zrozumienia działania pętli i pracy z tablicami. W praktyce, aby prawidłowo zaimplementować bubble sort, zawsze korzysta się z jednej tablicy (w której przechowywane są elementy do posortowania), dwóch liczbowych zmiennych sterujących (dla dwóch zagnieżdżonych pętli for lub while, bo każda z nich odpowiada za przechodzenie przez elementy), a także jednej dodatkowej zmiennej tymczasowej do zamiany miejscami dwóch elementów. To właśnie te cztery składniki są absolutnym minimum, żeby kod był czytelny i zgodny z zasadami dobrej praktyki. Z mojego doświadczenia, rezygnacja z jednej z nich prowadzi do niepotrzebnego kombinowania, a czasem nawet do dziwnych błędów. Warto wiedzieć, że takie podejście dobrze wpisuje się w wymagania większości języków programowania - czy to C, Java, czy Python - i sprawdza się zarówno przy nauce, jak i w praktycznych zadaniach rekrutacyjnych. Pozostawienie logiki zamiany elementów w osobnej zmiennej tymczasowej to nie tylko kwestia czytelności; to też sposób na unikanie utraty danych podczas zamiany. Co ciekawe, niektórzy próbują czasami zamieniać bez zmiennej tymczasowej, używając operacji XOR, ale w praktyce to przerost formy nad treścią i raczej niezalecane w standardzie branżowym. Dobrze jest wiedzieć, że to podejście, które tu wybrałeś, stanowi niejako wzorzec dla wszystkich początkujących programistów i jest akceptowane na egzaminach czy rozmowach technicznych."
  },
  {
    "id": "inf04-359",
    "kat": "cpp",
    "tresc": "Przykład wywołania funkcji zamien w języku C++ może wyglądać w następujący sposób:",
    "odpowiedzi": [
      "zamien(&a, &b); // a, b - zmienne całkowite",
      "zamien(*a, *b); // a, b - zmienne całkowite",
      "zamien(m, n); // m, n - zmienne całkowite",
      "zamien(12, 34)"
    ],
    "poprawna": 0,
    "wyjasnienie": "W tym przypadku wywołanie zamien(&a, &b); jest prawidłowe, bo funkcja zamien oczekuje wskaźników do zmiennych całkowitych, nie samych wartości tych zmiennych ani ich referencji. Przekazując adresy przez &a i &b, pozwalamy funkcji modyfikować oryginalne zmienne, a nie ich kopie. To jest fundament operacji wskaźnikowych w C++. Takie podejście umożliwia tzw. przekazywanie przez adres, które jest wykorzystywane wszędzie tam, gdzie trzeba w funkcji podmienić faktyczną zawartość zmiennej, a nie tylko jej kopię. W praktyce, na przykład podczas sortowania tablic czy zamiany miejscami dwóch wartości, korzysta się właśnie z takiego mechanizmu. Przekazywanie wskaźników jest bardzo uniwersalne - pozwala nie tylko zmieniać wartości, ale też np. przekazywać duże struktury bez kopiowania całej ich zawartości, co przyspiesza program i zmniejsza zużycie pamięci. Moim zdaniem warto też zauważyć, że użycie wskaźników jest jednym z filarów programowania na niskim poziomie w C i C++. Wielu początkujących programistów boi się wskaźników (nie wiem czemu, chyba przez te wszystkie historie o błędach i segfaultach), ale jak się już zrozumie, dlaczego i jak przekazywać adresy zmiennych, to potem dużo łatwiej korzystać z bardziej zaawansowanych mechanizmów np. dynamicznej alokacji pamięci czy tablic wskaźników. Standard C++ wręcz zaleca, by wszędzie tam, gdzie funkcja ma zmienić przekazane wartości, używać wskaźników lub referencji. W tym przypadku wskaźniki są idealne, bo dokładnie tego wymaga deklaracja funkcji. Dobrze jest też znać różnicę między przekazywaniem przez wartość, wskaźnik i referencję, bo to pozwala świadomie projektować interfejsy funkcji.",
    "trescHtml": "Przykład wywołania funkcji zamien w języku C++ może wyglądać w następujący sposób: <pre>void zamien(int *a, int *b) {\n    int tmp;\n    tmp = *a;\n    *a = *b;\n    *b = tmp;\n}</pre>"
  },
  {
    "id": "inf04-360",
    "kat": "oop",
    "tresc": "Które narzędzie służy do tworzenia makiet interfejsu użytkownika (UI mockups)?",
    "odpowiedzi": [
      "Figma",
      "Postman",
      "Jenkins",
      "Webpack"
    ],
    "poprawna": 0,
    "wyjasnienie": "Figma to narzędzie służące do tworzenia makiet interfejsu użytkownika, które jest szczególnie cenione za swoje możliwości współpracy w czasie rzeczywistym. Dzięki Figma zespoły projektowe mogą jednocześnie edytować te same projekty, co znacząco przyspiesza proces twórczy i pozwala na bieżąco wprowadzać zmiany na podstawie uwag członków zespołu. Narzędzie oferuje bogaty zestaw funkcji, takich jak wektoryzacja, prototypowanie czy zintegrowana biblioteka komponentów, co sprawia, że projektanci mogą szybko i efektywnie tworzyć interfejsy, które są zarówno estetyczne, jak i funkcjonalne. Praktyczne zastosowanie Figma obejmuje współpracę z deweloperami przy tworzeniu responsywnych aplikacji oraz możliwość dostosowywania makiet do różnych rozmiarów ekranów. Standardy branżowe, takie jak użycie siatek i systemów modułowych, można łatwo zaimplementować w Figma, co dodatkowo zwiększa jego użyteczność. Dzięki temu narzędziu, zespoły mogą tworzyć nie tylko statyczne makiety, ale także interaktywne prototypy, co jest niezbędne w procesie testowania UX."
  },
  {
    "id": "inf04-361",
    "kat": "sql",
    "tresc": "Wskaź kod, który spowoduje wyświetlenie okna dialogowego przedstawionego na ilustracji. Dla uproszczenia kodu, zrezygnowano z atrybutów znaczników",
    "odpowiedzi": [
      "kod 2",
      "kod 4",
      "kod 3",
      "kod 1"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź, którą wybrałeś, to kod 2, i nie ma co do tego wątpliwości. Dobrze, że zauważyłeś wszystkie elementy, które były w oknie dialogowym. W tym kodzie masz TextBox na górze, który pozwala na wpisanie tekstu. Dwa CheckBoxy po lewej stronie to te typowe pola wyboru, które też były widoczne. Po prawej stronie masz trzy RadioButtony, które tworzą grupę przycisków - to jest właśnie to, co powinno być. Na dole widoczny jest przycisk Button z napisem Test, co też jest zgodne z obrazkiem. Takie rozmieszczenie to klucz do stworzenia dobrego interfejsu. Wiesz, w praktyce w wielu aplikacjach używa się właśnie tych elementów do prostych formularzy. Jeżeli rozumiesz, jak te komponenty działają i jak je ze sobą łączyć, to naprawdę dobrze ci to pójdzie w przyszłości w tworzeniu ładnych i funkcjonalnych interfejsów.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53871.jpg"
    }
  },
  {
    "id": "inf04-362",
    "kat": "testy",
    "tresc": "Jakie kroki należy podjąć po wykryciu błędu w kodzie podczas testowania?",
    "odpowiedzi": [
      "Naprawić błąd i przeprowadzić ponowne testy aplikacji",
      "Zgłosić błąd użytkownikowi końcowemu",
      "Usunąć moduł, który zawiera błąd",
      "Pominąć błąd, jeżeli aplikacja funkcjonuje poprawnie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Po znalezieniu błędu w kodzie podczas testowania kluczowym krokiem jest poprawienie błędu i ponowne przetestowanie aplikacji. Taki cykl iteracyjny pozwala na eliminację błędów i zapewnienie, że aplikacja działa zgodnie z oczekiwaniami. Testowanie po każdej poprawce jest niezbędne, aby upewnić się, że wprowadzone zmiany nie wpłynęły negatywnie na inne części aplikacji. Taka praktyka jest integralną częścią Continuous Integration (CI) i Continuous Deployment (CD), które zakładają częste wdrażanie i testowanie kodu. Poprawienie błędów na wczesnym etapie rozwoju minimalizuje koszty i czas potrzebny na naprawę błędów w fazie produkcyjnej, co przyczynia się do stabilności i wysokiej jakości końcowego produktu."
  },
  {
    "id": "inf04-363",
    "kat": "web",
    "tresc": "Który z wymienionych elementów jest fundamentalny w architekturze klient-serwer?",
    "odpowiedzi": [
      "Scentralizowane przechowywanie danych",
      "Wyłącznie komunikacja synchroniczna",
      "Zdalne wykonywanie aplikacji na urządzeniu klienta",
      "Brak podziału na funkcje klienta i serwera"
    ],
    "poprawna": 0,
    "wyjasnienie": "Scentralizowane przechowywanie danych to podstawowy element architektury klient-serwer. W takim modelu dane przechowywane są na serwerze, a klient uzyskuje do nich dostęp na żądanie. Dzięki temu możliwa jest efektywna synchronizacja danych oraz ich ochrona przed nieautoryzowanym dostępem. Architektura klient-serwer jest skalowalna i umożliwia obsługę wielu klientów jednocześnie, co czyni ją fundamentem dla większości nowoczesnych aplikacji webowych i mobilnych."
  },
  {
    "id": "inf04-364",
    "kat": "algo",
    "tresc": "Który z podanych algorytmów można zrealizować zarówno w sposób iteracyjny, jak i rekurencyjny?",
    "odpowiedzi": [
      "Algorytm wyszukiwania binarnego",
      "Algorytm generowania liczb losowych",
      "Algorytm sortowania bąbelkowego",
      "Algorytm mapowania kluczy w tablicach asocjacyjnych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Algorytm wyszukiwania binarnego może być zaimplementowany zarówno iteracyjnie, jak i rekurencyjnie. Wyszukiwanie binarne polega na podzieleniu przeszukiwanej tablicy na dwie części i porównaniu elementu środkowego z wartością, której szukamy. Jeśli element nie zostanie znaleziony, algorytm przeszukuje jedną z połówek tablicy. Rekurencyjna wersja tego algorytmu jest często bardziej elegancka i prostsza w implementacji, natomiast iteracyjna bywa bardziej wydajna pod względem zużycia pamięci."
  },
  {
    "id": "inf04-365",
    "kat": "web",
    "tresc": "Która z niżej wymienionych pozycji jest ekwiwalentem biblioteki jQuery?",
    "odpowiedzi": [
      "Lodash",
      "Bootstrap",
      "TypeScript",
      "Express.js"
    ],
    "poprawna": 0,
    "wyjasnienie": "Lodash to popularna biblioteka JavaScript, która dostarcza gotowe funkcje umożliwiające manipulację tablicami, obiektami oraz danymi. Lodash upraszcza wiele złożonych operacji, takich jak filtrowanie, mapowanie, sortowanie i grupowanie danych. Dzięki Lodash programiści mogą efektywnie zarządzać złożonymi strukturami danych, co prowadzi do zwiększenia czytelności i efektywności kodu. Biblioteka jest szeroko stosowana w aplikacjach frontendowych i backendowych, a jej funkcje są zoptymalizowane pod kątem wydajności, co czyni ją nieocenionym narzędziem w dużych projektach. Lodash często bywa porównywany do jQuery, jednak jego głównym celem jest manipulacja danymi, a nie elementami DOM. Dzięki swojej wszechstronności Lodash znajduje zastosowanie w niemal każdym projekcie JavaScript, zarówno w prostych aplikacjach webowych, jak i dużych projektach korporacyjnych."
  },
  {
    "id": "inf04-366",
    "kat": "web",
    "tresc": "Która metoda tablicy w JavaScript dodaje nowy element na końcu tablicy?",
    "odpowiedzi": [
      "push()",
      "pop()",
      "unshift()",
      "shift()"
    ],
    "poprawna": 0,
    "wyjasnienie": "Metoda push() w JavaScript jest kluczowym narzędziem do dodawania nowych elementów na końcu tablicy. Jest to technika powszechnie stosowana w programowaniu, która pozwala na dynamiczne zarządzanie danymi w aplikacjach. Stosując push(), zyskujemy możliwość zwiększania rozmiaru tablicy w locie, co jest szczególnie przydatne w przypadku pracy z danymi, które mogą się zmieniać lub być nieprzewidywalne. Na przykład, jeśli mamy tablicę przechowującą listę zakupów, możemy dodać nowy przedmiot za pomocą metody push: `zakupy.push('jogurt');`. Warto również zauważyć, że metoda ta zwraca nową długość tablicy po dodaniu elementu, co może być użyteczne w kontekście dalszego przetwarzania lub sprawdzania zawartości tablicy. Zastosowanie tej metody jest zgodne z zasadami dobrego programowania w JavaScript, które zaleca efektywne gospodarowanie pamięcią i elastyczne zarządzanie strukturami danych."
  },
  {
    "id": "inf04-367",
    "kat": "cpp",
    "tresc": "Jaką cechę powinien posiadać dobry negocjator?",
    "odpowiedzi": [
      "spokój",
      "myślenie tylko o sobie",
      "brak pewności",
      "przechwalanie się"
    ],
    "poprawna": 0,
    "wyjasnienie": "Cechą dobrego negocjatora jest opanowanie, które odgrywa kluczową rolę w procesie negocjacji. Osoba potrafiąca zachować spokój w trudnych sytuacjach może lepiej ocenić sytuację, zrozumieć potrzeby drugiej strony oraz zidentyfikować potencjalne punkty konfliktu. Opanowanie pozwala na skuteczne zarządzanie emocjami, co jest niezbędne w celu osiągnięcia korzystnych rezultatów. Przykładem może być sytuacja, w której negocjator musi zmierzyć się z agresywnym przeciwnikiem; zachowanie zimnej krwi pozwala na analizę sytuacji bez emocjonalnych impulsów. Ponadto, opanowanie wpływa na postrzeganie osoby negocjującej przez innych, budując zaufanie i respekt. W kontekście standardów negocjacyjnych, takich jak BATNA (Best Alternative to a Negotiated Agreement), opanowanie umożliwia lepsze podejmowanie decyzji w trudnych sytuacjach. Dlatego umiejętność zachowania spokoju jest fundamentem skutecznych negocjacji."
  },
  {
    "id": "inf04-368",
    "kat": "cpp",
    "tresc": "Pętla przedstawiona w zadaniu działa na zmiennej typu string o nazwie ciag. Jej celem jest:",
    "odpowiedzi": [
      "Zamienić w ciągu małe litery na wielkie.",
      "Od każdego znaku w ciągu, który nie jest równy 0, odjąć kod 32.",
      "Zamienić w ciągu wielkie litery na małe.",
      "Od każdego znaku w ciągu odjąć kod 32."
    ],
    "poprawna": 0,
    "wyjasnienie": "Warunek sprawdza, czy kod znaku mieści się w zakresie liter małych, a jeśli tak, odejmuje od niego 32, co w kodzie ASCII zamienia małą literę na jej wielki odpowiednik, więc pętla zamienia w całym ciągu małe litery na wielkie.",
    "trescHtml": "Pętla przedstawiona w zadaniu działa na zmiennej typu string o nazwie ciag. Jej celem jest:<br><br><pre>int i = 0;\nwhile (ciag[i] != 0)  {\n    if (ciag[i] &gt; 96 &amp;&amp; ciag[i] &lt; 123)  {\n        ciag[i] = (ciag[i] - 32);\n    }\n    i++;\n}</pre>"
  },
  {
    "id": "inf04-369",
    "kat": "testy",
    "tresc": "Jakie z wymienionych działań jest fundamentalne w modelu kaskadowym?",
    "odpowiedzi": [
      "Zakończenie jednej fazy przed rozpoczęciem następnej",
      "Przeprowadzanie testów systemu po zakończeniu każdej fazy",
      "Równoległe prowadzenie wielu etapów projektu",
      "Iteracyjne wprowadzanie modyfikacji na każdym poziomie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kończenie jednej fazy przed rozpoczęciem kolejnej to kluczowa cecha modelu kaskadowego (Waterfall). W tym podejściu projekt jest realizowany etapami - analiza, projektowanie, implementacja, testowanie i wdrożenie - bez możliwości powrotu do poprzednich faz. Dzięki temu model Waterfall jest przejrzysty i łatwy do zarządzania, szczególnie w projektach o stabilnych wymaganiach. Jednak jego ograniczeniem jest brak elastyczności, co może prowadzić do problemów, jeśli wymagania zmienią się w trakcie trwania projektu."
  },
  {
    "id": "inf04-370",
    "kat": "testy",
    "tresc": "Co to jest Redux?",
    "odpowiedzi": [
      "Biblioteka do zarządzania stanem aplikacji w JavaScript",
      "Narzędzie do optymalizacji wydajności aplikacji React",
      "Framework do tworzenia aplikacji mobilnych",
      "System kontroli wersji dla projektów JavaScript"
    ],
    "poprawna": 0,
    "wyjasnienie": "Redux to biblioteka służąca do zarządzania stanem aplikacji w JavaScript, a szczególnie popularna w kontekście aplikacji opartych na bibliotece React. Umożliwia centralizację stanu, co sprawia, że zarządzanie nim staje się bardziej przewidywalne i łatwiejsze w utrzymaniu. W koncepcji Redux stan aplikacji jest przechowywany w jednym, niezmiennym obiekcie, co pozwala na ścisłe kontrolowanie jego zmian poprzez wysyłanie akcji. Użytkownicy mogą dzięki temu łatwo śledzić, co się dzieje w aplikacji. Przykładem zastosowania może być aplikacja do zarządzania zadaniami, w której użytkownik może dodawać, edytować lub usuwać zadania. Dzięki Redux, wszystkie zmiany w stanie są rejestrowane, a ich historia może być używana do debugowania czy implementacji funkcji cofania zmian. Dobrą praktyką w pracy z Redux jest stosowanie middleware, takiego jak redux-thunk, co pozwala na obsługę asynchronicznych akcji, a także wykorzystanie narzędzi jak Redux DevTools, które wspierają developerów w monitorowaniu stanu aplikacji."
  },
  {
    "id": "inf04-371",
    "kat": "mobile",
    "tresc": "Programista aplikacji mobilnych chce przekwalifikować się na pracownika Full-Stack Developer. Wskaż kurs, który powinien wybrać, aby było to możliwe",
    "odpowiedzi": [
      "Complete JavaScript React, SQL, Node.js Cource",
      "Ultimate C# Serier from Beginner to Advanced",
      "Raster and Vector Graphics with Adobe",
      "Mastering Cross-platform Developping"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybór kursu \"Complete JavaScript React, SQL, Node.js Course\" to zdecydowanie najbardziej logiczna opcja, jeśli ktoś myśli poważnie o przejściu na ścieżkę Full-Stack Developera. Full-stack to bardzo specyficzne pojęcie - chodzi tu o umiejętność poruszania się zarówno po stronie front-endu (czyli tego, co widzi użytkownik), jak i back-endu (czyli serwera, bazy danych, logiki biznesowej). Ten kurs obejmuje JavaScript, który jest teraz królem w świecie web developmentu - daje ogromne możliwości i na froncie (np. React), i na backendzie (Node.js). Do tego dochodzi SQL, czyli język zapytań do baz danych, bez którego ciężko sobie wyobrazić jakąkolwiek aplikację z prawdziwego zdarzenia. Przerobienie takiego kursu zapewnia znajomość pełnego cyklu tworzenia aplikacji webowych: od interfejsu użytkownika, przez komunikację z API, aż po operacje na bazach danych. W praktyce, firmy szukające full-stacków oczekują właśnie takiego wachlarza umiejętności, bo to pozwala tworzyć całe systemy praktycznie w pojedynkę lub w małych zespołach. Z mojego doświadczenia, nawet podstawowa znajomość Reacta i Node.js otwiera drzwi do wielu ofert pracy i własnych projektów, bo można szybko stworzyć MVP i sprawnie wdrażać nowe funkcjonalności. Warto też dodać, że technologie te mają świetną dokumentację i aktywne społeczności, gdzie można znaleźć wsparcie i praktyczne porady. Według mnie, to najlepszy kierunek na rynku dla kogoś, kto zna już programowanie mobilne i chce się rozwinąć na pełen stos webowy, bo można wykorzystać wiele dotychczasowych umiejętności, a jednocześnie nauczyć się rzeczy praktycznie wykorzystywanych na co dzień w nowoczesnych firmach IT."
  },
  {
    "id": "inf04-372",
    "kat": "cpp",
    "tresc": "W klasie pracownik zdefiniowano następujące metody:",
    "odpowiedzi": [
      "~pracownik",
      "wypisz",
      "operator==",
      "pracownik"
    ],
    "poprawna": 0,
    "wyjasnienie": "Destruktor to specjalna metoda w języku C++ oznaczona tyldą przed nazwą klasy która jest wywoływana automatycznie w momencie usuwania obiektu danego typu z pamięci. Dlatego dodanie elementu diagnostycznego cout<<Obiekt został usunięty; jest najbardziej sensowne w destruktorze ponieważ pozwala na śledzenie momentu w którym obiekt przestaje istnieć. Takie podejście jest zgodne z dobrymi praktykami programistycznymi ponieważ pomaga w debugowaniu i zarządzaniu zasobami w programie. Warto zauważyć że destruktory są kluczowe w kontekście zarządzania pamięcią szczególnie gdy klasa dynamicznie alokuje zasoby. Wówczas destruktor powinien zawierać kod zwalniający te zasoby aby uniknąć wycieków pamięci. Dodawanie diagnostycznych komunikatów może pomóc programistom w identyfikacji potencjalnych błędów związanych z zarządzaniem cyklem życia obiektów i poprawić ogólną stabilność i czytelność kodu. Praktyka ta jest szczególnie ważna w dużych projektach gdzie ręczne śledzenie wszystkich obiektów byłoby trudne i czasochłonne. Warto stosować taką diagnostykę w połączeniu z nowoczesnymi narzędziami do profilowania i analizy pamięci co zwiększa efektywność procesu programistycznego.",
    "trescHtml": "W klasie pracownik zdefiniowano następujące metody: <pre>\npracownik()   { ... }\nstatic void wypisz()   { ... }\nint operator== (const pracownik &amp;prac) { ... }\n~pracownik()   { ... }\r</pre> Która z nich jest odpowiednia do dodania elementu diagnostycznego o treści: <pre>\ncout &lt;&lt; &quot;Obiekt został usunięty&quot;;\r</pre>",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53854.jpg"
    }
  },
  {
    "id": "inf04-373",
    "kat": "oop",
    "tresc": "Jaki jest kluczowy zamysł wzorca \"Kompozyt\" (Composite)?",
    "odpowiedzi": [
      "Umożliwienie klientom obsługi obiektów oraz ich zbiorów w spójny sposób",
      "Określenie interfejsu komunikacji pomiędzy składnikami systemu",
      "Stworzenie jednej klasy do zarządzania wieloma obiektami tego samego rodzaju",
      "Danie możliwości dynamicznej zmiany zachowania obiektu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wzorzec Kompozyt (Composite) pozwala na obsługę zarówno pojedynczych obiektów, jak i ich grup w jednolity sposób. Jest to szczególnie przydatne w przypadku hierarchicznych struktur danych, takich jak drzewa. Dzięki temu klienci mogą traktować pojedynczy element i grupę elementów identycznie, co upraszcza kod i eliminuje potrzebę pisania oddzielnych metod dla różnych poziomów hierarchii. Composite często znajduje zastosowanie w systemach GUI (graficzne interfejsy użytkownika), gdzie komponenty interfejsu (np. przyciski, panele, okna) mogą być organizowane w zagnieżdżone struktury."
  },
  {
    "id": "inf04-374",
    "kat": "web",
    "tresc": "Co to jest WebSocket?",
    "odpowiedzi": [
      "Protokół komunikacyjny zapewniający komunikację dwukierunkową przez pojedyncze połączenie TCP",
      "Narzędzie do testowania aplikacji webowych",
      "Standard zapisu danych w formacie binarnym",
      "Biblioteka JavaScript do tworzenia dynamicznych formularzy"
    ],
    "poprawna": 0,
    "wyjasnienie": "WebSocket to protokół komunikacyjny, który umożliwia dwukierunkową, interaktywną komunikację między klientem a serwerem przez pojedyncze połączenie TCP. Dzięki WebSocket możliwe jest przesyłanie danych w czasie rzeczywistym, co jest szczególnie istotne w aplikacjach wymagających natychmiastowej wymiany informacji, takich jak czaty, gry online czy aplikacje do monitorowania. W przeciwieństwie do tradycyjnych protokołów HTTP, które wymagają wielokrotnych połączeń dla każdej interakcji, WebSocket utrzymuje stałe połączenie, co minimalizuje opóźnienia oraz obciążenie serwera. Technologia ta opiera się na standardach IETF, a także jest szeroko wspierana przez większość nowoczesnych przeglądarek, co czyni ją idealnym rozwiązaniem dla aplikacji webowych. Dobrą praktyką jest również obsługa protokołu HTTPS, co zapewnia bezpieczeństwo wymiany danych. Przykładem zastosowania WebSocket jest aplikacja finansowa, w której użytkownicy muszą na bieżąco śledzić zmiany cen akcji."
  },
  {
    "id": "inf04-375",
    "kat": "oop",
    "tresc": "Zalecenia standardu WCAG 2.0 dotyczące percepcji koncentrują się na",
    "odpowiedzi": [
      "prezentacji elementów interfejsu użytkownika",
      "zapewnieniu odpowiedniej ilości czasu na przeczytanie i zrozumienie treści",
      "umożliwieniu interakcji między komponentami użytkownika za pomocą klawiatury",
      "zrozumieniu i wiarygodności prezentowanych treści na stronie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Rekomendacje standardu WCAG 2.0 dotyczące percepcji koncentrują się na tym, jak użytkownicy postrzegają i interpretują treści na stronach internetowych, co obejmuje również komponenty interfejsu użytkownika. Standardy te nakładają obowiązek projektowania elementów interaktywnych w sposób, który umożliwia ich łatwe identyfikowanie i zrozumienie przez wszystkich użytkowników, w tym osoby z niepełnosprawnościami. Przykłady obejmują odpowiednie etykietowanie przycisków, stosowanie kontrastujących kolorów oraz zapewnienie wyraźnych granic dla interaktywnych elementów. Komponenty takie jak formularze, menu nawigacyjne czy przyciski akcji muszą być intuicyjnie zrozumiałe i łatwe w obsłudze. Odniesienia do standardów WCAG 2.0, szczególnie do wytycznych związanych z percepcją, podkreślają znaczenie dostosowania treści do różnych percepcyjnych sposobów odbioru, co jest kluczowe dla zapewnienia dostępności. Właściwe zastosowanie tych zasad sprzyja lepszej użyteczności, co przekłada się na pozytywne doświadczenia użytkowników."
  },
  {
    "id": "inf04-376",
    "kat": "web",
    "tresc": "Co zostanie wyświetlone po wykonaniu poniższego kodu JavaScript? const promise = new Promise((resolve, reject) => {setTimeout(() => {resolve('success');\n  },1000);\n});promise\n  .then(res => {console.log(res);return 'first then';\n  })\n  .then(res => {console.log(res);\n  });",
    "odpowiedzi": [
      "success, first then",
      "success",
      "first then, success",
      "first then"
    ],
    "poprawna": 0,
    "wyjasnienie": "Po upływie sekundy obietnica zostaje spełniona wartością success, którą wypisuje pierwszy then, a zwrócony przez niego napis first then trafia do kolejnego then i zostaje wypisany jako drugi komunikat."
  },
  {
    "id": "inf04-377",
    "kat": "bhp",
    "tresc": "Początkowym celem środowisk IDE takich jak: lntellij IDEA, Eclipse, NetBeans jest programowanie w języku",
    "odpowiedzi": [
      "Java",
      "C++",
      "Python",
      "C#"
    ],
    "poprawna": 0,
    "wyjasnienie": "Środowiska IDE, takie jak IntelliJ IDEA, Eclipse oraz NetBeans, zostały zaprojektowane z myślą o programowaniu w języku Java, który jest jednym z najpopularniejszych języków programowania na świecie. Te zintegrowane środowiska deweloperskie oferują szereg narzędzi i funkcji, które znacznie ułatwiają proces tworzenia aplikacji w Java. Przykładowo, IntelliJ IDEA, stworzony przez firmę JetBrains, dostarcza wsparcie dla automatycznego uzupełniania kodu, refaktoryzacji oraz analizy statycznej, co przyspiesza cykl rozwoju oprogramowania. Eclipse, będący otwartym oprogramowaniem, umożliwia rozszerzanie swoich funkcji poprzez wtyczki, co czyni go elastycznym narzędziem dla programistów. NetBeans, z kolei, zapewnia łatwe w użyciu interfejsy oraz wsparcie dla wielu technologii związanych z Java, takich jak JavaFX czy Java EE, co czyni go idealnym wyborem dla rozwoju aplikacji webowych i desktopowych. Zgodnie z przyjętymi standardami w branży, Java jest językiem obiektowym, który charakteryzuje się wysoką przenośnością oraz bezpieczeństwem, co czyni go atrakcyjnym wyborem dla wielu projektów komercyjnych oraz edukacyjnych."
  },
  {
    "id": "inf04-378",
    "kat": "algo",
    "tresc": "Jakie wartości jest w stanie przechować zmienna o typie logicznym?",
    "odpowiedzi": [
      "Jedną z dwóch opcji: true lub false",
      "Wartość w reprezentacji binarnej",
      "Dowolną liczbę rzeczywistą",
      "Tylko ciąg znaków"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zmienna typu logicznego (boolean) może przechowywać jedną z dwóch wartości: 'true' lub 'false'. Są to podstawowe wartości wykorzystywane w operacjach warunkowych i pętlach, które decydują o przepływie sterowania w programach. Wartości logiczne są kluczowe w konstrukcjach takich jak 'if-else', pętlach 'while' oraz w porównaniach. W wielu językach programowania 'true' jest równoznaczne z 1, a 'false' z 0, co pozwala na łatwą integrację z typami całkowitymi. Typ boolean jest niezbędny w programowaniu, umożliwiając implementację decyzji, walidacji danych i automatyzacji procesów."
  },
  {
    "id": "inf04-379",
    "kat": "web",
    "tresc": "Jakie jest zastosowanie metody fetch() w JavaScript?",
    "odpowiedzi": [
      "Pobieranie zasobów z sieci asynchronicznie",
      "Manipulacja elementami DOM",
      "Filtrowanie elementów tablicy",
      "Sortowanie kolekcji obiektów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Metoda fetch() w JavaScript jest kluczowym narzędziem do asynchronicznego pobierania zasobów z sieci. Umożliwia ona wykonywanie zapytań HTTP do serwerów w sposób, który nie blokuje głównego wątku aplikacji, co jest istotne w kontekście zapewnienia płynności działania aplikacji webowych. Użycie fetch() pozwala na pobieranie różnych typów danych, takich jak JSON, tekst, czy pliki binarne. Przykład zastosowania fetch() może wyglądać następująco: fetch('https://api.example.com/data') .then(response => { if (!response.ok) { throw new Error('Network response was not ok'); } return response.json(); }) .then(data => console.log(data)); W tym przykładzie, po nawiązaniu połączenia z API, sprawdzamy, czy odpowiedź jest poprawna, a następnie przetwarzamy dane w formacie JSON. Ponadto, fetch() wspiera nowoczesne praktyki, takie jak obsługa promes (Promises) oraz async/await, co upraszcza kod i poprawia jego czytelność. Użycie tej metody jest zgodne z aktualnymi standardami webowymi, co czyni ją preferowanym rozwiązaniem w nowoczesnym programowaniu JavaScript."
  },
  {
    "id": "inf04-380",
    "kat": "algo",
    "tresc": "Który z wymienionych algorytmów sortujących posiada średnią złożoność obliczeniową równą O(n log n)?",
    "odpowiedzi": [
      "Sortowanie szybkie (QuickSort)",
      "Sortowanie bąbelkowe",
      "Sortowanie przez wybór",
      "Sortowanie przez wstawianie"
    ],
    "poprawna": 0,
    "wyjasnienie": "QuickSort to naprawdę jeden z najlepszych sposobów na sortowanie. W zasadzie chodzi o to, że dzielimy naszą tablicę na dwie części, z pomocą takiego specjalnego elementu, który nazywamy pivotem. W praktyce działa to tak, że mamy część mniejszą i większą od tego pivota, a potem każdą z tych części sortujemy jeszcze raz, tak jakbyśmy powtarzali cały proces. Myślę, że to działa super, szczególnie na dużych zbiorach danych, i dlatego QuickSort jest naprawdę popularny w różnych programach i aplikacjach."
  },
  {
    "id": "inf04-381",
    "kat": "sieci",
    "tresc": "Jaką wydajność posiada sieć, która przesyła 500 MB danych w czasie 10 sekund?",
    "odpowiedzi": [
      "400 Mbps",
      "40 Mbps",
      "500 Mbps",
      "50 Mbps"
    ],
    "poprawna": 0,
    "wyjasnienie": "Przepustowość sieci to jeden z najważniejszych parametrów, który określa, jak szybko możemy przesyłać dane pomiędzy urządzeniami w danej infrastrukturze. W najprostszych słowach jest to ilość informacji, jaka może zostać przesłana w jednostce czasu, zazwyczaj wyrażana w bitach na sekundę (bps - bits per second). W praktyce często spotykamy skróty takie jak kbps, Mbps czy Gbps, oznaczające kolejno tysiące, miliony i miliardy bitów przesyłanych w ciągu sekundy. Aby poprawnie obliczyć przepustowość, musimy więc znać ilość przesyłanych danych oraz czas, w jakim ta transmisja się odbywa. W naszym przypadku mamy do czynienia z przesyłaniem 500 MB danych w ciągu 10 sekund. Pierwszym krokiem jest przeliczenie megabajtów (MB) na megabity (Mb), ponieważ przepustowość zawsze wyraża się w bitach. Warto przypomnieć, że 1 bajt to 8 bitów, dlatego 500 MB należy pomnożyć przez 8. W wyniku otrzymujemy 4000 megabitów (Mb). Kiedy już mamy dane w odpowiedniej jednostce, możemy przejść do drugiego kroku, czyli obliczenia przepustowości. Dzielimy 4000 megabitów przez 10 sekund, co daje 400 megabitów na sekundę (400 Mb/s). Wynik ten można również zapisać jako 400 Mbps, ponieważ obie formy zapisu oznaczają dokładnie to samo - megabity na sekundę. Ostatecznie można więc stwierdzić, że sieć, która przesyła 500 MB danych w 10 sekund, ma przepustowość 400 Mbps. To całkiem wysoki wynik, świadczący o bardzo dobrej jakości połączenia, typowej dla nowoczesnych sieci światłowodowych lub infrastruktury o dużej przepustowości. Warto też dodać, że przepustowość to nie to samo, co prędkość internetu widoczna w testach online - rzeczywista prędkość może być mniejsza z powodu opóźnień, strat pakietów czy ograniczeń sprzętowych. Mimo to, obliczenia te dobrze ilustrują, jak przeliczać jednostki i w prosty sposób określać, jak wydajna jest dana sieć."
  },
  {
    "id": "inf04-382",
    "kat": "algo",
    "tresc": "Wskaż algorytm sortowania, który nie jest stabilny?",
    "odpowiedzi": [
      "sortowanie szybkie",
      "sortowanie przez zliczanie",
      "sortowanie przez wstawianie",
      "sortowanie bąbelkowe"
    ],
    "poprawna": 0,
    "wyjasnienie": "Sortowanie szybkie (Quick Sort) to algorytm, który faktycznie nie jest stabilny w swojej podstawowej wersji. To znaczy, jeśli w kolekcji są dwa identyczne elementy pod względem klucza sortowania, po wykonaniu Quick Sort ich kolejność względem siebie może się zmienić. Z moich doświadczeń wynika, że to może mieć znaczenie, na przykład gdy sortujemy obiekty według jednego pola, ale chcemy zachować kolejność według innego - czasem w praktyce, np. przy obsłudze rekordów w bazach danych, stabilność sortowania gwarantuje spójność wyników. Quick Sort jest jednak bardzo popularny, bo ogólnie działa bardzo szybko i jest efektywny pamięciowo, stąd często go się używa tam, gdzie stabilność nie jest wymagana. W niektórych implementacjach można próbować uczynić Quick Sort stabilnym, ale wymaga to dodatkowych zabiegów i nie jest standardem - biblioteki standardowe (np. C++ std::sort) właśnie z tego powodu nie gwarantują stabilności Quick Sorta. W praktycznych projektach, jeśli zależy Ci na stabilności, lepiej użyć sortowania przez wstawianie lub przez zliczanie. Sortowanie bąbelkowe i przez wstawianie są wręcz typowe do nauki stabilnych algorytmów, a sortowanie przez zliczanie nawet dla dużych zbiorów cały czas pilnuje kolejności równych elementów. Quick Sort jest świetny, ale warto znać jego ograniczenia, szczególnie w aplikacjach biznesowych albo pracy z dużymi, złożonymi strukturami danych."
  },
  {
    "id": "inf04-383",
    "kat": "projekt",
    "tresc": "Jakie są kluczowe etapy realizacji projektu programistycznego?",
    "odpowiedzi": [
      "Planowanie, analiza, implementacja, wdrożenie",
      "Projektowanie, testowanie, aktualizacja, implementacja",
      "Analiza, implementacja, testowanie, aktualizacja",
      "Planowanie, projektowanie, debugowanie, konserwacja"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybrałeś poprawną sekwencję etapów realizacji projektu programistycznego - to naprawdę ma kluczowe znaczenie w praktyce. Planowanie jest absolutnym fundamentem, bo pozwala zdefiniować cele, wymagania i zakres projektu. Bez porządnego planu łatwo się pogubić już na starcie, a potem robi się tylko drożej i trudniej. Następnie analiza - tutaj wchodzi się głębiej w temat: zbiera się szczegółowe wymagania, analizuje ryzyka i szuka ewentualnych problemów, które mogą pojawić się później. Implementacja to etap, gdzie programiści faktycznie piszą kod, ale - i to warto podkreślić - bez wcześniejszego solidnego planowania i analizy, ten etap bardzo często kończy się chaosem i ciągłymi poprawkami. Wdrożenie oznacza przekazanie gotowego produktu użytkownikom czy klientowi, często połączone z testami akceptacyjnymi i dokumentacją. Takie podejście jest zgodne z klasycznymi metodologiami typu waterfall, ale też w metodykach zwinnych te fazy się pojawiają, choć czasem są bardziej rozmyte - moim zdaniem, nawet w agile trzeba mieć minimum planowania i analizy, żeby nie robić rzeczy na ślepo. W prawdziwych projektach to jest właśnie ten główny szkielet pracy, do którego wszystko się sprowadza - znam sporo przykładów z branży, gdzie pominięcie choćby jednego z tych kroków kończyło się katastrofą. Dobrze jest mieć ten schemat w głowie, bo pomaga zarówno na etapie małych aplikacji, jak i dużych, wieloosobowych przedsięwzięć. Warto też pamiętać, że każdemu z tych etapów towarzyszą różne narzędzia i techniki - np. przy planowaniu często robi się diagramy Gantta, w analizie korzysta się z UML, a podczas wdrożenia dobrze mieć plan migracji i dokumentację użytkownika. Tak po prostu robi się to dobrze w świecie IT."
  },
  {
    "id": "inf04-384",
    "kat": "sieci",
    "tresc": "Która z wymienionych zasad odnosi się do zachowania prywatności w sieci?",
    "odpowiedzi": [
      "Stosowanie pseudonimów zamiast rzeczywistych imion na mediach społecznościowych",
      "Umieszczanie wszystkich zdjęć na platformach społecznościowych",
      "Publikowanie danych osobowych na otwartych platformach",
      "Przechowywanie haseł w wiadomościach e-mail"
    ],
    "poprawna": 0,
    "wyjasnienie": "Używanie pseudonimów zamiast prawdziwych imion na portalach społecznościowych jest jedną z podstawowych zasad ochrony prywatności w internecie. Dzięki temu ograniczasz możliwość identyfikacji i śledzenia Twojej aktywności przez osoby trzecie. Pseudonimy minimalizują ryzyko kradzieży tożsamości i redukują ilość danych osobowych dostępnych publicznie. To działanie jest szczególnie ważne dla dzieci i młodzieży, chroniąc ich przed cyberprzemocą i innymi zagrożeniami. W wielu serwisach można także dostosować ustawienia prywatności, ukrywając profil przed osobami spoza listy znajomych."
  },
  {
    "id": "inf04-385",
    "kat": "sql",
    "tresc": "Co to jest WebAssembly (WASM)?",
    "odpowiedzi": [
      "Format kodu binarnego, który może być wykonywany w nowoczesnych przeglądarkach",
      "Metoda łączenia kodu JavaScript z kodem CSS",
      "Framework JavaScript do tworzenia aplikacji mobilnych",
      "Narzędzie do automatycznego testowania aplikacji webowych"
    ],
    "poprawna": 0,
    "wyjasnienie": "WebAssembly (WASM) to nowoczesny format kodu binarnego, który umożliwia uruchamianie kodu w przeglądarkach internetowych z wysoką wydajnością. Został zaprojektowany jako uzupełnienie JavaScript, co pozwala na korzystanie z bardziej złożonych języków programowania, takich jak C, C++ czy Rust, w aplikacjach webowych. Dzięki temu deweloperzy mogą przenosić istniejący kod do środowiska przeglądarki, co znacząco zwiększa możliwości tworzenia aplikacji webowych. Przykładem zastosowania WebAssembly może być gry przeglądarkowe, które wymagają intensywnego przetwarzania danych oraz aplikacje graficzne, gdzie wydajność jest kluczowa. WebAssembly działa na zasadzie kompilacji, co pozwala na optymalne wykorzystanie zasobów systemowych. Dzięki wsparciu ze strony głównych przeglądarek, WASM stał się standardem, który przyspiesza rozwój aplikacji internetowych, zyskując uznanie w branży."
  },
  {
    "id": "inf04-386",
    "kat": "cpp",
    "tresc": "Co zostanie wyświetlone po wykonaniu poniższego kodu w PHP? $x=5;\n$y='5';\nvar_dump($x==$y);\nvar_dump($x===$y);",
    "odpowiedzi": [
      "bool(true) bool(false)",
      "bool(false) bool(false)",
      "bool(true) bool(true)",
      "bool(false) bool(true)"
    ],
    "poprawna": 0,
    "wyjasnienie": "Operator == w PHP porównuje wartości po konwersji typów, więc liczba 5 i tekst 5 są uznane za równe, natomiast operator === porównuje dodatkowo typ, a int i string się różnią, więc ten wynik jest fałszywy."
  },
  {
    "id": "inf04-387",
    "kat": "sql",
    "tresc": "Który z poniższych metod najlepiej zabezpiecza dane karty płatniczej podczas zakupów online?",
    "odpowiedzi": [
      "Używanie wirtualnych kart płatniczych lub jednorazowych kodów",
      "Przechowywanie numeru karty w przeglądarce internetowej",
      "Podawanie informacji o karcie w odpowiedzi na wiadomość e-mail od nieznajomego",
      "Udostępnianie danych karty na platformach internetowych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Korzystanie z wirtualnych kart płatniczych lub jednorazowych kodów to skuteczny sposób na ochronę danych karty płatniczej podczas transakcji internetowych. Wirtualne karty mają ograniczony okres ważności i są powiązane z określoną kwotą, co minimalizuje ryzyko kradzieży całego konta bankowego. Jednorazowe kody płatności wygasają po jednorazowym użyciu, co uniemożliwia ich ponowne wykorzystanie przez osoby trzecie. Dzięki tym metodom użytkownicy znacznie redukują ryzyko oszustw i nieautoryzowanych transakcji."
  },
  {
    "id": "inf04-388",
    "kat": "projekt",
    "tresc": "Która z metod zarządzania projektami jest najbardziej odpowiednia, gdy w początkowej fazie projektu zakres nie jest w pełni określony, wymagania mogą zmieniać się podczas realizacji, a także mogą wystąpić nowe potrzeby?",
    "odpowiedzi": [
      "Agile",
      "PRINCE2",
      "Model V",
      "Model kaskadowy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Agile to podejście, które w mojej ocenie świetnie sprawdza się właśnie w sytuacjach, kiedy zakres projektu nie jest jasny od samego początku albo wymagania klienta mogą się zmieniać w trakcie prac. To nie tylko teoria - branża IT, ale i coraz więcej innych, korzysta z Agile'a tam, gdzie nie da się wszystkiego przewidzieć. Główna zaleta to iteracyjność i elastyczność. Zamiast jednego dużego planu, praca dzieli się na krótkie sprinty lub iteracje, gdzie co chwilę można coś poprawić, zmienić, dodać nową funkcjonalność albo wycofać się z pomysłu, który okazał się nietrafiony. W praktyce, jak klient zmienia zdanie albo rynek wymusza inne podejście - Agile pozwala szybko reagować bez katastrofalnych opóźnień. Moim zdaniem to właśnie dlatego standardy, takie jak Scrum czy Kanban (oba w duchu Agile), są dziś tak popularne nie tylko w software, ale nawet w marketingu czy budowlance. Co ciekawe, Agile promuje współpracę całego zespołu z klientem na każdym etapie, więc ryzyko, że coś zostanie źle zrozumiane i pójdzie do produkcji, jest dużo mniejsze niż w klasycznych podejściach. Warto pamiętać, że to nie jest model totalnego chaosu - są tu zasady i dobre praktyki, ale największym atutem jest właśnie ta adaptacyjność do zmieniających się warunków projektu."
  },
  {
    "id": "inf04-389",
    "kat": "cpp",
    "tresc": "Który z wymienionych typów danych należy do typu logicznego?",
    "odpowiedzi": [
      "bool",
      "char",
      "int",
      "float"
    ],
    "poprawna": 0,
    "wyjasnienie": "Typ danych 'bool' (boolean) jest typem logicznym, który przechowuje jedną z dwóch wartości: 'true' lub 'false'. Typy logiczne są nieodłącznym elementem programowania, ponieważ umożliwiają implementację warunków i pętli sterujących przepływem programu. Typ 'bool' znajduje zastosowanie w praktycznie każdym języku programowania, w tym C++, Java, Python i C#. Operacje logiczne, takie jak 'AND', 'OR' i 'NOT', opierają się na wartościach typu 'bool', co czyni je podstawą dla algorytmów decyzyjnych i strukturalnych. Zastosowanie typów logicznych zwiększa czytelność kodu i pozwala na efektywne zarządzanie warunkami logicznymi."
  },
  {
    "id": "inf04-390",
    "kat": "web",
    "tresc": "Co będzie wynikiem działania poniższego kodu JavaScript?",
    "odpowiedzi": [
      "Hello, undefined",
      "TypeError",
      "Hello, null",
      "Hello, John"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wewnątrz zwykłej funkcji przekazanej do setTimeout słowo this nie odnosi się już do obiektu obj, lecz do obiektu globalnego, w którym nie ma właściwości name, dlatego wypisywane jest Hello, undefined.",
    "trescHtml": "Co będzie wynikiem działania poniższego kodu JavaScript?\n<pre>const obj = {\n    name: &#x27;John&#x27;,\n    greet: function() {\n        setTimeout(function() {\n            console.log(`Hello, ${this.name}`);\n        }, 1000);\n    }\n};\nobj.greet();</pre>"
  },
  {
    "id": "inf04-391",
    "kat": "web",
    "tresc": "Który z wymienionych mechanizmów umożliwia ograniczenie dostępu do wybranych sekcji aplikacji webowej?",
    "odpowiedzi": [
      "System logowania i kontroli dostępu",
      "Mechanizm renderowania treści",
      "Pliki CSS statyczne",
      "Formularze dynamiczne"
    ],
    "poprawna": 0,
    "wyjasnienie": "System logowania i kontroli dostępu to kluczowy mechanizm, który pozwala na ograniczenie dostępu do niektórych części aplikacji webowej. Logowanie umożliwia uwierzytelnienie użytkowników i przypisanie im odpowiednich ról, co definiuje poziom dostępu do zasobów. Dzięki mechanizmom autoryzacji możliwe jest kontrolowanie, które funkcje lub sekcje aplikacji są dostępne dla poszczególnych użytkowników. Kontrola dostępu może być realizowana za pomocą tokenów JWT (JSON Web Token), sesji lub kluczy API, co zapewnia dodatkowe warstwy zabezpieczeń. Wdrożenie takich systemów jest nieodzowne w aplikacjach webowych oferujących różne poziomy funkcjonalności, takich jak panele administracyjne, portale użytkowników czy aplikacje bankowe. Odpowiednie zarządzanie uprawnieniami jest fundamentem bezpieczeństwa aplikacji."
  },
  {
    "id": "inf04-392",
    "kat": "cpp",
    "tresc": "Po uruchomieniu poniższego kodu w języku C++ w konsoli pojawi się ciąg liczb: int a = 1;\nwhile (a++ <6) {\n    cout <<a <<\" \";\n}",
    "odpowiedzi": [
      "2 3 4 5 6",
      "1 2 3 4 5",
      "2 3 4 5 6 7",
      "1 2 3 4 5 6"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wyrażenie a++ zwraca aktualną wartość a i dopiero potem ją zwiększa, więc warunek pętli jest sprawdzany na starszej wartości, a wypisywana jest już wartość po inkrementacji, co dla a startującego od 1 daje kolejno 2 3 4 5 6."
  },
  {
    "id": "inf04-393",
    "kat": "web",
    "tresc": "Co to jest shadow DOM?",
    "odpowiedzi": [
      "Mechanizm enkapsulacji kodu HTML, CSS i JavaScript w komponenty webowe",
      "Technika stylizacji elementów w CSS przy użyciu cieni",
      "Metoda renderowania grafiki 3D w przeglądarkach",
      "Wirtualny DOM używany przez biblioteki jak React i Vue.js"
    ],
    "poprawna": 0,
    "wyjasnienie": "Shadow DOM to technika pozwalająca na enkapsulację kodu HTML, CSS oraz JavaScript w komponentach webowych, co jest kluczowe w kontekście tworzenia aplikacji opartych na Web Components. Dzięki zastosowaniu Shadow DOM, elementy wewnętrzne komponentu są izolowane od reszty dokumentu, co eliminuje problemy z kolizjami nazw klas CSS oraz pozwala na tworzenie bardziej modularnych i wielokrotnego użytku elementów. Przykładem zastosowania Shadow DOM mogą być komponenty interfejsu użytkownika, takie jak przyciski czy karty, które zawierają własne style i logikę, nie wpływając na globalne style strony. To podejście jest wspierane przez standardy W3C i zalecane w projektach, gdzie skala i złożoność aplikacji wymaga wysokiej wydajności i organizacji kodu. Dobrze zaprojektowane komponenty z użyciem Shadow DOM mogą znacznie uprościć rozwój i utrzymanie aplikacji webowych, czyniąc je bardziej responsywnymi i dostosowanymi do różnych środowisk."
  },
  {
    "id": "inf04-394",
    "kat": "projekt",
    "tresc": "Metodyka zwinna (ang. agile) opiera się na",
    "odpowiedzi": [
      "dekompozycji przedsięwzięcia na elementy, które są niezależnie projektowane, wytwarzane i testowane w krótkich iteracjach",
      "podzieleniu projektu na kolejne etapy: planowanie, programowanie, testowanie, z ciągłym oszacowaniem ryzyka projektu",
      "przygotowaniu testów dla całego projektu, a następnie wprowadzaniu kolejnych jego fragmentów",
      "zaplanowaniu całej aplikacji na początku projektu i jej tworzeniu na przemian z testowaniem"
    ],
    "poprawna": 0,
    "wyjasnienie": "Metodyka zwinna (agile) polega na podziale projektu na mniejsze części (iteracje), które są projektowane, implementowane i testowane w krótkich cyklach. Takie podejście pozwala na szybkie reagowanie na zmieniające się wymagania klientów i wprowadzanie poprawek na bieżąco. Agile promuje bliską współpracę z klientem, co minimalizuje ryzyko nieporozumień i zwiększa szanse na stworzenie produktu spełniającego jego oczekiwania. Zamiast czekać na zakończenie całego projektu, poszczególne części aplikacji są dostarczane i testowane stopniowo, co skraca czas wdrożenia i umożliwia szybkie wykrycie błędów. Popularnymi frameworkami bazującymi na Agile są Scrum i Kanban, które organizują pracę zespołu w iteracyjne sprinty lub zadania wizualizowane na tablicach Kanban."
  },
  {
    "id": "inf04-395",
    "kat": "web",
    "tresc": "Jaką cechą odznacza się framework w porównaniu do biblioteki?",
    "odpowiedzi": [
      "Framework określa strukturę aplikacji i zapewnia jej fundament",
      "Framework stanowi zbiór funkcji, które programista ma możliwość wykorzystania",
      "Framework zapewnia API do szerszego zestawu funkcji",
      "Framework oferuje funkcje użyteczne w konkretnej dziedzinie problemu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Framework dostarcza gotowy szkielet aplikacji i narzuca architekturę, zgodnie z którą programista musi budować swoją aplikację. Oferuje zestaw narzędzi i komponentów, które upraszczają rozwój oprogramowania, przy jednoczesnym ograniczeniu swobody działania. Dzięki frameworkowi, programista nie musi tworzyć aplikacji od podstaw - dostaje narzędzia, które integrują się ze sobą, co przyspiesza proces developmentu i zapewnia spójność aplikacji."
  },
  {
    "id": "inf04-396",
    "kat": "cpp",
    "tresc": "Podaj wspólną cechę wszystkich kontrolek umieszczonych w ramce <Label Text=\"5\" BackgroundColor=\"Blue\" TextColor=\"Tan\" isVisible=\"True\" />\n<Stepper BackgroundColor=\"Blue\" Value=\"5\" isVisible=\"True\" />\n<Entry TextColor=\"Tan\" BackgroundColor=\"Blue\" Placeholder=\"5\" />\n<Slider ThumbColor=\"Tan\" BackgroundColor=\"Blue\" Value=\"5\" isVisible=\"False\" />",
    "odpowiedzi": [
      "mają tło w tym samym kolorze",
      "wszystkie są widoczne",
      "są w nich ustawione te same wartości domyślne",
      "mają identyczny kolor czcionki"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wszystkie wymienione kontrolki mają ustawioną tę samą właściwość BackgroundColor na kolor niebieski, czyli mają tło w identycznym kolorze, mimo że różnią się pozostałymi właściwościami."
  },
  {
    "id": "inf04-397",
    "kat": "oop",
    "tresc": "Co to jest wzorzec projektowy Singleton?",
    "odpowiedzi": [
      "Wzorzec zapewniający istnienie tylko jednej instancji klasy w całej aplikacji",
      "Metoda zabezpieczania aplikacji przed atakami typu SQL Injection",
      "Technika optymalizacji kodu poprzez minimalizację liczby obiektów",
      "Wzorzec do zarządzania komunikacją między komponentami aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wzorzec projektowy Singleton to jeden z fundamentalnych wzorców, który zapewnia, że w trakcie działania aplikacji istnieje tylko jedna instancja danej klasy. Przydaje się to w sytuacjach, gdy musimy zarządzać zasobami, które nie powinny być wielokrotnie instancjonowane, na przykład połączenia z bazą danych czy logika globalnych ustawień. Implementacja tego wzorca zakłada zastosowanie prywatnego konstruktora oraz metody statycznej, która odpowiada za utworzenie instancji. Przykładem zastosowania Singletona mogą być klasy zarządzające konfiguracją aplikacji, gdzie zmiana w jednym miejscu może wpłynąć na cały system. Często jest on krytykowany za to, że wprowadza globalny stan, co może prowadzić do trudności w testowaniu i zarządzaniu stanem aplikacji. Dlatego ważne jest, aby stosować go świadomie i tam, gdzie rzeczywiście przynosi korzyści, zgodnie z najlepszymi praktykami inżynieryjnymi."
  },
  {
    "id": "inf04-398",
    "kat": "oop",
    "tresc": "Jakiego typu funkcja jest tworzona poza klasą, ale ma dostęp do jej prywatnych i chronionych elementów?",
    "odpowiedzi": [
      "Funkcja zaprzyjaźniona",
      "Metoda statyczna",
      "Destruktor",
      "Konstruktor"
    ],
    "poprawna": 0,
    "wyjasnienie": "Funkcja zaprzyjaźniona to specjalny typ funkcji, który jest deklarowany jako 'friend' w ciele klasy, co pozwala jej na dostęp do prywatnych i chronionych składowych tej klasy. Chociaż funkcja zaprzyjaźniona jest definiowana poza klasą, może operować na jej wewnętrznych danych, co czyni ją bardzo użytecznym narzędziem w programowaniu obiektowym. Tego rodzaju funkcje są często wykorzystywane w przypadkach, gdy konieczne jest współdziałanie dwóch klas lub funkcji narzędziowych, które muszą manipulować danymi wewnętrznymi klasy, ale nie powinny być jej metodami członkowskimi. Dzięki funkcjom zaprzyjaźnionym można zapewnić elastyczność w dostępie do danych przy jednoczesnym zachowaniu hermetyzacji klasy. Przykładem może być przeciążenie operatorów, np. operator +, który musi mieć dostęp do prywatnych składowych obu operandów."
  },
  {
    "id": "inf04-399",
    "kat": "algo",
    "tresc": "Które z poniższych nie jest algorytmem sortowania?",
    "odpowiedzi": [
      "Binary Search",
      "Merge Sort",
      "Quick Sort",
      "Bubble Sort"
    ],
    "poprawna": 0,
    "wyjasnienie": "Binary Search jest algorytmem, który służy do efektywnego przeszukiwania uporządkowanych zbiorów danych, a nie do sortowania. Działa na zasadzie dzielenia zbioru na pół i eliminowania połowy z nich w każdym kroku, co pozwala na szybkie znalezienie poszukiwanej wartości. Jest to przykład algorytmu o czasie działania O(log n), co sprawia, że jest znacznie szybszy od prostego przeszukiwania liniowego. Przykładowo, gdy mamy posortowaną tablicę liczb, Binary Search może być użyty do znalezienia konkretnej liczby, eliminując w każdym kroku połowę zbioru, aż do odnalezienia wartości lub stwierdzenia, że jej nie ma. W kontekście branżowym, Binary Search jest szeroko stosowany w różnych aplikacjach, gdzie wymagane jest szybkie przeszukiwanie danych, na przykład w bazach danych i aplikacjach wyszukiwania. Kluczowe jest zrozumienie różnicy między algorytmem przeszukiwania a algorytmem sortowania; sortowanie odnosi się do organizacji danych w określonym porządku, podczas gdy Binary Search koncentruje się na znajdowaniu elementów w już posortowanych zbiorach."
  },
  {
    "id": "inf04-400",
    "kat": "sql",
    "tresc": "Teoria wyznaczania celów definiuje właściwie sformułowany cel jako SMART, od pierwszych liter słów: specyficzny, Mierzalny, Ambitny, Realny oraz Terminowy. Wskaź, który cel wymaga wysiłku i stanowi wyzwanie dla pracownika?",
    "odpowiedzi": [
      "Ambitny",
      "Specyficzny",
      "Terminowy",
      "Mierzalny"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź „Ambitny” rzeczywiście najlepiej oddaje ideę celu, który wymaga wysiłku i jest wyzwaniem dla pracownika. Moim zdaniem właśnie to kryterium - bycie ambitnym - odgrywa kluczową rolę w motywowaniu zespołu do podnoszenia swoich umiejętności i przekraczania codziennych ograniczeń. Praktyka pokazuje, że wyznaczanie ambitnych celów, choć może się wydawać nieco ryzykowne, rozwija kreatywność i pozwala wychodzić poza strefę komfortu. Branżowe standardy zarządzania projektami (np. PMI czy PRINCE2) mocno podkreślają wagę ambitnych, ale jednocześnie realistycznych celów - taki balans sprawia, że pracownicy nie popadają w rutynę i są zmotywowani do długotrwałego rozwoju. W codziennych realiach np. produkcyjnych, cel ambitny może oznaczać zwiększenie wydajności o 20% w pół roku, a nie tylko utrzymanie obecnego poziomu. Z mojego doświadczenia wynika, że dobrze sformułowany, ambitny cel uruchamia zdrową rywalizację i buduje poczucie sensu pracy. Warto pamiętać, by ambicja nie prowadziła do nierealnych oczekiwań - tutaj ważna jest rola lidera, żeby dobrze poznać możliwości zespołu. Sumując: ambitny cel to nie tylko wyzwanie, ale też szansa na znaczący rozwój zawodowy i osobisty."
  },
  {
    "id": "inf04-401",
    "kat": "oop",
    "tresc": "Jakie są różnice między konstruktorem a zwykłą metodą w klasie?",
    "odpowiedzi": [
      "Konstruktor zawsze nosi tę samą nazwę co klasa i nie zwraca wartości",
      "Konstruktor można wywołać bez konieczności tworzenia obiektu",
      "Konstruktor jest uruchamiany jedynie przez destruktor",
      "Konstruktor powinien zwracać jakąś wartość"
    ],
    "poprawna": 0,
    "wyjasnienie": "Konstruktor różni się od zwykłych metod klasy tym, że nosi taką samą nazwę jak klasa i nie zwraca żadnej wartości, nawet `void`. Konstruktor jest wywoływany automatycznie podczas tworzenia obiektu i nie można go wywołać ręcznie jak zwykłą metodę. Jego zadaniem jest inicjalizacja pól obiektu i przygotowanie go do działania. Przykład w C++: `class Samochod { public: Samochod() { marka = \"Ford\"; } }`. W przeciwieństwie do innych metod konstruktor nie wymaga deklaracji typu zwracanego, co jest jedną z jego najbardziej charakterystycznych cech."
  },
  {
    "id": "inf04-402",
    "kat": "projekt",
    "tresc": "Polecenia wydane w kontekście repozytorium Git, przy założeniu, że folder projektu jest aktualnie wybrany, mają na celu git init\ngit add .\ngit commit -m'first commit'",
    "odpowiedzi": [
      "rozpoczęcie pracy z nowym repozytorium, dodanie oraz zatwierdzenie kodu projektu jako first commit",
      "rozpoczęcie sesji z już istniejącym repozytorium oraz pobranie kodu projektu do lokalnego folderu",
      "zamknięcie projektu, co spowoduje zarchiwizowanie wszystkich rewizji do lokalnego archiwum pod nazwą first commit",
      "utworzenie kopii istniejącego repozytorium z jedynie tą rewizją, która zostanie zapisana pod nazwą first commit"
    ],
    "poprawna": 0,
    "wyjasnienie": "Polecenie git init tworzy nowe, puste repozytorium w bieżącym katalogu, git add . dodaje wszystkie pliki projektu do obszaru przygotowanego, a git commit zatwierdza je jako pierwszy zapis historii z podaną wiadomością."
  },
  {
    "id": "inf04-403",
    "kat": "algo",
    "tresc": "Jakie są korzyści z wykorzystania struktur danych typu mapa (np. HashMap w Javie) w kontekście tworzenia zbiorów danych?",
    "odpowiedzi": [
      "Z powodu szybkiego uzyskiwania dostępu do elementów przy użyciu klucza",
      "Ponieważ struktury danych typu mapa zajmują mniej pamięci niż tablice",
      "Gdyż nie potrzebują znajomości wielkości danych przed kompilacją",
      "Bo pozwalają na sortowanie danych bez dodatkowych działań"
    ],
    "poprawna": 0,
    "wyjasnienie": "Mapa, na przykład HashMap w Javie, to taka fajna struktura, która trzyma pary klucz-wartość. Dzięki temu szybko możemy znaleźć dane, korzystając z unikalnego klucza. HashMap jest super, bo pozwala nam na błyskawiczne dodawanie, usuwanie i wyszukiwanie elementów w czasie O(1). To naprawdę przydaje się, gdy pracujemy z dużymi zbiorami danych. Używamy jej często w aplikacjach wymagających szybkiego dostępu do informacji, jak różne bazy danych czy strony internetowe. No i jeszcze jej elastyczność - można ją łatwo dostosować do zmieniających się zestawów danych, co jest dużym plusem."
  },
  {
    "id": "inf04-404",
    "kat": "testy",
    "tresc": "Jakie zadanie wykonuje debugger?",
    "odpowiedzi": [
      "Umożliwianie analizy działania programu krok po kroku",
      "Generowanie pliku wykonywalnego programu",
      "Przekładanie kodu źródłowego na język maszynowy",
      "Identyfikowanie błędów składniowych podczas kompilacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Debugger umożliwia analizę działania programu krok po kroku, co jest kluczowe dla wykrywania i usuwania błędów logicznych oraz programistycznych. Debugowanie pozwala na śledzenie wartości zmiennych w czasie rzeczywistym, analizowanie przepływu programu i zatrzymywanie go w określonych punktach (breakpoints). Dzięki temu programista może znaleźć i naprawić błędy przed finalnym wdrożeniem aplikacji. Debuggery są nieodłącznym elementem środowisk IDE (Integrated Development Environment), takich jak Visual Studio, PyCharm czy Eclipse, i stanowią fundamentalne narzędzie w procesie programowania."
  },
  {
    "id": "inf04-405",
    "kat": "sprzet",
    "tresc": "Co oznacza termin 'immutability' w programowaniu funkcyjnym?",
    "odpowiedzi": [
      "Stan obiektu nie może być modyfikowany po jego utworzeniu",
      "Obiekty są automatycznie usuwane z pamięci",
      "Kod może być wykonywany równolegle",
      "Funkcje mogą być przypisywane do zmiennych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Termin 'immutability' w programowaniu funkcyjnym odnosi się do właściwości obiektów, które po utworzeniu nie mogą być modyfikowane. W kontekście programowania funkcyjnego, gdzie funkcje są kluczowym składnikiem, immutability jest fundamentalnym założeniem, które pozwala na tworzenie bardziej przewidywalnych i bezpiecznych aplikacji. Kiedy obiekty są niemodyfikowalne, każde ich 'zmiana' generuje nowy obiekt, zamiast aktualizować istniejący, co eliminuję problemy związane z nieprzewidywalnym stanem aplikacji. Przykładem może być język programowania Scala, gdzie kolekcje, takie jak List, są niemodyfikowalne z założenia. Z perspektywy dobrych praktyk, immutability przyczynia się do łatwiejszej analizy kodu, testowania jednostkowego oraz równoległego przetwarzania danych. Ponadto, programowanie funkcyjne, bazujące na tej koncepcji, sprzyja tworzeniu czystych, modularnych i łatwych do przetestowania aplikacji."
  },
  {
    "id": "inf04-406",
    "kat": "web",
    "tresc": "Które z poniższych nie jest frameworkiem JavaScript?",
    "odpowiedzi": [
      "Django",
      "Angular",
      "React",
      "Vue.js"
    ],
    "poprawna": 0,
    "wyjasnienie": "Django to framework zaprojektowany do budowy aplikacji webowych w języku Python, a zatem nie jest związany z JavaScriptem. Jego głównym celem jest uproszczenie procesu tworzenia w pełni funkcjonalnych aplikacji, co osiąga poprzez zestaw gotowych komponentów, takich jak system zarządzania bazą danych, mechanizmy autoryzacji oraz łatwe zarządzanie szablonami. Przykładem zastosowania Django może być rozwój serwisów e-commerce, gdzie framework ten wspiera szybkie i bezpieczne tworzenie skomplikowanej logiki aplikacji oraz zapewnia możliwość łatwego skalowania. Użycie Django w projektach, w których istotne są bezpieczeństwo i szybkość developmentu, stało się standardem w branży. W kontekście rozwoju aplikacji webowych, znajomość różnych frameworków, w tym Django, jest kluczowa dla programistów, którzy chcą być elastyczni i efektywni w tworzeniu rozwiązań backendowych.\""
  },
  {
    "id": "inf04-407",
    "kat": "sql",
    "tresc": "Która z poniższych nie jest cechą architektury mikroserwisów?",
    "odpowiedzi": [
      "Wspólna baza danych dla wszystkich usług",
      "Odporność na awarie pojedynczych komponentów",
      "Niezależne wdrażanie poszczególnych usług",
      "Autonomia zespołów rozwijających poszczególne usługi"
    ],
    "poprawna": 0,
    "wyjasnienie": "W architekturze mikroserwisów kluczową cechą jest niezależność każdej usługi, co obejmuje również niezależne zarządzanie danymi. Wspólna baza danych dla wszystkich usług narusza tę zasadę, ponieważ prowadzi do silnych powiązań między usługami, co ogranicza ich autonomię. Przykładem dobrych praktyk w architekturze mikroserwisów jest stosowanie wzorca bazy danych per mikroserwis, co pozwala na niezależne skalowanie, wdrażanie i rozwijanie poszczególnych usług. W praktyce, takie podejście zwiększa elastyczność w rozwoju i ułatwia szybkie wprowadzanie zmian, co jest kluczowe w nowoczesnym świecie IT. Zgodnie z zasadami DevOps i CI/CD, mikroserwisy powinny być w stanie wprowadzać zmiany w sposób autonomiczny, bez wpływu na inne komponenty systemu. Na przykład, jeżeli jedna usługa wymaga zmiany schematu bazy danych, to nie powinno to wpływać na inne usługi, co umożliwia stabilność oraz ciągłość działania całego systemu."
  },
  {
    "id": "inf04-408",
    "kat": "bhp",
    "tresc": "Jakie środowisko developerskie służy do tworzenia aplikacji na platformę iOS?",
    "odpowiedzi": [
      "XCode",
      "Studio Androida",
      "Visual Studio Code",
      "Eclipse"
    ],
    "poprawna": 0,
    "wyjasnienie": "XCode to oficjalne środowisko programistyczne (IDE) firmy Apple, które jest wykorzystywane do tworzenia aplikacji na systemy iOS, macOS, watchOS i tvOS. XCode oferuje pełne wsparcie dla języków Swift i Objective-C oraz narzędzia do projektowania interfejsów użytkownika (Storyboard), debugowania aplikacji, testowania wydajności i optymalizacji kodu. XCode posiada także symulatory urządzeń Apple, co umożliwia testowanie aplikacji na różnych modelach iPhone’ów, iPadów oraz Apple Watch. XCode jest niezbędnym narzędziem dla deweloperów tworzących aplikacje na ekosystem Apple i pozwala na łatwą publikację aplikacji w App Store."
  },
  {
    "id": "inf04-409",
    "kat": "cpp",
    "tresc": "Jaką funkcję pełni operator \"|\" w języku C++?",
    "odpowiedzi": [
      "Bitowe \"lub\"",
      "Bitowe \"xor\"",
      "Logiczne \"lub\"",
      "Operację przesunięcia bitów w prawo"
    ],
    "poprawna": 0,
    "wyjasnienie": "Operator `|` w języku C++ jest operatorem bitowym `OR`, który porównuje bity dwóch liczb i zwraca `1` w pozycji bitu, jeśli przynajmniej jeden z odpowiadających sobie bitów jest `1`. Przykład: `5 | 3` (w notacji binarnej `0101 | 0011`) zwróci `0111`, co odpowiada liczbie `7`. Operatory bitowe są często używane w programowaniu systemowym, kryptografii oraz manipulacji danymi na poziomie bitowym."
  },
  {
    "id": "inf04-410",
    "kat": "bhp",
    "tresc": "Oznaczenie ochrony przeciwpożarowej przedstawione na symbolu wskazuje na",
    "odpowiedzi": [
      "system alarmowy przeciwpożarowy",
      "punkt remote release",
      "przełącznik zasilania",
      "rozdzielnię elektryczną"
    ],
    "poprawna": 0,
    "wyjasnienie": "Ten symbol jednoznacznie wskazuje na ręczny ostrzegacz pożarowy, będący kluczowym elementem systemu alarmowego przeciwpożarowego. W praktyce taki przycisk znajdziesz w korytarzach szkół, biur czy dużych hal, zwykle przy wyjściach ewakuacyjnych. Po naciśnięciu wywołuje on alarm w całym obiekcie, pozwalając na szybką reakcję służb oraz ewakuację osób znajdujących się w strefie zagrożenia. Moim zdaniem zrozumienie działania i lokalizacji ręcznych ostrzegaczy jest absolutnie fundamentalne dla bezpieczeństwa pożarowego każdego budynku. Zgodnie z normą PN-EN 54-11 oraz wytycznymi Państwowej Straży Pożarnej, oznaczenie to musi być dobrze widoczne, z wyraźną, czerwoną barwą tła i prostym, czytelnym symbolem. Praktyka pokazuje, że w sytuacjach krytycznych ludzie dużo szybciej reagują na jednoznaczne oznaczenia graficzne niż na same napisy. Właśnie dlatego tak bardzo przykłada się wagę do poprawnej widoczności i rozmieszczenia tych znaków. Sam system alarmowy przeciwpożarowy, którego częścią są takie przyciski, jest podstawą nie tylko ochrony ludzi, ale też minimalizowania strat materialnych, bo pozwala na natychmiastowe powiadomienie odpowiednich służb. Warto zapamiętać, że ręczne ostrzegacze są regularnie testowane podczas przeglądów PPOŻ i ich prawidłowe oznakowanie to wymóg prawny oraz element dobrej praktyki branżowej.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53835.jpg"
    }
  },
  {
    "id": "inf04-411",
    "kat": "web",
    "tresc": "Który z frameworków bazuje na budowaniu komponentów przy użyciu języka JavaScript?",
    "odpowiedzi": [
      "React.js",
      "Node.js",
      "Django",
      "ASP.NET Core"
    ],
    "poprawna": 0,
    "wyjasnienie": "React.js to popularna biblioteka JavaScript, która opiera się na komponencie jako podstawowym elemencie budowy interfejsu użytkownika. Framework ten umożliwia tworzenie dynamicznych i interaktywnych aplikacji webowych, które cechują się wysoką wydajnością. Dzięki wykorzystaniu komponentów, programiści mogą wielokrotnie wykorzystywać te same elementy interfejsu, co znacznie upraszcza zarządzanie kodem i poprawia jego czytelność. React jest szeroko stosowany w budowie Single Page Applications (SPA) i wspiera technologię Virtual DOM, co minimalizuje liczbę operacji na rzeczywistym DOM i zwiększa szybkość renderowania stron. React jest szczególnie polecany do tworzenia nowoczesnych aplikacji webowych o dynamicznych interfejsach, co czyni go jednym z liderów na rynku frontendowym."
  },
  {
    "id": "inf04-412",
    "kat": "algo",
    "tresc": "Który z podanych algorytmów operujących na jednowymiarowej tablicy posiada złożoność obliczeniową O(n²)?",
    "odpowiedzi": [
      "Sortowanie bąbelkowe",
      "Sortowanie szybkie",
      "Wyszukiwanie binarne",
      "Wypisanie elementów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Sortowanie bąbelkowe, znane również jako bubble sort, to prosty algorytm sortowania, który działa na zasadzie wielokrotnego przechodzenia przez tablicę i porównywania sąsiadujących ze sobą elementów. Algorytm ten ma złożoność obliczeniową O(n^2), co oznacza, że w najgorszym przypadku liczba operacji porównania wzrasta kwadratowo wraz ze wzrostem liczby elementów w tablicy. Przykładowo, dla tablicy o 5 elementach algorytm może wykonać do 10 porównań. W praktyce sortowanie bąbelkowe jest rzadko stosowane w dużych zbiorach danych ze względu na swoją niską efektywność, jednak jest to dobry przykład do nauki podstaw algorytmów sortujących. Standardy algorytmów sortujących, takie jak te zawarte w podręcznikach algorytmiki, często używają sortowania bąbelkowego jako przykładu do omówienia prostych koncepcji związanych z sortowaniem. Warto zauważyć, że chociaż algorytm ten jest prosty do zrozumienia, jego złożoność czasowa sprawia, że nie jest on praktyczny do stosowania w produkcyjnych rozwiązaniach, gdyż bardziej optymalne algorytmy, jak sortowanie szybkie czy sortowanie przez scalanie, osiągają złożoność O(n log n)."
  },
  {
    "id": "inf04-413",
    "kat": "sprzet",
    "tresc": "Który z języków programowania jest powszechnie wykorzystywany do tworzenia aplikacji na komputery stacjonarne?",
    "odpowiedzi": [
      "C++",
      "JavaScript",
      "HTML",
      "PHP"
    ],
    "poprawna": 0,
    "wyjasnienie": "C++ jest jednym z najczęściej wykorzystywanych języków programowania do tworzenia aplikacji desktopowych. Jego wysoka wydajność, niskopoziomowy dostęp do pamięci i możliwość zarządzania zasobami sprawiają, że jest idealnym wyborem do tworzenia aplikacji wymagających dużej mocy obliczeniowej, takich jak gry, oprogramowanie do obróbki grafiki czy aplikacje systemowe. Frameworki takie jak Qt i biblioteki standardowe C++ (STL) umożliwiają budowanie zarówno prostych, jak i zaawansowanych aplikacji z bogatym interfejsem użytkownika. C++ jest wykorzystywany na szeroką skalę w przemyśle, co czyni go jednym z kluczowych języków w ekosystemie programistycznym."
  },
  {
    "id": "inf04-414",
    "kat": "bhp",
    "tresc": "Jakie jest oznaczenie normy międzynarodowej?",
    "odpowiedzi": [
      "ISO",
      "CE",
      "EN",
      "PN"
    ],
    "poprawna": 0,
    "wyjasnienie": "ISO (International Organization for Standardization) to międzynarodowa organizacja zajmująca się opracowywaniem i wdrażaniem standardów technicznych. Oznaczenie ISO wskazuje, że produkt lub usługa spełnia międzynarodowe normy jakości i bezpieczeństwa, co ułatwia handel oraz współpracę na arenie międzynarodowej. Normy ISO obejmują szeroki zakres dziedzin, takich jak zarządzanie jakością (ISO 9001), zarządzanie środowiskowe (ISO 14001) czy bezpieczeństwo informacji (ISO 27001). Certyfikacja ISO buduje zaufanie klientów i zwiększa konkurencyjność firmy na rynku globalnym."
  },
  {
    "id": "inf04-415",
    "kat": "oop",
    "tresc": "W zaprezentowanym kodzie stworzono abstrakcyjną klasę figura oraz klasę prostokąta, która dziedziczy po niej, zawierającą zdefiniowane pola i konstruktory. Wskaż minimalną wersję implementacji sekcji /* metody klasy */ dla klasy Prostokat:",
    "odpowiedzi": [
      "A",
      "B",
      "D",
      "C"
    ],
    "poprawna": 0,
    "wyjasnienie": "W tej sytuacji odpowiedź A to zdecydowanie najlepszy wybór. Dlaczego? Klasa Prostokat dziedziczy po abstrakcyjnej Figurze, która wymusza zaimplementowanie dwóch metod abstrakcyjnych: Pole() oraz Obwod(). W Javie (bo składnia sugeruje właśnie ją), jeżeli klasa nie zaimplementuje wszystkich metod abstrakcyjnych odziedziczonych po klasie abstrakcyjnej, sama musi być oznaczona jako abstract, a tu przecież Prostokat ma być konkretną klasą. Wersja A pokazuje dokładnie te dwie metody, z odpowiednimi nazwami, typami zwracanymi i poprawną logiką obliczeń: pole prostokąta to a * b, a obwód to 2*a + 2*b. Taki sposób pisania jest zgodny ze sztuką programowania obiektowego - spełniamy wymagania kontraktu narzuconego przez klasę bazową, implementujemy tylko to, co jest wymagane i w taki sposób, by użytkownik klasy mógł od razu wykorzystywać instancję Prostokata do obliczeń. Takie podejście bardzo ułatwia późniejsze rozbudowywanie projektu i współpracę z innymi programistami, bo każdy od razu wie, że Pole() i Obwod() są częścią wspólnego interfejsu wszystkich Figur. Moim zdaniem, w realnych projektach często się z czymś takim spotyka - jeśli tylko mamy dziedziczenie po klasie abstrakcyjnej, zawsze trzeba pamiętać o tych narzuconych metodach. Warto też zauważyć, że brak zbędnych dodatków - np. nadmiarowych metod czy zmienionych nazw - minimalizuje szansę na pomyłki i nieporozumienia w zespole. Tak w praktyce robi się solidną, czytelną bazę pod hierarchię figur geometrycznych.",
    "trescHtml": "W zaprezentowanym kodzie stworzono abstrakcyjną klasę figura oraz klasę prostokąta, która dziedziczy po niej, zawierającą zdefiniowane pola i konstruktory. Wskaż minimalną wersję implementacji sekcji /* metody klasy */ dla klasy Prostokat: <table><tr><td colspan=\"2\">abstract class Figura\n{\n    abstract double Pole();\n    abstract double Obwod();\n}\n\npublic class Prostokat extends Figura\n{\n    private double a;\n    private double b;\n\n    ... /* Konstruktory */\n    ... /* Metody klasy */\n}</td></tr><tr><td>A</td><td>B</td></tr><tr><td>public double Pole() {\n    return a * b;\n}\n\npublic double Obwod() {\n    return 2*a + 2*b;\n}</td><td>public double Pole() {\n    return a * b;\n}</td></tr><tr><td>C</td><td>D</td></tr><tr><td>public double LiczPole()\n{\n    return a * b;\n}\n\npublic double LiczObwod()\n{\n    return 2*a + 2*b;\n}</td><td>abstract double Pole()\n{\n    return a * b;\n}\n\nabstract double LiczObwod()</td></tr></table>"
  },
  {
    "id": "inf04-416",
    "kat": "mobile",
    "tresc": "Które z poniższych nie jest językiem programowania?",
    "odpowiedzi": [
      "HTML",
      "Kotlin",
      "Python",
      "Ruby"
    ],
    "poprawna": 0,
    "wyjasnienie": "HTML (HyperText Markup Language) jest językiem znaczników, który służy do tworzenia struktury stron internetowych. Jest fundamentalnym elementem w budowie aplikacji webowych, ponieważ umożliwia definiowanie elementów takich jak nagłówki, akapity, obrazy, linki i wiele innych. HTML nie jest językiem programowania w sensie, w jakim są nimi Python, Ruby, czy Kotlin, ponieważ nie obsługuje logiki programowania, takiej jak zmienne, pętle czy warunki. Jego głównym celem jest struktura i prezentacja treści w przeglądarkach internetowych. HTML współpracuje z CSS (Cascading Style Sheets) do stylizacji oraz JavaScript do obsługi logiki i interakcji. Przykładowo, podczas tworzenia strony internetowej można użyć HTML do zbudowania struktury, CSS do nadania jej estetyki, a JavaScript do dodawania dynamicznych elementów, takich jak formularze czy interaktywne mapy. Dobrą praktyką jest również używanie semantycznego HTML, co poprawia dostępność oraz SEO, co jest szczególnie ważne w współczesnym internecie."
  },
  {
    "id": "inf04-417",
    "kat": "cpp",
    "tresc": "Jakiego rodzaju zmiennej użyjesz w C++, aby przechować wartość \"true\"?",
    "odpowiedzi": [
      "bool",
      "liczba zmiennoprzecinkowa",
      "liczba całkowita",
      "tekst"
    ],
    "poprawna": 0,
    "wyjasnienie": "Typ danych 'bool' w języku C++ jest przeznaczony do przechowywania wartości 'true' lub 'false'. Deklaracja 'bool isReady = true;' to przykład poprawnego przypisania wartości logicznej do zmiennej. Typ boolean jest kluczowy w warunkach decyzyjnych, pętlach i operacjach porównawczych. W programowaniu typ 'bool' jest wykorzystywany do kontroli przepływu programu, obsługi wyjątków oraz sprawdzania poprawności danych. Użycie booleanów w kodzie zwiększa jego czytelność i pozwala na bardziej przejrzyste budowanie logiki aplikacji."
  },
  {
    "id": "inf04-418",
    "kat": "web",
    "tresc": "Która funkcja z biblioteki jQuery w JavaScript służy do naprzemiennego dodawania oraz usuwania klasy z elementu?",
    "odpowiedzi": [
      ".toggleClass()",
      ".changeClass()",
      ".bingClass()",
      ".switchClass()"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybrałeś .toggleClass() i to jest strzał w dziesiątkę pod względem praktycznego stosowania jQuery. Funkcja .toggleClass() dokładnie odpowiada na potrzebę dynamicznej zmiany wyglądu elementu - pozwala jednym wywołaniem dodać klasę, jeśli jej nie ma, albo usunąć, jeśli już istnieje. To niesamowicie przydatne, zwłaszcza przy tworzeniu efektów interaktywnych, takich jak menu rozwijane, animacje kliknięcia, czy zmiany stanów przycisków. W praktyce wygląda to często tak: $('div').toggleClass('active'), gdzie po każdym kliknięciu div otrzymuje lub traci klasę 'active'. Warto zauważyć, że .toggleClass() obsługuje też opcjonalny drugi argument typu boolean, więc możesz wymusić dodanie lub usunięcie klasy zależnie od logiki - to takie jQuery’owe „sprytne przełączanie”. Z mojego doświadczenia, ta metoda jest zdecydowanie jednym z fundamentów, kiedy chodzi o szybkie prototypowanie i pisanie kodu front-endowego zgodnego z zasadami DRY (Don’t Repeat Yourself). Dobrą praktyką jest też, żeby nie nadużywać tej funkcji do zbyt skomplikowanych operacji, bo wtedy łatwo się pogubić w logice klas CSS. No i jak patrzę na projekty w branży, to .toggleClass() jest stosowane praktycznie wszędzie tam, gdzie chodzi o responsywną zmianę interfejsu klienta bez potrzeby pisania rozbudowanego JavaScriptu."
  },
  {
    "id": "inf04-419",
    "kat": "mobile",
    "tresc": "Który z poniższych przykładów stanowi aplikację mobilną wykorzystującą bazę danych?",
    "odpowiedzi": [
      "Aplikacja gromadząca listę kontaktów użytkownika",
      "Aplikacja wyświetlająca lokalny czas",
      "Aplikacja kalkulator",
      "Aplikacja do robienia zdjęć"
    ],
    "poprawna": 0,
    "wyjasnienie": "Aplikacja przechowująca listę kontaktów użytkownika korzysta z bazy danych do przechowywania, odczytywania i zarządzania danymi. Tego typu aplikacje mobilne muszą efektywnie zarządzać dużą ilością danych i zapewniać ich szybki dostęp. Bazy danych, takie jak SQLite czy Firebase, są szeroko stosowane w aplikacjach mobilnych, umożliwiając przechowywanie kontaktów, wiadomości, notatek i innych informacji użytkownika. Dzięki bazom danych możliwe jest także synchronizowanie danych pomiędzy urządzeniami i przechowywanie ich w chmurze."
  },
  {
    "id": "inf04-420",
    "kat": "testy",
    "tresc": "Który z wymienionych kroków wchodzi w skład testowania aplikacji?",
    "odpowiedzi": [
      "Debugowanie kodu w celu znalezienia błędów",
      "Opracowywanie interfejsu graficznego",
      "Projektowanie bazy danych",
      "Kompilowanie aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Debugowanie kodu w celu znalezienia błędów to jeden z kluczowych etapów testowania aplikacji. Proces ten polega na uruchamianiu programu w trybie debugowania, co pozwala na śledzenie jego działania linijka po linijce i identyfikowanie miejsc, w których występują błędy. Debugowanie umożliwia analizowanie wartości zmiennych, śledzenie przepływu programu i wykrywanie nieoczekiwanych zachowań, co jest niezbędne do usunięcia błędów i poprawy wydajności aplikacji. Narzędzia do debugowania, takie jak Visual Studio, PyCharm czy Chrome DevTools, pozwalają na dokładne testowanie kodu na różnych etapach jego rozwoju, co znacząco skraca czas naprawy błędów i zwiększa jakość oprogramowania."
  },
  {
    "id": "inf04-421",
    "kat": "web",
    "tresc": "Który z języków programowania jest najczęściej wykorzystywany do budowania aplikacji internetowych po stronie serwera?",
    "odpowiedzi": [
      "PHP",
      "HTML",
      "JavaScript",
      "CSS"
    ],
    "poprawna": 0,
    "wyjasnienie": "PHP to jeden z najczęściej używanych języków programowania do tworzenia aplikacji webowych po stronie serwera. Jest to język skryptowy, który umożliwia dynamiczne generowanie treści stron internetowych, zarządzanie sesjami użytkowników, obsługę formularzy oraz integrację z bazami danych. PHP napędza popularne systemy zarządzania treścią (CMS), takie jak WordPress, Joomla czy Drupal. Dzięki swojej prostocie, szerokiemu wsparciu społeczności oraz dużej liczbie gotowych bibliotek i frameworków (np. Laravel), PHP pozostaje jednym z czołowych języków backendowych. PHP pozwala również na szybkie wdrażanie aplikacji i jest kompatybilny z wieloma serwerami WWW, co czyni go uniwersalnym wyborem w budowie aplikacji webowych."
  },
  {
    "id": "inf04-422",
    "kat": "cpp",
    "tresc": "Kod funkcji  wykonaj() :",
    "odpowiedzi": [
      "konkretny element (argument) jest obecny w tablicy liczb całkowitych",
      "wszystkie elementy w tablicy są równe wartości przekazanego argumentu",
      "w tablicy liczb całkowitych znajdują się jedynie wartości 4, 15, -2, 9, 202",
      "przekazany argument mieści się w zakresie od 0 do 4"
    ],
    "poprawna": 0,
    "wyjasnienie": "Funkcja przechodzi pętlą po wszystkich elementach tablicy T i porównuje każdy z nich z argumentem, zwracając true od razu po znalezieniu dopasowania, a false, gdy żaden element się nie zgadza, czyli sprawdza obecność podanej wartości w tablicy.",
    "trescHtml": "Kod funkcji <code>wykonaj()</code>:\n<pre>bool wykonaj(int argument)\n{\n    int T[] = {4,15,-2,9,202};\n    for(int i=0;i&lt;5;i++)\n    {\n        if(T[i]==argument)\n            return true;\n    }\n    return false;\n}\n</pre>\nJaką funkcję spełnia ta funkcja?"
  },
  {
    "id": "inf04-423",
    "kat": "sql",
    "tresc": "W jaki sposób można ograniczyć problemy społeczne wynikające z nadmiernego używania internetu?",
    "odpowiedzi": [
      "Zachować równowagę pomiędzy relacjami w sieci a tymi w rzeczywistości",
      "Unikać spotkań z ludźmi w realnym świecie",
      "Zwiększać czas spędzany przy ekranie",
      "Całkowicie wycofać się z aktywności wirtualnych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Utrzymywanie równowagi między relacjami online i offline to kluczowy element zapobiegania problemom społecznym wynikającym z nadmiernego korzystania z internetu. Przeplatanie kontaktów wirtualnych z interakcjami twarzą w twarz wzmacnia więzi społeczne i poprawia umiejętności komunikacyjne. Równowaga między życiem cyfrowym a rzeczywistym pozwala unikać izolacji społecznej i wspiera rozwój empatii oraz zdolności interpersonalnych. Jest to szczególnie ważne w kontekście młodzieży, która może być bardziej podatna na negatywne skutki nadmiernej ekspozycji na treści online."
  },
  {
    "id": "inf04-424",
    "kat": "algo",
    "tresc": "Która z poniższych metod najlepiej nadaje się do wizualnego przedstawienia procesu decyzyjnego?",
    "odpowiedzi": [
      "Drzewo decyzyjne",
      "Pseudokod",
      "Lista kroków",
      "Schemat blokowy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Drzewo decyzyjne to rzeczywiście najlepsza metoda wizualnego przedstawienia procesu decyzyjnego, ponieważ zostało stworzone dokładnie w tym celu. Jego struktura hierarchiczna idealnie oddaje naturę podejmowania decyzji - zaczynamy od głównego problemu, a następnie rozgałęziamy się na kolejne możliwości w zależności od wybranych opcji. Drzewo decyzyjne pozwala na przejrzyste zobrazowanie wszystkich możliwych ścieżek, jakie może obrać proces w zależności od podjętych wyborów. Każdy węzeł reprezentuje punkt decyzyjny, gałęzie symbolizują dostępne opcje, a liście pokazują końcowe rezultaty. Dzięki temu można łatwo analizować konsekwencje każdej decyzji i porównywać różne scenariusze. Ta metoda znajduje szerokie zastosowanie w biznesie, medycynie, informatyce oraz analizie ryzyka. Pamiętaj o tej wiedzy - umiejętność wyboru odpowiedniego narzędzia wizualizacji jest kluczowa w pracy analitycznej."
  },
  {
    "id": "inf04-425",
    "kat": "mobile",
    "tresc": "Kod przedstawiony w języku XML/XAML określa: <Switch\n    android:id = \"@+id/switch1\"\n    android:layout_width = \"wrap_content\"\n    android:layout_height = \"wrap_content\"\n    android:background = \"#00ffff\"\n    android:text = \"Switch\"\n    tools:layout_editor_absoluteX = \"176dp\"\n    tools:layout_editor_absoluteY = \"389dp\" />",
    "odpowiedzi": [
      "przełącznik",
      "listę rozwijaną",
      "suwak",
      "stepper"
    ],
    "poprawna": 0,
    "wyjasnienie": "Znacznik Switch w opisie layoutu Androida, z atrybutami takimi jak text czy background, tworzy przełącznik, czyli kontrolkę pozwalającą użytkownikowi ustawić stan włączony lub wyłączony."
  },
  {
    "id": "inf04-426",
    "kat": "testy",
    "tresc": "Algorytm zaprezentowany w zadaniu można zrealizować w języku Java wykorzystując instrukcję",
    "odpowiedzi": [
      "while",
      "if",
      "switch",
      "try"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pętla while w języku Java jest idealna do implementacji algorytmów, które wymagają wielokrotnego wykonywania bloku kodu dopóki określony warunek logiczny pozostaje prawdziwy. W przedstawionym schemacie blokowym widzimy iteracyjny proces, który zaczyna się od przypisania wartości 2 do zmiennej number, a następnie kontynuuje dodawanie 2 do tej zmiennej tak długo, jak długo jej wartość nie osiągnie 10. Struktura ta jest typowym przykładem problemu, który najlepiej rozwiązać za pomocą pętli while. Wyrażenie warunkowe number != 10 jest sprawdzane przed każdą iteracją pętli, co umożliwia zakończenie pętli w momencie, gdy warunek przestaje być prawdziwy. To podejście jest zgodne z dobrymi praktykami programistycznymi, które zalecają minimalizowanie niepotrzebnych obliczeń i zwiększanie czytelności kodu. Pętle while są często stosowane w sytuacjach, gdy liczba iteracji nie jest z góry znana i zależy od dynamicznie zmieniających się warunków, co czyni je wszechstronnym narzędziem w wielu aplikacjach, od przetwarzania danych po kontrolę przepływu w symulacjach komputerowych. Praktyczna znajomość pętli pozwala na efektywne rozwiązywanie problemów w złożonych projektach informatycznych.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53886.jpg"
    }
  },
  {
    "id": "inf04-427",
    "kat": "bhp",
    "tresc": "Jakie są główne różnice między środowiskiem RAD (Rapid Application Development) a klasycznymi IDE w odniesieniu do aplikacji mobilnych?",
    "odpowiedzi": [
      "RAD pozwala na szybsze budowanie aplikacji dzięki narzędziom do wizualnego designu i automatycznego generowania kodu",
      "RAD koncentruje się wyłącznie na procesie debugowania aplikacji",
      "RAD nie obsługuje interfejsu użytkownika",
      "RAD działa tylko na urządzeniach z systemem iOS"
    ],
    "poprawna": 0,
    "wyjasnienie": "RAD (Rapid Application Development) umożliwia szybsze tworzenie aplikacji mobilnych dzięki narzędziom do wizualnego projektowania i automatycznego generowania kodu. RAD koncentruje się na iteracyjnym podejściu do rozwoju oprogramowania, w którym prototypy są budowane i testowane w krótkich cyklach, co pozwala na szybkie dostosowywanie aplikacji do zmieniających się wymagań użytkowników. W kontekście aplikacji mobilnych, RAD skraca czas tworzenia poprzez graficzne narzędzia do budowy interfejsów, gotowe komponenty oraz integrację z backendem. Frameworki RAD, takie jak OutSystems, Mendix czy Flutter, pozwalają na szybkie wdrażanie i modyfikację aplikacji mobilnych, co znacząco zwiększa efektywność programistów."
  },
  {
    "id": "inf04-428",
    "kat": "web",
    "tresc": "Jakie jest podstawowe zadanie wykorzystania frameworka Node.js w aplikacjach internetowych?",
    "odpowiedzi": [
      "Zarządzanie aplikacjami serwerowymi i realizacja przetwarzania asynchronicznego",
      "Kreowanie graficznego interfejsu użytkownika",
      "Weryfikacja API",
      "Budowanie aplikacji mobilnych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Node.js to w zasadzie takie środowisko, które pozwala na uruchamianie JavaScriptu na serwerze. Dzięki temu można budować różne aplikacje serwerowe i radzić sobie z asynchronicznym przetwarzaniem. Fajnie, że Node.js może obsługiwać wiele połączeń jednocześnie, co sprawia, że nadaje się do aplikacji, które mają dużo użytkowników, jak czaty czy różne API. Jest to dość wydajne rozwiązanie dzięki architekturze opartej na zdarzeniach, więc nie zajmuje za dużo zasobów. Co ciekawe, używając Node.js, można pisać kod zarówno na serwerze, jak i na kliencie, co jest naprawdę dużą oszczędnością czasu."
  },
  {
    "id": "inf04-429",
    "kat": "testy",
    "tresc": "Jednym z rodzajów testów funkcjonalnych, które można przeprowadzić na aplikacji webowej, jest ocena",
    "odpowiedzi": [
      "poprawności wyświetlanych elementów aplikacji",
      "poziomu optymalizacji kodu aplikacji",
      "wydajności aplikacji",
      "bezpieczeństwa aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Testy funkcjonalne w aplikacji webowej są super ważne, bo sprawdzają, czy wszystko działa jak należy. Mówiąc prościej, chodzi o to, żeby zobaczyć, czy wszystkie elementy na stronie są wyświetlane prawidłowo, jak przyciski i formularze. To też dotyczy tego, jak użytkownicy wchodzą w interakcję z różnymi częściami strony. Moim zdaniem, dobrze przeprowadzone testy mogą naprawdę poprawić doświadczenie użytkownika."
  },
  {
    "id": "inf04-430",
    "kat": "web",
    "tresc": "Jakie jest fundamentalne zagadnienie w projektowaniu aplikacji w architekturze klient-serwer?",
    "odpowiedzi": [
      "Użycie serwera jako głównego miejsca przetwarzania danych",
      "Funkcjonowanie aplikacji wyłącznie w trybie offline",
      "Brak podziału na role klienta i serwera",
      "Przeniesienie wszystkich obliczeń na stronę klienta"
    ],
    "poprawna": 0,
    "wyjasnienie": "Użycie serwera jako centralnego miejsca przetwarzania danych jest kluczowym elementem architektury klient-serwer. Serwer pełni rolę centralnego punktu, który zarządza żądaniami klientów, przechowuje dane i zapewnia odpowiedzi na zapytania. Taki model zapewnia większe bezpieczeństwo danych, ułatwia zarządzanie zasobami i umożliwia skalowanie aplikacji w miarę wzrostu liczby użytkowników. Architektura klient-serwer jest szeroko stosowana w aplikacjach webowych, systemach bankowych oraz usługach chmurowych, gdzie konieczna jest centralizacja danych i ich ochrona."
  },
  {
    "id": "inf04-431",
    "kat": "sql",
    "tresc": "Które z wymienionych stwierdzeń najtrafniej charakteryzuje klasę bazową?",
    "odpowiedzi": [
      "Klasa, która zapewnia wspólne atrybuty i metody dla klas pochodnych",
      "Klasa, która nie może być dziedziczona",
      "Klasa, która dziedziczy z klasy pochodnej",
      "Klasa, która zawsze zawiera metody wirtualne"
    ],
    "poprawna": 0,
    "wyjasnienie": "Klasa bazowa to klasa, która dostarcza wspólne pola i metody dla klas pochodnych. Definiuje ogólną funkcjonalność, która może być rozszerzana lub modyfikowana przez klasy dziedziczące. Dzięki temu programowanie obiektowe umożliwia wielokrotne wykorzystanie kodu, co prowadzi do jego większej modularności i czytelności. Klasa bazowa często zawiera metody wirtualne, które mogą być nadpisywane przez klasy pochodne, co pozwala na dostosowanie funkcjonalności do konkretnych potrzeb. Przykładem jest klasa 'Pojazd', która posiada metody takie jak 'Jedz()' czy 'Zatrzymaj()', a klasy pochodne, np. 'Samochód' lub 'Rower', rozszerzają tę funkcjonalność."
  },
  {
    "id": "inf04-432",
    "kat": "sprzet",
    "tresc": "Co to jest zasięg (scope) zmiennej w programowaniu?",
    "odpowiedzi": [
      "Obszar kodu, w którym zmienna jest dostępna",
      "Czas życia zmiennej podczas wykonywania programu",
      "Maksymalny zakres wartości, jakie może przyjąć zmienna danego typu",
      "Ilość pamięci, jaką zmienna zajmuje podczas wykonywania programu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zasięg (scope) zmiennej w programowaniu odnosi się do obszaru kodu, w którym dana zmienna jest dostępna i może być używana. W praktyce oznacza to, że zmienne mogą być zdefiniowane lokalnie w funkcjach lub blokach kodu, co oznacza, że są dostępne tylko w tym określonym kontekście. Na przykład, zmienna zdefiniowana wewnątrz funkcji nie będzie dostępna na zewnątrz tej funkcji. Taki mechanizm sprawia, że kod jest bardziej zorganizowany i zmniejsza ryzyko konfliktów nazw, co jest szczególnie istotne w większych projektach. Zasięg zmiennej można podzielić na zasięg lokalny i zasięg globalny. Zmienne globalne są dostępne w całym kodzie, natomiast lokalne ograniczają swoje działanie do funkcji, w której zostały zadeklarowane. Praktyczne wykorzystanie zasięgu zmiennych pomaga w utrzymaniu porządku w kodzie oraz w unikaniu niezamierzonych błędów wynikających z ponownego użycia nazw zmiennych. Dobrą praktyką jest ograniczanie zasięgu zmiennych do jak najmniejszych bloków, aby zwiększyć czytelność i kontrolę nad kodem. Zrozumienie zasięgu zmiennych jest kluczowe dla programistów, aby tworzyć efektywne i łatwe w utrzymaniu aplikacje."
  },
  {
    "id": "inf04-433",
    "kat": "cpp",
    "tresc": "Który z poniższych wzorców projektowych jest używany do tworzenia pojedynczej instancji klasy w całej aplikacji?",
    "odpowiedzi": [
      "Singleton",
      "Observer",
      "Decorator",
      "Factory"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wzorzec projektowy Singleton jest kluczowym rozwiązaniem w sytuacjach, gdy chcemy zapewnić istnienie tylko jednej instancji danej klasy w całej aplikacji. Singleton kontroluje instancję wewnętrznie, co oznacza, że niezależnie od tego, ile razy próbujemy stworzyć obiekt tej klasy, zawsze otrzymamy ten sam obiekt. W praktyce, wzorzec ten jest szeroko stosowany w sytuacjach, gdzie zarządzanie zasobami, takimi jak połączenia z bazą danych czy konfiguracyjne obiekty, musi być centralizowane. Przykładowo, przy użyciu wzorca Singleton możemy mieć jeden obiekt zarządzający połączeniem z bazą danych, co redukuje nadmiarowe zasoby i zwiększa wydajność. Istotne jest jednak, aby zaimplementować Singleton zgodnie z zasadami wielowątkowości, aby uniknąć problemów w aplikacjach równoległych, co jest zgodne z najlepszymi praktykami branżowymi. Dodatkowo, wzorzec ten podkreśla znaczenie zarządzania stanem aplikacji oraz przestrzegania zasad odpowiedzialności klas, co wspiera czystość i utrzymanie kodu."
  },
  {
    "id": "inf04-434",
    "kat": "projekt",
    "tresc": "Zaprezentowany diagram Gantta odnosi się do projektu IT. Przy założeniu, że każdy członek zespołu dysponuje wystarczającymi umiejętnościami do realizacji każdego z zadań oraz że do każdego zadania można przypisać jedynie jedną osobę, która poświęci na zadanie pełny dzień pracy, to minimalna liczba członków zespołu powinna wynosić:",
    "odpowiedzi": [
      "2 osoby",
      "5 osób",
      "4 osoby",
      "1 osobę"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybrana odpowiedź jest trafna, bo minimalna liczba członków zespołu wynosi właśnie 2 osoby. W projekcie przedstawionym na diagramie Gantta, kluczowe jest zwrócenie uwagi na to, ile zadań nakłada się w danym tygodniu - a nie łączna liczba zadań. Największe obciążenie zespołu wypada na okresy, gdzie równolegle realizowane są dwa zadania, np. w pierwszym tygodniu są to Projekt aplikacji i Grafika, później w ostatnim tygodniu dwie aplikacje: front-end i back-end. W żadnym momencie nie występuje potrzeba, by więcej niż dwie osoby pracowały równolegle nad różnymi zadaniami. To bardzo praktyczna sytuacja - w realnych projektach IT planuje się obłożenie pracą właśnie przez analizę diagramu Gantta, by nie generować sztucznego przestoju lub nadmiaru ludzi. Moim zdaniem taka optymalizacja zespołu to podstawa w IT, bo pozwala ograniczyć koszty i lepiej zarządzać zasobami. Warto pamiętać, że zgodnie z dobrymi praktykami zarządzania projektami, np. w metodykach PMBOK czy Prince2, zawsze analizuje się ścieżki krytyczne i równoległość zadań, dokładnie w taki sposób, żeby nie dublować niepotrzebnie rąk do pracy. Świetnie, jeśli już na etapie planowania potrafisz to zauważyć i wyciągnąć praktyczne wnioski - to naprawdę przydaje się potem przy rozpisywaniu harmonogramów na czasach rzeczywistych projektów.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53760.jpg"
    }
  },
  {
    "id": "inf04-435",
    "kat": "sql",
    "tresc": "Który z poniższych formatów jest najczęściej używany do wymiany danych w aplikacjach webowych?",
    "odpowiedzi": [
      "JSON",
      "CSV",
      "YAML",
      "XML"
    ],
    "poprawna": 0,
    "wyjasnienie": "JSON (JavaScript Object Notation) jest najczęściej używanym formatem wymiany danych w aplikacjach webowych ze względu na swoją prostotę, czytelność oraz łatwość w integracji z JavaScript. JSON jest lekki i pozwala na szybkie przetwarzanie danych, co czyni go idealnym wyborem w kontekście nowoczesnych aplikacji webowych, które często korzystają z technologii AJAX do komunikacji z serwerem. Przykładem zastosowania JSON może być przesyłanie danych z serwera do przeglądarki w aplikacjach SPA (Single Page Applications), gdzie asynchroniczne żądania wymagają formatu, który można łatwo zdeserializować na obiekt JavaScript. JSON wspiera zagnieżdżone struktury danych i kolekcje, co pozwala na modelowanie złożonych relacji między danymi. Ponadto, jego popularność doprowadziła do rozwoju wielu bibliotek i narzędzi, które ułatwiają pracę z tym formatem, takich jak `JSON.parse()` i `JSON.stringify()` w JavaScript. W związku z tym, JSON stał się de facto standardem dla wymiany danych w ekosystemie webowym, co potwierdzają również standardy takie jak REST, które często wykorzystują właśnie ten format do komunikacji z API."
  },
  {
    "id": "inf04-436",
    "kat": "sql",
    "tresc": "Która z poniższych struktur danych jest najbardziej odpowiednia do przechowywania unikalnych elementów?",
    "odpowiedzi": [
      "Zbiór (Set)",
      "Kolejka priorytetowa",
      "Sekwencja",
      "Tablica"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zbiór, czyli Set, to taki specjalny rodzaj struktury danych, który trzyma tylko unikalne elementy. To znaczy, że nie znajdziesz tam powtórzeń - jak masz listę użytkowników czy tagów, to świetnie, bo zbiór to idealnie rozwiązuje. Jest przy tym bardzo szybki w operacjach jak dodawanie, usuwanie czy wyszukiwanie. To dlatego zbory są używane w różnych algorytmach, zwłaszcza gdy chodzi o przetwarzanie dużych ilości danych i zarządzanie unikalnymi zasobami. Fajna sprawa, nie?"
  },
  {
    "id": "inf04-437",
    "kat": "oop",
    "tresc": "Jakie działanie związane z klasą abstrakcyjną jest niedozwolone?",
    "odpowiedzi": [
      "Utworzenie instancji tej klasy",
      "Określenie metody wirtualnej",
      "Definiowanie pól publicznych",
      "Rozszerzanie tej klasy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Klasy abstrakcyjne w programowaniu obiektowym to fundament, który umożliwia wprowadzenie abstrakcji i polimorfizmu. Ich głównym celem jest zdefiniowanie wspólnego interfejsu dla klas pochodnych, natomiast nie można tworzyć ich instancji. Przykładem może być klasa abstrakcyjna 'Pojazd', która definiuje metody takie jak 'przyspiesz' i 'hamuj', ale sama nie ma implementacji tych metod. Klasy, które dziedziczą po 'Pojazd', takie jak 'Samochód' czy 'Motocykl', implementują te metody, co umożliwia ich użycie. Zgodnie z zasadami SOLID, klasa abstrakcyjna powinna być używana jako baza dla innych klas, a nie jako samodzielny obiekt. W związku z tym, próbując stworzyć instancję klasy abstrakcyjnej, napotkamy błąd kompilacji. Takie zachowanie jest zgodne z wieloma językami programowania, takimi jak Java, C# czy C++, gdzie klasy abstrakcyjne są kluczowym elementem budowy hierarchii klas oraz wzorów projektowych."
  },
  {
    "id": "inf04-438",
    "kat": "cpp",
    "tresc": "W zestawieniu zaprezentowano doświadczenie zawodowe pracowników firmy IT. Do stworzenia aplikacji front-end powinien/powinna zostać wyznaczony/a",
    "odpowiedzi": [
      "Krzysztof",
      "Ewa",
      "Patryk",
      "Anna"
    ],
    "poprawna": 0,
    "wyjasnienie": "Do stworzenia aplikacji front-endowej, czyli warstwy interfejsu z dynamiczną logiką po stronie klienta, potrzebna jest znajomość frameworka JavaScript, a nie tylko statycznego HTML/CSS czy narzędzi graficznych, dlatego najbardziej odpowiednią osobą jest Krzysztof, znający Angulara.",
    "trescHtml": "W zestawieniu zaprezentowano doświadczenie zawodowe pracowników firmy IT. Do stworzenia aplikacji front-end powinien/powinna zostać wyznaczony/a <br><br> <table><thead><tr><th>Pracownik</th><th>Znajomość technologii lub programów</th></tr></thead><tbody><tr><td>Anna</td><td>Inkscape, Corel Draw</td></tr><tr><td>Krzysztof</td><td>Angular</td></tr><tr><td>Patryk</td><td>HTML, CSS</td></tr><tr><td>Ewa</td><td>Django, .NET</td></tr></tbody></table>"
  },
  {
    "id": "inf04-439",
    "kat": "sql",
    "tresc": "Jaki rodzaj licencji umożliwia dowolne zmienianie oraz rozpowszechnianie kodu źródłowego?",
    "odpowiedzi": [
      "Licencja GNU GPL",
      "Licencja OEM",
      "Licencja komercyjna",
      "Licencja shareware"
    ],
    "poprawna": 0,
    "wyjasnienie": "Licencja GNU GPL (General Public License) pozwala na swobodne modyfikowanie i rozpowszechnianie kodu źródłowego, pod warunkiem, że wszelkie zmiany i modyfikacje są również udostępniane na tych samych zasadach. Jest to jedna z najbardziej znanych licencji open-source, która gwarantuje wolność użytkownikom oprogramowania w zakresie jego analizy, modyfikacji oraz redystrybucji. Licencja ta promuje współpracę i transparentność w świecie oprogramowania, umożliwiając społeczności wspólny rozwój projektów i eliminując ograniczenia wynikające z licencji zamkniętych."
  },
  {
    "id": "inf04-440",
    "kat": "cpp",
    "tresc": "Jakiego kodu dotyczy treść wygenerowana w trakcie działania programu Java?",
    "odpowiedzi": [
      "Kodu 4",
      "Kodu 1",
      "Kodu 2",
      "Kodu 3"
    ],
    "poprawna": 0,
    "wyjasnienie": "W przypadku kodu 4 mamy do czynienia z operatorem modulo zastosowanym na zmiennych x i y. Wiąże się to z próbą podziału przez zero co w języku Java skutkuje wygenerowaniem wyjątku java.lang.ArithmeticException. Przykładowo jeśli y wynosi zero to operacja x % y jest niedozwolona i spowoduje wyjątek. Rozumienie jak bezpiecznie wykonywać operacje arytmetyczne w Javie jest kluczowe dla unikania takich błędów. Zgodnie z dobrymi praktykami należy zawsze sprawdzać wartości zmiennych przed wykonaniem operacji matematycznych które mogą prowadzić do błędów wykonania programu. Ważne jest aby stosować techniki obsługi wyjątków try-catch które pozwalają na przechwycenie i odpowiednie zarządzanie błędami. Używanie odpowiednich testów jednostkowych może pomóc w wcześniejszym wykryciu takich problemów co jest standardem w branży programistycznej. Zrozumienie obsługi błędów w programowaniu pozwala na tworzenie bardziej niezawodnych i odpornych na błędy aplikacji co jest istotnym aspektem pracy profesjonalnego programisty.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53850.jpg"
    }
  },
  {
    "id": "inf04-441",
    "kat": "cpp",
    "tresc": "Zmienna o typie logicznym może mieć następujące wartości:",
    "odpowiedzi": [
      "true, false",
      "0 oraz każda liczba całkowita",
      "trzy dowolne liczby naturalne",
      "1, -1"
    ],
    "poprawna": 0,
    "wyjasnienie": "Typ logiczny (boolean) może przyjąć jedynie dwie wartości: true (prawda) i false (fałsz). Jest to fundamentalna zasada w programowaniu, ponieważ zmienne logiczne są podstawą operacji warunkowych, pętli oraz sterowania przepływem programu. W językach takich jak C++, Java, Python i wielu innych, wartości logiczne pozwalają na budowanie złożonych struktur decyzyjnych. Dzięki nim programista może precyzyjnie kontrolować, które fragmenty kodu zostaną wykonane, co jest kluczowe w implementacji algorytmów oraz walidacji danych."
  },
  {
    "id": "inf04-442",
    "kat": "web",
    "tresc": "Jakie są główne cechy architektury klient-serwer?",
    "odpowiedzi": [
      "Dane są przechowywane i przetwarzane na serwerze, a klient wysyła żądania i odbiera odpowiedzi",
      "Komunikacja odbywa się bezpośrednio między urządzeniami klienckimi",
      "Każdy klient funkcjonuje niezależnie od pozostałych",
      "Serwer pełni rolę pasywnego odbiorcy danych od klientów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Architektura klient-serwer to model, w którym dane są przechowywane i przetwarzane na serwerze, a klient wysyła żądania i odbiera odpowiedzi. Model ten umożliwia centralizację zasobów, co prowadzi do łatwiejszego zarządzania aplikacjami i zwiększonego bezpieczeństwa. Klient-serwer jest podstawą działania aplikacji webowych, usług sieciowych oraz baz danych. Dzięki temu architektura ta umożliwia wielu użytkownikom jednoczesny dostęp do tych samych danych, co czyni ją wydajnym rozwiązaniem dla rozproszonych systemów informatycznych. Serwery mogą obsługiwać różne rodzaje klientów, takie jak przeglądarki, aplikacje mobilne czy urządzenia IoT, co sprawia, że jest to wszechstronny model stosowany w wielu branżach."
  },
  {
    "id": "inf04-443",
    "kat": "cpp",
    "tresc": "Który z wymienionych elementów stanowi przykład zbiorowej ochrony?",
    "odpowiedzi": [
      "Ekran akustyczny",
      "Zatyczki do uszu",
      "Kask ochronny",
      "Okulary ochronne"
    ],
    "poprawna": 0,
    "wyjasnienie": "Ekran akustyczny to przykład środka ochrony zbiorowej, który redukuje poziom hałasu w miejscu pracy, chroniąc większą grupę pracowników jednocześnie. Środki ochrony zbiorowej mają na celu eliminowanie zagrożeń u źródła i zabezpieczanie całego środowiska pracy, a nie pojedynczych osób. Ekrany akustyczne są często stosowane w zakładach produkcyjnych, gdzie hałas maszyn może przekraczać dopuszczalne normy. Dzięki nim można zmniejszyć poziom hałasu i poprawić komfort pracy, bez konieczności wyposażania każdego pracownika w ochronniki słuchu. Środki ochrony zbiorowej są bardziej efektywne w długoterminowej perspektywie, ponieważ zmniejszają ryzyko dla wszystkich pracowników na danym stanowisku."
  },
  {
    "id": "inf04-444",
    "kat": "testy",
    "tresc": "W standardzie dokumentacji testów oprogramowania IEEE 829-1998 opisany jest dokument, który zawiera dane o tym, jakie przypadki testowe były wykorzystane, przez kogo i czy zakończyły się sukcesem. Co to jest?",
    "odpowiedzi": [
      "Dziennik Testów",
      "Plan Testów",
      "Raport Podsumowujący Testy",
      "Specyfikacja Procedury Testowej"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dokładnie - Dziennik Testów to ten dokument z IEEE 829-1998, który ma za zadanie rejestrować, które przypadki testowe zostały wykonane, przez kogo, kiedy oraz jaki był ich rezultat. Z mojego doświadczenia to jest taka codzienna „księga kucharska” testera - wpisujesz co zrobiłeś, o której i czy poszło zgodnie z planem. W prawdziwych projektach dziennik testów bywa nieoceniony: pozwala w każdej chwili wrócić do szczegółów, zweryfikować kto co testował i dlaczego test przerwano, a nawet rozliczać się z czasu pracy. To podstawa rozliczalności (ang. traceability) procesu testowania, co jest szczególnie ważne przy audytach czy testach dla klientów z branż regulowanych, np. medycyna czy bankowość. Sam standard IEEE 829-1998 bardzo konkretnie określa, jakie dane mają się tam znaleźć - to nie tylko „odhaczenie”, ale pełna informacja o przebiegu i wyniku każdego testu, ewentualnych problemach czy wyjątkowych sytuacjach. W praktyce, czy to prowadzisz Excela, dokumentację papierową czy system typu JIRA/Xray, dobrze prowadzony dziennik testów pozwala potem zidentyfikować luki w pokryciu przypadków, powtórzyć testy po naprawach czy po prostu udowodnić, że procedura była zgodna z wymaganiami. Warto to sobie wyrobić jako nawyk. Sam nieraz wracałem do starych dzienników, żeby sprawdzić „co poszło nie tak” parę miesięcy wcześniej - bez tego byłaby loteria!"
  },
  {
    "id": "inf04-445",
    "kat": "oop",
    "tresc": "Jakie jest zastosowanie iteratora w zbiorach?",
    "odpowiedzi": [
      "Do iterowania po elementach zbioru",
      "Do usuwania elementów ze zbioru",
      "Do zmiany rodzaju zbioru w trakcie działania aplikacji",
      "Do generowania kopii zbiorów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Iterator w kolekcjach umożliwia przechodzenie przez elementy kolekcji w określonym porządku. Jest to abstrakcyjny obiekt, który pozwala na iterowanie po różnych strukturach danych, takich jak listy, wektory czy zbiory, bez konieczności znajomości ich wewnętrznej implementacji. Iteratory umożliwiają wykonywanie operacji na elementach kolekcji, takich jak odczyt, modyfikacja lub usuwanie, co czyni je niezwykle użytecznymi w programowaniu obiektowym. Dzięki iteratorom kod staje się bardziej czytelny i mniej podatny na błędy."
  },
  {
    "id": "inf04-446",
    "kat": "testy",
    "tresc": "Czym jest 'refaktoryzacja' w kontekście inżynierii oprogramowania?",
    "odpowiedzi": [
      "Proces modyfikowania kodu w celu poprawy jego struktury bez zmiany funkcjonalności",
      "Optymalizacja wydajności poprzez zmianę algorytmów",
      "Dodawanie nowych funkcji do istniejącego kodu",
      "Usuwanie niepotrzebnych funkcji z kodu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Refaktoryzacja to kluczowy proces w inżynierii oprogramowania pozwalający na modyfikację istniejącego kodu, aby poprawić jego strukturę bez zmieniania zewnętrznego zachowania programu. To podejście jest niezwykle istotne, ponieważ kod, podobnie jak każdy inny twór ludzki, z czasem może stać się trudny do zrozumienia i utrzymania. Refaktoryzacja pomaga utrzymać kod w czystości i zrozumiałości, co jest kluczowe dla długoterminowego rozwoju projektu. Praktyczne przykłady refaktoryzacji obejmują takie działania jak eliminacja powtórzeń w kodzie, zmiana nazw zmiennych na bardziej opisowe, czy też rozdzielanie dużych funkcji na mniejsze, bardziej zrozumiałe fragmenty. Ten proces jest zgodny z zasadami KISS (Keep It Simple, Stupid) i DRY (Don't Repeat Yourself), które są fundamentami dobrych praktyk programistycznych. Moim zdaniem, regularna refaktoryzacja jest jak sprzątanie biurka - początkowo może wydawać się niepotrzebna, ale w dłuższej perspektywie znacznie ułatwia pracę. Warto dodać, że narzędzia takie jak IntelliJ IDEA czy Visual Studio oferują wsparcie dla automatycznej refaktoryzacji, co czyni ten proces bardziej efektywnym."
  },
  {
    "id": "inf04-447",
    "kat": "oop",
    "tresc": "W językach C++ bądź C# termin virtual można wykorzystywać w kontekście",
    "odpowiedzi": [
      "metod klasy",
      "atrybutów klasy",
      "funkcji zaprzyjaźnionych",
      "destruktorów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Słowo kluczowe 'virtual' w C++ i C# służy przede wszystkim do deklarowania metod w klasach, które mogą być nadpisywane przez klasy pochodne. Dzięki temu mechanizmowi możliwa jest polimorfizm, czyli jedna z najważniejszych cech programowania obiektowego. Przykład z życia: gdy masz klasę bazową 'Zwierze' z wirtualną metodą 'DajGlos()', to możesz nadpisać tę metodę w klasach potomnych, takich jak 'Pies' czy 'Kot', i każdy z tych obiektów zareaguje inaczej po wywołaniu tej samej funkcji. To jest bardzo przydatne na co dzień, szczególnie gdy projektujesz rozbudowane systemy, w których klasy dziedziczą po sobie zachowania i interfejsy. Moim zdaniem, w C# sprawa jest trochę bardziej uporządkowana niż w C++, bo tam wszystko z tym 'virtual' i 'override' jest jasno określone. W C++ można się czasem nieźle pomylić, jeśli się zapomni o 'virtual', zwłaszcza przy złożonych hierarchiach dziedziczenia. Dobrą praktyką jest zawsze dodawać 'virtual' do tych metod w klasach, które przewidujesz jako bazowe, nawet jeśli na początku nie planujesz dziedziczenia. To z czasem bardzo ułatwia utrzymanie i rozwijanie kodu. Jeszcze taka ciekawostka - w C++ także destruktory mogą być wirtualne i czasem o tym się zapomina, ale na tym poziomie podstawowym, to właśnie metody klasy są tym, do czego 'virtual' najczęściej się stosuje."
  },
  {
    "id": "inf04-448",
    "kat": "testy",
    "tresc": "Które z poniższych narzędzi służy do analizy wydajności stron internetowych?",
    "odpowiedzi": [
      "Lighthouse",
      "Webpack",
      "Docker",
      "Postman"
    ],
    "poprawna": 0,
    "wyjasnienie": "Lighthouse to narzędzie opracowane przez Google, które służy do audytowania wydajności stron internetowych. Jego głównym celem jest analiza jakości strony w kontekście szybkości ładowania, dostępności oraz SEO. Podczas audytu Lighthouse generuje szczegółowy raport, w którym przedstawione są różne metryki, takie jak czas do pierwszego renderowania, czas ładowania zasobów, a także ocena dostępności elementów strony. Narzędzie to doskonale wpisuje się w obecne standardy branżowe, zachęcając programistów do stosowania najlepszych praktyk. Przykładowo, wykorzystanie Lighthouse pozwala na identyfikację problemów, które mogą wpływać na doświadczenia użytkowników, takich jak zbyt duże obrazy, zbyt skomplikowane skrypty czy brak kompresji zasobów. Dzięki tym informacjom, deweloperzy mogą wprowadzać konkretne zmiany, które przyczynią się do poprawy wydajności strony, co jest kluczowe w kontekście SEO oraz satysfakcji użytkowników."
  },
  {
    "id": "inf04-449",
    "kat": "sql",
    "tresc": "Które z wymienionych działań zwiększa bezpieczeństwo transakcji online?",
    "odpowiedzi": [
      "Weryfikowanie certyfikatów SSL na stronach zajmujących się transakcjami",
      "Udostępnianie informacji o karcie kredytowej w e-mailach",
      "Nieaktualizowanie oprogramowania przeglądarki",
      "Zastosowanie publicznego Wi-Fi do logowania się na konto bankowe"
    ],
    "poprawna": 0,
    "wyjasnienie": "Sprawdzanie certyfikatów SSL na stronach transakcyjnych to jeden z najważniejszych kroków w zapewnieniu bezpieczeństwa transakcji internetowych. Certyfikat SSL szyfruje dane przesyłane między użytkownikiem a serwerem, chroniąc je przed przechwyceniem przez osoby trzecie. Adresy stron z certyfikatem SSL zaczynają się od 'https', co wskazuje na bezpieczne połączenie. Certyfikaty SSL zapewniają integralność danych i są podstawą dla każdej strony internetowej obsługującej płatności lub przechowującej dane użytkowników. Zignorowanie tej kwestii naraża użytkowników na ataki typu man-in-the-middle i phishing."
  },
  {
    "id": "inf04-450",
    "kat": "web",
    "tresc": "Co to jest JWT (JSON Web Token)?",
    "odpowiedzi": [
      "Otwarty standard do bezpiecznego przekazywania danych w formacie JSON",
      "Biblioteka JavaScript do manipulacji danymi JSON",
      "Protokół transferu plików JSON między serwerami",
      "Format kompresji danych JavaScript i HTML w aplikacjach webowych"
    ],
    "poprawna": 0,
    "wyjasnienie": "JWT to otwarty standard opisujący format kompaktowego, podpisanego tokenu w postaci obiektu JSON, wykorzystywany do bezpiecznego przekazywania danych między stronami."
  },
  {
    "id": "inf04-451",
    "kat": "testy",
    "tresc": "Co to jest ESLint?",
    "odpowiedzi": [
      "Narzędzie do statycznej analizy kodu i identyfikacji problemów w kodzie JavaScript",
      "Kompilator kodu ECMAScript do starszych wersji JavaScript",
      "System zarządzania zależnościami w projektach Node.js",
      "Framework do testowania aplikacji napisanych w JavaScript"
    ],
    "poprawna": 0,
    "wyjasnienie": "ESLint to zaawansowane narzędzie do statycznej analizy kodu, które koncentruje się na identyfikacji problemów w kodzie JavaScript. Jego głównym celem jest poprawa jakości kodu poprzez wykrywanie potencjalnych błędów oraz niezgodności ze standardami programowania. ESLint pozwala programistom na definiowanie reguł dotyczących stylu kodu, co ułatwia utrzymanie spójności w projekcie. Narzędzie to wspiera również proces refaktoryzacji kodu, co jest kluczowe dla długoterminowej wydajności aplikacji. Przykładowo, jeśli programista użyje zmiennej, która nie została wcześniej zdefiniowana, ESLint ostrzeże go przed tym błędem, co może zapobiec krytycznym awariom w aplikacji. ESLint jest zgodny z popularnymi standardami, takimi jak Airbnb czy Google JavaScript Style Guide, co czyni go wszechstronnym narzędziem, które można łatwo dostosować do indywidualnych potrzeb zespołu. Dzięki integracji z popularnymi edytorami kodu, takimi jak Visual Studio Code, programiści mogą na bieżąco otrzymywać informacje zwrotne na temat jakości swojego kodu, co przyspiesza proces programowania i zwiększa efektywność pracy zespołowej."
  },
  {
    "id": "inf04-452",
    "kat": "cpp",
    "tresc": "Przyjmując, że opisana hierarchia klas właściwie odzwierciedla figury geometryczne i każda figura ma zdefiniowaną metodę do obliczania pola, to w której klasie można znaleźć deklarację metody liczPole()?",
    "odpowiedzi": [
      "figura",
      "trapez",
      "trójkąt",
      "czworokąt"
    ],
    "poprawna": 0,
    "wyjasnienie": "Deklaracja metody liczPole() powinna znajdować się w klasie bazowej, czyli w tym przypadku w klasie „figura”. To podejście jest zgodne z zasadami programowania obiektowego i tzw. polimorfizmem. Dzięki temu każda klasa dziedzicząca po „figurze” jest zobowiązana do własnej implementacji tej metody. To bardzo praktyczne rozwiązanie, bo umożliwia tworzenie ogólnych kolekcji (np. List), które mogą przechowywać obiekty różnych figur, a następnie wywoływać liczPole() na każdym z nich bez zastanawiania się, jakiego typu to dokładnie obiekt. Z mojego doświadczenia wynika, że tak właśnie projektuje się API i biblioteki geometryczne - klasa bazowa narzuca kontrakt, a szczegóły są po stronie konkretnych figur. Warto dodać, że zgodnie z dobrymi praktykami, do deklarowania takich metod używa się słowa kluczowego „abstract”, co jasno komunikuje, że metoda musi być uzupełniona w klasach potomnych. Takie podejście mocno ułatwia rozbudowę kodu, np. kiedy chcemy dodać nowy typ figury, wystarczy, że nadpiszemy liczPole(). Moim zdaniem to jeden z najfajniejszych przykładów, jak dobrze przemyślana architektura kodu oszczędza czas i nerwy programistom.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53789.jpg"
    }
  },
  {
    "id": "inf04-453",
    "kat": "web",
    "tresc": "Która z poniższych nie jest prawidłową metodą zarządzania stanem w React?",
    "odpowiedzi": [
      "React.stateManager",
      "useState hook",
      "Context API",
      "Redux"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź \"React.stateManager\" jest poprawna, ponieważ ta nazwa nie odnosi się do żadnej znanej metody zarządzania stanem w React. W rzeczywistości, React oferuje różne techniki do zarządzania stanem, takie jak Redux, Context API oraz hook useState. Redux to popularna biblioteka, która pozwala na centralizację stanu aplikacji, co ułatwia zarządzanie dużymi zbiorami danych oraz ich synchronizację pomiędzy komponentami. Context API umożliwia dzielenie się danymi w całej aplikacji bez konieczności przekazywania propsów przez wiele poziomów komponentów, co zwiększa czytelność i efektywność kodu. Hook useState to prosty sposób na lokalne zarządzanie stanem w komponentach funkcyjnych, co jest bardzo przydatne w przypadku prostych interakcji. Te narzędzia są zgodne z najlepszymi praktykami w branży i pomagają w tworzeniu skalowalnych oraz łatwych w utrzymaniu aplikacji."
  },
  {
    "id": "inf04-454",
    "kat": "oop",
    "tresc": "Zaprezentowany fragment kodu w języku C# tworzy hasło. Wskaż zdanie PRAWDZIWE dotyczące charakterystyki tego hasła: var random =new Random();\nstring pulaZnakow =\"abcdefghijklmnopqrstuwxyzABCDEFGHIJKLMNOPQRSTUWXYZ0123456789\";\n\nint dlPuli =pulaZnakow.Length -1;\nchar znak;\nstring wynik =\"\";\n\nfor(int i =0;i <8;i++)  {\n    znak =pulaZnakow[random.Next(0,dlPuli)];\n    wynik +=znak;\n}",
    "odpowiedzi": [
      "Może zawierać małe i wielkie litery oraz cyfry",
      "Może zawierać zarówno małe, jak i wielkie litery, cyfry oraz symbole",
      "Jest maksymalnie 7-znakowe, co wynika z wartości zmiennej i",
      "Ma co najmniej 8 znaków oraz zawiera małe i wielkie litery oraz cyfry"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zmienna pulaZnakow to połączony ciąg małych liter, wielkich liter oraz cyfr, a pętla osiem razy losuje pojedynczy znak z tej puli za pomocą metody Next generatora liczb losowych i dopisuje go do wyniku. Ponieważ każdy znak jest losowany niezależnie z całego zbioru znaków, powstałe hasło może zawierać w dowolnej kombinacji zarówno małe, jak i wielkie litery oraz cyfry. Kod nie wymusza obecności znaków specjalnych ani nie gwarantuje wystąpienia wszystkich trzech typów znaków jednocześnie, dlatego poprawne jest stwierdzenie mówiące jedynie o możliwości ich wystąpienia."
  },
  {
    "id": "inf04-455",
    "kat": "bhp",
    "tresc": "Resuscytacja krążeniowo-oddechowa polega na realizowaniu",
    "odpowiedzi": [
      "30 ucisków klatki piersiowej oraz 2 oddechy ratunkowe",
      "15 ucisków klatki piersiowej oraz 3 oddechy ratunkowe",
      "10 ucisków klatki piersiowej oraz 5 oddechów ratunkowych",
      "20 ucisków klatki piersiowej oraz 1 oddech ratunkowy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Resuscytacja krążeniowo-oddechowa (RKO) w obecnych wytycznych Europejskiej Rady Resuscytacji polega właśnie na wykonywaniu 30 ucisków klatki piersiowej na przemian z 2 oddechami ratunkowymi. Taki schemat jest rekomendowany zarówno dla dorosłych, jak i dzieci (poza niemowlętami i sytuacjami szczególnymi), bo zapewnia optymalną perfuzję mózgu i serca, a jednocześnie daje szansę na dostarczenie tlenu do organizmu. Gdyby skrócić liczbę ucisków albo oddechów, efektywność spada, a szansa przeżycia jest mniejsza. Ja zawsze powtarzam, że praktyka czyni mistrza - jak ćwiczyliśmy na fantomach, to właśnie ten rytm: 30 ucisków, potem 2 szybkie oddechy, bez zbędnych przerw. Praktycznie, w stresie łatwo się pogubić, ale jak sobie utrwalicie ten schemat, działa automatycznie. Warto wiedzieć, że uciski muszą być na głębokość około 5-6 cm u dorosłych, z częstotliwością co najmniej 100-120 na minutę - to jest kluczowe dla skuteczności. Z mojego doświadczenia wynika, że najczęściej popełnianym błędem jest zbyt płytkie uciskanie i zbyt długie przerwy na oddechy, warto to poćwiczyć. Kiedy nie chce się robić oddechów (np. obawa przed zakażeniem), można prowadzić tylko uciski, ale pełne RKO daje największe szanse. Takie podejście jest sprawdzone praktycznie na całym świecie i jak dla mnie, nie ma sensu kombinować z innymi proporcjami."
  },
  {
    "id": "inf04-456",
    "kat": "oop",
    "tresc": "Które z poniższych zdań najlepiej określa funkcję zaprzyjaźnioną w ramach klasy?",
    "odpowiedzi": [
      "Funkcja, która ma dostęp do prywatnych pól i metod klasy, z którą jest zaprzyjaźniona",
      "Funkcja, która pozwala na dziedziczenie wielokrotne",
      "Funkcja, która uruchamia się automatycznie po stworzeniu obiektu",
      "Funkcja, która jest statyczna i nie ma możliwości modyfikacji pól klasy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Funkcja zaprzyjaźniona (ang. friend function) to funkcja, która ma dostęp do prywatnych i chronionych pól oraz metod klasy, mimo że nie jest jej częścią. Służy do realizacji operacji wymagających bezpośredniego dostępu do wewnętrznych elementów klasy, ale bez naruszania zasad hermetyzacji. Przykład w C++: `class Konto { private: double saldo; friend void wyswietlSaldo(Konto k); }`. Funkcja `wyswietlSaldo` może odczytać pole `saldo`, mimo że jest ono prywatne. Funkcje zaprzyjaźnione są używane, gdy konieczna jest bliska współpraca między klasami lub funkcjami, ale nie chcemy nadmiernie otwierać interfejsu klasy."
  },
  {
    "id": "inf04-457",
    "kat": "sql",
    "tresc": "Klasa Mieszkaniec zawiera atrybuty: imie, nazwisko, ulica, nrDomu, rokUrodzenia. W tej klasie umieszczono opisane poniżej konstruktory (zapisano jedynie typy argumentów). Do tworzenia obiektu za pomocą konstruktora kopiującego wykorzystany będzie konstruktor określony w punkcie",
    "odpowiedzi": [
      "Mieszkaniec(Mieszkaniec&);",
      "Mieszkaniec();",
      "Mieszkaniec(string, string, string, int, int);",
      "Mieszkaniec(string, string);"
    ],
    "poprawna": 0,
    "wyjasnienie": "Konstruktor kopiujący to taka fajna metoda, która pozwala nam stworzyć nowy obiekt, będący kopią innego obiektu tej samej klasy. To naprawdę ważny element w programowaniu obiektowym, bo dzięki niemu możemy tworzyć nowe instancje bez konieczności ręcznego wpisywania wartości pól. Taki konstruktor kopiujący dba o to, żeby dane były spójne i integralne, co jest super istotne, zwłaszcza przy obiektach, które mają wskaźniki lub potrzebują dynamicznie przydzielanej pamięci."
  },
  {
    "id": "inf04-458",
    "kat": "cpp",
    "tresc": "Który z wymienionych poniżej typów danych stanowi przykład typu stałoprzecinkowego?",
    "odpowiedzi": [
      "int",
      "decimal",
      "double",
      "float"
    ],
    "poprawna": 0,
    "wyjasnienie": "Typ danych 'int' (integer) to przykład typu stałoprzecinkowego, który przechowuje liczby całkowite. Stałoprzecinkowe typy danych są podstawą w programowaniu, ponieważ pozwalają na efektywne przechowywanie wartości bez części ułamkowej, co przyspiesza obliczenia i redukuje zużycie pamięci. Typ 'int' jest szeroko stosowany w językach takich jak C, C++, Java i Python, a jego główną zaletą jest szybkość operacji arytmetycznych oraz przewidywalność wyników. Stałoprzecinkowe typy danych znajdują zastosowanie w algorytmach, systemach sterowania i aplikacjach embedded, gdzie precyzja obliczeń jest kluczowa."
  },
  {
    "id": "inf04-459",
    "kat": "oop",
    "tresc": "W języku Java wyjątek ArrayIndexOutOfBoundsException występuje, gdy następuje próba dostępu do elementu tablicy, którego",
    "odpowiedzi": [
      "indeks jest równy lub większy od rozmiaru tablicy",
      "indeks mieści się w zakresie od 0 do n-1, gdzie n oznacza rozmiar tablicy",
      "wartość przewyższa jego indeks",
      "wartość przekracza rozmiar tablicy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wyjątek ArrayIndexOutOfBoundsException w Javie to taki klasyk, na który łatwo się naciąć, zwłaszcza gdy operujesz na tablicach dynamicznie lub masz jakieś pętle i zapomnisz o poprawnych granicach. Ta odpowiedź jest prawidłowa, bo w języku Java indeksowanie tablic zaczyna się od 0, a ostatni poprawny indeks to zawsze rozmiar tablicy minus jeden. Jeśli próbujesz dostać się do elementu, którego indeks jest równy lub większy od rozmiaru tablicy, silnik uruchomieniowy Javy od razu rzuci ten wyjątek. Przykład? Masz tablicę int[] t = new int[5]; i próbujesz odwołać się do t[5] albo t[10] - nie zadziała, bo legalne są tylko indeksy 0, 1, 2, 3, 4. Moim zdaniem to jeden z tych wyjątków, które wyraźnie pokazują, jak ważne jest zabezpieczanie kodu i stosowanie praktyk takich jak sprawdzanie długości tablicy przed dostępem do jej elementów. W profesjonalnym kodzie, zwłaszcza komercyjnym, nie zostawia się takich rzeczy przypadkowi - często stosuje się pętle typu for (int i = 0; i < array.length; i++), żeby mieć pewność, że nigdzie nie wyjedziemy poza zakres. Dobra praktyka to też wykorzystywanie narzędzi jak testy jednostkowe, żeby wyłapywać takie błędy. Warto pamiętać, że ten wyjątek jest unchecked, czyli nie musisz go łapać w kodzie, ale dobrze jest rozumieć, że jego pojawienie się oznacza błąd w logice programu. Osobiście uważam, że jeśli ktoś raz się na tym przejedzie, to już zawsze sprawdza rozmiar tablicy przed dostępem - taka nauczka na całe życie programisty."
  },
  {
    "id": "inf04-460",
    "kat": "sprzet",
    "tresc": "Który z wymienionych parametrów określa prędkość procesora?",
    "odpowiedzi": [
      "Częstotliwość taktowania",
      "Wielkość pamięci podręcznej",
      "Rodzaj złącza",
      "Liczba rdzeni"
    ],
    "poprawna": 0,
    "wyjasnienie": "Częstotliwość taktowania procesora, wyrażana najczęściej w gigahercach (GHz), jest kluczowym parametrem opisującym szybkość działania jednostki centralnej. Określa, ile cykli zegara procesor jest w stanie wykonać w ciągu jednej sekundy. Wyższa częstotliwość oznacza większą ilość operacji, które procesor może przetworzyć w danym czasie, co bezpośrednio wpływa na jego wydajność. Przykładowo, procesor o częstotliwości 3,0 GHz może wykonać 3 miliardy cykli na sekundę, co sprawia, że jest w stanie przeprowadzać bardziej skomplikowane obliczenia i efektywniej zarządzać zadaniami. W praktyce jednak sama częstotliwość nie jest jedynym wskaźnikiem wydajności; istotne są też inne czynniki, takie jak architektura procesora, liczba rdzeni czy szybkość pamięci RAM. Standardy, takie jak Intel Core i9 czy AMD Ryzen 5000, dostarczają informacji na temat maksymalnej częstotliwości taktowania, co pozwala konsumentom lepiej dobierać sprzęt do swoich potrzeb. Warto również zauważyć, że wielu nowoczesnych procesorów stosuje technologię Turbo Boost, która pozwala na chwilowe zwiększenie częstotliwości w celu uzyskania lepszej wydajności przy intensywnych obciążeniach."
  },
  {
    "id": "inf04-461",
    "kat": "testy",
    "tresc": "Wskaż termin, który w języku angielskim odnosi się do \"testów wydajnościowych\"?",
    "odpowiedzi": [
      "performance testing",
      "security testing",
      "unit testing",
      "integration testing"
    ],
    "poprawna": 0,
    "wyjasnienie": "Testy wydajnościowe, czyli performance testing, to coś, co naprawdę warto mieć na uwadze. Dzięki nim możemy sprawdzić, jak nasza aplikacja działa pod dużym obciążeniem i jak szybko odpowiada na różne żądania. Moim zdaniem, to kluczowy aspekt, zwłaszcza jeśli planujemy, żeby nasza aplikacja miała wielu użytkowników. W końcu, nikt nie lubi czekać, aż coś się załaduje!"
  },
  {
    "id": "inf04-462",
    "kat": "projekt",
    "tresc": "Co to jest git rebase?",
    "odpowiedzi": [
      "Technika integracji zmian z jednej gałęzi do drugiej przez przeniesienie lub połączenie sekwencji commitów",
      "Narzędzie do rozwiązywania konfliktów między plikami",
      "Metoda tworzenia kopii zapasowej repozytorium",
      "Polecenie do tworzenia nowego repozytorium"
    ],
    "poprawna": 0,
    "wyjasnienie": "Git rebase to technika stosowana w systemach kontroli wersji, która umożliwia integrację zmian z jednej gałęzi do drugiej poprzez przeniesienie lub połączenie sekwencji commitów. W praktyce, rebase pozwala na 'przeniesienie' commitów z gałęzi roboczej na szczyt gałęzi docelowej, co skutkuje liniowym historią commitów. Taka struktura jest bardziej przejrzysta i ułatwia śledzenie wprowadzonych zmian. Przykładem zastosowania może być sytuacja, gdy pracujesz nad nową funkcjonalnością w gałęzi feature, a w międzyczasie na gałęzi main wprowadzono istotne poprawki. Wykonując rebase na swojej gałęzi feature, możesz szybko zintegrować zmiany z main, co pozwala na uniknięcie problemów z późniejszym scaleniem. Rebase jest zgodny z dobrymi praktykami branżowymi, ponieważ wspiera utrzymanie czystej historii projektu. Należy jednak pamiętać, że rebase zmienia historię, co sprawia, że nie powinno się go stosować na publicznych gałęziach, aby nie komplikować pracy innych deweloperów."
  },
  {
    "id": "inf04-463",
    "kat": "algo",
    "tresc": "Który z wymienionych algorytmów jest algorytmem opartym na iteracji?",
    "odpowiedzi": [
      "BubbleSort",
      "DFS (przeszukiwanie w głąb)",
      "QuickSort",
      "Fibonacci (rekurencyjnie)"
    ],
    "poprawna": 0,
    "wyjasnienie": "Bubble Sort to klasyczny przykład algorytmu iteracyjnego, który sortuje elementy tablicy poprzez wielokrotne porównywanie i zamianę sąsiadujących elementów. Algorytm ten działa w pętlach, aż wszystkie elementy zostaną odpowiednio uporządkowane. Chociaż jest jednym z najprostszych algorytmów sortowania, jego złożoność O(n^2) czyni go mniej efektywnym dla dużych zbiorów danych. Bubble Sort jest często wykorzystywany w nauczaniu podstaw algorytmiki, ponieważ łatwo zrozumieć jego działanie i implementację. Pomimo niskiej efektywności, bywa stosowany w przypadkach, gdy liczba elementów jest niewielka lub zbiór danych jest wstępnie posortowany."
  },
  {
    "id": "inf04-464",
    "kat": "sprzet",
    "tresc": "Jakie są kluczowe różnice pomiędzy strukturą (struct) a unią (union) w języku C?",
    "odpowiedzi": [
      "Struktura przechowuje wiele wartości równocześnie, unia tylko jedną",
      "Unia umożliwia dynamiczne przypisywanie typów danych, struktura natomiast nie",
      "Unia nie jest obsługiwana przez kompilatory współczesnych języków",
      "Struktura wymaga więcej miejsca w pamięci niż unia"
    ],
    "poprawna": 0,
    "wyjasnienie": "Główna różnica między strukturą ('struct') a unią ('union') w języku C polega na sposobie przechowywania danych. Struktura przechowuje wszystkie pola jednocześnie, przydzielając każdemu z nich osobne miejsce w pamięci, natomiast unia używa wspólnej przestrzeni pamięci dla wszystkich swoich pól - w danym momencie można przechowywać tylko jedną wartość. Unia jest bardziej efektywna pod względem pamięci, ale mniej wszechstronna, ponieważ zmiana wartości jednego pola nadpisuje pozostałe. Struktury są powszechnie wykorzystywane w aplikacjach, gdzie konieczne jest przechowywanie wielu niezależnych danych, podczas gdy unie są używane do oszczędzania pamięci."
  },
  {
    "id": "inf04-465",
    "kat": "cpp",
    "tresc": "Podana deklaracja zmiennych w języku JAVA zawiera String imie =\"Anna\";\nshort wiek =12;\nint i =0;\nchar plec ='K';\nboolean jestUczniem =true;",
    "odpowiedzi": [
      "jedną zmienną typu tekstowego, dwie całkowite, jedną znakową i jedną logiczną",
      "jedną zmienną typu tekstowego, jedną rzeczywistą, jedną całkowitą, jedną znakową oraz jedną logiczną",
      "dwie zmienne typu tekstowego, dwie całkowite oraz jedną logiczną",
      "dwie zmienne o typie strukturalnym"
    ],
    "poprawna": 0,
    "wyjasnienie": "String jest typem tekstowym, short i int to dwa różne typy całkowitoliczbowe, char przechowuje pojedynczy znak, a boolean wartość logiczną, więc zestaw deklaracji zawiera po jednej zmiennej tekstowej, znakowej i logicznej oraz dwie zmienne całkowite."
  },
  {
    "id": "inf04-466",
    "kat": "oop",
    "tresc": "Jakiego kwalifikatora powinno się użyć dla metody, aby umożliwić do niej dostęp jedynie z wnętrza tej klasy oraz klas dziedziczących, a także, by metoda ta nie była dostępna w żadnej funkcji?",
    "odpowiedzi": [
      "protected",
      "private",
      "public",
      "reinterpret_cast"
    ],
    "poprawna": 0,
    "wyjasnienie": "Słowo kluczowe protected to w programowaniu obiektowym zdecydowanie ciekawa sprawa - i, szczerze mówiąc, bardzo przydatne narzędzie, jeśli chodzi o kontrolę dostępu do metod i pól w klasach. Wybierając protected, dajesz znać kompilatorowi, że dana metoda ma być dostępna tylko wewnątrz tej klasy i przez klasy pochodne, czyli dziedziczące. To oznacza, że kod spoza tej hierarchii (na przykład zwykłe funkcje czy metody innych klas) nie będzie mógł się do niej „dobrać”, nawet jeśli bardzo by chciał. W praktyce często korzysta się z protected, gdy projektujesz klasy bazowe i chcesz, żeby pewne operacje były do dyspozycji tylko dla klas dziedziczących, ale już nie dla całego świata. Przykładowo, możesz mieć klasę Figure i w niej metodę protected calculateArea(), którą nadpisują konkretne figury, ale nie chcesz, żeby ktoś poza tym drzewem dziedziczenia się do niej odwołał. To podejście daje większą elastyczność niż private (bo pozwala na dostęp potomkom), ale jednocześnie lepszą kontrolę niż public. Moim zdaniem, stosowanie protected to bardzo dobra praktyka, gdy wiesz, że chcesz zabezpieczyć metody, ale nie chcesz ich zupełnie „zamykać” tylko dla pojedynczej klasy. Warto też pamiętać, że to rozwiązanie promuje tzw. hermetyzację - czyli jedną z kluczowych zasad OOP, co jest mocno doceniane w profesjonalnych projektach."
  },
  {
    "id": "inf04-467",
    "kat": "cpp",
    "tresc": "Jak zostanie przedstawiony poniższy kod XAML?",
    "odpowiedzi": [
      "Rysunek 4",
      "Rysunek 2",
      "Rysunek 3",
      "Rysunek 1"
    ],
    "poprawna": 0,
    "wyjasnienie": "W przedstawionym kodzie XAML widoczna jest struktura składająca się z kilku elementów UI ułożonych w pionowym StackLayout co skutkuje wyświetleniem ich w pionowej kolejności. Pierwszym elementem jest Entry z placeholderem Imię a kolejnym Entry z placeholderem Nazwisko co determinuje obecność dwóch pól tekstowych tak jak w Rysunku 4. Następnie w kodzie znajduje się poziomy StackLayout z etykietą Zgoda RODO i przełącznikiem ustawionym na wartość true co oznacza że przełącznik jest domyślnie włączony. To również odpowiada widokowi na Rysunku 4. Kolejny element to Slider z ustawionymi kolorami MinimumTrackColor i MaximumTrackColor co pozwala na zmianę koloru paska suwaka co również jest widoczne w Rysunku 4. Na końcu znajduje się Button z tekstem Zapisz i jest to jedyny przycisk w całym układzie co także zgadza się z Rysunkiem 4. Rozumienie kodu XAML i jego renderowania jest kluczowe w tworzeniu aplikacji mobilnych ponieważ pozwala na precyzyjne określenie wyglądu i funkcjonalności interfejsu użytkownika i jest zgodne z najlepszymi praktykami w projektowaniu UI.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53883.jpg"
    }
  },
  {
    "id": "inf04-468",
    "kat": "web",
    "tresc": "Które z poniższych narzędzi jest używane do statycznej analizy kodu JavaScript?",
    "odpowiedzi": [
      "ESLint",
      "Webpack",
      "Babel",
      "Jest"
    ],
    "poprawna": 0,
    "wyjasnienie": "ESLint to narzędzie służące do statycznej analizy kodu JavaScript, które pomaga programistom w identyfikacji błędów, niezgodności z konwencjami kodowania oraz problemów z wydajnością. Jego główną zaletą jest możliwość dostosowania reguł analizy do indywidualnych potrzeb projektu, co czyni go bardzo elastycznym narzędziem. W praktyce, korzystając z ESLint, możesz skonfigurować reguły, które będą zintegrowane z twoim edytorem kodu, co pozwala na bieżąco otrzymywać informacje o problemach w kodzie. To znacznie poprawia jakość pisania kodu i przyspiesza proces code review. Ponadto, ESLint wspiera różne biblioteki i frameworki, takie jak React czy Vue, co czyni go uniwersalnym rozwiązaniem w ekosystemie JavaScript. Warto również zaznaczyć, że regularne stosowanie ESLint może pomóc zespołom programistycznym w utrzymaniu spójności kodu oraz ułatwia pracę nowym członkom zespołu, którzy mogą szybko zrozumieć zasady panujące w projekcie."
  },
  {
    "id": "inf04-469",
    "kat": "projekt",
    "tresc": "Który z wymienionych dokumentów jest najczęściej stosowany w zarządzaniu pracą zespołu Scrum?",
    "odpowiedzi": [
      "Product backlog",
      "Specyfikacja techniczna",
      "Diagram Gantta",
      "Lista zasobów ludzkich"
    ],
    "poprawna": 0,
    "wyjasnienie": "Product backlog to taki ważny dokument w Scrumie, właściwie to serce całego projektu. Zawiera listę funkcji, które chcemy mieć w produkcie, a wszystko to jest poukładane według tego, co jest najważniejsze. Fajnie, że ten dokument jest żywy - zmienia się w miarę jak rozwija się projekt i dostajemy nowe info od klienta. Dzięki temu zespół może się skupić na tym, co naprawdę ma znaczenie, a to sprawia, że dostarczamy wartość w rytm iteracji. Ta elastyczność backlogu to mega atut, bo pozwala na szybkie reagowanie na zmiany w wymaganiach, a to w dzisiejszym świecie projektowym jest kluczowe."
  },
  {
    "id": "inf04-470",
    "kat": "projekt",
    "tresc": "Jakie funkcje realizuje polecenie \"git clone\"?",
    "odpowiedzi": [
      "Tworzy lokalną kopię już istniejącego repozytorium",
      "Łączy dwa branche w repozytorium",
      "Rejestruje zmiany w historii repozytorium",
      "Usuwa zdalne repozytorium"
    ],
    "poprawna": 0,
    "wyjasnienie": "Polecenie \"git clone\" to w zasadzie jedna z pierwszych rzeczy, które poznaje się na początku pracy z Gitem. Służy ono do skopiowania całego istniejącego repozytorium - czyli pobiera zarówno wszystkie pliki, jak i całą historię commitów. To jest ogromnie przydatne, bo nie tylko masz najnowszy kod, ale od razu całą historię zmian, branche, tagi i inne rzeczy. Standardowo używa się tego polecenia, kiedy chcesz zacząć pracę nad projektem, który jest już na jakimś zdalnym serwerze (np. Githubie albo GitLabie). W praktyce wygląda to tak, że podajesz adres repozytorium, wpisujesz \"git clone https://adres.repo.git\" i po kilku chwilach masz pełną kopię projektu u siebie na dysku. Co ciekawe, narzędzie od razu ustawia Ci zdalne połączenie do pierwotnego repozytorium jako \"origin\", więc potem możesz spokojnie wykonywać polecenia typu git fetch, git pull czy git push. Moim zdaniem to super wygodne, bo cała struktura repozytorium, nawet z podfolderami czy nietypowymi ustawieniami, zostaje zachowana. Warto pamiętać, że git clone to nie tylko kopiowanie plików - to pobieranie całej bazy danych Git, więc masz możliwość cofania się w historii czy przeglądania wszystkich commitów lokalnie i offline. Z mojego doświadczenia: często nowi użytkownicy nie doceniają jeszcze, jak ważne jest to, żeby zawsze pracować na pełnej kopii, a nie wycinku repo. To podstawa bezpiecznej i efektywnej pracy zespołowej."
  },
  {
    "id": "inf04-471",
    "kat": "cpp",
    "tresc": "Jaka jest składnia komentarza jednoliniowego w języku Python?",
    "odpowiedzi": [
      "#",
      "\"\"",
      "!",
      "//"
    ],
    "poprawna": 0,
    "wyjasnienie": "Komentarz jednoliniowy w Pythonie zaczynamy od znaku hash, czyli #. To jest taki uniwersalny sposób na szybkie dodanie uwagi lub wyjaśnienia bez wpływu na działanie kodu. Moim zdaniem to bardzo praktyczne - wystarczy po prostu wpisać # i reszta linii jest ignorowana przez interpreter. W dużych projektach często spotyka się krótkie komentarze obok wyrażeń, np. x += 1 # inkrementacja liczby porządkowej. Co ciekawe, Python nie posiada stricte blokowych komentarzy, jak niektóre inne języki (np. /* ... */ w C lub Java), więc hashe naprawdę często się stosuje. To niesamowicie pomaga przy czytelności kodu, szczególnie gdy wracamy do własnych plików po kilku tygodniach albo pracujemy w zespole. PEP 8, czyli oficjalny przewodnik stylu Pythona, zaleca wręcz regularne używanie komentarzy do wyjaśniania „dlaczego” coś robimy, nie tylko „co” robimy. Dobrze napisany komentarz może skrócić czas szukania błędów albo tłumaczenia rozwiązań innym. Z mojego doświadczenia, warto pilnować, by komentarze nie były przestarzałe - łatwo zapomnieć o ich aktualizacji po zmianach w kodzie. Jeśli kiedyś napotkasz kod bez #, a z innymi znakami, to od razu czerwona lampka: to raczej nie jest Python."
  },
  {
    "id": "inf04-472",
    "kat": "projekt",
    "tresc": "Jakie jest najważniejsze działanie w trakcie analizy wymagań klienta przed rozpoczęciem realizacji projektu aplikacji?",
    "odpowiedzi": [
      "Zrozumienie potrzeb biznesowych i oczekiwań klienta",
      "Selekcja języka programowania",
      "Stworzenie diagramu Gantta",
      "Rozdzielenie ról w zespole projektowym"
    ],
    "poprawna": 0,
    "wyjasnienie": "Fajnie, że zauważyłeś, jak ważne jest zrozumienie potrzeb biznesowych i oczekiwań klienta. To kluczowa sprawa przed rozpoczęciem pracy nad projektem aplikacji. Bez tego, nawet najfajniejszy kod może nie spełniać wymagań, a to byłoby szkoda, prawda? Analiza wymagań to nie tylko rozpoznanie celów, ale też spotkania z osobami zaangażowanymi w projekt i zbadanie rynku. Dzięki temu możemy stworzyć aplikację, która naprawdę odpowiada na specyficzne potrzeby, co czyni ją bardziej użyteczną i konkurencyjną. No i oczywiście, jak dobrze określimy, czego potrzebują użytkownicy, to mniej nieporozumień po drodze, a klienci będą bardziej zadowoleni, co zawsze jest na plus."
  },
  {
    "id": "inf04-473",
    "kat": "testy",
    "tresc": "Jakie znaczenie ma pojęcie \"debugowanie\" w kontekście programowania?",
    "odpowiedzi": [
      "Wyszukiwanie i usuwanie błędów w kodzie",
      "Tworzenie nowych funkcjonalności aplikacji",
      "Przygotowywanie dokumentacji kodu",
      "Wdrażanie aplikacji w środowisku produkcyjnym"
    ],
    "poprawna": 0,
    "wyjasnienie": "Debugowanie to proces wyszukiwania i eliminowania błędów (bugów) w kodzie źródłowym programu. Polega na analizowaniu działania aplikacji linia po linii, śledzeniu wartości zmiennych, analizie stosu wywołań i wykrywaniu miejsc, w których program działa niezgodnie z oczekiwaniami. Debugowanie umożliwia programistom szybkie odnajdywanie błędów logicznych, składniowych oraz problemów z wydajnością aplikacji. Narzędzia takie jak Visual Studio, PyCharm, IntelliJ IDEA czy Chrome DevTools oferują zaawansowane funkcje debugowania, takie jak punkty przerwań (breakpoints), krokowe wykonywanie kodu i podgląd pamięci. Proces debugowania jest kluczowy w każdym etapie rozwoju oprogramowania, ponieważ znacząco wpływa na stabilność i jakość finalnego produktu."
  },
  {
    "id": "inf04-474",
    "kat": "algo",
    "tresc": "Algorytmu Euklidesa, przedstawionego na schemacie, należy użyć do obliczenia.",
    "odpowiedzi": [
      "Największego Wspólnego Dzielnika",
      "największego elementu w zbiorze liczb",
      "Najmniejszej Wspólnej Wielokrotności",
      "najmniejszej liczby pierwszej w danym zakresie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Algorytm Euklidesa to klasyczna metoda stosowana do wyznaczania największego wspólnego dzielnika (NWD) dwóch liczb całkowitych. Działa na zasadzie iteracyjnego odejmowania mniejszej liczby od większej aż do momentu, gdy obie liczby staną się równe. Wtedy ta wspólna wartość jest największym wspólnym dzielnikiem. Algorytm jest bardzo efektywny, nawet dla dużych liczb, co czyni go powszechnie stosowanym w praktycznych zastosowaniach, takich jak kryptografia czy optymalizacja komputerowa. W kryptografii, szczególnie w systemach kluczy publicznych, takich jak RSA, obliczanie NWD jest kluczowe dla generowania kluczy. Algorytm Euklidesa jest też podstawą dla bardziej zaawansowanych algorytmów, takich jak rozszerzony algorytm Euklidesa, który umożliwia obliczenie również współczynników liczbowych używanych w teoretycznych dowodach matematycznych. Jego implemetacja jest również często wykorzystywana w bibliotekach matematycznych języków programowania, co świadczy o jego uniwersalności i znaczeniu w dzisiejszej technologii.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53867.jpg"
    }
  },
  {
    "id": "inf04-475",
    "kat": "sql",
    "tresc": "Co oznacza pojęcie MVP w kontekście projektowania aplikacji?",
    "odpowiedzi": [
      "Minimum Viable Product - produkt o minimalnej funkcjonalności zdolny do działania",
      "Multiple Value Platform - platforma wspierająca wiele typów wartości danych",
      "Most Valuable Program - program uznany za najbardziej wartościowy w organizacji",
      "Mobile Virtual Platform - platforma do testowania aplikacji mobilnych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pojęcie Minimum Viable Product (MVP) odnosi się do koncepcji projektowania produktów, która zakłada stworzenie wersji produktu z minimalną funkcjonalnością, zdolnej do spełnienia podstawowych potrzeb użytkowników. Celem MVP jest jak najszybsze wprowadzenie produktu na rynek, co pozwala na zbieranie danych od rzeczywistych użytkowników i dostosowywanie produktu na podstawie ich feedbacku. Tego rodzaju podejście jest zgodne z metodologią Lean Startup, która promuje szybkie cykle iteracyjne i minimalizację ryzyka inwestycyjnego. Przykładem MVP może być aplikacja mobilna, która oferuje tylko najważniejsze funkcje, na przykład możliwość rejestracji i przeglądania treści, zamiast pełnej gamy opcji. Dzięki temu zespół developerski może szybko identyfikować kluczowe potrzeby użytkowników i wprowadzać odpowiednie udoskonalenia. W praktyce MVP pozwala nie tylko na szybsze wprowadzenie produktu na rynek, ale również na optymalizację kosztów i czasów rozwoju, co jest szczególnie istotne w dynamicznie zmieniającym się środowisku technologicznym."
  },
  {
    "id": "inf04-476",
    "kat": "web",
    "tresc": "Który z poniższych nie jest typem danych w języku JavaScript?",
    "odpowiedzi": [
      "Integer",
      "String",
      "Object",
      "Boolean"
    ],
    "poprawna": 0,
    "wyjasnienie": "W języku JavaScript typ danych Integer nie istnieje jako osobny typ. JavaScript używa jednego, uniwersalnego typu numerycznego, który reprezentuje zarówno liczby całkowite, jak i zmiennoprzecinkowe. Wszystkie liczby w JavaScript, niezależnie od tego, czy są to całkowite wartości, czy wartości dziesiętne, są przechowywane jako liczby typu Number. Dla programistów oznacza to, że operacje matematyczne na różnych typach liczb są prostsze, ponieważ nie muszą martwić się o konwersje między typami. Na przykład, jeśli zdefiniujesz zmienną `let x = 5;` i `let y = 10.5;`, możesz bez przeszkód wykonywać operacje takie jak `let suma = x + y;`, która poprawnie zwróci `15.5`. Warto zauważyć, że JavaScript nie obsługuje typów liczbowych takich jak Integer czy Float bezpośrednio, co może być interesującym zagadnieniem, na które warto zwrócić uwagę przy projektowaniu aplikacji. Dzięki temu, JavaScript jest bardziej elastyczny w kontekście różnych operacji matematycznych, stosując zasady IEEE 754 dla liczb zmiennoprzecinkowych."
  },
  {
    "id": "inf04-477",
    "kat": "sql",
    "tresc": "Jakie informacje przedstawia diagram Gantta?",
    "odpowiedzi": [
      "Plan działań w projekcie",
      "Model przepływu danych",
      "Relacje między różnymi projektami",
      "Strukturę plików w projekcie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Diagram Gantta to narzędzie używane do wizualizacji harmonogramu zadań w projekcie. Przedstawia on zadania w układzie osi czasu, co pozwala na łatwe śledzenie terminów, zależności i etapów realizacji projektu. Diagram Gantta jest niezwykle przydatny w dużych projektach, ponieważ ułatwia planowanie zasobów i umożliwia identyfikowanie potencjalnych opóźnień. Dzięki czytelnej formie, managerowie mogą szybko ocenić, które zadania są w trakcie realizacji, a które są opóźnione. Diagramy Gantta są szeroko stosowane w zarządzaniu projektami budowlanymi, IT oraz w planowaniu kampanii marketingowych."
  },
  {
    "id": "inf04-478",
    "kat": "oop",
    "tresc": "Jakie są cechy biblioteki statycznej w zestawieniu z dynamiczną?",
    "odpowiedzi": [
      "Zostaje dodana do pliku wykonywalnego w trakcie kompilacji",
      "Jest wczytywana do pamięci podczas działania aplikacji",
      "Może być zmieniana w czasie działania programu",
      "Nie potrzebuje obecności pliku wykonywalnego"
    ],
    "poprawna": 0,
    "wyjasnienie": "Biblioteka statyczna jest dołączana do pliku wykonywalnego podczas procesu kompilacji. Oznacza to, że jej kod staje się integralną częścią aplikacji, co eliminuje konieczność ładowania jej w czasie wykonywania programu. Tego typu biblioteki charakteryzują się większym rozmiarem pliku wynikowego, ale oferują wyższą wydajność, ponieważ wszystkie funkcje są dostępne lokalnie, bez dodatkowych operacji ładowania. Przykładami bibliotek statycznych są pliki .lib w C/C++."
  },
  {
    "id": "inf04-479",
    "kat": "web",
    "tresc": "Co zostanie wypisane w konsoli po wykonaniu poniższego kodu JavaScript?",
    "odpowiedzi": [
      "20",
      "undefined",
      "ReferenceError",
      "10"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wykonując podany kod JavaScript, otrzymujemy wynik 20 w konsoli. Dzieje się tak, ponieważ obiekt `a` jest przypisany do zmiennej `b`, co oznacza, że obie zmienne wskazują na ten sam obiekt w pamięci. Kiedy zmieniamy właściwość `value` obiektu za pomocą zmiennej `b`, zmiana ta wpływa również na obiekt `a`, ponieważ oba odwołują się do tej samej instancji obiektu. Wartości w JavaScript mogą być przekazywane przez referencję, co oznacza, że manipulując jedną referencją, wpływamy na obiekt, do którego ta referencja odnosi się. Przykład ten ilustruje, jak ważne jest zrozumienie różnicy między typami prymitywnymi (przekazywanymi przez wartość) a obiektami (przekazywanymi przez referencję). W praktyce, taka wiedza jest kluczowa przy pracy z obiektami w JavaScript, zwłaszcza w kontekście zarządzania stanem aplikacji, gdzie modyfikacje obiektów mogą mieć szeroki wpływ na cały system.",
    "trescHtml": "Co zostanie wypisane w konsoli po wykonaniu poniższego kodu JavaScript? <pre>let a = { value: 10 };\nlet b = a;\nb.value = 20;\nconsole.log(a.value);</pre>"
  },
  {
    "id": "inf04-480",
    "kat": "sql",
    "tresc": "Jakie znaczenie ma przystosowanie interfejsu użytkownika do różnych platform?",
    "odpowiedzi": [
      "Gwarantuje optymalne korzystanie z aplikacji na każdym urządzeniu",
      "Usuwa konieczność testowania na różnych platformach",
      "Umożliwia skoncentrowanie się wyłącznie na funkcjonalności aplikacji",
      "Pozwala na unifikację kodu niezależnie od używanej platformy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dostosowanie interfejsu do różnych urządzeń to naprawdę ważna sprawa, żeby wszystko działało jak należy. Aplikacje, które dobrze się przystosowują do różnych ekranów czy systemów, dają lepsze doświadczenie użytkownikom. Użycie takich technik jak responsywny design czy elastyczne układy, jak flexbox czy grid, to super pomysł. Dzięki temu elementy interfejsu same się skalują, a aplikacja wygląda spójnie na telefonach, tabletach i komputerach. Nie ma nic gorszego niż chaotyczny interfejs na różnych urządzeniach, więc to naprawdę kluczowa kwestia."
  },
  {
    "id": "inf04-481",
    "kat": "oop",
    "tresc": "Który z podanych terminów najlepiej odnosi się do składnika statycznego w klasie?",
    "odpowiedzi": [
      "Pole lub metoda, która jest przypisana do klasy, a nie do jej instancji",
      "Zmienna lokalna wewnątrz danej klasy",
      "Funkcja, która wywołuje destruktor danej klasy",
      "Metoda z dostępem ograniczonym tylko do tej samej klasy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Składnik statyczny klasy to pole lub metoda, która należy do klasy jako całości, a nie do konkretnego obiektu. Oznacza to, że istnieje tylko jedna kopia składnika statycznego współdzielona przez wszystkie obiekty tej klasy. Przykład w C++: `class Licznik { public: static int liczbaObiektow; }`. Zmienna `liczbaObiektow` przechowuje liczbę utworzonych instancji klasy i jest wspólna dla wszystkich obiektów. Składniki statyczne są często używane do implementacji liczników, zarządzania zasobami lub przechowywania danych globalnych w obrębie klasy."
  },
  {
    "id": "inf04-482",
    "kat": "web",
    "tresc": "Przedstawiony na filmie kod napisany w języku C++ nie kompiluje się. Co należy zmienić w tym kodzie, aby proces kompilacji wykonał się bez błędów?",
    "odpowiedzi": [
      "dodać deklarację funkcji sprawdz przed funkcją main",
      "poprawnie zapisać warunek w instrukcji if w linii 11, np. sprawdz(x)==true",
      "naprawić błąd w funkcji sprawdz, który polega na braku nawiasów {} w pętli for",
      "zadeklarować zmienną sprawdz przed jej wykorzystaniem w linii 11"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź jest trafna, bo w języku C++ kompilator musi wiedzieć o istnieniu funkcji zanim zostanie ona użyta w kodzie, np. w funkcji main. Bez wcześniejszej deklaracji, kompilator nie zna sygnatury funkcji i nie potrafi zweryfikować wywołania, co skutkuje błędem typu 'implicit declaration of function'. Deklaracja funkcji to taki sygnał informujący kompilator „hej, taka funkcja będzie i będzie przyjmować takie argumenty, a zwracać taki typ”. Praktycznie rzecz biorąc, przed funkcją main wystarczy wpisać np. 'bool sprawdz(int x);', żeby wszystko grało. To szczególnie ważne przy większych projektach czy pracy w zespołach, gdzie pliki nagłówkowe z deklaracjami funkcji są standardem. Pozwala to na lepszą czytelność i porządek w kodzie - kompilator wie, czego się spodziewać, a Ty unikasz dziwnych, trudnych do znalezienia błędów. Moim zdaniem taka organizacja kodu to podstawa, szczególnie jeśli kiedyś będziesz korzystać z bibliotek lub cudzych funkcji - deklaracje są wtedy wręcz obowiązkowe. To zasada, której trzyma się większość zespołów programistycznych i, szczerze mówiąc, sam kilka razy w młodości zapomniałem o deklaracji, przez co debugowanie trwało wieki. Warto od razu wyrobić sobie taki nawyk, bo to oszczędza sporo nerwów i czasu, a kod staje się solidniejszy i bardziej profesjonalny.",
    "media": {
      "kind": "video",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/inf04-482.mp4"
    }
  },
  {
    "id": "inf04-483",
    "kat": "oop",
    "tresc": "W języku Python, jak nazywa się funkcja, która jest wykonywana automatycznie, gdy obiekt jest niszczony?",
    "odpowiedzi": [
      "__del__",
      "__str__",
      "__repr__",
      "__init__"
    ],
    "poprawna": 0,
    "wyjasnienie": "W Pythonie funkcja __del__ to metoda destruktora, która jest wywoływana, gdy obiekt jest niszczony. Jest to część procesu zarządzania pamięcią, gdzie interpreter Pythona automatycznie usuwa obiekty, które nie są już potrzebne, aby zwolnić pamięć. __del__ pozwala na wykonanie dodatkowych czynności przed ostatecznym usunięciem obiektu, takich jak zamknięcie plików czy połączeń sieciowych. Warto jednak pamiętać, że użycie __del__ nie jest zalecane do zarządzania zasobami, ponieważ może prowadzić do trudnych do zdiagnozowania błędów, szczególnie gdy obiekty są usuwane w nieprzewidywalnym momencie. Zamiast tego, lepiej jest używać menedżerów kontekstu (z instrukcją with), które zapewniają bardziej kontrolowane i bezpieczne zwalnianie zasobów. Przykładowo, otwierając plik za pomocą with open('plik.txt', 'r') as f:, masz pewność, że plik zostanie zamknięty poprawnie po zakończeniu bloku kodu, niezależnie od tego, czy wystąpił błąd."
  },
  {
    "id": "inf04-484",
    "kat": "cpp",
    "tresc": "Jakie są różnice między typem łańcuchowym a typem znakowym?",
    "odpowiedzi": [
      "Typ znakowy przechowuje pojedyncze znaki, a łańcuchowy ciągi znaków",
      "Typ łańcuchowy obsługuje liczby całkowite, a znakowy liczby zmiennoprzecinkowe",
      "Typ znakowy przechowuje dane logiczne, a łańcuchowy tekst",
      "Typ łańcuchowy przechowuje pojedyncze znaki, a znakowy długie ciągi znaków"
    ],
    "poprawna": 0,
    "wyjasnienie": "Typ znakowy (char) przechowuje pojedyncze znaki, natomiast typ łańcuchowy (string) przechowuje ciągi znaków. Różnica ta ma kluczowe znaczenie w programowaniu, ponieważ typ 'char' jest używany do operacji na pojedynczych literach, cyfrze lub symbolu, podczas gdy 'string' umożliwia przechowywanie i manipulowanie całymi wyrazami lub zdaniami. W wielu językach 'string' to bardziej złożona struktura danych, która zawiera tablicę znaków (array of characters), co pozwala na efektywną pracę z tekstem i budowanie interaktywnych aplikacji."
  },
  {
    "id": "inf04-485",
    "kat": "bhp",
    "tresc": "Zaprezentowane oznaczenie praw Creative Commons umożliwia bezpłatne wykorzystywanie utworu",
    "odpowiedzi": [
      "w celu dokonywania zmian lub remiksowania",
      "pod warunkiem udostępnienia go na takiej samej licencji",
      "w celach komercyjnych",
      "pod warunkiem zachowania go w pierwotnej formie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź dotycząca możliwości zmiany lub remiksowania utworu jest prawidłowa w kontekście oznaczeń Creative Commons takich jak CC BY lub CC BY-NC. Licencje te umożliwiają korzystanie z utworu w sposób zmieniony czy remiksowany pod warunkiem spełnienia określonych wymogów. CC BY wymaga jedynie przypisania autorstwa, co daje twórcom dużą elastyczność w adaptacji i modyfikacji dzieła, co znajduje zastosowanie w projektach edukacyjnych, artystycznych czy badawczych. Działania takie mogą obejmować tworzenie adaptacji, tłumaczeń, mashupów czy nowych kreatywnych form bazujących na oryginale. CC BY-NC natomiast ogranicza użycie komercyjne, ale nadal zezwala na modyfikacje w niekomercyjnych kontekstach. Remiksowanie muzyki, tworzenie nowych wersji wideo czy projektów graficznych są popularnymi praktykami w społeczności twórców, co promuje innowacje i rozwój kultury open source. Ważne jest, aby użytkownicy byli świadomi warunków licencji i poprawnie przypisywali autorstwo, co nie tylko spełnia wymogi prawne, ale również wspiera etos współpracy i uczciwości w społeczności twórczej. Zaangażowanie w twórczość w oparciu o licencje Creative Commons przyczynia się do propagowania wiedzy i kultury oraz wspiera zrównoważony rozwój społeczności twórczych.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53877.jpg"
    }
  },
  {
    "id": "inf04-486",
    "kat": "sprzet",
    "tresc": "Jaką rolę odgrywa pamięć operacyjna (RAM) w komputerowym systemie?",
    "odpowiedzi": [
      "Tymczasowe magazynowanie danych i instrukcji dla procesora",
      "Trwałe przechowywanie systemu operacyjnego",
      "Zarządzanie transferem danych pomiędzy urządzeniami wejścia/wyjścia",
      "Umożliwienie tworzenia kopii zapasowej danych użytkownika"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pamięć operacyjna, znana jako RAM (Random Access Memory), odgrywa kluczową rolę w funkcjonowaniu systemu komputerowego. Jej głównym zadaniem jest tymczasowe przechowywanie danych i instrukcji, które są niezbędne dla procesora w trakcie wykonywania programów. Kiedy uruchamiamy aplikację, jej kod oraz dane są ładowane z pamięci masowej (np. dysku twardego) do pamięci RAM, co umożliwia szybki dostęp do nich przez procesor. Dzięki dużej prędkości działania pamięć operacyjna znacząco przyspiesza procesy obliczeniowe, ponieważ operacje na danych przechowywanych w RAM są wielokrotnie szybsze niż na danych znajdujących się na dysku twardym. Współczesne komputery często wyposażone są w kilka gigabajtów pamięci RAM, co pozwala na efektywne zarządzanie wieloma uruchomionymi aplikacjami jednocześnie. Standardy takie jak DDR4 i DDR5 określają nie tylko wydajność, ale również szybkość przesyłania danych, co ma kluczowe znaczenie w kontekście wydajności systemu komputerowego. W efekcie, pamięć operacyjna jest niezbędna do płynnego działania systemu operacyjnego oraz aplikacji, a jej pojemność i szybkość mają bezpośredni wpływ na ogólną wydajność komputera."
  },
  {
    "id": "inf04-487",
    "kat": "projekt",
    "tresc": "Który z etapów umożliwia zwiększenie efektywności aplikacji przed jej wydaniem?",
    "odpowiedzi": [
      "Optymalizacja kodu",
      "Dodawanie komentarzy do kodu",
      "Tworzenie interfejsu graficznego",
      "Testowanie jednostkowe"
    ],
    "poprawna": 0,
    "wyjasnienie": "Optymalizacja kodu to kluczowy etap poprawy wydajności aplikacji przed jej publikacją. Polega na eliminacji zbędnych operacji, poprawie algorytmów oraz minimalizacji użycia zasobów, co pozwala na szybsze działanie aplikacji i zmniejszenie jej zapotrzebowania na pamięć. Optymalizacja kodu obejmuje również refaktoryzację, czyli przekształcenie kodu w bardziej czytelną i efektywną formę bez zmiany jego funkcjonalności. Dzięki optymalizacji aplikacje działają płynniej, szybciej się ładują i oferują lepsze doświadczenie użytkownika, co ma kluczowe znaczenie dla SEO oraz pozycjonowania aplikacji w wyszukiwarkach. Dodatkowo, zoptymalizowany kod jest łatwiejszy w utrzymaniu i rozwijaniu, co przekłada się na długoterminowe korzyści dla zespołu deweloperskiego."
  },
  {
    "id": "inf04-488",
    "kat": "algo",
    "tresc": "Prezentowana metoda jest realizacją algorytmu:",
    "odpowiedzi": [
      "odwracającego ciąg",
      "wyszukującego literę w ciągu",
      "sprawdzającego, czy dany ciąg jest palindromem",
      "sortującego ciąg od znaku o najniższym kodzie ASCII do znaku o najwyższym kodzie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pętla iteruje po indeksach ciągu od ostatniego do pierwszego znaku i dokleja każdy kolejny znak do wyniku, co w efekcie tworzy napis w odwrotnej kolejności niż oryginalny.",
    "trescHtml": "Prezentowana metoda jest realizacją algorytmu:<pre>public static String fun1(String str) {\n    String output = &quot; &quot;;\n    for (var i = (str.length() - 1); i &gt;= 0; i--)\n        output += str.charAt(i);\n    return output;\n}</pre>"
  },
  {
    "id": "inf04-489",
    "kat": "cpp",
    "tresc": "Jakie ma znaczenie operator \"==\" w języku C++?",
    "odpowiedzi": [
      "Porównanie dwóch wartości",
      "Negacja logiczna",
      "Przypisanie wartości do zmiennej",
      "Zwiększenie wartości zmiennej o 1"
    ],
    "poprawna": 0,
    "wyjasnienie": "Operator `==` w języku C++ oraz w wielu innych językach programowania, takich jak Java, Python czy JavaScript, jest używany do porównywania dwóch wartości. Jeśli wartości są równe, zwracana jest wartość logiczna `true`, w przeciwnym razie `false`. Operator ten jest niezbędny w instrukcjach warunkowych i pętlach, umożliwiając programowi podejmowanie decyzji na podstawie porównań. Przykładem użycia jest `if (a == b)`, co oznacza: jeśli zmienna `a` jest równa zmiennej `b`, wykonaj określony blok kodu."
  },
  {
    "id": "inf04-490",
    "kat": "cpp",
    "tresc": "Jakie wyrażenie logiczne powinno być użyte, aby zweryfikować, czy zmienna x zawiera wartości ujemne lub znajduje się w zakresie (10, 100)?",
    "odpowiedzi": [
      "(x > 10 && x < 100) || x < 0",
      "(x > 10 || x < 100) && x < 0",
      "x > 10 || x < 100 || x < 0",
      "(x < 0) && (x > 10 && x < 100)"
    ],
    "poprawna": 0,
    "wyjasnienie": "To wyrażenie logiczne: (x > 10 && x < 100) || x < 0 jest najtrafniejsze, bo dokładnie oddaje założone warunki: zmienna x powinna być ujemna lub znajdować się w zakresie od 10 do 100 (bez tych wartości granicznych, czyli przedział otwarty). Z mojego doświadczenia wynika, że takie podejście jest stosowane wszędzie tam, gdzie istotne są szczegółowe warunki - np. w walidacji danych wejściowych czy podczas filtrowania w bazach danych. Operator || gwarantuje, że jeśli chociaż jeden z warunków jest prawdziwy (czyli x jest mniejsze od 0 lub należy do przedziału 10-100), całe wyrażenie zwróci true. Warto też pamiętać, że zastosowanie operatora && wewnątrz nawiasu zapewnia, że oba warunki (x > 10 oraz x < 100) muszą być spełnione jednocześnie, czyli x leży pomiędzy tymi liczbami. Odpowiedniki takiego zapisu znajdziesz praktycznie w każdym języku programowania - od Javy po Pythona. Branżowe standardy jasno wskazują na czytelność i jednoznaczność warunków logicznych, szczególnie jeśli kod ma być utrzymywany przez inne osoby lub przez nas samych za kilka miesięcy. Uważam, że precyzyjne formułowanie wyrażeń tego typu to podstawa dobrego programisty - naprawdę warto się tego trzymać, bo później mniej błędów wychodzi na produkcji, a kod jest dużo łatwiej przetestować. Często spotykam się z przypadkami, gdzie ktoś pomija nawiasy lub źle łączy operatory i potem są problemy z błędami logicznymi, dlatego warto wyrobić sobie taki nawyk dokładnego zapisywania warunków."
  },
  {
    "id": "inf04-491",
    "kat": "sql",
    "tresc": "Co to jest ORM w kontekście programowania?",
    "odpowiedzi": [
      "Object-Relational Mapping - technika konwersji danych między systemami typów w relacyjnych bazach danych",
      "Output Rendering Module - moduł renderujący dane wyjściowe w aplikacjach",
      "Organized Resource Model - model organizacji zasobów w aplikacjach webowych",
      "Operational Reliability Management - zarządzanie niezawodnością operacyjną systemów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Object-Relational Mapping (ORM) to technika programistyczna, która pozwala na konwersję danych pomiędzy obiektami w programowaniu obiektowym a relacyjnymi bazami danych. Dzięki ORM, programiści mogą operować na danych w sposób bardziej naturalny, wykorzystując obiekty i ich właściwości zamiast skomplikowanych zapytań SQL. Przykłady popularnych frameworków ORM to Hibernate dla Javy, Entity Framework dla .NET oraz Django ORM dla Pythona. Te narzędzia upraszczają komunikację z bazą danych, co zwiększa wydajność i ułatwia zarządzanie kodem. Dzięki zastosowaniu ORM, programiści mogą również łatwiej stosować zasady programowania obiektowego oraz wzorce projektowe, co prowadzi do lepszej organizacji kodu i jego łatwiejszej konserwacji. Wspierają one również migracje schematów bazy danych oraz zarządzanie relacjami między obiektami, co jest istotne w kontekście złożonych aplikacji webowych i systemów informatycznych."
  },
  {
    "id": "inf04-492",
    "kat": "sprzet",
    "tresc": "Który z wymienionych frameworków jest charakterystyczny dla aplikacji komputerowych pisanych w C#?",
    "odpowiedzi": [
      "WPF (Windows Presentation Foundation)",
      "Qt",
      "React",
      "Spring"
    ],
    "poprawna": 0,
    "wyjasnienie": "WPF (Windows Presentation Foundation) to framework firmy Microsoft, który jest powszechnie wykorzystywany do tworzenia aplikacji desktopowych w języku C#. WPF pozwala na projektowanie zaawansowanych interfejsów użytkownika (UI) z wykorzystaniem XAML (Extensible Application Markup Language), co umożliwia oddzielenie logiki aplikacji od warstwy prezentacyjnej. WPF wspiera grafikę wektorową, animacje oraz różne efekty wizualne, co czyni go idealnym narzędziem do budowy nowoczesnych, estetycznych aplikacji dla systemu Windows. Integracja z .NET i Visual Studio umożliwia szybkie tworzenie aplikacji oraz korzystanie z bogatych bibliotek i gotowych komponentów UI. WPF jest szczególnie ceniony za elastyczność, obsługę danych i możliwość tworzenia aplikacji responsywnych."
  },
  {
    "id": "inf04-493",
    "kat": "cpp",
    "tresc": "Jaką komendę w języku C++ używa się do wielokrotnego uruchamiania tego samego bloku kodu?",
    "odpowiedzi": [
      "while",
      "if",
      "switch",
      "break"
    ],
    "poprawna": 0,
    "wyjasnienie": "Instrukcja `while` w języku C++ i innych językach programowania pozwala na wielokrotne wykonanie tego samego fragmentu kodu, dopóki warunek logiczny jest spełniony. Przykład: `while (x < 10) { x++; }` będzie zwiększać zmienną `x` o 1, dopóki jej wartość nie osiągnie 10. Pętle `while` są przydatne, gdy liczba iteracji nie jest z góry znana i zależy od spełnienia określonego warunku w trakcie wykonywania programu."
  },
  {
    "id": "inf04-494",
    "kat": "oop",
    "tresc": "Jak określa się proces, w trakcie którego klasa przejmuje właściwości innej klasy w programowaniu obiektowym?",
    "odpowiedzi": [
      "Dziedziczenie",
      "Hermetyzacja",
      "Abstrakcja",
      "Polimorfizm"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dziedziczenie to kluczowa cecha programowania obiektowego (OOP), która pozwala jednej klasie (klasie pochodnej) przejmować cechy i zachowania innej klasy (klasy bazowej). Dzięki dziedziczeniu można wielokrotnie wykorzystywać kod, co prowadzi do większej modularności i zmniejszenia redundancji. Dziedziczenie umożliwia rozszerzanie funkcjonalności klas bazowych poprzez dodawanie nowych metod lub modyfikowanie istniejących, bez konieczności ingerencji w oryginalny kod. Przykład w C++: `class Pojazd { ... }; class Samochod : public Pojazd { ... };` - `Samochod` dziedziczy wszystkie publiczne i chronione (protected) elementy klasy `Pojazd`."
  },
  {
    "id": "inf04-495",
    "kat": "mobile",
    "tresc": "Na przedstawionym obrazie widać fragment emulacji systemu iOS z prostą aplikacją. Górna część ekranu nachodzi na pasek stanu baterii. Który z poniższych zapisów powinien zostać użyty w miejscu znaków zapytania, aby ustawić jedynie marginesy górne tylko dla systemu iOS?",
    "odpowiedzi": [
      "x:TypeArguments=\"Thickness\"\n iOS= \"0, 20, 0, 0\"\n Android= \"0, 0, 0, 0\"\n WinPhone= \"0, 0, 0, 0\"",
      "x:TypeArguments=\"Thickness\"\n iOS= 20",
      "x:TypeArguments=\"Thickness\"\n iOS= \"0, 0, 0, 0\"\n Android= \"0, 20, 0, 0\"\n WinPhone= \"0, 0, 0, 0\"",
      "x:TypeArguments=\"Thickness\" \n (0, 20, 0, 0)"
    ],
    "poprawna": 0,
    "wyjasnienie": "Aby ustawić inne marginesy dla poszczególnych platform w Xamarin.Forms, stosuje się rozszerzenie z typem Thickness i osobnymi wartościami dla iOS, Androida oraz Windows Phone, dzięki czemu tylko na iOS dodawany jest górny margines kompensujący pasek stanu baterii.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53847.jpg"
    }
  },
  {
    "id": "inf04-496",
    "kat": "algo",
    "tresc": "Które z podejść do tworzenia aplikacji najlepiej uwzględnia przyszłe zmiany w funkcjonalności?",
    "odpowiedzi": [
      "Zastosowanie modularnej architektury aplikacji",
      "Tworzenie bez wcześniejszej specyfikacji technicznej",
      "Skupienie się tylko na estetce aplikacji",
      "Pisanie kodu bez jakiejkolwiek dokumentacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Architektura modularna dzieli aplikację na niezależne, wymienne moduły, dzięki czemu wprowadzanie nowych funkcjonalności lub modyfikacja istniejących w przyszłości wymaga zmian tylko w wybranych częściach, bez ingerencji w cały system."
  },
  {
    "id": "inf04-497",
    "kat": "oop",
    "tresc": "Jak nazywa się wzorzec projektowy, do którego odnosi się ta definicja?",
    "odpowiedzi": [
      "Fasada",
      "Kompozyt",
      "Dekorator",
      "Prototyp"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wzorzec projektowy Fasada jest jednym z kluczowych wzorców strukturalnych używanych w inżynierii oprogramowania. Jego głównym celem jest uproszczenie i ujednolicenie interakcji z złożonym systemem poprzez wystawienie uproszczonego i uporządkowanego interfejsu programistycznego. Fasada ukrywa złożoność systemu, zapewniając jednolity punkt dostępu do zestawu funkcji lub klas. W praktyce fasada jest używana do tworzenia prostych interfejsów dla bardziej złożonych bibliotek lub systemów, co ułatwia ich użycie przez programistów. Na przykład w systemie bankowym fasada może zintegrować różne usługi jak autoryzacja płatności, zarządzanie kontami i generowanie wyciągów, oferując jeden interfejs do ich obsługi. Fasada wspiera dobre praktyki poprzez promowanie niskiej zależności i wysokiej spójności. Zmiany w wewnętrznym działaniu systemu są mniej widoczne na zewnątrz, co zwiększa elastyczność systemu. Fasada jest zgodna z zasadą projektowania SOLID, zwłaszcza z zasadą pojedynczej odpowiedzialności, umożliwiając lepsze zarządzanie kodem i jego utrzymanie. Jej użycie jest powszechne w systemach złożonych, gdzie upraszczanie interfejsów jest kluczowe dla efektywności programistycznej i skalowalności systemu.",
    "trescHtml": "Jak nazywa się wzorzec projektowy, do którego odnosi się ta definicja? <br><br> <table><tr><td>Wzorzec projektowy należący do grupy wzorców strukturalnych. Służy do ujednolicenia dostępu do złożonego systemu poprzez wystawienie uproszczonego, uporządkowanego interfejsu programistycznego, który ułatwia jego użycie.</td></tr><tr><td>Źródło Wikipedia. Wolna encyklopedia</td></tr></table>"
  },
  {
    "id": "inf04-498",
    "kat": "sql",
    "tresc": "Zaprezentowany kod zawiera pola danej klasy. Które pole (pola) mogą być dostępne z poziomu głównego programu poprzez odwołanie w formie nazwaObiektu.nazwaPola?",
    "odpowiedzi": [
      "jedynie p3",
      "wyłącznie p3, p4, p5",
      "p1",
      "p3 i p4"
    ],
    "poprawna": 0,
    "wyjasnienie": "To jest właśnie sedno sprawy z modyfikatorami dostępu w programowaniu obiektowym, szczególnie w językach takich jak Java czy C#. Kiedy masz pole oznaczone jako public, jak w przypadku p3, to znaczy, że możesz się do niego odwołać z poziomu dowolnego innego kodu, czyli np. z głównego programu poprzez konstrukcję nazwaObiektu.nazwaPola. To jest bardzo wygodne, choć uczciwie mówiąc, nie zawsze bezpieczne - branżowo najczęściej rekomenduje się stosowanie enkapsulacji, czyli raczej private i dostęp przez gettery/settery. Moim zdaniem lepiej rozumieć, dlaczego public coś udostępnia, a protected czy private już nie. Protected pozwala na dostęp tylko w klasach pochodnych, więc w samym głównym programie (po prostu mając obiekt tej klasy) nie masz do niego dostępu. Private - to już w ogóle, jedynie sama klasa może się dobrać do własnych pól, cała reszta odpada. To, co często zaskakuje, to fakt, że nawet jeśli coś jest protected, to nie zrobisz obiekt.protectedPole w zwykłym programie - musiałbyś pisać klasę dziedziczącą. Praktycznie public daje największą swobodę, ale z mojego doświadczenia, jeśli nie musisz, nie rób wszystkiego na public. W tym przykładzie jedynie p3 można bezpośrednio wywołać z głównego programu przez nazwaObiektu.p3 - reszta jest ukryta przez modyfikatory dostępu, i to jest zdecydowanie zgodne ze sztuką programowania obiektowego i zasadą hermetyzacji.",
    "trescHtml": "Zaprezentowany kod zawiera pola danej klasy. Które pole (pola) mogą być dostępne z poziomu głównego programu poprzez odwołanie w formie nazwaObiektu.nazwaPola? <pre>\nprivate int p1;\nprivate short p2;\npublic string p3;\nprotected string p4;\nprotected float p5;\r</pre>"
  },
  {
    "id": "inf04-499",
    "kat": "algo",
    "tresc": "Metoda tworzenia algorytmu polegająca na dzieleniu go na dwa lub więcej mniejszych podproblemów, aż do momentu, gdy ich rozwiązanie stanie się proste, jest techniką",
    "odpowiedzi": [
      "dziel i zwyciężaj",
      "komiwojażera",
      "najkrótszej ścieżki",
      "heurystyczną"
    ],
    "poprawna": 0,
    "wyjasnienie": "Strategia znana jako 'dziel i zwyciężaj' to sposób, w jaki można podejść do rozwiązywania problemów w algorytmice. Chodzi o to, żeby rozdzielić większy problem na mniejsze kawałki, które są już łatwiejsze do ogarnięcia. Robimy to, aż każdy z tych kawałków da się rozwiązać bez większego trudu. Jak już mamy rozwiązania tych mniejszych problemów, to je łączymy, żeby uzyskać odpowiedź na nasz pierwotny problem. Przykłady? No to mamy algorytm sortowania szybkiego (Quicksort) oraz Mergesort, które świetnie sobie radzą z porządkowaniem danych, dzieląc je na mniejsze części. Jak patrzy się na to z perspektywy analizy algorytmów, to ta strategia często prowadzi do lepszej złożoności obliczeniowej, co sprawia, że jest naprawdę przydatna w praktyce, zwłaszcza w informatyce. W książce Cormena i innych, 'Introduction to Algorithms', można znaleźć sporo informacji na temat tych metod i ich zastosowań, co czyni je naprawdę istotnymi w obszarze programowania i analizy danych."
  },
  {
    "id": "inf04-500",
    "kat": "testy",
    "tresc": "Który z wymienionych etapów w procesie przetwarzania instrukcji przez procesor odbywa się jako pierwszy?",
    "odpowiedzi": [
      "Pobranie rozkazu z pamięci (Fetch)",
      "Rozkodowanie rozkazu (Decode)",
      "Realizacja instrukcji (Execution)",
      "Zapis wyników do pamięci (Write Back)"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pierwszą rzeczą, jaką robi procesor, jest pobranie rozkazu z pamięci, co nazywamy Fetch. To bardzo ważny etap w budowie komputera. Normalnie cykl wykonywania instrukcji składa się z trzech głównych kroków: pobierania, dekodowania i wykonania. W fazie Fetch procesor dobiera się do pamięci i ściąga instrukcję, którą zaraz wykona. Do tego używa rejestru wskaźnika instrukcji, czyli Instruction Pointer, który pokazuje, gdzie w pamięci jest następna instrukcja. Jak to działa w praktyce? Można to zobaczyć na przykładzie procesora x86, gdzie CPU na początku cyklu sprawdza pamięć RAM, szukając instrukcji według adresu, który podaje wskaźnik. Standardy takie jak ISA (Instruction Set Architecture) mówią, że ten krok to podstawa, bo to właśnie od niego zaczyna się wszystko, co robi procesor."
  },
  {
    "id": "inf04-501",
    "kat": "sql",
    "tresc": "Co to jest lazy loading w kontekście ładowania obrazów na stronie?",
    "odpowiedzi": [
      "Technika ładowania obrazów dopiero w momencie, gdy stają się widoczne dla użytkownika",
      "Protokół transferu obrazów między serwerem a przeglądarką",
      "Format przechowywania obrazów w pamięci podręcznej przeglądarki",
      "Metoda kompresji obrazów przed wysłaniem na serwer"
    ],
    "poprawna": 0,
    "wyjasnienie": "Lazy loading to technika, która pozwala na ładowanie obrazów oraz innych zasobów dopiero w momencie, gdy stają się one widoczne dla użytkownika na ekranie. Dzięki temu oszczędzamy zasoby sieciowe i poprawiamy czas ładowania strony, co jest szczególnie istotne w kontekście optymalizacji SEO oraz doświadczenia użytkownika. Na przykład, w przypadku długiej strony internetowej z wieloma obrazami, lazy loading sprawia, że podczas przewijania strony obrazy nie są ładowane od razu, co zmniejsza obciążenie serwera i przyspiesza wczytywanie widocznych części strony. W praktyce można zastosować atrybuty takie jak \"loading='lazy'\" w znaczniku , co jest zgodne z nowoczesnymi standardami HTML. Ponadto, wiele bibliotek i frameworków, jak np. Intersection Observer API, umożliwia zaawansowaną implementację lazy loadingu, co sprawia, że jest to obecnie powszechnie stosowana praktyka."
  },
  {
    "id": "inf04-502",
    "kat": "oop",
    "tresc": "W zaprezentowanym kodzie ukazano jedno z fundamentalnych założeń programowania obiektowego. Czym ono jest?",
    "odpowiedzi": [
      "dziedziczenie",
      "hermetyzacja",
      "polimorfizm",
      "abstrakcja"
    ],
    "poprawna": 0,
    "wyjasnienie": "To właśnie jest klasyczny przykład dziedziczenia w programowaniu obiektowym. W tym przypadku mamy bazową klasę 'Owoc', z której dziedziczą klasy 'Truskawka' oraz 'Jablko'. Dzięki temu możemy zdefiniować wspólne cechy i zachowania dla wszystkich owoców w jednej klasie, a potem rozszerzać je w bardziej szczegółowych klasach. Moim zdaniem to jedno z najwygodniejszych założeń OOP, bo pozwala pisać kod, który jest łatwiejszy do utrzymania i rozbudowy. Jeśli kiedyś dołożysz nową funkcjonalność do wszystkich owoców, nie musisz jej wrzucać oddzielnie do każdej odmiany, tylko wystarczy, że zrobisz to raz w klasie 'Owoc'. To bardzo zgodne ze standardami SOLID i ogólnie dobrą praktyką DRY (Don't Repeat Yourself). W realnych aplikacjach, np. systemach do zarządzania magazynem, dziedziczenie pozwala łatwo rozróżnić typy produktów, a jednocześnie trzymać wspólny kod w jednym miejscu. Warto też pamiętać, że dziedziczenie to podstawa do późniejszego korzystania z polimorfizmu. Jeśli chcesz, żeby jakieś metody działały różnie w zależności od konkretnego typu owocu, wystarczy je nadpisać w podklasach. W sumie - nie da się pisać sensownych aplikacji obiektowych bez znajomości dziedziczenia, bo to daje ogromną elastyczność i porządek w kodzie.",
    "trescHtml": "W zaprezentowanym kodzie ukazano jedno z fundamentalnych założeń programowania obiektowego. Czym ono jest? <pre>public class Owoc {\n}\n\npublic class Truskawka extends Owoc {\n}\n\npublic class Jablko extends Owoc {\n}\r</pre>",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53820.jpg"
    }
  },
  {
    "id": "inf04-503",
    "kat": "testy",
    "tresc": "Jakie elementy powinny być zawarte w instrukcji dla użytkownika danej aplikacji?",
    "odpowiedzi": [
      "Opis instalacji, konfiguracji oraz obsługi oprogramowania",
      "Informacje o narzędziach programistycznych zastosowanych w procesie tworzenia aplikacji",
      "Wyjaśnienie struktur danych wykorzystywanych w kodzie",
      "Harmonogram realizacji projektu"
    ],
    "poprawna": 0,
    "wyjasnienie": "W instrukcji użytkownika aplikacji warto, żeby był opis tego, jak zainstalować, skonfigurować i korzystać z programu. Taka dokumentacja, pisana krok po kroku, pomaga użytkownikowi przejść przez wszystkie etapy, od pobrania oprogramowania, przez instalację, aż po to, żeby w pełni wykorzystać wszystkie funkcje. Dobrze, żeby były tam też info o wymaganiach systemowych, sposobach radzenia sobie z problemami czy aktualizacjach oprogramowania. Moim zdaniem, taka dokładna instrukcja jest mega ważna, bo zmniejsza szanse na napotkanie kłopotów podczas korzystania z aplikacji i sprawia, że łatwiej jest wdrożyć ją w pracy. Jak użytkownicy mają porządnie napisaną instrukcję, to są bardziej zadowoleni i szybciej przyzwyczajają się do nowego narzędzia."
  },
  {
    "id": "inf04-504",
    "kat": "cpp",
    "tresc": "Aby zdefiniować zmienną, która będzie działała jako licznik instancji danej klasy, należy wprowadzenie takiej zmiennej poprzedzić słowem kluczowym",
    "odpowiedzi": [
      "static",
      "register",
      "operator",
      "virtual"
    ],
    "poprawna": 0,
    "wyjasnienie": "Słowo kluczowe static jest absolutnie podstawą, jeśli chodzi o definiowanie zmiennych, które mają być współdzielone przez wszystkie instancje danej klasy. Gdy w klasie utworzysz zmienną statyczną, nie jest ona powiązana z żadnym konkretnym obiektem, tylko istnieje jedna taka zmienna dla całej klasy, niezależnie od liczby utworzonych obiektów. To niesamowicie przydatne, np. właśnie przy liczeniu instancji - wystarczy inkrementować taką zmienną w konstruktorze. W C++ czy Javie jest to standardowy sposób na śledzenie, ile obiektów danego typu zostało utworzonych. Z mojej perspektywy, korzystanie ze static to nie tylko wygoda, ale też sygnał dla innych programistów, że dana wartość jest globalna w kontekście klasy, a nie obiektu. Przykład praktyczny: jeżeli masz klasę Samochód i chcesz wiedzieć, ile samochodów zostało już utworzonych, to deklarujesz static int licznik; i za każdym razem, gdy konstruktor się odpala, robisz licznik++. Takie podejście jest bardzo czytelne i od razu wiadomo, o co chodzi. Warto też pamiętać, że static może być używany nie tylko do liczenia instancji, ale też do przechowywania różnych konfiguracji czy referencji do wspólnych zasobów. Zdecydowanie jest to jedna z lepszych praktyk, szczególnie kiedy program zaczyna rosnąć i zależy nam na porządku w kodzie."
  },
  {
    "id": "inf04-505",
    "kat": "sprzet",
    "tresc": "Które urządzenie komputerowe jest najbardziej odpowiednie do graficznego projektowania w aplikacjach CAD?",
    "odpowiedzi": [
      "Komputer stacjonarny z kartą graficzną NVIDIA Quadro",
      "Serwer dysponujący dużą ilością pamięci RAM",
      "Laptop z interfejsem dotykowym",
      "Laptop z zintegrowanym układem graficznym"
    ],
    "poprawna": 0,
    "wyjasnienie": "W kontekście projektowania graficznego w programach typu CAD, kluczowym elementem jest wybór odpowiedniego sprzętu, który zapewni nie tylko stabilność, ale także wydajność. Komputer stacjonarny wyposażony w kartę graficzną NVIDIA Quadro jest najlepszym rozwiązaniem, ponieważ te karty są specjalnie zaprojektowane do obsługi złożonych obliczeń i renderowania grafiki 3D. Dzięki zaawansowanej architekturze oraz optymalizacji pod kątem aplikacji inżynieryjnych i projektowych, karty NVIDIA Quadro oferują znacznie wyższą wydajność w porównaniu do standardowych kart graficznych. Dodatkowo, stacjonarne komputery pozwalają na łatwiejszą rozbudowę, co może być kluczowe w przypadku rosnących wymagań projektowych. W praktyce, użytkownicy CAD często muszą radzić sobie z dużymi i złożonymi modelami, które wymagają nie tylko odpowiedniej mocy obliczeniowej, ale także dużej ilości pamięci wideo, co zapewnia NVIDIA Quadro. Warto dodać, że standardy branżowe, takie jak OpenGL i DirectX, są w pełni wspierane przez te karty, co przekłada się na ich niezawodność i efektywność w profesjonalnym środowisku projektowym."
  },
  {
    "id": "inf04-506",
    "kat": "oop",
    "tresc": "Jaki z wymienionych komponentów jest kluczowy do inicjalizacji pola klasy podczas tworzenia instancji obiektu?",
    "odpowiedzi": [
      "Konstruktor",
      "Metoda statyczna",
      "Funkcja zaprzyjaźniona",
      "Instrukcja warunkowa"
    ],
    "poprawna": 0,
    "wyjasnienie": "Konstruktor jest niezbędny do inicjalizacji pól klasy podczas tworzenia nowego obiektu. Bez konstruktora obiekt mógłby zostać utworzony w stanie nieokreślonym, co może prowadzić do błędów w działaniu programu. Konstruktor automatycznie przypisuje wartości do pól lub wykonuje inne niezbędne operacje przygotowawcze. Przykład w C++: `class Samochod { public: Samochod() { marka = \"Nieznana\"; } }`. W tym przypadku konstruktor ustawia domyślną wartość dla pola `marka`, co eliminuje konieczność ręcznego przypisywania wartości po utworzeniu obiektu."
  },
  {
    "id": "inf04-507",
    "kat": "cpp",
    "tresc": "Które z poniżej wymienionych afirmacji najtrafniej charakteryzuje proces interpretacji kodu?",
    "odpowiedzi": [
      "Tłumaczenie kodu źródłowego na język maszynowy w czasie rzeczywistym",
      "Generowanie bibliotek dynamicznych dla programu",
      "Analiza struktury kodu przed tłumaczeniem",
      "Tworzenie pliku wykonywalnego"
    ],
    "poprawna": 0,
    "wyjasnienie": "Interpretacja kodu to proces tłumaczenia kodu źródłowego na język maszynowy w czasie rzeczywistym, instrukcja po instrukcji. Jest to charakterystyczne dla języków takich jak Python, JavaScript i Ruby, które używają interpreterów. Dzięki temu program jest wykonywany od razu, bez konieczności wcześniejszego generowania pliku wykonywalnego. Zaletą interpretacji jest szybka analiza i możliwość natychmiastowego testowania kodu, co przyspiesza proces debugowania i prototypowania aplikacji."
  },
  {
    "id": "inf04-508",
    "kat": "algo",
    "tresc": "Jaki będzie rezultat operacji logicznej AND dla wartości binarnych 1010 oraz 1100?",
    "odpowiedzi": [
      "1000",
      "1010",
      "1100",
      "1110"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wynik logicznej operacji AND dla liczb binarnych 1010 i 1100 uzyskuje się poprzez porównywanie odpowiadających sobie bitów obu liczb. W systemie binarnym, operacja AND zwraca 1 tylko wtedy, gdy oba bity są równe 1. W przypadku liczb 1010 (co w systemie dziesiętnym odpowiada 10) oraz 1100 (co w systemie dziesiętnym odpowiada 12), analizujemy każdy bit od prawej do lewej. Pierwszy bit: 0 AND 0 = 0, drugi bit: 1 AND 0 = 0, trzeci bit: 0 AND 1 = 0, czwarty bit: 1 AND 1 = 1. Zatem wynik operacji AND to 1000 (co w systemie dziesiętnym odpowiada 8). Takie operacje logiczne są podstawą działania systemów cyfrowych i stosowane są w programowaniu oraz w projektowaniu układów cyfrowych, gdzie logika binarna jest niezbędna. Operacje AND są również używane w bazach danych oraz w językach programowania, gdzie umożliwiają filtrowanie danych na podstawie logicznych warunków. W kontekście standardów, operacje logiczne są definiowane przez różne normy, takie jak IEEE 754 dla arytmetyki zmiennoprzecinkowej, co podkreśla ich fundamentalne znaczenie w informatyce."
  },
  {
    "id": "inf04-509",
    "kat": "algo",
    "tresc": "Jakie narzędzie najlepiej sprawdza się w przekształcaniu liczby szesnastkowej na binarną?",
    "odpowiedzi": [
      "Kalkulator programisty",
      "Aplikacja internetowa",
      "Program do arkuszy kalkulacyjnych",
      "Program do edycji tekstu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kalkulator programisty jest najbardziej odpowiednim narzędziem do konwersji liczby szesnastkowej na binarną ze względu na swoje wyspecjalizowane funkcje matematyczne i programistyczne. Narzędzia te umożliwiają użytkownikom łatwe przekształcanie różnych systemów liczbowych, w tym konwersji z systemu szesnastkowego (hex) na system binarny. Kalkulatory programistyczne często zawierają dedykowane opcje dla konwersji liczbowej, co pozwala na szybkie i dokładne uzyskanie wyników bez potrzeby stosowania skomplikowanych algorytmów lub wzorów. Na przykład, aby przekształcić liczbę szesnastkową '1A' na binarną, użytkownik wprowadza '1A' do kalkulatora, a wynik '00011010' zostaje automatycznie wygenerowany. Dodatkowo, wiele kalkulatorów programistycznych jest zgodnych z międzynarodowymi standardami, co zapewnia ich wiarygodność w obliczeniach. Warto również zauważyć, że kalkulatory programistyczne mogą obsługiwać konwersje z różnych systemów liczbowych, co czyni je wszechstronnym narzędziem w pracy z danymi cyfrowymi i kodowaniem. Dzięki temu, kalkulator programisty stanowi idealne rozwiązanie dla programistów i inżynierów, którzy regularnie pracują z różnymi formatami danych."
  },
  {
    "id": "inf04-510",
    "kat": "oop",
    "tresc": "Który wzorzec projektowy jest najlepszy do zarządzania tworzeniem obiektów?",
    "odpowiedzi": [
      "Factory Method",
      "Adapter",
      "Observer",
      "Decorator"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wzorzec projektowy Factory Method jest kluczowym rozwiązaniem w kontekście zarządzania tworzeniem obiektów. Jego głównym celem jest oddzielenie procesu tworzenia obiektów od ich używania, co zwiększa elastyczność i łatwość w rozszerzaniu aplikacji. Factory Method pozwala na definiowanie interfejsu do tworzenia obiektów, ale pozostawia decyzję o tym, które klasy instancjonować, pod kontrolą podklas. Dzięki temu można łatwo wprowadzać nowe typy obiektów bez modyfikowania kodu klienckiego. Przykładem zastosowania tego wzorca może być system zarządzania dokumentami, gdzie różne typy dokumentów (np. PDF, DOCX) są tworzone przez różne fabryki, ale użycie tych obiektów odbywa się w jednolity sposób. W praktyce stosowanie wzorca Factory Method wspiera zasady SOLID, w szczególności zasadę otwartego-zamkniętego, co sprzyja utrzymywaniu i rozwijaniu systemu zgodnie z najlepszymi praktykami inżynierii oprogramowania."
  },
  {
    "id": "inf04-511",
    "kat": "mobile",
    "tresc": "Jakie z wymienionych narzędzi służy do emulacji mobilnych urządzeń podczas developowania aplikacji?",
    "odpowiedzi": [
      "Genymotion",
      "Postman",
      "Numpy",
      "TensorFlow"
    ],
    "poprawna": 0,
    "wyjasnienie": "Genymotion to jedno z najbardziej zaawansowanych narzędzi do emulacji urządzeń mobilnych podczas tworzenia aplikacji na system Android. Umożliwia symulowanie działania aplikacji na różnych urządzeniach i wersjach systemu Android, co pozwala programistom na testowanie kompatybilności i wydajności aplikacji w różnych warunkach. Genymotion oferuje szybkie emulowanie, obsługę GPS, kamery oraz czujników, co czyni go niezwykle przydatnym narzędziem w procesie rozwoju aplikacji mobilnych. Dzięki wsparciu dla integracji z Android Studio, Genymotion jest popularnym wyborem wśród deweloperów tworzących aplikacje na platformę Android."
  },
  {
    "id": "inf04-512",
    "kat": "sql",
    "tresc": "Czym jest ochrona własności intelektualnej?",
    "odpowiedzi": [
      "Koncepcja prawa zabezpieczającego twórczość i innowacje",
      "Zbiór informacji osobowych",
      "Rejestr plików przechowywanych w chmurze",
      "Zestaw przepisów dotyczących ochrony prywatności"
    ],
    "poprawna": 0,
    "wyjasnienie": "Własność intelektualna to zbiór praw chroniących twórczość i wynalazki, obejmujący patenty, prawa autorskie, znaki towarowe i wzory przemysłowe. Własność intelektualna pozwala twórcom na zarabianie na swoich dziełach oraz kontrolowanie, kto i w jaki sposób może z nich korzystać. W wielu krajach naruszenie praw własności intelektualnej wiąże się z poważnymi konsekwencjami prawnymi. Dla przedsiębiorstw i innowatorów ochrona własności intelektualnej jest kluczowa dla zabezpieczenia ich inwestycji oraz rozwijania nowych technologii."
  },
  {
    "id": "inf04-513",
    "kat": "sql",
    "tresc": "Które z poniższych nie jest rodzajem bazy danych?",
    "odpowiedzi": [
      "Routing Database",
      "Dokumentowa baza danych",
      "Relacyjna baza danych",
      "Grafowa baza danych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Routing Database to termin, który nie odnosi się do konkretnego rodzaju bazy danych w tradycyjnym sensie, jak to ma miejsce w przypadku relacyjnych, grafowych czy dokumentowych baz danych. Relacyjne bazy danych organizują dane w tabelach oraz umożliwiają wykonywanie złożonych zapytań przy użyciu języka SQL, co jest standardem branżowym. Grafowe bazy danych, z kolei, są zoptymalizowane do przechowywania i przetwarzania danych o relacjach, co sprawia, że są idealne do zastosowań w obszarze analizy sieci społecznych czy systemów rekomendacyjnych. Dokumentowe bazy danych przechowują dane w formie dokumentów, co ułatwia ich przechowywanie i przetwarzanie, szczególnie w kontekście aplikacji webowych i mobilnych. Routing Database nie jest typowym przykładem bazy danych w tym sensie, ponieważ odnosi się do mechanizmów zarządzania ruchem w sieciach komputerowych, co nie jest związane z obiegiem danych w stylu relacyjnym lub NoSQL. Zrozumienie tych różnic jest kluczowe dla właściwego wyboru technologii bazodanowej w zależności od potrzeb aplikacji."
  },
  {
    "id": "inf04-514",
    "kat": "web",
    "tresc": "Które z wymienionych opcji wspiera osoby niewidome w korzystaniu z witryn internetowych?",
    "odpowiedzi": [
      "Implementacja czytnika ekranu (screen reader)",
      "Umożliwienie modyfikacji czcionki",
      "Ograniczenie liczby grafik na stronie",
      "Zmiana rozdzielczości ekranu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dodanie czytnika ekranu (screen reader) jest kluczowym rozwiązaniem, które znacząco ułatwia osobom niewidomym i słabowidzącym korzystanie z serwisów internetowych. Czytniki ekranu to oprogramowanie przekształcające tekst na stronie internetowej na mowę, co pozwala użytkownikom na interakcję z treścią dostępną w internecie. Technologia ta opiera się na standardach dostępności, takich jak WCAG (Web Content Accessibility Guidelines), które zalecają projektowanie stron przyjaznych dla osób z różnymi niepełnosprawnościami. Przykładem działania czytnika ekranu może być program JAWS, który umożliwia użytkownikom nawigację po stronach internetowych poprzez komendy klawiaturowe oraz odczytywanie treści na głos. Dzięki czytnikom ekranu, osoby niewidome mają możliwość dostępu do informacji, komunikacji oraz interakcji w sieci, co wpisuje się w ideę cyfrowej inkluzji i równości szans. Wprowadzenie czytnika ekranu na stronie internetowej to nie tylko techniczne wsparcie, ale również wyraz odpowiedzialności społecznej, mający na celu zapewnienie, że wszyscy użytkownicy mają równe prawo do korzystania z zasobów w sieci."
  },
  {
    "id": "inf04-515",
    "kat": "oop",
    "tresc": "Jakie znaczenie ma określenie \"klasa zaprzyjaźniona\" w kontekście programowania obiektowego?",
    "odpowiedzi": [
      "Klasa, która ma dostęp do prywatnych i chronionych elementów innej klasy",
      "Klasa, która nie ma możliwości zawierania metod statycznych",
      "Klasa, która może być dziedziczona przez inne klasy",
      "Klasa, w której wszystkie komponenty są publiczne"
    ],
    "poprawna": 0,
    "wyjasnienie": "Klasa zaprzyjaźniona (ang. 'friend class') to klasa, która ma dostęp do prywatnych i chronionych składowych innej klasy, dzięki specjalnej deklaracji 'friend' wewnątrz tej klasy. Jest to kluczowe narzędzie w programowaniu obiektowym, które umożliwia ściślejszą współpracę między klasami, jednocześnie zapewniając hermetyzację kodu w miejscach, gdzie jest to wymagane. Używanie klas zaprzyjaźnionych umożliwia bardziej efektywne zarządzanie zależnościami między klasami, co jest istotne w dużych projektach programistycznych. Klasy zaprzyjaźnione są często stosowane w bibliotekach standardowych i frameworkach, pozwalając na eleganckie rozwiązania problemów związanych z ukrywaniem implementacji i udostępnianiem tylko niezbędnych fragmentów kodu innym komponentom systemu."
  },
  {
    "id": "inf04-516",
    "kat": "sprzet",
    "tresc": "Jakie aspekty powinny być brane pod uwagę przy tworzeniu struktury danych dla aplikacji?",
    "odpowiedzi": [
      "Złożoność obróbki danych oraz ich efektywną organizację",
      "Nie ma związku pomiędzy strukturą danych a efektywnością aplikacji",
      "Tylko typ języka programowania",
      "Tylko wymagania sprzętowe"
    ],
    "poprawna": 0,
    "wyjasnienie": "Złożoność przetwarzania danych i ich optymalna organizacja to kluczowe elementy podczas projektowania struktury danych dla aplikacji. Dobrze zaprojektowana struktura danych wpływa na wydajność aplikacji, redukuje czas dostępu do informacji oraz minimalizuje zużycie zasobów. Optymalizacja algorytmów oraz wybór odpowiednich struktur danych, takich jak listy, drzewa czy tablice hashujące, ma bezpośredni wpływ na szybkość działania aplikacji."
  },
  {
    "id": "inf04-517",
    "kat": "web",
    "tresc": "Kompilator może wygenerować błąd \"incompatible types\", gdy",
    "odpowiedzi": [
      "funkcja oczekuje całkowitej jako argumentu, a została wywołana z napisem jako parametrem",
      "funkcja zwraca typ void, a w momencie wywołania nie jest przypisana do żadnej zmiennej",
      "do zmiennej typu int przypisano wartość 243",
      "w trakcie deklaracji zmiennej wystąpił błąd, zastosowano nieistniejący typ"
    ],
    "poprawna": 0,
    "wyjasnienie": "Błąd 'incompatible types' to dość powszechny problem, kiedy przypisujesz coś do zmiennej, ale typ się nie zgadza. Na przykład, jeśli próbujesz wstawić tekst do miejsca, gdzie oczekiwana jest liczba całkowita, to właśnie wtedy pojawia się ten błąd. W językach jak Java, gdzie typy są mocno zdefiniowane, musisz uważać na takie rzeczy."
  },
  {
    "id": "inf04-518",
    "kat": "algo",
    "tresc": "Z analizy złożoności obliczeniowej algorytmów sortowania dla dużych zbiorów danych (powyżej 100 elementów) wynika, że najefektywniejszą metodą jest algorytm sortowania:",
    "odpowiedzi": [
      "przez zliczanie",
      "kubełkowego",
      "bąbelkowego",
      "przez scalanie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Sortowanie przez zliczanie (Counting Sort) to jeden z najszybszych algorytmów sortowania dla dużych zbiorów danych, jeśli zakres wartości jest ograniczony. Algorytm działa w czasie O(n+k), gdzie n to liczba elementów, a k to zakres wartości. Jest to algorytm stabilny, co oznacza, że zachowuje kolejność elementów o tej samej wartości. Counting Sort jest szczególnie efektywny w przypadku danych numerycznych o ograniczonym przedziale wartości, co czyni go idealnym rozwiązaniem do sortowania dużych zbiorów danych w krótkim czasie.",
    "trescHtml": "Z analizy złożoności obliczeniowej algorytmów sortowania dla dużych zbiorów danych (powyżej 100 elementów) wynika, że najefektywniejszą metodą jest algorytm sortowania: <br><br> <table><tr><td>sortowanie bąbelkowe</td><td>O(n²)</td></tr><tr><td>sortowanie przez wstawianie</td><td>O(n²)</td></tr><tr><td>sortowanie przez scalanie</td><td>O(n log n)</td></tr><tr><td>sortowanie przez zliczanie</td><td>O(n)</td></tr><tr><td>sortowanie kubełkowe</td><td>O(n²)</td></tr></table>"
  },
  {
    "id": "inf04-519",
    "kat": "bhp",
    "tresc": "Jakie działanie powinno się wykonać w pierwszym kroku, oceniając stan osoby poszkodowanej?",
    "odpowiedzi": [
      "Zadbać o własne bezpieczeństwo",
      "Rozpocząć resuscytację krążeniowo-oddechową",
      "Wezwać ambulans",
      "Sprawdzić, czy występuje krwawienie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Właśnie o to chodzi - zadbanie o własne bezpieczeństwo jako pierwszy krok to fundament całej pierwszej pomocy i temat, który się często przecenia, a moim zdaniem jest kluczowy. Chodzi o to, że nawet najlepsze chęci nie mają sensu, jeśli ratujący sam staje się kolejną ofiarą. W praktyce oznacza to, że zanim podejdziesz do poszkodowanego, musisz się zastanowić, czy miejsce wypadku jest bezpieczne. Przykładowo na drodze - trzeba rozejrzeć się, czy nie nadjeżdżają inne samochody, zabezpieczyć teren (trójkąt ostrzegawczy, kamizelka odblaskowa). W przypadku porażenia prądem - odłączyć źródło napięcia. To wcale nie są banały; tego uczą na wszystkich kursach BLS (Basic Life Support) i w zasadzie każda książka ratownicza stawia to na pierwszym miejscu. Często się o tym zapomina, bo emocje biorą górę. Prawda jest taka, że każda akcja ratunkowa zaczyna się od sekundy refleksji: czy ja tu jestem bezpieczny? Dopiero później można oceniać stan poszkodowanego i dalej działać. W sumie jak się o tym pomyśli, to takie myślenie ratuje zdrowie nie tylko nam, ale i tym, którym chcemy pomóc - bo nie zwiększamy liczby poszkodowanych. Niektórym wydaje się, że od razu trzeba robić masaż serca czy wołać karetkę, ale bez oceny zagrożenia można narobić sobie i innym więcej problemów. Takie są realia pracy w terenie, nie tylko w teorii."
  },
  {
    "id": "inf04-520",
    "kat": "sql",
    "tresc": "Który z poniższych formatów plików jest używany do konfiguracji projektów Node.js?",
    "odpowiedzi": [
      "package.json",
      "config.xml",
      "node.config",
      "settings.ini"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź 'package.json' jest prawidłowa, ponieważ jest to kluczowy plik konfiguracyjny w projektach Node.js. Zawiera on metadane dotyczące projektu, takie jak nazwa, wersja, autorzy, zależności oraz skrypty do uruchamiania różnych zadań związanych z projektem. Na przykład, sekcja 'dependencies' w tym pliku pozwala na zdefiniowanie zewnętrznych bibliotek, które są wymagane do działania aplikacji. Gdy użytkownik uruchamia polecenie 'npm install', system automatycznie instaluje wszystkie zależności określone w 'package.json'. Dodatkowo, plik ten pozwala na łatwe zarządzanie wersjami i aktualizacjami, co jest zgodne z dobrymi praktykami w zarządzaniu projektami oprogramowania, zapewniając lepszą kontrolę nad środowiskiem deweloperskim. Użycie 'package.json' jest standardem w ekosystemie Node.js, co czyni go niezbędnym dla każdego dewelopera pracującego w tym środowisku."
  },
  {
    "id": "inf04-521",
    "kat": "sql",
    "tresc": "Jakie sformułowanie najlepiej oddaje złożoność obliczeniową algorytmu quicksort?",
    "odpowiedzi": [
      "jest różna w zależności od wyboru elementu dzielącego",
      "jest większa niż O(n2)",
      "jest większa niż złożoność sortowania bąbelkowego",
      "jest zawsze mniejsza niż złożoność jakiegokolwiek innego algorytmu sortowania"
    ],
    "poprawna": 0,
    "wyjasnienie": "Quicksort to jeden z najszybszych i najczęściej stosowanych algorytmów sortowania, ale jego złożoność obliczeniowa nie jest stała i zależy od wyboru elementu rozdzielającego (pivot). W najgorszym przypadku, gdy pivot wybierany jest niefortunnie (np. największy lub najmniejszy element), złożoność quicksort wynosi O(n²). W przypadku optymalnym (pivot dzieli zbiór na dwie równe części), złożoność to O(n log n). Algorytm ten działa w sposób rekurencyjny, dzieląc tablicę na mniejsze podzbiory, co czyni go bardzo efektywnym dla dużych zbiorów danych. W praktyce quicksort jest często szybszy niż sortowanie przez scalanie (merge sort) ze względu na mniejszą liczbę operacji przesuwania danych, mimo że oba algorytmy mają podobną średnią złożoność obliczeniową."
  },
  {
    "id": "inf04-522",
    "kat": "web",
    "tresc": "Co to jest Event Loop w JavaScript?",
    "odpowiedzi": [
      "Mechanizm pozwalający na asynchroniczne wykonywanie kodu mimo jednowątkowej natury JavaScript",
      "Technika obsługi zdarzeń w aplikacjach React",
      "System zarządzania cyklem życia komponentów w Angular",
      "Protokół komunikacji między różnymi częściami aplikacji webowej"
    ],
    "poprawna": 0,
    "wyjasnienie": "Event Loop w JavaScript to kluczowy mechanizm, który umożliwia asynchroniczne wykonywanie kodu mimo jednowątkowej natury tego języka. JavaScript działa w jednym wątku, co oznacza, że może wykonywać jedną operację w danym czasie. Event Loop pozwala jednak na zarządzanie operacjami asynchronicznymi, takimi jak wywołania API czy operacje na danych, które mogą trwać dłużej. Dzięki temu, zamiast czekać na zakończenie tych operacji, kod może kontynuować wykonywanie innych zadań. W praktyce, gdy operacja asynchroniczna kończy się, jej wynik jest umieszczany w kolejce do przetworzenia, a Event Loop zajmuje się ich przetwarzaniem, kiedy główny wątek jest dostępny. To podejście sprawia, że aplikacje webowe są bardziej responsywne, ponieważ nie blokują interfejsu użytkownika podczas oczekiwania na zakończenie długoterminowych zadań. Dobrą praktyką jest zrozumienie działania Event Loop, ponieważ pozwala to na efektywniejsze zarządzanie asynchronicznością w kodzie JavaScript, co jest niezwykle istotne w przypadku rozwijania nowoczesnych aplikacji webowych."
  },
  {
    "id": "inf04-523",
    "kat": "web",
    "tresc": "Który element HTML5 służy do osadzania wideo na stronie?",
    "odpowiedzi": [
      "<video>",
      "<player>",
      "<movie>",
      "<media>"
    ],
    "poprawna": 0,
    "wyjasnienie": "Element HTML5 <video> jest standardowym tagiem służącym do osadzania wideo na stronach internetowych. Umożliwia on integrację multimediów w sposób, który jest zgodny z aktualnymi standardami sieciowymi. W porównaniu do starszych metod, które wymagały użycia zewnętrznych wtyczek, takich jak Flash, <video> pozwala na bezproblemowe odtwarzanie wideo w przeglądarkach nowej generacji, co zwiększa bezpieczeństwo i wydajność. Element ten oferuje wiele atrybutów, takich jak controls, autoplay, loop, preload, oraz width i height, które pozwalają na dostosowanie odtwarzacza do potrzeb użytkownika. Na przykład, używając atrybutu controls, można dodać przyciski odtwarzania, zatrzymywania lub regulacji głośności, co poprawia interaktywność i użyteczność. Dodatkowo, aby zapewnić dostępność treści wideo, warto stosować atrybuty takie jak <track>, który umożliwia dodawanie napisów, co jest szczególnie ważne dla osób z niepełnosprawnościami słuchowymi. Używanie <video> w projektach webowych to najlepsza praktyka, która wspiera rozwój dostępnych i przyjaznych dla użytkownika doświadczeń wizualnych."
  },
  {
    "id": "inf04-524",
    "kat": "sql",
    "tresc": "Wykorzystując React.js oraz Angular, stworzono funkcjonalnie równoważne kody źródłowe. Aby móc w metodzie handleSubmit pokazać zawartość kontrolki input w miejscu oznaczonym ???, należy odwołać się do atrybutu o nazwie:  React.js:",
    "odpowiedzi": [
      "nazwa1",
      "nazwa4",
      "nazwa3",
      "nazwa2"
    ],
    "poprawna": 0,
    "wyjasnienie": "To właśnie nazwa1 jest właściwym atrybutem, do którego trzeba się odwołać, żeby wyciągnąć wartość inputa zarówno w React, jak i w Angularze. W React, kiedy chcemy pobrać wartość z inputa przez refa, to przekazujemy ref={this.nazwa1}, a potem w handleSubmit robimy this.nazwa1.current.value. To po prostu dokładnie ta sama nazwa, którą przypisałeś do refa, nie ma tu żadnej magii. W Angularze z kolei input posiada ngModel oraz name=\"nazwa1\" - i to name jest kluczowe, bo obiekt f.value generowany przez ngForm zawiera wszystkie pola po kluczach odpowiadających atrybutom name. Dzięki temu możesz potem użyć f.value.nazwa1 i dostajesz wartość inputa. W praktyce zawsze warto pilnować, żeby atrybut name był sensowny i jednoznaczny, bo to na nim opierają się frameworki przy serializacji danych formularza i obsłudze ich stanu. Moim zdaniem to jest jedna z bardziej praktycznych umiejętności przy pracy z dynamicznymi formularzami - jeśli ktoś nie dba o spójność nazw atrybutów name, to łatwo o błędy, które są potem trudne do wykrycia. Warto jeszcze pamiętać, że atrybuty typu id, class czy for mają zupełnie inne zastosowanie - służą do stylowania, powiązań z labelkami, itd. Name natomiast to podstawa logicznej obsługi wartości pól formularza. Często spotykam się z sytuacjami, że ktoś próbuje pobierać dane po id czy class, ale to nie jest zgodne z dobrymi praktykami - dla czytelności kodu i łatwości refaktoryzacji o wiele lepiej korzystać z name. Takie rozwiązania są też zalecane w oficjalnej dokumentacji zarówno React, jak i Angulara.",
    "trescHtml": "Wykorzystując React.js oraz Angular, stworzono funkcjonalnie równoważne kody źródłowe. Aby móc w metodzie handleSubmit pokazać zawartość kontrolki input w miejscu oznaczonym ???, należy odwołać się do atrybutu o nazwie:<br> React.js: <pre>nazwa1 = React.createRef();\nhandleSubmit = e =&gt; {\n    console.log(this.???.current.value);\n}\n...\n&lt;form onSubmit={this.handleSubmit}&gt;\n    &lt;input ref={this.nazwa1} name=&quot;nazwa2&quot; id=&quot;nazwa3&quot; for=&quot;nazwa4&quot; /&gt;\r</pre> Angular: <pre>&lt;form #f=&quot;ngForm&quot; (ngSubmit) = &quot;handleSubmit(f)&quot;&gt;\n    &lt;input ngModel name=&quot;nazwa1&quot; id=&quot;nazwa2&quot; class=&quot;nazwa3&quot; for=&quot;nazwa4&quot; &gt;\n...\nhandleSubmit(f) {\n    console.log(f.value.???);\n}\r</pre>"
  },
  {
    "id": "inf04-525",
    "kat": "bhp",
    "tresc": "Aby tworzyć aplikacje desktopowe w języku Java, można wybrać jedno z poniższych środowisk",
    "odpowiedzi": [
      "NetBeans",
      "PyCharm",
      "Ms Visual Studio",
      "SharpDevelop"
    ],
    "poprawna": 0,
    "wyjasnienie": "NetBeans to środowisko IDE, które od lat jest mocno kojarzone z programowaniem w Javie, szczególnie jeśli chodzi o tworzenie aplikacji desktopowych. Moim zdaniem to jedno z wygodniejszych narzędzi dla osób, które chcą się na poważnie zabrać za GUI z użyciem Swinga, JavaFX czy nawet starszego AWT. NetBeans posiada wbudowany kreator graficznych interfejsów użytkownika - to tzw. Matisse, który naprawdę upraszcza projektowanie okienek, przycisków czy pól tekstowych. No i nie trzeba się męczyć z ręcznym ustawianiem każdego komponentu w kodzie - wystarczy przeciągnąć i upuścić. To narzędzie od zawsze stawiało na wsparcie dla Javy: podpowiadanie kodu, debugging, zarządzanie bibliotekami czy automatyczna kompilacja… wszystko tu działa od ręki. W praktyce NetBeans wykorzystywany jest zarówno przez początkujących, jak i przez doświadczonych programistów, bo ułatwia utrzymanie dużych projektów. Przykład z życia: wiele aplikacji administracyjnych, narzędziowych czy nawet systemów do zarządzania firmą powstało właśnie przy użyciu NetBeansa i JavaFX. Co ciekawe, środowisko wspiera też inne języki, ale jego rdzeń zawsze był skupiony na Javie. W branży uważa się, że korzystanie z NetBeansa to dobra praktyka, bo pozwala na szybkie prototypowanie interfejsów i jest zgodny ze standardami Java Enterprise. Jeśli chcesz budować desktopowe aplikacje w Javie - nie ma co się długo zastanawiać, NetBeans jest naprawdę solidnym wyborem."
  },
  {
    "id": "inf04-526",
    "kat": "cpp",
    "tresc": "Zaproponowany fragment kodu w języku Java wypełnia tablicę elementami: int[]tablica =new int [10];\nint j =2;\n\nfor (int i =0;i <10;i++) {\n    tablica[i] =j;\n    j +=2;\n}",
    "odpowiedzi": [
      "2, 4, 6, 8, 10, 12, 14, 16, 18, 20",
      "0, 1, 2, 3, 4, 5, 6, 7, 8, 9",
      "1, 2, 3, 4, 5, 6, 7, 8, 9, 10",
      "2, 2, 2, 2, 2, 2, 2, 2, 2, 2"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zmienna j startuje od 2 i po każdym przypisaniu do kolejnego elementu tablicy zwiększana jest o 2, więc dziesięć kolejnych elementów tablicy przyjmuje wartości 2, 4, 6, 8, 10, 12, 14, 16, 18, 20."
  },
  {
    "id": "inf04-527",
    "kat": "cpp",
    "tresc": "Kod XAML zaprezentowany powyżej zostanie wyświetlony jako:",
    "odpowiedzi": [
      "D",
      "B",
      "C",
      "A"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybrałeś dokładnie taką odpowiedź, jaką powinien wskazać każdy, kto dobrze rozumie XAML i układ StackLayout. Zobacz, co tu się dzieje: dwa pola Entry wyświetlają się jedno pod drugim, co daje klasyczną strukturę formularza - najpierw pole \"Imię\", potem \"Nazwisko\". Dalej mamy StackLayout z orientacją poziomą (Horizontal), więc etykieta \"Zgoda RODO\" oraz przełącznik Switch pojawiają się obok siebie - to bardzo typowy sposób na prezentację zgody na coś w aplikacjach, bo nie ma sensu rozdzielać tego na dwie linie. Po nich pojawia się Slider z ustawionym Value na 0.5 i kolorami MinimumTrackColor oraz MaximumTrackColor, czyli dokładnie tak jak widać na obrazku - jeden kolor po lewej, drugi po prawej i kółko pośrodku. Na końcu jest Button \"Zapisz\". Moim zdaniem, taki układ to wręcz klasyka budowy prostych formularzy w aplikacjach mobilnych opartych na XAML. Swoją drogą, to świetny przykład, jak StackLayout pozwala na szybkie i czytelne układanie elementów na ekranie, bez zbędnego komplikowania interfejsu. W praktyce warto jeszcze pamiętać, że oddzielenie pól Entry podnosi czytelność, a stosowanie układów poziomych sprawdza się wtedy, gdy chcesz, żeby użytkownik od razu widział etykietę i jej kontrolkę. Widać tu też dbałość o kolory i spójność wizualną. Według mnie, warto od razu testować takie formularze na różnych urządzeniach, bo StackLayout zachowuje się przewidywalnie, ale warto mieć na uwadze responsywność - no i nie zapomnij, że Slider i Switch mają swoje domyślne wartości, które można łatwo sterować z kodu.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53776.jpg"
    }
  },
  {
    "id": "inf04-528",
    "kat": "sql",
    "tresc": "Co to jest SQL injection?",
    "odpowiedzi": [
      "Technika ataku polegająca na wstrzyknięciu złośliwego kodu SQL do zapytania",
      "Metoda optymalizacji zapytań SQL w bazach danych",
      "Narzędzie do importowania danych do bazy SQL",
      "Proces automatyzacji tworzenia zapytań SQL"
    ],
    "poprawna": 0,
    "wyjasnienie": "SQL injection to technika ataku, polegająca na wstrzyknięciu złośliwego kodu SQL do zapytań, które są przetwarzane przez aplikacje bazodanowe. Atakujący wykorzystuje luki w zabezpieczeniach aplikacji, aby wprowadzić własne instrukcje SQL, które są następnie wykonywane przez bazę danych. Na przykład, jeśli aplikacja nie waliduje poprawnie danych wprowadzanych przez użytkownika, napastnik może wprowadzić złośliwy kod w miejsce oczekiwanego wejścia. Taki atak może prowadzić do ujawnienia poufnych danych, a nawet pełnej kontroli nad bazą danych. Ważne jest, aby stosować tzw. 'prepared statements' oraz 'parameterized queries', co znacząco obniża ryzyko tego typu ataków. Zgodnie z najlepszymi praktykami bezpieczeństwa, aplikacje powinny być regularnie testowane pod kątem podatności na SQL injection, a także powinny stosować odpowiednie mechanizmy autoryzacji i walidacji, aby minimalizować ryzyko wykorzystania takich technik."
  },
  {
    "id": "inf04-529",
    "kat": "oop",
    "tresc": "Jakie jest poprawne określenie interfejsu (szablonu klasy) w języku Java?",
    "odpowiedzi": [
      "Definicja 4",
      "Definicja 3",
      "Definicja 1",
      "Definicja 2"
    ],
    "poprawna": 0,
    "wyjasnienie": "W języku Java interfejs określa zbiór abstrakcyjnych metod, które klasa implementująca musi zaimplementować. Poprawna definicja interfejsu nie zawiera zmiennych instancji ani konstruktorów, co jest błędem w pierwszej definicji. Interfejsy służą do deklarowania metod, które są automatycznie publiczne i abstrakcyjne. W czwartej definicji, interfejs IMyInterface zawiera dwie metody mth1 i mth2 bez implementacji, co jest zgodne z zasadami Javy. Metody w interfejsie nie mają ciał, co wskazuje, że są przeznaczone do implementacji w klasie, która zadeklaruje się jako implementująca ten interfejs. Interfejsy są kluczowe dla polimorfizmu w Javie, pozwalając na tworzenie kodu, który może pracować z obiektami różnych klas w jednolity sposób, o ile klasy te implementują wspólny interfejs. Zastosowanie interfejsów zwiększa spójność i elastyczność kodu, umożliwiając łatwe dodawanie nowych funkcjonalności bez ingerencji w istniejącą strukturę kodu. Interfejsy są także wykorzystywane do tworzenia klasycznych wzorców projektowych jak Adapter, Strategia czy Obserwator, co jest dobrą praktyką w programowaniu obiektowym.",
    "trescHtml": "Jakie jest poprawne określenie interfejsu (szablonu klasy) w języku Java? <br><br> <table><tr><td>interface IMyInterface {\n    private: int a;\n    IMyInterface() { a = 0; }\n    void mth1();\n} Definicja 1</td><td>interface IMyInterface {\n    private: int a;\n    void mth1();\n    int mth2() { return a; }\n} Definicja 2</td></tr><tr><td>interface IMyInterface {\n    void mth1();\n    int mth2() { return 0; }\n} Definicja 3</td><td>interface IMyInterface {\n    void mth1();\n    int mth2();\n} Definicja 4</td></tr></table>"
  },
  {
    "id": "inf04-530",
    "kat": "testy",
    "tresc": "Które z poniższych jest podstawowym rodzajem testów używanych w testowaniu jednostkowym?",
    "odpowiedzi": [
      "Testy jednostkowe",
      "Testy integracyjne",
      "Testy akceptacyjne",
      "Testy systemowe"
    ],
    "poprawna": 0,
    "wyjasnienie": "Testy jednostkowe są kluczowym elementem procesu testowania oprogramowania, szczególnie w kontekście metodologii programowania zwinnego. Polegają one na testowaniu pojedynczych najmniejszych części programu, takich jak funkcje czy metody, w izolacji od reszty systemu. Dzięki temu możemy szybko wykryć błędy i upewnić się, że dany fragment kodu działa zgodnie z oczekiwaniami. W praktyce, testy jednostkowe są często automatyzowane i stanowią podstawę dla procesu ciągłej integracji (CI). Przykładem zastosowania testów jednostkowych może być sprawdzenie, czy funkcja dodająca dwie liczby zwraca poprawny wynik dla różnych zestawów danych wejściowych. Dzięki testom jednostkowym programiści mogą z większą pewnością modyfikować i rozwijać kod, mając pewność, że nie wprowadzają nowych błędów. To właśnie testy jednostkowe pozwalają na szybkie wykrywanie regresji i są fundamentem dla bardziej zaawansowanych form testowania, takich jak testy integracyjne czy systemowe. Dbanie o dobrze zdefiniowany zestaw testów jednostkowych jest uznawane za dobrą praktykę w branży IT i podnosi jakość oprogramowania."
  },
  {
    "id": "inf04-531",
    "kat": "web",
    "tresc": "Na jakim etapie cyklu życia projektu tworzony jest szczegółowy opis wymagań funkcjonalnych oraz niefunkcjonalnych?",
    "odpowiedzi": [
      "Analiza",
      "Planowanie",
      "Wdrożenie",
      "Weryfikacja"
    ],
    "poprawna": 0,
    "wyjasnienie": "Etap analizy to kluczowy moment w cyklu życia projektu, gdy powstaje szczegółowy opis wymagań funkcjonalnych i niefunkcjonalnych. W praktyce, właśnie wtedy zbierane są wszelkie informacje od interesariuszy - klient opowiada, czego oczekuje, a zespół projektowy zadaje mnóstwo pytań, by naprawdę zrozumieć potrzeby. Moim zdaniem to najważniejsza faza, bo jeśli coś pójdzie nie tak na tym etapie, to cała reszta projektu może się sypnąć. Analiza wymagań to nie tylko spisanie kilku zdań - tu trzeba dokładnie określić, co system ma robić (czyli funkcjonalności, np. użytkownik może dodać produkt do koszyka), oraz jakie ma mieć cechy pozafunkcjonalne, jak wydajność czy bezpieczeństwo. Dobre praktyki, jak np. BABOK czy normy ISO/IEC 29148, podkreślają, że precyzyjna analiza wymagań pozwala uniknąć kosztownych poprawek na późniejszych etapach. W rzeczywistych projektach IT korzysta się często z narzędzi typu diagramy przypadków użycia, user stories albo specyfikacje wymagań - wszystko po to, żeby nie było niejasności. Uczciwie powiem, że im więcej czasu i uwagi poświęci się na analizę, tym mniej niespodzianek pojawi się dalej. Warto to mieć na uwadze."
  },
  {
    "id": "inf04-532",
    "kat": "oop",
    "tresc": "Dziedziczenie jest używane, gdy zachodzi potrzeba",
    "odpowiedzi": [
      "sformułowania klasy bardziej szczegółowej niż już stworzona",
      "określenia zasięgu dostępności metod i pól danej klasy",
      "wykorzystania stałych wartości, niezmieniających się w trakcie działania aplikacji",
      "asynchronicznej realizacji długotrwałych zadań"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dziedziczenie to naprawdę jeden z kluczowych fundamentów programowania obiektowego. Chodzi tu o możliwość stworzenia nowej klasy (tzw. klasy pochodnej), która rozszerza lub precyzuje działanie już istniejącej klasy bazowej. Dzięki temu nie trzeba pisać wszystkiego od nowa - można po prostu przejąć cechy i zachowania ogólnej klasy, a potem dołożyć własne, bardziej szczegółowe funkcjonalności. Przykład? Klasa \"Pojazd\" może być ogólna, a potem robisz z niej \"Samochód\", \"Rower\" czy \"Motocykl\". Każda z tych klas dziedziczy podstawowe właściwości pojazdu (jak np. liczba kół), ale może mieć swoje dodatkowe pole czy metodę. W praktyce to pozwala na bardzo elastyczne i czytelne projektowanie kodu, no i łatwiejsze zarządzanie nim na dłuższą metę. Według większości standardów branżowych, np. w językach Java, C# czy C++, dziedziczenie jest zalecane właśnie wtedy, gdy chcesz odwzorować relację „jest rodzajem” (is-a). Z mojego doświadczenia, używanie dziedziczenia według tej zasady pozwala uniknąć wielu problemów z powielaniem kodu i z czasem naprawdę oszczędza mnóstwo roboty. Warto pamiętać, że nie wszystko należy dziedziczyć na siłę - czasem lepiej postawić na kompozycję, ale jeśli faktycznie potrzebujesz klasy bardziej szczegółowej, to dziedziczenie to chyba najlepszy wybór."
  },
  {
    "id": "inf04-533",
    "kat": "sieci",
    "tresc": "Który protokół jest używany do bezpiecznej komunikacji przez Internet?",
    "odpowiedzi": [
      "HTTPS",
      "SMTP",
      "FTP",
      "HTTP"
    ],
    "poprawna": 0,
    "wyjasnienie": "HTTPS (Hypertext Transfer Protocol Secure) to protokół komunikacyjny, który zapewnia bezpieczną transmisję danych w Internecie poprzez zastosowanie kryptografii. W przeciwieństwie do swojego poprzednika HTTP, HTTPS korzysta z SSL/TLS (Secure Sockets Layer/Transport Layer Security), co pozwala na szyfrowanie danych przesyłanych pomiędzy przeglądarką internetową a serwerem. Dzięki temu, wszelkie informacje, takie jak dane osobowe, hasła czy numery kart kredytowych, są chronione przed podsłuchiwaniem i manipulacją. Użycie HTTPS jest obecnie standardem w branży, zwłaszcza w przypadku stron internetowych, które przetwarzają wrażliwe dane, takich jak sklepy internetowe czy serwisy bankowe. Przykłady zastosowania HTTPS obejmują popularne platformy e-commerce, które implementują ten protokół, aby zbudować zaufanie użytkowników oraz zwiększyć bezpieczeństwo transakcji online. Warto również zauważyć, że wyszukiwarki internetowe, takie jak Google, preferują strony korzystające z HTTPS, co wpływa na ich pozycjonowanie w wynikach wyszukiwania. Wprowadzenie HTTPS jest zatem nie tylko kwestią bezpieczeństwa, ale także praktyki zgodnej z wymaganiami SEO."
  },
  {
    "id": "inf04-534",
    "kat": "cpp",
    "tresc": "Jakie zdarzenie jest wywoływane, gdy kliknięta zostaje myszą nieaktywna kontrolka lub okno?",
    "odpowiedzi": [
      "focus",
      "keyup",
      "blur",
      "validating"
    ],
    "poprawna": 0,
    "wyjasnienie": "W momencie, kiedy klikamy na nieaktywną kontrolkę lub okno w aplikacji, wywoływane jest zdarzenie focus. To jest dość kluczowe w interakcji człowieka z interfejsem graficznym - focus decyduje, która kontrolka staje się „aktywnym” odbiorcą zdarzeń klawiatury oraz innych operacji wejścia. W praktyce, np. w aplikacjach webowych czy desktopowych, jeśli użytkownik kliknie w pole tekstowe, to właśnie focus oznacza, że to pole jest gotowe do przyjęcia tekstu. Co ciekawe, focus można też ustawiać programowo, np. za pomocą metody focus() w JavaScript, co jest często używane do poprawiania użyteczności formularzy (od razu ustawiamy kursor w pierwszym polu). Z mojego doświadczenia, dobrze jest zawsze przemyśleć, które elementy mogą i powinny otrzymywać focus, bo to wpływa na dostępność (ang. accessibility) aplikacji - osoby korzystające z klawiatury czy czytników ekranu są bardzo zależne od logiki focusowania. Branżowe standardy, szczególnie WCAG, mocno podkreślają, żeby nie blokować możliwości uzyskania focusa przez kluczowe kontrolki. Zdarzenie focus ma też kilka niuansów - na przykład nie bąbelkuje w DOM, co czasem zaskakuje początkujących. Moim zdaniem, zrozumienie roli focus w każdej aplikacji interaktywnej to taki absolutny fundament, bez którego łatwo pogubić się w późniejszych, bardziej złożonych interakcjach."
  },
  {
    "id": "inf04-535",
    "kat": "projekt",
    "tresc": "Diagramem, który służy do śledzenia realizacji zadań przez członków zespołu projektowego, może być",
    "odpowiedzi": [
      "Gantta",
      "związków encji",
      "Venna",
      "aktywnosci UML"
    ],
    "poprawna": 0,
    "wyjasnienie": "Diagram Gantta to moim zdaniem jeden z najbardziej praktycznych narzędzi używanych w zarządzaniu projektami, zwłaszcza tam, gdzie zależy nam na zobrazowaniu postępu prac. Ten diagram pozwala nie tylko zobaczyć, jakie zadania są zaplanowane na określony czas, ale też kto za nie odpowiada i jak się mają względem siebie. Osobiście uważam, że z Ganttem łatwiej ogarnąć, kiedy które zadanie się zaczyna, kiedy kończy i czy przypadkiem nie koliduje z innymi. Praktyka pokazuje, że bez takiej wizualizacji łatwo o chaos, szczególnie w większych projektach, gdzie zespół jest rozproszony lub działa zdalnie. Pracując z zespołami spotkałem się z sytuacjami, gdzie właśnie Gantta używało się na codziennych \"standupach\" do oceny postępu i przydzielania nowych zadań. Standardy branżowe, jak np. PMBOK czy metodyka PRINCE2, także polecają diagram Gantta do śledzenia i raportowania statusu projektu. Co ciekawe, narzędzie to jest wykorzystywane zarówno w klasycznym podejściu do zarządzania projektami, jak i coraz częściej w zespołach zwinnych, choć tam bywa trochę uproszczone. Generalnie - jak dla mnie, umiejętność czytania i tworzenia diagramów Gantta to absolutna podstawa, jeśli ktoś myśli poważnie o pracy przy projektach, niezależnie od branży."
  },
  {
    "id": "inf04-536",
    "kat": "sql",
    "tresc": "W klasie o nazwie samochod przypisano atrybuty: marka, rocznik, parametry[]. Atrybuty te powinny zostać zdefiniowane jako",
    "odpowiedzi": [
      "pola",
      "metody",
      "funkcje",
      "interfejsy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pola w klasie samochod to właśnie te elementy, które przechowują dane, takie jak marka, rocznik czy tablica parametry. To jest absolutna podstawa programowania obiektowego - najczęściej spotyka się to w językach takich jak Java, C# albo nawet w Pythonie, choć tam często nazywamy je po prostu atrybutami. Dla przykładu, jeśli tworzysz klasę Samochod w C#, to pole 'marka' będzie np. typu string, 'rocznik' - int, a 'parametry' możesz zadeklarować jako tablicę albo listę (List) zależnie od potrzeb. Przechowywanie danych w polach pozwala na lepszą organizację, bo każda instancja klasy ma swoje własne wartości tych pól. Tak się właśnie tworzy modele danych, na których potem operuje cała aplikacja - czy to baza samochodów w warsztacie, czy system ubezpieczeń komunikacyjnych. Takie podejście jest zgodne z zasadami hermetyzacji i solidnych, nowoczesnych standardów pisania kodu. Dużo profesjonalnych frameworków i narzędzi (np. Entity Framework, Hibernate) korzysta z takiego podejścia, nawet jeśli potem te pola opakowujesz w właściwości (properties). Krótko mówiąc, pola to nieodłączny element każdej klasy, która coś reprezentuje, i moim zdaniem nie da się dobrze projektować kodu obiektowego bez zrozumienia tej konwencji."
  },
  {
    "id": "inf04-537",
    "kat": "testy",
    "tresc": "Która z poniższych technik NIE jest związana z optymalizacją wydajności strony internetowej?",
    "odpowiedzi": [
      "Deep linking",
      "Lazy loading",
      "Minifikacja kodu",
      "Użycie CDN"
    ],
    "poprawna": 0,
    "wyjasnienie": "Deep linking to technika, która polega na linkowaniu bezpośrednio do określonego miejsca w treści danej strony internetowej, omijając jej stronę główną czy inne interfejsy nawigacyjne. Nie wpływa jednak na optymalizację wydajności strony, ponieważ koncentruje się na poprawie nawigacji i doświadczenia użytkownika, a nie na szybkości ładowania strony czy efektywnym zarządzaniu zasobami. Przykładem zastosowania deep linking może być sytuacja, w której użytkownik klika w link do konkretnego produktu w sklepie internetowym, co pozwala mu od razu zobaczyć interesującą go ofertę bez zbędnych kroków dodatkowych. W praktyce, techniki optymalizacji wydajności, takie jak minifikacja kodu, lazy loading i użycie CDN, koncentrują się na zmniejszeniu rozmiaru plików, opóźnianiu ładowania nieistotnych zasobów oraz dystrybucji treści z najbliższych lokalizacji serwerów, co przyczynia się do szybszego dostarczania zawartości do użytkownika. Dlatego właśnie deep linking jest odpowiedzią, która nie jest związana z wydajnością strony."
  },
  {
    "id": "inf04-538",
    "kat": "sieci",
    "tresc": "Który protokół jest wykorzystywany do transferu plików między klientem a serwerem?",
    "odpowiedzi": [
      "FTP",
      "POP3",
      "SMTP",
      "HTTP"
    ],
    "poprawna": 0,
    "wyjasnienie": "Protokół FTP (File Transfer Protocol) jest standardowym protokołem sieciowym, który został zaprojektowany do przesyłania plików między klientem a serwerem. Dzięki FTP użytkownicy mogą łatwo wysyłać i pobierać pliki w sieci, co czyni go nieocenionym narzędziem w administracji serwerami oraz w środowiskach deweloperskich. Protokół ten działa na zasadzie architektury klient-serwer, gdzie klient łączy się z serwerem FTP, autoryzuje się i następnie może przesyłać pliki. W praktyce FTP często wykorzystywane jest do przesyłania dużych plików, tworzenia kopii zapasowych, a także do publikowania stron internetowych na serwerach hostingowych. Istnieje wiele implementacji FTP, w tym wersje bezpieczne, takie jak FTPS i SFTP, które zapewniają dodatkowe warstwy bezpieczeństwa, szyfrując dane podczas transferu. W kontekście standardów branżowych, FTP jest powszechnie akceptowany i stosowany w różnych systemach operacyjnych oraz aplikacjach, co czyni go standardem w zakresie transferu plików w Internecie."
  },
  {
    "id": "inf04-539",
    "kat": "sprzet",
    "tresc": "Jakie aspekty powinny być brane pod uwagę przy tworzeniu zestawów danych?",
    "odpowiedzi": [
      "Metoda alokacji pamięci dla danych",
      "Ilość linii kodu programu",
      "Narzędzia do analizy błędów",
      "Typ zastosowanego kompilatora"
    ],
    "poprawna": 0,
    "wyjasnienie": "Sposób alokacji pamięci dla danych to kluczowy element projektowania zestawów danych, ponieważ wpływa na wydajność i efektywność programu. Dynamiczna alokacja pamięci pozwala na tworzenie struktur, których rozmiar jest zmienny i dostosowuje się w trakcie działania aplikacji. Dzięki temu programiści mogą optymalnie zarządzać zasobami systemowymi, unikając marnowania pamięci lub jej niedoboru. Wybór odpowiedniej metody alokacji, np. stosowanie wskaźników, dynamicznych tablic lub struktur danych takich jak lista czy mapa, pozwala na budowanie bardziej skalowalnych i elastycznych aplikacji."
  },
  {
    "id": "inf04-540",
    "kat": "oop",
    "tresc": "Który z wymienionych wzorców projektowych jest najbardziej odpowiedni do uproszczenia interfejsu złożonego systemu?",
    "odpowiedzi": [
      "Fasada (Facade)",
      "Singleton (Singleton)",
      "Kompozyt (Composite)",
      "Metoda szablonowa (Template method)"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wzorzec projektowy Fasada (Facade) upraszcza interfejs do złożonego systemu poprzez dostarczenie jednolitego punktu dostępu do wielu podsystemów. Dzięki temu klienci mogą korzystać z funkcji systemu za pomocą prostego interfejsu, co zwiększa czytelność kodu i ułatwia jego utrzymanie. Fasada jest szczególnie przydatna w dużych aplikacjach, gdzie wiele modułów wymaga skomplikowanej konfiguracji lub współdziałania. Wprowadzenie fasady ukrywa złożoność wewnętrzną systemu, jednocześnie zapewniając dostęp do niezbędnych funkcjonalności. To rozwiązanie jest często stosowane w systemach z wieloma interfejsami API, w architekturze mikroserwisów oraz przy integracji zewnętrznych bibliotek."
  },
  {
    "id": "inf04-541",
    "kat": "web",
    "tresc": "Wartość liczby 1AF, zapisana w systemie szesnastkowym, po przeliczeniu na system dziesiętny wynosi",
    "odpowiedzi": [
      "431",
      "257",
      "6890",
      "26"
    ],
    "poprawna": 0,
    "wyjasnienie": "Słuchaj, liczba szesnastkowa 1AF to w systemie dziesiętnym 431. Przeliczenie robimy tak: (1 * 16^2) + (10 * 16^1) + (15 * 16^0). To jest jedna z podstawowych rzeczy, które musisz znać przy konwersji liczb. Szczególnie przydaje się to w programowaniu i ogólnie w informatyce, gdzie często mamy do czynienia z różnymi systemami liczbowymi."
  },
  {
    "id": "inf04-542",
    "kat": "cpp",
    "tresc": "Co zostanie wyświetlone po wykonaniu poniższego kodu?",
    "odpowiedzi": [
      "Hello, John!",
      "Hello, undefined!",
      "TypeError: person.sayHello is not a function",
      "Hello, [object Object]!"
    ],
    "poprawna": 0,
    "wyjasnienie": "Metoda sayHello dodana do prototypu korzysta ze słowa this, które w chwili wywołania person.sayHello() wskazuje na obiekt person o właściwości name równej John, więc metoda zwraca napis Hello, John!.",
    "trescHtml": "Co zostanie wyświetlone po wykonaniu poniższego kodu? <pre>function Person(name) {\n  this.name = name;\n}\n\nPerson.prototype.sayHello = function() {\n  return `Hello, ${this.name}!`;\n};\n\nconst person = new Person(&#x27;John&#x27;);\nconsole.log(person.sayHello());\r</pre>"
  },
  {
    "id": "inf04-543",
    "kat": "oop",
    "tresc": "Celem zastosowania wzorca Obserwator w tworzeniu aplikacji WEB jest:",
    "odpowiedzi": [
      "informowanie obiektów o modyfikacji stanu innych obiektów",
      "dostosowanie interfejsu użytkownika do różnych kategorii użytkowników",
      "monitorowanie działań użytkownika oraz generowanie wyjątków",
      "zarządzanie funkcjami synchronicznymi w kodzie aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wzorzec projektowy Obserwator (ang. Observer) to jeden z klasyków ze świata programowania obiektowego i frontendu. Główna jego rola polega na tym, by pozwalać obiektom (obserwatorom) reagować na zmiany stanu innych obiektów (podmiotów) bez sztywnego powiązania tych klas ze sobą. W praktyce, w aplikacjach webowych bardzo często wykorzystuje się ten wzorzec w architekturach typu MVC czy MVVM, gdzie widoki muszą się automatycznie aktualizować po zmianie modelu danych. Przykład: w Reactcie używasz hooka useState lub useEffect - i Twoje komponenty „obserwują” stan aplikacji. Gdy stan się zmienia, komponenty same się przebudowują, a Ty nie musisz ręcznie wywoływać każdej aktualizacji. Podobnie działa np. EventEmitter w Node.js, Redux z subskrypcjami store czy nawet WebSockety, gdzie klient „słucha” na zmiany po stronie serwera. Dzięki temu komunikacja pomiędzy różnymi częściami systemu staje się luźno powiązana, co ułatwia utrzymanie i rozbudowę kodu. Moim zdaniem bez zrozumienia tego wzorca trudno ogarnąć nowoczesny frontend, bo większość bibliotek UI gdzieś pod spodem go wykorzystuje. Przy okazji: Observer to wzorzec zalecany przez GOF (Gang of Four), więc to nie jest tylko „fajna technika”, ale sprawdzony standard branżowy. Warto wiedzieć, że podejście to minimalizuje ryzyko błędów w synchronizacji danych i pozwala naturalnie reagować na zmiany bez pisania stosów callbacków. To spora oszczędność czasu i kodu."
  },
  {
    "id": "inf04-544",
    "kat": "sieci",
    "tresc": "Jaką liczbę warstw zawiera model TCP/IP?",
    "odpowiedzi": [
      "4",
      "5",
      "2",
      "7"
    ],
    "poprawna": 0,
    "wyjasnienie": "Model TCP/IP, znany również jako Internet Protocol Suite, składa się z czterech warstw: warstwy aplikacji, warstwy transportowej, warstwy internetowej oraz warstwy dostępu do sieci. Warstwa aplikacji zajmuje się interakcjami z użytkownikami oraz aplikacjami, implementując protokoły takie jak HTTP, FTP, SMTP. Warstwa transportowa zapewnia komunikację między aplikacjami, w tym protokoły TCP i UDP, które różnią się pod względem niezawodności i kontroli przepływu. Warstwa internetowa, reprezentowana głównie przez protokół IP, odpowiada za adresowanie i trasowanie pakietów danych w sieci. Ostatnia warstwa, warstwa dostępu do sieci, obejmuje protokoły odpowiedzialne za fizyczne przesyłanie danych przez różne media, jak Ethernet czy Wi-Fi. Zrozumienie tych warstw jest kluczowe dla projektowania i implementacji rozwiązań sieciowych, a także dla analizy standardów, takich jak RFC 791 dla IPv4 oraz RFC 2460 dla IPv6, które definiują zasady działania protokołów w warstwie internetowej."
  },
  {
    "id": "inf04-545",
    "kat": "oop",
    "tresc": "Tworząc aplikację opartą na obiektach, należy założyć, że program będzie zarządzany przez",
    "odpowiedzi": [
      "zbiór instancji klas współpracujących ze sobą",
      "pętlę dyspozytora, która w zależności od zdarzenia wywoła właściwą funkcję",
      "moduły zawierające funkcje oraz zmienne globalne",
      "definicję warunków końcowego rozwiązania"
    ],
    "poprawna": 0,
    "wyjasnienie": "W programowaniu obiektowym najważniejsze jest właśnie to, że wszystko opiera się na współpracujących ze sobą instancjach klas, czyli obiektach. To one przechowują dane (atrybuty) i zachowania (metody), a cała logika programu kręci się wokół ich interakcji. W praktyce oznacza to, że projektując aplikację, skupiasz się na tym, jakie obiekty będą potrzebne (np. Użytkownik, Zamówienie, Produkt), jakie mają cechy i jak ze sobą współpracują. Takie podejście pozwala na łatwiejsze zarządzanie złożonymi programami - moim zdaniem dużo prościej utrzymać i rozwijać kod, gdy jest podzielony na logiczne byty. To też zgodne ze standardami jak SOLID czy wzorce projektowe typu MVC, gdzie każda część aplikacji odpowiada za coś konkretnego, a komunikacja odbywa się przez wywołania metod. Przykład? W sklepie internetowym klasy takie jak Koszyk i Produkt \"rozmawiają\" ze sobą: koszyk dodaje produkt, sprawdza jego stan itd. Co ciekawe, takie ułożenie bardzo ułatwia testowanie jednostkowe - testujesz zachowanie pojedynczych obiektów, zamiast całych skomplikowanych funkcji rozsianych po programie. Z własnego doświadczenia mogę powiedzieć, że praca z kodem opartym o obiekty jest po prostu przyjemniejsza, mniej chaotyczna i zdecydowanie bardziej odporna na błędy przy rozwoju projektu."
  },
  {
    "id": "inf04-546",
    "kat": "sql",
    "tresc": "Jakie będzie działanie przedstawionych dwóch równoważnych fragmentów kodu źródłowego?\n\nKod w React:\nfunction Heading(props) {\n    return (\n        <h1> {props.title} </h1>\n    );\n}\n// w metodzie render\nreturn (\n    <Heading title=\"Egzamin zawodowy\" />\n);\nKod w Angular:\n// heading.component.ts\nimport {Component} from '@angular/core';\n@Component({\n    selector: 'app-heading',\n    templateUrl: './heading.component.html',\n    styleUrls: ['./heading.component.css']\n})\n\nexport class HeadingComponent {\n    title:String = \"Egzamin zawodowy\";\n    ...\n}\n// heading.component.html\n<h1>{{title}}</h1>",
    "odpowiedzi": [
      "Wyświetlony na stronie tekst w nagłówku: \"Egzamin zawodowy\"",
      "Wyświetlony na stronie tekst w akapicie: \"Egzamin zawodowy\"",
      "Nadany tytuł każdego elementu HTML: \"Egzamin zawodowy\"",
      "Nadany tytuł strony: \"Egzamin zawodowy\""
    ],
    "poprawna": 0,
    "wyjasnienie": "Komponent React odbiera właściwość title przez props i wstawia ją do nagłówka, a komponent Angular przechowuje tę samą wartość w polu title i wyświetla ją przez interpolację, więc oba warianty pokazują na stronie ten sam tekst Egzamin zawodowy."
  },
  {
    "id": "inf04-547",
    "kat": "projekt",
    "tresc": "Które z poniższych narzędzi jest używane do zarządzania wersjami kodu?",
    "odpowiedzi": [
      "Git",
      "Jenkins",
      "Kubernetes",
      "Docker"
    ],
    "poprawna": 0,
    "wyjasnienie": "Git jest narzędziem służącym do zarządzania wersjami kodu, które zyskało ogromną popularność wśród programistów na całym świecie. Jego podstawową funkcją jest umożliwienie śledzenia zmian w kodzie źródłowym, co jest niezbędne w procesie tworzenia oprogramowania. Dzięki Gitowi możemy w łatwy sposób przechowywać historię zmian, co pozwala na cofanie się do wcześniejszych wersji projektu, a także na pracę zespołową, gdzie wielu programistów może jednocześnie pracować nad różnymi częściami tego samego projektu. Git wspiera również gałęzie (ang. branches), które umożliwiają równoległe rozwijanie nowych funkcji bez zakłócania głównej linii rozwoju. Jest to kluczowe w środowiskach, gdzie rozwój i wydanie nowych funkcji musi być dobrze zorganizowane. Narzędzie to jest nie tylko darmowe, ale również open-source, co oznacza, że każdy może przyczynić się do jego rozwoju. Git jest standardem w branży IT, a jego znajomość jest często wymagana przez pracodawców. Dzięki swojej elastyczności i wszechstronności Git jest stosowany w projektach open-source, komercyjnych i edukacyjnych."
  },
  {
    "id": "inf04-548",
    "kat": "sprzet",
    "tresc": "Jaki typ pamięci RAM powinno się wybrać do efektywnego komputera do gier?",
    "odpowiedzi": [
      "DDR5",
      "DDR3",
      "LPDDR4",
      "DDR4"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybór odpowiedniego rodzaju pamięci RAM jest kluczowy dla osiągnięcia maksymalnej wydajności w komputerze gamingowym. DDR5, najnowszy standard pamięci dynamicznej RAM, oferuje znaczące ulepszenia w porównaniu do swoich poprzedników. Główne różnice dotyczą prędkości, efektywności energetycznej oraz pojemności. DDR5 może oferować prędkości sięgające 8400 MT/s, co przyczynia się do szybszego transferu danych, co ma bezpośredni wpływ na wydajność gier i aplikacji wymagających wysokiej przepustowości. Ponadto, DDR5 wprowadza architekturę, która pozwala na zwiększenie ilości pamięci w jednym module, co umożliwia konfiguracje do 128 GB na pojedynczy moduł, co jest niezwykle korzystne dla graczy korzystających z bardziej wymagających tytułów. Przykłady gier, które potrafią w pełni wykorzystać możliwości DDR5 to Cyberpunk 2077 czy Call of Duty: Warzone, gdzie wydajność pamięci jest kluczowym elementem w uzyskiwaniu płynności rozgrywki. Stosowanie DDR5 nie tylko poprawia wydajność, ale również zwiększa przyszłościowość sprzętu, co sprawia, że jest to najlepszy wybór na dzisiejszym rynku komputerów gamingowych."
  },
  {
    "id": "inf04-549",
    "kat": "projekt",
    "tresc": "Jaki model zarządzania projektami przewiduje, że wszystkie etapy są realizowane jeden po drugim, bez możliwości wrócenia do wcześniejszych faz?",
    "odpowiedzi": [
      "Model kaskadowy (waterfall)",
      "Model przyrostowy",
      "Model spiralny",
      "Metodyki zwinne (Agile)"
    ],
    "poprawna": 0,
    "wyjasnienie": "Model kaskadowy (Waterfall) zakłada, że każda faza projektu jest realizowana sekwencyjnie, bez możliwości powrotu do wcześniejszych etapów. Każda faza musi zostać zakończona przed rozpoczęciem kolejnej, co sprawia, że model ten jest przewidywalny i dobrze nadaje się do projektów o jasno określonych wymaganiach. Dzięki temu ryzyko błędów jest minimalizowane na wczesnym etapie, co zwiększa stabilność projektu. Waterfall jest często stosowany w projektach infrastrukturalnych i rządowych, gdzie istotna jest dokładność i zgodność z pierwotnym planem."
  },
  {
    "id": "inf04-550",
    "kat": "testy",
    "tresc": "Co to jest dependency injection w programowaniu?",
    "odpowiedzi": [
      "Technika, w której obiekt otrzymuje inne obiekty, od których zależy",
      "Proces kompilacji kodu źródłowego do kodu maszynowego",
      "Metoda projektowania interfejsu użytkownika",
      "Metoda optymalizacji zapytań do bazy danych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dependency injection (DI) to technika programowania, która polega na dostarczaniu obiektom ich zależności z zewnątrz, zamiast tworzenia ich samodzielnie wewnątrz klasy. Dzięki temu kod staje się bardziej modularny, łatwiejszy do testowania i utrzymania. Przykładem zastosowania DI jest framework Spring w języku Java, który umożliwia zarządzanie zależnościami za pomocą kontenerów IoC (Inversion of Control). Korzyści płynące z używania DI obejmują zwiększenie elastyczności oraz ułatwienie wprowadzania zmian w kodzie, ponieważ zmiany w jednej klasie nie wymagają modyfikacji innych. DI wspiera zasady SOLID, szczególnie zasadę odwrócenia zależności (Dependency Inversion Principle), co prowadzi do bardziej przejrzystego i zrozumiałego kodu. W praktyce, implementacja DI może odbywać się za pomocą konstruktorów, setterów lub interfejsów, co daje programiście wybór w doborze najodpowiedniejszej metody dla danego projektu."
  },
  {
    "id": "inf04-551",
    "kat": "web",
    "tresc": "Jakie metody pozwalają na przesłanie danych z serwera do aplikacji front-end?",
    "odpowiedzi": [
      "formatu JSON",
      "biblioteki jQuery",
      "protokołu SSH",
      "metody POST"
    ],
    "poprawna": 0,
    "wyjasnienie": "Format JSON to zdecydowanie najpopularniejszy i najwygodniejszy sposób przesyłania danych pomiędzy serwerem a aplikacją front-end. JSON, czyli JavaScript Object Notation, jest lekkim formatem wymiany danych, który został zaprojektowany właśnie pod kątem prostoty odczytu i zapisu, zarówno przez ludzi, jak i maszyny. Moim zdaniem trudno dziś znaleźć nowoczesną aplikację webową, która nie korzysta z JSON-a. W praktyce wygląda to tak, że serwer generuje odpowiedź HTTP z danymi w formacie JSON, a front-end (często napisany w JavaScript lub TypeScript) potrafi je bez problemu sparsować i wykorzystać. Standardy branżowe - jak REST API czy GraphQL - bazują w dużej mierze na tym formacie, bo jest uniwersalny, prosty i dobrze wspierany przez frameworki. JSON wspiera nawet zagnieżdżone struktury, tablice, obiekty, więc przekazywanie danych jest bardzo elastyczne. Z mojego doświadczenia, dzięki JSON-owi można bardzo sprawnie integrować różne technologie na back-endzie i front-endzie, co się naprawdę często przydaje przy dużych projektach. Warto pamiętać, że praktycznie każdy język programowania ma biblioteki do obsługi JSON-a, więc nie ma tu żadnych barier technologicznych. Nawet przy komunikacji asynchronicznej (np. z użyciem fetch czy XMLHttpRequest) JSON jest domyślnym wyborem. Tak naprawdę, jeśli chodzi o wymianę danych w aplikacjach webowych, JSON jest po prostu standardem de facto i warto go dobrze znać."
  },
  {
    "id": "inf04-552",
    "kat": "oop",
    "tresc": "Która metoda w obrębie klasy jest uruchamiana automatycznie podczas tworzenia kopii obiektu?",
    "odpowiedzi": [
      "Konstruktor kopiujący",
      "Metoda zaprzyjaźniona",
      "Destruktor",
      "Metoda statyczna"
    ],
    "poprawna": 0,
    "wyjasnienie": "Konstruktor kopiujący to taka specyficzna metoda w klasie, która działa, kiedy robimy nowy obiekt jako kopię już istniejącego. Dzięki temu możemy skopiować wartości pól z jednego obiektu do drugiego. To naprawdę ważne, zwłaszcza gdy mówimy o zarządzaniu pamięcią. Na przykład w C++ może to wyglądać tak: `Samochod(const Samochod &inny) { marka = inny.marka; przebieg = inny.przebieg; }`. Konstruktor kopiujący ma na celu uniknięcie problemów związanych z tzw. płytkim kopiowaniem, co może prowadzić do różnych błędów, jak wielokrotne zwolnienie tej samej pamięci. Generalnie mówiąc, jest to kluczowy mechanizm, który pomaga utrzymać bezpieczeństwo i poprawność działania naszej aplikacji."
  },
  {
    "id": "inf04-553",
    "kat": "sql",
    "tresc": "Co to jest Docker?",
    "odpowiedzi": [
      "Platforma do tworzenia, wdrażania i uruchamiania aplikacji w kontenerach",
      "System zarządzania bazami danych NoSQL",
      "Framework do tworzenia aplikacji mobilnych",
      "Narzędzie do testowania wydajności aplikacji webowych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Docker to platforma do konteneryzacji, która pozwala pakować aplikację wraz z jej zależnościami w przenośne kontenery oraz łatwo je budować, wdrażać i uruchamiać w różnych środowiskach."
  },
  {
    "id": "inf04-554",
    "kat": "algo",
    "tresc": "Jakie jest zastosowanie języka XAML przy tworzeniu aplikacji desktopowych?",
    "odpowiedzi": [
      "Do projektowania graficznego interfejsu użytkownika",
      "Do obsługi zdarzeń klawiatury",
      "Do optymalizacji działania aplikacji",
      "Do zarządzania bazami danych"
    ],
    "poprawna": 0,
    "wyjasnienie": "XAML (Extensible Application Markup Language) to język znaczników wykorzystywany w technologii WPF (Windows Presentation Foundation) oraz UWP (Universal Windows Platform) do projektowania graficznego interfejsu użytkownika (GUI). XAML pozwala na definiowanie układów, przycisków, etykiet oraz innych elementów interaktywnych w aplikacjach desktopowych. Dzięki XAML, projektowanie interfejsu jest intuicyjne, a kod interfejsu jest oddzielony od logiki aplikacji, co sprzyja przejrzystości projektu. XAML wspiera animacje, style i szablony, co umożliwia budowę nowoczesnych, dynamicznych aplikacji. Jego elastyczność i możliwość współpracy z C# sprawiają, że XAML jest niezastąpiony w środowisku Windows."
  },
  {
    "id": "inf04-555",
    "kat": "bhp",
    "tresc": "Jaką kategorię własności intelektualnej reprezentują znaki towarowe?",
    "odpowiedzi": [
      "Własność przemysłowa",
      "Autorskie prawa majątkowe",
      "Prawa pokrewne",
      "Dobra niematerialne"
    ],
    "poprawna": 0,
    "wyjasnienie": "Znaki towarowe należą do kategorii własności przemysłowej. Ochrona znaków towarowych pozwala firmom na zabezpieczenie ich brandingu, logotypów oraz nazw produktów przed nieuprawnionym wykorzystaniem przez konkurencję. Rejestracja znaku towarowego daje właścicielowi prawo do wyłącznego używania go w celach komercyjnych i przeciwdziałania naruszeniom. Własność przemysłowa obejmuje także patenty, wzory przemysłowe i oznaczenia geograficzne, stanowiąc kluczowy element strategii ochrony marki oraz wartości firmy na rynku międzynarodowym."
  },
  {
    "id": "inf04-556",
    "kat": "web",
    "tresc": "Co to jest SPA (Single Page Application)?",
    "odpowiedzi": [
      "Aplikacja webowa działająca na jednej stronie, dynamicznie aktualizująca treść bez przeładowywania całej strony",
      "Technika optymalizacji kodu w aplikacjach JavaScript",
      "Format pliku używany w aplikacjach do przetwarzania danych",
      "Metoda projektowania interfejsu użytkownika dla aplikacji mobilnych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Single Page Application (SPA) to typ aplikacji internetowej, która działa na jednej stronie, umożliwiając dynamiczne ładowanie treści bez konieczności przeładowania całej witryny. W tradycyjnych aplikacjach webowych, każda interakcja użytkownika, która wymagała zmiany treści, wiązała się z odświeżeniem strony. W przypadku SPA, korzysta się z technologii takich jak AJAX, WebSockets czy API, co pozwala na asynchroniczne pobieranie danych z serwera. Przykłady SPA to popularne frameworki i biblioteki, takie jak React, Angular czy Vue.js. Dzięki tym technologiom, użytkownicy mogą doświadczyć płynniejszego i bardziej responsywnego interfejsu. Dobrą praktyką w projektowaniu SPA jest stosowanie wzorców projektowych, takich jak MVC (Model-View-Controller), co ułatwia zarządzanie kodem oraz jego modułowość. SPA są szczególnie przydatne w aplikacjach wymagających intensywnej interakcji, takich jak platformy e-commerce czy aplikacje społecznościowe, gdzie kluczowa jest szybkość i komfort użytkowania."
  },
  {
    "id": "inf04-557",
    "kat": "web",
    "tresc": "Które z poniższych nie jest narzędziem do zarządzania stanem w aplikacjach React?",
    "odpowiedzi": [
      "Webpack",
      "Context API",
      "MobX",
      "Redux"
    ],
    "poprawna": 0,
    "wyjasnienie": "Webpack to narzędzie do budowania, które służy do zarządzania zasobami w projekcie, a nie do zarządzania stanem aplikacji. Jego głównym celem jest przekształcanie i optymalizacja plików, takich jak JavaScript, CSS czy obrazy, przed ich wdrożeniem na produkcję. Dzięki Webpackowi można tworzyć modułowe aplikacje, które pozwalają na łatwe zarządzanie zależnościami. Przykładem użycia Webpacka może być skonfigurowanie go do kompresji plików JavaScript oraz CSS w celu zwiększenia wydajności aplikacji. W praktyce, Webpack jest szeroko stosowany w projektach React, aby efektywnie łączyć i optymalizować kod z różnych źródeł, co przekłada się na szybsze ładowanie się aplikacji. Standardy dotyczące zarządzania projektami przewidują, że narzędzia do budowania, takie jak Webpack, powinny być odpowiednio skonfigurowane w celu zapewnienia najlepszych praktyk dotyczących wydajności i organizacji kodu."
  },
  {
    "id": "inf04-558",
    "kat": "sql",
    "tresc": "Które z wymienionych sformułowań najlepiej definiuje oprogramowanie typu ransomware?",
    "odpowiedzi": [
      "Oprogramowanie uniemożliwiające dostęp do danych w celu wymuszenia zapłaty",
      "Złośliwe aplikacje wyświetlające reklamy",
      "Programy zbierające prywatne dane bez zgody użytkownika",
      "Oprogramowanie stosowane do realizacji ataków DDoS"
    ],
    "poprawna": 0,
    "wyjasnienie": "Oprogramowanie typu ransomware to rodzaj złośliwego oprogramowania, które ma na celu zablokowanie dostępu do danych użytkownika, a następnie wymuszenie okupu w zamian za ich przywrócenie. Ransomware działa na zasadzie szyfrowania plików na zainfekowanym urządzeniu, co uniemożliwia użytkownikowi korzystanie z danych. Po dokonaniu szyfrowania, ofiara otrzymuje wiadomość z żądaniem okupu, zazwyczaj w kryptowalutach, które mają na celu anonimowość transakcji. Przykłady ransomware to oprogramowanie takie jak WannaCry oraz Petya, które spowodowały globalne ataki, skutkując znacznymi stratami finansowymi dla wielu organizacji. Zgodnie z definicjami i standardami, takimi jak NIST (National Institute of Standards and Technology), ransomware jest klasyfikowane jako jedno z najpoważniejszych zagrożeń dla bezpieczeństwa informacji. Warto również zauważyć, że ransomware rozwija się, a jego twórcy stosują różne techniki, aby zwiększyć skuteczność ataków, takie jak wykorzystywanie luk w oprogramowaniu oraz phishing, aby zainfekować systemy użytkowników."
  },
  {
    "id": "inf04-559",
    "kat": "mobile",
    "tresc": "Mobilna aplikacja przedstawia listę, w której każdy element można dotknąć palcem, aby zobaczyć jego detale. Zdarzenie, które odpowiada tej czynności, to",
    "odpowiedzi": [
      "tapped.",
      "button clicked.",
      "value changed.",
      "toggled."
    ],
    "poprawna": 0,
    "wyjasnienie": "Zdarzenie 'tapped' oznacza, że stuknęliśmy w coś na liście na naszym telefonie. To takie podstawowe zdarzenie, które przydaje się w aplikacjach mobilnych. Dzięki temu możemy wchodzić w interakcje z różnymi elementami, na przykład, gdy klikniemy na coś w liście, pojawią się dodatkowe szczegóły. Ta obsługa zdarzeń 'tap' jest naprawdę ważna w aplikacjach mobilnych, bo to w zasadzie główny sposób, w jaki poruszamy się po interfejsie."
  },
  {
    "id": "inf04-560",
    "kat": "projekt",
    "tresc": "Jakie jest przeznaczenie polecenia \"git merge\"?",
    "odpowiedzi": [
      "Do łączenia zmian z różnych gałęzi",
      "Do usuwania zmian w repozytorium",
      "Do pobierania aktualizacji zdalnego repozytorium",
      "Do zakładania nowego repozytorium"
    ],
    "poprawna": 0,
    "wyjasnienie": "Polecenie \"git merge\" służy w Git do łączenia zmian z różnych gałęzi. Kiedy pracujemy w zespole i każdy programista rozwija swój fragment kodu na osobnej gałęzi, w pewnym momencie trzeba te zmiany zebrać do kupy, żeby powstała jedna, wspólna wersja projektu. Tu właśnie pojawia się \"merge\" - pozwala w prosty sposób dołączyć zmiany z jednej gałęzi do drugiej, najczęściej z feature branch do develop albo main. Praktycznie rzecz biorąc, to polecenie sprawdza się zawsze wtedy, gdy chcemy zintegrować efekty pracy kilku osób lub wersje rozwojowe z główną linią kodu. Moim zdaniem, korzystanie z \"git merge\" to w zasadzie codzienność w projektach zespołowych, bo prawie nikt już nie pracuje tylko na jednej gałęzi. Warto też pamiętać, że merge może czasem prowadzić do konfliktów, jeśli te same fragmenty plików były zmieniane równolegle - wtedy trzeba ręcznie rozwiązać te rozbieżności. W praktyce, dobrą praktyką jest regularne mergowanie, żeby uniknąć lawiny konfliktów na koniec sprintu. Dla mnie \"merge\" to narzędzie absolutnie kluczowe, bez którego ciężko sobie wyobrazić sensowną pracę z Gitem. No i jeszcze - to nie to samo co \"rebase\", chociaż oba służą do integracji zmian, ale w różny sposób. Merge zostawia historię połączeń, co ułatwia śledzenie zmian w większych projektach."
  },
  {
    "id": "inf04-561",
    "kat": "cpp",
    "tresc": "Który z wymienionych elementów stanowi przykład złożonego typu danych?",
    "odpowiedzi": [
      "struct",
      "bool",
      "char",
      "int"
    ],
    "poprawna": 0,
    "wyjasnienie": "Typ 'struct' w C++ to super sprawa, bo pozwala na trzymanie różnych danych pod jedną nazwą. Dzięki temu można łatwo zorganizować zmienne, które różnią się typami. Wyobraź sobie, że możesz stworzyć strukturę, która będzie reprezentować na przykład samochód z jego marką, rocznikiem i ceną. To naprawdę ułatwia pracę z danymi! Każde pole w strukturze może mieć inny typ, co czyni 'struct' bardzo uniwersalnym narzędziem do modelowania różnych obiektów, jak ludzie czy produkty. W zasadzie, to takie logiczne pudełko, do którego wrzucasz różne informacje i masz do nich szybki dostęp."
  },
  {
    "id": "inf04-562",
    "kat": "projekt",
    "tresc": "Diagram Gantta, który został zaprezentowany, odnosi się do projektu IT. Przyjmując, że każdy członek zespołu posiada odpowiednie kompetencje do realizacji każdego z zadań, a każde zadanie może być przypisane tylko jednej osobie, która poświęca na nie pełen dzień pracy, to minimalna liczba osób w zespole wynosi",
    "odpowiedzi": [
      "2 osoby",
      "4 osoby",
      "1 osobę",
      "5 osób"
    ],
    "poprawna": 0,
    "wyjasnienie": "Diagram Gantta to narzędzie wizualne używane do planowania i zarządzania projektami. Pokazuje harmonogram zadań w czasie. Na przedstawionym diagramie mamy pięć zadań projektowych: Projekt aplikacji Grafika Strona WWW Aplikacja front-end i Aplikacja back-end. Aby określić minimalną liczbę osób potrzebnych do realizacji projektu należy zidentyfikować które zadania mogą być realizowane równocześnie. Z diagramu wynika że w pierwszym tygodniu (1.02 - 7.02) realizowane są zadania Projekt aplikacji i Grafika które wymagają dwóch osób. W kolejnych tygodniach zadania są ułożone tak by unikać nakładania się co oznacza że w każdej kolejnej fazie projektu można kontynuować prace przydzielając jedną osobę do każdego zadania. Dlatego minimalna liczba osób wymagana do realizacji tego projektu to dwie. Taki sposób planowania jest zgodny z zasadami efektywnego zarządzania zasobami w projektach informatycznych co pozwala na optymalne wykorzystanie czasu i umiejętności zespołu. Zastosowanie metody diagramu Gantta jest powszechną praktyką w branży IT pozwalającą na lepsze zobrazowanie zależności i potrzeb kadrowych w projektach.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53889.jpg"
    }
  },
  {
    "id": "inf04-563",
    "kat": "oop",
    "tresc": "Co oznacza skrót SOLID w programowaniu obiektowym?",
    "odpowiedzi": [
      "Zbiór pięciu zasad projektowania oprogramowania ułatwiających tworzenie czytelnego kodu",
      "System organizacji zadań w metodologii zwinnej używany w Scrum",
      "Popularna metodologia testowania aplikacji mobilnych i webowych",
      "Standard tworzenia dokumentacji technicznej dla aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Skrót SOLID odnosi się do pięciu podstawowych zasad projektowania obiektowego, które zostały sformułowane przez Roberta C. Martina. Zasady te, a mianowicie: Single Responsibility Principle (SRP), Open/Closed Principle (OCP), Liskov Substitution Principle (LSP), Interface Segregation Principle (ISP) oraz Dependency Inversion Principle (DIP), mają na celu ułatwienie tworzenia czytelnego, łatwego do modyfikacji i rozszerzenia kodu. Przykładowo, zasada SRP mówi o tym, że każda klasa powinna mieć jedną odpowiedzialność, co pozwala na łatwiejsze wprowadzanie zmian oraz testowanie. Implementacja SOLID sprzyja także lepszej organizacji kodu, co jest kluczowe w dużych projektach, gdzie złożoność i liczba współpracujących komponentów mogą prowadzić do trudności w zarządzaniu. Przykład praktyczny można zobaczyć w aplikacji używającej wzorców projektowych, gdzie zasady SOLID pomagają w tworzeniu elastycznych i dobrze zorganizowanych systemów. W branży programistycznej, przestrzeganie tych zasad jest uznawane za dobrą praktykę, co przyczynia się do zwiększenia jakości oprogramowania oraz satysfakcji zespołów developerskich."
  },
  {
    "id": "inf04-564",
    "kat": "cpp",
    "tresc": "Jakie wartości może przyjąć zmienna typu boolean?",
    "odpowiedzi": [
      "true, false",
      "O oraz każdą liczbę całkowitą",
      "1, -1",
      "trzy dowolne liczby naturalne"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zmienna typu logicznego (boolowskiego) w językach programowania, takich jak C++, Java czy Python, może przyjmować tylko dwie wartości: true (prawda) oraz false (fałsz). Te wartości są fundamentalne w logice komputerowej, ponieważ umożliwiają podejmowanie decyzji oraz kontrolowanie przepływu programu poprzez struktury warunkowe, takie jak instrukcje if, while czy for. Na przykład, w języku Python, tworząc zmienną logiczną, możemy użyć operatorów porównania, aby określić, czy dwie wartości są równe: is_equal = (5 == 5), co ustawia is_equal na true. Zmienne logiczne są zdefiniowane w standardach programowania, takich jak IEEE 754 dla reprezentacji liczb zmiennoprzecinkowych, gdzie wartość logiczna jest kluczowa dla operacji porównawczych. Dobrze zrozumiana logika boolowska jest niezbędna dla programistów, ponieważ stanowi podstawę algorytmu decyzyjnego oraz wpływa na efektywność kodu."
  },
  {
    "id": "inf04-565",
    "kat": "web",
    "tresc": "Co to jest REST API?",
    "odpowiedzi": [
      "Architektura API oparta o zasoby i standardowe operacje HTTP",
      "Framework do testowania API",
      "Protokół sieciowy do transferu danych binarnych",
      "Biblioteka JavaScript do komunikacji z bazami danych"
    ],
    "poprawna": 0,
    "wyjasnienie": "REST API (Representational State Transfer Application Programming Interface) to architektura API, która koncentruje się na zasobach i wykorzystuje standardowe operacje HTTP, takie jak GET, POST, PUT i DELETE. Dzięki tej architekturze każdy zasób, na przykład użytkownik czy produkt, jest reprezentowany przez unikalny identyfikator URL, co ułatwia dostęp i manipulację danymi. REST API jest szeroko stosowane w aplikacjach webowych i mobilnych, ponieważ pozwala na łatwą integrację różnych systemów oraz umożliwia wykorzystanie technologii takich jak JSON i XML do wymiany danych. Przykładem praktycznego zastosowania REST API może być aplikacja do zarządzania zadaniami, w której użytkownicy mogą tworzyć, edytować i usuwać zadania za pomocą odpowiednich zapytań HTTP. Dobrą praktyką przy projektowaniu REST API jest stosowanie odpowiednich statusów HTTP, takich jak 200 (OK), 201 (Created) czy 404 (Not Found), co ułatwia komunikację między klientem a serwerem oraz zwiększa transparentność działania API. Dodatkowo, REST API jest zgodne z zasadą bezstanowości, co oznacza, że każdy nowy request zawiera wszystkie informacje potrzebne do jego przetworzenia."
  },
  {
    "id": "inf04-566",
    "kat": "cpp",
    "tresc": "Co zostanie wypisane w konsoli po wykonaniu poniższego kodu?",
    "odpowiedzi": [
      "1, 2, 4, 5",
      "0, 1, 2, 3, 4",
      "1, 2, 3, 4, 5",
      "0, 1, 2, 4, 5"
    ],
    "poprawna": 0,
    "wyjasnienie": "W przedstawionym kodzie mamy do czynienia z pętlą while, która działa, dopóki zmienna i jest mniejsza od 5. Na początku i jest równe 0, a w każdej iteracji pętli i jest zwiększane o 1. Wewnątrz pętli mamy warunek, który sprawdza, czy i jest równe 3. Jeżeli tak, to używamy instrukcji continue, co oznacza, że pomijamy resztę kodu w tej iteracji i wracamy do początku pętli. Przeanalizujmy, co się stanie w kolejnych iteracjach: w pierwszej iteracji i jest 1, więc wypisujemy 1, w drugiej iteracji i jest 2, więc wypisujemy 2. Gdy i osiąga 3, warunek if jest spełniony i przechodzimy do następnej iteracji, nie wypisując nic. Następnie i staje się 4 i 5, które również są wypisywane. W efekcie na konsoli zostanie wypisane 1, 2, 4, 5. Takie podejście pokazuje, jak ważne jest zrozumienie działania pętli i instrukcji sterujących w JavaScript, co jest kluczowe w programowaniu i pozwala na efektywne zarządzanie przepływem kodu.",
    "trescHtml": "Co zostanie wypisane w konsoli po wykonaniu poniższego kodu? <pre>let i = 0;\nwhile (i &lt; 5) {\n  i++;\n  if (i === 3) continue;\n  console.log(i);\n}</pre>"
  },
  {
    "id": "inf04-567",
    "kat": "mobile",
    "tresc": "Które z wymienionych narzędzi najlepiej chroni dane na urządzeniach mobilnych?",
    "odpowiedzi": [
      "Szyfrowanie danych na urządzeniu",
      "Nieaktualne oprogramowanie",
      "Hasło ustawione na urządzeniu",
      "Zainstalowanie aplikacji rozrywkowych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Szyfrowanie danych na urządzeniu przenośnym to jedna z najskuteczniejszych metod zabezpieczania poufnych informacji. Szyfrowanie przekształca dane w formę, która jest nieczytelna dla osób nieposiadających odpowiedniego klucza deszyfrującego. Dzięki temu, nawet jeśli urządzenie zostanie zgubione lub skradzione, dane pozostają zabezpieczone przed nieautoryzowanym dostępem. Szyfrowanie to standardowa praktyka stosowana przez największe firmy technologiczne i jest zalecana we wszystkich urządzeniach przenośnych, takich jak laptopy i smartfony."
  },
  {
    "id": "inf04-568",
    "kat": "cpp",
    "tresc": "W języku C++, zakładając, że przedstawiony fragment kodu poprawnie się skompiluje i zostanie wykonany, to zmiennej liczba przypisana zostanie wartość:",
    "odpowiedzi": [
      "pseudolosowa nie większa niż 999",
      "dowolna pseudolosowa z przedziału typu int",
      "równa 1000",
      "rzeczywista podzielna przez 1000"
    ],
    "poprawna": 0,
    "wyjasnienie": "Funkcja rand() zwraca pseudolosową liczbę całkowitą, a operator reszty z dzielenia przez 1000 ogranicza wynik do zakresu od 0 do 999, więc zmienna liczba nigdy nie przekroczy wartości 999.",
    "trescHtml": "W języku C++, zakładając, że przedstawiony fragment kodu poprawnie się skompiluje i zostanie wykonany, to zmiennej liczba przypisana zostanie wartość:<br><br><pre>int liczba = rand() % 1000;</pre>"
  },
  {
    "id": "inf04-569",
    "kat": "web",
    "tresc": "Wartości składowych RGB koloru #AA41FF zapisane w systemie szesnastkowym po przekształceniu na system dziesiętny są odpowiednio",
    "odpowiedzi": [
      "170, 65, 255",
      "170, 64, 255",
      "160, 65, 255",
      "160, 64, 255"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kolor zapisany w postaci szesnastkowej #AA41FF to jeden z najpopularniejszych formatów wykorzystywanych np. w CSS i projektowaniu graficznym. Składa się z trzech dwucyfrowych wartości: AA dla czerwonego (R), 41 dla zielonego (G) i FF dla niebieskiego (B). Zamiana tych wartości na system dziesiętny jest kluczowa, żeby lepiej zrozumieć jak działa model RGB - czyli mieszanie trzech podstawowych barw światła w różnych proporcjach. AA w szesnastkowym to 170 w dziesiętnym (bo A=10, więc 10*16+10=170), 41 to 4*16+1=65, a FF to 15*16+15=255. Taka konwersja przydaje się w codziennej pracy z grafiką czy front-endem - na przykład podczas ręcznego tworzenia palet kolorów lub dostosowywania barw ikon w interfejsach użytkownika. Co ciekawe, w wielu narzędziach do projektowania można dowolnie przełączać się między tymi zapisami, żeby precyzyjnie ustawić wybrane odcienie. Moim zdaniem, zrozumienie tej konwersji pomaga lepiej ogarnąć, jak komputery interpretują kolory i jak potem wyświetlają je na ekranie. Praktyka pokazuje, że większość błędów przy pracy z kolorami wynika właśnie z nieprawidłowego przeliczania wartości. No i taka wiedza to prawdziwy fundament dla każdego, kto myśli poważnie o pracy z grafiką czy programowaniem front-endu - nie da się jej pominąć w żadnym sensownym kursie."
  },
  {
    "id": "inf04-570",
    "kat": "testy",
    "tresc": "Co to jest Webpack?",
    "odpowiedzi": [
      "Narzędzie do budowania modułów i zarządzania zależnościami w aplikacjach JavaScript",
      "Framework JavaScript do tworzenia aplikacji mobilnych",
      "Biblioteka do testowania kodu JavaScript",
      "System zarządzania bazami danych dla aplikacji Node.js"
    ],
    "poprawna": 0,
    "wyjasnienie": "Webpack to zaawansowane narzędzie do budowania modułów, które znacząco ułatwia zarządzanie zależnościami w aplikacjach JavaScript. Umożliwia on zorganizowane łączenie różnych zasobów, takich jak skrypty JavaScript, style CSS, obrazy i inne pliki, w jeden lub kilka plików wyjściowych. Dzięki temu programiści mogą zoptymalizować czas ładowania aplikacji, minimalizując rozmiar plików i eliminując zbędne zapytania do serwera. Przykładowo, korzystając z Webpacka, można skonfigurować automatyczną kompresję kodu i zastosowanie technik takich jak kod dzielony (code splitting), co znacząco podnosi wydajność aplikacji. Dodatkowo, Webpack wspiera różne wtyczki i loadery, co pozwala na łatwą integrację z narzędziami do kompilacji, takimi jak Babel, umożliwiający użycie nowoczesnych funkcji JavaScript, które mogą nie być jeszcze wspierane przez wszystkie przeglądarki. Standardy branżowe kładą duży nacisk na efektywność i utrzymywalność kodu, a Webpack, będąc częścią ekosystemu JavaScript, skutecznie wspiera te zasady."
  },
  {
    "id": "inf04-571",
    "kat": "sieci",
    "tresc": "Jaki jest zasadniczy cel ataku phishingowego?",
    "odpowiedzi": [
      "Zbieranie danych osobowych za pomocą podszywających się stron lub wiadomości",
      "Uniemożliwienie dostępu do usług internetowych",
      "Zakłócanie pracy sieci przez nadmiarowe zapytania",
      "Kradzież haseł z pamięci operacyjnej urządzenia"
    ],
    "poprawna": 0,
    "wyjasnienie": "Głównym celem ataku phishingowego jest przejęcie danych osobowych ofiary, co realizowane jest poprzez wykorzystanie fałszywych stron internetowych lub wiadomości. Atakujący tworzą atrakcyjne i wiarygodne kopie legalnych stron, często podszywając się pod znane instytucje bankowe, portale społecznościowe czy serwisy e-commerce. Użytkownik, nieświadomy zagrożenia, wprowadza swoje dane logowania, numery kart kredytowych lub inne wrażliwe informacje, które trafiają w ręce cyberprzestępców. Aby ułatwić ten proces, phisherzy często wykorzystują techniki inżynierii społecznej, takie jak fałszywe powiadomienia o konieczności weryfikacji konta. Przykłady skutecznych ataków phishingowych obejmują kampanie wysyłania e-maili, które informują użytkowników o rzekomych problemach z kontem, kierując ich na podszyte strony. Standardy bezpieczeństwa, takie jak DMARC, SPF i DKIM, są kluczowe dla ochrony przed tego rodzaju atakami, jednak ich brak lub niewłaściwe wdrożenie zwiększa podatność na phishing."
  },
  {
    "id": "inf04-572",
    "kat": "cpp",
    "tresc": "Który z wymienionych elementów można zdefiniować jako psychofizyczny?",
    "odpowiedzi": [
      "Stres i monotonia pracy",
      "Zanieczyszczenie powietrza",
      "Promieniowanie elektromagnetyczne",
      "Nadmiar światła w miejscu pracy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Czynniki psychofizyczne w środowisku pracy obejmują takie elementy jak stres, monotonia pracy oraz nadmierne obciążenie organizmu. Są to zagrożenia, które mogą prowadzić do wypalenia zawodowego, depresji, spadku koncentracji i zwiększonego ryzyka popełniania błędów. Stres i monotonia pracy to jedne z najczęstszych psychofizycznych zagrożeń, które mogą wpływać nie tylko na zdrowie psychiczne, ale również na fizyczne samopoczucie pracownika. W celu ich minimalizacji organizacje wdrażają programy wsparcia psychologicznego, zapewniają przerwy, rotację obowiązków i dbają o dobrą atmosferę w pracy. Kluczowe jest także odpowiednie zarządzanie czasem pracy i eliminowanie monotonnych zadań na rzecz bardziej zróżnicowanych obowiązków."
  },
  {
    "id": "inf04-573",
    "kat": "sprzet",
    "tresc": "Jakie są kluczowe różnice między typami stałoprzecinkowymi a zmiennoprzecinkowymi?",
    "odpowiedzi": [
      "Typy stałoprzecinkowe przechowują liczby całkowite, a typy zmiennoprzecinkowe przechowują liczby z ułamkami dziesiętnymi",
      "Typy stałoprzecinkowe wymagają większej ilości pamięci niż typy zmiennoprzecinkowe",
      "Typy stałoprzecinkowe obsługują liczby ujemne, natomiast typy zmiennoprzecinkowe tylko dodatnie",
      "Typy zmiennoprzecinkowe przechowują wyłącznie liczby ujemne"
    ],
    "poprawna": 0,
    "wyjasnienie": "Główna różnica między typami stałoprzecinkowymi a zmiennoprzecinkowymi polega na tym, że stałoprzecinkowe przechowują liczby całkowite, podczas gdy zmiennoprzecinkowe przechowują liczby z częściami dziesiętnymi. Stałoprzecinkowe typy, takie jak 'int', są bardziej efektywne pod względem wydajności i zajmują mniej pamięci, co czyni je idealnym rozwiązaniem w przypadkach, gdzie precyzja dziesiętna nie jest wymagana. Z kolei typy zmiennoprzecinkowe, takie jak 'float' i 'double', umożliwiają dokładne reprezentowanie wartości niecałkowitych, co jest niezbędne w aplikacjach matematycznych i graficznych. Każdy z tych typów ma swoje zastosowanie w zależności od wymagań projektu."
  },
  {
    "id": "inf04-574",
    "kat": "bhp",
    "tresc": "Jakie z następujących skutków może wystąpić w przypadku naruszenia prawa autorskiego?",
    "odpowiedzi": [
      "Nałożenie grzywny lub kary więzienia",
      "Obowiązek zamieszczenia publicznych przeprosin",
      "Unieważnienie umowy licencyjnej użytkownika końcowego",
      "Zakaz korzystania z oprogramowania open-source"
    ],
    "poprawna": 0,
    "wyjasnienie": "Naruszenie prawa autorskiego może skutkować nałożeniem grzywny lub karą więzienia. W zależności od skali naruszenia oraz obowiązujących przepisów, osoba odpowiedzialna za naruszenie może zostać pociągnięta do odpowiedzialności karnej lub cywilnej. Kary mogą obejmować nie tylko grzywny finansowe, ale także konieczność wypłaty odszkodowań na rzecz twórcy lub właściciela praw autorskich. W niektórych przypadkach naruszenie praw autorskich na dużą skalę może prowadzić do kary pozbawienia wolności, co podkreśla wagę przestrzegania przepisów o ochronie własności intelektualnej."
  },
  {
    "id": "inf04-575",
    "kat": "oop",
    "tresc": "Użycie modyfikatora abstract w definicji metody w klasie wskazuje, że",
    "odpowiedzi": [
      "klasa ta stanowi podstawę dla innych klas",
      "dziedziczenie po tej klasie jest niedozwolone",
      "trzeba zaimplementować tę metodę w tej klasie",
      "klasy pochodne nie mogą implementować tej metody"
    ],
    "poprawna": 0,
    "wyjasnienie": "Modyfikator abstract w definicji metody jasno wskazuje, że dana klasa jest przeznaczona do dalszego dziedziczenia i stanowi coś w rodzaju szablonu dla innych klas. W praktyce - jeśli w klasie pojawia się choć jedna metoda abstract, cała klasa musi być także oznaczona jako abstract. To taki sygnał: hej, tej klasy nie da się użyć bezpośrednio, ale możesz po niej dziedziczyć i dopiero tam zaimplementować szczegóły. Moim zdaniem to bardzo wygodne, bo pozwala z góry narzucić kontrakt na klasy pochodne - mają dostarczyć własne wersje abstrakcyjnych metod. W wielu językach obiektowych, jak C# czy Java, stosowanie klas abstrakcyjnych jest powszechną praktyką przy projektowaniu rozbudowanych aplikacji, gdzie ważne jest rozdzielenie ogólnej logiki od szczegółowych implementacji. Daje to sporą elastyczność i chroni przed przypadkowymi błędami, kiedy ktoś próbowałby utworzyć obiekt klasy, która nie ma pełnej funkcjonalności. Często spotyka się to np. przy projektowaniu hierarchii typu Zwierzę → Pies/Kot, gdzie klasa Zwierzę jest abstrakcyjna i zawiera np. metodę abstract WydajDźwięk(). Dzięki temu każde konkretne zwierzę musi zaimplementować własną wersję tej metody, a całość kodu jest czytelniejsza i łatwiej ją rozwijać. Zdecydowanie warto poznać ten mechanizm, bo to fundament nowoczesnego programowania obiektowego i coś, co codziennie przydaje się w pracy programisty."
  },
  {
    "id": "inf04-576",
    "kat": "oop",
    "tresc": "Jaką strukturę danych obrazuje zamieszczony kod w języku C#?",
    "odpowiedzi": [
      "tablicę dwuwymiarową",
      "tablicę jednowymiarową",
      "stos",
      "listę"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kod, który widzisz, tworzy tablicę dwuwymiarową w języku C#. Zapis int[,] array = new int[3, 3]; oznacza, że deklarujesz strukturę, gdzie każdy element jest dostępny przez dwa indeksy - pierwszy wskazuje wiersz, drugi kolumnę. Tablice dwuwymiarowe są bardzo popularne przy przechowywaniu macierzy, plansz w grach (na przykład szachownicy czy sudoku), a nawet obrazów, gdzie każdy piksel opisuje się przez współrzędne. Moim zdaniem, znajomość takich struktur naprawdę ułatwia tworzenie bardziej złożonych algorytmów, bo niekiedy dostępu do danych nie da się zamknąć w jednej linii, tylko trzeba się poruszać w dwóch wymiarach. Jeżeli chodzi o dobre praktyki, to warto pamiętać, że tablica dwuwymiarowa w .NET jest strukturą \"prostokątną\", czyli każdy wiersz ma tyle samo kolumn - coś jak klasyczna tabela w Excelu. To różni się od tzw. tablic tablic (ang. jagged arrays), które pozwalają mieć nierówną liczbę elementów w wierszach, ale to już trochę inna bajka. W twoim przykładzie stworzyłeś tablicę o rozmiarze 3x3, czyli 9 elementów, do których odwołujesz się za pomocą array[wiersz, kolumna]. Może się to wydawać proste, ale z mojego doświadczenia to właśnie takie zrozumienie podstawowych konstrukcji pozwala pisać czytelny i wydajny kod. W branży często spotyka się sytuacje, gdzie optymalizacja działania na tablicach - zwłaszcza tych dwuwymiarowych - robi różnicę, więc warto to mieć dobrze opanowane.",
    "trescHtml": "Jaką strukturę danych obrazuje zamieszczony kod w języku C#? <pre>int[,] array = new int[3, 3];</pre>"
  },
  {
    "id": "inf04-577",
    "kat": "sprzet",
    "tresc": "Jaki numer telefonu należy wybrać, aby skontaktować się z pogotowiem ratunkowym w Polsce?",
    "odpowiedzi": [
      "112",
      "998",
      "997",
      "113"
    ],
    "poprawna": 0,
    "wyjasnienie": "Numer 112 to tzw. europejski numer alarmowy, który działa nie tylko w Polsce, ale i w całej Unii Europejskiej oraz kilku innych krajach. Z mojego doświadczenia wynika, że warto nawykowo korzystać właśnie z tego numeru, bo jest on uniwersalny i obsługiwany przez wszystkie sieci - zarówno stacjonarne, jak i komórkowe. W praktyce, dzwoniąc pod 112, łączymy się z centralą, która przekieruje nas do odpowiednich służb (pogotowie ratunkowe, policja, straż pożarna), w zależności od sytuacji. To ogromne ułatwienie, szczególnie gdy jesteśmy zestresowani albo w nieznanym miejscu. Moim zdaniem to też ważny aspekt, że osoby z zagranicy mogą łatwo uzyskać pomoc, bo 112 jest rozpoznawalny praktycznie wszędzie w Europie. Zgodnie z przepisami unijnymi, ten numer powinien być promowany jako podstawowy do wzywania pomocy w nagłych przypadkach - stąd jego obecność nawet na automatach telefonicznych czy instrukcjach bezpieczeństwa w zakładach pracy, szkołach, komunikacji miejskiej. Dodatkowo, jeśli nie wiemy, którą dokładnie służbę wezwać, operator 112 pomoże nam to ustalić i połączy z odpowiednim dyspozytorem. Osobiście uważam, że zapamiętanie tego numeru to podstawa, bo można uratować komuś życie - nawet przez przypadek, będąc świadkiem jakiegoś wypadku czy innego zdarzenia. Warto pamiętać, że 112 działa również, gdy telefon nie ma karty SIM (chociaż nie wszędzie to się sprawdza w praktyce, to z mojego rozeznania wynika, że w Polsce powinno zadziałać)."
  },
  {
    "id": "inf04-578",
    "kat": "cpp",
    "tresc": "Co to jest choroba związana z wykonywaniem zawodu?",
    "odpowiedzi": [
      "Choroba wynikająca z warunków pracy lub związanych z nimi czynników",
      "Choroba występująca tylko w sektorze przemysłowym",
      "Każda choroba, która występuje w czasie pracy",
      "Stan zdrowia, który uniemożliwia pracę przez okres krótszy niż tydzień"
    ],
    "poprawna": 0,
    "wyjasnienie": "Choroba zawodowa to stan zdrowotny spowodowany warunkami pracy lub czynnikami związanymi z wykonywaną profesją. Najczęściej wynika z długotrwałego narażenia na szkodliwe substancje, hałas, promieniowanie, pyły lub wykonywanie powtarzalnych czynności. Przykładem chorób zawodowych są pylica płuc, głuchota zawodowa czy zespół cieśni nadgarstka. Kluczowym elementem w zapobieganiu chorobom zawodowym jest odpowiednia profilaktyka, szkolenia BHP oraz dostosowanie środowiska pracy do zasad ergonomii. Pracodawcy są zobowiązani do monitorowania warunków pracy i wdrażania rozwiązań minimalizujących ryzyko wystąpienia chorób zawodowych."
  },
  {
    "id": "inf04-579",
    "kat": "projekt",
    "tresc": "W jakiej metodzie zarządzania projektami nacisk kładzie się na ograniczenie marnotrawstwa?",
    "odpowiedzi": [
      "Kanban",
      "Waterfall",
      "Prototypowy",
      "Scrum"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kanban to metodologia zarządzania projektem, która koncentruje się na minimalizacji marnotrawstwa i optymalizacji przepływu pracy. Kluczowym elementem Kanbanu jest wizualizacja procesu za pomocą tablicy, na której znajdują się zadania w różnych fazach realizacji. Dzięki temu zespół może łatwo identyfikować wąskie gardła i eliminować zbędne procesy. Kanban promuje ciągłe doskonalenie (kaizen) i pozwala na dostosowywanie się do zmieniających się priorytetów bez konieczności reorganizacji całego projektu. Ta metodologia jest szeroko stosowana w branży IT, produkcji oraz w zespołach operacyjnych, które wymagają dużej elastyczności."
  },
  {
    "id": "inf04-580",
    "kat": "web",
    "tresc": "Jak w CSS definiuje się element, który ma reagować na najechanie kursorem?",
    "odpowiedzi": [
      ":hover",
      ":mouse",
      ":click",
      ":over"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź :hover jest poprawna, ponieważ w CSS pseudo-klasa :hover jest używana do definiowania stylów elementu, gdy kursor myszy znajduje się nad tym elementem. Jest to niezwykle przydatne w tworzeniu interaktywnych stron internetowych, ponieważ umożliwia twórcom zwiększenie responsywności elementów, takich jak przyciski, linki czy obrazy. Przykładowo, można zastosować :hover do zmiany koloru tła przycisku, co wskazuje użytkownikom, że dany element jest aktywny i gotowy do interakcji. Zastosowanie tej pseudo-klasy nie tylko poprawia estetykę strony, ale również zwiększa jej użyteczność oraz dostępność, co jest zgodne z dobrymi praktykami w projektowaniu UI/UX. Należy pamiętać, że :hover działa tylko w przeglądarkach obsługujących CSS, a efekty związane z tą pseudo-klasą są natychmiastowe, co sprawia, że są one bardzo efektywne w zastosowaniu. Warto również zaznaczyć, że w przypadku urządzeń dotykowych, takich jak smartfony, reakcja na najechanie może być symulowana poprzez dotknięcie ekranu, co sprawia, że ta technika jest uniwersalna."
  },
  {
    "id": "inf04-581",
    "kat": "sprzet",
    "tresc": "Który z wymienionych parametrów dysku twardego ma największy wpływ na jego wydajność?",
    "odpowiedzi": [
      "Prędkość obrotowa talerzy (RPM)",
      "Ilość pamięci podręcznej (Cache)",
      "Pojemność dysku",
      "Rodzaj złącza (SATA/PCIe)"
    ],
    "poprawna": 0,
    "wyjasnienie": "Prędkość obrotowa talerzy (RPM) jest kluczowym parametrem wpływającym na szybkość dysku twardego. Wyrażana w obrotach na minutę, RPM definiuje, jak szybko talerze dysku mogą obracać się, co z kolei wpływa na czas dostępu do danych. Dyski HDD o wyższej prędkości obrotowej, takie jak 7200 RPM w porównaniu do 5400 RPM, zazwyczaj oferują lepszą wydajność, co przekłada się na szybsze odczyty i zapisy danych. Przykładowo, w zastosowaniach wymagających intensywnego przetwarzania danych, takich jak gry komputerowe czy edycja wideo, wybór dysku o wyższej prędkości obrotowej może znacznie poprawić ogólne wrażenia użytkownika. Warto również zauważyć, że chociaż złącze SATA i PCIe wpływają na szybkość transferu, to w kontekście dysków HDD, RPM pozostaje jednym z najważniejszych czynników. Standardy takie jak SATA III oferują transfery do 6 Gb/s, ale jeśli talerze nie obracają się wystarczająco szybko, potencjał transferu nie zostanie w pełni wykorzystany. Z tego powodu, RPM jest kluczowym wskaźnikiem wydajności w kontekście dysków twardych."
  },
  {
    "id": "inf04-582",
    "kat": "sql",
    "tresc": "Jakie narzędzie można wykorzystać do tworzenia aplikacji mobilnych typu cross-platform w C#?",
    "odpowiedzi": [
      "platformę Xamarin",
      "środowisko XCode",
      "platformę React Native",
      "środowisko Android Studio"
    ],
    "poprawna": 0,
    "wyjasnienie": "Xamarin to potężna platforma do tworzenia aplikacji mobilnych typu cross-platform w języku C#. Dzięki wykorzystaniu technologii .NET, deweloperzy mogą pisać kod raz, a następnie wdrażać go na różnych systemach operacyjnych, takich jak iOS i Android. Xamarin umożliwia korzystanie z natywnych interfejsów użytkownika oraz dostęp do funkcji urządzeń mobilnych, co zapewnia dużą wydajność i płynność działania aplikacji. Przykładowo, aplikacja stworzona w Xamarinie może korzystać z natywnych komponentów UI, co pozwala na zachowanie specyficznych dla platformy wzorców interakcji oraz UX. Dzięki wsparciu dla C# i .NET, deweloperzy mogą również łatwo integrować istniejące biblioteki oraz korzystać z ekosystemu .NET, co znacząco przyspiesza proces deweloperski. Warto również zaznaczyć, że Xamarin jest zgodny z wieloma standardami, co ułatwia współpracę w zespołach projektowych oraz utrzymanie kodu na dłuższą metę."
  },
  {
    "id": "inf04-583",
    "kat": "web",
    "tresc": "Którą konwencję nazewnictwa najczęściej stosuje się w JavaScript?",
    "odpowiedzi": [
      "camelCase",
      "kebab-case",
      "PascalCase",
      "snake_case"
    ],
    "poprawna": 0,
    "wyjasnienie": "CamelCase to konwencja nazewnictwa, która jest powszechnie stosowana w JavaScript, szczególnie w kontekście definiowania zmiennych i funkcji. W tej metodzie, każde nowe słowo zaczyna się dużą literą, co czyni tekst bardziej czytelnym. Przykładami mogą być zmienne takie jak `userName` czy `getUserInfo`, gdzie pierwsza część jest zapisana małymi literami, a każde kolejne słowo zaczyna się od dużej litery. Stosowanie camelCase jest zgodne z przyjętymi standardami i dobrymi praktykami w Javascript, gdzie wskazano, że zmienne i funkcje powinny być nazwane w sposób, który jasno określa ich przeznaczenie. Dzięki temu, kod staje się bardziej zrozumiały i łatwiejszy do utrzymania. Warto również zauważyć, że wiele z popularnych bibliotek i frameworków JavaScript, takich jak React czy Angular, również korzysta z tej konwencji, co sprawia, że jest to umiejętność niezbędna dla każdego programisty JavaScript. Dobrą praktyką jest również przestrzeganie tej konwencji w nazwach klas i obiektów, co further enhances readability and maintainability of the code."
  },
  {
    "id": "inf04-584",
    "kat": "web",
    "tresc": "W jaki sposób można załadować tylko komponent z biblioteki React?",
    "odpowiedzi": [
      "import { Component } from 'react'",
      "import [ Component ] from 'react'",
      "import React.Component from 'react'",
      "import Component from 'react'"
    ],
    "poprawna": 0,
    "wyjasnienie": "Użycie składni import { Component } from 'react' to zdecydowanie najczęściej spotykany i najbardziej rekomendowany sposób importowania tylko wybranego komponentu z biblioteki React. To tzw. import nazwany, czyli dokładnie wskazujesz, który kawałek kodu chcesz wyciągnąć z całego modułu. W praktyce, jest to bardzo czytelne i pozwala na jasne zarządzanie zależnościami w pliku. Moim zdaniem ma to ogromne znaczenie w większych projektach, bo łatwo potem znaleźć, które elementy są faktycznie wykorzystywane w danym pliku. Co ważne, taka technika importowania jest w pełni zgodna ze standardami ES6, właściwie każdy nowoczesny projekt front-endowy na tym bazuje. Przykład praktyczny: jeśli chcesz stworzyć klasowy komponent React, wystarczy napisać import { Component } from 'react', a potem class MyClass extends Component {...}. Jest to nieco bardziej eleganckie niż importowanie całego obiektu React (np. import React from 'react'), zwłaszcza jeśli nie potrzebujesz całej funkcjonalności. Dodatkowo, takie rozwiązanie może wpływać pozytywnie na bundlowanie kodu, bo nie ściągasz do projektu niepotrzebnych fragmentów biblioteki. Swoją drogą, coraz częściej widać, że programiści skupiają się na minimalizowaniu importów i czytelności kodu - właśnie przez wybór takich rozwiązań."
  },
  {
    "id": "inf04-585",
    "kat": "web",
    "tresc": "Który z frameworków pozwala na tworzenie aplikacji z graficznym interfejsem użytkownika oraz obsługą wydarzeń?",
    "odpowiedzi": [
      "Qt",
      "Express.js",
      "TensorFlow",
      "Django"
    ],
    "poprawna": 0,
    "wyjasnienie": "Qt to framework umożliwiający projektowanie aplikacji z graficznym interfejsem użytkownika (GUI) oraz obsługą zdarzeń. Qt oferuje narzędzia takie jak Qt Designer, które umożliwiają tworzenie interfejsów metodą 'przeciągnij i upuść'. Jest to jedno z najbardziej wszechstronnych narzędzi do budowy aplikacji wieloplatformowych, umożliwiające tworzenie oprogramowania dla Windows, macOS, Linux oraz urządzeń mobilnych. Qt obsługuje zdarzenia użytkownika, animacje, grafikę 3D i inne zaawansowane funkcjonalności, co czyni go idealnym narzędziem do budowy nowoczesnych aplikacji desktopowych i mobilnych."
  },
  {
    "id": "inf04-586",
    "kat": "cpp",
    "tresc": "Jakie są różnice między dialogiem modalnym a niemodalnym?",
    "odpowiedzi": [
      "Dialog modalny wymaga zamknięcia, aby powrócić do głównego okna aplikacji, natomiast dialog niemodalny tego nie wymaga",
      "Dialog modalny działa w tle, podczas gdy dialog niemodalny jest zawsze wyświetlany na pierwszym planie",
      "Dialog modalny jest ograniczony wyłącznie do aplikacji konsolowych",
      "Dialog modalny umożliwia interakcję z innymi oknami aplikacji, a dialog niemodalny tego nie pozwala"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dialog modalny to okno dialogowe, które wymaga interakcji użytkownika przed powrotem do głównego okna aplikacji. Tego rodzaju okna są często wykorzystywane do wyświetlania komunikatów, potwierdzeń lub formularzy wymagających danych wejściowych. Modalność zapewnia, że użytkownik nie może przejść do innej części aplikacji bez uprzedniego zamknięcia okna dialogowego. To rozwiązanie pomaga w wymuszeniu ważnych akcji, takich jak potwierdzenie usunięcia pliku lub zatwierdzenie płatności. Dialog niemodalny natomiast pozwala na interakcję z resztą aplikacji nawet wtedy, gdy okno dialogowe jest otwarte, co sprawdza się w mniej krytycznych sytuacjach, np. podczas wyświetlania dodatkowych opcji."
  },
  {
    "id": "inf04-587",
    "kat": "sprzet",
    "tresc": "Który z wymienionych dysków oferuje najszybszy dostęp do danych?",
    "odpowiedzi": [
      "SSD NVMe PCIe 3.0, prędkość odczytu do 3500 MB/s",
      "SSD SATA III, prędkość odczytu do 550 MB/s",
      "HDD 7200 RPM, SATA III, 64 MB Cache",
      "HDD 5400 RPM, SATA II, 32 MB Cache"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź wskazująca na SSD NVMe PCIe 3.0 jako najszybszy dysk do odczytu danych jest zgodna z obecnymi standardami technologii przechowywania. Dyski SSD (Solid State Drive) korzystają z pamięci flash, co pozwala na znacznie szybszy dostęp do danych w porównaniu do tradycyjnych dysków HDD (Hard Disk Drive), które działają na zasadzie mechanicznych ruchomych elementów. Dyski NVMe (Non-Volatile Memory Express) są szczególnie wydajne, ponieważ wykorzystują interfejs PCIe (Peripheral Component Interconnect Express), co umożliwia znacznie wyższe prędkości transferu danych. W przypadku SSD NVMe PCIe 3.0, prędkość odczytu może osiągać do 3500 MB/s, co jest znaczącą różnicą w porównaniu do prędkości odczytu w dyskach HDD i SSD SATA. Przykładowo, w zastosowaniach takich jak edycja wideo, renderowanie grafiki 3D czy gry komputerowe, wyższa prędkość odczytu przekłada się na szybsze ładowanie danych i lepszą wydajność systemu. Standardy SATA III dla HDD również mają swoje ograniczenia, ponieważ maksymalna teoretyczna prędkość transferu wynosi 6 Gb/s, co jest dalekie od osiągów oferowanych przez NVMe. Dlatego SSD NVMe PCIe 3.0 jest zdecydowanym liderem w kontekście wydajności odczytu danych w porównaniu do pozostałych opcji."
  },
  {
    "id": "inf04-588",
    "kat": "web",
    "tresc": "Która z poniższych metod HTTP jest idempotentna?",
    "odpowiedzi": [
      "GET",
      "CONNECT",
      "POST",
      "PATCH"
    ],
    "poprawna": 0,
    "wyjasnienie": "Metoda GET jest uznawana za idempotentną, co oznacza, że wielokrotne wykonanie tej samej operacji nie zmienia stanu zasobu na serwerze. W praktyce, jeżeli wysyłamy zapytanie GET do określonego zasobu, niezależnie od tego, ile razy je powtórzymy, zwróci ono tę samą odpowiedź oraz nie wpłynie na stan zasobu. Wykorzystanie metody GET jest powszechne w aplikacjach webowych, na przykład podczas ładowania strony, gdzie użytkownik chce pobrać informacje, takie jak artykuły lub dane z bazy. Zgodnie z zasadami RESTful, metody idempotentne powinny być stosowane w przypadkach, gdy zależy nam na stabilności i przewidywalności działania systemu. Przykładem zastosowania metody GET w praktyce może być API, które zwraca szczegóły użytkownika na podstawie jego identyfikatora. W takim przypadku, wywołanie GET na danym URI zawsze zwróci te same dane, o ile nie nastąpią zmiany w bazie danych."
  },
  {
    "id": "inf04-589",
    "kat": "web",
    "tresc": "Programista może wykorzystać framework Angular do realizacji aplikacji:",
    "odpowiedzi": [
      "rodzaju front-end",
      "mobilnej",
      "rodzaju back-end",
      "na komputerze"
    ],
    "poprawna": 0,
    "wyjasnienie": "Angular to świetne narzędzie do tworzenia aplikacji front-endowych. Chodzi o to, że odpowiada za to, co widzi użytkownik i jak może z tym interagować. Dzięki Angular możemy budować dynamiczne i responsywne aplikacje webowe. Z tego co widzę, używamy tam komponentów, modułów i rzeczy typu dwukierunkowe wiązanie danych, co naprawdę ułatwia życie. Bez wątpienia, Angular jest jednym z najpopularniejszych frameworków do robienia interfejsów użytkownika, co tylko potwierdza jego efektywność."
  },
  {
    "id": "inf04-590",
    "kat": "sql",
    "tresc": "Który z poniższych przypadków stanowi test niefunkcjonalny?",
    "odpowiedzi": [
      "Testowanie wydajności aplikacji pod dużym obciążeniem",
      "Weryfikacja poprawności logowania użytkownika",
      "Sprawdzenie obsługi formularza rejestracji",
      "Sprawdzenie działania przycisku"
    ],
    "poprawna": 0,
    "wyjasnienie": "Testowanie wydajności aplikacji pod dużym obciążeniem to przykład testu niefunkcjonalnego. Jego celem jest ocena, jak aplikacja zachowuje się przy dużej liczbie użytkowników lub operacji jednocześnie. Testy te pozwalają na identyfikację wąskich gardeł i optymalizację kodu oraz infrastruktury serwerowej. W ramach testów obciążeniowych analizowane są parametry takie jak czas odpowiedzi, zużycie zasobów (CPU, RAM) oraz stabilność aplikacji w warunkach skrajnego obciążenia. Testowanie wydajności jest kluczowe w aplikacjach webowych, e-commerce oraz systemach o dużej liczbie transakcji, gdzie każdy przestój może generować straty finansowe i negatywnie wpływać na doświadczenia użytkownika."
  },
  {
    "id": "inf04-591",
    "kat": "sprzet",
    "tresc": "Która z wymienionych kart graficznych oferuje lepszą wydajność w grach komputerowych?",
    "odpowiedzi": [
      "AMD Radeon RX 580 - 8GB GDDR5, 256-bit",
      "NVIDIA GeForce GTX 1050 Ti - 4GB GDDR5, 128-bit",
      "AMD Radeon R7 240 - 2GB GDDR5, 64-bit",
      "Intel UHD Graphics 630 - zintegrowana"
    ],
    "poprawna": 0,
    "wyjasnienie": "AMD Radeon RX 580 to karta graficzna, która zapewnia wyższą wydajność w grach komputerowych w porównaniu do innych wymienionych opcji. Wyposażona w 8GB pamięci GDDR5 oraz 256-bitową szynę danych, karta ta jest w stanie obsługiwać bardziej złożone tekstury oraz większe rozdzielczości. Jej architektura Polaris pozwala na lepsze zarządzanie energią oraz wydajność w grach, co czyni ją idealnym wyborem dla graczy. Dzięki obsłudze technologii DirectX 12 i Vulkan, RX 580 jest w stanie wykorzystać najnowsze osiągnięcia w dziedzinie grafiki, co przekłada się na wyższą jakość obrazu oraz płynność animacji. Przykłady gier, w których RX 580 sprawdza się najlepiej to 'Far Cry 5' czy 'Shadow of the Tomb Raider', gdzie karta umożliwia granie w wysokich ustawieniach graficznych z zachowaniem wysokiej liczby klatek na sekundę. Standardy, takie jak PCIe 3.0, zapewniają pełną kompatybilność z nowoczesnymi płytami głównymi, co czyni tę kartę doskonałym wyborem dla entuzjastów gier komputerowych."
  },
  {
    "id": "inf04-592",
    "kat": "bhp",
    "tresc": "Który system operacyjny jest podstawowym środowiskiem do tworzenia aplikacji mobilnych w języku Swift?",
    "odpowiedzi": [
      "iOS",
      "Windows UWP",
      "LG UX",
      "Android"
    ],
    "poprawna": 0,
    "wyjasnienie": "Swift to język programowania stworzony przez Apple specjalnie z myślą o ekosystemie tej firmy, czyli głównie o systemach iOS, macOS, watchOS oraz tvOS. To właśnie iOS jest podstawową, domyślną platformą, na której programiści wykorzystują Swift do budowania aplikacji mobilnych. Praktycznie każda nowoczesna aplikacja na iPhone’a czy iPada, która powstała po 2014 roku, jest przynajmniej w części napisana w Swifcie, bo to obecnie standard branżowy w świecie Apple. Moim zdaniem to jest super wygodne, bo Apple dostarcza kompletne narzędzia do pracy ze Swiftem, jak Xcode czy rozbudowane frameworki (UIKit, SwiftUI). Z mojego doświadczenia wynika, że programowanie w Swifcie dla iOS to nie tylko prostsza składnia, ale też większa stabilność i bezpieczeństwo aplikacji - Apple bardzo dba o aktualizacje narzędzi i dobre praktyki. Warto też pamiętać, że od wersji SwiftUI rozwijanie aplikacji na iOS stało się jeszcze bardziej intuicyjne, bo można korzystać z deklaratywnego podejścia do interfejsów. W realnych projektach spotyka się też Objective-C, ale obecnie Swift wygrywa czytelnością i wsparciem społeczności. Gdyby ktoś chciał tworzyć aplikacje mobilne poza ekosystemem Apple, to niestety Swift nie będzie najlepszym wyborem - właśnie dlatego iOS jest tym środowiskiem, do którego Swift został stworzony i tam najbardziej się sprawdza."
  },
  {
    "id": "inf04-593",
    "kat": "web",
    "tresc": "W przedstawionych funkcjonalnie równoważnych kodach źródłowych po przeprowadzeniu operacji w zmiennej b zostanie zapisany wynik:",
    "odpowiedzi": [
      "5",
      "596",
      "6",
      "5.96"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź 5 jest prawidłowa, bo w większości popularnych języków programowania, takich jak Python, C++, C#, czy Java, rzutowanie liczby zmiennoprzecinkowej (czyli typu float lub double) na typ całkowity (int) powoduje odcięcie części ułamkowej, a nie zaokrąglenie. To jest bardzo ważne, bo wiele osób intuicyjnie spodziewa się zaokrąglenia, a tu po prostu wszystko po przecinku ląduje w koszu. W przypadku podanego przykładu zmienna x ma wartość 5.96, ale po rzutowaniu na int, zarówno w Pythonie poprzez funkcję int(), jak i w pozostałych językach przez klasyczne rzutowanie (int)x, zostaje tylko 5. Dokładnie tak działa konwersja: odcina się część po przecinku niezależnie od tego, jak blisko liczba jest kolejnej całości. To niesamowicie przydatne np. podczas pracy z indeksami tablic albo gdy chcemy szybko zamienić wynik dzielenia na liczbę całkowitą. W praktyce, warto pamiętać, że takie rzutowanie nie wykonuje żadnej walidacji ani sprawdzania - jeśli liczba jest ujemna, to po prostu też odcina część ułamkową w kierunku zera, więc int(-5.96) da -5. Z mojego doświadczenia bardzo często spotyka się błąd w kodzie, kiedy ktoś oczekuje zaokrąglenia i nie otrzymuje go, bo rzutowanie zawsze odcina, nie zaokrągla. Warto znać tę różnicę przy projektowaniu algorytmów i korzystać np. z funkcji round() jeśli potrzebujemy zaokrąglenia, a nie odcinania. To takie małe niuanse, ale potem wchodzą w nawyk i bardzo ułatwiają życie podczas kodowania.",
    "trescHtml": "W przedstawionych funkcjonalnie równoważnych kodach źródłowych po przeprowadzeniu operacji w zmiennej b zostanie zapisany wynik: <table><tr><td>Python:</td><td>C++/C#/Java:</td></tr><tr><td>x = 5.96;\nb = int(x);</td><td>double x = 5.96;\nint b = (int)x;</td></tr></table>"
  },
  {
    "id": "inf04-594",
    "kat": "testy",
    "tresc": "Jaką instrukcję należy wykorzystać do poprawnej deklaracji zmiennej typu string w C++?",
    "odpowiedzi": [
      "string name = \"Jan\"",
      "bool name = \"Jan\"",
      "int name = \"Jan\"",
      "float name = \"Jan\""
    ],
    "poprawna": 0,
    "wyjasnienie": "Ta deklaracja 'string name = \"Jan\"' to naprawdę dobry sposób na zdefiniowanie zmiennej łańcuchowej w C++. Wiesz, 'string' to typ danych, 'name' to nazwa tej zmiennej, a 'Jan' to wartość, która jest jej przypisana. Typ 'string' jest częścią biblioteki i daje nam wiele możliwości, gdy pracujemy z tekstem. Możemy łączyć, porównywać i modyfikować różne łańcuchy znaków bez większego problemu. To jest mega ważne w aplikacjach, które mają do czynienia z danymi tekstowymi, interfejsami użytkownika czy analizą danych, które wprowadzamy."
  },
  {
    "id": "inf04-595",
    "kat": "bhp",
    "tresc": "Jaki komponent środowiska IDE jest niezbędny do tworzenia aplikacji webowych?",
    "odpowiedzi": [
      "Debugger, edytor kodu, integracja z systemem kontroli wersji",
      "Narzędzie do tworzenia grafiki",
      "Zarządzanie bazami danych",
      "Emulator urządzeń mobilnych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Debugger, edytor kodu oraz integracja z systemem kontroli wersji to kluczowe elementy środowiska IDE, które umożliwiają efektywną pracę nad aplikacjami webowymi. Debugger pozwala na wykrywanie i naprawianie błędów w czasie rzeczywistym, edytor kodu umożliwia szybkie pisanie i modyfikowanie kodu, a integracja z systemem kontroli wersji (np. Git) pozwala śledzić zmiany i współpracować w zespołach programistycznych. Te narzędzia stanowią podstawę pracy każdego dewelopera webowego."
  },
  {
    "id": "inf04-596",
    "kat": "web",
    "tresc": "Co oznacza termin 'hoisting' w JavaScript?",
    "odpowiedzi": [
      "Przenoszenie deklaracji zmiennych i funkcji na górę ich zakresu podczas fazy kompilacji",
      "Technika zarządzania pamięcią polegająca na usuwaniu nieużywanych obiektów",
      "Metoda ładowania skryptów z zewnętrznych źródeł",
      "Optymalizacja kodu wykonywana przez silnik JavaScript"
    ],
    "poprawna": 0,
    "wyjasnienie": "Termin 'hoisting' w JavaScript odnosi się do mechanizmu, który przenosi deklaracje zmiennych oraz funkcji na górę ich zakresu, zanim kod zostanie wykonany. To oznacza, że zmienne i funkcje mogą być używane przed ich faktycznym zadeklarowaniem w kodzie. Dla zmiennych zadeklarowanych za pomocą 'var', ich deklaracja jest unoszona, ale nie inicjalizacja. To oznacza, że można odwołać się do zmiennej przed jej przypisaniem, ale jej wartość będzie 'undefined'. W przypadku funkcji, cała deklaracja jest przenoszona, co pozwala na wywoływanie funkcji przed ich zdefiniowaniem. Przykład takiego działania to: `console.log(a); var a = 5;` - w tym przypadku, logowanie zmiennej 'a' przed przypisaniem zwróci 'undefined'. Zrozumienie hoistingu jest kluczowe dla pisania poprawnego i czytelnego kodu w JavaScript oraz unikania pułapek, które mogą prowadzić do trudnych do wykrycia błędów. Holistyczne podejście do hoistingu zachęca programistów do stosowania deklaracji na początku funkcji lub skryptu, co poprawia przejrzystość i zarządzanie zakresem w kodzie."
  },
  {
    "id": "inf04-597",
    "kat": "sql",
    "tresc": "Która z wymienionych reguł należy do netykiety?",
    "odpowiedzi": [
      "Unikanie używania dużych liter w komunikacji",
      "Stosowanie nieformalnego języka w każdej rozmowie",
      "Udostępnianie treści bez zgody właścicieli",
      "Zaniechanie odpowiadania na wiadomości od innych użytkowników"
    ],
    "poprawna": 0,
    "wyjasnienie": "Unikanie pisania wielkimi literami w wiadomościach jest kluczowym elementem netykiety, ponieważ tekst pisany dużymi literami w internecie jest powszechnie interpretowany jako krzyk. To zasada, która ma na celu utrzymanie kultury komunikacji online oraz zapewnienie komfortu odbiorcy. Gdy użytkownik korzysta z wielkich liter, może to być odbierane jako agresywne lub dominujące, co może prowadzić do nieporozumień oraz negatywnych reakcji. Przykładem może być sytuacja, w której osoba, pisząc do grupy na forum internetowym, używa wyłącznie wielkich liter, co może zniechęcić innych do interakcji. Dobrą praktyką jest pisanie w sposób przystępny i zrozumiały, co sprzyja pozytywnej atmosferze w komunikacji. Standardy netykiety, takie jak te przedstawione w dokumentach związanych z etyką w internecie, podkreślają znaczenie szacunku i zrozumienia w interakcjach online, co obejmuje również sposób formułowania wiadomości. Warto także pamiętać o tym, że różne platformy społecznościowe mają swoje zasady, które podkreślają unikanie pisania krzykiem, co potwierdza ogólne podejście do netykiety."
  },
  {
    "id": "inf04-598",
    "kat": "bhp",
    "tresc": "W środowisku do tworzenia aplikacji, gdzie przedstawiono menu, aby usunąć wszystkie pliki tymczasowe oraz wyniki projektu, należy wybrać opcję",
    "odpowiedzi": [
      "Clean Solution",
      "Run Code Analysis on Solution",
      "Batch Build",
      "Build Solution"
    ],
    "poprawna": 0,
    "wyjasnienie": "Opcja „Clean Solution” to dokładnie to, czego używa się w Visual Studio lub innych środowiskach IDE, gdy chce się pozbyć wszystkich plików tymczasowych oraz wyników kompilacji powiązanych z bieżącym projektem lub rozwiązaniem. To bardzo praktyczna funkcja - zwłaszcza wtedy, gdy mamy problemy ze zbudowaniem projektu po wprowadzeniu wielu zmian lub gdy różne konfiguracje builda zaczynają się mieszać. Clean Solution usuwa wszystkie foldery bin i obj, co pozwala rozpocząć proces kompilacji od zera, eliminując potencjalne konflikty wynikające ze starych plików. Moim zdaniem warto korzystać z tej opcji regularnie, szczególnie w większych projektach czy zespołach, gdzie często zmieniają się zależności. W branży IT, według dobrych praktyk, „czyszczenie” rozwiązania przed puszczeniem pełnego builda pomaga zredukować liczbę nieprzewidzianych błędów kompilacji. Dla mnie to trochę taki techniczny reset - zanim zaczniesz szukać błędów w kodzie, upewnij się, że budujesz wszystko na świeżo. Zresztą, w dokumentacji Microsoftu też znajdziesz zalecenia, by właśnie Clean Solution stosować do rozwiązywania problemów z nieaktualnymi artefaktami builda. Bez tej funkcji czasem trudno dojść, czemu kompilator się buntuje.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53796.jpg"
    }
  },
  {
    "id": "inf04-599",
    "kat": "web",
    "tresc": "Jakie narzędzie wspiera tworzenie aplikacji desktopowych?",
    "odpowiedzi": [
      "WPF",
      "Angular",
      "Symfony",
      "Xamarin"
    ],
    "poprawna": 0,
    "wyjasnienie": "WPF, czyli Windows Presentation Foundation, to narzędzie, które zdecydowanie kojarzy się z aplikacjami desktopowymi na platformie Windows. Pozwala budować nowoczesne, bogate graficznie interfejsy użytkownika, wykorzystując deklaracyjny język XAML oraz logikę programistyczną w C#. Moim zdaniem WPF to nadal bardzo solidny wybór, jeśli chcemy robić rozbudowane aplikacje okienkowe, które muszą korzystać z możliwości systemu operacyjnego, takich jak obsługa plików, drukowanie czy integracja z innymi aplikacjami Windows. Co ciekawe, wielu dużych graczy rynkowych wciąż używa WPF w swoich rozwiązaniach - choćby aplikacje biurowe, narzędzia branżowe do projektowania graficznego, systemy zarządzania produkcją czy rozbudowane panele administracyjne. Osobiście doceniam fakt, że WPF pozwala stosować wzorzec MVVM, co w realnych projektach pomaga utrzymać kod w porządku i łatwo zarządzać złożonymi aplikacjami. No i jeszcze jedno - dzięki bogatej bazie komponentów oraz możliwości stylizacji, z WPF można wycisnąć naprawdę ciekawe UI. Warto też wiedzieć, że choć pojawiły się nowsze technologie (jak WinUI czy .NET MAUI), to w praktyce WPF jest nadal szeroko wspierany i rozwijany. Jeśli ktoś chce zacząć z aplikacjami desktopowymi na Windows, to moim zdaniem WPF to po prostu dobry start."
  },
  {
    "id": "inf04-600",
    "kat": "mobile",
    "tresc": "Które z poniższych nie jest wzorcem architektonicznym aplikacji mobilnych?",
    "odpowiedzi": [
      "Linear Sequential Flow",
      "MVC (Model-View-Controller)",
      "Clean Architecture",
      "MVVM (Model-View-ViewModel)"
    ],
    "poprawna": 0,
    "wyjasnienie": "Linear Sequential Flow, znany również jako model kaskadowy, nie jest uznawany za wzorzec architektoniczny aplikacji mobilnych z kilku powodów. Przede wszystkim jest to podejście linearnie sekwencyjne, które zakłada, że wszystkie fazy rozwoju oprogramowania (analiza wymagań, projektowanie, implementacja, testowanie i wdrożenie) są realizowane jedna po drugiej. W praktyce oznacza to, że nie ma możliwości powrotu do wcześniejszych etapów bez znacznych kosztów i czasu. W kontekście aplikacji mobilnych, gdzie wymagania często zmieniają się w trakcie procesu rozwoju, podejście to może prowadzić do poważnych problemów. Zamiast tego, stosuje się bardziej elastyczne wzorce, takie jak MVC (Model-View-Controller), MVVM (Model-View-ViewModel) czy Clean Architecture, które pozwalają na łatwiejsze dostosowywanie się do zmieniających się potrzeb rynku. Przykładem zastosowania MVC może być aplikacja z interfejsem użytkownika, gdzie model odpowiada za dane, widok za interakcję z użytkownikiem, a kontroler łączy te dwa elementy. Oprócz tego, wzorce architektoniczne takie jak MVVM są szczególnie popularne w aplikacjach opartych na JavaScript, co wprowadza jeszcze większą modularność i możliwość testowania poszczególnych komponentów."
  },
  {
    "id": "inf04-601",
    "kat": "bhp",
    "tresc": "Jakie jest główne zadanie debuggera w środowisku programowania?",
    "odpowiedzi": [
      "Analiza i usuwanie błędów w kodzie",
      "Generowanie plików wykonywalnych",
      "Kompilowanie kodu źródłowego",
      "Tworzenie kodu źródłowego"
    ],
    "poprawna": 0,
    "wyjasnienie": "Debugger to narzędzie programistyczne służące do analizy i usuwania błędów w kodzie źródłowym. Pozwala na krokowe wykonywanie programu, śledzenie wartości zmiennych i identyfikowanie miejsc, w których występują błędy logiczne lub składniowe. Debugger umożliwia zatrzymanie wykonania programu w dowolnym miejscu, ustawienie tzw. breakpointów (punktów przerwania) i monitorowanie przepływu sterowania. Dzięki temu programista może dokładnie przeanalizować, dlaczego program nie działa zgodnie z oczekiwaniami i szybko znaleźć przyczynę problemu. Debuggery są dostępne w większości zintegrowanych środowisk programistycznych (IDE), takich jak Visual Studio, PyCharm czy IntelliJ IDEA."
  },
  {
    "id": "inf04-602",
    "kat": "mobile",
    "tresc": "Jaką nazwę elementu interfejsu należy wprowadzić w pierwszej linii kodu, na miejscu <??? aby został on wyświetlony w podany sposób? <???\n    android:layout_margin=\"50dp\"\n    android:switchMinWidth=\"60dp\"\n    android:text=\"Zgadzasz się?\"\n    android:textOff=\"NIE\"\n    android:testOn=\"TAK\" />",
    "odpowiedzi": [
      "Switch",
      "Spinner",
      "RatingBar",
      "SeekBar"
    ],
    "poprawna": 0,
    "wyjasnienie": "Atrybuty switchMinWidth, textOff i textOn są charakterystyczne dla kontrolki Switch w systemie Android, więc to właśnie ten element należy wstawić w miejscu znaków zapytania.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/64927.png"
    }
  },
  {
    "id": "inf04-603",
    "kat": "algo",
    "tresc": "Który z wymienionych algorytmów najczęściej wykorzystuje rekurencję?",
    "odpowiedzi": [
      "Obliczanie liczb Fibonacciego",
      "Sortowanie przez wstawianie",
      "Sortowanie bąbelkowe",
      "Wyszukiwanie liniowe"
    ],
    "poprawna": 0,
    "wyjasnienie": "Algorytmy obliczania liczb Fibonacciego są jednym z najbardziej klasycznych przykładów rekurencji. Algorytm ten polega na wywoływaniu funkcji, która sama odwołuje się do siebie, aby obliczyć kolejne liczby w sekwencji. Rekurencyjna natura obliczeń Fibonacciego sprawia, że algorytm jest prosty i intuicyjny w implementacji, choć może być mniej wydajny niż wersje iteracyjne. Rekurencja jest szeroko stosowana w problemach matematycznych i algorytmicznych, gdzie rozwiązanie większego problemu można uzyskać poprzez rozwiązywanie mniejszych, podobnych podproblemów."
  },
  {
    "id": "inf04-604",
    "kat": "testy",
    "tresc": "Jakiego typu testy są stosowane do sprawdzania funkcjonalności prototypu interfejsu?",
    "odpowiedzi": [
      "Testy interfejsu",
      "Testy zgodności",
      "Testy efektywnościowe",
      "Testy obciążeniowe"
    ],
    "poprawna": 0,
    "wyjasnienie": "Testy interfejsu są kluczowe w procesie weryfikacji funkcji prototypu interfejsu użytkownika. Testy te koncentrują się na sprawdzeniu poprawności działania wszystkich elementów graficznych, takich jak przyciski, pola tekstowe, menu rozwijane oraz formularze. Testy interfejsu pozwalają upewnić się, że interakcje użytkownika z aplikacją przebiegają zgodnie z oczekiwaniami i nie powodują błędów w nawigacji. Dzięki nim można wykryć problemy związane z nieprawidłowym rozmieszczeniem elementów, brakiem reakcji na kliknięcia lub nieintuicyjnym działaniem, co pozwala na wczesne wdrożenie poprawek i zwiększenie użyteczności aplikacji."
  },
  {
    "id": "inf04-605",
    "kat": "web",
    "tresc": "Jakie rezultaty pojawią się po uruchomieniu poniższego kodu napisanego w języku C++? class KlasaBazowa {\n    public:\n        virtual void metoda() {\n            cout <<\"Bazowa. \";\n        }\n};\n\nclass KlasaPochodna :public KlasaBazowa {\n    public:\n        void metoda() {\n            cout <<\"Pochodna. \";\n        }\n};\n\nint main() {\n    KlasaBazowa *bazowa =new KlasaPochodna();\n    KlasaPochodna *pochodna =new KlasaPochodna();\n\n    bazowa->metoda();\n    pochodna->metoda();\n    return 0;\n}",
    "odpowiedzi": [
      "Pochodna. Pochodna.",
      "Bazowa. Pochodna.",
      "Bazowa. Bazowa.",
      "Pochodna. Bazowa."
    ],
    "poprawna": 0,
    "wyjasnienie": "Metoda metoda() jest zadeklarowana jako virtual, więc mimo wywołania jej przez wskaźnik typu klasy bazowej faktycznie wykonywana jest wersja z klasy pochodnej, czyli działa polimorfizm dynamiczny, dlatego oba wywołania wypisują tekst z klasy pochodnej."
  },
  {
    "id": "inf04-606",
    "kat": "sql",
    "tresc": "Jakie kwestie związane z percepcją są uwzględnione w rekomendacjach standardu WCAG 2.0?",
    "odpowiedzi": [
      "prezentacji elementów interfejsu użytkownika",
      "zapewnienia odpowiedniego czasu na zapoznanie się i przetworzenie informacji",
      "umożliwienia interakcji między elementami użytkownika za pomocą klawiatury",
      "jasności i dokładności w dostarczonych treściach na stronie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Prezentacja elementów interfejsu użytkownika to kluczowy aspekt rekomendacji WCAG 2.0 związanych z percepcją. Standard ten mocno akcentuje, by każdy użytkownik, niezależnie od swoich możliwości, miał szansę prawidłowo odbierać to, co się wyświetla na stronie. Jeśli coś jest przedstawione tylko kolorem albo opiera się wyłącznie na bodźcach wizualnych, to osoby niewidome albo z zaburzeniami wzroku po prostu nie będą w stanie tego odebrać. W praktyce chodzi o takie rzeczy jak odpowiedni kontrast tekstu do tła, jasność przekazu ikon, czy czytelność nawigacji, nawet jeśli ktoś korzysta z czytnika ekranu. Moim zdaniem, naprawdę dobrym przykładem są formularze: jeżeli pole błędnie wypełnione jest tylko podświetlone na czerwono, to nie każdy to zauważy, więc trzeba też dodać np. komunikat tekstowy. Dobrze, jeśli projektant myśli o wszystkich użytkownikach, nie tylko o tych, którzy widzą i słyszą idealnie. WCAG podpowiada, by nie polegać na samych kolorach, stosować czytelne czcionki, zapewniać jasną strukturę nagłówków - wszystko po to, by każdy mógł się połapać w tym, co widzi na stronie. Z mojego doświadczenia wynika, że uwzględnienie tych zasad nie tylko poprawia dostępność, ale ogólnie podnosi jakość user experience. Warto o tym pamiętać nawet przy najprostszych projektach."
  },
  {
    "id": "inf04-607",
    "kat": "algo",
    "tresc": "Jakie jest podstawowe działanie w ochronie miejsca zdarzenia?",
    "odpowiedzi": [
      "Usunięcie niebezpiecznych przedmiotów z otoczenia",
      "Zagwarantowanie stabilności ciała rannego",
      "Zagwarantowanie odpowiedniego oświetlenia",
      "Zastosowanie sterylnych materiałów opatrunkowych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Z mojego doświadczenia, usunięcie niebezpiecznych rzeczy z miejsca, gdzie doszło do wypadku, to naprawdę kluczowa sprawa. Dzięki temu zmniejszamy szanse na dodatkowe obrażenia i możemy lepiej pomóc poszkodowanemu, nie narażając siebie na ryzyko. Na przykład, warto odsunąć ostre narzędzia, wyłączyć działające maszyny czy podnieść ciężkie przedmioty, które mogłyby kogoś zranić. Takie działania są istotne w każdej sytuacji, czy to wypadek na drodze, czy w pracy."
  },
  {
    "id": "inf04-608",
    "kat": "sql",
    "tresc": "Która z poniższych technologii jest używana do tworzenia animacji na stronach internetowych?",
    "odpowiedzi": [
      "CSS Animations",
      "HTTP Headers",
      "XML",
      "MySQL"
    ],
    "poprawna": 0,
    "wyjasnienie": "CSS Animations to technologia, która pozwala na tworzenie dynamicznych efektów wizualnych na stronach internetowych. Umożliwia ona animowanie różnych właściwości CSS, takich jak kolor, położenie, rozmiar czy przezroczystość, w prosty sposób. Dzięki CSS Animations, deweloperzy mogą tworzyć płynne przejścia i efekty bez potrzeby używania JavaScriptu, co zwiększa wydajność i responsywność witryn. Przykładem zastosowania CSS Animations może być animowanie przycisków na stronie, które zmieniają kolor po najechaniu na nie kursorem. Z punktu widzenia dobrych praktyk, warto pamiętać o optymalizacji efektów animacyjnych, aby nie obciążały one zbytnio zasobów przeglądarki. CSS Animations są częścią standardu CSS3, co oznacza, że są szeroko wspierane przez różne przeglądarki i można je łatwo implementować w projektach webowych."
  },
  {
    "id": "inf04-609",
    "kat": "sql",
    "tresc": "Jaką funkcję spełniają atrybuty klasy w programowaniu obiektowym?",
    "odpowiedzi": [
      "Zawierają informacje opisujące stan obiektu",
      "Określają globalne stałe programu",
      "Umożliwiają przeprowadzanie operacji na obiektach",
      "Zapisują wartości lokalne w funkcjach"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pola klasy w programowaniu obiektowym to zmienne, które przechowują dane opisujące stan obiektu. Każdy obiekt posiada swoje własne kopie pól, co oznacza, że różne instancje tej samej klasy mogą przechowywać różne wartości. Przykład w C++: `class Samochod { public: string marka; int przebieg; }`. Pola `marka` i `przebieg` przechowują informacje o konkretnym samochodzie. Pola są kluczowym elementem modelowania rzeczywistych obiektów i umożliwiają przechowywanie oraz modyfikowanie danych w trakcie działania programu. Mogą mieć różne poziomy dostępu (`public`, `private`), co pozwala na lepszą kontrolę nad danymi."
  },
  {
    "id": "inf04-610",
    "kat": "web",
    "tresc": "Jakie jest źródło błędu w podanym kodzie przez programistę?",
    "odpowiedzi": [
      "Pole autor jest niedostępne z tego poziomu.",
      "Brak konstruktora w definicji klasy.",
      "Argumenty konstruktora powinny być przekazane podczas inicjalizacji obiektu.",
      "Inicjalizacja obiektu została błędnie zapisana."
    ],
    "poprawna": 0,
    "wyjasnienie": "Pole autor ma modyfikator dostępu protected, co oznacza, że jest dostępne tylko wewnątrz klasy Dokument i klas po niej dziedziczących, a nie z zewnętrznego kodu metody main, więc odwołanie się do niego poza klasą powoduje błąd dostępu.",
    "trescHtml": "Jakie jest źródło błędu w podanym kodzie przez programistę?<br><br><pre>class Dokument {\n    public string nazwa;\n    protected string autor;\n}\n// .... w kodzie funkcji main\nDokument doc = new Dokument();\nConsole.WriteLine(doc.autor);</pre>"
  },
  {
    "id": "inf04-611",
    "kat": "sieci",
    "tresc": "Która z wymienionych topologii sieci wykazuje cechę, że wszystkie urządzenia są połączone jednym kablem?",
    "odpowiedzi": [
      "Topologia magistrali",
      "Topologia siatki",
      "Topologia pierścienia",
      "Topologia gwiazdy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Topologia magistrali to jedna z podstawowych topologii sieci komputerowych, w której wszystkie urządzenia są podłączone do jednego kabla, zwanego magistralą. W tej konfiguracji dane przesyłane są w obu kierunkach na wspólnym przewodzie, a każde urządzenie musi odczytać dane i zidentyfikować, czy są one przeznaczone dla niego. Kluczową zaletą topologii magistrali jest jej prostota oraz niskie koszty instalacji, ponieważ wymaga mniej kabli niż inne topologie. Jest to jednak także jej największa wada - awaria jednego segmentu kabla może spowodować przerwanie komunikacji w całej sieci. Topologia magistrali jest często wykorzystywana w małych sieciach lokalnych oraz w systemach, gdzie nie ma potrzeby dużej niezawodności. Standardy, takie jak IEEE 802.3, definiują zasady działania sieci Ethernet korzystających z tej topologii. W praktyce, zastosowanie topologii magistrali można zaobserwować w starszych instalacjach sieciowych, gdzie budżet na infrastrukturę był ograniczony, a wymogi dotyczące skomplikowania sieci były minimalne."
  },
  {
    "id": "inf04-612",
    "kat": "sieci",
    "tresc": "Jaki protokół komunikacyjny jest używany w aplikacjach IoT (Internet of Things)?",
    "odpowiedzi": [
      "MQTT",
      "HTTP",
      "SMTP",
      "FTP"
    ],
    "poprawna": 0,
    "wyjasnienie": "Protokół MQTT (Message Queuing Telemetry Transport) jest jednym z najczęściej używanych protokołów w aplikacjach Internetu Rzeczy (IoT). Jest to lekki protokół komunikacyjny zaprojektowany z myślą o ograniczonych zasobach urządzeń oraz niskiej przepustowości połączeń. Jego architektura opiera się na modelu publikacja-subskrypcja, co sprawia, że idealnie nadaje się do komunikacji między wieloma urządzeniami. W praktyce, MQTT jest wykorzystywany w różnych aplikacjach, takich jak monitorowanie czujników, zdalne sterowanie urządzeniami czy zarządzanie inteligentnymi domami. Dzięki zastosowaniu mechanizmów QoS (Quality of Service), MQTT zapewnia niezawodność dostarczania wiadomości, co jest kluczowe w krytycznych zastosowaniach przemysłowych. Co więcej, jest on wspierany przez wiele platform IoT, takich jak AWS IoT, Google Cloud IoT oraz Azure IoT, co czyni go standardem branżowym. W praktyce inżynierowie IoT często wybierają MQTT ze względu na jego niskie opóźnienia i niski narzut na zasoby systemowe, co przekłada się na efektywność działania systemów IoT."
  },
  {
    "id": "inf04-613",
    "kat": "sql",
    "tresc": "Który system informatyczny powinien być zastosowany do zarządzania sprzedażą w e-sklepie?",
    "odpowiedzi": [
      "System e-commerce",
      "System CMS",
      "System CRM",
      "System ERP"
    ],
    "poprawna": 0,
    "wyjasnienie": "System e-commerce to takie fajne rozwiązanie, które naprawdę ułatwia sprzedaż przez internet. Znajdziesz w nim wszystko, co potrzebne do zarządzania produktami, zamówieniami, a nawet płatnościami. Dzięki temu przedsiębiorcy mogą szybko zakładać i prowadzić sklepy online, co daje super doświadczenie dla klientów. Warto wspomnieć o popularnych systemach, jak Shopify czy WooCommerce - z nich korzystają tysiące sklepów na całym świecie. Te systemy mają też fajne narzędzia, dzięki którym można monitorować sprzedaż czy analizować, co klienci lubią. A bezpieczeństwo? To też ważna sprawa, bo standardy, takie jak PCI DSS, dbają o to, żeby dane klientów były dobrze chronione. W czasach rosnącej konkurencji w internecie, wybór odpowiedniego systemu e-commerce to klucz do sukcesu."
  },
  {
    "id": "inf04-614",
    "kat": "sql",
    "tresc": "Jak wygląda kod uzupełnienia do dwóch dla liczby -5 w formacie binarnym przy użyciu 8 bitów?",
    "odpowiedzi": [
      "11111011",
      "00000101",
      "10000101",
      "11111101"
    ],
    "poprawna": 0,
    "wyjasnienie": "Aby obliczyć kod uzupełnieniowy do dwóch dla liczby -5 w zapisie binarnym na 8 bitach, należy najpierw przedstawić liczbę 5 w postaci binarnej, co daje 00000101. Zgodnie z zasadą uzupełnienia do dwóch, aby uzyskać reprezentację liczby ujemnej, najpierw inwertujemy wszystkie bity tej liczby. Inwersja 00000101 prowadzi do 11111010. Następnie dodajemy 1 do wyniku inwersji: 11111010 + 1 = 11111011. Ostatecznie, kod uzupełnieniowy do dwóch dla -5 na 8 bitach to 11111011. Ta metoda jest powszechnie stosowana w systemach komputerowych i umożliwia efektywne operacje arytmetyczne na liczbach całkowitych, w tym na liczbach ujemnych, co jest kluczowe w kontekście programowania i projektowania systemów. Warto zaznaczyć, że standardy takie jak IEEE 754 definiują zasady reprezentacji liczb zmiennoprzecinkowych, ale w przypadku liczb całkowitych, kod uzupełnieniowy do dwóch pozostaje standardem w większości architektur komputerowych."
  },
  {
    "id": "inf04-615",
    "kat": "cpp",
    "tresc": "Jakie jest oznaczenie komentarza wieloliniowego w języku Java?",
    "odpowiedzi": [
      "/* ... */",
      "\"\"\" ... \"\"\"",
      "// ... //",
      "<!-- ... -->"
    ],
    "poprawna": 0,
    "wyjasnienie": "W Javie komentarz wieloliniowy rozpoczyna się znakami /* i kończy znakami */, obejmując dowolną liczbę linii pomiędzy nimi."
  },
  {
    "id": "inf04-616",
    "kat": "algo",
    "tresc": "Algorytm wyszukiwania sekwencyjnego z wykorzystaniem wartownika opiera się na założeniu, że",
    "odpowiedzi": [
      "na końcu analizowanego zbioru należy dodać wartownika",
      "zbiór danych wejściowych musi być uporządkowany",
      "szukany element powinien wystąpić wielokrotnie w zbiorze",
      "zbiór ma zawsze 100 elementów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Algorytm sekwencyjnego wyszukiwania elementu z wartownikiem jest techniką optymalizacji procesu wyszukiwania w strukturach danych, która znacząco zwiększa efektywność operacji w przypadkach, gdy zbiór danych jest duży. Wartownik to specjalny element, który jest dodawany na końcu przeszukiwanego zbioru, co pozwala na uproszczenie warunków zakończenia pętli przeszukiwania. Kiedy algorytm przeszukuje zbiór, porównuje każdy element z poszukiwanym, a gdy znajdzie element, może zakończyć działanie. Dodanie wartownika pozwala uniknąć potrzeby sprawdzania, czy aktualnie przeszukiwany element jest ostatnim z oryginalnego zbioru, co z kolei zmniejsza liczbę porównań i przyspiesza proces wyszukiwania. W praktyce algorytm ten jest szczególnie użyteczny w przypadku niewielkich zbiorów danych, gdzie efektywność jest kluczowa. Przykładem zastosowania może być edytor tekstu, w którym użytkownik wyszukuje konkretne słowa w dokumencie, a dodanie wartownika usprawnia ten proces. Zgodnie z zasadami wydajnego programowania, ta technika stanowi jeden z podstawowych mechanizmów stosowanych w algorytmice, co czyni ją fundamentalnym konceptem w nauce o komputerach."
  },
  {
    "id": "inf04-617",
    "kat": "sql",
    "tresc": "Jakie narzędzie programowe jest odpowiedzialne za konwersję kodu źródłowego na formę zrozumiałą dla maszyny, weryfikuje wszystkie polecenia pod kątem ewentualnych błędów, a następnie generuje moduł do wykonania?",
    "odpowiedzi": [
      "kompilator",
      "dekompilator",
      "interpreter",
      "debugger"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kompilator to właśnie to narzędzie, które przekształca cały kod źródłowy na raz, zamieniając go na plik wykonywalny lub tzw. kod maszynowy. W praktyce to działa tak: piszesz program w języku wysokiego poziomu, np. C++ czy Java, uruchamiasz kompilator i on sprawdza, czy wszystko w kodzie jest poprawne - od prostych literówek po bardziej złożone błędy składniowe i semantyczne. Jeśli są jakieś błędy, kompilator się na nich zatrzyma i wyświetli Ci komunikaty - nie ruszy dalej, dopóki nie poprawisz. Dopiero potem generuje plik wynikowy, np. .exe na Windowsie albo .class w Javie, który potem może być uruchamiany przez system operacyjny (lub maszynę wirtualną). To cała magia - kod jest gotowy do działania bez ponownego tłumaczenia za każdym razem. Moim zdaniem to ogromne przyspieszenie, szczególnie jak tworzysz większe projekty, bo wiesz, że raz skompilowany program nie wymaga już kompilatora, żeby działać u użytkownika. Kompilatory są kluczowe np. w dużych systemach informatycznych albo wbudowanych (embedded), gdzie liczy się wydajność, przewidywalność i bezpieczeństwo. Nie można też zapomnieć, że kompilatory bardzo często wdrażają różne techniki optymalizacji, dzięki czemu kod wynikowy działa szybciej i sprawniej - przykładem są optymalizacje GCC albo Clang. Z mojego doświadczenia dobra praktyka to zawsze przeprowadzać kompilację w trybie ostrzeżeń, żeby wychwycić nawet najmniejsze nieścisłości. To się naprawdę opłaca - mniej błędów na produkcji!"
  },
  {
    "id": "inf04-618",
    "kat": "sprzet",
    "tresc": "Który z wymienionych mechanizmów pozwala na monitorowanie stanu użytkownika w trakcie sesji w aplikacji internetowej?",
    "odpowiedzi": [
      "Sesje (Sessions)",
      "CSS Selectors",
      "HTTP Headers",
      "HTML Forms"
    ],
    "poprawna": 0,
    "wyjasnienie": "Sesje (sessions) to mechanizm wykorzystywany w aplikacjach webowych do śledzenia stanu użytkownika podczas sesji przeglądania. Sesje umożliwiają przechowywanie danych użytkownika na serwerze przez określony czas i identyfikowanie go za pomocą unikalnego identyfikatora (session ID), który jest zwykle przechowywany w ciasteczkach. Mechanizm sesji pozwala na implementację logowania, koszyków zakupowych oraz innych funkcji, które wymagają zachowania stanu między żądaniami HTTP. Sesje są kluczowe dla aplikacji wymagających autoryzacji i autentykacji, ponieważ umożliwiają śledzenie działań użytkownika bez konieczności wielokrotnego logowania. Zastosowanie sesji w aplikacjach zwiększa bezpieczeństwo i poprawia komfort użytkowania, a także umożliwia personalizację treści w czasie rzeczywistym."
  },
  {
    "id": "inf04-619",
    "kat": "cpp",
    "tresc": "W podanym fragmencie kodu Java wskaż, która zmienna może przechować wartość \"T\":",
    "odpowiedzi": [
      "zm3",
      "zm4",
      "zm1",
      "zm2"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zmienna o nazwie zm3 została zadeklarowana jako typu char co oznacza że może przechowywać pojedynczy znak w tym przypadku wartość T. Typ char w języku Java jest używany do przechowywania znaków Unicode co czyni go idealnym do obsługi liter jako danych. Każdy znak jest przechowywany jako 16-bitowa wartość liczby całkowitej co umożliwia reprezentację szerokiego zakresu symboli w tym litery cyfry i inne znaki specjalne. Przykładowymi zastosowaniami typu char są przypadki gdzie konieczne jest przechowywanie i przetwarzanie liter np. w sytuacjach gdy aplikacja wymaga manipulacji pojedyńczymi znakami w tekście czy analizą ich wartości w kontekście porównywania danych. Dobre praktyki przy pracy z typem char obejmują świadome zarządzanie pamięcią i unikanie niepotrzebnych konwersji do innych typów danych co może prowadzić do strat precyzji lub nieoczekiwanych rezultatów. Ważne jest także zrozumienie jak znaki są kodowane i dekodowane szczególnie w kontekście międzynarodowym gdzie prawidłowa obsługa znaków Unicode jest kluczowa dla zapewnienia kompatybilności i poprawnego działania aplikacji w różnych językach.",
    "trescHtml": "W podanym fragmencie kodu Java wskaż, która zmienna może przechować wartość &quot;T&quot;: <pre>\nint zm1;\nfloat zm2;\nchar zm3;\nboolean zm4;\r</pre>"
  },
  {
    "id": "inf04-620",
    "kat": "web",
    "tresc": "Błędy w interpretacji kodu stworzonego za pomocą React.js lub Angular można wykryć dzięki",
    "odpowiedzi": [
      "konsoli przeglądarki internetowej",
      "narzędziom zainstalowanym po stronie serwera aplikacji",
      "wbudowanemu debuggerowi w danym środowisku",
      "kompilatorowi języka JavaScript"
    ],
    "poprawna": 0,
    "wyjasnienie": "Konsola przeglądarki to naprawdę super narzędzie do śledzenia błędów w JavaScript, a szczególnie przydatna jest, gdy piszemy coś w React.js albo Angular. Dzięki niej możesz łatwo sprawdzać logi i błędy, a nawet na żywo testować różne fragmenty swojego kodu. To naprawdę szybki sposób, żeby znaleźć problemy, bez potrzeby grzebania w całym kodzie aplikacji."
  },
  {
    "id": "inf04-621",
    "kat": "cpp",
    "tresc": "Jaki kod może być związany z treścią wygenerowaną w trakcie działania programu Java?",
    "odpowiedzi": [
      "x = x % y;",
      "if (x > y) ...",
      "x = tablica[6];",
      "x = 0;"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kod x = x % y; jest klasycznym przykładem operacji, która może prowadzić do wystąpienia wyjątku ArithmeticException w Javie, szczególnie gdy zmienna y przyjmuje wartość zero. Operator modulo (%) w języku Java nie toleruje dzielenia przez zero - w przeciwieństwie do niektórych innych języków, które mogą zwracać np. NaN lub Infinity, tutaj od razu zostanie zgłoszony wyjątek. Taki wyjątek jest dość powszechny w pracy programisty, zwłaszcza w aplikacjach, gdzie dane wejściowe nie są do końca kontrolowane. Moim zdaniem dobrze jest od razu przyzwyczaić się do zabezpieczania wszystkich operacji dzielenia i modulo poprzez wcześniejsze sprawdzenie wartości dzielnika. Rekomenduje się stosowanie warunków typu if (y != 0) przed wykonaniem takiej instrukcji, co jest zgodne z dobrymi praktykami defensywnego programowania. Dodatkowo, w środowiskach produkcyjnych często otacza się te fragmenty kodu blokiem try-catch, aby elegancko obsłużyć wyjątek i np. wyświetlić użytkownikowi zrozumiały komunikat. Warto pamiętać, że ArithmeticException dziedziczy po RuntimeException, a więc nie musimy jej jawnie obsługiwać, ale nie oznacza to, że powinniśmy ją ignorować - w dobrze napisanym kodzie zawsze należy przewidywać takie sytuacje. Z mojego doświadczenia wynika, że najwięcej błędów z tym związanych pojawia się w aplikacjach przetwarzających dane liczbowe, gdzie nawet niepozorna operacja modulo może „wywalić” cały proces, jeśli nie zostanie odpowiednio zaopiekowana.",
    "trescHtml": "Jaki kod może być związany z treścią wygenerowaną w trakcie działania programu Java? <br><br> <table><tr><td colspan=\"4\">Exception in thread &quot;main&quot; java.lang.ArithmeticException: / by zero</td></tr></table>"
  },
  {
    "id": "inf04-622",
    "kat": "cpp",
    "tresc": "Jakie czynności należy wykonać, aby zrealizować zdarzenie kliknięcia na przycisk w aplikacji desktopowej?",
    "odpowiedzi": [
      "Powiązać zdarzenie kliknięcia z odpowiednią metodą w kodzie",
      "Zmienić plik XAML",
      "Utworzyć metodę w systemie menu",
      "Zaprojektować nowy dialog modalny"
    ],
    "poprawna": 0,
    "wyjasnienie": "Podłączenie zdarzenia kliknięcia do odpowiedniej metody w kodzie to podstawowy krok w obsłudze interakcji użytkownika z przyciskiem w aplikacjach desktopowych. W środowiskach takich jak WPF (Windows Presentation Foundation), WinForms czy Qt, każda kontrolka (np. przycisk) może posiadać przypisaną metodę, która zostanie wywołana w momencie kliknięcia. Dzięki temu możliwe jest wykonywanie operacji, takich jak otwieranie nowych okien, przetwarzanie danych lub aktualizacja interfejsu użytkownika. Prawidłowa implementacja zdarzeń jest kluczowa dla funkcjonalności aplikacji i umożliwia dynamiczne reagowanie na działania użytkownika. W środowiskach takich jak Visual Studio, proces ten jest intuicyjny i często realizowany przez mechanizm 'kliknij i przeciągnij', a następnie przypisanie kodu do wygenerowanego szkieletu funkcji."
  },
  {
    "id": "inf04-623",
    "kat": "web",
    "tresc": "Jaką wartość zwróci funkcja napisana w języku C++, jeżeli jej argumentem wejściowym jest tablica stworzona w następujący sposób:",
    "odpowiedzi": [
      "23",
      "20",
      "0",
      "10"
    ],
    "poprawna": 0,
    "wyjasnienie": "Rozwiązując takie zadania, warto nauczyć się dokładnie patrzeć na strukturę kodu. Funkcja fun1 przyjmuje tablicę intów i sumuje jej elementy. Tu pętla for przechodzi po wszystkich sześciu indeksach - od 0 do 5. Gdy podmienisz na liczby z zadania: 3, 4, 2, 4, 10 oraz 0 - po prostu dodajesz te wartości do siebie. Suma wychodzi 23. Czyli wynik funkcji to właśnie 23. To taki bardzo typowy przykład sumowania elementów tablicy - nie tylko na lekcjach, ale praktycznie wszędzie, np. jak liczysz sumę zamówień w sklepie internetowym albo punkty gracza w grze. Jeśli chodzi o dobre praktyki w C++, to warto wiedzieć, że lepiej przekazywać tablicę z dodatkowym parametrem długości, żeby nie robić magicznych liczb jak to '6' w pętli - można się wtedy łatwo pomylić przy zmianie rozmiaru. Moim zdaniem dobrze jest od razu przyswoić sobie nawyk wykorzystywania std::vector zamiast „gołych” tablic, bo są bezpieczniejsze i elastyczniejsze. To już taki krok w stronę kodu produkcyjnego. Ale podsumowując - jeśli widzisz tak napisany kod, to zawsze patrz, ile razy pętla się wykona i jakie są wartości w tablicy. Tylko tyle i aż tyle. W praktyce ta umiejętność przekłada się na szybkie debugowanie i pisanie niezawodnych programów.",
    "trescHtml": "Jaką wartość zwróci funkcja napisana w języku C++, jeżeli jej argumentem wejściowym jest tablica stworzona w następujący sposób: <pre>int tablica[6] = {3,4,2,4,10,0};</pre> <br> <pre>int fun1(int tab[]) {\n    int wynik = 0;\n\n    for(int i = 0; i &lt; 6; i++)\n        wynik += tab[i];\n    return wynik;\n}</pre>"
  },
  {
    "id": "inf04-624",
    "kat": "mobile",
    "tresc": "Wskaż programowanie, w którym możliwe jest stworzenie aplikacji mobilnej dla systemu Android?",
    "odpowiedzi": [
      "Java",
      "Obiective-C",
      "Swift",
      "C++"
    ],
    "poprawna": 0,
    "wyjasnienie": "Java jest jednym z najważniejszych języków programowania wykorzystywanych do tworzenia aplikacji mobilnych na platformę Android. Został stworzony przez firmę Sun Microsystems i obecnie jest rozwijany przez Oracle. Java jest językiem obiektowym, co oznacza, że umożliwia programistom tworzenie aplikacji w sposób modularny i zorganizowany. W kontekście Androida, Java jest podstawowym językiem, w którym bazowe API (Application Programming Interface) zostało opracowane. Wysoka wydajność, bogata biblioteka klas oraz wsparcie dla programowania wielowątkowego sprawiają, że Java jest idealnym wyborem dla deweloperów aplikacji mobilnych. Przykładowo, do stworzenia prostego interfejsu użytkownika w aplikacji Android, programista może wykorzystać takie elementy jak TextView czy Button, które są częścią frameworka Android SDK. Współczesne praktyki wskazują również na wykorzystanie Java w połączeniu z Kotlinem, co pozwala na osiągnięcie lepszych rezultatów i zwiększa efektywność w pracy nad projektami mobilnymi."
  },
  {
    "id": "inf04-625",
    "kat": "algo",
    "tresc": "Jaką złożoność obliczeniową posiada podany algorytm?  Dane:  Tablica: tab[n]  Index: i = 0, 1, ..., n-1  x: szukana    Algorytm:",
    "odpowiedzi": [
      "O(n)",
      "O(n log n)",
      "O(1)",
      "O(n2)"
    ],
    "poprawna": 0,
    "wyjasnienie": "Analizując podany algorytm, warto zauważyć, że przechodzi on przez każdy element tablicy dokładnie raz, zaczynając od indeksu 0 aż do n-1. To jest klasyczny przykład przeszukiwania liniowego (linear search), które w najgorszym przypadku ma złożoność czasową O(n), gdzie n to liczba elementów w tablicy. Moim zdaniem to jedna z najbardziej podstawowych i jednocześnie często używanych technik, szczególnie tam, gdzie dane nie są posortowane albo kiedy oczekujemy prostoty implementacji. W praktyce taki algorytm stosuje się, gdy nie zależy nam na super efektywności, a raczej na łatwości zrozumienia kodu lub szybkim prototypowaniu, na przykład podczas pisania skryptów narzędziowych lub prostych aplikacji. Branżowe standardy, chociażby w programowaniu niskopoziomowym lub w zastosowaniach embedded, też często bazują na tego typu rozwiązaniach, ponieważ nie wymagają one dodatkowej pamięci ani zaawansowanych struktur danych. Fajnie zwrócić uwagę, że O(n) oznacza, iż czas wykonywania rośnie proporcjonalnie do liczby elementów - czyli dla 1 000 elementów algorytm wykona się około 1 000 razy wolniej niż dla pojedynczego elementu, chociaż w praktyce zależy to oczywiście od wielu czynników sprzętowych. Dobrym zwyczajem jest zawsze na początku próbować rozwiązać problem najprostszym algorytmem, takim jak ten, a dopiero potem - jeśli wydajność zawiedzie - szukać bardziej zaawansowanych rozwiązań, jak wyszukiwanie binarne czy struktury indeksujące.",
    "trescHtml": "Jaką złożoność obliczeniową posiada podany algorytm?<br> Dane:<br> Tablica: tab[n]<br> Index: i = 0, 1, ..., n-1<br> x: szukana<br> <br> Algorytm:<br> <pre>\n// K1: i ← 0\n// K2: dopóki i &lt; (n - 1)\n    // K3: jeżeli tab[i] = x to wypisz i\n    // K4: i ← i + 1\n    // K5: idź do K2\n// K6: zakończ\r</pre>"
  },
  {
    "id": "inf04-626",
    "kat": "algo",
    "tresc": "Jaką strukturę danych można zrealizować, korzystając jedynie z wymienionych metod?",
    "odpowiedzi": [
      "stos",
      "drzewo binarne",
      "kolejka FIFO",
      "tablica"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zestaw metod przedstawionych w pytaniu - czyli push, pop, peek oraz isEmpty - jednoznacznie wskazuje na strukturę danych zwaną stos (stack). To jest taki bardzo charakterystyczny „magazyn”, gdzie zawsze mamy do czynienia z zasadą LIFO, czyli Last In, First Out. Oznacza to, że ostatni element, który dodaliśmy metodą push, będzie tym pierwszym, który usuniemy przez pop. Peek natomiast pozwala tylko podejrzeć, co jest na górze stosu, ale niczego nie usuwa. isEmpty z kolei daje nam szybki sposób sprawdzenia, czy na stosie w ogóle coś jeszcze zostało. W praktyce, stosy są niezbędne w wielu algorytmach i strukturach programistycznych - na przykład podczas wywołań rekurencyjnych funkcji (sam system operacyjny używa stosu do obsługi wywołań procedur), przy obsłudze nawiasów w kompilatorach czy podczas implementacji algorytmu DFS (Depth-First Search) w grafach. Moim zdaniem, nawet jeśli na początku wydaje się, że stos nie jest tak „potężny” jak inne struktury, to jego prostota jest właśnie największym atutem i dlatego jest tak często wykorzystywany w praktyce. Branżowe standardy, na przykład w językach takich jak Java czy C#, bezpośrednio udostępniają gotowe klasy Stack, które właśnie implementują dokładnie te metody - to pokazuje, jak fundamentalna jest ta struktura. Pewnie warto też pamiętać, że stosy mają swoje ograniczenia (np. nie nadadzą się do kolejkowania zadań), ale tam gdzie trzeba działać LIFO, są niezastąpione.",
    "trescHtml": "Jaką strukturę danych można zrealizować, korzystając jedynie z wymienionych metod? <br><br> <table><tr><td>push(arg) - dodaje element pop() - usuwa ostatnio dodany element peek() - zwraca ostatnio dodany element bez usuwania isEmpty() - sprawdza czy istnieją dane w strukturze</td></tr></table>"
  },
  {
    "id": "inf04-627",
    "kat": "testy",
    "tresc": "Jakie elementy powinny być ujęte w dokumentacji programu?",
    "odpowiedzi": [
      "Opis funkcji, klas i zmiennych w kodzie",
      "Szczegóły dotyczące konfiguracji serwera",
      "Strategia marketingowa aplikacji",
      "Zestawienie błędów zidentyfikowanych w trakcie testów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Opis funkcji, klas i zmiennych w kodzie to kluczowy element dokumentacji programu. Tego rodzaju dokumentacja pozwala na lepsze zrozumienie struktury aplikacji, jej logiki biznesowej oraz wzajemnych zależności pomiędzy poszczególnymi komponentami. Dokumentacja techniczna obejmuje szczegółowe informacje na temat implementacji, interfejsów API, schematów baz danych oraz sposobów integracji z innymi systemami. Dzięki niej programiści mogą szybciej wdrażać się w projekt, a błędy i niejasności są minimalizowane. Kompleksowa dokumentacja zawiera także przykłady użycia poszczególnych funkcji, co dodatkowo ułatwia rozwój i rozbudowę aplikacji. W dobrze prowadzonym projekcie dokumentacja kodu jest na bieżąco aktualizowana, co zwiększa jego przejrzystość i wspiera proces refaktoryzacji."
  },
  {
    "id": "inf04-628",
    "kat": "web",
    "tresc": "Która z poniższych technologii jest używana do tworzenia wykresów i animacji w przeglądarce?",
    "odpowiedzi": [
      "SVG",
      "XML",
      "JSON",
      "CSV"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź SVG (Scalable Vector Graphics) jest prawidłowa, ponieważ jest to standardowy format grafiki wektorowej, który jest szeroko stosowany do tworzenia dynamicznych wykresów i animacji w przeglądarkach internetowych. SVG pozwala na łatwe skalowanie grafik bez utraty jakości, co czyni go idealnym wyborem do aplikacji internetowych, które muszą wyświetlać wykresy w różnych rozmiarach. Przykłady zastosowania SVG obejmują interaktywne wizualizacje danych, takie jak wykresy liniowe, słupkowe czy kołowe, które można zrealizować przy użyciu biblioteki JavaScript, takiej jak D3.js. Ponadto, SVG jest kompatybilne z CSS i JavaScript, co umożliwia stylizowanie oraz dodawanie interakcji do grafik. Warto również zauważyć, że SVG jest częścią specyfikacji HTML5, co podkreśla jego znaczenie w nowoczesnym tworzeniu stron internetowych. Dobrą praktyką jest także dbanie o dostępność i zapewnianie odpowiednich atrybutów, takich jak 'title' i 'desc', aby poprawić doświadczenie użytkowników niepełnosprawnych."
  },
  {
    "id": "inf04-629",
    "kat": "sql",
    "tresc": "Jedną z zasad standardu WCAG 2.0 jest",
    "odpowiedzi": [
      "stosowanie różnych palet kolorystycznych, w tym o wysokim kontraście",
      "unikanie przedstawiania informacji w formie uproszczonej",
      "używanie jednego, odpowiednio dużego rozmiaru czcionki",
      "ograniczanie treści na stronie przez rezygnację z używania alternatywnych tekstów dla obrazów i filmów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Stosowanie różnych palet kolorystycznych, zwłaszcza takich z wysokim kontrastem, to naprawdę kluczowa sprawa w dostępności cyfrowej. Tak mówi standard WCAG 2.0, dokładniej zasada 1 - Postrzegalność. Chodzi tu głównie o kryterium sukcesu 1.4.3 (Kontrast - minimum), które wyraźnie określa, że tekst i treść graficzna muszą być czytelne dla osób z różnymi potrzebami, np. słabszym wzrokiem albo daltonizmem. Moim zdaniem warto sobie uświadomić, jak wielka to różnica. Przykładowo, jeśli tekst na stronie jest szary na białym tle, osoby starsze lub z wadami wzroku mogą po prostu nie być w stanie nic przeczytać. W praktyce, wysokokontrastowe kombinacje, np. biały tekst na czarnym tle lub na żółtym, bardzo poprawiają dostępność strony. Widać to choćby w trybach \"high contrast\" w systemach Windows - często osoby pracujące długo przy komputerze z tego korzystają, bo wzrok się mniej męczy. Branżowe dobre praktyki zalecają również nie polegać wyłącznie na kolorze podczas przekazywania informacji - przykładowo, jeśli błąd w formularzu jest oznaczony tylko na czerwono, osoba z daltonizmem tego nie zauważy. To wszystko pokazuje, że kolory i kontrast to nie tylko estetyka, ale klucz do równego dostępu. Z mojego doświadczenia, gdy projektuje się strony zgodnie z WCAG, dobrze jest testować różne ustawienia kontrastu albo korzystać z narzędzi jak Colour Contrast Analyser, żeby mieć pewność, że wszyscy użytkownicy skorzystają ze strony bez problemów."
  },
  {
    "id": "inf04-630",
    "kat": "bhp",
    "tresc": "W środowisku IDE przeznaczonym do tworzenia aplikacji okienkowych zdefiniowano okno Form1. Aby wprowadzić zmiany w ustawieniach, w kolejności: tytuł okna na górnym pasku, standardowy kursor na strzałkę oraz kolor tła okna, należy dostosować następujące pola w oknie Properties:",
    "odpowiedzi": [
      "Text, Cursor, BackColor",
      "(Name), Cursor, BackgroundImage",
      "(Name), UseWaitCursor, BackgroundImage",
      "Text, UseWaitCursor, BackColor"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybrana odpowiedź jest prawidłowa, bo dokładnie te trzy właściwości - Text, Cursor i BackColor - odpowiadają w Windows Forms za ustawienia tytułu okna, domyślnego kursora myszy oraz koloru tła formularza. W praktyce, edytując pole Text w Properties, określasz, co użytkownik zobaczy na belce tytułowej okna. To często pierwszy krok w customizacji okna - tytuł powinien jednoznacznie identyfikować aplikację i jej funkcję, zgodnie z dobrymi praktykami UX/UI. Następnie pole Cursor umożliwia wybranie rodzaju kursora, który pojawi się, gdy użytkownik najedzie myszą na dany formularz. Najczęściej używany jest domyślny wskaźnik (strzałka), ale można tu ustawić na przykład kursor oczekiwania czy rękę, jeśli wymaga tego logika aplikacji. Zmiana BackColor to podstawa, jeśli chcesz wizualnie wyróżnić okno lub dostosować je do kolorystyki firmowej. Moim zdaniem, te trzy pola to podstawa podstaw w pracy z IDE do Windows Forms - bez ich zrozumienia ciężko mówić o jakimkolwiek sensownym projektowaniu interfejsu. Warto też zwrócić uwagę, że te właściwości są uniwersalne i pojawiają się praktycznie w każdym tutorialu czy dokumentacji Microsoftu dla .NET - to już taki żelazny standard branżowy. Z mojego doświadczenia często początkujący programiści mają z tym problem, bo szukają skomplikowanych rozwiązań, a tu chodzi po prostu o poprawne posługiwanie się Properties. Dzięki temu nawet najprostsza apka wygląda profesjonalniej i jest bardziej intuicyjna dla użytkownika.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53773.png"
    }
  },
  {
    "id": "inf04-631",
    "kat": "oop",
    "tresc": "W pokazanych fragmentach kodu zdefiniowano funkcję o nazwie fun1. W tej funkcji należy zaimplementować obsługę. Fragment kodu interfejsu użytkownika (XAML): <RadioButton Content=\"opcja1\" />\n<RadioButton Content=\"opcja2\" />\n<Button Content=\"OK\" Width=75 Click=\"fun1\"/> Fragment kodu logiki programu (C#): private void fun1(object sender, RoutedEventArgs e) { ... }",
    "odpowiedzi": [
      "naciśnięcia przycisku zatwierdzającego dialog",
      "inicjacji elementów interfejsu użytkownika",
      "aplikacji po wystąpieniu zdarzenia utraty fokusu przez pole opcji",
      "usunięcia kontrolek z pamięci RAM"
    ],
    "poprawna": 0,
    "wyjasnienie": "Przycisk OK ma przypisaną obsługę zdarzenia Click do metody fun1, więc to właśnie w niej należy zaimplementować reakcję na naciśnięcie tego przycisku, czyli zatwierdzenie wybranej opcji w dialogu."
  },
  {
    "id": "inf04-632",
    "kat": "algo",
    "tresc": "Jakie jest najważniejsze właściwość algorytmów szyfrowania symetrycznego?",
    "odpowiedzi": [
      "Zastosowanie identycznego klucza do szyfrowania oraz deszyfrowania",
      "Funkcjonowanie bez użycia klucza",
      "Szyfrowanie wyłącznie tekstowych plików",
      "Zastosowanie odmiennych kluczy do szyfrowania i deszyfrowania"
    ],
    "poprawna": 0,
    "wyjasnienie": "Algorytmy szyfrowania symetrycznego to takie, które używają tego samego klucza do szyfrowania i deszyfrowania danych. To jedna z najstarszych metod i, co ważne, bardzo często stosowanych, bo działa dość szybko i nie wymaga wielkich zasobów. Przykłady, które na pewno słyszałeś, to AES i DES. Symetryki są super w komunikacji sieciowej, przy przechowywaniu danych, a także w różnych protokołach bezpieczeństwa. Fajnie, że są szybkie, ale z drugiej strony trzeba pamiętać o tym, żeby klucz był bezpiecznie przechowywany, bo to może stanowić nie lada problem."
  },
  {
    "id": "inf04-633",
    "kat": "cpp",
    "tresc": "Co zostanie wyświetlone w konsoli po wykonaniu poniższego kodu? console.log(typeofnull);\nconsole.log(typeofundefined);\nconsole.log(typeof[]);\nconsole.log(typeofNaN);",
    "odpowiedzi": [
      "object, undefined, object, number",
      "null, undefined, array, number",
      "null, undefined, object, NaN",
      "object, undefined, array, number"
    ],
    "poprawna": 0,
    "wyjasnienie": "W JavaScript typeof null zwraca object, co jest historycznym błędem języka, typeof undefined zwraca undefined, tablica jest specjalnym rodzajem obiektu więc typeof [] to object, a NaN mimo swojej nazwy jest wartością typu liczbowego, więc typeof NaN to number."
  },
  {
    "id": "inf04-634",
    "kat": "sql",
    "tresc": "Który z poniższych jest popularnym systemem zarządzania bazami danych NoSQL?",
    "odpowiedzi": [
      "MongoDB",
      "Oracle",
      "PostgreSQL",
      "MySQL"
    ],
    "poprawna": 0,
    "wyjasnienie": "MongoDB to jeden z najbardziej popularnych systemów zarządzania bazami danych NoSQL, który został zaprojektowany z myślą o elastyczności, skalowalności i prostocie użytkowania. W odróżnieniu od tradycyjnych baz danych SQL, MongoDB przechowuje dane w formacie dokumentów BSON, co umożliwia łatwą integrację z danymi o zmiennej strukturze. Dzięki temu programiści mogą szybko prototypować aplikacje i wprowadzać zmiany w modelu danych bez konieczności przeprowadzania skomplikowanych migracji schematów. MongoDB znajduje zastosowanie w wielu nowoczesnych aplikacjach, od startupów po duże przedsiębiorstwa, w takich dziedzinach jak analiza danych, zarządzanie treścią, czy aplikacje mobilne. W praktyce, dzięki rozproszonej architekturze, możliwe jest łatwe skalowanie poziome, co oznacza dodawanie nowych instancji bazy danych w miarę rosnących potrzeb. Warto również zwrócić uwagę na bogate wsparcie dla technologii chmurowych oraz ekosystem narzędzi analitycznych, co czyni MongoDB świetnym wyborem dla aplikacji wymagających dużej wydajności i elastyczności."
  },
  {
    "id": "inf04-635",
    "kat": "web",
    "tresc": "Która z wymienionych zasad jest istotna dla bezpiecznego użytkowania portali społecznościowych?",
    "odpowiedzi": [
      "Regularne kontrolowanie ustawień prywatności",
      "Zgłaszanie treści, które naruszają regulamin",
      "Udostępnianie jak największej ilości informacji osobowych",
      "Unikanie stosowania silnych haseł do konta"
    ],
    "poprawna": 0,
    "wyjasnienie": "Regularne sprawdzanie ustawień prywatności jest kluczowym aspektem bezpiecznego korzystania z portali społecznościowych, ponieważ to właśnie te ustawienia decydują o tym, jakie informacje udostępniamy innym użytkownikom. Użytkownicy powinni być świadomi, że domyślne ustawienia prywatności często są skonfigurowane w sposób, który umożliwia szeroką dostępność ich danych osobowych. Przykładowo, wiele platform społecznościowych domyślnie ustawia profile jako publiczne, co oznacza, że każdy może zobaczyć ich zawartość. Zmieniając te ustawienia, użytkownicy mogą ograniczyć widoczność swoich postów, zdjęć, a także informacji osobistych tylko do wybranej grupy osób, co znacząco zwiększa ich bezpieczeństwo. Warto także regularnie aktualizować te ustawienia, ponieważ platformy często wprowadzają nowe funkcje, które mogą zmieniać domyślne zasady dotyczące prywatności. Zgodnie z wytycznymi RODO oraz innymi standardami ochrony danych osobowych, użytkownicy mają prawo do kontrolowania swoich informacji, co czyni regularne sprawdzanie ustawień prywatności nie tylko zaleceniem, ale również obowiązkiem każdego świadomego użytkownika internetu."
  },
  {
    "id": "inf04-636",
    "kat": "web",
    "tresc": "Który z wymienionych frameworków służy do budowy aplikacji webowych w C#?",
    "odpowiedzi": [
      "ASP.NET Core",
      "React.js",
      "Angular",
      "Django"
    ],
    "poprawna": 0,
    "wyjasnienie": "ASP.NET Core to nowoczesny, wydajny i skalowalny framework opracowany przez Microsoft, który jest przeznaczony do budowy aplikacji webowych w języku C#. ASP.NET Core umożliwia tworzenie dynamicznych stron internetowych, API oraz aplikacji mikroserwisowych. Jego modularność i wsparcie dla kontenerów (Docker) oraz chmury sprawiają, że jest to jeden z najczęściej wybieranych frameworków w środowiskach enterprise. ASP.NET Core obsługuje zarówno aplikacje serwerowe, jak i aplikacje klient-serwer, a dzięki technologii Razor Pages i Blazor pozwala na budowanie aplikacji, w których logika biznesowa jest ściśle zintegrowana z warstwą prezentacji. Dodatkowo ASP.NET Core oferuje wbudowane mechanizmy do zarządzania tożsamością użytkowników, autoryzacji i autentykacji, co czyni go doskonałym wyborem do tworzenia aplikacji biznesowych oraz korporacyjnych."
  },
  {
    "id": "inf04-637",
    "kat": "sql",
    "tresc": "Jakie jest podstawowe zadanie funkcji zaprzyjaźnionej w danej klasie?",
    "odpowiedzi": [
      "Umożliwienie funkcji dostępu do prywatnych atrybutów klasy",
      "Ograniczenie widoczności atrybutów klasy",
      "Generowanie kopii pól obiektu w innej klasie",
      "Dodawanie nowych instancji do klasy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Funkcja zaprzyjaźniona umożliwia dostęp do prywatnych i chronionych składowych klasy, z którą jest zaprzyjaźniona. To mechanizm, który pozwala na utrzymanie hermetyzacji, jednocześnie umożliwiając wybranym funkcjom lub klasom bezpośredni dostęp do wewnętrznych danych innej klasy. Funkcje zaprzyjaźnione często są stosowane do operacji, które wymagają dostępu do wewnętrznych danych klasy, ale nie powinny być jej metodami, np. operacje arytmetyczne lub porównawcze na obiektach tej klasy."
  },
  {
    "id": "inf04-638",
    "kat": "sql",
    "tresc": "Który z poniższych opisów najlepiej charakteryzuje system informatyczny?",
    "odpowiedzi": [
      "Zespół ludzi, procedur, oprogramowania i sprzętu służący do przetwarzania danych",
      "Oprogramowanie wspierające jedynie zarządzanie danymi osobowymi",
      "Zbiór urządzeń technicznych używanych w pracy biurowej",
      "Sieć komputerowa, która umożliwia komunikację pomiędzy użytkownikami"
    ],
    "poprawna": 0,
    "wyjasnienie": "System informatyczny to kompleksowy zbiór elementów, który obejmuje ludzi, procedury, oprogramowanie oraz sprzęt, mający na celu przetwarzanie danych w sposób efektywny i zorganizowany. Kluczowym aspektem systemu informatycznego jest jego zdolność do integracji różnych komponentów w celu realizacji określonych zadań i osiągania wyznaczonych celów. Przykładem może być system ERP (Enterprise Resource Planning), który integruje finanse, produkcję, sprzedaż oraz zarządzanie zasobami ludzkimi w jednym środowisku. Takie zintegrowane podejście umożliwia nie tylko efektywne zarządzanie danymi, ale również generowanie raportów, analizę trendów oraz podejmowanie informowanych decyzji. Standardy, takie jak ITIL (Information Technology Infrastructure Library) czy CMMI (Capability Maturity Model Integration), podkreślają znaczenie procedur i zarządzania w kontekście systemów informatycznych, co wpływa na jakość usług i zadowolenie użytkowników. Systemy informatyczne są wykorzystywane w różnych branżach, od finansów po opiekę zdrowotną, gdzie przetwarzanie i zarządzanie danymi jest kluczowe dla efektywności operacyjnej."
  },
  {
    "id": "inf04-639",
    "kat": "web",
    "tresc": "Do czego służy operator spread (...) w JavaScript?",
    "odpowiedzi": [
      "Do rozwinięcia tablicy lub obiektu na poszczególne elementy",
      "Do łączenia dwóch różnych typów danych",
      "Do konwersji liczby na string",
      "Do sprawdzania typu danych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Operator spread (...) w JavaScript jest niezwykle użytecznym narzędziem, które pozwala na łatwe rozwijanie tablic i obiektów do ich poszczególnych elementów lub właściwości. Umożliwia to na przykład przekazywanie elementów tablicy jako argumentów do funkcji lub łączenie wielu obiektów w jeden. Przykładowo, jeśli mamy tablicę `const arr = [1, 2, 3];` to używając operatora spread, możemy przekazać te elementy do funkcji tak: `Math.max(...arr)`, co zwróci 3. Dodatkowo, operator ten jest często używany przy tworzeniu nowych obiektów na podstawie istniejących. Na przykład, mając obiekt `const obj = { a: 1, b: 2 };`, możemy stworzyć nowy obiekt z dodatkową właściwością: `const newObj = { ...obj, c: 3 };` co da `newObj = { a: 1, b: 2, c: 3 };`. Operator spread jest zgodny z ES6 i stał się standardem w praktykach programistycznych, ułatwiając pisanie czystszych i bardziej elastycznych kodów. Warto go stosować, aby poprawić czytelność i efektywność swojego kodu."
  },
  {
    "id": "inf04-640",
    "kat": "testy",
    "tresc": "Który typ testów jest wykonywany na pojedynczych komponentach lub funkcjach w izolacji?",
    "odpowiedzi": [
      "Testy jednostkowe",
      "Testy integracyjne",
      "Testy akceptacyjne",
      "Testy systemowe"
    ],
    "poprawna": 0,
    "wyjasnienie": "Testy jednostkowe to podstawowy rodzaj testów, które koncentrują się na weryfikacji pojedynczych komponentów lub funkcji aplikacji w izolacji. Ich celem jest upewnienie się, że dany element kodu działa zgodnie z oczekiwaniami. Przykładowo, jeśli mamy funkcję, która oblicza sumę dwóch liczb, test jednostkowy sprawdzi, czy ta funkcja poprawnie zwraca wynik dla różnych zestawów danych wejściowych. Zastosowanie testów jednostkowych jest kluczowe w nowoczesnym programowaniu, ponieważ pozwala na szybkie wykrywanie błędów na wczesnym etapie rozwoju oprogramowania. Dzięki nim można również łatwiej wprowadzać zmiany w kodzie, gdyż mając pewność, że pojedyncze komponenty działają prawidłowo, można modyfikować całą aplikację bez obaw o wprowadzenie nowych błędów. W praktyce, testy jednostkowe są często zautomatyzowane i stanowią integralną część ciągłej integracji (CI), co pozwala na szybkie i efektywne testowanie kodu przy każdej zmianie. Dobre praktyki w zakresie testów jednostkowych obejmują pisanie testów przed właściwą implementacją kodu (tzw. TDD - Test Driven Development) oraz stosowanie odpowiednich narzędzi, takich jak JUnit dla Javy czy NUnit dla .NET."
  },
  {
    "id": "inf04-641",
    "kat": "testy",
    "tresc": "Który z wymienionych sposobów może przyczynić się do optymalizacji kodu źródłowego?",
    "odpowiedzi": [
      "Eliminacja nieużywanych zmiennych oraz funkcji",
      "Dodanie większej liczby komentarzy w kodzie",
      "Zwiększenie ilości instrukcji warunkowych",
      "Zamiana zmiennych globalnych na lokalne"
    ],
    "poprawna": 0,
    "wyjasnienie": "Usunięcie nieużywanych zmiennych i funkcji to jedna z najskuteczniejszych metod optymalizacji kodu źródłowego. Nadmiarowe zmienne i niepotrzebne funkcje mogą spowalniać aplikację, zwiększać jej zużycie pamięci i powodować problemy z czytelnością kodu. Ich eliminacja upraszcza kod, zmniejsza ryzyko błędów i poprawia wydajność programu. Oczyszczanie kodu to kluczowy element procesu refaktoryzacji, który pozwala na utrzymanie wysokiej jakości oprogramowania oraz lepszą organizację projektu. Dodatkowo, minimalizacja kodu pomaga w szybszym ładowaniu aplikacji webowych, co ma bezpośredni wpływ na doświadczenie użytkownika (UX) oraz pozycjonowanie w wyszukiwarkach (SEO)."
  },
  {
    "id": "inf04-642",
    "kat": "web",
    "tresc": "Który element dokumentacji technicznej jest istotny dla ustalenia metod ochrony danych w aplikacji?",
    "odpowiedzi": [
      "System ochrony aplikacji",
      "Harmonogram zarządzania zadaniami",
      "Opis architektury klient-serwer",
      "Koncepcja interfejsu użytkownika"
    ],
    "poprawna": 0,
    "wyjasnienie": "System zabezpieczeń aplikacji to kluczowy element specyfikacji technicznej, który określa metody ochrony danych. Obejmuje on takie elementy jak szyfrowanie, kontrola dostępu, uwierzytelnianie oraz autoryzacja. Prawidłowo zaprojektowany system zabezpieczeń zapewnia ochronę przed atakami hakerskimi, nieautoryzowanym dostępem oraz utratą danych. W aplikacjach webowych i mobilnych systemy zabezpieczeń obejmują również techniki takie jak dwuskładnikowe uwierzytelnianie (2FA), zabezpieczenia API oraz regularne audyty bezpieczeństwa. Implementacja solidnych mechanizmów zabezpieczeń jest niezbędna, aby zapewnić zgodność z regulacjami prawnymi i zyskać zaufanie użytkowników."
  },
  {
    "id": "inf04-643",
    "kat": "mobile",
    "tresc": "Zaproponowany fragment kodu w Android Studio realizuje metodę nasłuchującą do obsługi wydarzenia:",
    "odpowiedzi": [
      "naciśnięcia przycisku",
      "zmiany stanu kontrolki Switch",
      "wybór daty",
      "zmiany w polu tekstowym"
    ],
    "poprawna": 0,
    "wyjasnienie": "Metoda OnClickListener, to coś, co na pewno warto znać, gdy pracujesz z aplikacjami na Androida. Gdy użytkownik klika przycisk, wywoływana jest metoda onClick. I tu możesz zrobić różne rzeczy, jak na przykład przejść do innego ekranu, zapisać dane albo uruchomić jakąś akcję w tle. To jest dobry przykład wzorca projektowego zwanego Delegacja, który pomaga oddzielić to, co widzisz w interfejsie, od tego, co dzieje się w aplikacji. Dzięki temu łatwiej zarządzać kodem i wprowadzać zmiany. Fajnie jest, gdy logikę umieszczasz w osobnych metodach, bo wtedy testowanie całej aplikacji staje się prostsze. Przykłady? Możesz na przykład użyć OnClickListenera, żeby zrobić logowanie po kliknięciu przycisku lub wysłać formularz. Pamiętaj też, żeby unikać ciężkich operacji w metodzie onClick, żeby aplikacja działała płynnie.",
    "trescHtml": "Zaproponowany fragment kodu w Android Studio realizuje metodę nasłuchującą do obsługi wydarzenia: <pre>przycisk = (Button) findViewById(R.id.yes_button);\nprzycisk.setOnClickListener(new View.OnClickListener() { ... });\r</pre>"
  },
  {
    "id": "inf04-644",
    "kat": "sql",
    "tresc": "Gdzie są przechowywane informacje w sytuacji korzystania z chmury obliczeniowej?",
    "odpowiedzi": [
      "Na zdalnych serwerach dostawcy usług",
      "Na dysku twardym użytkownika",
      "Na lokalnym serwerze użytkownika",
      "Na nośnikach optycznych użytkownika"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dane w chmurze obliczeniowej są przechowywane przede wszystkim na zdalnych serwerach dostawcy usług chmurowych. Tego rodzaju przechowywanie danych ma na celu zapewnienie wysokiej dostępności, skalowalności oraz bezpieczeństwa. Dostawcy usług chmurowych, tacy jak Amazon Web Services, Microsoft Azure czy Google Cloud Platform, inwestują w infrastrukturę, która obejmuje centra danych rozmieszczone na całym świecie. Te centra danych są wyposażone w zaawansowane systemy zabezpieczeń, takie jak firewall'e, szyfrowanie danych i systemy detekcji intruzów. Dzięki temu użytkownicy mogą mieć pewność, że ich dane są bezpieczne. Dodatkowo, zdalne serwery oferują elastyczność w zakresie przydzielania zasobów obliczeniowych, co pozwala na dynamiczne reagowanie na zmieniające się potrzeby biznesowe. Warto również wspomnieć o standardach bezpieczeństwa, takich jak ISO 27001 czy SOC 2, które regulują sposób przechowywania i zarządzania danymi w chmurze, zapewniając zgodność z najlepszymi praktykami branżowymi."
  },
  {
    "id": "inf04-645",
    "kat": "testy",
    "tresc": "Jakie jest przeznaczenie komentarzy w kodzie źródłowym programu?",
    "odpowiedzi": [
      "Do dokumentowania działania kodu i ułatwienia jego zrozumienia",
      "Do uruchamiania kodu w trybie debugowania",
      "Do optymalizacji wydajności kodu",
      "Do definiowania zmiennych globalnych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Komentarze w kodzie źródłowym programu pełnią kluczową rolę w dokumentowaniu działania aplikacji. Dzięki nim programiści mogą opisywać, co robią poszczególne fragmenty kodu, jakie funkcje realizują oraz jakie są zależności między modułami. Komentarze nie wpływają na działanie programu, ale znacząco ułatwiają pracę nad nim w przyszłości, zwłaszcza gdy projekt jest rozwijany przez wielu programistów lub po dłuższej przerwie. Komentarze poprawiają czytelność kodu, minimalizując ryzyko błędów wynikających z niejasności lub złej interpretacji działania aplikacji. W dobrze napisanym kodzie komentarze są używane strategicznie - opisują kluczowe algorytmy, niestandardowe rozwiązania oraz obszary wymagające szczególnej uwagi. Przejrzysty i dobrze udokumentowany kod to fundament skalowalnych i łatwych w utrzymaniu aplikacji."
  },
  {
    "id": "inf04-646",
    "kat": "cpp",
    "tresc": "Jakie z wymienionych czynności może zagrażać cyfrowej tożsamości?",
    "odpowiedzi": [
      "Klikanie w podejrzane linki w wiadomościach e-mail",
      "Tworzenie unikalnych oraz mocnych haseł",
      "Aktywacja uwierzytelniania dwuskładnikowego",
      "Cykliczna zmiana haseł do kont"
    ],
    "poprawna": 0,
    "wyjasnienie": "Klikanie w podejrzane linki w wiadomościach e-mail to jedno z najczęstszych źródeł infekcji i naruszenia cyfrowej tożsamości. Cyberprzestępcy często wykorzystują phishing, czyli technikę polegającą na wysyłaniu fałszywych wiadomości, które wyglądają na autentyczne. Kliknięcie w link może prowadzić do zainstalowania złośliwego oprogramowania lub przekierowania na stronę wyłudzającą dane logowania. Aby uniknąć tego zagrożenia, zaleca się sprawdzanie adresu nadawcy, unikanie otwierania załączników z nieznanych źródeł i korzystanie z filtrów antyphishingowych."
  },
  {
    "id": "inf04-647",
    "kat": "cpp",
    "tresc": "Co zostanie wyświetlone w konsoli po wykonaniu poniższego kodu?",
    "odpowiedzi": [
      "false, 0.30000000000000004",
      "true, 0.3",
      "true, 0.30000000000000004",
      "false, 0.3"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wynik wyrażenia `0.1 + 0.2` w JavaScript nie jest równy `0.3` ze względu na sposób reprezentacji liczb zmiennoprzecinkowych w pamięci komputera. W programowaniu, liczby zmiennoprzecinkowe są przechowywane zgodnie z normą IEEE 754, co prowadzi do drobnych błędów zaokrągleń. W przypadku `0.1` oraz `0.2` ich suma w rzeczywistości daje wynik `0.30000000000000004`, co jest nieco większe niż `0.3`. Z tego powodu, porównując `0.1 + 0.2` z `0.3`, otrzymujemy `false`. To zjawisko ilustruje potrzebę ostrożności przy porównywaniu wartości zmiennoprzecinkowych i zachęca do używania metod porównawczych, które uwzględniają tolerancję błędu, takich jak `Math.abs(a - b) < epsilon`, gdzie `epsilon` to bardzo mała liczba. W praktyce, zrozumienie tych zasad jest kluczowe dla zapobiegania błędom w obliczeniach finansowych czy innych zastosowaniach wymagających wysokiej precyzji.",
    "trescHtml": "Co zostanie wyświetlone w konsoli po wykonaniu poniższego kodu? <pre>console.log(0.1 + 0.2 === 0.3);\nconsole.log(0.1 + 0.2);</pre>"
  },
  {
    "id": "inf04-648",
    "kat": "oop",
    "tresc": "Zademonstrowana pętla wykorzystuje obiekt random do:",
    "odpowiedzi": [
      "stworzenia losowego napisu o długości 8 znaków składającego się z liter",
      "jednorazowego wylosowania znaku z określonego zestawu znaków",
      "wielokrotnego generowania liczby, aby stworzyć ciąg z liczb pseudolosowych",
      "uzupełniania tablicy danymi w postaci liczb pseudolosowych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pula znaków w tym fragmencie zawiera wyłącznie litery, bez cyfr, a pętla osiem razy losuje pojedynczy znak z tej puli i dokleja go do wyniku, tworząc losowy ciąg ośmiu liter.",
    "trescHtml": "Zademonstrowana pętla wykorzystuje obiekt random do:<br><pre>var random = new Random();\nString pulaZnakow = &quot;abcdefghijklmnopqrstuwxyzABCDEFGHIJKLMNOPQRSTUWXYZ&quot;;\nint dlPuli = pulaZnakow.Length - 1;\nchar znak;\nstring wynik = &quot;&quot;;\n\nfor (int i = 0; i &lt; 8; i++) {\n    znak = pulaZnakow[random.Next(0, dlPuli)];\n    wynik += znak;\n}</pre>"
  },
  {
    "id": "inf04-649",
    "kat": "oop",
    "tresc": "Które z poniższych NIE jest zasadą programowania SOLID?",
    "odpowiedzi": [
      "Code Reuse Principle (Zasada ponownego użycia kodu)",
      "Open/Closed Principle (Zasada otwarte/zamknięte)",
      "Dependency Inversion Principle (Zasada odwrócenia zależności)",
      "Single Responsibility Principle (Zasada pojedynczej odpowiedzialności)"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź \"Code Reuse Principle\" jest prawidłowa, ponieważ nie stanowi ona jednej z pięciu zasad programowania SOLID. SOLID to akronim, który odnosi się do pięciu podstawowych zasad, które mają na celu ułatwienie tworzenia oprogramowania, które jest łatwe w utrzymaniu i rozwijaniu. W skład tych zasad wchodzą: Zasada pojedynczej odpowiedzialności (Single Responsibility Principle), Zasada otwarte/zamknięte (Open/Closed Principle), Zasada segregacji interfejsów (Interface Segregation Principle), Zasada odwrócenia zależności (Dependency Inversion Principle) oraz Zasada Liskov (Liskov Substitution Principle). Przykładowo, Zasada pojedynczej odpowiedzialności zakłada, że każda klasa powinna mieć jedną, jasno określoną odpowiedzialność, co pozwala na łatwiejsze testowanie i modyfikowanie kodu bez wpływu na inne jego części. Użycie zasad SOLID w praktyce prowadzi do lepszego rozdzielenia logiki aplikacji i ułatwia jej rozwój oraz utrzymanie, co jest kluczowe w długoterminowych projektach programistycznych."
  },
  {
    "id": "inf04-650",
    "kat": "testy",
    "tresc": "Jak nazywa się proces znajdowania i usuwania błędów w kodzie?",
    "odpowiedzi": [
      "Debugowanie",
      "Interpretowanie",
      "Kompilowanie",
      "Kompensowanie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Debugowanie to niezwykle istotny etap w procesie tworzenia oprogramowania, polegający na identyfikowaniu i eliminowaniu błędów w kodzie źródłowym. Jest to proces, który wymaga zrozumienia logiki programu oraz umiejętności analitycznych, aby skutecznie odnaleźć przyczynę problemu i ją usunąć. Debugowanie jest kluczowe dla zapewnienia, że aplikacja działa zgodnie z zamierzeniami i jest wolna od błędów, które mogłyby wpłynąć na jej funkcjonalność lub stabilność. W praktyce debugowanie może obejmować różne techniki, takie jak użycie narzędzi do śledzenia wykonania kodu, analizę logów czy testowanie jednostkowe. Programiści często korzystają z dedykowanych środowisk programistycznych (IDE), które oferują funkcje ułatwiające debugowanie, takie jak punkty przerwań czy inspekcja zmiennych. Dobrym przykładem jest Visual Studio, które umożliwia śledzenie wartości zmiennych w czasie rzeczywistym. Debugowanie jest również częścią dobrych praktyk programistycznych, które zakładają regularne testowanie i kontrolę jakości kodu. Dzięki temu możliwe jest nie tylko eliminowanie błędów, ale także poprawa wydajności i bezpieczeństwa aplikacji."
  },
  {
    "id": "inf04-651",
    "kat": "sql",
    "tresc": "Do zadań widoku w architekturze MVVM (Model-View-ViewModel) należy",
    "odpowiedzi": [
      "obsługa interakcji użytkownika, stworzenie UI",
      "przechowywanie ściągniętych i przetworzonych informacji",
      "przekazywanie danych do widoku oraz wymiana informacji z modelem",
      "zarządzanie logiką aplikacji - obejmuje wdrażanie algorytmów"
    ],
    "poprawna": 0,
    "wyjasnienie": "W architekturze MVVM widok pełni bardzo specyficzną rolę i to jest właśnie to, co odróżnia ją od innych popularnych podejść - na przykład MVC. Widok w MVVM powinien być odpowiedzialny głównie za prezentację danych i obsługę interakcji użytkownika, czyli właśnie to, na czym skupia się poprawna odpowiedź. Moim zdaniem, praktyka pokazuje, że warto traktować widok jako „wyświetlacz” i „słuchacza”, który reaguje na działania użytkownika, takie jak kliknięcia, wpisywanie tekstu czy wybór z menu. Nie ma tu miejsca na żadną logikę biznesową - to już zadanie ViewModelu oraz Modelu. Typowe przykłady? W aplikacji desktopowej na WPF widok to XAML z prostymi eventami. W aplikacji mobilnej - layouty i fragmenty obsługujące zdarzenia UI. Dobrym zwyczajem jest też korzystanie z mechanizmów data binding, dzięki czemu widok automatycznie aktualizuje się, gdy zmienią się dane w ViewModelu. Jest to zgodne z dobrymi praktykami, bo pozwala zachować wysoką czytelność i testowalność kodu oraz oddziela warstwę prezentacji od logiki. Branża bardzo mocno trzyma się tu zasady Single Responsibility - widok powinien odpowiadać tylko za prezentację i reakcje na zdarzenia, całą resztę zostawiając ViewModelowi. Warto też pamiętać, że jeśli w widoku ląduje choćby fragment logiki biznesowej, to potem ciężko takie coś testować czy rozwijać. Z mojego doświadczenia najlepiej sprawdza się podejście, gdzie do widoku nie piszemy ani linijki kodu, która nie jest związana z UI."
  },
  {
    "id": "inf04-652",
    "kat": "algo",
    "tresc": "Z analizy złożoności obliczeniowej różnych algorytmów sortowania na dużych zbiorach danych (przekraczających 100 elementów) wynika, że najefektywniejszą metodą jest algorytm sortowania",
    "odpowiedzi": [
      "przez zliczanie",
      "bąbelkowego",
      "kubełkowego",
      "przez scalanie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Sortowanie przez zliczanie jest jedną z najszybszych metod sortowania w przypadku określonych typów danych wejściowych. W szczególności działa ono efektywnie, gdy znamy ograniczenia co do zakresu wartości w zbiorze danych, ponieważ jego złożoność obliczeniowa wynosi O(n+k), gdzie n to liczba elementów do posortowania, a k to zakres wartości. Dzięki temu, w przeciwieństwie do metod sortowania porównawczego, takich jak sortowanie przez scalanie czy bąbelkowe, sortowanie przez zliczanie może osiągnąć liniową złożoność czasową, jeśli k jest stosunkowo małe w porównaniu do n. Algorytm ten działa poprzez zliczanie wystąpień każdego elementu, co pozwala na szybkie umieszczenie go w odpowiedniej pozycji w posortowanej tablicy. Przykładowe zastosowania sortowania przez zliczanie to sortowanie wyników egzaminów czy organizacja danych liczbowych w określonym przedziale, co jest często spotykane w analizach statystycznych. Standardy branżowe często korzystają z tej metody, gdy operujemy na dużych zbiorach danych o ograniczonym zakresie, co jest zgodne z najlepszymi praktykami efektywnego przetwarzania danych.",
    "trescHtml": "Z analizy złożoności obliczeniowej różnych algorytmów sortowania na dużych zbiorach danych (przekraczających 100 elementów) wynika, że najefektywniejszą metodą jest algorytm sortowania <br><br> <table><tr><td>sortowanie bąbelkowe</td><td>O(n²)</td></tr><tr><td>sortowanie przez wstawianie</td><td>O(n²)</td></tr><tr><td>sortowanie przez scalanie</td><td>O(n log n)</td></tr><tr><td>sortowanie przez zliczanie</td><td>O(n)</td></tr><tr><td>sortowanie kubełkowe</td><td>O(n²)</td></tr></table>"
  },
  {
    "id": "inf04-653",
    "kat": "oop",
    "tresc": "Która z wymienionych właściwości najlepiej charakteryzuje biblioteki dynamiczne?",
    "odpowiedzi": [
      "Są ładowane w trakcie działania aplikacji",
      "Zawierają kod źródłowy aplikacji",
      "Są statycznie dołączane do pliku wykonywalnego",
      "Są ładowane podczas kompilacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Biblioteki dynamiczne, znane też jako DLL w Windows czy SO w Unix/Linux, ładują się do pamięci, gdy program działa. To super, bo dzięki temu aplikacja nie marnuje zasobów, a jak zajdzie potrzeba, to może z nich korzystać. Można też aktualizować te biblioteki bez potrzeby rekompilacji całego programu - to duża wygoda. Dzięki dynamicznemu ładowaniu kod może być współdzielony przez różne aplikacje, a to zmniejsza rozmiar plików i sprawia, że łatwiej się tym wszystkim zarządza."
  },
  {
    "id": "inf04-654",
    "kat": "cpp",
    "tresc": "Która z wymienionych bibliotek stanowi element standardowego zestawu narzędzi programistycznych w Pythonie?",
    "odpowiedzi": [
      "sys",
      "<math.h>",
      "vector",
      "<stdio.h>"
    ],
    "poprawna": 0,
    "wyjasnienie": "Moduł sys wchodzi w skład standardowej biblioteki Pythona i jest dostępny od razu po instalacji interpretera, bez konieczności instalowania dodatkowych pakietów."
  },
  {
    "id": "inf04-655",
    "kat": "algo",
    "tresc": "Na ilustracji pokazany jest fragment diagramu blokowego pewnego algorytmu. Ile razy warunek n<7 będzie badany?",
    "odpowiedzi": [
      "6",
      "8",
      "7",
      "5"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź 4 jest prawidłowa ponieważ algorytm rozpoczyna od n równego 1 i zwiększa tę wartość o jeden w każdej iteracji aż do momentu gdy n stanie się równe 7 Wtedy warunek n mniejsze od 7 przestaje być spełniony co oznacza że warunek ten jest sprawdzany łącznie 6 razy tj dla n równych 1 2 3 4 5 i 6 Jest to typowa pętla kontrolna często spotykana w programowaniu gdzie warunek pętli decyduje o jej zakończeniu W praktyce takie podejście pozwala na efektywne zarządzanie liczbą iteracji i zapewnia klarowność kodu Co więcej użycie pętli z warunkiem końcowym jest zgodne z dobrymi praktykami projektowania algorytmów gdyż minimalizuje ryzyko błędów logicznych poprzez jawne określenie końca pętli Ponadto zrozumienie mechanizmu działania pętli i jej warunków jest kluczowe dla optymalizacji algorytmów i efektywnego zarządzania zasobami co ma bezpośrednie przełożenie na wydajność aplikacji szczególnie w środowiskach wymagających dużej mocy obliczeniowej",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53851.jpg"
    }
  },
  {
    "id": "inf04-656",
    "kat": "cpp",
    "tresc": "Która z poniższych deklaracji w języku C++ poprawnie opisuje tablicę dwuwymiarową?",
    "odpowiedzi": [
      "int matrix[3][3];",
      "int matrix[];",
      "int matrix[3][3][3];",
      "int matrix[3];"
    ],
    "poprawna": 0,
    "wyjasnienie": "Deklaracja 'int matrix[3][3];' poprawnie definiuje tablicę dwuwymiarową w języku C++. Tablice dwuwymiarowe to kluczowe narzędzie do przechowywania macierzy i danych tabelarycznych. Każdy element macierzy jest dostępny poprzez dwa indeksy, co umożliwia łatwe odwzorowanie układów współrzędnych lub plansz w grach. Tablice tego rodzaju są wykorzystywane w algorytmach obliczeniowych, grafice komputerowej oraz analizie danych. Struktura 'matrix[3][3]' tworzy siatkę 3x3, która może przechowywać 9 elementów, co czyni ją efektywnym rozwiązaniem dla problemów wymagających przestrzennych danych."
  },
  {
    "id": "inf04-657",
    "kat": "projekt",
    "tresc": "Jakie składniki powinien mieć plan projektu?",
    "odpowiedzi": [
      "Etapy projektu, ramy czasowe, zasoby i zadania",
      "Wyłącznie etapy projektu",
      "Tylko czas wykonania i budżet",
      "Terminy i zasoby ludzkie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Harmonogram projektu powinien zawierać etapy projektu, ramy czasowe, zasoby oraz zadania. Taka kompleksowa struktura umożliwia skuteczne zarządzanie projektem i pozwala na śledzenie postępów. Każdy etap harmonogramu powinien być dokładnie opisany, a zadania powinny być przypisane do odpowiednich członków zespołu. Uwzględnienie zasobów i ram czasowych pozwala na precyzyjne planowanie i minimalizuje ryzyko opóźnień. Harmonogram stanowi nieodłączny element projektów zarządzanych zarówno w modelu Waterfall, jak i Agile, dostarczając przejrzystość na każdym etapie realizacji."
  },
  {
    "id": "inf04-658",
    "kat": "projekt",
    "tresc": "Jakie działanie wykonuje polecenie \"git pull\"?",
    "odpowiedzi": [
      "Pobiera zmiany z zdalnego repozytorium i scala je z lokalnym",
      "Eliminuje plik z repozytorium",
      "Zachowuje zmiany w lokalnym repozytorium",
      "Tworzy nową gałąź w repozytorium"
    ],
    "poprawna": 0,
    "wyjasnienie": "Polecenie 'git pull' pobiera najnowsze zmiany ze zdalnego repozytorium i scala je z lokalnym repozytorium. Jest to jedno z podstawowych poleceń w Git, pozwalające na synchronizację lokalnej kopii projektu z wersją przechowywaną w chmurze lub na serwerze. Dzięki 'git pull' programiści mogą na bieżąco aktualizować swoje repozytoria i unikać konfliktów, które mogłyby wyniknąć z pracy na nieaktualnej wersji kodu. Proces ten automatycznie łączy pobrane zmiany, co eliminuje konieczność ręcznego kopiowania plików lub komend."
  },
  {
    "id": "inf04-659",
    "kat": "cpp",
    "tresc": "W jakiej sytuacji kolekcja typu lista okaże się bardziej wydajna niż tablica?",
    "odpowiedzi": [
      "Gdy liczba elementów w kolekcji zmienia się dynamicznie",
      "Gdy liczba elementów w kolekcji jest niezmienna",
      "Gdy mamy pewność co do dokładnego rozmiaru kolekcji przed kompilacją",
      "Gdy chcemy uzyskać dostęp do elementów przy pomocy indeksu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Lista to dynamiczna struktura danych, która pozwala na efektywne dodawanie i usuwanie elementów, zwłaszcza gdy liczba elementów zmienia się w trakcie działania programu. Listy są bardziej elastyczne niż tablice, ponieważ mogą dynamicznie dostosowywać swoją wielkość bez potrzeby alokacji dodatkowej pamięci. W przypadku dynamicznych operacji, takich jak częste wstawianie i usuwanie elementów, listy są znacznie bardziej wydajne niż tablice, które wymagają przesunięcia wszystkich elementów po każdej operacji. Listy świetnie sprawdzają się w implementacji kolejek, stosów oraz w strukturach, które muszą rosnąć i kurczyć się podczas działania aplikacji."
  },
  {
    "id": "inf04-660",
    "kat": "mobile",
    "tresc": "Podczas programowania kontrolki stepper przedstawionej na ilustracji w aplikacji mobilnej, należy zarządzać zmienną, która zawsze przechowuje jej bieżącą wartość. Jakie zdarzenie można wykorzystać do osiągnięcia tej funkcjonalności?",
    "odpowiedzi": [
      "ValueChanged",
      "Unfocused",
      "SizeChanged",
      "DescendantAdded"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zdarzenie ValueChanged jest kluczowe w kontekście programowania kontrolek takich jak stepper w aplikacjach mobilnych. To zdarzenie jest wywoływane zawsze, gdy wartość kontrolki zostaje zmieniona przez użytkownika, co umożliwia natychmiastowe przetwarzanie tej zmiany i aktualizację interfejsu użytkownika lub innych powiązanych komponentów. W praktyce, użycie zdarzenia ValueChanged to dobry przykład reaktywnego programowania, gdzie aplikacja reaguje na akcje użytkownika w czasie rzeczywistym. Przy implementacji takiego zdarzenia należy zadbać o poprawne sprawdzanie zakresu wartości, aby uniknąć błędów logicznych. Warto również pamiętać o optymalizacji wydajności takiej obsługi, zwłaszcza w aplikacjach złożonych z wielu komponentów zależnych od wartości steppera. Praktyczne zastosowanie tego zdarzenia można znaleźć w aplikacjach e-commerce, gdzie steppery mogą być używane do wyboru ilości produktów w koszyku, a zmiana wartości natychmiast wpływa na obliczenie ceny całkowitej. Używanie zdarzeń takich jak ValueChanged jest zgodne z dobrymi praktykami projektowania interfejsów użytkownika, poprawiając ich responsywność i interaktywność.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53865.jpg"
    }
  },
  {
    "id": "inf04-661",
    "kat": "algo",
    "tresc": "Jaka będzie złożoność czasowa wyszukiwania w posortowanej tablicy przy użyciu algorytmu binarnego?",
    "odpowiedzi": [
      "O(log n)",
      "O(n²)",
      "O(n)",
      "O(n log n)"
    ],
    "poprawna": 0,
    "wyjasnienie": "Algorytm binarny to efektywny sposób wyszukiwania elementu w posortowanej tablicy, który działa w czasie O(log n). Działa on na zasadzie dzielenia przestrzeni wyszukiwania na pół w każdym kroku. Przykładowo, jeśli mamy tablicę z miliona elementów, to po pierwszym porównaniu możemy wykluczyć połowę z nich, a następnie kontynuować wyszukiwanie w pozostałej części. W praktyce oznacza to, że nawet dla dużych zbiorów danych, czas wyszukiwania pozostaje stosunkowo krótki. Algorytm ten jest powszechnie stosowany w różnych dziedzinach, takich jak programowanie, grafika komputerowa czy bazy danych, gdzie szybkość wyszukiwania jest kluczowa. Warto również wspomnieć, że aby móc zastosować algorytm binarny, tablica musi być wcześniej posortowana, co może wymagać dodatkowego nakładu czasu, ale po posortowaniu, zyskujemy efektywność algorytmu binarnego."
  },
  {
    "id": "inf04-662",
    "kat": "testy",
    "tresc": "Co to jest Cypress?",
    "odpowiedzi": [
      "Framework do testowania end-to-end aplikacji webowych",
      "System zarządzania bazami danych dla aplikacji mobilnych",
      "Biblioteka komponentów UI dla React",
      "Narzędzie do kompilacji kodu TypeScript"
    ],
    "poprawna": 0,
    "wyjasnienie": "Cypress to popularny framework do testowania aplikacji webowych, skoncentrowany na testach end-to-end, co oznacza, że pozwala na symulowanie rzeczywistego użytkownika w interakcji z aplikacją. Jego architektura oparta na JavaScript i łatwość integracji z innymi narzędziami sprawiają, że jest chętnie wybierany przez zespoły developerskie. Cypress umożliwia szybkie pisanie testów, które mogą być uruchamiane bezpośrednio w przeglądarce, co ułatwia debugowanie. Przykładem zastosowania może być testowanie formularzy na stronie internetowej, gdzie można sprawdzić, czy wszystkie pola działają poprawnie, czy błędne dane są odpowiednio walidowane oraz czy interfejs użytkownika reaguje jak oczekiwano. Dobrą praktyką jest pisanie testów w sposób, który odzwierciedla rzeczywiste scenariusze użytkowników, co zwiększa jakość i niezawodność aplikacji. Cypress zyskał uznanie w branży dzięki swojej wydajności i możliwościom wizualizacji testów, co czyni go jednym z wiodących narzędzi w obszarze automatyzacji testów."
  },
  {
    "id": "inf04-663",
    "kat": "sql",
    "tresc": "Które z poniższych stwierdzeń najlepiej charakteryzuje tablicę asocjacyjną?",
    "odpowiedzi": [
      "Tablica przechowująca dane w formie par klucz-wartość",
      "Tablica, która zmienia swoje wymiary w trakcie działania programu",
      "Tablica, która przechowuje wyłącznie dane tekstowe",
      "Tablica, która przechowuje wartości, do których można uzyskać dostęp tylko za pomocą indeksów numerycznych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Tablica asocjacyjna to fajna rzecz, bo przechowuje dane w formie par klucz-wartość. W przeciwieństwie do zwykłych tablic, gdzie używasz numerów do indeksowania, tutaj możesz mieć różne unikalne klucze, na przykład teksty czy liczby. To naprawdę ułatwia wyszukiwanie informacji i organizowanie danych. W Pythonie nazywa się to 'słownikami', a w C++ używa się 'map'. Moim zdaniem, to świetne narzędzie do pracy z większymi zbiorami danych."
  },
  {
    "id": "inf04-664",
    "kat": "web",
    "tresc": "Na równoważnych pod względem funkcjonalnym listingach fragmentów aplikacji Angular oraz React.js utworzono listę punktowaną, która zawiera:  Definicja typu:",
    "odpowiedzi": [
      "Taką liczbę elementów, ile znajduje się w tablicy books; w każdym punkcie listy umieszczony jest jeden element tablicy.",
      "Tyle elementów, ile znajduje się w tablicy books; w każdym punkcie listy widnieje element o treści {book}.",
      "Jedynie jeden element o treści Harry Potter.",
      "Wyłącznie jeden element o treści Harry Potter, Hobbit, Władca pierścieni."
    ],
    "poprawna": 0,
    "wyjasnienie": "Zarówno dyrektywa ngFor w Angularze, jak i metoda map w React iterują po tablicy books i dla każdego jej elementu generują jeden element listy, więc liczba wyświetlonych punktów odpowiada liczbie elementów tablicy, a każdy punkt zawiera jedną jej pozycję.",
    "trescHtml": "Na równoważnych pod względem funkcjonalnym listingach fragmentów aplikacji Angular oraz React.js utworzono listę punktowaną, która zawiera:<br><br>Definicja typu:<br><pre>books = [&quot;Harry Potter&quot;, &quot;Hobbit&quot;, &quot;Władca pierścieni&quot;];</pre><br>Kod Angular:<br><pre>&lt;ul&gt;\n    &lt;li *ngFor = &quot;let book of books&quot;&gt; {{book}} &lt;/li&gt;\n&lt;/ul&gt;</pre><br>Kod React.js:<br><pre>&lt;ul&gt;\n    {this.books.map(book =&gt; &lt;li key={book}&gt; book &lt;/li&gt;)}\n&lt;/ul&gt;</pre>"
  },
  {
    "id": "inf04-665",
    "kat": "cpp",
    "tresc": "Który z poniższych procesów jest wyłącznie związany z kompilowaniem kodu?",
    "odpowiedzi": [
      "Generating an executable file",
      "Real-time translation of instructions",
      "Detection of logical errors during program execution",
      "Executing code step by step"
    ],
    "poprawna": 0,
    "wyjasnienie": "Generowanie pliku wykonywalnego to jeden z najważniejszych kroków w kompilacji. Kiedy kod źródłowy zostaje przetworzony na język maszynowy, kompilator tworzy plik binarny, który można uruchomić na odpowiednim systemie operacyjnym. Taki plik jest samodzielny, więc nie trzeba go za każdym razem kompilować od nowa przy uruchamianiu. Dzięki kompilacji można też zoptymalizować kod, co jest mega ważne, zwłaszcza przy większych projektach. W przeciwieństwie do interpretacji, gdzie kod działa na bieżąco, kompilacja pozwala wyłapać błędy wcześniej i poprawić wydajność aplikacji. Moim zdaniem, to naprawdę spora zaleta!"
  },
  {
    "id": "inf04-666",
    "kat": "bhp",
    "tresc": "W jakim przypadku należy umieścić poszkodowanego w pozycji bocznej bezpiecznej?",
    "odpowiedzi": [
      "w przypadku omdlenia, gdy osoba jest przytomna",
      "w sytuacji urazu pleców, gdy osoba jest świadoma",
      "w przypadku urazu kręgosłupa",
      "gdy wystąpi omdlenie i brak tętna"
    ],
    "poprawna": 0,
    "wyjasnienie": "Ułożenie poszkodowanego w pozycji bocznej bezpiecznej jest kluczowym krokiem w sytuacjach medycznych, zwłaszcza w przypadku omdlenia, gdy osoba jest przytomna i oddycha. Ta pozycja ma na celu zapewnienie drożności dróg oddechowych, co jest niezbędne, aby uniknąć zadławienia się własnymi wymiotami lub śliną. W sytuacji, gdy osoba traci przytomność, lecz nadal oddycha, ułożenie jej na boku minimalizuje ryzyko aspiracji i wspiera naturalne funkcje oddechowe. Ważne jest, aby przyjąć tę pozycję, ale również monitorować stan poszkodowanego, sprawdzając jego oddech i reakcje. Zgodnie z wytycznymi Europejskiej Rady Resuscytacji, w takich sytuacjach kluczowe jest, aby osoba była w pełni zabezpieczona i nie mogła się przewrócić. Przykłady zastosowania tej techniki obejmują sytuacje, gdzie osoba straciła przytomność na skutek omdlenia związanego z nagłym spadkiem ciśnienia krwi lub innymi czynnikami. Wykorzystanie pozycji bocznej bezpiecznej jest standardem w pierwszej pomocy i jest szkolone w ramach kursów dla ratowników oraz medyków."
  },
  {
    "id": "inf04-667",
    "kat": "cpp",
    "tresc": "Przedstawiony fragment dotyczy funkcji resize w języku C++. Ta funkcja obniży długość elementu string, gdy wartość parametru",
    "odpowiedzi": [
      "n jest mniejsza od aktualnej długości łańcucha",
      "n jest większa od aktualnej długości łańcucha",
      "c jest większa od aktualnej długości łańcucha",
      "c jest mniejsza od aktualnej długości łańcucha"
    ],
    "poprawna": 0,
    "wyjasnienie": "To jest dokładnie to, o co chodzi w funkcji resize dla std::string w C++. Jeśli podany parametr n jest mniejszy od aktualnej długości łańcucha, to obcinamy stringa do tych właśnie n znaków - reszta znika bezpowrotnie. Moim zdaniem to bardzo wygodne, bo nie trzeba ręcznie wycinać fragmentu czy bawić się w operacje na podłańcuchach. Praktycznie rzecz biorąc, można dzięki temu szybko skrócić dane wejściowe, np. gdy pobieramy z pliku długi tekst, a potrzebujemy tylko jego fragment do dalszego przetwarzania. W branży często się to przydaje - na przykład ograniczając długość nicku użytkownika do określonej liczby znaków lub przytrzymując długość serializowanych danych w protokołach sieciowych. Resize działa wprost i zgodnie ze standardem C++, usuwając znaki od indeksu n wzwyż. Co ciekawe, metoda nie tylko skraca, ale też rozszerza string - wtedy wypełnia go nowymi znakami (np. 'x' czy znakiem pustym), ale to właśnie skracanie jest często pomijane przez początkujących, a jest naprawdę przydatne. No i trzeba pamiętać, że oryginalne znaki spoza zakresu po prostu znikają - nie ma żadnych ostrzeżeń. Z mojego doświadczenia to jedna z tych funkcji, do których z czasem nabiera się szacunku - bo ułatwia życie na co dzień przy operacjach na łańcuchach znaków.",
    "trescHtml": "Przedstawiony fragment dotyczy funkcji resize w języku C++. Ta funkcja obniży długość elementu string, gdy wartość parametru <br><br> <table><tr><td>Resize string Resizes the string to a length of n characters. If n is smaller than the current string length, the current value is shortened to its first n character, removing the characters beyond the nth. If n is greater than the current string length, the current content is extended by inserting at the end as many characters as needed to reach a size of n. If c is specified, the new elements are initialized as copies of c; otherwise, they are value-initialized characters (null characters). Parameters n New string length, expressed in number of characters. size_t is an unsigned integral type (the same as member type string::size_type). c Character used to fill the new character space added to the string (in case the string is expanded). Źródło: http://www.cplusplus.com/reference/string/string/resize/</td></tr></table>"
  },
  {
    "id": "inf04-668",
    "kat": "testy",
    "tresc": "Co oznacza walidacja kodu programu?",
    "odpowiedzi": [
      "Czynnością weryfikującą poprawność i zgodność kodu z założeniami",
      "Czynnością dotyczącą publikacji aplikacji w sklepie",
      "Czynnością polegającą na kompilowaniu kodu",
      "Czynnością związaną z tworzeniem dokumentacji kodu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Walidacja kodu programu to proces sprawdzania jego poprawności i zgodności z założeniami projektowymi oraz standardami programistycznymi. Celem walidacji jest wykrycie błędów logicznych, składniowych i zgodności kodu z wymaganiami aplikacji. Walidacja może obejmować analizę statyczną kodu (bez jego wykonywania) oraz testy jednostkowe i integracyjne, które sprawdzają funkcjonalność aplikacji. Dzięki walidacji programiści mogą uniknąć błędów na późniejszych etapach rozwoju projektu, co znacząco zwiększa niezawodność i stabilność aplikacji. Proces ten jest nieodzowny w metodykach Agile i Continuous Integration, gdzie regularne testowanie kodu stanowi podstawę dostarczania wysokiej jakości oprogramowania."
  },
  {
    "id": "inf04-669",
    "kat": "cpp",
    "tresc": "Jakie ma znaczenie \"operacja wejścia\" w kontekście programowania?",
    "odpowiedzi": [
      "Przekazywanie danych do programu z zewnętrznych źródeł",
      "Wprowadzanie nowych funkcji do aplikacji",
      "Naprawianie błędów w kodzie aplikacji",
      "Zmiana wartości zmiennych globalnych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Operacja wejścia w programowaniu polega na przekazywaniu danych do programu z zewnętrznego źródła, takiego jak klawiatura, plik lub strumień danych. W języku C++ typowym przykładem operacji wejścia jest `cin >> zmienna;`, która pobiera dane od użytkownika i przypisuje je do zmiennej. Operacje wejścia są niezbędne w interaktywnych aplikacjach, które wymagają danych od użytkownika w czasie rzeczywistym, umożliwiając dynamiczne przetwarzanie informacji."
  },
  {
    "id": "inf04-670",
    "kat": "web",
    "tresc": "W jakim języku został stworzony framework Angular?",
    "odpowiedzi": [
      "Typescript",
      "Postscript",
      "PHP",
      "C#"
    ],
    "poprawna": 0,
    "wyjasnienie": "Angular został stworzony w języku TypeScript, który to w sumie można uznać za rozszerzenie JavaScriptu - dodaje on typowanie statyczne i sporo udogodnień znanych z języków obiektowych. Moim zdaniem to był strzał w dziesiątkę, bo dzięki temu kod aplikacji Angular jest czytelniejszy, łatwiejszy w utrzymaniu i mniej podatny na takie typowe błędy, które się pojawiały w czystym JS. W praktyce, kiedy piszesz komponenty czy serwisy w Angularze, natychmiast korzystasz z silnych typów, interfejsów czy mechanizmów takich jak dekoratory. To nie tylko poprawia bezpieczeństwo kodu, ale też pomaga zespołom programistycznym lepiej się dogadywać i szybciej wdrażać nowe funkcjonalności. Przemysł poszedł tą drogą, bo TypeScript daje lepsze wsparcie narzędziowe, np. podpowiedzi w edytorach, refaktoryzację czy automatyczne wykrywanie błędów. Wbrew pozorom, nie jest trudno się przestawić z JS na TS - nawet dla osób, które programowały wcześniej tylko w czystym JavaScript. Poza tym, Angular to nie tylko framework do weba - aplikacje tworzone w TypeScript można kompilować na różne platformy, co jest już praktyką w dużych firmach. Takie podejście wpisuje się w obecne trendy w branży, gdzie typowanie i czytelność kodu to podstawa."
  },
  {
    "id": "inf04-671",
    "kat": "testy",
    "tresc": "Jakie elementy powinny być uwzględnione w dokumentacji testowej aplikacji?",
    "odpowiedzi": [
      "Opis procedur testowych oraz rezultaty wykonanych testów",
      "Zalecenia dotyczące optymalizacji kodu",
      "Specyfikacje techniczne serwera",
      "Harmonogram wdrożenia aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Opis procedur testowych i wyników przeprowadzonych testów to kluczowy element dokumentacji testów aplikacji. Tego rodzaju dokumentacja obejmuje szczegółowe instrukcje dotyczące metod testowania, użytych narzędzi oraz kroków niezbędnych do przeprowadzenia testów jednostkowych, integracyjnych i systemowych. W dokumentacji znajdują się również raporty z wynikami testów, które wskazują, czy aplikacja działa zgodnie z wymaganiami oraz jakie błędy zostały wykryte. Testy pozwalają na wczesne wychwycenie problemów i eliminację błędów przed wdrożeniem aplikacji na produkcję, co znacząco zwiększa jakość oprogramowania. Dokumentacja testowa jest także nieocenionym źródłem informacji dla zespołów QA (Quality Assurance), umożliwiając śledzenie historii testów i zapewnienie, że wszystkie elementy aplikacji zostały przetestowane zgodnie z procedurami."
  },
  {
    "id": "inf04-672",
    "kat": "testy",
    "tresc": "Jaką rolę odgrywa destruktor w definicji klasy?",
    "odpowiedzi": [
      "Usuwa instancje i zwalnia pamięć",
      "Realizuje testy jednostkowe klasy",
      "Generuje nowe instancje klasy",
      "Ustawia wartości pól klasy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Destruktor to specjalna metoda klasy, która jest automatycznie wywoływana w momencie, gdy obiekt przestaje być używany. Jego zadaniem jest zwalnianie zasobów, takich jak pamięć dynamiczna, uchwyty do plików lub połączenia sieciowe. Destruktor ma tę samą nazwę co klasa, poprzedzoną symbolem `~` w C++ (`~Samochod()`). Destruktor zapobiega wyciekom pamięci i zapewnia, że wszystkie zasoby są poprawnie zwalniane po zakończeniu pracy obiektu. Jest to kluczowy element zarządzania cyklem życia obiektu w językach takich jak C++."
  },
  {
    "id": "inf04-673",
    "kat": "sieci",
    "tresc": "Algorytmy, które są wykorzystywane do rozwiązywania problemów przybliżonych lub takich, które nie mogą być opisane za pomocą algorytmu dokładnego, na przykład w prognozowaniu pogody czy identyfikacji nowych wirusów komputerowych, to algorytmy.",
    "odpowiedzi": [
      "heurystyczne",
      "liniowe",
      "iteracyjne",
      "rekurencyjne"
    ],
    "poprawna": 0,
    "wyjasnienie": "Algorytmy heurystyczne są metodami rozwiązywania problemów, które są stosowane w sytuacjach, gdy nie ma jednoznacznego algorytmu dokładnego lub gdy problem jest zbyt skomplikowany, aby można go było rozwiązać w rozsądnym czasie. Przykłady zastosowań algorytmów heurystycznych obejmują przewidywanie pogody, gdzie różne modele atmosferyczne mogą być łączone w celu uzyskania lepszej prognozy, oraz rozpoznawanie nowych wirusów komputerowych, gdzie algorytmy heurystyczne pozwalają na identyfikację wzorców i anomalii w zachowaniu oprogramowania. Algorytmy te różnią się od tradycyjnych algorytmów liniowych, które działają na podstawie z góry określonych kroków oraz algorytmów rekurencyjnych, które polegają na rozwiązywaniu problemu poprzez dzielenie go na mniejsze podproblemy. Heurystyki są bardziej elastyczne, ponieważ pozwalają na zastosowanie intuicji i doświadczenia w procesie rozwiązywania. W praktyce algorytmy heurystyczne często łączą różne podejścia, aby uzyskać wyniki, które są wystarczająco dobre w krótkim czasie, co czyni je idealnymi do zastosowania w dynamicznie zmieniających się dziedzinach, takich jak analiza danych i sztuczna inteligencja."
  },
  {
    "id": "inf04-674",
    "kat": "testy",
    "tresc": "Co to jest automatyzacja testowania procesów?",
    "odpowiedzi": [
      "Używaniem narzędzi oraz skryptów do wykonywania testów w sposób automatyczny bez udziału człowieka",
      "Sprawdzaniem poprawności działania aplikacji na urządzeniach przenośnych",
      "Integracją testów w środowisku deweloperskim",
      "Kompilowaniem kodu w celu zwiększenia efektywności"
    ],
    "poprawna": 0,
    "wyjasnienie": "Automatyzacja procesu testowania to zastosowanie narzędzi, skryptów i technologii do przeprowadzania testów oprogramowania w sposób zautomatyzowany, bez konieczności ciągłej ingerencji człowieka. Automatyzacja pozwala na szybkie i wielokrotne uruchamianie testów regresyjnych, co znacząco zwiększa efektywność testowania, redukuje czas potrzebny na wykrycie błędów i umożliwia jednoczesne testowanie wielu funkcji. Narzędzia takie jak Selenium, JUnit czy TestNG pozwalają na tworzenie skryptów testowych, które automatycznie weryfikują poprawność działania aplikacji na różnych urządzeniach i w różnych środowiskach. Automatyzacja testów to nie tylko oszczędność czasu, ale także wyższa dokładność i powtarzalność testów, co minimalizuje ryzyko przeoczenia krytycznych błędów."
  },
  {
    "id": "inf04-675",
    "kat": "web",
    "tresc": "Które zdarzenie w JavaScript jest wywoływane po całkowitym załadowaniu strony?",
    "odpowiedzi": [
      "window.onload",
      "document.ready",
      "window.render",
      "page.complete"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź \"window.onload\" jest poprawna, ponieważ zdarzenie to jest wywoływane, gdy cała strona, w tym wszystkie obrazy, skrypty i style, zostały całkowicie załadowane. Jest to niezwykle istotne w kontekście programowania w JavaScript, ponieważ pozwala na pewność, że wszystkie zasoby są dostępne, zanim podejmiemy jakiekolwiek działania na elementach DOM. Przykładowo, jeśli chcemy zmienić zawartość elementu na stronie lub dodać do niej interaktywne funkcje, musimy upewnić się, że cały dokument jest już w pełni załadowany. Dobrym przykładem zastosowania jest sytuacja, kiedy po załadowaniu strony chcemy zainicjować jakieś skrypty, które manipulują elementami DOM, na przykład dodanie zdarzeń do przycisków lub animacji. Współczesne standardy wskazują na stosowanie tego zdarzenia w połączeniu z innymi metodami, jak np. \"DOMContentLoaded\", co pozwala na bardziej efektywne zarządzanie ładowaniem zasobów. Warto zaznaczyć, że chociaż \"window.onload\" jest użyteczne, w wielu nowoczesnych aplikacjach front-end używa się frameworków, które mogą oferować bardziej zaawansowane mechanizmy zarządzania cyklem życia aplikacji."
  },
  {
    "id": "inf04-676",
    "kat": "oop",
    "tresc": "Jakie pola powinny być umieszczone w klasie nadrzędnej w strukturze dziedziczenia?",
    "odpowiedzi": [
      "Pola, które są wspólne dla wszystkich klas pochodnych",
      "Pola, które są wykorzystywane tylko w funkcjach statycznych",
      "Pola, które są tylko prywatne",
      "Pola, które są charakterystyczne jedynie dla pojedynczej klasy pochodnej"
    ],
    "poprawna": 0,
    "wyjasnienie": "W klasie bazowej w hierarchii dziedziczenia umieszcza się pola, które są wspólne dla wszystkich klas pochodnych. Dzięki temu klasy pochodne mogą dziedziczyć te same właściwości, co eliminuje konieczność ich wielokrotnego definiowania. Jest to jedna z głównych zalet programowania obiektowego, umożliwiająca reużywalność kodu i zwiększenie spójności w projekcie. Przykładem może być klasa 'Pracownik', która zawiera pola takie jak 'imię', 'nazwisko' i 'wynagrodzenie', a klasy pochodne, takie jak 'Inżynier' czy 'Księgowy', mogą dziedziczyć te same pola, dodając jedynie specyficzne właściwości dla swojej roli."
  },
  {
    "id": "inf04-677",
    "kat": "testy",
    "tresc": "Jaki rodzaj testów można scharakteryzować przedstawionym opisem?",
    "odpowiedzi": [
      "testy funkcjonalne",
      "testy jednostkowe",
      "testy wydajnościowe",
      "testy zgodności"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dokładnie o takie testy tutaj chodzi! Testy funkcjonalne skupiają się na sprawdzaniu, czy system realizuje funkcje zgodnie z wymaganiami biznesowymi i oczekiwaniami użytkownika. W tym przypadku chodzi o formularz osobowy, który ma określone zasady walidacji - na przykład obowiązkowe pola, poprawny format e-maila czy numer telefonu zgodny ze wzorcem. Sprawdza się też, czy użytkownik wyraził zgodę na przetwarzanie danych. To wszystko to typowe przypadki testów funkcjonalnych, bo nie interesuje nas tu ani wydajność systemu, ani szczegóły implementacji kodu, tylko efekt w postaci poprawnego działania funkcji z punktu widzenia użytkownika. Moim zdaniem właśnie w takich testach najłatwiej złapać błędy, które są naprawdę uciążliwe dla użytkowników końcowych. Branżowe standardy, takie jak ISTQB, podkreślają, że testy funkcjonalne badają zachowanie systemu na podstawie specyfikacji, a nie sposobu realizacji. Praktyka pokazuje, że nawet proste formularze często zawierają bzdurne błędy (np. nie sprawdza się formatu maila albo nie wymaga zgody RODO), więc takie testy są wręcz niezbędne. Dodatkowo, dobrym zwyczajem jest po takich testach „posprzątać” po sobie dane testowe, żeby nie zaśmiecać bazy - to też jest element dobrze przeprowadzonego testowania funkcjonalnego.",
    "trescHtml": "Jaki rodzaj testów można scharakteryzować przedstawionym opisem? <br><br> <table><tr><th>Nazwa</th><th>Opis</th><th>Czynności</th><th>Po teście</th></tr><tr><td>Formularz osobowy</td><td>Sprawdzenie odpowiedzi formularza na błędy użytkownika</td><td>1. czy wpisano wszystkie wymagane pola? 2. czy e-mail zawiera znak @? 3. czy nr telefonu zawiera cyfry, zgodnie ze wzorcem? 4. czy jest zgoda na przetwarzanie danych?</td><td>Usunąć z bazy danych wpisane podczas testowania osoby</td></tr></table>"
  },
  {
    "id": "inf04-678",
    "kat": "testy",
    "tresc": "Co oznacza pojęcie TDD w kontekście programowania?",
    "odpowiedzi": [
      "Test-Driven Development - praktyka pisania testów przed implementacją kodu",
      "Technical Design Document - dokumentacja techniczna projektu",
      "Type Definition Document - dokumentacja typów danych w aplikacji",
      "Task Deployment Diagram - schemat wdrażania zadań w projekcie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Test-Driven Development (TDD) to metodologia programowania, w której proces tworzenia kodu zaczyna się od pisania testów. TDD polega na cyklicznym podejściu do rozwoju oprogramowania, w którym najpierw definiujemy, jakie funkcjonalności będzie miał nasz kod, a następnie implementujemy tylko te elementy, które są niezbędne do przejścia wcześniej napisanych testów. Dzięki temu, deweloperzy mają możliwość natychmiastowego sprawdzenia poprawności swojego kodu, co sprzyja eliminacji błędów na wczesnym etapie. Przykład zastosowania TDD można zobaczyć w tworzeniu aplikacji webowych, gdzie programista pisze testy jednostkowe dla nowych funkcji, a następnie implementuje te funkcje, poprawiając kod tylko w przypadku, gdy testy nie przechodzą. Takie podejście pozwala na zwiększenie jakości oprogramowania oraz jego łatwiejszą refaktoryzację. Warto również zauważyć, że TDD jest zgodne z praktykami Agile i Continuous Integration, co pozwala na efektywniejsze zarządzanie projektem i dostosowywanie go do wymagań zmieniającego się rynku."
  },
  {
    "id": "inf04-679",
    "kat": "oop",
    "tresc": "Które stwierdzenie dotyczące interfejsu w Java jest prawdziwe?",
    "odpowiedzi": [
      "Wszystkie metody w interfejsie są domyślnie publiczne i abstrakcyjne",
      "W interfejsie można definiować implementacje metod statycznych",
      "Interfejs może zawierać pola z dostępem protected",
      "Interfejs może dziedziczyć po wielu klasach jednocześnie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Interfejsy w języku Java są fundamentalnym elementem programowania obiektowego, pozwalającym na definiowanie kontraktów, które muszą być implementowane przez klasy. Stwierdzenie, że wszystkie metody w interfejsie są domyślnie publiczne i abstrakcyjne, jest całkowicie zgodne z zasadami języka Java. Oznacza to, że nie trzeba jawnie deklarować tych modyfikatorów dostępu, ponieważ metody zdefiniowane w interfejsie są zawsze dostępne dla klas implementujących ten interfejs. To podejście promuje luźne powiązania między kodem oraz ułatwia testowanie i utrzymanie aplikacji. Przykładem praktycznym może być interfejs Comparable, który definiuje metodę compareTo. Klasy, które implementują ten interfejs, muszą dostarczyć konkretnej logiki porównywania obiektów, co pozwala na ujednolicenie sposobu, w jaki obiekty są porównywane w kolekcjach. Warto również zauważyć, że od Javy 8 interfejsy mogą zawierać metody domyślne z implementacją, ale nawet te metody są publiczne. Poprawne zrozumienie roli interfejsów jest kluczowe w projektowaniu systemów z zastosowaniem wzorców projektowych, takich jak MVC czy strategia."
  },
  {
    "id": "inf04-680",
    "kat": "sql",
    "tresc": "W jakiej fazie cyklu życia projektu informatycznego następuje integracja oraz testowanie wszystkich modułów systemu?",
    "odpowiedzi": [
      "Etap implementacji",
      "Etap planowania",
      "Faza wdrożenia",
      "Faza analizy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Faza implementacji to etap cyklu życia projektu informatycznego, w którym następuje integracja i testowanie wszystkich modułów systemu. Po zakończeniu fazy projektowania i programowania, elementy aplikacji są łączone w jeden spójny system. Integracja polega na połączeniu komponentów, co umożliwia sprawdzenie ich współpracy oraz poprawności przepływu danych. Następnie przeprowadzane są testy integracyjne i systemowe, których celem jest wykrycie błędów w interakcji między modułami. Proces ten jest niezbędny, aby zapewnić stabilność aplikacji przed wdrożeniem do środowiska produkcyjnego. Skuteczna integracja minimalizuje ryzyko awarii i zwiększa niezawodność systemu."
  },
  {
    "id": "inf04-681",
    "kat": "web",
    "tresc": "Które z wymienionych zastosowań najlepiej definiuje bibliotekę jQuery?",
    "odpowiedzi": [
      "Ułatwienie manipulacji DOM oraz obsługi zdarzeń w JavaScript",
      "Tworzenie interfejsów w programach desktopowych",
      "Budowanie aplikacji mobilnych",
      "Projektowanie struktur baz danych"
    ],
    "poprawna": 0,
    "wyjasnienie": "jQuery to popularna biblioteka JavaScript, która ułatwia manipulację DOM (Document Object Model), obsługę zdarzeń oraz wykonywanie animacji na stronach internetowych. Dzięki jQuery programiści mogą znacznie skrócić ilość kodu potrzebnego do realizacji operacji na elementach HTML. Biblioteka ta zapewnia również wygodny sposób na wykonywanie asynchronicznych żądań HTTP (AJAX), co pozwala na dynamiczne pobieranie danych z serwera bez konieczności przeładowywania całej strony. jQuery jest szeroko stosowane w projektach, które wymagają interaktywności oraz lekkich efektów wizualnych. Choć w ostatnich latach jego popularność spadła na rzecz bardziej zaawansowanych frameworków takich jak React czy Angular, jQuery nadal jest cenione za prostotę, wydajność oraz bogaty ekosystem gotowych wtyczek i rozszerzeń."
  },
  {
    "id": "inf04-682",
    "kat": "testy",
    "tresc": "Jakie narzędzie jest wykorzystywane do zgłaszania błędów w projektach IT?",
    "odpowiedzi": [
      "JIRA",
      "Git",
      "Blender",
      "Photoshop"
    ],
    "poprawna": 0,
    "wyjasnienie": "JIRA to jedno z najczęściej wykorzystywanych narzędzi do zarządzania projektami i raportowania błędów w projektach informatycznych. JIRA umożliwia śledzenie błędów, zarządzanie zadaniami oraz efektywne monitorowanie postępów prac nad projektem. Dzięki integracji z innymi narzędziami, takimi jak Confluence czy Bitbucket, JIRA stanowi kompleksowe rozwiązanie wspierające zespoły deweloperskie. Raportowanie błędów w JIRA pozwala na łatwe przypisywanie ich do odpowiednich członków zespołu, dodawanie załączników i komentarzy oraz monitorowanie statusu danego problemu, co usprawnia proces zarządzania jakością oprogramowania."
  },
  {
    "id": "inf04-683",
    "kat": "testy",
    "tresc": "Jaką rolę pełni instrukcja throw w języku C++?",
    "odpowiedzi": [
      "Zgłasza wyjątek, który można przechwycić za pomocą bloku catch",
      "Ogranicza zasięg zmiennych w bloku try",
      "Inicjuje nowy wyjątek podczas działania aplikacji",
      "Przerywa działanie programu, gdy wystąpi wyjątek"
    ],
    "poprawna": 0,
    "wyjasnienie": "Instrukcja 'throw' w C++ służy do zgłaszania wyjątków, które mogą być następnie przechwycone i obsłużone przez blok 'catch'. Mechanizm ten pozwala na przerwanie normalnego przepływu programu w przypadku wystąpienia błędu i skierowanie sterowania do odpowiedniego miejsca obsługi wyjątków. 'Throw' jest kluczowym elementem obsługi błędów i umożliwia propagowanie informacji o błędach na wyższe poziomy programu, co pozwala na ich efektywną obsługę. Używanie wyjątków poprawia czytelność kodu, umożliwiając oddzielenie logiki biznesowej od logiki obsługi błędów."
  },
  {
    "id": "inf04-684",
    "kat": "sql",
    "tresc": "Która z poniższych informacji o pojęciu obiekt jest prawdziwa?",
    "odpowiedzi": [
      "obiekt jest instancją klasy",
      "obiekt to typ złożony",
      "obiekt oraz klasa są identyczne",
      "obiekt pozwala na zdefiniowanie klasy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Prawidłowo, obiekt w programowaniu obiektowym to konkretny egzemplarz, czyli instancja klasy. Wyobraź sobie klasę jako przepis (np. instrukcja budowy samochodu), a obiekt to już gotowy samochód wyprodukowany według tej instrukcji. W praktyce, kiedy definiujesz klasę w języku takim jak Java, C++ czy Python, tworzysz pewnego rodzaju szablon opisujący, co dany obiekt będzie mógł robić (metody) i jakie będzie miał dane (pola/atrybuty). Dopiero utworzenie instancji tej klasy, czyli wywołanie np. new Car(), powoduje, że powstaje prawdziwy, działający obiekt, z którym możesz coś zrobić - na przykład ustawić mu kolor, zapalić światła czy uruchomić silnik. Z mojego doświadczenia wynika, że właśnie rozróżnienie klasy i obiektu pozwala pisać kod bardziej uniwersalny i czytelny. W dobrych praktykach, na przykład zgodnie z zasadami SOLID, klasa powinna być zrozumiała i opisująca pewien spójny koncept, zaś obiekty powstające na jej podstawie mogą zachowywać się różnie zależnie od wprowadzonych danych. To podejście jest fundamentem programowania nowoczesnych aplikacji, bo pozwala łatwo zarządzać złożonością, testować kod i rozwijać projekty. Warto też pamiętać, że instancja klasy może mieć swój własny, unikalny stan, co odróżnia ją od samej definicji klasy. Bez tworzenia obiektów klasy nie mają praktycznego zastosowania - to właśnie obiekty wykonują zadania w programie."
  },
  {
    "id": "inf04-685",
    "kat": "algo",
    "tresc": "Który rodzaj kolekcji pozwala na dostęp do elementów w porządku FIFO (First In First Out)?",
    "odpowiedzi": [
      "Kolejka",
      "Kolekcja LIFO",
      "Sekwencja",
      "Tablica"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kolejka to struktura danych, która działa na zasadzie FIFO (First In First Out), co oznacza, że element dodany jako pierwszy zostaje usunięty jako pierwszy. Kolejki są szeroko wykorzystywane w zarządzaniu zadaniami, buforowaniu danych oraz w implementacji algorytmów, takich jak BFS (przeszukiwanie wszerz). Struktura ta jest idealna do obsługi zadań w kolejności ich przybycia, co jest kluczowe w aplikacjach takich jak systemy operacyjne, sieci komputerowe i przetwarzanie danych."
  },
  {
    "id": "inf04-686",
    "kat": "oop",
    "tresc": "Jakie jest podstawowe użycie metod wirtualnych?",
    "odpowiedzi": [
      "Umożliwienie dynamicznego wiązania metod w czasie wykonania",
      "Umożliwienie wielokrotnego dziedziczenia",
      "Zapewnienie, że metoda działa wyłącznie na danych statycznych",
      "Umożliwienie korzystania z metod bezpośrednio z klasy bazowej"
    ],
    "poprawna": 0,
    "wyjasnienie": "Metody wirtualne umożliwiają dynamiczne wiązanie metod w czasie wykonywania programu (ang. runtime). Oznacza to, że wywołanie metody zależy od rzeczywistego typu obiektu, a nie od typu wskaźnika lub referencji, za pomocą której został on wywołany. Mechanizm ten pozwala na implementację polimorfizmu, który jest jednym z kluczowych filarów programowania obiektowego. Dzięki metodom wirtualnym można uzyskać elastyczność i rozszerzalność kodu, umożliwiając klasom pochodnym dostarczanie własnych wersji metod zdefiniowanych w klasie bazowej. To prowadzi do bardziej zorganizowanego i skalowalnego kodu, ponieważ nowe funkcjonalności można dodawać, rozszerzając istniejące klasy, zamiast modyfikować kod bazowy."
  },
  {
    "id": "inf04-687",
    "kat": "sprzet",
    "tresc": "Który z wymienionych elementów interfejsu użytkownika jest charakterystyczny dla aplikacji działającej na komputerze?",
    "odpowiedzi": [
      "Przycisk (Button)",
      "Strona HTML",
      "Routing",
      "API REST"
    ],
    "poprawna": 0,
    "wyjasnienie": "Przycisk, czyli ten mały element, co go klikamy w aplikacjach, to naprawdę ważna część interfejsu. Używamy go, żeby coś zainicjować, na przykład zapisać dane czy wywołać jakąś funkcję. Fajnie, że można go dowolnie ustawiać - zmieniać wygląd, rozmiar, a nawet to, jak się zachowuje. Dzięki temu pasuje do każdej aplikacji. W dzisiejszych programach, jak WPF, te przyciski mogą mieć różne kolorowe ikony albo nawet animacje, co sprawia, że aplikacja wygląda super. Generalnie, bez przycisków użytkownik by się w aplikacji nie połapał, bo to dzięki nim możemy nawigować, zatwierdzać formularze czy otwierać nowe okna dialogowe."
  },
  {
    "id": "inf04-688",
    "kat": "cpp",
    "tresc": "Jaką wartość zwróci poniższa funkcja dla argumentu n = 5?",
    "odpowiedzi": [
      "120",
      "5",
      "24",
      "60"
    ],
    "poprawna": 0,
    "wyjasnienie": "Funkcja silnia wywołuje się rekurencyjnie, mnożąc n przez wynik obliczony dla n-1 aż do osiągnięcia przypadku bazowego, więc dla n równego 5 wynik to iloczyn 5*4*3*2*1, czyli 120.",
    "trescHtml": "Jaką wartość zwróci poniższa funkcja dla argumentu n = 5?<br><br><pre>function silnia(n) {\n  if (n &lt;= 1) return 1;\n  return n * silnia(n - 1);\n}</pre>"
  },
  {
    "id": "inf04-689",
    "kat": "cpp",
    "tresc": "Jaki jest podstawowy okres ochrony autorskich praw majątkowych w krajach Unii Europejskiej?",
    "odpowiedzi": [
      "70 lat od zgonu autora",
      "75 lat od daty powstania utworu",
      "Bezterminowo",
      "50 lat od chwili pierwszej publikacji utworu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Podstawowy czas trwania autorskich praw majątkowych w Unii Europejskiej wynosi 70 lat od śmierci autora. Oznacza to, że przez ten okres twórca lub jego spadkobiercy mają wyłączne prawo do korzystania z utworu i czerpania z niego korzyści finansowych. Po upływie tego czasu dzieło przechodzi do domeny publicznej i może być swobodnie wykorzystywane przez każdego, bez konieczności uzyskania zgody. Długość ochrony praw autorskich została ujednolicona w ramach przepisów UE, aby zagwarantować spójność w całej wspólnocie i wspierać ochronę kultury oraz dziedzictwa narodowego."
  },
  {
    "id": "inf04-690",
    "kat": "web",
    "tresc": "Kod w bibliotece React.js oraz w frameworku Angular, który został zaprezentowany, ma na celu wyświetlenie",
    "odpowiedzi": [
      "liczby kliknięć przycisku",
      "wyłącznie przycisku oraz obsłużenie zdarzenia click, które ono generuje",
      "tylko napisu BTN_1",
      "wartości 0 po naciśnięciu przycisku"
    ],
    "poprawna": 0,
    "wyjasnienie": "Ten kod, zarówno w React.js jak i w Angularze, jest klasycznym przykładem prostego licznika. To, co tu się dzieje, to tak naprawdę zliczanie kliknięć użytkownika w przycisk. Za każdym razem, gdy naciśniesz BTN_1, zmienna (zm1) jest inkrementowana - czyli po prostu zwiększana o jeden. W React za to odpowiada metoda setState, która zmienia stan komponentu - dzięki temu interfejs od razu aktualizuje się bez przeładowywania strony. W Angularze natomiast działa to przez tzw. dwukierunkową komunikację z template’em i automatyczną detekcję zmian - metoda onBtnCilcked w komponencie modyfikuje zmienną, a framework sam aktualizuje widok. Z mojego doświadczenia, takie podejście do zarządzania stanem to podstawa w nowoczesnych aplikacjach, szczególnie jeśli chodzi o responsywność i natychmiastową reakcję na akcje użytkownika. Liczniki są zresztą jednym z pierwszych przykładów, jakie się pisze ćwicząc frameworki frontendowe, bo świetnie pokazują, jak działa przepływ danych i odświeżanie elementów UI. Warto dodać, że trzymanie licznika kliknięć w stanie komponentu (a nie np. jako zmienną globalną) jest zgodne z dobrymi praktykami - bo ogranicza zakres danych i ułatwia zarządzanie większymi aplikacjami. Takie wzorce potem można z powodzeniem przenieść do trudniejszych projektów, na przykład liczników, koszyków, liczby zamówień czy nawet zaawansowanych dashboardów. W praktyce ten mechanizm inkrementowania wartości po kliknięciu użytkownika jest jednym z najczęściej używanych w interaktywnych aplikacjach internetowych.",
    "trescHtml": "Kod w bibliotece React.js oraz w frameworku Angular, który został zaprezentowany, ma na celu wyświetlenie <table><tr><td colspan=\"2\">Fragment kodu React.js:</td></tr><tr><td colspan=\"2\">state = {    zm1: 0   };\nhanleEv = () =&gt; {\n    this.setState({zm1: this.state.zm1 + 1});\n}\nrender() {\n    return (&lt;div&gt;\n        &lt;span&gt;{this.state.zm1}&lt;/span&gt;\n        &lt;button onClick={this.handleEv}&gt;BTN_1&lt;/button&gt;\n    &lt;/div&gt;);\n}</td></tr><tr><td colspan=\"2\">Fragment kodu Angular:</td></tr><tr><td colspan=\"2\">@Component({\n    selector: &#x27;sel1&#x27;,\n    template: `&lt;span&gt;{{ zm1 }}&lt;/span&gt;\n              &lt;button (click)=&quot;onBtnCilcked()&quot;&gt;BTN_1&lt;/button&gt;`\n})\nexport class Licznik1Component {\n    zm1 = 0;\n    onBtnCilcked() { this.zm1++; }\n}</td></tr></table>"
  },
  {
    "id": "inf04-691",
    "kat": "bhp",
    "tresc": "Jakie środki ochrony zbiorowej najlepiej chronią kręgosłup w warunkach pracy biurowej?",
    "odpowiedzi": [
      "Korzystanie z regulowanych krzeseł i biurek",
      "Ograniczenie hałasu w pomieszczeniu",
      "Regulowanie poziomu oświetlenia w biurze",
      "Umieszczanie monitorów na wysokości oczu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Używanie regulowanych foteli i biurek to jeden z najlepszych sposobów na zapobieganie problemom z kręgosłupem w pracy biurowej. Ergonomiczne fotele pozwalają na dostosowanie wysokości siedziska, podparcia lędźwiowego oraz kąta nachylenia oparcia, co zapewnia optymalne wsparcie dla kręgosłupa i zmniejsza ryzyko bólu pleców. Regulowane biurka umożliwiają zmianę pozycji pracy - z siedzącej na stojącą - co redukuje obciążenie kręgosłupa i poprawia krążenie krwi. Ergonomia stanowiska pracy to kluczowy element profilaktyki zdrowotnej, który minimalizuje ryzyko dolegliwości związanych z długotrwałą pracą w jednej pozycji."
  },
  {
    "id": "inf04-692",
    "kat": "sprzet",
    "tresc": "Którą funkcję w C++ można zastosować do dynamicznego przydzielania pamięci dla tablicy?",
    "odpowiedzi": [
      "malloc()",
      "sizeof()",
      "free()",
      "delete[]"
    ],
    "poprawna": 0,
    "wyjasnienie": "Funkcja 'malloc()' w języku C i C++ służy do dynamicznego alokowania pamięci dla tablic i innych struktur danych. Jest to kluczowa funkcja pozwalająca na przydzielenie określonej ilości bajtów w czasie wykonywania programu, co zwiększa elastyczność zarządzania pamięcią. Używając 'malloc()', programista może utworzyć tablicę o zmiennym rozmiarze, który nie musi być znany w czasie kompilacji. Dynamiczne alokowanie pamięci jest powszechnie stosowane w aplikacjach wymagających dużych ilości danych lub wtedy, gdy konieczne jest efektywne wykorzystanie zasobów systemowych."
  },
  {
    "id": "inf04-693",
    "kat": "web",
    "tresc": "W przypadku przedstawionych kodów źródłowych, które są funkcjonalnie równoważne, wartość, która zostanie zapisana w zmiennej b po wykonaniu operacji, to",
    "odpowiedzi": [
      "5",
      "6",
      "596",
      "5.96"
    ],
    "poprawna": 0,
    "wyjasnienie": "W tym zadaniu mamy do czynienia z fajnym przykładem konwersji liczby 5.96 na liczbę całkowitą w różnych językach, takich jak Python czy C++. Kiedy robimy rzutowanie, to po prostu odcinamy część ułamkową, co daje nam 5 w zmiennej b. To jest trochę klasyczne rzutowanie albo konwersja typu, gdzie w większości języków po prostu się to robi. Ciekawostką jest, że w Pythonie działa to przez funkcję int(), która zawsze zaokrągla w dół. A w C++ czy Javie używasz po prostu (int) i efekt jest ten sam. Warto też zwrócić uwagę, że przy liczbach ujemnych rzutowanie działa inaczej, bo zawsze zmierza w stronę zera. Z doświadczenia wiem, że warto być świadomym użycia takich konwersji, bo w niektórych przypadkach, jak operacje finansowe, nawet małe różnice mogą się okazać bardzo istotne.",
    "trescHtml": "W przypadku przedstawionych kodów źródłowych, które są funkcjonalnie równoważne, wartość, która zostanie zapisana w zmiennej b po wykonaniu operacji, to <br><br> <table><tr><th>Python:</th><th>C++ / C# / Java:</th></tr><tr><td>x = 5.96; b = int(x);</td><td>double x = 5.96; int b = (int)x;</td></tr></table>"
  },
  {
    "id": "inf04-694",
    "kat": "oop",
    "tresc": "W języku C# szablon List umożliwia korzystanie z listy. Z definicji obiektu kolekcji wynika, że jego elementami mogą być: List<int>wykaz =new List<int>();",
    "odpowiedzi": [
      "liczby całkowite",
      "liczby rzeczywiste",
      "elementy typu List",
      "elementy o nieokreślonym typie"
    ],
    "poprawna": 0,
    "wyjasnienie": "Podobnie jak w innych deklaracjach List<int>, parametr typu int określa, że lista może przechowywać wyłącznie liczby całkowite."
  },
  {
    "id": "inf04-695",
    "kat": "algo",
    "tresc": "Jednym z elementów, które mają zostać zaimplementowane w aplikacji, jest możliwość cofnięcia ostatnich działań do 20 operacji wstecz (undo). Struktura danych, która jest odpowiednia do tego celu i pozwala na dostęp tylko do ostatnio dodanego elementu, to:",
    "odpowiedzi": [
      "stos",
      "kolejka",
      "tablica",
      "drzewo"
    ],
    "poprawna": 0,
    "wyjasnienie": "Stos to struktura danych, która działa na zasadzie LIFO (Last In, First Out), co oznacza, że ostatni dodany element jest pierwszym, który zostaje usunięty. Ta cecha sprawia, że stos jest idealnym rozwiązaniem dla funkcjonalności cofania operacji, ponieważ pozwala na skuteczne zarządzanie historią działań użytkownika. W przypadku aplikacji, która wymaga cofania ostatnich 20 operacji, stos może przechowywać te operacje, dodając nowe elementy na szczyt, a następnie usuwając je z tej samej pozycji. Przykładem zastosowania stosu w praktyce może być edytor tekstu, w którym użytkownik może cofać swoje ostatnie zmiany. Gdy użytkownik wykonuje operację, taka jak dodanie lub usunięcie tekstu, ta operacja jest umieszczana na stosie. Jeśli użytkownik wybiera opcję cofnięcia, ostatnia operacja jest usuwana z góry stosu, co przywraca wcześniejszy stan dokumentu. Warto również zauważyć, że wiele języków programowania oferuje wbudowane klasy lub biblioteki do zarządzania stosami, co ułatwia jego implementację. Stos jest nie tylko efektywny w kontekście czasowym, ale także pamięciowym, co czyni go doskonałym wyborem dla tego typu aplikacji."
  },
  {
    "id": "inf04-696",
    "kat": "web",
    "tresc": "Zapisany fragment w Pythonie ilustruje:",
    "odpowiedzi": [
      "tablicę asocjacyjną (słownik)",
      "kolejkę (LIFO)",
      "stos",
      "strukturę danych"
    ],
    "poprawna": 0,
    "wyjasnienie": "W tym pytaniu chodziło o rozpoznanie tablicy asocjacyjnej (czyli słownika) w języku Python. Taka struktura danych pozwala bardzo szybko przypisywać wartości do kluczy i potem je równie sprawnie odnajdywać, co jest superpraktyczne w codziennych zadaniach programistycznych. Taki słownik, jak w przykładzie, gdzie symbole pierwiastków są kluczami, a ich polskie nazwy wartościami, pokazuje typowe zastosowanie tej struktury do przechowywania powiązanych danych bez konieczności przeszukiwania całej listy po kolei. Moim zdaniem słowniki to w ogóle jeden z najwygodniejszych wynalazków Pythona - nie musisz się martwić o kolejność, wystarczy znać klucz i już masz wartość. W branży wykorzystuje się słowniki na potęgę: do mapowania konfiguracji, przechowywania danych z plików JSON, czy nawet jako szybki cache. Warto dodać, że słowniki w Pythonie od wersji 3.7 zachowują kolejność dodania elementów, co czasem pomaga w czytelności kodu, chociaż to raczej miły „bonus” niż must-have. W kontekście dobrych praktyk zawodowych zawsze pilnuję, żeby klucze były niezmiennikami (np. stringi czy liczby), bo tego wymaga Python, a wartości mogą być dowolne. Jeżeli ktoś planuje automatyzować jakieś procesy lub pracować z danymi, bez słowników się nie obejdzie. To trochę taki niepozorny, a bardzo potężny „narzędzie” w arsenale każdego programisty.",
    "trescHtml": "Zapisany fragment w Pythonie ilustruje: <pre>pierwiastki = {&quot;N&quot;:&quot;Azot&quot;,&quot;O&quot;:&quot;Tlen&quot;,&quot;P&quot;:&quot;Fosfor&quot;,&quot;Si&quot;:&quot;Siarka&quot;}</pre>"
  },
  {
    "id": "inf04-697",
    "kat": "web",
    "tresc": "Programista może wykorzystać framework Angular do realizacji aplikacji",
    "odpowiedzi": [
      "typu front-end",
      "mobilnej",
      "desktopowej",
      "typu back-end"
    ],
    "poprawna": 0,
    "wyjasnienie": "Angular to naprawdę fajny framework, stworzony przez Google, który głównie skupia się na tworzeniu aplikacji webowych po stronie klienta, czyli na front-endzie. Umożliwia programistom tworzenie dynamicznych i interaktywnych interfejsów użytkownika. Dzięki tej modularnej budowie, można łatwo zarządzać różnymi częściami aplikacji, co jest super przydatne. Z własnego doświadczenia mogę powiedzieć, że Angular świetnie nadaje się do aplikacji jednoekranowych (SPA), bo pozwala na ładowanie danych asynchronicznie. Przykładem może być aplikacja do zarządzania projektami, gdzie użytkownik może dodawać, edytować i usuwać zadania bez przeładowywania strony. Angular integruje się też z RxJS, co sprawia, że zarządzanie zdarzeniami i strumieniami danych staje się efektywniejsze. Warto również dodać, że Angular CLI pozwala szybko generować komponenty i inne elementy aplikacji, co przyspiesza cały proces tworzenia i pomaga utrzymać spójność projektu."
  },
  {
    "id": "inf04-698",
    "kat": "cpp",
    "tresc": "Zawarty w ramce opis licencji sugeruje, że mamy do czynienia z licencją",
    "odpowiedzi": [
      "Open Source",
      "Freeware",
      "Shareware",
      "OEM"
    ],
    "poprawna": 0,
    "wyjasnienie": "Opis podany w pytaniu idealnie pasuje do koncepcji licencji Open Source. W praktyce oznacza to, że każdy użytkownik ma nie tylko prawo korzystać z oprogramowania za darmo, ale także może pobierać kod źródłowy, analizować go, modyfikować, ulepszać i nawet udostępniać dalej własne warianty. To daje ogromne możliwości rozwoju - nie tylko dla pojedynczych programistów, lecz przede wszystkim dla całych społeczności, które budują narzędzia i rozwiązania dużo szybciej niż zamknięte firmy. Przykłady? Linux, GIMP, LibreOffice, czy nawet przeglądarka Firefox. Moim zdaniem, to jest wręcz fundament nowoczesnego IT - wiele firm (nawet tych największych, typu Google czy Microsoft) opiera się dziś na rozwiązaniach Open Source, bo to daje elastyczność, bezpieczeństwo i transparentność. Branżowe standardy, np. licencja GNU GPL lub MIT, jasno określają zasady współdzielenia i ochrony praw autorskich. Dobra praktyka to zawsze sprawdzić warunki licencji przed wdrożeniem projektu w firmie albo szkole. Fajnie jest też pamiętać, że Open Source to nie tylko darmowość, ale przede wszystkim filozofia dzielenia się wiedzą, co w informatyce często prowadzi do innowacji i lepszej jakości kodu.",
    "trescHtml": "Zawarty w ramce opis licencji sugeruje, że mamy do czynienia z licencją <br><br> <table><tr><td>Rodzaj licencji, który zapewnia otwarty dostęp do oprogramowania dla wszystkich użytkowników programu, którego dotyczy: prawo do darmowego użytkowania, kopiowania, rozpowszechniania oraz tworzenia modyfikacji, ulepszania i rozbudowania.</td></tr></table>"
  },
  {
    "id": "inf04-699",
    "kat": "mobile",
    "tresc": "Jaki jest podstawowy cel przystosowania aplikacji do publikacji w sklepie mobilnym?",
    "odpowiedzi": [
      "Dostosowanie aplikacji do wymogów platformy oraz regulacji sklepu",
      "Zmniejszenie rozmiaru aplikacji poniżej 10 MB",
      "Zapewnienie, że aplikacja działa jedynie w trybie offline",
      "Dostosowanie kodu aplikacji w celu zwiększenia jej wydajności"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dostosowanie aplikacji do wymagań platformy i przepisów sklepu mobilnego (np. Google Play lub App Store) to kluczowy krok w procesie publikacji aplikacji. Sklepy mobilne wymagają, aby aplikacje spełniały określone standardy dotyczące bezpieczeństwa, dostępności, wydajności oraz zgodności z wytycznymi interfejsu użytkownika. Proces ten obejmuje testowanie aplikacji pod kątem stabilności, optymalizację grafik i ikon, a także dostosowanie opisów i metadanych aplikacji, co zwiększa jej widoczność i atrakcyjność dla użytkowników. Przestrzeganie wytycznych App Store lub Google Play jest niezbędne, aby aplikacja mogła zostać zatwierdzona i udostępniona do pobrania."
  },
  {
    "id": "inf04-700",
    "kat": "testy",
    "tresc": "Jakie narzędzie jest używane do automatyzacji testów interfejsu użytkownika aplikacji webowych?",
    "odpowiedzi": [
      "Selenium",
      "Slack",
      "JIRA",
      "Trello"
    ],
    "poprawna": 0,
    "wyjasnienie": "Selenium to jedno z najpopularniejszych narzędzi do automatyzacji testów interfejsu użytkownika aplikacji webowych. Jest to otwartoźródłowe oprogramowanie, które umożliwia tworzenie skryptów testowych w różnych językach programowania, takich jak Java, C#, Python czy Ruby. Dzięki Selenium testerzy mogą symulować interakcje użytkownika z przeglądarką, takie jak klikanie przycisków, wypełnianie formularzy czy nawigacja po stronach. Co ważne, Selenium jest kompatybilne z wieloma przeglądarkami, w tym Chrome, Firefox i Safari, co pozwala na testowanie aplikacji w różnych środowiskach. Jest to narzędzie szeroko stosowane w branży IT, zwłaszcza w ramach podejścia ciągłej integracji i dostarczania (CI/CD), gdzie automatyzacja testów jest kluczowym elementem zapewniającym szybkie i niezawodne dostarczanie oprogramowania. Dodatkowo, Selenium WebDriver, jako część tej rodziny narzędzi, umożliwia bezpośrednią komunikację z przeglądarką, co zwiększa jego efektywność i precyzję w porównaniu do starszych wersji Selenium."
  },
  {
    "id": "inf04-701",
    "kat": "cpp",
    "tresc": "Która z operacji logicznych zwróci wartość \"true\", gdy obie zmienne są sobie równe?",
    "odpowiedzi": [
      "x == y",
      "x != y",
      "x || y",
      "x && y"
    ],
    "poprawna": 0,
    "wyjasnienie": "Operator `==` w języku C++ i wielu innych językach programowania (np. Python, Java, JavaScript) służy do porównywania dwóch wartości. Zwraca `true`, jeśli obie wartości są sobie równe, oraz `false`, jeśli są różne. Przykład: `if (x == y)` sprawdza, czy zmienna `x` jest równa zmiennej `y`. Operator ten jest kluczowy w instrukcjach warunkowych oraz pętlach, gdzie konieczne jest porównywanie wartości w celu podejmowania decyzji na podstawie wyniku tego porównania."
  },
  {
    "id": "inf04-702",
    "kat": "testy",
    "tresc": "Jakie są cechy testów interfejsu?",
    "odpowiedzi": [
      "Sprawdzają prawidłowość pracy elementów graficznych oraz interakcji użytkownika z aplikacją",
      "Weryfikują zgodność aplikacji z przepisami prawnymi",
      "Analizują wydajność aplikacji w czasie rzeczywistym",
      "Ulepszają kod aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Testy interfejsu, znane też jako testy GUI (Graphical User Interface), są niesamowicie istotne w codziennej pracy programisty, zwłaszcza jeśli chodzi o aplikacje z graficznym interfejsem użytkownika. Ich głównym celem jest sprawdzanie, czy wszystkie elementy graficzne, takie jak przyciski, pola tekstowe czy menu działają zgodnie z założeniami oraz czy użytkownik może wchodzić z nimi w interakcję w przewidywany sposób. W praktyce zdarza się, że najwięcej błędów wychodzi właśnie na tym etapie - na przykład, kliknięcie w przycisk nie wywołuje żadnej akcji, albo okna dialogowe są nieczytelne. Moim zdaniem regularne wykonywanie takich testów (często automatycznych przy użyciu narzędzi typu Selenium, Cypress czy Playwright) pozwala wykrywać drobne usterki zanim trafią do rąk klienta, co jest zgodne z dobrymi praktykami Continuous Integration. Często też testy te są weryfikowane pod kątem responsywności, dostępności (WCAG) czy kompatybilności z różnymi przeglądarkami. Z mojego doświadczenia to właśnie testy interfejsu najbardziej pomagają w budowaniu pozytywnych doświadczeń użytkowników, bo pomagają wychwycić nieintuicyjne zachowania aplikacji, które ciężko zauważyć samym kodem. Warto więc o nich pamiętać, bo nawet najlepsza logika aplikacji nie obroni się, gdy UI nie działa poprawnie."
  },
  {
    "id": "inf04-703",
    "kat": "bhp",
    "tresc": "Które z wymienionych praw autorskich nie wygasa po pewnym czasie?",
    "odpowiedzi": [
      "Autorskie prawa osobiste",
      "Prawa pokrewne",
      "Autorskie prawa majątkowe",
      "Licencje wolnego oprogramowania"
    ],
    "poprawna": 0,
    "wyjasnienie": "Autorskie prawa osobiste to rodzaj praw autorskich, które nie wygasają po upływie określonego czasu i są bezterminowe. Obejmują one prawo do autorstwa, oznaczania dzieła swoim nazwiskiem oraz sprzeciwiania się wszelkim zmianom, które mogłyby naruszać reputację twórcy. Prawa osobiste są niezbywalne, co oznacza, że nie można ich przenieść na inną osobę ani sprzedać. Nawet po śmierci twórcy, prawo do ochrony integralności jego dzieła jest respektowane. W praktyce oznacza to, że choć prawa majątkowe mogą wygasnąć (np. po 70 latach od śmierci autora), prawo do bycia uznanym za twórcę trwa wiecznie."
  },
  {
    "id": "inf04-704",
    "kat": "testy",
    "tresc": "Jakie narzędzie umożliwia testowanie API w aplikacjach internetowych?",
    "odpowiedzi": [
      "Postman",
      "Microsoft Excel",
      "Node.js",
      "Blender"
    ],
    "poprawna": 0,
    "wyjasnienie": "Postman to jedno z najczęściej wykorzystywanych narzędzi do testowania API aplikacji webowych. Umożliwia wysyłanie żądań HTTP, testowanie endpointów oraz monitorowanie odpowiedzi serwera. Dzięki Postmanowi programiści mogą w łatwy sposób analizować dane przesyłane między frontendem a backendem, co jest kluczowe w trakcie budowania nowoczesnych aplikacji opartych na architekturze REST lub GraphQL. Narzędzie oferuje możliwość automatyzacji testów, co przyspiesza proces wykrywania błędów i zwiększa jakość dostarczanych aplikacji. Postman pozwala także na tworzenie skryptów pre-request i testowych, umożliwiając weryfikację poprawności danych oraz sprawdzanie integralności aplikacji na różnych etapach jej rozwoju."
  },
  {
    "id": "inf04-705",
    "kat": "oop",
    "tresc": "Które z wymienionych pól klasy można zainicjalizować przed stworzeniem obiektu?",
    "odpowiedzi": [
      "Static pole",
      "Publiczne pole",
      "Chronione pole",
      "Prywatne pole"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pole statyczne można zainicjować przed utworzeniem obiektu klasy, ponieważ należy ono do samej klasy, a nie do jej instancji. Statyczne pola są inicjalizowane tylko raz, w momencie pierwszego użycia klasy lub jej statycznych metod. Dzięki temu można przechowywać dane wspólne dla wszystkich obiektów danej klasy, co jest kluczowe w optymalizacji pamięci i kodu. Przykładem może być licznik instancji klasy, który zwiększa swoją wartość za każdym razem, gdy tworzony jest nowy obiekt."
  },
  {
    "id": "inf04-706",
    "kat": "cpp",
    "tresc": "W programie stworzonym w języku C++ trzeba zadeklarować zmienną, która będzie przechowywać wartość rzeczywistą. Jakiego typu powinna być ta zmienna?",
    "odpowiedzi": [
      "double",
      "int",
      "numeric",
      "number"
    ],
    "poprawna": 0,
    "wyjasnienie": "W języku C++ typ double jest przeznaczony do przechowywania liczb rzeczywistych, czyli takich, które mają część ułamkową. Jest to standardowy wybór w sytuacjach, gdy zależy nam na precyzji przy obliczeniach z użyciem liczb zmiennoprzecinkowych. Takie zmienne bardzo często spotyka się w programowaniu symulacji fizycznych, obliczeniach matematycznych czy przetwarzaniu sygnału - właściwie wszędzie tam, gdzie liczby całkowite po prostu nie wystarczają. Moim zdaniem, wybór double jest najbardziej praktyczny, bo oferuje kompromis między szerokim zakresem wartości a precyzją, czego nie zagwarantuje typ float (który jest mniej precyzyjny). Warto pamiętać, że double to typ określony przez standard języka C++ (IEEE 754), co gwarantuje jego przenośność między różnymi systemami i kompilatorami. Uważam, że dobrze znać też różnicę między double a float - w praktyce double przechowuje liczby z dokładnością do około 15 cyfr znaczących i zakresie od 10^-308 do 10^308. Często programiści korzystają z double domyślnie, żeby mieć spokój z precyzją, nawet jeśli float byłby wystarczający. Z mojego doświadczenia podpowiem, że deklarując double liczysz się z większym zużyciem pamięci niż przy float, ale za to rzadziej napotkasz błędy zaokrągleń. W każdym razie - jeśli chodzi o zmienne rzeczywiste w C++, double to najbezpieczniejszy wybór."
  },
  {
    "id": "inf04-707",
    "kat": "web",
    "tresc": "Co to jest API w kontekście programowania?",
    "odpowiedzi": [
      "Interfejs programistyczny aplikacji, który definiuje sposób komunikacji między różnymi komponentami oprogramowania",
      "Metoda kompresji danych w aplikacjach webowych",
      "System zarządzania relacyjnymi bazami danych",
      "Narzędzie do testowania interfejsu użytkownika aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "API, czyli Interfejs Programistyczny Aplikacji, to zestaw reguł i protokołów, które umożliwiają różnym komponentom oprogramowania komunikację ze sobą. W praktyce API działa jako most między różnymi systemami, pozwalając na wymianę danych oraz funkcji. Na przykład, API może być wykorzystywane do integracji z zewnętrznymi serwisami, takimi jak systemy płatności, co pozwala na łatwe wdrożenie funkcji zakupów online w aplikacji. Stosowanie API zgodnie z zasadami RESTful czy GraphQL jest powszechną praktyką, ponieważ ułatwia rozwój i utrzymanie aplikacji, umożliwiając tworzenie skalowalnych rozwiązań. Co więcej, dobrze zdefiniowane API zwiększa bezpieczeństwo aplikacji, ograniczając bezpośredni dostęp do wewnętrznych mechanizmów oraz danych. Firmy często tworzą dokumentację API, aby programiści mogli szybko zrozumieć, jak z niego korzystać, co jest zgodne z zasadami dobrych praktyk w branży programistycznej."
  },
  {
    "id": "inf04-708",
    "kat": "cpp",
    "tresc": "Jaką nazwę kontrolki powinno się umieścić w początkowej linii kodu, w miejscu <???, aby została ona wyświetlona w podany sposób?",
    "odpowiedzi": [
      "Switch",
      "SeekBar",
      "RatinoBar",
      "Spinner"
    ],
    "poprawna": 0,
    "wyjasnienie": "Switch to kontrolka używana w Androidzie do stworzenia elementu interfejsu użytkownika, który pozwala użytkownikowi przełączać się między dwoma stanami. Domyślnie stany te są identyfikowane jako włączone i wyłączone, co jest szczególnie przydatne w przypadku funkcji wymagających prostego wyboru binarnego, jak na przykład włączanie lub wyłączanie ustawień. Kod XML użyty w pytaniu zawiera atrybuty android:textOff i android:textOn, które są typowe dla klasy Switch i pozwalają zdefiniować tekst, jaki ma być wyświetlany w stanie wyłączonym i włączonym. W praktyce Switch jest często stosowany w aplikacjach mobilnych do kontroli ustawień użytkownika, co pozwala na łatwą i intuicyjną obsługę. Dobrymi praktykami jest używanie Switch w kontekście jednoznacznego wyboru, aby nie wprowadzać użytkownika w błąd. Warto również zadbać o dostępność i odpowiednie etykietowanie kontrolki, co zapewnia jej zrozumiałość dla wszystkich użytkowników.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53876.jpg"
    }
  },
  {
    "id": "inf04-709",
    "kat": "algo",
    "tresc": "Jakie jest kluczowe działanie przy opracowywaniu zbiorów danych do rozwiązania problemu programistycznego?",
    "odpowiedzi": [
      "Wybór odpowiednich struktur danych",
      "Weryfikacja zbiorów danych przed ich zastosowaniem",
      "Zmiana języka programowania na bardziej wydajny",
      "Realizacja algorytmu sortującego"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybór właściwych struktur danych to mega ważny krok, kiedy projektujesz swoje zestawy danych. To, jaką strukturę wybierzesz, ma ogromny wpływ na to, jak szybko i efektywnie będą działać algorytmy. Każda struktura ma swoje plusy i minusy - na przykład listy pozwalają na elastyczne zarządzanie elementami, stosy i kolejki trzymają dane w określonej kolejności, a drzewa czy grafy są już do bardziej skomplikowanych problemów. Dobrze dobrane struktury mogą znacznie przyspieszyć działanie programu i zmniejszyć zużycie zasobów. Moim zdaniem, jeśli chcesz projektować efektywne algorytmy, musisz naprawdę dobrze rozumieć, jak różne struktury działają i umieć je dopasować do problemu, który chcesz rozwiązać."
  },
  {
    "id": "inf04-710",
    "kat": "testy",
    "tresc": "Co to jest lazy loading w kontekście aplikacji webowych?",
    "odpowiedzi": [
      "Strategia optymalizacji, która opóźnia ładowanie zasobów do momentu, gdy są faktycznie potrzebne",
      "Technika przechowywania danych w pamięci podręcznej przeglądarki",
      "Metoda kompresji obrazów na stronach internetowych",
      "Narzędzie do testowania wydajności ładowania strony"
    ],
    "poprawna": 0,
    "wyjasnienie": "Lazy loading to technika optymalizacji wydajności, która polega na opóźnieniu ładowania zasobów, takich jak obrazy, filmy czy skrypty, do momentu, gdy są one rzeczywiście potrzebne. Dzięki temu zwiększa się szybkość ładowania strony, co jest szczególnie ważne w kontekście doświadczeń użytkowników i SEO. Przykładem zastosowania lazy loading może być strona z długą listą produktów, gdzie obrazy dla produktów znajdujących się poza ekranem są ładowane dopiero, gdy użytkownik przewinie stronę w dół. Praktyka ta nie tylko poprawia czas reakcji strony, lecz także redukuje zużycie pasma, co jest korzystne dla użytkowników na urządzeniach mobilnych. Stosując lazy loading, warto pamiętać o dobrych praktykach, takich jak użycie odpowiednich bibliotek JavaScript, które wspierają tę technikę, oraz zapewnienie odpowiednich fallbacków dla starszych przeglądarek. Wprowadzenie lazy loading jest zgodne z zaleceniami optymalizacji wydajności publikowanymi przez Google, które podkreślają znaczenie ładowania tylko niezbędnych zasobów i poprawę UX."
  },
  {
    "id": "inf04-711",
    "kat": "cpp",
    "tresc": "Która z właściwości przycisków typu Radio-button opisanych w przedstawionym fragmencie dokumentacji jest poprawna?",
    "odpowiedzi": [
      "Właściwość labelPosition może przyjmować jedną z dwóch opcji",
      "Wartość właściwości value grupy radio przechowuje tekst etykiety dla każdego radio-button",
      "Etykieta (label) może być umieszczona wyłącznie po przycisku radio-button",
      "Przyciski radio-button są organizowane w elemencie o nazwie <radio-group>"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zgodnie z dokumentacją właściwość labelPosition kontrolki radio-button przyjmuje jedną z dwóch wartości, before albo after, określając położenie etykiety względem przycisku.",
    "trescHtml": "Która z właściwości przycisków typu Radio-button opisanych w przedstawionym fragmencie dokumentacji jest poprawna? <br><br> <table><tr><td>Radio-button label ... The label can be positioned before or after the radio-button by setting the labelPosition property to &#x27;before&#x27; or &#x27;after&#x27;. Radio groups Radio-buttons should typically be placed inside of an &lt;mat-radio-group&gt; unless the DOM structure would make that impossible ... The radio-group has a value property that reflects the currently selected radio-button inside of the group. Źródło: https://material.angular.io/components/radio/overview</td></tr></table>"
  },
  {
    "id": "inf04-712",
    "kat": "web",
    "tresc": "Co to jest JWT (JSON Web Token)?",
    "odpowiedzi": [
      "Kompaktowy format do bezpiecznego przekazywania informacji między stronami jako obiekt JSON",
      "Protokół do przesyłania danych JSON przez sieć",
      "Format zapisu danych w bazach NoSQL",
      "Biblioteka JavaScript do manipulacji danymi JSON"
    ],
    "poprawna": 0,
    "wyjasnienie": "JWT to zwarty format tokenu zapisanego jako obiekt JSON, stosowany do bezpiecznego przesyłania informacji pomiędzy dwiema stronami, na przykład klientem a serwerem."
  },
  {
    "id": "inf04-713",
    "kat": "algo",
    "tresc": "Które z wymienionych narzędzi nie znajduje zastosowania w tworzeniu aplikacji desktopowych?",
    "odpowiedzi": [
      "Przeglądarka internetowa",
      "Debugger",
      "Kompilator",
      "Edytor graficzny"
    ],
    "poprawna": 0,
    "wyjasnienie": "Przeglądarka internetowa nie jest narzędziem wykorzystywanym bezpośrednio w procesie tworzenia aplikacji desktopowych. Chociaż może służyć do przeszukiwania dokumentacji lub testowania aplikacji webowych, jej funkcjonalność nie wspiera bezpośredniego tworzenia aplikacji desktopowych. W tworzeniu aplikacji desktopowych kluczowe są narzędzia takie jak kompilatory, debugery i edytory kodu. Kompilatory przekształcają kod źródłowy na kod wykonywalny, debugery pozwalają na śledzenie błędów, a edytory kodu umożliwiają pisanie i edytowanie aplikacji."
  },
  {
    "id": "inf04-714",
    "kat": "web",
    "tresc": "Który z objawów może sugerować zawał serca?",
    "odpowiedzi": [
      "Intensywny ból w klatce piersiowej promieniujący do lewej ręki",
      "Gorączka oraz dreszcze",
      "Ból brzucha po spożyciu posiłku",
      "Spadek nastroju"
    ],
    "poprawna": 0,
    "wyjasnienie": "Silny ból w klatce piersiowej promieniujący do lewej ręki to klasyczny objaw zawału serca (ostrego zespołu wieńcowego). Ból ten często pojawia się nagle, jest intensywny, gniotący lub piekący i może towarzyszyć mu duszność, zawroty głowy, zimne poty i nudności. Zawał serca wynika z zablokowania jednej z tętnic wieńcowych, co prowadzi do niedokrwienia mięśnia sercowego. Szybka reakcja i wezwanie pomocy medycznej mogą uratować życie i zminimalizować uszkodzenia serca. Każda minuta jest kluczowa - nie należy czekać na ustąpienie objawów, lecz natychmiast zadzwonić na numer alarmowy 112 lub udać się do najbliższego szpitala."
  },
  {
    "id": "inf04-715",
    "kat": "sql",
    "tresc": "Jakie informacje można uzyskać na temat metod w klasie Point? public class Point {\n    public void Move(int x,int y) {...}\n    public void Move(int x,int y,int z) {...}\n    public void Move(Point newPt) {...}\n}",
    "odpowiedzi": [
      "Są przeciążone.",
      "Służą jako konstruktory w zależności od liczby argumentów.",
      "Zawierają przeciążenie operatora.",
      "Zawierają błąd, ponieważ nazwy metod powinny być różne."
    ],
    "poprawna": 0,
    "wyjasnienie": "W klasie Point zdefiniowano trzy metody o tej samej nazwie Move, różniące się listą parametrów, co jest przykładem przeciążania metod, pozwalającego wywoływać tę samą nazwę operacji z różnymi zestawami argumentów."
  },
  {
    "id": "inf04-716",
    "kat": "mobile",
    "tresc": "Która z poniższych technologii nie jest używana do tworzenia aplikacji mobilnych?",
    "odpowiedzi": [
      "COBOL",
      "Kotlin",
      "React Native",
      "Flutter"
    ],
    "poprawna": 0,
    "wyjasnienie": "COBOL, czyli Common Business Oriented Language, jest językiem programowania opracowanym w latach 50. XX wieku, głównie do zastosowań w administracji i biznesie, takich jak systemy bankowe czy zarządzanie danymi. Nie jest on przeznaczony do tworzenia aplikacji mobilnych, które wymagają nowoczesnych technologii i frameworków dostosowanych do dynamicznego rozwoju rynku. W przeciwieństwie do Kotlin, React Native i Flutter, które są współczesnymi technologiami umożliwiającymi tworzenie aplikacji mobilnych, COBOL nie posiada narzędzi ani bibliotek, które wspierałyby rozwój aplikacji na systemy iOS czy Android. W praktyce, programiści wykorzystujący te nowoczesne technologie, mogą tworzyć aplikacje, które są responsywne i działają płynnie na różnych urządzeniach mobilnych, co znacząco wpływa na doświadczenia użytkowników. Warto zatem znać różnice między tymi technologiami, aby dobrze zrozumieć, jakie języki i narzędzia są adekwatne do danego projektu."
  },
  {
    "id": "inf04-717",
    "kat": "cpp",
    "tresc": "Który z operatorów w Pythonie umożliwia sprawdzenie, czy dany element należy do listy?",
    "odpowiedzi": [
      "in",
      "is",
      "==",
      "and"
    ],
    "poprawna": 0,
    "wyjasnienie": "Operator `in` w języku Python służy do sprawdzania, czy element należy do listy, zbioru, krotki lub innego obiektu iterowalnego. Przykład: `if 5 in lista` sprawdza, czy liczba 5 znajduje się w liście. Operator `in` jest niezwykle przydatny w przeszukiwaniu danych, a jego zastosowanie skraca kod i zwiększa jego czytelność. W Pythonie jest on szeroko stosowany do iteracji i filtrowania danych, co czyni go jednym z najbardziej intuicyjnych operatorów języka."
  },
  {
    "id": "inf04-718",
    "kat": "projekt",
    "tresc": "Która z metodologii w zarządzaniu projektami umożliwia łatwe dostosowywanie się do zmieniających się potrzeb klienta?",
    "odpowiedzi": [
      "Scrum",
      "Model Waterfall",
      "Kanban",
      "Model spiralny"
    ],
    "poprawna": 0,
    "wyjasnienie": "Scrum to metodologia zarządzania projektami, która pozwala na elastyczne reagowanie na zmieniające się wymagania klienta. W Scrumie rozwój produktu odbywa się w iteracyjnych sprintach, a na końcu każdego z nich dostarczana jest działająca część aplikacji. Regularne przeglądy i retrospekcje umożliwiają dostosowywanie zakresu prac, co pozwala na bieżąco wprowadzać zmiany i spełniać oczekiwania klienta. Scrum promuje współpracę z interesariuszami, co zwiększa prawdopodobieństwo sukcesu projektu i dostarczenia wartościowego produktu."
  },
  {
    "id": "inf04-719",
    "kat": "web",
    "tresc": "Liczba A4 w zapisie heksadecymalnym ma odpowiadający jej zapis binarny",
    "odpowiedzi": [
      "10100100",
      "1011100",
      "1010100",
      "10100010"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zapisanie liczby A4 z systemu szesnastkowego (heksadecymalnego) do systemu binarnego to podstawowa umiejętność przy pracy z systemami cyfrowymi. W praktyce każda cyfra heksadecymalna odpowiada dokładnie czterem cyfrom binarnym, co wynika bezpośrednio z faktu, że 16=2^4. Gdy rozbijamy A4 na dwie części, mamy literę A (co oznacza 10 w dziesiętnym) oraz cyfrę 4. Zamieniamy więc A na binarny: 1010, a 4 - 0100. Sklejamy razem i dostajemy 10100100 - to jest właśnie prawidłowa odpowiedź. W rzeczywistych projektach, np. podczas programowania mikrokontrolerów, przy analizie adresów pamięci czy pracy z danymi w protokołach sieciowych, umiejętność szybkiej zamiany szesnastkowych wartości na binarne (i odwrotnie) jest totalnie niezbędna. Moim zdaniem zapamiętanie tych konwersji bardzo przyspiesza debugowanie kodu czy analizę rejestrów sprzętowych. To też podstawa przy pracy z narzędziami typu oscyloskop cyfrowy lub analizator stanów logicznych, gdzie często wartości wyświetlane są w jednym systemie, a dokumentacja posługuje się innym. Branża IT i elektronika wręcz żyją tymi zamianami - nie ma co się oszukiwać, im szybciej to opanujesz, tym mniej błędów popełnisz przy konfiguracji sprzętu czy pisaniu sterowników."
  },
  {
    "id": "inf04-720",
    "kat": "oop",
    "tresc": "Który z wymienionych poniżej wzorców projektowych można zakwalifikować jako wzorzec strukturalny?",
    "odpowiedzi": [
      "Fasada (Facade)",
      "Metoda szablonowa (Template method)",
      "Fabryka abstrakcyjna (Abstract Factory)",
      "Obserwator (Observer)"
    ],
    "poprawna": 0,
    "wyjasnienie": "Fasada (Facade) to wzorzec projektowy, który jest przykładem wzorca strukturalnego. Umożliwia on tworzenie uproszczonego interfejsu dla bardziej złożonego systemu, integrując wiele podsystemów i dostarczając jednolity punkt dostępu. Strukturalne wzorce projektowe skupiają się na organizacji klas i obiektów, a Fasada doskonale wpisuje się w tę kategorię, redukując złożoność i zwiększając czytelność kodu. Wzorzec ten jest szeroko stosowany w architekturze aplikacji, gdzie występuje potrzeba uproszczenia dostępu do skomplikowanych bibliotek lub systemów wewnętrznych."
  },
  {
    "id": "inf04-721",
    "kat": "cpp",
    "tresc": "Wskaż poprawny komentarz jednoliniowy, który można dodać w linii 3 w miejscu znaków zapytania, aby był zgodny ze składnią i opisywał operację przeprowadzaną w tej linii?",
    "odpowiedzi": [
      "// wyświetlenie elementu tablicy",
      "# wypełnienie elementu tablicy",
      "# wyświetlenie elementu tablicy",
      "// wypełnienie elementu tablicy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Odpowiedź // wyswietlenie elementu tablicy jest poprawna, ponieważ komentarze jednoliniowe w języku C# rozpoczynają się od dwóch ukośników: //. W tym przypadku linia Console.WriteLine(i); odpowiedzialna jest za wyświetlenie elementu tablicy na konsoli. Komentarz ten poprawnie opisuje, co robi dana linia kodu, co jest dobrą praktyką w programowaniu, ponieważ ułatwia zrozumienie funkcji kodu innym programistom lub nawet nam samym w przyszłości. Komentarze są szczególnie przydatne, gdy kod jest skomplikowany i wymaga wyjaśnień. Warto zawsze stosować komentarze, by opisywały one istotne fragmenty kodu, co znacząco zwiększa jego czytelność i utrzymywalność. Praktyka dodawania takich opisów jest zgodna z zasadami czystego kodu, które promują czytelność i zrozumiałość. Dzięki takim komentarzom osoby przeglądające kod mogą szybko zorientować się, jakie funkcje pełnią poszczególne jego fragmenty, co usprawnia proces debugowania i dalszego rozwoju oprogramowania.",
    "trescHtml": "Wskaż poprawny komentarz jednoliniowy, który można dodać w linii 3 w miejscu znaków zapytania, aby był zgodny ze składnią i opisywał operację przeprowadzaną w tej linii?<br><br><pre>string[] langs = {&quot;C++&quot;, &quot;C#&quot;, &quot;Java&quot;, &quot;Python&quot;};\nforeach (string i in langs) {\n    Console.WriteLine(i);    ???\n}</pre>"
  },
  {
    "id": "inf04-722",
    "kat": "testy",
    "tresc": "Co to jest CORS (Cross-Origin Resource Sharing)?",
    "odpowiedzi": [
      "Mechanizm bezpieczeństwa, który określa, które domeny mogą uzyskiwać dostęp do zasobów na serwerze",
      "Protokół komunikacji między różnymi bazami danych",
      "Technika optymalizacji ładowania zasobów statycznych",
      "Metoda udostępniania API dla aplikacji mobilnych"
    ],
    "poprawna": 0,
    "wyjasnienie": "CORS to mechanizm bezpieczeństwa przeglądarki, który na podstawie nagłówków wysyłanych przez serwer określa, jakie domeny mogą wykonywać żądania do zasobów tego serwera z poziomu skryptów działających w innej domenie."
  },
  {
    "id": "inf04-723",
    "kat": "bhp",
    "tresc": "Jakie jest przeznaczenie dokumentacji wdrożeniowej?",
    "odpowiedzi": [
      "Do opisania procesu instalacji i konfiguracji aplikacji w środowisku produkcyjnym",
      "Do zarządzania bazą danych aplikacji",
      "Do testowania wydajności aplikacji",
      "Do tworzenia zadań w systemie kontroli wersji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Dokumentacja wdrożeniowa opisuje proces instalacji i konfiguracji aplikacji w środowisku produkcyjnym. Obejmuje ona szczegółowe instrukcje dotyczące wymaganych komponentów systemowych, zależności oraz kroków niezbędnych do prawidłowego wdrożenia aplikacji. Dzięki dokumentacji wdrożeniowej administratorzy IT oraz zespoły DevOps mogą skutecznie zarządzać procesem implementacji, minimalizując ryzyko błędów i przestojów. Dokument ten zawiera również informacje o kopiach zapasowych, procedurach przywracania systemu oraz testach przeprowadzanych po wdrożeniu, co zapewnia stabilność i bezpieczeństwo aplikacji po przeniesieniu jej na serwery produkcyjne. Kompleksowa dokumentacja wdrożeniowa to kluczowy element zarządzania cyklem życia oprogramowania (SDLC)."
  },
  {
    "id": "inf04-724",
    "kat": "oop",
    "tresc": "Jakie z wymienionych czynności można zrealizować przy pomocy składnika statycznego danej klasy?",
    "odpowiedzi": [
      "Zachowanie wartości wspólnych dla wszystkich instancji klasy",
      "Tworzenie prywatnych kopii pól dla każdej instancji",
      "Umożliwienie dzielenia pól klasy pomiędzy zaprzyjaźnione klasy",
      "Wywołanie destruktora klasy bez jej usuwania"
    ],
    "poprawna": 0,
    "wyjasnienie": "Składnik statyczny klasy przechowuje wartości wspólne dla wszystkich instancji danej klasy. Oznacza to, że niezależnie od liczby utworzonych obiektów, istnieje tylko jedna kopia składowej statycznej, która jest współdzielona przez wszystkie instancje. Składowe statyczne są często wykorzystywane do przechowywania liczników, stałych wartości lub danych konfiguracyjnych. Metody statyczne mogą być wywoływane bezpośrednio na klasie, bez konieczności tworzenia obiektu, co czyni je niezwykle użytecznymi w przypadku funkcji narzędziowych."
  },
  {
    "id": "inf04-725",
    "kat": "oop",
    "tresc": "Z jakiego obiektu można skorzystać, aby stworzyć kontrolkę wskazaną strzałką na ilustracji?",
    "odpowiedzi": [
      "TextBox - dla biblioteki WPF; JTextField - dla biblioteki Swing",
      "Box - dla biblioteki WPF; JField - dla biblioteki Swing",
      "Text - dla biblioteki WPF; JText - dla biblioteki Swing",
      "Windows - dla biblioteki WPF; JFrame - dla biblioteki Swing"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybrałeś dokładnie to, co w praktyce programisty jest najważniejsze, czyli TextBox dla WPF i JTextField dla Swinga. Te dwa komponenty to absolutna podstawa, jeśli chodzi o pola do wprowadzania tekstu, zarówno w aplikacjach .NET, jak i Java. W WPF TextBox pozwala na przyjmowanie danych od użytkownika, obsługę zdarzeń, walidację, formatowanie tekstu - ogólnie wszystko, co potrzeba do pracy z tekstem w GUI. W Swingu JTextField jest odpowiednikiem, bardzo intuicyjnym i prostym w użyciu, świetnie się sprawdza przy prostych formularzach czy interfejsach użytkownika. Co ciekawe, oba te komponenty są bardzo elastyczne, można je stylizować, podłączać do systemów walidacji czy nawet rozbudowywać o własne mechanizmy autouzupełniania. Spotkałem się wielokrotnie z sytuacją, gdzie poprawne zastosowanie TextBoxa lub JTextFielda znacząco podnosiło jakość aplikacji - bo jednak wygoda użytkownika i poprawność danych są kluczowe. Takie wybory są zgodne z dokumentacją Microsoftu oraz Oracla, więc trzymasz się dobrych praktyk. Z mojej perspektywy, jeśli chcesz pisać nowoczesne, użytkowe aplikacje desktopowe, znajomość tych kontrolek to absolutny must-have.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53818.jpg"
    }
  },
  {
    "id": "inf04-726",
    "kat": "projekt",
    "tresc": "Która z metod zarządzania projektami stawia na przejrzystość oraz wizualizację bieżących zadań?",
    "odpowiedzi": [
      "Kanban",
      "Scrum",
      "Agile",
      "Waterfall"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kanban to metodologia zarządzania projektami, która kładzie nacisk na transparentność i wizualizację pracy w toku (work in progress). Tablica Kanban, podzielona na kolumny oznaczające różne etapy realizacji zadań, pozwala na bieżąco śledzić postęp prac i identyfikować ewentualne blokady. Transparentność procesów umożliwia zespołowi optymalizację przepływu zadań i minimalizację zaległości. W Kanbanie ważna jest elastyczność i możliwość dostosowywania liczby zadań w toku (WIP), co pozwala na uniknięcie przeciążenia zespołu i zwiększenie produktywności."
  },
  {
    "id": "inf04-727",
    "kat": "projekt",
    "tresc": "W jakim celu wykorzystuje się diagram Gantta?",
    "odpowiedzi": [
      "do planowania i zarządzania projektem",
      "do dokładnej analizy czasowo-kosztowej projektu",
      "do przedstawiania funkcjonalności systemu",
      "do wizualizacji powiązań między elementami systemów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Diagram Gantta to jeden z podstawowych i - moim zdaniem - najfajniejszych narzędzi używanych w zarządzaniu projektami, zwłaszcza w budowlance, IT czy produkcji. Jest bardzo praktyczny, bo pozwala wizualnie rozplanować, jakie zadania są do wykonania, ile mają trwać i co od czego zależy. Dzięki prostemu układowi poziomych pasków na osi czasu można szybko ogarnąć całość projektu, zobaczyć które zadania się pokrywają i gdzie mogą być wąskie gardła. Branżowe standardy, np. PMBOK, zalecają korzystanie z diagramu Gantta właśnie do planowania i monitorowania postępu. Z mojego doświadczenia to narzędzie, które łączy ludzi - wszyscy od razu widzą, kto co robi i na kiedy. Fajne jest też to, że łatwo aktualizować taki diagram w miarę zmian w projekcie. Diagram Gantta pomaga też w kontroli terminowości i identyfikacji opóźnień. Jeśli ktoś kiedyś miał styczność z programami jak MS Project czy nawet prostym Excelem - na pewno widział taki wykres. Można tam nawet dodać kamienie milowe czy zależności między zadaniami (np. jedno musi się skończyć, zanim drugie się zacznie). Tak naprawdę, w profesjonalnych firmach, zarządzanie projektem bez takiego narzędzia byłoby trochę strzałem w stopę."
  },
  {
    "id": "inf04-728",
    "kat": "bhp",
    "tresc": "Które z wymienionych środowisk programistycznych jest rekomendowane do developing aplikacji w języku Python z użyciem frameworka Django?",
    "odpowiedzi": [
      "PyCharm",
      "Android Studio",
      "XCode",
      "Unity"
    ],
    "poprawna": 0,
    "wyjasnienie": "PyCharm to jedno z najbardziej zaawansowanych środowisk programistycznych (IDE) dedykowanych do tworzenia aplikacji w języku Python. Jest to narzędzie preferowane przez programistów korzystających z frameworka Django, który jest popularnym rozwiązaniem do budowy aplikacji webowych. PyCharm oferuje rozbudowane wsparcie dla Django, umożliwiając szybkie tworzenie projektów, integrację z bazami danych oraz wygodne debugowanie aplikacji. IDE zapewnia również możliwość uruchamiania serwerów deweloperskich, podglądu zmian w czasie rzeczywistym oraz automatyczne uzupełnianie kodu, co znacząco zwiększa efektywność pracy nad aplikacjami webowymi. Dzięki PyCharm programiści mogą łatwo zarządzać migracjami bazy danych, tworzyć modele i szablony, co sprawia, że jest to narzędzie nieocenione w ekosystemie Django."
  },
  {
    "id": "inf04-729",
    "kat": "cpp",
    "tresc": "Jak najlepiej przełożyć oczekiwania klienta na dokumentację techniczną dla programistów?",
    "odpowiedzi": [
      "Tworząc szczegółowy dokument z funkcjami oraz wymaganiami technicznymi",
      "Rozmawiając wyłącznie z zespołem programistów",
      "Pomijając szczegółowe wymagania techniczne",
      "Opracowując wizualne makiety bez dokładnych opisów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Sporządzenie szczegółowego dokumentu z funkcjami i wymaganiami technicznymi to najlepszy sposób na przełożenie wymagań klienta na specyfikację techniczną. Dokumentacja techniczna jest podstawą do stworzenia aplikacji zgodnej z oczekiwaniami klienta i pozwala na precyzyjne określenie zakresu prac. Zawiera ona opisy funkcjonalności, diagramy architektury, wymagania dotyczące wydajności oraz harmonogram wdrożenia, co minimalizuje ryzyko błędów i nieporozumień podczas realizacji projektu."
  },
  {
    "id": "inf04-730",
    "kat": "web",
    "tresc": "Która z funkcji powinna zostać zrealizowana w warstwie back-end aplikacji webowej?",
    "odpowiedzi": [
      "zarządzanie bazą danych",
      "sprawdzanie formularzy w czasie rzeczywistym",
      "wyświetlanie danych z formularza w przeglądarce",
      "zarządzanie zdarzeniami elementów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Obsługa bazy danych jest fundamentalną częścią warstwy back-end w aplikacjach internetowych. Backend odpowiada za przetwarzanie logiki biznesowej, przechowywanie i zarządzanie danymi, a także komunikację z bazą danych. Dane przesyłane z front-endu (interfejsu użytkownika) są walidowane i przetwarzane po stronie serwera, zanim trafią do bazy danych lub zostaną zwrócone użytkownikowi. W przypadku aplikacji dynamicznych, serwer pobiera informacje z bazy danych, przekształca je zgodnie z wymogami aplikacji i przesyła z powrotem na front-end. Właściwe zarządzanie danymi i bezpieczeństwo operacji na bazie danych to kluczowe zadania back-endu. Równie ważne jest zapobieganie wstrzykiwaniu SQL (SQL Injection) i zapewnienie integralności danych, co stanowi podstawę skalowalnych i bezpiecznych aplikacji."
  },
  {
    "id": "inf04-731",
    "kat": "testy",
    "tresc": "Co to jest Continuous Integration (CI)?",
    "odpowiedzi": [
      "Praktyka automatycznego integrowania kodu w repozytorium wspólnym wraz z testami",
      "Metoda ciągłego monitorowania wydajności aplikacji w produkcji",
      "Technika tworzenia aplikacji mobilnych w sposób przyrostowy",
      "Protokół komunikacji między różnymi częściami aplikacji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Continuous Integration (CI) to praktyka, która ma na celu automatyzację procesu integrowania kodu w repozytorium wspólnym. Główną ideą CI jest to, aby programiści regularnie dodawali swoje zmiany do głównej gałęzi kodu, co pozwala na bieżące testowanie aplikacji. Dzięki temu można szybko wykrywać i naprawiać błędy, zanim staną się one poważnym problemem. Typowym przykładem zastosowania CI jest użycie narzędzi takich jak Jenkins, GitLab CI czy Travis CI, które automatycznie uruchamiają zestaw testów po każdym wprowadzeniu zmian. Takie podejście nie tylko poprawia jakość kodu, ale również przyspiesza cykl wydania oprogramowania, co jest zgodne z najlepszymi praktykami w branży. Warto również zauważyć, że CI jest często częścią szerszego podejścia do DevOps, które integruje rozwój i operacje, aby zwiększyć efektywność całego procesu wytwarzania oprogramowania."
  },
  {
    "id": "inf04-732",
    "kat": "web",
    "tresc": "Która z wymienionych bibliotek pozwala na obsługę zdarzeń związanych z myszą w aplikacjach desktopowych?",
    "odpowiedzi": [
      "Qt",
      "Django",
      "Numpy",
      "TensorFlow"
    ],
    "poprawna": 0,
    "wyjasnienie": "Qt to jedna z najpopularniejszych bibliotek, która umożliwia obsługę zdarzeń myszy i klawiatury w aplikacjach desktopowych. Dzięki Qt możliwe jest tworzenie interaktywnych aplikacji, które reagują na kliknięcia, przesunięcia kursora oraz inne zdarzenia generowane przez urządzenia wejściowe. Qt oferuje obszerną dokumentację i gotowe klasy, takie jak QPushButton, QLabel czy QSlider, które mogą nasłuchiwać zdarzeń i dynamicznie zmieniać stan aplikacji. Co więcej, Qt pozwala na implementację niestandardowych zdarzeń i tworzenie zaawansowanych interfejsów graficznych, które są w pełni interaktywne i responsywne."
  },
  {
    "id": "inf04-733",
    "kat": "testy",
    "tresc": "Zaprezentowany diagram ilustruje wyniki przeprowadzonych testów:",
    "odpowiedzi": [
      "wydajnościowych",
      "funkcjonalności",
      "ochrony",
      "użyteczności"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zestawienie zawiera metryki takie jak czas wczytania strony, liczba żądań i ilość przesłanych danych, które opisują szybkość i efektywność działania strony, czyli są to wyniki testów wydajnościowych.",
    "trescHtml": "Zaprezentowany diagram ilustruje wyniki przeprowadzonych testów: <br><br> <table><thead><tr><th colspan=\"3\">Informacje o stronie</th></tr></thead><tbody><tr><td>Wyświetlenie po</td><td>1.431 s</td><td>i</td></tr><tr><td>Pobieranie</td><td>2.815 s</td><td>i</td></tr><tr><td>Całkowity czas wczytania</td><td>4.395 s</td><td>i</td></tr><tr><td>Czas powtórnego wczytania</td><td>1.609 s</td><td>i</td></tr><tr><td>Ilość przekierowań (wpisanego adresu)</td>\u000145<br>46\u0001<td colspan=\"2\">i</td></tr><tr><td>Ilość żądań</td><td>145</td><td>i</td></tr><tr><td>Łącznie przesłane</td><td>6.71 MB</td><td>i</td></tr><tr><td>Pomijane przy powtórnym ładowaniu</td><td>6.47 MB (96%)</td><td>i</td></tr><tr><td>Rozmiar rzeczywisty</td><td>8.29 MB</td><td>i</td></tr></tbody></table>"
  },
  {
    "id": "inf04-734",
    "kat": "sql",
    "tresc": "Zgodnie z informacjami zawartymi w ramce, wskaż, który z rysunków ilustruje element przypisany do klasy Badge określonej w bibliotece Bootstrap?",
    "odpowiedzi": [
      "B",
      "C",
      "D",
      "A"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wybrałeś wariant B i to zdecydowanie właściwy trop. Badge w Bootstrapie to nic innego jak taki mały, liczbowy wskaźnik - najczęściej widoczny przy nazwach kategorii, powiadomieniach czy komentarzach - który sygnalizuje użytkownikowi ile czegoś się pojawiło albo ile czeka akcji do wykonania. W praktyce, taki element to nie tylko liczba w kolorowym prostokącie czy kółku, ale też bardzo czytelny komunikat do użytkownika, co się ostatnio zmieniło lub co wymaga uwagi. Właśnie dlatego, w przykładzie B, mamy niebieskie prostokąty z liczbami przy różnych sekcjach (News, Comments, Updates) - to klasyczny przykład badge’a w Bootstrapie, często stylowanego klasą .badge i powiązaną kolorystyką. Warto zwrócić uwagę, że takie badge’e są nie tylko wizualne, ale też semantyczne - są rozpoznawalne przez czytniki ekranu, co jest zgodne z dobrymi praktykami dostępności (WCAG). Stosując badge’e, zwiększamy czytelność i dostępność interfejsu użytkownika, bo od razu wiadomo, gdzie coś nowego się pojawiło. Moim zdaniem, korzystanie z badge’y to jeden z prostszych i skuteczniejszych sposobów na poprawę UX - no i są bardzo łatwe do wdrożenia, wystarczy jedna klasa CSS i gotowe.",
    "media": {
      "kind": "image",
      "src": "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev/theory-images/ogarnij/53774.jpg"
    }
  },
  {
    "id": "inf04-735",
    "kat": "sprzet",
    "tresc": "Jaka jest podstawowa funkcja narzędzia do zarządzania projektami?",
    "odpowiedzi": [
      "Zarządzanie zadaniami i czasem w projekcie",
      "Produkcja animacji komputerowych",
      "Opracowanie bazy danych dla projektu",
      "Poprawa wydajności kodu programu"
    ],
    "poprawna": 0,
    "wyjasnienie": "Zarządzanie zadaniami i czasem to naprawdę kluczowa sprawa w projektach. Dzięki narzędziom takim jak Microsoft Project, Jira, Trello, czy Monday, zespoły mogą lepiej planować, przydzielać role i śledzić, co się dzieje. Możliwości tych narzędzi pozwalają ustalać deadline’y, priorytety, a nawet automatycznie przypominają o zbliżających się terminach. To super pomaga w unikaniu opóźnień i pozwala lepiej zorganizować pracę. Wizualizacja projektu w formie osi czasu czy tablicy kanban też jest mega przydatna, bo wszystko staje się bardziej czytelne."
  },
  {
    "id": "inf04-736",
    "kat": "oop",
    "tresc": "Które z poniższych stwierdzeń jest prawdziwe w kontekście dziedziczenia w języku Java?",
    "odpowiedzi": [
      "Klasa pochodna dziedziczy po jednej klasie bazowej.",
      "Klasa pochodna może dziedziczyć po wielu klasach bazowych.",
      "Dziedziczenie jest niezalecane w języku Java.",
      "Java nie wspiera dziedziczenia."
    ],
    "poprawna": 0,
    "wyjasnienie": "Dziedziczenie jest jednym z kluczowych mechanizmów programowania obiektowego, a Java wspiera dziedziczenie jednokrotne. Oznacza to, że klasa pochodna może dziedziczyć tylko po jednej klasie bazowej. Jest to zgodne z modelem dziedziczenia stosowanym w wielu językach obiektowych. Dzięki temu mechanizmowi możemy ponownie wykorzystywać kod, co jest zgodne z zasadą DRY (Don't Repeat Yourself). Dziedziczenie pozwala na tworzenie hierarchii klas, gdzie klasa pochodna dziedziczy właściwości i metody klasy bazowej, co ułatwia rozszerzanie funkcjonalności bez konieczności ponownego pisania kodu. Przykład zastosowania to tworzenie klasy 'Samochód', która dziedziczy po klasie 'Pojazd', co pozwala na automatyczne odziedziczenie wszystkich cech pojazdu, takich jak metoda 'uruchom', a jednocześnie dodanie specyficznych funkcji dla samochodu, jak 'otwórz bagażnik'. Dziedziczenie ułatwia zarządzanie złożonymi systemami, umożliwiając organizację kodu w sposób bardziej zrozumiały i zarządzalny."
  },
  {
    "id": "inf04-737",
    "kat": "web",
    "tresc": "Która technologia służy do tworzenia responsywnych stron internetowych?",
    "odpowiedzi": [
      "Media Queries w CSS",
      "WebSockets",
      "REST API",
      "Local Storage"
    ],
    "poprawna": 0,
    "wyjasnienie": "Media Queries w CSS to technika, która pozwala na tworzenie responsywnych stron internetowych poprzez dostosowywanie stylów do różnych rozmiarów ekranów i urządzeń. Dzięki zastosowaniu reguł media queries, projektanci mogą definiować, jak elementy na stronie mają się zachowywać w zależności od szerokości ekranu, orientacji urządzenia czy jego rozdzielczości. Na przykład, można ustawić większe marginesy na dużych ekranach desktopowych, a na mniejszych urządzeniach mobilnych zredukować je, aby lepiej wykorzystać ograniczoną przestrzeń. Stosując media queries, można również zmieniać rozmiary czcionek, układ kolumn czy widoczność niektórych elementów, co jest kluczowe dla optymalizacji użytkowania na różnych platformach. Jest to częścią podejścia mobile-first, które stało się standardem w nowoczesnym web designie. Warto również zaznaczyć, że korzystanie z media queries wspiera dostępność i użyteczność stron internetowych, co jest zgodne z dobrymi praktykami branżowymi."
  },
  {
    "id": "inf04-738",
    "kat": "sieci",
    "tresc": "Jakie działania mogą przyczynić się do ochrony swojego cyfrowego wizerunku w sieci?",
    "odpowiedzi": [
      "Weryfikacja ustawień prywatności na platformach społecznościowych",
      "Niepotwierdzanie źródeł publikowanych informacji",
      "Zamieszczanie wszystkich szczegółów dotyczących swojego życia prywatnego",
      "Dzieleni się swoimi danymi dostępowymi z przyjaciółmi"
    ],
    "poprawna": 0,
    "wyjasnienie": "Sprawdzanie ustawień prywatności na portalach społecznościowych jest kluczowe dla ochrony cyfrowego wizerunku. Regularne aktualizowanie ustawień prywatności pozwala na kontrolowanie, kto ma dostęp do publikowanych treści, co chroni przed nieuprawnionym wykorzystaniem zdjęć, filmów i informacji osobistych. Dostosowanie widoczności postów oraz ograniczenie udostępniania danych osobowych minimalizuje ryzyko kradzieży tożsamości i cyberprzemocy. To proste działanie znacząco podnosi poziom bezpieczeństwa w sieci i pozwala utrzymać pozytywny wizerunek w internecie."
  },
  {
    "id": "inf04-739",
    "kat": "cpp",
    "tresc": "Jaki środek ochronny najlepiej chroni przed hałasem w biurze?",
    "odpowiedzi": [
      "Panele akustyczne wygłuszające",
      "Mata antypoślizgowa",
      "Okna zamknięte",
      "Lampy biurowe o niskim poziomie natężenia światła"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wygłuszające panele akustyczne to jedno z najlepszych rozwiązań w celu ograniczenia hałasu w biurach i innych miejscach pracy. Panele te redukują odbicia dźwięku i zmniejszają natężenie hałasu, co przekłada się na poprawę koncentracji oraz zmniejszenie zmęczenia i stresu. W biurach typu open space panele akustyczne znacząco poprawiają komfort pracy, umożliwiając prowadzenie rozmów bez nadmiernego zakłócania pracy innych osób. Dodatkowo, wygłuszenie pomaga w ochronie zdrowia pracowników, redukując ryzyko utraty słuchu w miejscach, gdzie występuje wysoki poziom hałasu. Odpowiednie rozmieszczenie paneli pozwala także na lepsze zarządzanie akustyką całego pomieszczenia."
  },
  {
    "id": "inf04-740",
    "kat": "bhp",
    "tresc": "W jakiej sytuacji należy umieścić poszkodowanego w bezpiecznej pozycji bocznej?",
    "odpowiedzi": [
      "gdy osoba omdleje, ale oddycha",
      "w przypadku urazu pleców, gdy osoba jest przytomna",
      "gdy wystąpi uszkodzenie kręgosłupa",
      "w sytuacji omdlenia i braku tętna"
    ],
    "poprawna": 0,
    "wyjasnienie": "Umieszczenie poszkodowanego w pozycji bocznej bezpiecznej jest jedną z podstawowych czynności, których uczą ratownicy zarówno na kursach pierwszej pomocy, jak i w szkołach. Ta pozycja ma na celu przede wszystkim zabezpieczenie dróg oddechowych osoby, która jest nieprzytomna, ale wciąż oddycha samodzielnie. Chodzi o to, że w takiej sytuacji język i ewentualne płyny nie zablokują tchawicy - pozycja boczna zapobiega zadławieniu czy zakrztuszeniu. Moim zdaniem to jedna z najbardziej praktycznych procedur, bo życie pokazuje, że właśnie omdlenia oraz krótkotrwałe utraty przytomności bez zatrzymania oddechu są dość częste, czy to na ulicy, czy w pracy. Przepisy i dobre praktyki (np. wytyczne Europejskiej Rady Resuscytacji) jasno wskazują, że jeśli osoba nie reaguje, ale oddycha, to nie zostawiamy jej na plecach - groziłoby to zapadnięciem języka albo zachłyśnięciem wymiocinami. W praktyce najpierw oczywiście sprawdzasz oddech, potem delikatnie układasz człowieka na boku, zginając odpowiednio kończyny, żeby się nie przewrócił. Sam widziałem, jak taka szybka reakcja potrafi uratować komuś zdrowie albo i życie. Warto też pamiętać, że taka pozycja daje Ci czas na wezwanie pomocy i monitorowanie stanu poszkodowanego do przyjazdu ratowników."
  },
  {
    "id": "inf04-741",
    "kat": "testy",
    "tresc": "Jakie jest zadanie interpretera?",
    "odpowiedzi": [
      "wykonywanie skryptu krok po kroku",
      "optymalizacja większej części kodu, aby przyspieszyć jego wykonanie",
      "analiza składni całego programu przed jego uruchomieniem",
      "tłumaczenie kodu na kod maszynowy"
    ],
    "poprawna": 0,
    "wyjasnienie": "Interpreter to takie narzędzie, które wykonuje kod linijka po linijce. Działa to tak, że odczytuje program napisany w języku wysokiego poziomu, weryfikuje co tam w nim siedzi i od razu realizuje polecenia, co sprawia, że można fajnie testować kod. Na przykład w Pythonie można łatwo sprawdzić różne fragmenty kodu, co jest mega pomocne przy pisaniu i poprawianiu oprogramowania. Wiesz, od kompilatora różni się tym, że kompilator przetwarza cały kod od razu, tworząc kod maszynowy, który później działa na komputerze. Dzięki temu interpreter jest bardziej elastyczny, można szybko przetestować nowe pomysły, ale z drugiej strony, czasami nie działa tak efektywnie jak skompilowane programy, bo każda linia kodu jest analizowana na bieżąco. Więc w przypadku dużych i wymagających aplikacji lepiej sprawdzają się kompilatory, ale interpreter to skarb, zwłaszcza w nauce i prototypowaniu."
  },
  {
    "id": "inf04-742",
    "kat": "oop",
    "tresc": "Jakie słowa kluczowe są stosowane w języku C++ do zarządzania wyjątkami?",
    "odpowiedzi": [
      "try i catch",
      "try i raise",
      "except i finally",
      "throw i handle"
    ],
    "poprawna": 0,
    "wyjasnienie": "Słowa kluczowe 'try' i 'catch' są podstawą obsługi wyjątków w języku C++. Umożliwiają one przechwytywanie i obsługę błędów, które mogą wystąpić podczas wykonywania programu. Blok 'try' zawiera kod, który jest monitorowany pod kątem błędów, a blok 'catch' przechwytuje i przetwarza zgłoszony wyjątek, zapobiegając nieoczekiwanemu zakończeniu programu. Mechanizm ten jest kluczowy dla tworzenia niezawodnego i odpornego na błędy oprogramowania. Dzięki 'try' i 'catch' programista może implementować logikę naprawczą lub logować błędy, co zwiększa stabilność i bezpieczeństwo aplikacji."
  },
  {
    "id": "inf04-743",
    "kat": "mobile",
    "tresc": "Jakie zastosowanie ma język Swift w zakresie aplikacji mobilnych?",
    "odpowiedzi": [
      "Do tworzenia aplikacji na system iOS",
      "Do tworzenia aplikacji na system Android",
      "Do przeprowadzania testów aplikacji mobilnych",
      "Do zarządzania bazami danych w aplikacjach mobilnych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Swift to język programowania stworzony przez Apple, który służy do tworzenia aplikacji na system iOS, macOS, watchOS i tvOS. Swift został zaprojektowany z myślą o nowoczesnym i bezpiecznym programowaniu, eliminując wiele typowych błędów spotykanych w Objective-C, takich jak null pointer exceptions. Dzięki swojej wydajności, przejrzystej składni i integracji z XCode, Swift stał się standardem w ekosystemie Apple. Język wspiera interaktywną platformę Playground, co umożliwia szybkie testowanie kodu, a także pełną integrację z narzędziami Apple, co czyni go niezbędnym narzędziem dla deweloperów aplikacji na iPhone'y i iPady."
  },
  {
    "id": "inf04-744",
    "kat": "web",
    "tresc": "Jaką funkcję pełnią mechanizmy ciasteczek w aplikacjach internetowych?",
    "odpowiedzi": [
      "Do zapisywania danych użytkownika w przeglądarce",
      "Do zapisywania danych użytkownika na serwerze",
      "Do przechowywania informacji w bazie danych",
      "Do generowania dynamicznych interfejsów dla użytkowników"
    ],
    "poprawna": 0,
    "wyjasnienie": "Mechanizm ciasteczek (cookies) w aplikacjach webowych służy do przechowywania danych użytkownika bezpośrednio w przeglądarce. Ciasteczka mogą przechowywać różnego rodzaju informacje, takie jak preferencje językowe, identyfikatory sesji czy dane logowania, co pozwala na personalizację doświadczenia użytkownika oraz śledzenie jego aktywności na stronie. Dzięki ciasteczkom aplikacje webowe mogą zapamiętać użytkownika i dostosować treści do jego potrzeb przy kolejnych wizytach. Cookies są nieodłącznym elementem zarządzania stanem w aplikacjach stateless, takich jak te oparte na protokole HTTP. Mogą być one również wykorzystywane w systemach reklamowych i analitycznych do monitorowania zachowań użytkowników. Prawidłowe zarządzanie ciasteczkami i stosowanie odpowiednich polityk prywatności są kluczowe dla zgodności z przepisami RODO oraz regulacjami dotyczącymi ochrony danych osobowych."
  },
  {
    "id": "inf04-745",
    "kat": "testy",
    "tresc": "Jednym z kroków publikacji aplikacji mobilnej w Google Play są testy Beta, które charakteryzują się tym, że są:",
    "odpowiedzi": [
      "przeprowadzane przez grupę docelowych użytkowników aplikacji",
      "podzielone na testy dotyczące funkcjonalności, wydajności i skalowalności",
      "prowadzone w oparciu o dokument zawierający przypadki testowe",
      "realizowane przez zespół zatrudnionych testerów z Google"
    ],
    "poprawna": 0,
    "wyjasnienie": "Testy Beta w kontekście publikacji aplikacji na Google Play to bardzo istotny element całego procesu wydawniczego. Tak naprawdę chodzi tutaj o to, by oddać aplikację w ręce prawdziwych użytkowników, którzy potencjalnie będą z niej korzystać po premierze. To nie są testy laboratoryjne, gdzie wszystko jest przewidywalne i kontrolowane, tylko taki trochę poligon doświadczalny w rzeczywistym środowisku. Dzięki temu deweloperzy mogą wyłapać błędy, których nie dało się zauważyć podczas testów wewnętrznych czy automatycznych. Google umożliwia zaproszenie do testów Beta konkretnej grupy osób - czasem są to osoby z mailing listy, czasem aktywna społeczność, a czasem po prostu przypadkowi użytkownicy spełniający określone kryteria. Takie podejście jest zgodne z najlepszymi praktykami branżowymi, bo zapewnia bardziej realistyczny feedback. Moim zdaniem właśnie testy Beta ratują najwięcej aplikacji przed poważnymi wpadkami po oficjalnym wydaniu - użytkownicy zgłaszają nie tylko błędy, ale też własne pomysły i uwagi, które mogą zupełnie zmienić kierunek rozwoju produktu. To jest w sumie taka wersja MVP na etapie gotowego produktu, tylko że z dużo szerszą i bardziej zaangażowaną bazą testującą. Testy Beta są nieocenione, bo pozwalają zobaczyć aplikację oczami jej przyszłych użytkowników i szybko reagować na ich potrzeby, zanim pójdzie do szerokiej dystrybucji. Praktyka pokazuje, że pomijanie tego kroku to trochę proszenie się o złe oceny i negatywne recenzje już po premierze."
  },
  {
    "id": "inf04-746",
    "kat": "bhp",
    "tresc": "Jak oddziaływanie monotonnego środowiska pracy może wpłynąć na organizm człowieka?",
    "odpowiedzi": [
      "Obniżenie koncentracji oraz zwiększone ryzyko popełniania błędów",
      "Wzrost poziomu motywacji",
      "Poprawa kondycji fizycznej",
      "Zwiększenie odporności na stres"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kiedy w pracy ciągle powtarzamy te same czynności, to może nas to naprawdę zniechęcać. Zauważyłem, że takie monotonne środowisko potrafi sprawić, że gorzej się skupiamy i łatwiej popełniamy błędy. Jeśli pracownicy cały czas robią to samo bez żadnych zmian, to szybko tracą zapał i nie są zadowoleni z tego, co robią. Moim zdaniem, warto czasem zmieniać zadania, żeby wprowadzić trochę świeżości i wyzwań. Dobrze jest też organizować przerwy, bo to pomaga nabrać energii oraz zadbać o fajną atmosferę w pracy."
  },
  {
    "id": "inf04-747",
    "kat": "cpp",
    "tresc": "Wskaż typy numeryczne o stałej precyzji",
    "odpowiedzi": [
      "int, short, long",
      "bool char, string",
      "long long, long double",
      "float, double"
    ],
    "poprawna": 0,
    "wyjasnienie": "Typy numeryczne o stałej precyzji (czyli tzw. typy całkowite) to na przykład int, short, long - dokładnie te, które wskazałeś. Działają one trochę jak liczniki - przechowują liczby całkowite w określonym zakresie, bez przecinka. Moim zdaniem to podstawa, jeśli chodzi o reprezentowanie wartości typu liczba sztuk, indeks, identyfikator - wszędzie tam, gdzie nie potrzebujemy części ułamkowej. Ich precyzja wynika z tego, że są zdefiniowane w standardzie (np. w C++ czy Javie) jako liczby całkowite reprezentowane przez określoną liczbę bitów. Dla przykładu, 32-bitowy int zawsze pomieści wartości od -2 147 483 648 do 2 147 483 647 i każdy bit jest tu ważny. W praktyce, programując mikrokontrolery albo systemy wbudowane, właściwy wybór typu o stałej precyzji potrafi decydować o stabilności i wydajności całego programu. Warto też wiedzieć, że typy te - int, short, long - nie mają błędu zaokrągleń, co często zdarza się przy operacjach na liczbach zmiennoprzecinkowych. No i jeszcze takie małe spostrzeżenie: dobrym zwyczajem jest wybieranie najmniejszego typu całkowitego, który pokryje wymagany zakres, żeby zoptymalizować zużycie pamięci. Takie podejście mocno się przydaje, zwłaszcza jak się pracuje nad większym projektem, gdzie każda optymalizacja jest na wagę złota."
  },
  {
    "id": "inf04-748",
    "kat": "testy",
    "tresc": "Jakie są różnice między testami funkcjonalnymi a niefunkcjonalnymi?",
    "odpowiedzi": [
      "Testy funkcjonalne oceniają zgodność działania aplikacji z założeniami, a niefunkcjonalne analizują aspekty wydajności, bezpieczeństwa i użyteczności",
      "Testy funkcjonalne oceniają wydajność aplikacji, podczas gdy niefunkcjonalne weryfikują poprawność kodu",
      "Testy funkcjonalne koncentrują się na interfejsie, a niefunkcjonalne na backendzie aplikacji",
      "Testy funkcjonalne są realizowane tylko przez końcowych użytkowników, natomiast niefunkcjonalne przez programistów"
    ],
    "poprawna": 0,
    "wyjasnienie": "Testy funkcjonalne sprawdzają, czy aplikacja działa zgodnie z założeniami i spełnia określone wymagania użytkownika. Obejmują one testowanie interfejsu, przepływu pracy oraz funkcji kluczowych dla działania oprogramowania. Testy niefunkcjonalne koncentrują się na aspektach takich jak wydajność, skalowalność, bezpieczeństwo i użyteczność. Różnica polega na tym, że testy funkcjonalne oceniają 'co' robi aplikacja, podczas gdy testy niefunkcjonalne oceniają 'jak dobrze' aplikacja działa w różnych warunkach. Testy niefunkcjonalne obejmują testy obciążeniowe (load testing), testy penetracyjne oraz analizy UX. Oba typy testów są niezbędne dla zapewnienia wysokiej jakości oprogramowania i jego niezawodności w środowisku produkcyjnym."
  },
  {
    "id": "inf04-749",
    "kat": "web",
    "tresc": "Jak nazywa się technika umożliwiająca asynchroniczne wykonywanie operacji w JavaScript?",
    "odpowiedzi": [
      "Promise",
      "Variable",
      "Object",
      "Function"
    ],
    "poprawna": 0,
    "wyjasnienie": "Promise to technika w JavaScript, która umożliwia obsługę operacji asynchronicznych. W odróżnieniu od tradycyjnych funkcji, które mogą blokować wykonanie kodu do momentu zakończenia operacji, Promise pozwala na kontynuację wykonywania kodu, a wyniki operacji są dostępne, gdy zostaną one zakończone. Główne zastosowanie Promise polega na obsłudze operacji takich jak żądania sieciowe, które mogą trwać nieprzewidywalnie długo. Przykładem jest użycie Promise do wykonania zapytania do API: fetch('https://api.example.com/data') .then(response => response.json()) .then(data => console.log(data)). Dobrą praktyką jest stosowanie asynchronizacji z użyciem async/await, co pozwala na bardziej czytelny kod. Promise jest częścią ECMAScript 2015 (ES6) i stanowi podstawę dla bardziej zaawansowanych technik, takich jak async/await, co pozwala na jeszcze prostszą obsługę asynchronicznych operacji. Zrozumienie Promise jest kluczowe dla efektywnego programowania w JavaScript, zwłaszcza w kontekście aplikacji webowych, gdzie asynchroniczność odgrywa kluczową rolę."
  },
  {
    "id": "inf04-750",
    "kat": "cpp",
    "tresc": "W jednostce centralnej, za obliczenia na liczbach zmiennoprzecinkowych odpowiada",
    "odpowiedzi": [
      "FPU",
      "IU",
      "AU",
      "ALU"
    ],
    "poprawna": 0,
    "wyjasnienie": "FPU, czyli Floating Point Unit, to specjalizowany układ w jednostce centralnej, który zajmuje się właśnie obliczeniami na liczbach zmiennoprzecinkowych. Moim zdaniem bardzo często się o tym zapomina, bo „procesor to procesor”, a tu jednak mamy konkretne podzespoły odpowiadające za różne rodzaje operacji. Współczesne CPU praktycznie zawsze mają wbudowaną FPU, bo operacje na zmiennych typu float czy double są na porządku dziennym, szczególnie w grafice komputerowej, symulacjach fizycznych czy obliczeniach naukowych. Przykładowo, FPU jest niezbędna podczas renderowania grafiki 3D albo nawet przy zwykłych obliczeniach matematycznych, które wymagają dużej precyzji. Standardy branżowe jak IEEE 754 określają sposób reprezentacji i przetwarzania liczb zmiennoprzecinkowych, a FPU jest zaprojektowana właśnie pod takie standardy, żeby wyniki były przewidywalne i zgodne ze światowymi normami. Dla mnie to jest ciekawe, bo chociaż FPU działa raczej „w tle”, to bez niej większość zaawansowanych aplikacji praktycznie by nie działała albo byłaby po prostu niewyobrażalnie wolna. Czasem w kontekście architektury komputerów mówi się nawet o osobnych układach FPU, które kiedyś były dokładane do procesorów, zanim trafiły bezpośrednio do ich wnętrza. Warto o tym pamiętać, bo to właśnie FPU pozwala komputerom liczyć z dużą dokładnością i szybkością wartości, których zwykła ALU by nie ogarnęła."
  },
  {
    "id": "inf04-751",
    "kat": "sql",
    "tresc": "Który z wymienionych poniżej przykładów stanowi system informacji przetwarzany przez system informatyczny?",
    "odpowiedzi": [
      "System PESEL",
      "System wentylacyjny w biurowcach",
      "System do monitorowania temperatury serwerów",
      "System zarządzania oświetleniem drogowym"
    ],
    "poprawna": 0,
    "wyjasnienie": "System PESEL (Powszechny Elektroniczny System Ewidencji Ludności) jest przykładem systemu informacji przetwarzanym przez system informatyczny, ponieważ gromadzi, przetwarza i udostępnia dane osobowe obywateli Polski. Jest to złożony system, który działa na bazie zintegrowanych baz danych, umożliwiający identyfikację osób, przydzielanie numerów PESEL oraz zarządzanie informacjami o statusie mieszkańców. System ten jest niezbędny dla organów administracji publicznej, umożliwiając im efektywne zarządzanie danymi obywateli w kontekście takich usług, jak wydawanie dowodów osobistych, rejestracja wyborców, a także w kontekście ochrony zdrowia i ubezpieczeń społecznych. PESEL jest zgodny z Europejskim Ogólnochronnym Rozporządzeniem o Ochronie Danych Osobowych (RODO), co dodatkowo podkreśla jego rolę jako kluczowego systemu informacyjnego w obiegu danych w Polsce. Przykłady zastosowań systemu PESEL obejmują obsługę wniosków o świadczenia socjalne oraz dostęp do e-usług, co świadczy o jego fundamentalnym znaczeniu w administrowaniu danymi ludnościowymi."
  },
  {
    "id": "inf04-752",
    "kat": "testy",
    "tresc": "Które z poniższych nie jest typem testu w programowaniu?",
    "odpowiedzi": [
      "Testy kompilacyjne",
      "Testy end-to-end",
      "Testy jednostkowe",
      "Testy integracyjne"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kompilacja jest etapem budowania programu, a nie odrębną metodą testowania, jak testy jednostkowe, integracyjne czy akceptacyjne, dlatego testy kompilacyjne nie są uznawanym rodzajem testów w programowaniu."
  },
  {
    "id": "inf04-753",
    "kat": "web",
    "tresc": "Który z poniższych elementów nie jest związany z architekturą mikroserwisów?",
    "odpowiedzi": [
      "Monolityczny kod źródłowy",
      "Komunikacja przez API",
      "Skalowalność poszczególnych usług",
      "Niezależne wdrażanie usług"
    ],
    "poprawna": 0,
    "wyjasnienie": "Monolityczny kod źródłowy to podejście, w którym wszystkie komponenty aplikacji są ze sobą ściśle powiązane i zintegrowane w jedną całość. W przeciwieństwie do architektury mikroserwisów, która pozwala na budowę systemów jako zbioru niezależnych usług, monolityczne podejście ogranicza możliwości rozwoju i skalowania aplikacji. W mikroserwisach poszczególne usługi mogą być rozwijane, wdrażane i skalowane niezależnie od siebie, co zwiększa elastyczność i skraca czas realizacji. Przykładem zastosowania architektury mikroserwisów może być serwis e-commerce, w którym oddzielne mikroserwisy obsługują płatności, zarządzanie produktami i wysyłkę. Dzięki temu, jeśli chcemy wprowadzić zmiany w systemie płatności, możemy to zrobić bez wpływu na inne obszary aplikacji. Warto również zauważyć, że podejście to umożliwia lepsze zarządzanie zespołami deweloperskimi, które mogą pracować równolegle nad różnymi usługami, co przyspiesza proces dostarczania wartości dla użytkowników."
  },
  {
    "id": "inf04-754",
    "kat": "bhp",
    "tresc": "Termin ryzyko zawodowe odnosi się do",
    "odpowiedzi": [
      "prawdopodobieństwa, że zdarzenia niepożądane związane z pracą spowodują straty, w szczególności negatywne skutki zdrowotne dla pracowników",
      "zagrożenia wypadkowego, które może wystąpić w miejscu pracy",
      "ciężkości skutków niepożądanych zdarzeń związanych z pracą",
      "efektów zagrożeń wypadkowych, jakie występują w miejscu zatrudnienia"
    ],
    "poprawna": 0,
    "wyjasnienie": "Pojęcie ryzyka zawodowego w branży BHP jest dość precyzyjnie zdefiniowane i, moim zdaniem, bardzo praktyczne. Chodzi tu właśnie o prawdopodobieństwo, że w wyniku zdarzeń niepożądanych w pracy pojawią się straty - najczęściej w postaci szkód zdrowotnych u pracowników, ale czasem też finansowych czy środowiskowych. To nie tylko sam fakt istnienia zagrożenia, ale ocena, czy i jak bardzo ono może się zaktualizować. W praktyce, np. w branży budowlanej czy energetycznej, ocena ryzyka zawodowego to podstawa organizacji bezpiecznej pracy. W Polsce normy PN-N-18002 i wytyczne Głównego Inspektoratu Pracy jasno mówią, że trzeba analizować zarówno prawdopodobieństwo wystąpienia zagrożenia, jak i potencjalne skutki. Co ciekawe, dla różnych zawodów i stanowisk ocena tego ryzyka może wyglądać zupełnie inaczej - czasem to analiza prostych czynności, czasem złożony audyt. Najlepsze firmy nie ograniczają się do szacowania samego zagrożenia, ale regularnie aktualizują ocenę ryzyka, szkolą pracowników i wdrażają środki zapobiegawcze. Moim zdaniem bez rzetelnej oceny ryzyka nie da się realnie podnieść bezpieczeństwa pracy - to taki fundament wszystkich dalszych działań. Warto zwracać uwagę, że ryzyko zawodowe zawsze wynika z kombinacji zagrożenia i prawdopodobieństwa, a nie tylko z obecności niebezpieczeństwa czy dotychczasowych wypadków."
  },
  {
    "id": "inf04-755",
    "kat": "algo",
    "tresc": "Który z algorytmów ma złożoność O(n²)?",
    "odpowiedzi": [
      "Bubble Sort",
      "Binary Search",
      "Merge Sort",
      "Dijkstra"
    ],
    "poprawna": 0,
    "wyjasnienie": "Bubble Sort to algorytm o złożoności O(n²), co oznacza, że jego czas wykonania rośnie kwadratowo wraz ze wzrostem liczby elementów wejściowych. Algorytm porównuje sąsiadujące elementy i zamienia je miejscami, jeśli są w złej kolejności. Proces ten powtarza się wielokrotnie, aż do uzyskania pełnego posortowania tablicy. Ze względu na swoją prostotę, Bubble Sort jest często wykorzystywany do nauki podstaw algorytmiki, ale w praktyce rzadko stosuje się go do sortowania dużych zbiorów danych, ponieważ jest nieefektywny w porównaniu do bardziej zaawansowanych algorytmów, takich jak QuickSort czy Merge Sort."
  },
  {
    "id": "inf04-756",
    "kat": "cpp",
    "tresc": "Który z operatorów w języku C++ służy do pobierania adresu zmiennej?",
    "odpowiedzi": [
      "&",
      "delete",
      ">",
      "*"
    ],
    "poprawna": 0,
    "wyjasnienie": "Wielka sprawa, że wiesz, że operator '&' w C++ jest do przypisywania adresów zmiennych. Dzięki temu możesz stworzyć wskaźnik, który wskazuje na konkretne miejsce w pamięci, co daje ci dużą moc do manipulowania wartościami. Używając tego operatora, możesz naprawdę dobrze zarządzać pamięcią i poprawić wydajność swojego kodu. Jest to kluczowe, zwłaszcza, gdy pracujesz z dynamiczną alokacją pamięci, albo kiedy iterujesz przez tablice czy tworzysz takie struktury jak listy czy drzewa. To narzędzie jest po prostu super ważne w programowaniu!"
  },
  {
    "id": "inf04-757",
    "kat": "algo",
    "tresc": "Co to jest algorytm QuickSort?",
    "odpowiedzi": [
      "Wydajny algorytm sortowania oparty na strategii 'dziel i zwyciężaj'",
      "Technika przeszukiwania grafu wszerz",
      "Algorytm wyszukiwania binarnego w posortowanej tablicy",
      "Metoda kompresji danych bez strat"
    ],
    "poprawna": 0,
    "wyjasnienie": "Algorytm QuickSort to jeden z najbardziej popularnych i efektywnych algorytmów sortowania, który opiera się na strategii 'dziel i zwyciężaj'. W praktyce działa w ten sposób, że wybiera element zwany pivotem (osią) i dzieli zbiór na dwie części: jeden z elementami mniejszymi od pivota, a drugi z elementami większymi. Następnie rekurencyjnie sortuje te podzbiory. QuickSort jest niezwykle szybki i wydajny, zwłaszcza dla dużych zbiorów danych, a jego średnia złożoność czasowa wynosi O(n log n). Używa się go w wielu aplikacjach, gdzie istotne jest szybkie przetwarzanie danych, takich jak sortowanie list w aplikacjach webowych czy organizacja danych w bazach. Warto jednak pamiętać, że w najgorszym przypadku, gdy pivot jest źle wybierany, złożoność może wynosić O(n^2), co występuje na przykład w przypadku już posortowanej tablicy. W kontekście praktycznym, dobre praktyki obejmują dobór odpowiedniej metody wyboru pivota, co może znacznie poprawić wydajność algorytmu."
  },
  {
    "id": "inf04-758",
    "kat": "algo",
    "tresc": "Jaką istotną właściwość ma algorytm rekurencyjny?",
    "odpowiedzi": [
      "Zawiera wywołanie samego siebie",
      "Jest podzielony na wiele niezwiązanych funkcji",
      "Wywołuje się wielokrotnie w jednej iteracji",
      "Funkcjonuje tylko w przypadku tablic dynamicznych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kluczową cechą algorytmu rekurencyjnego jest to, że zawiera on wywołanie samego siebie. Rekurencja pozwala na eleganckie i zwięzłe rozwiązanie problemów, które można podzielić na mniejsze, powtarzające się podproblemy. Każde wywołanie rekurencyjne zmniejsza złożoność problemu, aż do osiągnięcia przypadku bazowego, który kończy dalsze wywołania i rozpoczyna proces zwracania wyników w górę stosu wywołań. Rekurencja znajduje zastosowanie w algorytmach takich jak DFS (przeszukiwanie w głąb), sortowanie szybkie (QuickSort) oraz algorytmy obliczające wartości liczb Fibonacciego i silni."
  },
  {
    "id": "inf04-759",
    "kat": "algo",
    "tresc": "Jaką strukturę danych stosuje się w algorytmie BFS (przeszukiwanie wszerz)?",
    "odpowiedzi": [
      "Kolejka",
      "Graf",
      "Tablica",
      "Zbiór"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kolejka jest strukturą danych wykorzystywaną w algorytmie BFS (przeszukiwanie wszerz), co umożliwia przetwarzanie węzłów w kolejności ich dodania - zgodnie z zasadą FIFO (First In First Out). W BFS kolejka przechowuje kolejne wierzchołki do odwiedzenia, co pozwala na eksplorację grafu poziom po poziomie. Dzięki temu BFS jest idealny do znajdowania najkrótszej ścieżki w grafach nieskierowanych oraz przeszukiwania dużych przestrzeni stanów. Kolejka gwarantuje, że każdy wierzchołek jest odwiedzany w odpowiedniej kolejności, co czyni BFS algorytmem niezawodnym i wszechstronnym w zastosowaniach takich jak nawigacja, sieci komputerowe i sztuczna inteligencja."
  },
  {
    "id": "inf04-760",
    "kat": "algo",
    "tresc": "Jakie działania należy podjąć, aby uniknąć nieskończonej rekurencji w danej funkcji?",
    "odpowiedzi": [
      "Dodać warunek zakończenia w funkcji",
      "Rozszerzyć zakres zmiennych globalnych",
      "Wykorzystać automatyczny debugger w kompilatorze",
      "Zastosować iterację zamiast rekurencji"
    ],
    "poprawna": 0,
    "wyjasnienie": "Warunek stopu to taki kluczowy element w rekurencji, który właściwie mówi, kiedy funkcja powinna przestać się wywoływać. Jak masz ten warunek, to funkcja wraca z wynikiem zamiast kręcić się w kółko, co mogłoby prowadzić do jakiegoś szaleństwa, tzn. przepełnienia stosu. Myślę, że warto zwrócić uwagę, że dodanie tego warunku to naprawdę podstawowa sprawa w programowaniu, bo bez niego wszystko może się posypać i przestanie działać tak, jak powinno."
  },
  {
    "id": "inf04-761",
    "kat": "web",
    "tresc": "Który z poniższych elementów HTML5 służy do rysowania grafiki?",
    "odpowiedzi": [
      "<canvas>",
      "<graphic>",
      "<draw>",
      "<svg>"
    ],
    "poprawna": 0,
    "wyjasnienie": "Element HTML5 <canvas> jest kluczowym narzędziem do rysowania grafiki w przeglądarkach internetowych. Umożliwia programistom tworzenie dwuwymiarowych i trójwymiarowych grafik w sposób dynamiczny, wykorzystując JavaScript. Przykładem zastosowania <canvas> jest tworzenie gier, animacji, wizualizacji danych oraz interaktywnych wykresów. Dzięki API dla elementu canvas, programiści mają możliwość rysowania kształtów, linii, tekstu oraz obrazów, co otwiera szerokie możliwości w zakresie projektowania interfejsów użytkownika. Warto również zwrócić uwagę na to, że stosowanie <canvas> zgodnie z najlepszymi praktykami programistycznymi, takimi jak efektywne zarządzanie pamięcią i optymalizacja renderowania, pozwala na osiąganie płynnych animacji i wysokiej jakości grafik. Co więcej, <canvas> jest wspierany przez wszystkie nowoczesne przeglądarki, co zapewnia dużą zgodność i dostępność."
  },
  {
    "id": "inf04-762",
    "kat": "sql",
    "tresc": "Co to jest kontener Docker?",
    "odpowiedzi": [
      "Lekka, samodzielna jednostka oprogramowania, która zawiera wszystko, co aplikacja potrzebuje do uruchomienia",
      "Narzędzie do automatycznego testowania interfejsów użytkownika",
      "System zarządzania bazami danych NoSQL",
      "Graficzny interfejs do zarządzania kodem aplikacji webowych"
    ],
    "poprawna": 0,
    "wyjasnienie": "Kontener Docker to lekka, samodzielna jednostka oprogramowania, która zawiera wszystko, co aplikacja potrzebuje do uruchomienia: kod, biblioteki, zmienne środowiskowe oraz inne zależności. Dzięki wykorzystaniu technologii wirtualizacji na poziomie systemu operacyjnego, kontenery są bardziej efektywne i oszczędne w użyciu zasobów w porównaniu do tradycyjnych maszyn wirtualnych. Przykładem zastosowania kontenerów Docker jest rozwój aplikacji webowych, gdzie różne mikroserwisy mogą być uruchamiane w osobnych kontenerach, co pozwala na łatwe skalowanie oraz zarządzanie nimi. W praktyce, kontenery umożliwiają programistom szybkie uruchamianie środowisk testowych i produkcyjnych, a także ułatwiają ciągłą integrację i ciągłe wdrażanie (CI/CD), co jest zgodne z najlepszymi praktykami DevOps. W kontekście zarządzania infrastrukturą, kontenery zapewniają spójność środowiska, eliminując problemy związane z \"działa na moim komputerze\"."
  },
  {
    "id": "inf04-763",
    "kat": "web",
    "tresc": "Jakie elementy zostaną wyświetlone w przeglądarce po wykonaniu kodu źródłowego stworzonego za pomocą dwóch funkcjonalnie równoważnych fragmentów? KOD W ANGULAR:",
    "odpowiedzi": [
      "Trzy paragrafy, każdy odpowiadający kolejnemu elementowi tablicy tags.",
      "Jeden paragraf z pierwszym elementem tablicy tags.",
      "Trzy paragrafy, w każdym z nich tekst o treści: {tag}.",
      "Jeden paragraf zawierający wszystkie elementy tablicy tags w kolejności."
    ],
    "poprawna": 0,
    "wyjasnienie": "Kod generuje trzy paragrafy, każdy z kolejnym elementem tablicy tags. Jest to standardowy sposób iteracji po elementach tablicy i renderowania ich jako oddzielnych elementów HTML. W praktyce, takie podejście jest szeroko stosowane w aplikacjach frontendowych, gdzie dynamicznie tworzone elementy interfejsu użytkownika są generowane na podstawie tablic lub list danych. Każdy element tablicy jest iterowany i osobno przekształcany w znacznik HTML, co pozwala na łatwe zarządzanie i aktualizowanie treści strony w czasie rzeczywistym. To podejście jest zgodne z najlepszymi praktykami dotyczącymi manipulacji DOM i zapewnia wysoką wydajność aplikacji.",
    "trescHtml": "Jakie elementy zostaną wyświetlone w przeglądarce po wykonaniu kodu źródłowego stworzonego za pomocą dwóch funkcjonalnie równoważnych fragmentów? KOD W ANGULAR: <pre>tags: string[] = [&#x27;tag1&#x27;, &#x27;tag2&#x27;, &#x27;tag3&#x27; ];\n// ...\n&lt;p *ngFor=&quot;let tag of tags&quot;&gt; {{tag}} &lt;/p&gt;\r</pre> KOD W REACT.JS: <pre>state = {   tags: [&#x27;tag1&#x27;, &#x27;tag2&#x27;, &#x27;tag3&#x27;]   };\n// ...   /* w instrukcji return metody render */\n&lt;React.Fragment&gt;\n  { this.state.tags.map(tag =&gt; &lt;p key={tag}&gt;{tag}&lt;/p&gt;) }\n&lt;/React.Fragment&gt;\r</pre>"
  },
  {
    "id": "inf04-764",
    "kat": "cpp",
    "tresc": "W zaprezentowanym fragmencie kodu występuje błąd logiczny. Na czym on polega?",
    "odpowiedzi": [
      "Nieprawidłowym warunku pętli, który sprawia, że pętla jest nieskończona.",
      "Niewłaściwym warunku pętli, co powoduje, że pętla nigdy się nie wykona.",
      "Braku zainicjowania zmiennej x, co powoduje, że zmienna nie ma wartości początkowej.",
      "Niepoprawnym użyciu funkcji cout, co skutkuje tym, że zmienna jest wczytywana w pętli."
    ],
    "poprawna": 0,
    "wyjasnienie": "Warunek x!=0 || x!=5 jest spełniony dla każdej wartości x, ponieważ liczba nie może jednocześnie być równa i 0, i 5, więc przynajmniej jeden z warunków zawsze jest prawdziwy, a pętla nigdy się nie zakończy i działa nieskończenie.",
    "trescHtml": "W zaprezentowanym fragmencie kodu występuje błąd logiczny. Na czym on polega?<br><br><pre>int x = 0;\nwhile (x != 0 || x != 5) {\n  std::cout &lt;&lt; x &lt;&lt; &quot; &quot;;\n  x++;\n}</pre>"
  }
];
