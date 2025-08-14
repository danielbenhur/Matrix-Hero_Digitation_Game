
import { Level } from '../types';

const homeRow = 'asdfjkl;';
const homeRowExtended = 'asdfghjkl;';
const topRow = 'qweruiop';
const topRowExtended = 'qwertyuiop';
const bottomRow = 'zxcvnm,./';
const bottomRowExtended = 'zxcvbnm,./';
const numbers = '1234567890';

export const LEVELS: Level[] = [
  {
    id: 1,
    name: "Home Row: Basics",
    description: "Focus on the core home row keys.",
    chars: homeRow.split(''),
  },
  {
    id: 2,
    name: "Home Row: Extended",
    description: "Adds 'g' and 'h' to the home row.",
    chars: homeRowExtended.split(''),
  },
  {
    id: 3,
    name: "Top Row",
    description: "Practice the upper row of keys.",
    chars: topRow.split(''),
  },
  {
    id: 4,
    name: "Top Row: Extended",
    description: "Complete the top row with 't' and 'y'.",
    chars: topRowExtended.split(''),
  },
  {
    id: 5,
    name: "Bottom Row",
    description: "Learn the bottom row of keys.",
    chars: bottomRow.split(''),
  },
  {
    id: 6,
    name: "All Letters",
    description: "Combines all letter rows.",
    chars: (homeRowExtended + topRowExtended + bottomRowExtended).split(''),
  },
  {
    id: 7,
    name: "Numbers",
    description: "Practice typing numbers.",
    chars: numbers.split(''),
  },
  {
    id: 8,
    name: "Shift Practice",
    description: "Capital letters and symbols.",
    chars: 'ASDFGHJKL:QWERTYUIOP{}ZXCVBNM<>?~!@#$%^&*()_+'.split(''),
  },
  {
    id: 9,
    name: "Common Words",
    description: "Type common English words.",
    chars: ['the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'I', 'it', 'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at'],
  },
   {
    id: 10,
    name: "Code Snippets",
    description: "Practice with common code syntax.",
    chars: ['const', 'let', 'var', 'function', '=>', '()', '{}', '[]', '<div>', 'import', 'export', 'default', 'React.FC'],
  },
];
