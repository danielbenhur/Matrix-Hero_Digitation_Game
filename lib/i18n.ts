import { Lang } from '../types';

const translations = {
  mainMenu_title: { en: 'Matrix Type Hero', pt: 'Matrix Type Hero' },
  mainMenu_subtitle: { en: 'Connect to the Source...', pt: 'Conecte-se à Fonte...' },
  mainMenu_jackIn: { en: 'J A C K _ I N', pt: 'C O N E C T A R' },
  mainMenu_settings: { en: 'Settings', pt: 'Configurações' },
  settings_title: { en: 'Settings', pt: 'Configurações' },
  settings_language: { en: 'Language', pt: 'Idioma' },
  settings_back: { en: 'Back', pt: 'Voltar' },
  levelSelect_title: { en: 'Select Transmission', pt: 'Selecionar Transmissão' },
  levelSelect_tutorial_prompt: { en: 'First time? Start here.', pt: 'Primeira vez? Comece aqui.' },
  levelSelect_back: { en: '<-- Back to Mainframe', pt: '<-- Voltar ao Mainframe' },
  game_level: { en: 'Level', pt: 'Nível' },
  game_score: { en: 'Score', pt: 'Pontos' },
  game_combo: { en: 'Combo', pt: 'Combo' },
  game_time: { en: 'Time', pt: 'Tempo' },
  game_restart: { en: 'Restart', pt: 'Reiniciar' },
  game_mainMenu: { en: 'Main Menu', pt: 'Menu Principal' },
  game_pause: { en: 'PAUSE', pt: 'PAUSAR' },
  game_resume: { en: 'RESUME', pt: 'VOLTAR' },
  game_exit: { en: 'EXIT', pt: 'SAIR' },
  game_ready: { en: 'SYSTEM READY', pt: 'SISTEMA PRONTO' },
  game_audio: { en: 'AUDIO', pt: 'ÁUDIO' },
  gameOver_title: { en: 'Transmission Over', pt: 'Transmissão Encerrada' },
  gameOver_levelComplete: { en: 'Level Complete', pt: 'Nível Concluído' },
  gameOver_wpm: { en: 'WPM', pt: 'PPM' },
  gameOver_accuracy: { en: 'Accuracy', pt: 'Precisão' },
  gameOver_hits: { en: 'Hits', pt: 'Acertos' },
  gameOver_misses: { en: 'Misses', pt: 'Erros' },
  gameOver_retry: { en: 'Retry Transmission', pt: 'Tentar Novamente' },
  gameOver_exit: { en: 'Exit Matrix', pt: 'Sair da Matrix' },
  tutorial_previous: { en: 'Previous', pt: 'Anterior' },
  tutorial_next: { en: 'Next', pt: 'Próximo' },
  tutorial_begin: { en: 'Begin Training', pt: 'Começar Treino' },
  tutorial_abort: { en: '<-- Abort and Return to Mainframe', pt: '<-- Abortar e Voltar ao Mainframe' }
};

export const getTranslation = (key: keyof typeof translations, lang: Lang): string => {
  return translations[key][lang] || translations[key]['en'];
};

const tutorialSteps = [
  {
    title: { en: 'Welcome, Operator.', pt: 'Bem-vindo, Operador.' },
    text: { en: 'The Matrix has you. To break free, you must master the flow of the code. This training program is your guide.', pt: 'A Matrix possui você. Para se libertar, você deve dominar o fluxo do código. Este programa de treinamento é o seu guia.' }
  },
  {
    title: { en: 'The Character Stream', pt: 'O Fluxo de Caracteres' },
    text: { en: 'Symbols will fall from the top of the screen. These represent the sequence of keys you must type in order.', pt: 'Símbolos cairão do topo da tela. Eles representam a sequência de teclas que você deve digitar em ordem.' }
  },
  {
    title: { en: 'The Hit Zone', pt: 'A Zona de Acerto' },
    text: { en: 'The glowing neon line is your target. You must press the key as its character passes through this zone.', pt: 'A linha de neon brilhante é o seu alvo. Você deve pressionar a tecla quando o seu caractere passar por esta zona.' }
  },
  {
    title: { en: 'Scoring a Hit', pt: 'Marcando um Acerto' },
    text: { en: 'A correct keypress in the Hit Zone flashes CYAN, scores points, and builds your combo. Timing is everything.', pt: 'Uma tecla correta na Zona de Acerto pisca em CIANO, marca pontos e aumenta seu combo. O tempo é tudo.' }
  },
  {
    title: { en: 'Handling a Miss', pt: 'Lidando com um Erro' },
    text: { en: 'Typing the wrong key, or letting a character pass the zone untouched, will flash RED and break your combo.', pt: 'Digitar a tecla errada, ou deixar um caractere passar pela zona sem ser tocado, piscará em VERMELHO e quebrará seu combo.' }
  },
  {
    title: { en: 'The Keyboard Guide', pt: 'O Guia do Teclado' },
    text: { en: 'The keyboard below highlights the next key in the sequence. Train your muscle memory. Keep your eyes on the screen.', pt: 'O teclado abaixo destaca a próxima tecla na sequência. Treine sua memória muscular. Mantenha os olhos na tela.' }
  },
  {
    title: { en: 'Begin Transmission', pt: 'Iniciar Transmissão' },
    text: { en: 'You have the knowledge. Now, apply it. The path is laid before you. Begin the training program.', pt: 'Você tem o conhecimento. Agora, aplique-o. O caminho está traçado à sua frente. Comece o programa de treinamento.' }
  }
];

export const getTutorialContent = (lang: Lang) => {
    return tutorialSteps.map(step => ({
        title: step.title[lang] || step.title.en,
        text: step.text[lang] || step.text.en
    }));
};