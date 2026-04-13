const translations = {
  //declaring the function , language and word meanings.
  malay: {
    morning: 'pagi',
    sleep: 'tidur',
    eat: 'makan',
  },
  urdu: {
    morning: 'subah',
    sleep: 'sojao',
    eat: 'khao',
  },
};
//exxport the function above that has "language " and " suspeected input text"
export function translate(language, inputText) {
// look into the language , look for the word that user has input . if it matches with any of the words under the language . return the translation of it  
  const word = translations[language][inputText];
  return word;
}
