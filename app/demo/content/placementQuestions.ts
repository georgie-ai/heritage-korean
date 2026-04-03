// PLACEHOLDER — Replace with final content from Founder before 2026-04-05

export interface PlacementQuestion {
  id: number;
  dimension: 'reading' | 'spoken' | 'honorifics' | 'formal';
  question_ko: string;
  question_en: string;
  options: { ko: string; en: string }[];
  correct: number;
}

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  {
    id: 1,
    dimension: 'reading',
    question_ko: '다음 중 \'가족\'의 뜻은?',
    question_en: 'What does \'가족\' mean?',
    options: [
      { ko: '친구', en: 'friends' },
      { ko: '학교', en: 'school' },
      { ko: '가족', en: 'family' },
      { ko: '선생님', en: 'teacher' },
    ],
    correct: 2,
  },
  {
    id: 2,
    dimension: 'reading',
    question_ko: '\'밥 먹었어?\'는 무슨 뜻?',
    question_en: 'What does \'밥 먹었어?\' mean?',
    options: [
      { ko: '밥 먹었어?', en: 'Did you eat?' },
      { ko: '집에 있어?', en: 'Are you home?' },
      { ko: '어디 있어?', en: 'Where are you?' },
      { ko: '이리 와', en: 'Come here' },
    ],
    correct: 0,
  },
  {
    id: 3,
    dimension: 'spoken',
    question_ko: '\'조심해\'는 무슨 말?',
    question_en: 'What does \'조심해\' mean?',
    options: [
      { ko: '빨리 해', en: 'Hurry' },
      { ko: '조심해', en: 'Be careful' },
      { ko: '와서 먹어', en: 'Come eat' },
      { ko: '잘 자', en: 'Good night' },
    ],
    correct: 1,
  },
  {
    id: 4,
    dimension: 'spoken',
    question_ko: '집에서 어머니가 자주 하는 말: \'어서 와\' — 무슨 뜻?',
    question_en: 'Mom often says \'어서 와\' — what does it mean?',
    options: [
      { ko: '잘 가', en: 'Goodbye' },
      { ko: '앉아', en: 'Sit down' },
      { ko: '어서 와', en: 'Welcome home' },
      { ko: '조용히 해', en: 'Be quiet' },
    ],
    correct: 2,
  },
  {
    id: 5,
    dimension: 'honorifics',
    question_ko: '다음 중 어른에게 쓰는 말은?',
    question_en: 'Which phrase is used when speaking to an elder?',
    options: [
      { ko: '먹어', en: 'eat (casual)' },
      { ko: '먹지마', en: 'don\'t eat' },
      { ko: '먹자', en: 'let\'s eat' },
      { ko: '드세요', en: 'please eat (formal)' },
    ],
    correct: 3,
  },
  {
    id: 6,
    dimension: 'honorifics',
    question_ko: '선생님께 인사하는 말은?',
    question_en: 'How do you greet a teacher?',
    options: [
      { ko: '안녕', en: 'Hi (casual)' },
      { ko: '안녕하세요', en: 'Hello (formal)' },
      { ko: '잘 있어', en: 'See you' },
      { ko: '야', en: 'Hey' },
    ],
    correct: 1,
  },
  {
    id: 7,
    dimension: 'honorifics',
    question_ko: '\'먹다\'의 높임말은?',
    question_en: 'What is the honorific form of \'먹다\' (to eat)?',
    options: [
      { ko: '먹는다', en: 'eats (plain)' },
      { ko: '먹어라', en: 'eat! (command)' },
      { ko: '드시다', en: 'to eat (honorific)' },
      { ko: '먹는데', en: 'is eating (casual)' },
    ],
    correct: 2,
  },
  {
    id: 8,
    dimension: 'formal',
    question_ko: '다음 중 더 격식 있는 문장은?',
    question_en: 'Which is the more formal expression?',
    options: [
      { ko: '고마워', en: 'thanks (casual)' },
      { ko: '땡큐', en: 'thank you (English loanword)' },
      { ko: 'ㅎㅎ', en: 'haha (text slang)' },
      { ko: '감사합니다', en: 'thank you (formal)' },
    ],
    correct: 3,
  },
  {
    id: 9,
    dimension: 'formal',
    question_ko: '\'입니다\'와 \'이다\' 중 공식적인 상황에서 쓰는 것은?',
    question_en: 'Between \'입니다\' and \'이다\', which is used in formal situations?',
    options: [
      { ko: '이다', en: '이다 (plain)' },
      { ko: '둘 다', en: 'both' },
      { ko: '입니다', en: '입니다 (formal)' },
      { ko: '모름', en: 'I don\'t know' },
    ],
    correct: 2,
  },
  {
    id: 10,
    dimension: 'formal',
    question_ko: '이메일 첫 인사로 적합한 것은?',
    question_en: 'Which greeting is appropriate to open a formal email?',
    options: [
      { ko: '안녕', en: 'Hi (casual)' },
      { ko: '안녕하십니까', en: 'Good day (very formal)' },
      { ko: 'ㅎㅇ', en: 'hey (text slang)' },
      { ko: '야', en: 'Hey (familiar)' },
    ],
    correct: 1,
  },
];

export type HeritageProfile = {
  labelKo: string;
  labelEn: string;
  descriptionKo: string;
  descriptionEn: string;
};

export function getHeritageProfile(score: number): HeritageProfile {
  if (score <= 3) {
    return {
      labelKo: '가족 말하기 단계',
      labelEn: 'Family Speaker',
      descriptionKo: '집에서 한국어를 듣고 이해하지만, 읽기는 이제 시작이에요. 헤리티지 코리안이 딱 맞아요!',
      descriptionEn: 'You understand Korean at home but reading is just beginning. Heritage Korean is made for you!',
    };
  }
  if (score <= 6) {
    return {
      labelKo: '이해하는 단계',
      labelEn: 'Heritage Understander',
      descriptionKo: '한국어를 많이 이해하고 있어요! 이제 읽고 쓰는 실력을 키울 시간이에요.',
      descriptionEn: 'You understand a lot of Korean! Now it\'s time to build your reading and writing skills.',
    };
  }
  if (score <= 9) {
    return {
      labelKo: '읽기 배우는 단계',
      labelEn: 'Emerging Reader',
      descriptionKo: '정말 잘하고 있어요! 한국어 실력이 빠르게 늘고 있네요.',
      descriptionEn: 'You\'re doing great! Your Korean skills are developing quickly.',
    };
  }
  return {
    labelKo: '한국어 유산자',
    labelEn: 'Heritage Fluent',
    descriptionKo: '대단해요! 한국어 실력이 아주 뛰어나네요. 심화 과정을 기대해 주세요.',
    descriptionEn: 'Amazing! Your Korean is excellent. Look forward to our advanced content.',
  };
}
