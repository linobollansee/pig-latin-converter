# Pig Latin Converter

A simple JavaScript function that converts English sentences to Pig Latin.

## Description

This project implements a Pig Latin converter that transforms words by moving the first letter to the end and adding "ay". Punctuation marks are preserved in their original positions.

## How It Works

The conversion follows these rules:

1. Take the first letter of each word
2. Move it to the end of the word
3. Add "ay" to the end
4. Keep punctuation marks unchanged

## Usage

```javascript
pigIt("Pig latin is cool");
// Output: 'igPay atinlay siay oolcay'

pigIt("Hello world !");
// Output: 'elloHay orldway !'
```

## Running the Code

```bash
node pig-latin.js
```

## Implementation Details

The function:

- Splits the input sentence into individual words
- Checks each word to determine if it contains letters or is punctuation
- Applies the Pig Latin transformation to words containing letters
- Leaves punctuation marks unchanged
- Joins all words back together with spaces

---

# Pig Latin Konverter

Eine einfache JavaScript-Funktion, die englische Sätze in Pig Latin umwandelt.

## Beschreibung

Dieses Projekt implementiert einen Pig Latin Konverter, der Wörter transformiert, indem er den ersten Buchstaben ans Ende verschiebt und "ay" hinzufügt. Satzzeichen bleiben an ihrer ursprünglichen Position erhalten.

## Funktionsweise

Die Konvertierung folgt diesen Regeln:

1. Nimm den ersten Buchstaben jedes Wortes
2. Verschiebe ihn ans Ende des Wortes
3. Füge "ay" am Ende hinzu
4. Behalte Satzzeichen unverändert

## Verwendung

```javascript
pigIt("Pig latin is cool");
// Ausgabe: 'igPay atinlay siay oolcay'

pigIt("Hello world !");
// Ausgabe: 'elloHay orldway !'
```

## Code ausführen

```bash
node pig-latin.js
```

## Implementierungsdetails

Die Funktion:

- Teilt den Eingabesatz in einzelne Wörter auf
- Überprüft jedes Wort, um festzustellen, ob es Buchstaben enthält oder ein Satzzeichen ist
- Wendet die Pig Latin Transformation auf Wörter mit Buchstaben an
- Lässt Satzzeichen unverändert
- Fügt alle Wörter wieder mit Leerzeichen zusammen
