// Pig Latin Converter Function
// Pig Latin Konverter Funktion

// Function to convert a sentence to Pig Latin
// Funktion zum Konvertieren eines Satzes in Pig Latin
function pigIt(str) {
  // Split the sentence into individual words
  // Teile den Satz in einzelne Wörter auf
  var words = str.split(' ');
  
  // Create an empty array to store the converted words
  // Erstelle ein leeres Array, um die konvertierten Wörter zu speichern
  var result = [];
  
  // Loop through each word in the array
  // Durchlaufe jedes Wort im Array
  for (var i = 0; i < words.length; i++) {
    // Get the current word
    // Hole das aktuelle Wort
    var word = words[i];
    
    // Check if the word is a letter (not punctuation)
    // Prüfe, ob das Wort ein Buchstabe ist (keine Satzzeichen)
    if (word.match(/[a-zA-Z]/)) {
      // Get the first letter of the word
      // Hole den ersten Buchstaben des Wortes
      var firstLetter = word[0];
      
      // Get the rest of the word (everything except the first letter)
      // Hole den Rest des Wortes (alles außer dem ersten Buchstaben)
      var restOfWord = word.slice(1);
      
      // Create the Pig Latin word: rest + first letter + "ay"
      // Erstelle das Pig Latin Wort: Rest + erster Buchstabe + "ay"
      var pigLatinWord = restOfWord + firstLetter + 'ay';
      
      // Add the converted word to the result array
      // Füge das konvertierte Wort zum Ergebnis-Array hinzu
      result.push(pigLatinWord);
    } else {
      // If it's punctuation, keep it as is
      // Wenn es ein Satzzeichen ist, behalte es so wie es ist
      result.push(word);
    }
  }
  
  // Join all words back together with spaces
  // Füge alle Wörter wieder mit Leerzeichen zusammen
  return result.join(' ');
}

// Test the function with the first example
// Teste die Funktion mit dem ersten Beispiel
console.log(pigIt('Pig latin is cool'));
// Expected output: 'igPay atinlay siay oolcay'
// Erwartete Ausgabe: 'igPay atinlay siay oolcay'

// Test the function with the second example
// Teste die Funktion mit dem zweiten Beispiel
console.log(pigIt('Hello world !'));
// Expected output: 'elloHay orldway !'
// Erwartete Ausgabe: 'elloHay orldway !'
