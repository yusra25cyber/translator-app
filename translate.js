const translations = {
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

export function translate(language, inputText) {
  const word = translations[language][inputText];
  return word;
}
