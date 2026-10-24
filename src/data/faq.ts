import { FaqItem } from '../types';

/**
 * Conteúdo do FAQ. Os textos foram escritos a partir do que o próprio site já afirma
 * (serviços do portfólio, bio e depoimentos). Nenhum preço, prazo ou condição comercial
 * foi inventado — revise com o Welber antes de publicar.
 */
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'processo',
    question: 'Como funciona o processo de produção?',
    answer:
      'Tudo começa com uma conversa. Você conta a ideia, as referências e o que espera do resultado, e a gente alinha o caminho juntos, passando por gravação, mixagem e masterização. Sem impor nada: a identidade do seu projeto é o ponto de partida.',
  },
  {
    id: 'servicos',
    question: 'Quais serviços você oferece?',
    answer:
      'Gravação, mixagem e masterização. Dá pra levar a música do começo ao fim ou conversar sobre a etapa que está faltando no seu projeto. Manda uma mensagem e a gente vê o que faz mais sentido.',
  },
  {
    id: 'musica-pronta',
    question: 'Preciso ter a música pronta pra entrar em contato?',
    answer:
      'Não. Pode ser uma demo, uma música inacabada ou uma ideia que ainda existe só na sua cabeça. Manda uma mensagem e a gente conversa sobre como transformar isso numa produção de qualidade.',
  },
  {
    id: 'primeiro-lancamento',
    question: 'Nunca lancei nada. Você me ajuda?',
    answer:
      'Ajudo. Muita banda chega tocando bem nos ensaios, mas sem saber o que fazer em seguida. A ideia é guiar o processo com clareza, sem deixar o resultado distante ou inacessível, até a música estar pronta pra ir pro mundo.',
  },
  {
    id: 'valores',
    question: 'Quanto custa uma produção?',
    answer:
      'Cada projeto tem uma necessidade, então o valor depende do que a sua música pede. O compromisso é entregar qualidade com custo justo, de acordo com a realidade do artista independente. Chama no WhatsApp pra pedir um orçamento.',
  },
  {
    id: 'comecar',
    question: 'Como eu começo?',
    answer:
      'É só mandar uma mensagem pelo WhatsApp ou por e-mail contando sobre o seu projeto. A partir daí a gente conversa e define os próximos passos.',
  },
];
