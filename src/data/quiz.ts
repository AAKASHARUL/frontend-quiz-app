import { type Question } from '../types/quiz'

export const questions: Question[] = [
  {
    id: 'q1',
    prompt: 'What sound does a cat make?',
    options: [
      { id: 'o1', label: 'Bhau-Bhau' },
      { id: 'o2', label: 'Meow-Meow' },
      { id: 'o3', label: 'Oink-Oink' },
    ],
    correctOptionId: 'o2',
  },
  {
    id: 'q2',
    prompt: 'What would you probably find in your fridge?',
    options: [
      { id: 'o4', label: 'Shoes' },
      { id: 'o5', label: 'Ice Cream' },
      { id: 'o6', label: 'Books' },
    ],
    correctOptionId: 'o5',
  },
  {
    id: 'q3',
    prompt: 'How many stars are in the sky?',
    options: [
      { id: 'o7', label: 'Two' },
      { id: 'o8', label: 'Infinite' },
      { id: 'o9', label: 'One Hundred' },
    ],
    correctOptionId: 'o8',
  },
  {
    id: 'q4',
    prompt: 'What color are bananas?',
    options: [
      { id: 'o10', label: 'Blue' },
      { id: 'o11', label: 'Yellow' },
      { id: 'o12', label: 'Red' },
    ],
    correctOptionId: 'o11',
  },
  {
    id: 'q5',
    prompt: 'Pick the odd one out.',
    options: [
      { id: 'o13', label: 'Apple' },
      { id: 'o14', label: 'Orange' },
      { id: 'o15', label: 'Laptop' },
    ],
    correctOptionId: 'o15',
  },
]

