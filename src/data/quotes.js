export const quotes = [
  { text: 'She remembered who she was and the game changed.', author: 'Lalah Delia' },
  { text: 'Think like a queen. A queen is not afraid to fail. Failure is another stepping stone to greatness.', author: 'Oprah Winfrey' },
  { text: 'I am not afraid of storms, for I am learning how to sail my ship.', author: 'Louisa May Alcott' },
  { text: 'The question isn\'t who\'s going to let me; it\'s who\'s going to stop me.', author: 'Ayn Rand' },
  { text: 'Above all, be the heroine of your life, not the victim.', author: 'Nora Ephron' },
  { text: 'The most courageous act is still to think for yourself. Aloud.', author: 'Coco Chanel' },
  { text: 'Nothing is impossible. The word itself says "I\'m possible!"', author: 'Audrey Hepburn' },
  { text: 'People will never forget how you made them feel.', author: 'Maya Angelou' },
  { text: 'I am no bird; and no net ensnares me.', author: 'Charlotte Brontë' },
  { text: 'One is not born, but rather becomes, a woman.', author: 'Simone de Beauvoir' },
  { text: 'I have chosen to no longer be apologetic for my femaleness and my femininity.', author: 'Chimamanda Ngozi Adichie' },
  { text: 'You have power over your mind, not outside events. Realize this, and you will find strength.', author: 'Marcus Aurelius' },
  { text: 'Waste no more time arguing about what a good person should be. Be one.', author: 'Marcus Aurelius' },
  { text: 'We suffer more often in imagination than in reality.', author: 'Seneca' },
  { text: 'What stands in the way becomes the way.', author: 'Marcus Aurelius' },
  { text: 'We are what we repeatedly do. Excellence, then, is not an act but a habit.', author: 'Aristotle' },
  { text: 'Knowing yourself is the beginning of all wisdom.', author: 'Aristotle' },
  { text: 'There is no chance, no destiny, no fate, that can hinder the firm resolve of a determined soul.', author: 'Ella Wheeler Wilcox' },
  { text: 'It does not matter how slowly you go as long as you do not stop.', author: 'Confucius' },
  { text: 'Do not go where the path may lead; go instead where there is no path and leave a trail.', author: 'Ralph Waldo Emerson' },
  { text: 'She is water. Soft enough to offer life, tough enough to drown it away.', author: 'Rupi Kaur' },
  { text: 'I am a woman with thoughts and questions and shit to say.', author: 'Amy Schumer' },
  { text: 'The secret of getting ahead is getting started.', author: 'Mark Twain' },
  { text: 'I would rather die of passion than of boredom.', author: 'Émile Zola' },
]

export function getRandomQuote() {
  return quotes[Math.floor(Math.random() * quotes.length)]
}
