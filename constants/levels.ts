import { Level } from '../types';

export const LEVELS: Level[] = [
  // PART 0: TUTORIAL
  { 
    id: 0, 
    name: "Boot Sequence: Tutorial", 
    type: 'sequence', 
    description: "Learn the basics of the system. This is your first step.",
    content: ['f j f j d k d k s l s l a ; a ;'],
    isTutorial: true,
  },
  
  // PART 1: HOME ROW
  { id: 1, name: "Home Row: F J", type: 'sequence', description: "Index fingers. Keep them on F and J.", content: ['f j fj jf ff jj f j fj jf'] },
  { id: 2, name: "Home Row: D K", type: 'sequence', description: "Middle fingers. Practice D and K.", content: ['d k dk kd dd kk d k dk kd'] },
  { id: 3, name: "Home Row: S L", type: 'sequence', description: "Ring fingers. Practice S and L.", content: ['s l sl ls ss ll s l sl ls'] },
  { id: 4, name: "Home Row: A ;", type: 'sequence', description: "Pinky fingers. Practice A and ;.", content: ['a ; a; ;a aa ;; a ; a; ;a'] },
  { id: 5, name: "Home Row: Review", type: 'sequence', description: "Combine f, j, d, k, s, l, a, ;.", content: ['asdf jkl;', 'fad ask lad;', 'a sad lad; a fall;'] },
  { id: 6, name: "Home Row Words", type: 'words', description: "Make words with the first 8 keys.", content: ['a', 'ad', 'add', 'ads', 'ask', 'all', 'as', 'dad', 'fad', 'fall', 'flask', 'flak', 'lad', 'lads', 'sad', 'salsa', 'lass', 'alas'] },
  { id: 7, name: "Home Row: G H", type: 'sequence', description: "Extend your index fingers to G and H.", content: ['g h fg jg hf jh gh hg gg hh'] },
  { id: 8, name: "Home Row Mastery", type: 'words', description: "All home row keys. Build your rhythm.", content: ['dash', 'gas', 'fad', 'glad', 'flash', 'half', 'gals', 'flag', 'jags', 'shad', 'shall', 'ash', 'saga', 'haggle'] },

  // PART 2: TOP ROW
  { id: 9, name: "Top Row: E I", type: 'sequence', description: "Reach up with your middle fingers for E and I.", content: ['e i de ki ed ik ee ii deki'] },
  { id: 10, name: "Top Row: R U", type: 'sequence', description: "Reach up with your index fingers for R and U.", content: ['r u fr ju ru fr ee ii ru'] },
  { id: 11, name: "Top & Home Words", type: 'words', description: "Practice words with E, I, R, U and the home row.", content: ['are', 'air', 'ark', 'die', 'disk', 'due', 'duke', 'ear', 'era', 'far', 'fire', 'fur', 'hike', 'ire', 'jar', 'like', 'read', 'ride', 'rise', 'sire', 'sure', 'true'] },
  { id: 12, name: "Top Row: T Y", type: 'sequence', description: "Extend your index fingers for T and Y.", content: ['t y ft jy ty ft yj tt yy'] },
  { id: 13, name: "Top Row: W O", type: 'sequence', description: "Reach up with ring fingers for W and O.", content: ['w o sw lo wo sw ol ww oo'] },
  { id: 14, name: "Top Row: Q P", type: 'sequence', description: "Reach up with pinky fingers for Q and P.", content: ['q p aq ;p qp aq p; qq pp'] },
  { id: 15, name: "Top & Home Words 2", type: 'words', description: "Practice words with all top and home row keys.", content: ['water', 'power', 'type', 'query', 'tree', 'for', 'you', 'the', 'is', 'that', 'with', 'word', 'look', 'prior', 'quiet', 'error', 'write', 'letter'] },

  // PART 3: BOTTOM ROW
  { id: 16, name: "Bottom Row: N M", type: 'sequence', description: "Reach down with index fingers for N and M.", content: ['n m jn jm nn mm jn jm'] },
  { id: 17, name: "Bottom Row: V C", type: 'sequence', description: "Reach down for V (index) and C (middle).", content: ['v c fv dc vc fv dc vv cc'] },
  { id: 18, name: "All Rows Words", type: 'words', description: "Combine all three rows to type words.", content: ['and', 'man', 'can', 'van', 'cat', 'car', 'very', 'many', 'come', 'from', 'have', 'move', 'name', 'over', 'voice', 'active'] },
  { id: 19, name: "Bottom Row: X Z", type: 'sequence', description: "Reach down for X (ring) and Z (pinky).", content: ['x z sx az xz sx az xx zz'] },
  { id: 20, name: "Bottom Row: , . /", type: 'sequence', description: "Practice the main punctuation keys.", content: [', . / k, l. ;/ ,. /'] },
  { id: 21, name: "Three-Row Mastery", type: 'words', description: "A comprehensive review of all letters.", content: ['quick', 'brown', 'fox', 'jumps', 'over', 'the', 'lazy', 'dog', 'pack', 'my', 'box', 'with', 'five', 'dozen', 'liquor', 'jugs'] },

  // PART 4: ADVANCED
  { id: 22, name: "Capitals (Shift)", type: 'words', description: "Practice using the Shift key for capital letters.", content: ['The', 'Matrix', 'has', 'you', 'Follow', 'the', 'white', 'rabbit', 'I', 'know', 'Kung', 'Fu', 'Woah'] },
  { id: 23, name: "Numbers", type: 'chars', description: "Practice the number row.", content: "1234567890".split('') },
  { id: 24, name: "Symbols", type: 'sequence', description: "Practice common programming symbols.", content: ['() => {}', '[]', '!=', '===', `""`, "''", '&&', '||', '<div>'] },
  { id: 25, name: "Sentence Practice", type: 'sequence', description: "Type full sentences to build stamina and accuracy.", content: ['There is a difference between knowing the path and walking the path.', 'The quick brown fox jumps over the lazy dog.'] },
  { id: 26, "name": "Code Practice", "type": "sequence", "description": "Practice with common code syntax.", "content": ["const matrix = new Reality();", "if (knowsKungFu) { agent.evade(); }", "export default function Neo() { return <div>Woah</div>; }"] },
];