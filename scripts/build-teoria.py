#!/usr/bin/env python3
"""Importuje bank INF.04 z publicznych plików quizu Ogarnij Egzamin."""
import json
import re
from collections import Counter
from html import escape, unescape
from pathlib import Path
from tempfile import NamedTemporaryFile
from urllib.error import HTTPError
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://ogarnijegzamin.pl"
R2_ORIGIN = "https://pub-bf64d570b3ab4d7b8df0c4ffe64d014e.r2.dev"
DESTINATION = ROOT / "src/data/theory.ts"
MEDIA_PREFIX = "/theory-images/ogarnij/"
MEDIA_TYPES = {".jpg": "image/jpeg", ".png": "image/png", ".mp4": "video/mp4"}
MEDIA_PATH = re.compile(r"/images/[a-zA-Z0-9_-]+\.(?:jpg|png|mp4)\Z")
CODE_BLOCK = re.compile(r"(<pre\b[^>]*>.*?</pre\s*>)", re.IGNORECASE | re.DOTALL)
LAYOUT_TAG = re.compile(r"(</?(?:br|table|thead|tbody|tr|th|td|code)(?=[\s/>])[^>]*>)", re.IGNORECASE)
BLOCK_START = re.compile(r"<(?:pre|table)\b", re.IGNORECASE)

# Kolejność = priorytet (pierwsze trafienie wygrywa).
RULES = [
    ("bhp", ["wypadek przy pracy", "wypadku", "natężenie dźwięku", "bhp",
             "ergonom", "zagrożen", "ochrony zbiorowej", "ochrona zbiorowa",
             "prawa autorskie", "niezbywalne", "majątkowe", "osobiste",
             "rodo", "danych osobowych", "creative commons", "niejawne",
             "stanowisku pracy", "pierwsza pomoc", "resuscyta", "p.poż", "przeciwpożarow",
             "poszkodowan", "pozycji bocznej", "gaśnic", "alarmow"]),
    ("sql", ["sql", "baza danych", "bazodan", "nosql", "relacyjn", "orm",
             "tabela", "rekord", "klucz główny", "klucz obcy", "zapytanie",
             "select", "normalizac", "encja", "atrybut", "relacja"]),
    ("testy", ["testów", "testy", "testu", "testowanie", "testowania",
               "asercj", "assert", "arrange", "selenium", "postman", "jira",
               "tdd", "debug", "przypadek testowy", "scenariusz testowy",
               "plan testów", "błędu w kodzie", "błąd w kodzie", "walidacja kodu",
               "dokumentacja test", "dokumentacja wdrożen", "instrukcj",
               "optymalizacji kodu", "optymalizacj", "refaktoryz",
               "jakości kodu", "wydajności aplikacji", "obciążeniowe",
               "użyteczności", "prototypu interfejsu"]),
    ("mobile", ["mobiln", "android", "ios", "swift", "kotlin", "google play",
                "app store", "sklepie", "emulator", "genymotion", "xcode",
                "layout", "widżet", "aktywności", "activity", "responsive",
                "komórk"]),
    ("sieci", ["sieci", "sieć", "dns", "tcp", "udp", "ipv4", "ipv6",
               "adres ip", "adresy ip", "numer ip", "router",
               "modem", "ethernet", "wifi", "wi-fi", "wlan", "protok",
               "maska podsieci", "podsiec", "brama domyślna", "firewall",
               "zapora", "transmisj", "kabel", "topologi",
               "skrętk", "światłow", "smtp", "ftp",
               "dhcp", "ransomware", "phishing", "malware", "trojan",
               "antywirus", "wirus", "klucze publiczn"]),
    ("sprzet", ["procesor", "cpu", "pamięć", "pamięci", "dysk", "ssd", "hdd",
                "druk", "skaner", "płyta główna", "bios", "uefi", "zasilacz",
                "karta graficzna", "monitor", "komputer", "urządzeni",
                "peryfer", "sprzęt", "usb", "taktow", "gniazd", "twardy",
                "laptop", "analogow", "mikrokontroler"]),
    ("web", ["http", "html", "css", "javascript", "react", "angular",
             "jquery", "ciastecz", "cookie", "sesj", "xss", "api", "rest",
             "json", "xml", "node.js", "django", "asp.net", "e-commerce",
             "sklep internetowy", "websocket", "local storage", "spa",
             "single page", "framework", "bootstrap", "przeglądark",
             "serwer", "hosting", "domena", "url", "frontend", "backend",
             "fullstack", "webowa", "webowej", "witryn", "portal"]),
    ("projekt", ["git ", "github", "gitlab", "repozytor", "kontrola wersji",
                 "wersjonow", "scrum", "agile", "kanban", "sprint",
                 "cykl życia", "wytwarzani", "metodolog", "etap",
                 "pull request", "merge", "zasobów ludzkich",
                 "wymagań", "gantt", "kamień milowy",
                 "harmonogram", "ryzyka projektu", "budżetu"]),
    ("oop", ["klasa", "obiekt", "dziedzicz", "polimorfizm", "enkapsulacja",
             "hermetyzacja", "interfejs", "abstrakcyjn", "konstruktor",
             "wirtualn", "getter", "setter", "delegat", "dry", "solid",
             "kiss", "yagni", "wzorzec", "mvc", "obserwator", "iterator",
             "szablon", "refleksja", "indexer", "przeciąż", "przesłonię",
             "statyczn", "prywatne pole", "publiczne", "protected",
             "agregacj", "kompozycj", "uml", "diagram klas", "c#",
             "wyjątk", "exception"]),
    ("algo", ["algorytm", "sortowan", "dijkstr", "kruskal", "stos", "kolejka",
              "fifo", "lifo", "złożoność", "rekurencj", "rekursj", "drzewo",
              "graf", "quicksort", "bąbelkow", "wstawianie", "wybieranie",
              "binarn", "heksadecymal", "szesnastkow", "ósemkow", "systemów liczb",
              "schemat blokowy", "pseudokod", "iteracj", "wartownik",
              "przeszukiwanie", "wyszukiwanie", "kopiec", "hash", "szyfr",
              "szyfrowanie", "minimalne drzewo", "najkrótsz"]),
]
FALLBACK = "cpp"  # języki/kod ogólny: typy, pętle, operatory, kompilatory...


def category(title, answers):
    for text in (title, " ".join(answers)):
        text = text.lower()
        for cid, words in RULES:
            if any(word in text for word in words):
                return cid
    return FALLBACK


def decode(text):
    return unescape(unescape(text)).replace("\r\n", "\n")


def plain(text):
    return decode(re.sub(r"<br\s*/?>", "\n", text, flags=re.IGNORECASE)).strip()


def layout_tag(tag):
    name = re.match(r"</?([a-z]+)", tag, re.IGNORECASE)[1].lower()
    if tag.startswith("</"):
        return f"</{name}>"
    if name not in ("th", "td"):
        return f"<{name}>"
    spans = re.findall(r'\b(colspan|rowspan)="([1-9][0-9]?)"', tag, re.IGNORECASE)
    attributes = "".join(f' {key.lower()}="{value}"' for key, value in spans)
    return f"<{name}{attributes}>"


def format_question(text):
    if not BLOCK_START.search(text) and "<code>" not in text:
        return plain(text), None

    segments = CODE_BLOCK.split(text)
    html = []
    for index, segment in enumerate(segments):
        if index % 2:
            code = re.sub(r"^<pre\b[^>]*>|</pre\s*>$", "", segment, flags=re.IGNORECASE)
            html.append("<pre>" + escape(decode(code)) + "</pre>")
            continue
        parts = LAYOUT_TAG.split(segment)
        html.extend(layout_tag(part) if i % 2 else escape(decode(part)) for i, part in enumerate(parts))

    title = BLOCK_START.split(text, maxsplit=1)[0]
    return plain(LAYOUT_TAG.sub(" ", title)) or plain(LAYOUT_TAG.sub(" ", CODE_BLOCK.sub(" ", text))), "".join(html)


def request(url, method="GET"):
    return urlopen(Request(url, headers={"User-Agent": "INF04-Portal/1.0"}, method=method), timeout=30)


def load_json_asset(filename, variable):
    with request(f"{ORIGIN}/data/quizy/{filename}") as response:
        body = response.read().decode("utf-8-sig").strip()
    prefix = f"var {variable}="
    if not body.startswith(prefix) or not body.endswith(";"):
        raise ValueError(f"Nieoczekiwany format {filename}")
    return json.loads(body[len(prefix):-1])


def question_media(path):
    if not MEDIA_PATH.fullmatch(path):
        raise ValueError(f"Nieobsługiwana ścieżka multimediów: {path!r}")
    name = Path(path).name
    expected = MEDIA_TYPES[Path(path).suffix]
    key = MEDIA_PREFIX + name
    url = R2_ORIGIN + key
    try:
        with request(url, method="HEAD") as response:
            if response.headers.get_content_type() != expected or int(response.headers.get("Content-Length", 0)) <= 0:
                raise ValueError(f"Nieprawidłowe multimedia w R2: {key}")
    except HTTPError as error:
        if error.code == 404:
            raise ValueError(f"Wgraj {path} do bucketa inf04 pod kluczem {key.lstrip('/')} i ponów import.") from error
        raise
    return {"kind": "video" if expected == "video/mp4" else "image", "src": url}


def write_atomic(path, data):
    with NamedTemporaryFile(dir=path.parent, delete=False) as handle:
        temporary = Path(handle.name)
    try:
        temporary.write_bytes(data)
        temporary.replace(path)
    finally:
        temporary.unlink(missing_ok=True)


def main():
    questions = load_json_asset("INF_04.js", "QUIZ_Q")
    explanations = load_json_asset("INF_04_expl.js", "QUIZ_EXPL")
    ids = [question["id"] for question in questions]
    if len(ids) < 40 or ids != list(range(1, len(ids) + 1)) or set(explanations) != set(map(str, ids)):
        raise ValueError("Bank i wyjaśnienia muszą zawierać ten sam, pełny zakres identyfikatorów")

    output = []
    for question in questions:
        qid = question["id"]
        title, html = format_question(question["question"])
        answers = [plain(answer) for answer in question["answers"]]
        explanation = plain(explanations[str(qid)])
        if not title or not explanation or len(answers) != 4 or len(set(answers)) != 4 or not all(answers):
            raise ValueError(f"Niepełne pytanie {qid}")
        if question.get("alsoCorrect") or len(question["images"]) > 1:
            raise ValueError(f"Nieobsługiwany format pytania {qid}")

        entry = {
            "id": f"inf04-{qid}",
            "kat": category(title, answers),
            "tresc": title,
            "odpowiedzi": answers,
            "poprawna": 0,
            "wyjasnienie": explanation,
        }
        if html:
            entry["trescHtml"] = html
        if question["images"]:
            entry["media"] = question_media(question["images"][0])
        output.append(entry)

    source = DESTINATION.read_text(encoding="utf-8")
    prefix, marker, _ = source.partition("export const THEORY_QUESTIONS: TheoryQuestion[] = ")
    if not marker:
        raise ValueError(f"Brak tablicy pytań w {DESTINATION}")
    source = prefix + marker + json.dumps(output, ensure_ascii=False, indent=2) + ";\n"
    write_atomic(DESTINATION, source.encode("utf-8"))
    media_count = sum("media" in question for question in output)
    print(f"Zapisano {len(output)} pytań i {media_count} adresów multimediów z R2.")
    print("Kategorie", dict(Counter(question["kat"] for question in output)))


if __name__ == "__main__":
    main()
