import { Level } from '../types';

export const LEVELS: Level[] = [
  // PART 0: TUTORIAL
  { 
    id: 0, 
    name: "Boot Sequence: Tutorial", 
    name_pt: "Sequência de Boot: Tutorial",
    type: 'sequence', 
    description: "Learn the basics of the system. This is your first step.",
    description_pt: "Aprenda o básico do sistema. Este é o seu primeiro passo.",
    content: ['f j f j d k d k s l s l a ; a ;'],
    isTutorial: true,
  },
  
  // PART 1: HOME ROW
  { id: 1, name: "Home Row: F J", name_pt: "Linha Guia: F J", type: 'sequence', description: "Index fingers. Keep them on F and J.", description_pt: "Dedos indicadores. Mantenha-os em F e J.", content: ['f j fj jf ff jj f j fj jf'] },
  { id: 2, name: "Home Row: D K", name_pt: "Linha Guia: D K", type: 'sequence', description: "Middle fingers. Practice D and K.", description_pt: "Dedos médios. Pratique D e K.", content: ['d k dk kd dd kk d k dk kd'] },
  { id: 3, name: "Home Row: S L", name_pt: "Linha Guia: S L", type: 'sequence', description: "Ring fingers. Practice S and L.", description_pt: "Dedos anelares. Pratique S e L.", content: ['s l sl ls ss ll s l sl ls'] },
  { id: 4, name: "Home Row: A ;", name_pt: "Linha Guia: A ;", type: 'sequence', description: "Pinky fingers. Practice A and ;.", description_pt: "Dedos mínimos. Pratique A e ;.", content: ['a ; a; ;a aa ;; a ; a; ;a'] },
  { id: 5, name: "Home Row: Review", name_pt: "Linha Guia: Revisão", type: 'sequence', description: "Combine f, j, d, k, s, l, a, ;.", description_pt: "Combine f, j, d, k, s, l, a, ;.", content: ['asdf jkl;', 'fad ask lad;', 'a sad lad; a fall;'] },
  { id: 6, name: "Home Row Words", name_pt: "Palavras da Linha Guia", type: 'words', description: "Make words with the first 8 keys.", description_pt: "Forme palavras com as 8 teclas iniciais.", content: ['a', 'ad', 'add', 'ads', 'ask', 'all', 'as', 'dad', 'fad', 'fall', 'flask', 'flak', 'lad', 'lads', 'sad', 'salsa', 'lass', 'alas'] },
  { id: 7, name: "Home Row: G H", name_pt: "Linha Guia: G H", type: 'sequence', description: "Extend your index fingers to G and H.", description_pt: "Estenda seus dedos indicadores para G e H.", content: ['g h fg jg hf jh gh hg gg hh'] },
  { id: 8, name: "Home Row Mastery", name_pt: "Domínio da Linha Guia", type: 'words', description: "All home row keys. Build your rhythm.", description_pt: "Todas as teclas da linha guia. Construa seu ritmo.", content: ['dash', 'gas', 'fad', 'glad', 'flash', 'half', 'gals', 'flag', 'jags', 'shad', 'shall', 'ash', 'saga', 'haggle'] },

  // PART 2: TOP ROW
  { id: 9, name: "Top Row: E I", name_pt: "Linha Superior: E I", type: 'sequence', description: "Reach up with your middle fingers for E and I.", description_pt: "Alcance para cima com os dedos médios para E e I.", content: ['e i de ki ed ik ee ii deki'] },
  { id: 10, name: "Top Row: R U", name_pt: "Linha Superior: R U", type: 'sequence', description: "Reach up with your index fingers for R and U.", description_pt: "Alcance para cima com os dedos indicadores para R e U.", content: ['r u fr ju ru fr ee ii ru'] },
  { id: 11, name: "Top & Home Words", name_pt: "Palavras: Linha Superior e Guia", type: 'words', description: "Practice words with E, I, R, U and the home row.", description_pt: "Pratique palavras com E, I, R, U e a linha guia.", content: ['are', 'air', 'ark', 'die', 'disk', 'due', 'duke', 'ear', 'era', 'far', 'fire', 'fur', 'hike', 'ire', 'jar', 'like', 'read', 'ride', 'rise', 'sire', 'sure', 'true'] },
  { id: 12, name: "Top Row: T Y", name_pt: "Linha Superior: T Y", type: 'sequence', description: "Extend your index fingers for T and Y.", description_pt: "Estenda seus dedos indicadores para T e Y.", content: ['t y ft jy ty ft yj tt yy'] },
  { id: 13, name: "Top Row: W O", name_pt: "Linha Superior: W O", type: 'sequence', description: "Reach up with ring fingers for W and O.", description_pt: "Alcance para cima com os dedos anelares para W e O.", content: ['w o sw lo wo sw ol ww oo'] },
  { id: 14, name: "Top Row: Q P", name_pt: "Linha Superior: Q P", type: 'sequence', description: "Reach up with pinky fingers for Q and P.", description_pt: "Alcance para cima com os dedos mínimos para Q e P.", content: ['q p aq ;p qp aq p; qq pp'] },
  { id: 15, name: "Top & Home Words 2", name_pt: "Palavras: Linha Superior e Guia 2", type: 'words', description: "Practice words with all top and home row keys.", description_pt: "Pratique palavras com todas as teclas das linhas superior e guia.", content: ['water', 'power', 'type', 'query', 'tree', 'for', 'you', 'the', 'is', 'that', 'with', 'word', 'look', 'prior', 'quiet', 'error', 'write', 'letter'] },

  // PART 3: BOTTOM ROW
  { id: 16, name: "Bottom Row: N M", name_pt: "Linha Inferior: N M", type: 'sequence', description: "Reach down with index fingers for N and M.", description_pt: "Alcance para baixo com os indicadores para N e M.", content: ['n m jn jm nn mm jn jm'] },
  { id: 17, name: "Bottom Row: V C", name_pt: "Linha Inferior: V C", type: 'sequence', description: "Reach down for V (index) and C (middle).", description_pt: "Alcance para baixo para V (indicador) e C (médio).", content: ['v c fv dc vc fv dc vv cc'] },
  { id: 18, name: "All Rows Words", name_pt: "Palavras de Todas as Linhas", type: 'words', description: "Combine all three rows to type words.", description_pt: "Combine as três linhas para digitar palavras.", content: ['and', 'man', 'can', 'van', 'cat', 'car', 'very', 'many', 'come', 'from', 'have', 'move', 'name', 'over', 'voice', 'active'] },
  { id: 19, name: "Bottom Row: X Z", name_pt: "Linha Inferior: X Z", type: 'sequence', description: "Reach down for X (ring) and Z (pinky).", description_pt: "Alcance para baixo para X (anelar) e Z (mínimo).", content: ['x z sx az xz sx az xx zz'] },
  { id: 20, name: "Bottom Row: , . /", name_pt: "Linha Inferior: , . /", type: 'sequence', description: "Practice the main punctuation keys.", description_pt: "Pratique as principais teclas de pontuação.", content: [', . / k, l. ;/ ,. /'] },
  { id: 21, name: "Three-Row Mastery", name_pt: "Domínio das Três Linhas", type: 'words', description: "A comprehensive review of all letters.", description_pt: "Uma revisão completa de todas as letras.", content: ['quick', 'brown', 'fox', 'jumps', 'over', 'the', 'lazy', 'dog', 'pack', 'my', 'box', 'with', 'five', 'dozen', 'liquor', 'jugs'] },

  // PART 4: ADVANCED
  { id: 22, name: "Capitals (Shift)", name_pt: "Maiúsculas (Shift)", type: 'words', description: "Practice using the Shift key for capital letters.", description_pt: "Pratique o uso da tecla Shift para letras maiúsculas.", content: ['The', 'Matrix', 'has', 'you', 'Follow', 'the', 'white', 'rabbit', 'I', 'know', 'Kung', 'Fu', 'Woah'] },
  { id: 23, name: "Numbers", name_pt: "Números", type: 'chars', description: "Practice the number row.", description_pt: "Pratique a linha dos números.", content: "1234567890".split('') },
  { id: 24, name: "Symbols", name_pt: "Símbolos", type: 'sequence', description: "Practice common programming symbols.", description_pt: "Pratique símbolos de programação comuns.", content: ['() => {}', '[]', '!=', '===', `""`, "''", '&&', '||', '<div>'] },
  { id: 25, name: "Sentence Practice", name_pt: "Prática de Frases", type: 'sequence', description: "Type full sentences to build stamina and accuracy.", description_pt: "Digite frases completas para ganhar resistência e precisão.", content: ['There is a difference between knowing the path and walking the path.', 'The quick brown fox jumps over the lazy dog.'] },
  { id: 26, "name": "Code Practice", "name_pt": "Prática de Código", "type": "sequence", "description": "Practice with common code syntax.", "description_pt": "Pratique com sintaxes de código comuns.", "content": ["const matrix = new Reality();", "if (knowsKungFu) { agent.evade(); }", "export default function Neo() { return <div>Woah</div>; }"] },
];
