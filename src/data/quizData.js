const MyQuiz = {
  categories: ["음악", "패션", "디저트", "음료"],
  quizzes: [
    // 음악 카테고리
    {
      id: 1,
      category: "음악",
      difficulty: "쉬움",
      question: "🎶 비틀즈의 국가는 어느 나라일까?",
      choices: ["미국", "영국", "아일랜드", "캐나다"],
      correct: "영국"
    },
    {
      id: 2,
      category: "음악",
      difficulty: "보통",
      question: "🎹 피아노의 흰 건반 개수는 몇 개일까?",
      choices: ["52", "36", "48", "60"],
      correct: "52"
    },
    {
      id: 3,
      category: "음악",
      difficulty: "어려움",
      question: "🎤 팝 음악에서 흔히 사용되는 음계는?",
      choices: ["블루스 스케일", "펜타토닉 스케일", "크로매틱 스케일", "하모닉 마이너"],
      correct: "펜타토닉 스케일"
    },
    {
      id: 4,
      category: "음악",
      difficulty: "쉬움",
      question: "🎧 BTS는 어느 나라 출신일까?",
      choices: ["일본", "한국", "중국", "미국"],
      correct: "한국"
    },

    // 패션 카테고리
    {
      id: 5,
      category: "패션",
      difficulty: "쉬움",
      question: "👕 옷의 사이즈 S, M, L 중 가장 작은 사이즈는?",
      choices: ["S", "M", "L", "XL"],
      correct: "S"
    },
    {
      id: 6,
      category: "패션",
      difficulty: "보통",
      question: "🕶 1960년대 유행한 패션 액세서리는?",
      choices: ["선글라스", "장갑", "우산", "멜빵"],
      correct: "선글라스"
    },
    {
      id: 7,
      category: "패션",
      difficulty: "어려움",
      question: "👗 패션에서 ‘오뜨 꾸뛰르’는 무엇을 의미할까?",
      choices: ["고급 맞춤복", "저가형 옷", "중고 의류", "패션 잡지"],
      correct: "고급 맞춤복"
    },
    {
      id: 8,
      category: "패션",
      difficulty: "보통",
      question: "👠 스니커즈와 대비되는 신발 종류는?",
      choices: ["하이힐", "샌들", "부츠", "플랫슈즈"],
      correct: "하이힐"
    },

    // 디저트 카테고리
    {
      id: 9,
      category: "디저트",
      difficulty: "쉬움",
      question: "🍰 치즈케이크의 주요 치즈는?",
      choices: ["모짜렐라", "크림치즈", "체다", "리코타"],
      correct: "크림치즈"
    },
    {
      id: 10,
      category: "디저트",
      difficulty: "보통",
      question: "🍩 도넛을 튀기는 데 사용하는 기름의 종류로 가장 적합한 것은?",
      choices: ["올리브유", "팜유", "참기름", "버터"],
      correct: "팜유"
    },
    {
      id: 11,
      category: "디저트",
      difficulty: "어려움",
      question: "🍫 다크 초콜릿에 함유된 카카오 함량은 보통 몇 퍼센트 이상일까?",
      choices: ["30%", "50%", "70%", "90%"],
      correct: "70%"
    },
    {
      id: 12,
      category: "디저트",
      difficulty: "보통",
      question: "🍮 크렘브륄레의 특징적인 윗면은 무엇으로 만들어졌을까?",
      choices: ["카라멜라이즈된 설탕", "초콜릿 시럽", "생크림", "생강 시럽"],
      correct: "카라멜라이즈된 설탕"
    },

    // 음료 카테고리
    {
      id: 13,
      category: "음료",
      difficulty: "쉬움",
      question: "☕ 아메리카노는 어느 나라에서 유래했을까?",
      choices: ["이탈리아", "한국", "미국", "프랑스"],
      correct: "미국"
    },
    {
      id: 14,
      category: "음료",
      difficulty: "보통",
      question: "🍵 말차는 어떤 식물의 잎으로 만들어질까?",
      choices: ["녹차", "홍차", "루이보스", "민트"],
      correct: "녹차"
    },
    {
      id: 15,
      category: "음료",
      difficulty: "어려움",
      question: "🍹 칵테일 ‘모히토’의 주요 재료가 아닌 것은?",
      choices: ["민트", "라임", "설탕", "토마토"],
      correct: "토마토"
    },
    {
      id: 16,
      category: "음료",
      difficulty: "보통",
      question: "🥤 탄산음료를 만들 때 넣는 가스는?",
      choices: ["산소", "질소", "이산화탄소", "헬륨"],
      correct: "이산화탄소"
    }
  ]
};

export default MyQuiz;
