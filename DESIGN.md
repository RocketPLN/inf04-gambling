# Wygląd portalu INF.04

Portal służy do wyszukiwania arkuszy, pracy z egzaminem praktycznym i ćwiczenia teorii.

## Kolory i typografia

Paletę definiuje `src/index.css`. Motyw podąża za ustawieniem systemu do czasu wyboru użytkownika. Przełącznik w nagłówku zapisuje wybór pod kluczem `inf04.theme`.

| Zastosowanie | Token | Jasny | Ciemny |
| --- | --- | --- | --- |
| Tło strony | `papier` | `#f6f5f0` | `#131c19` |
| Tło karty | `kartka` | `#fdfdf9` | `#1a2722` |
| Tekst | `atrament` | `#1d2822` | `#edf4ee` |
| Tekst pomocniczy | `grafit` | `#526259` | `#abbbb0` |
| Obramowanie | `linia` | `#d6ddd4` | `#364a40` |
| Główna akcja, link i fokus | `urzad` | `#235e4f` | `#a1ddc2` |
| Tło nagłówka | `nav` | `#19382e` | `#1d3028` |

`doba` oznacza powodzenie, `pieczatka` błąd, a `sygnal` ostrzeżenie. Ich odpowiedniki z przyrostkiem `-tlo` nadają tło komunikatom. Tekst na pełnym tle głównego przycisku ma kolor `primary-foreground`.

IBM Plex Sans obsługuje nagłówki, treść i elementy sterujące. IBM Plex Mono wyróżnia kody kryteriów i dane liczbowe. Teksty interfejsu używają polskich znaków i pisowni zdaniowej. Przyciski opisują wykonywaną akcję.

## Układ i interakcje

Nagłówek łączy katalog, teorię i przełącznik motywu. Katalog pokazuje arkusze w wierszach. Na szerokim ekranie filtry są po lewej stronie katalogu, a na wąskim nad katalogiem.

Widok egzaminu ma spis treści obok podglądu PDF. Na wąskim ekranie odnośniki do sekcji znajdują się pod tytułem. W teorii wybór trybu poprzedza wybór puli. Na szerokim ekranie oba są obok siebie.

Fokus klawiatury jest widoczny, a ustawienie ograniczenia ruchu wyłącza efekty. Animacje i zamknięte sekcje reagują na działanie użytkownika.

## Kontrakty interfejsu

- Katalog zachowuje `id="grid"`. Stan filtrów jest zapisany w adresie i wraca z użytkownikiem do katalogu.
- Logo zachowuje klasę `site-logo`. `FungusWhisper` pojawia się na co piątej karcie i w wybranych sekcjach.
- `PdfViewer` renderuje strony i warstwę tekstową przez PDF.js. Lokalna kopia ma pierwszeństwo. Gdy jej brakuje, serwer pobiera arkusz z R2 przez `/pobierz/$examId`.
- Przyciski grup pozostawiają krótkie podświetlenie `.highlight-pulse` na podglądzie arkusza.
- Wyniki arkuszy pochodzą z danych kryteriów. Notatki i oznaczenia zachowują klucze `inf04.notes.<examId>` i `inf04.mark.<examId>`.
- Nazwy wariantów komponentów w `src/components/ui` stanowią kontrakt z ich wywołaniami.
