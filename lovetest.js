(() => {
  "use strict";

  // 1~6번은 앱 원본과 순서, 문구, 점수를 동일하게 유지합니다.
  // 7~8번은 웹 전용 표현 방식 문항입니다.
  const QUESTIONS = [
    {
      id: "q01",
      text: "길을 걷다 웃긴 간판을 봤어요. 연인에게는?",
      options: [
        "바로 사진 찍어서 보내요",
        "모아 두었다가 쉬는 시간에 보내요",
        "다음에 만났을 때 이야기해요",
        "혼자 웃고 넘어가요"
      ],
      loveScores: [2, 1, -1, -2]
    },
    {
      id: "q02",
      text: "각자 약속이 있는 주말, 연인과의 연락은?",
      options: [
        "다음에 만나서 몰아서 이야기해요",
        "필요한 일이 있을 때만 해요",
        "아침·저녁 인사 정도면 좋아요",
        "틈틈이 지금 뭐 하는지 나눠요"
      ],
      loveScores: [-2, -1, 1, 2]
    },
    {
      id: "q04",
      text: "작은 일로 서로 마음이 상했어요. 언제 이야기하는 게 편해요?",
      options: [
        "바로 그 자리에서",
        "그날이 가기 전에",
        "하루쯤 지나 생각을 정리하고",
        "마음이 다 가라앉은 뒤에"
      ],
      loveScores: [2, 1, -1, -2]
    },
    {
      id: "q05",
      text: "이야기를 나눌수록 자꾸 엇갈려요. 나는?",
      options: [
        "각자 정리한 뒤 다른 날 다시 이야기해요",
        "\"잠깐 쉬었다 하자\"고 말하고 시간을 가져요",
        "물 한 잔 마시고 바로 이어서 이야기해요",
        "오늘 안에 끝까지 이야기해서 풀어요"
      ],
      loveScores: [-2, -1, 1, 2]
    },
    {
      id: "q14",
      text: "둘 다 쉬는 토요일, 끌리는 계획은?",
      options: [
        "처음 가 보는 동네를 걸어 봐요",
        "요즘 생긴 곳 한 군데만 들러 봐요",
        "늘 가던 카페에서 느긋하게 있어요",
        "집에서 영화 보고 요리해요"
      ],
      loveScores: [2, 1, -1, -2]
    },
    {
      id: "q15",
      text: "같이 저녁 먹을 곳을 고를 때 나는?",
      options: [
        "늘 가는 곳이 제일 좋아요",
        "가 봤던 곳 중에서 골라요",
        "후기를 보고 새로운 곳을 골라요",
        "새로 생긴 곳에 먼저 가 봐요"
      ],
      loveScores: [-2, -1, 1, 2]
    },
    {
      id: "web_expression_01",
      text: "연인이 유난히 힘든 하루를 보냈대요. 가장 먼저 하고 싶은 건?",
      options: [
        "많이 힘들었겠다며 따뜻한 말을 건네요",
        "고생했다고 말하고 이야기를 들어 줘요",
        "좋아하는 간식을 챙겨 줘요",
        "푹 쉴 수 있게 밀린 일을 대신해 줘요"
      ],
      loveScores: [2, 1, -1, -2]
    },
    {
      id: "web_expression_02",
      text: "문득 연인이 참 좋다고 느껴져요. 내 마음을 어떻게 전할까요?",
      options: [
        "평소 갖고 싶다던 걸 기억해 뒀다가 챙겨 줘요",
        "좋아하는 음식을 준비해 줘요",
        "함께 있어서 좋다고 슬쩍 이야기해요",
        "어떤 점이 좋은지 하나하나 말해 줘요"
      ],
      loveScores: [-2, -1, 1, 2]
    }
  ];

  // 앱 원본 8유형입니다.
  const TYPES = {
    "111": {
      name: "햇살 미어캣",
      oneLiner: "마음도 계획도 바로 꺼내 놓는 사람",
      comfortable: "오늘 있었던 일을 바로바로 나눌 수 있을 때",
      charm: "함께 있으면 새로운 일이 자꾸 생겨요",
      tip: "상대가 혼자 정리할 시간이 필요하다고 하면, 언제 다시 이야기할지만 정해 두어도 서로 편해요.",
      topic: "최근에 처음 가 본 곳 중에 제일 좋았던 곳은 어디예요?"
    },
    "112": {
      name: "모닥불 참새",
      oneLiner: "곁에서 따뜻하게, 마음은 솔직하게 나누는 사람",
      comfortable: "자주 가는 곳에서 편하게 이야기할 때",
      charm: "꾸준하고 한결같아서 마음이 놓여요",
      tip: "새로운 곳을 좋아하는 상대라면, 가끔은 처음 가 보는 곳을 함께 골라 보면 좋아요.",
      topic: "오래 다닌 단골집이 있어요? 거기 가면 늘 시키는 메뉴는요?"
    },
    "121": {
      name: "노을 돌고래",
      oneLiner: "함께 다니는 건 좋아하고, 마음은 천천히 고르는 사람",
      comfortable: "함께 새로운 경험을 쌓아 갈 때",
      charm: "같이 다니면 이야깃거리가 쌓여요",
      tip: "시간을 두고 싶을 땐 \"조금 생각하고 저녁에 이야기할게\"처럼 돌아올 때를 함께 말해 주면 상대가 기다리기 편해요.",
      topic: "요즘 가 보고 싶은 곳 목록 1번은 어디예요?"
    },
    "122": {
      name: "무드등 알파카",
      oneLiner: "늘 곁에 있으면서 조용히 마음을 쓰는 사람",
      comfortable: "편한 곳에서 느긋하게 시간을 보낼 때",
      charm: "작은 것까지 기억해서 챙겨 줘요",
      tip: "마음을 행동으로 보여 주는 편이라, 가끔은 말로 한 번 더 전하면 상대가 더 잘 알아챌 수 있어요.",
      topic: "집에서 보내는 완벽한 저녁은 어떤 모습이에요?"
    },
    "211": {
      name: "등대 퍼핀",
      oneLiner: "각자 항해해도 신호는 분명한 사람",
      comfortable: "서로의 일정과 시간을 존중해 줄 때",
      charm: "말과 행동이 분명해서 헷갈리지 않아요",
      tip: "연락이 자주 필요한 상대라면, 바쁜 날에도 짧은 한마디를 남겨 두면 서로 편해질 수 있어요.",
      topic: "요즘 혼자 빠져 있는 취미가 있어요?"
    },
    "212": {
      name: "가로등 물총새",
      oneLiner: "제자리에서 꾸준하고 분명한 사람",
      comfortable: "약속과 계획이 분명할 때",
      charm: "한결같아서 믿음이 가요",
      tip: "익숙한 곳을 좋아하는 상대라면, 익숙한 곳에서 새 메뉴 하나를 골라 보는 것처럼 작게 시작해 보면 좋아요.",
      topic: "하루 중에 꼭 지키는 나만의 습관이 있어요?"
    },
    "221": {
      name: "별빛 거북이",
      oneLiner: "멀리서도 반짝이며 천천히 가까워지는 사람",
      comfortable: "천천히 알아갈 여유가 있을 때",
      charm: "생각이 깊어서 나눈 이야기가 오래 남아요",
      tip: "혼자 시간을 가질 땐 \"오늘은 좀 쉬고 내일 연락할게\"처럼 한마디를 남겨 두면 상대가 기다리기 편해요.",
      topic: "혼자 있을 때 꼭 하는 일이 있어요?"
    },
    "222": {
      name: "달빛 고슴도치",
      oneLiner: "은은하고 차분하게 곁을 지키는 사람",
      comfortable: "조용한 곳에서 깊은 이야기를 나눌 때",
      charm: "차분해서 함께 있으면 마음이 놓여요",
      tip: "말로 표현하는 걸 좋아하는 상대라면, 짧은 한마디라도 먼저 건네 보면 마음이 더 잘 전해질 수 있어요.",
      topic: "하루를 마무리하는 나만의 방법이 있어요?"
    }
  };

  // 기존 3자리 공유 링크와 추천 유형에 사용하는 원본 문구입니다.
  const WEB = {
    "111": {
      hook: "좋으면 일단 공유부터",
      share: "나는 햇살 미어캣! 재밌는 걸 보면 네 생각부터 나는 편이래. 너는 어떤 불빛이야?",
      matches: [
        {
          code: "121",
          reason: "새로운 곳을 함께 발견하고 소소한 순간을 나누기 좋아요."
        },
        {
          code: "112",
          reason: "작은 일도 자주 나누고 서운한 마음을 바로 풀기 편해요."
        }
      ],
      cta: "재미있는 걸 발견하면 가장 먼저 내 생각이 나는 사람을 만나 보실래요?"
    },
    "112": {
      hook: "밥 먹었어가 내 고백",
      share: "나는 모닥불 참새! 별일 없는 하루도 같이 이야기하고 싶은 편이래. 너는?",
      matches: [
        {
          code: "111",
          reason: "솔직한 표현과 자주 오가는 연락이 서로에게 반가울 수 있어요."
        },
        {
          code: "122",
          reason: "익숙한 곳에서 작은 일상을 함께 보내기 좋아요."
        }
      ],
      cta: "평범한 하루도 따뜻하게 만들어 주는 사람을 만나 보실래요?"
    },
    "121": {
      hook: "사진은 바로, 진심은 천천히",
      share: "나는 노을 돌고래! 신나는 일은 바로 나누고 진심은 천천히 꺼내는 편이래.",
      matches: [
        {
          code: "111",
          reason: "새로운 데이트를 계획하고 서로의 하루를 나누기 좋아요."
        },
        {
          code: "221",
          reason: "새로운 경험을 즐기면서 생각할 시간도 존중할 수 있어요."
        }
      ],
      cta: "함께 새로운 곳을 찾고 내 마음도 기다려 주는 사람을 만나 보실래요?"
    },
    "122": {
      hook: "네 취향을 기억하는 마음",
      share: "나는 무드등 알파카! 좋아하는 사람의 작은 취향을 기억해 두는 편이래.",
      matches: [
        {
          code: "112",
          reason: "잔잔한 안부와 익숙한 데이트에서 편안함을 느낄 수 있어요."
        },
        {
          code: "222",
          reason: "서로의 마음을 재촉하지 않고 조용히 쉬기 좋아요."
        }
      ],
      cta: "내가 무심코 한 말까지 기억해 주는 사람을 만나 보실래요?"
    },
    "211": {
      hook: "각자 잘 살고 같이 신나게",
      share: "나는 등대 퍼핀! 각자의 하루를 보내고 만나서는 신나게 놀고 싶은 편이래.",
      matches: [
        {
          code: "212",
          reason: "각자의 생활을 존중하고 필요한 이야기를 솔직하게 나누기 좋아요."
        },
        {
          code: "221",
          reason: "혼자만의 시간도 즐기고 함께 새로운 곳을 발견하기 좋아요."
        }
      ],
      cta: "내 일상을 존중하면서 함께 모험할 사람을 만나 보실래요?"
    },
    "212": {
      hook: "약속을 지키는 게 사랑",
      share: "나는 가로등 물총새! 말보다 꾸준히 약속을 지키는 쪽에 가까운 편이래.",
      matches: [
        {
          code: "211",
          reason: "각자의 일정과 솔직한 대화를 편하게 받아들일 수 있어요."
        },
        {
          code: "222",
          reason: "서로의 생활 리듬을 지키면서 익숙한 시간을 보내기 좋아요."
        }
      ],
      cta: "작은 약속도 소중하게 지켜 주는 사람을 만나 보실래요?"
    },
    "221": {
      hook: "천천히 가까워지는 설렘",
      share: "나는 별빛 거북이! 천천히 친해지면서 새로운 추억을 쌓는 편이래.",
      matches: [
        {
          code: "121",
          reason: "새로운 경험과 마음을 정리할 시간 모두를 소중히 여길 수 있어요."
        },
        {
          code: "211",
          reason: "각자의 시간을 존중하면서 함께 새로운 이야기를 만들기 좋아요."
        }
      ],
      cta: "서두르지 않고 나만의 속도로 가까워질 사람을 만나 보실래요?"
    },
    "222": {
      hook: "편한 침묵도 사랑이니까",
      share: "나는 달빛 고슴도치! 말없이 같이 있어도 편안한 연애를 좋아하는 편이래.",
      matches: [
        {
          code: "122",
          reason: "조용한 데이트와 차분한 대화가 편안하게 느껴질 수 있어요."
        },
        {
          code: "212",
          reason: "서로의 시간을 존중하며 꾸준한 관계를 만들어 가기 좋아요."
        }
      ],
      cta: "아무 말 없이 함께 있어도 마음이 놓이는 사람을 만나 보실래요?"
    }
  };

  const EXPRESSION = {
    "1": "말로 표현하는",
    "2": "행동으로 보여 주는"
  };

  // 웹 전용 16유형의 결과 문구입니다.
  const WEB16 = {
    "1111": {
      hook: "여기 너랑 오고 싶었어",
      share: "나는 말로 표현하는 햇살 미어캣! 예쁜 곳을 발견하면 너랑 같이 오고 싶다고 바로 말하는 편이래. 너는?",
      cta: "새로운 곳을 발견할 때마다 함께 가자고 먼저 말해 주는 사람을 만나 보실래요?"
    },
    "1112": {
      hook: "우리 다음 데이트, 벌써 찾아봤어",
      share: "나는 행동으로 보여 주는 햇살 미어캣! 같이 가고 싶은 곳이 생기면 어느새 데이트 코스를 짜고 있대.",
      cta: "무심코 가 보고 싶다고 한 곳을 기억하고 데려가 주는 사람을 만나 보실래요?"
    },
    "1121": {
      hook: "오늘도 네 목소리가 듣고 싶어서",
      share: "나는 말로 표현하는 모닥불 참새! 별일 없는 날에도 목소리가 듣고 싶다고 말하는 편이래.",
      cta: "평범한 하루 끝에 보고 싶었다는 말을 건네는 사람을 만나 보실래요?"
    },
    "1122": {
      hook: "네 몫도 하나 사 왔어",
      share: "나는 행동으로 보여 주는 모닥불 참새! 맛있는 걸 사면 자연스럽게 두 개를 고르는 편이래.",
      cta: "단골 빵집에 들렀다가 내가 좋아하는 빵도 챙겨 오는 사람을 만나 보실래요?"
    },
    "1211": {
      hook: "그날 너랑 걸어서 더 좋았어",
      share: "나는 말로 표현하는 노을 돌고래! 집에 돌아와서도 오늘 좋았던 순간을 다시 이야기하고 싶어 한대.",
      cta: "함께 보낸 하루의 어느 순간이 좋았는지 들려주는 사람을 만나 보실래요?"
    },
    "1212": {
      hook: "네가 좋아할 풍경을 저장해 뒀어",
      share: "나는 행동으로 보여 주는 노을 돌고래! 혼자 걷다가도 다음에 같이 올 만한 곳을 기억해 두는 편이래.",
      cta: "내가 좋아할 만한 산책길을 찾아 함께 걸어 주는 사람을 만나 보실래요?"
    },
    "1221": {
      hook: "잘 자라는 말에 마음을 담아서",
      share: "나는 말로 표현하는 무드등 알파카! 하루 끝에 주고받는 다정한 한마디를 좋아하는 편이래.",
      cta: "잠들기 전 오늘도 수고했다는 말을 건네는 사람을 만나 보실래요?"
    },
    "1222": {
      hook: "영화 시작 전에 네 간식부터",
      share: "나는 행동으로 보여 주는 무드등 알파카! 같이 영화를 볼 때 네가 좋아하는 간식부터 챙기는 편이래.",
      cta: "내가 좋아하는 간식과 편한 자리까지 기억해 주는 사람을 만나 보실래요?"
    },
    "2111": {
      hook: "각자 보낸 하루, 만나서 들려줘",
      share: "나는 말로 표현하는 등대 퍼핀! 각자 신나게 보내고 만나서는 얼마나 보고 싶었는지 말하는 편이래.",
      cta: "내 시간을 존중하면서도 반가운 마음을 솔직히 전하는 사람을 만나 보실래요?"
    },
    "2112": {
      hook: "네 일정에 맞춰 여행을 준비했어",
      share: "나는 행동으로 보여 주는 등대 퍼핀! 서로 쉬는 날이 맞으면 작은 여행을 준비하고 싶어 한대.",
      cta: "서로의 일정을 살피고 함께 떠날 날을 준비하는 사람을 만나 보실래요?"
    },
    "2121": {
      hook: "바쁜 날에도 고맙다는 말은 꼭",
      share: "나는 말로 표현하는 가로등 물총새! 자주 연락하지 않아도 고마운 마음은 또렷하게 전하는 편이래.",
      cta: "익숙한 사이가 되어도 고맙다는 말을 아끼지 않는 사람을 만나 보실래요?"
    },
    "2122": {
      hook: "약속한 자리에 조금 먼저",
      share: "나는 행동으로 보여 주는 가로등 물총새! 약속 장소에 먼저 도착해 편한 자리를 찾아 두는 편이래.",
      cta: "사소한 약속도 기억하고 꾸준히 지켜 주는 사람을 만나 보실래요?"
    },
    "2211": {
      hook: "오래 생각한 만큼 진심을 담아",
      share: "나는 말로 표현하는 별빛 거북이! 천천히 가까워지다가 좋아하는 이유를 차근차근 이야기하는 편이래.",
      cta: "서로를 알아 가며 발견한 좋은 점을 하나씩 말해 주는 사람을 만나 보실래요?"
    },
    "2212": {
      hook: "네가 말한 전시, 같이 가려고",
      share: "나는 행동으로 보여 주는 별빛 거북이! 지난번에 네가 이야기한 전시 일정을 찾아 두는 편이래.",
      cta: "내 관심사를 기억해 두었다가 새로운 경험을 함께 제안하는 사람을 만나 보실래요?"
    },
    "2221": {
      hook: "조용한 밤에 꺼내는 한마디",
      share: "나는 말로 표현하는 달빛 고슴도치! 둘만의 조용한 시간이 되면 속마음을 조금씩 꺼내는 편이래.",
      cta: "편안한 저녁에 마음속 이야기를 천천히 들려주는 사람을 만나 보실래요?"
    },
    "2222": {
      hook: "잠든 네 옆에 이불 한 장",
      share: "나는 행동으로 보여 주는 달빛 고슴도치! 말없이 쉬는 시간에도 네가 불편한 건 없는지 살피는 편이래.",
      cta: "말없이 쉬는 순간에도 작은 배려로 마음을 전하는 사람을 만나 보실래요?"
    }
  };

  // 사용자가 직접 고르는 성격 유형별 재미용 문구입니다.
  // 테스트 점수와 궁합 계산에는 사용하지 않습니다.
  const MBTI_LINES = Object.freeze({
    ENFP: "이 불빛에 설레는 한마디를 더하면 오늘의 고백 완성!",
    ENFJ: "이 불빛 아래서 우리, 서로의 하루를 물어볼까요?",
    ENTP: "이 불빛을 켜고 시작하는 오늘의 주제, 썸일까 사랑일까?",
    ENTJ: "이 불빛과 함께라면 다음 데이트는 어디로 갈까요?",
    ESFP: "이 불빛에 좋아하는 노래 한 곡이면 데이트 분위기 완성!",
    ESFJ: "이 불빛 옆에 둘이 앉을 작은 자리를 마련해 볼까요?",
    ESTP: "이 불빛을 따라 오늘은 예정에 없던 산책 어때요?",
    ESTJ: "이번 주 달력에 이 불빛을 켤 날 하나 표시해 볼까요?",
    INFP: "이 불빛을 담아 아직 보내지 않은 편지를 써 볼까요?",
    INFJ: "이 불빛 아래라면 마음속 이야기를 하나 꺼내도 좋겠어요.",
    INTP: "이 불빛이 켜진 이유, 혹시 우리 둘만의 작은 사건일까요?",
    INTJ: "이 불빛이 등장하는 우리만의 다음 장면은 어떤 모습일까요?",
    ISFP: "이 불빛에 오늘의 노을을 섞으면 무슨 색이 될까요?",
    ISFJ: "이 불빛 옆에 좋아하는 간식 하나 살짝 놓아둘게요.",
    ISTP: "이 불빛을 켜 두고 말없이 나란히 걷는 것도 좋겠어요.",
    ISTJ: "이 불빛이 처음 켜진 오늘을 기념일로 남겨 볼까요?"
  });

  const AXES = [
    {
      title: "연락 템포",
      sides: [
        "자주 나누는 편",
        "각자 시간을 지키는 편"
      ],
      same: [
        "소소한 일상을 자주 나누는 게 둘 다 편할 수 있어요.",
        "각자의 일상에 집중하는 시간을 서로 이해하기 좋아요."
      ],
      different:
        "바쁜 날에는 짧은 안부를 언제 나눌지 이야기해 보세요."
    },
    {
      title: "다툰 뒤",
      sides: [
        "바로 이야기하는 편",
        "한숨 돌리고 이야기하는 편"
      ],
      same: [
        "서운한 마음을 오래 두지 않고 이야기하기 좋아요.",
        "생각을 정리할 시간을 서로 기다려 줄 수 있어요."
      ],
      different:
        "잠깐 쉬어야 할 때는 언제 다시 이야기할지 정해 보세요."
    },
    {
      title: "함께 쉬는 법",
      sides: [
        "새로운 곳을 찾는 편",
        "익숙한 곳이 편한 편"
      ],
      same: [
        "처음 가 보는 곳을 함께 발견하는 재미가 있을 수 있어요.",
        "익숙한 공간에서 느긋하게 쉬는 시간이 잘 맞을 수 있어요."
      ],
      different:
        "단골집 근처에 새로 생긴 카페를 가 보는 건 어때요?"
    },
    {
      title: "표현 방식",
      sides: [
        "말로 표현하는 편",
        "행동으로 보여 주는 편"
      ],
      same: [
        "좋아하는 마음을 말로 주고받는 시간이 반가울 수 있어요.",
        "서로의 작은 행동에 담긴 마음을 알아차리기 좋을 수 있어요."
      ],
      different:
        "어떤 말이나 행동에서 사랑받는다고 느끼는지 서로 이야기해 보세요."
    }
  ];

  const DATES = {
    "111": {
      title: "처음 가는 동네 탐험",
      text: "지도를 잠깐 접어 두고 마음에 드는 골목을 함께 걸어 봐요."
    },
    "112": {
      title: "우리만의 단골집",
      text: "좋아하는 메뉴를 시키고 오늘 있었던 일을 하나씩 나눠 봐요."
    },
    "121": {
      title: "노을 보러 가는 산책",
      text: "처음 가 보는 산책길에서 서로 마음에 드는 풍경을 찍어 줘요."
    },
    "122": {
      title: "취향 맞춤 영화관",
      text: "좋아하는 간식을 준비하고 편한 곳에서 영화 한 편을 골라 봐요."
    },
    "211": {
      title: "하루짜리 작은 여행",
      text: "각자 가 보고 싶은 장소를 하나씩 골라 여행 코스를 완성해 봐요."
    },
    "212": {
      title: "같은 시간, 같은 자리",
      text: "늘 좋아하던 곳에서 만나 서로의 일주일을 차분히 나눠 봐요."
    },
    "221": {
      title: "느린 전시회 데이트",
      text: "각자 천천히 둘러본 뒤 가장 좋았던 작품을 이야기해 봐요."
    },
    "222": {
      title: "조용한 저녁 산책",
      text: "익숙한 길을 나란히 걸으며 좋아하는 노래를 하나씩 추천해 봐요."
    }
  };

  const app = document.getElementById("app");
  const status = document.getElementById("status");
  const manualCopy = document.getElementById("manual-copy");
  const copyField = document.getElementById("copy-field");
  const closeCopy = document.getElementById("close-copy");

  let answers = [];
  let current = 0;
  let friendCode = null;
  // 친구가 돌려보낸 궁합을 여는 중인지(그 친구는 이미 봤으니 또 보내라고 하지 않음)
  let pairSeen = false;
  let statusTimer = null;
  let lastCopyButton = null;
  let navigationLocked = false;

  // 현재 결과 화면에서만 사용하는 선택값입니다.
  // 저장소, 쿠키, 주소, 서버에 기록하지 않습니다.
  let selectedMbti = null;

  function baseCode(code) {
    return code.slice(0, 3);
  }

  function validCode(value) {
    if (
      typeof value !== "string" ||
      !/^[12]{3,4}$/.test(value)
    ) {
      return false;
    }

    if (
      !Object.prototype.hasOwnProperty.call(
        TYPES,
        baseCode(value)
      )
    ) {
      return false;
    }

    if (value.length === 3) {
      return true;
    }

    return Object.prototype.hasOwnProperty.call(WEB16, value);
  }

  function validMbti(value) {
    return (
      typeof value === "string" &&
      Object.prototype.hasOwnProperty.call(MBTI_LINES, value)
    );
  }

  function resultName(code) {
    const name = TYPES[baseCode(code)].name;

    if (code.length === 3) {
      return name;
    }

    return `${EXPRESSION[code[3]]} ${name}`;
  }

  function webCopy(code) {
    return code.length === 4
      ? WEB16[code]
      : WEB[code];
  }

  // 공유 버튼을 누르는 시점의 선택값을 반영합니다.
  function resultShareText(code) {
    if (!validMbti(selectedMbti)) {
      return webCopy(code).share;
    }

    return `내 연애 불빛은 ${selectedMbti} × ${resultName(code)}! 너는 어떤 조합이 나올지 궁금해. 연애 불빛 테스트`;
  }

  // 두 문항의 합이 0이면 첫 번째 문항의 부호를 따릅니다.
  function calculate(selected) {
    if (
      !Array.isArray(selected) ||
      selected.length !== QUESTIONS.length
    ) {
      throw new Error("답변 개수를 확인해 주세요.");
    }

    for (let i = 0; i < QUESTIONS.length; i++) {
      if (
        !Number.isInteger(selected[i]) ||
        selected[i] < 0 ||
        selected[i] >= QUESTIONS[i].options.length
      ) {
        throw new Error("보기 번호를 확인해 주세요.");
      }
    }

    return [0, 2, 4, 6].map(i => {
      const first = QUESTIONS[i].loveScores[selected[i]];
      const second = QUESTIONS[i + 1].loveScores[selected[i + 1]];

      const sum = first + second;

      if (sum > 0) {
        return "1";
      }

      if (sum < 0) {
        return "2";
      }

      return first > 0 ? "1" : "2";
    }).join("");
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);

    if (className) {
      node.className = className;
    }

    if (text !== undefined) {
      node.textContent = text;
    }

    return node;
  }

  function button(label, className, handler) {
    const node = element("button", className, label);

    node.type = "button";
    node.addEventListener("click", handler);

    return node;
  }

  function announce(message) {
    window.clearTimeout(statusTimer);

    status.textContent = message;

    statusTimer = window.setTimeout(() => {
      status.textContent = "";
    }, 3200);
  }

  function showScreen(screen) {
    app.replaceChildren(screen);

    manualCopy.hidden = true;
    copyField.value = "";
    lastCopyButton = null;

    status.textContent = "";

    window.clearTimeout(statusTimer);
    window.scrollTo(0, 0);

    const title = screen.querySelector("h1");

    if (title) {
      title.tabIndex = -1;
      title.focus({ preventScroll: true });
    }
  }

  function makeScreen() {
    return element("div", "screen stack");
  }

  function makeBadge(code, small = false) {
    const base = baseCode(code);

    const badge = element(
      "div",
      `${small ? "mini-badge" : "badge"} tone-${base}`
    );

    badge.setAttribute("aria-hidden", "true");

    // 앱과 같은 동물 그림입니다. 이름은 바로 옆 글자로 있어 그림은 장식으로 둡니다.
    const art = element("img", "badge-art");

    art.setAttribute("src", `img/light/${base}.png`);
    art.setAttribute("alt", "");
    badge.append(art);

    return badge;
  }

  // 공유 주소에는 기존 불빛 코드만 남깁니다.
  function cleanUrl() {
    const url = new URL(window.location.href);

    url.search = "";
    url.hash = "";

    return url;
  }

  // 유형마다 제목·그림이 다른 쪽(lt/)입니다. 메신저 미리보기에 내 결과가 보입니다.
  function cardUrl(kind, code) {
    return new URL(`lt/${kind}${code}.html`, cleanUrl()).href;
  }

  function resultUrl(code) {
    if (code.length === 4) {
      return cardUrl("r", code);
    }

    const url = cleanUrl();

    url.hash = `r=${code}`;

    return url.href;
  }

  function inviteUrl(code) {
    if (code.length === 4) {
      return cardUrl("w", code);
    }

    const url = cleanUrl();

    url.searchParams.set("with", code);

    return url.href;
  }

  // 나를 초대한 친구에게 돌려보낼 궁합 주소입니다.
  // 받은 친구의 화면에서는 친구가 '나', 보낸 내가 '친구'로 보이게 두 코드를 바꿔 넣습니다.
  function pairUrl(code, friend) {
    const url = cleanUrl();

    url.searchParams.set("with", code);
    url.searchParams.set("seen", "1");
    url.hash = `r=${friend}`;

    return url.href;
  }

  function currentResultUrl(code) {
    const url = cleanUrl();

    if (validCode(friendCode)) {
      url.searchParams.set("with", friendCode);
    }

    url.hash = `r=${code}`;

    return url.href;
  }

  function updateUrl(url) {
    try {
      window.history.replaceState(null, "", url);
    } catch {
      // 주소 변경이 제한된 환경에서도 테스트는 진행합니다.
    }
  }

  async function copyLink(url, sourceButton) {
    manualCopy.hidden = true;

    try {
      if (
        !navigator.clipboard ||
        typeof navigator.clipboard.writeText !== "function"
      ) {
        throw new Error("복사 기능을 사용할 수 없어요.");
      }

      await navigator.clipboard.writeText(url);

      announce("링크를 복사했어요. 친구에게 보내 보세요.");

      return true;
    } catch {
      lastCopyButton = sourceButton || null;

      manualCopy.hidden = false;
      copyField.value = url;

      manualCopy.scrollIntoView({
        block: "center"
      });

      copyField.focus();
      copyField.select();

      announce("아래 링크를 길게 눌러 복사해 주세요.");

      return false;
    }
  }

  async function shareLink(title, text, url, sourceButton) {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title,
          text,
          url
        });

        return;
      } catch (error) {
        if (error && error.name === "AbortError") {
          return;
        }
      }
    }

    // 공유 기능을 지원하지 않으면 기존처럼 링크만 복사합니다.
    // 성격 유형을 클립보드에 자동으로 기록하지 않습니다.
    await copyLink(url, sourceButton);
  }

  closeCopy.addEventListener("click", () => {
    manualCopy.hidden = true;
    copyField.value = "";

    if (lastCopyButton && lastCopyButton.isConnected) {
      lastCopyButton.focus();
    }
  });

  copyField.addEventListener("click", () => {
    copyField.select();
  });

  function startQuiz() {
    pairSeen = false;
    answers = [];
    current = 0;
    navigationLocked = false;
    selectedMbti = null;

    const url = cleanUrl();

    if (validCode(friendCode)) {
      url.searchParams.set("with", friendCode);
    }

    updateUrl(url.href);

    renderQuestion();
  }

  function renderIntro() {
    selectedMbti = null;

    const screen = makeScreen();

    document.title = "연애 성향 테스트: 나의 연애 불빛 찾기 | 픽온러브";

    if (validCode(friendCode)) {
      const invitation = element("div", "notice");

      invitation.append(
        element(
          "strong",
          "",
          `${resultName(friendCode)} 친구가 궁금해해요`
        ),
        element(
          "p",
          "",
          "우리 둘의 연애 방식은 얼마나 비슷할까요?"
        )
      );

      screen.append(invitation);
    }

    const hero = element("section", "hero");

    hero.append(
      element("p", "eyebrow", "PICKON LOVE TEST")
    );

    const heading = element("h1");

    heading.append(
      document.createTextNode("연애할 때 나는"),
      document.createElement("br"),
      element("span", "accent", "무슨 불빛일까?")
    );

    hero.append(heading);

    const art = element("div", "constellation");

    art.setAttribute("aria-hidden", "true");

    art.append(
      element("div", "orbit"),
      element("div", "orbit second"),
      element("span", "spark one"),
      element("span", "spark two"),
      element("span", "spark three")
    );

    const badge = element("div", "badge intro");

    badge.append(
      element("span", "", "나의 연애"),
      element("span", "", "불빛")
    );

    art.append(badge);

    hero.append(
      art,
      element(
        "p",
        "hero-copy",
        "연락하는 순간부터 마음을 표현하는 방법까지. 내가 사랑하는 방식을 찾아보세요."
      )
    );

    const chips = element("div", "chips");

    [
      "8가지 질문",
      "16가지 불빛",
      "친구 궁합"
    ].forEach(text => {
      chips.append(element("span", "chip", text));
    });

    hero.append(chips);

    screen.append(
      hero,
      button(
        friendCode
          ? "테스트하고 우리 궁합 보기"
          : "내 연애 불빛 찾기",
        "btn primary",
        startQuiz
      ),
      element(
        "p",
        "muted small center",
        "회원가입이나 개인정보 입력 없이 바로 시작해요."
      )
    );

    showScreen(screen);
  }

  function renderQuestion() {
    const screen = makeScreen();
    const question = QUESTIONS[current];

    document.title =
      `${current + 1}번째 질문 | 나의 연애 불빛 찾기`;

    const top = element("div", "question-top");

    const previous = button(
      current === 0 ? "처음으로" : "이전",
      "",
      () => {
        if (navigationLocked) {
          return;
        }

        if (current === 0) {
          answers = [];
          renderIntro();
          return;
        }

        current -= 1;
        renderQuestion();
      }
    );

    top.append(
      previous,
      element(
        "strong",
        "",
        `${current + 1} / ${QUESTIONS.length}`
      )
    );

    const progress = element("progress");

    progress.max = QUESTIONS.length;
    progress.value = current + 1;

    progress.setAttribute(
      "aria-label",
      `전체 ${QUESTIONS.length}문항 중 ${current + 1}번째 질문`
    );

    const heading = element(
      "h1",
      "question",
      question.text
    );

    heading.id = "question-title";

    const choices = element("div", "answers");

    choices.setAttribute("role", "group");
    choices.setAttribute("aria-labelledby", heading.id);

    question.options.forEach((option, index) => {
      const choice = button(
        "",
        "answer",
        () => {
          if (navigationLocked || !screen.isConnected) {
            return;
          }

          navigationLocked = true;
          answers[current] = index;

          for (const item of choices.children) {
            item.disabled = true;

            item.setAttribute(
              "aria-pressed",
              item === choice ? "true" : "false"
            );
          }

          window.setTimeout(() => {
            if (!screen.isConnected) {
              return;
            }

            navigationLocked = false;

            if (current === QUESTIONS.length - 1) {
              const code = calculate(answers);

              updateUrl(currentResultUrl(code));
              renderResult(code, false);

              return;
            }

            current += 1;

            renderQuestion();
          }, 220);
        }
      );

      choice.setAttribute(
        "aria-pressed",
        answers[current] === index ? "true" : "false"
      );

      const letter = element(
        "span",
        "answer-letter",
        ["A", "B", "C", "D"][index]
      );

      letter.setAttribute("aria-hidden", "true");

      choice.append(
        letter,
        element("span", "", option)
      );

      choices.append(choice);
    });

    screen.append(
      top,
      progress,
      heading,
      choices,
      element(
        "p",
        "muted small center",
        "평소 내 모습에 가장 가까운 답을 골라 주세요."
      )
    );

    showScreen(screen);
  }

  function resultCard(code, shared) {
    const type = TYPES[baseCode(code)];
    const web = webCopy(code);

    const card = element("section", "result-card");

    card.setAttribute("aria-label", "연애 불빛 결과 카드");

    const heading = element("h1");

    if (code.length === 4) {
      heading.append(
        element(
          "span",
          "result-prefix",
          EXPRESSION[code[3]]
        ),
        document.createTextNode(" "),
        element("span", "result-name", type.name)
      );
    } else {
      heading.textContent = type.name;
    }

    card.append(
      element(
        "p",
        "eyebrow",
        shared ? "친구가 공유한 연애 불빛" : "나의 연애 불빛"
      ),
      makeBadge(code),
      heading,
      element("p", "hook", web.hook),
      element("p", "result-description", type.oneLiner)
    );

    const charm = element("div", "quote");

    charm.append(
      element("strong", "accent", "나의 매력 포인트"),
      element("p", "", type.charm)
    );

    const topic = element("div", "quote");

    topic.append(
      element("strong", "accent", "나와 이야기해 볼래요?"),
      element("p", "", type.topic)
    );

    card.append(
      charm,
      topic,
      element("p", "card-signature", "PICKON LOVE")
    );

    return card;
  }

  // 내 결과에만 성격 유형 선택 영역을 표시합니다.
  // 선택할 때 결과 화면 전체를 다시 만들지 않습니다.
  function renderMbtiSection(code) {
    const section = element("section", "panel white stack");

    const heading = element(
      "h2",
      "",
      "내 성격 유형 더하기 (선택)"
    );

    heading.id = "mbti-heading";

    section.setAttribute("aria-labelledby", heading.id);

    const description = element(
      "p",
      "muted",
      "알고 있는 MBTI 유형을 직접 골라 보세요. 나만의 조합 카드가 완성돼요."
    );

    description.id = "mbti-description";

    const grid = element("div", "mbti-grid");

    grid.setAttribute("role", "group");
    grid.setAttribute("aria-labelledby", heading.id);
    grid.setAttribute("aria-describedby", description.id);

    // 기존 HTML과 보안 정책을 그대로 사용할 수 있도록
    // 새 영역의 배치만 DOM 스타일 속성으로 지정합니다.
    Object.assign(grid.style, {
      display: "grid",
      gridTemplateColumns: "repeat(4, minmax(48px, 1fr))",
      gap: "8px"
    });

    const typeButtons = new Map();

    const output = element("div");

    output.setAttribute("aria-live", "polite");
    output.setAttribute("aria-atomic", "true");

    const combination = element(
      "div",
      "result-card stack center"
    );

    combination.hidden = true;

    combination.setAttribute(
      "aria-label",
      "나만의 연애 불빛 조합 카드"
    );

    const combinationTitle = element("h3", "accent");

    Object.assign(combinationTitle.style, {
      fontSize: "19px",
      lineHeight: "1.55",
      textWrap: "balance"
    });

    const combinationLine = element("p");

    combinationLine.style.textWrap = "balance";

    const combinationBadge = makeBadge(code, true);

    combinationBadge.style.margin = "0 auto";

    combination.append(
      element("p", "eyebrow", "나만의 연애 불빛"),
      combinationBadge,
      combinationTitle,
      combinationLine,
      element("p", "card-signature", "PICKON LOVE")
    );

    const disclaimer = element(
      "p",
      "small muted center",
      "MBTI 유형은 직접 고른 값이에요. 이 테스트는 MBTI 검사가 아니에요."
    );

    disclaimer.hidden = true;
    disclaimer.style.marginTop = "10px";

    output.append(combination, disclaimer);

    // 빈 결과 영역이 불필요한 공간을 차지하지 않게 합니다.
    output.hidden = true;

    const unknown = button(
      "잘 모르겠어요",
      "btn outline",
      () => {
        clearSelection();

        announce("성격 유형을 고르지 않아도 결과를 공유할 수 있어요.");
      }
    );

    const clear = button(
      "선택 지우기",
      "btn plain",
      () => {
        const previousButton = typeButtons.get(selectedMbti);

        clearSelection();

        if (previousButton) {
          previousButton.focus({ preventScroll: true });
        }

        announce("성격 유형 선택을 지웠어요.");
      }
    );

    clear.hidden = true;

    function updateButtons() {
      for (const [type, typeButton] of typeButtons) {
        const active = selectedMbti === type;

        typeButton.setAttribute(
          "aria-pressed",
          active ? "true" : "false"
        );

        typeButton.classList.toggle("primary", active);
        typeButton.classList.toggle("outline", !active);

        typeButton.style.boxShadow = active
          ? "inset 0 0 0 2px var(--deep)"
          : "none";
      }
    }

    function clearSelection() {
      selectedMbti = null;

      updateButtons();

      combinationTitle.textContent = "";
      combinationLine.textContent = "";

      combination.hidden = true;
      disclaimer.hidden = true;
      output.hidden = true;
      clear.hidden = true;
    }

    function selectType(type) {
      if (!validMbti(type)) {
        return;
      }

      // 같은 유형을 다시 누르면 선택을 해제합니다.
      if (selectedMbti === type) {
        clearSelection();
        announce("성격 유형 선택을 지웠어요.");
        return;
      }

      selectedMbti = type;

      updateButtons();

      output.hidden = false;
      combination.hidden = false;
      disclaimer.hidden = false;
      clear.hidden = false;

      combinationTitle.textContent =
        `${type} × ${resultName(code)}`;

      combinationLine.textContent = MBTI_LINES[type];
    }

    Object.keys(MBTI_LINES).forEach(type => {
      const typeButton = button(
        type,
        "btn outline",
        () => selectType(type)
      );

      typeButton.setAttribute("aria-pressed", "false");

      Object.assign(typeButton.style, {
        minWidth: "48px",
        minHeight: "48px",
        padding: "10px 2px",
        fontSize: "14px",
        lineHeight: "1.4",
        letterSpacing: "0",
        whiteSpace: "nowrap",
        borderRadius: "var(--r-sm)"
      });

      typeButtons.set(type, typeButton);
      grid.append(typeButton);
    });

    section.append(
      heading,
      description,
      grid,
      unknown,
      output,
      clear
    );

    return section;
  }

  function renderAxes(code) {
    const section = element("section", "panel white");

    const isExtended = code.length === 4;

    section.append(
      element(
        "h2",
        "",
        isExtended
          ? "네 가지 연애 성향"
          : "세 가지 연애 성향"
      )
    );

    AXES.slice(0, code.length).forEach((axis, index) => {
      const side = Number(code[index]);

      const item = element("div", "axis");
      const track = element("div", "axis-track");

      track.setAttribute("aria-hidden", "true");

      track.append(
        element(
          "span",
          `axis-marker ${side === 1 ? "left" : "right"}`
        )
      );

      const labels = element("div", "axis-labels");

      labels.append(
        element("span", "", axis.sides[0]),
        element("span", "", axis.sides[1])
      );

      item.append(
        element("h3", "", axis.title),
        track,
        labels,
        element(
          "p",
          "axis-summary",
          `'${axis.sides[side - 1]}' 쪽이에요`
        )
      );

      section.append(item);
    });

    section.append(
      element(
        "p",
        "muted small axis-note",
        "막대는 어느 쪽에 가까운지를 보여 줘요. 양쪽 모두 각자의 매력이 있어요."
      )
    );

    return section;
  }

  function renderDetails(code) {
    const type = TYPES[baseCode(code)];

    const section = element("section", "panel stack");

    const comfortable = element("div");

    comfortable.append(
      element("h2", "", "이럴 때 편해요"),
      element("p", "", type.comfortable)
    );

    const tip = element("div");

    tip.append(
      element("h2", "", "서로 알아 두면 좋은 점"),
      element("p", "", type.tip)
    );

    section.append(comfortable, tip);

    return section;
  }

  function renderMatches(code) {
    const section = element("section", "panel white");

    section.append(
      element("h2", "", "나와 잘 맞을 수 있는 불빛"),
      element(
        "p",
        "muted",
        "어떤 순간에 마음이 통할지 살펴보세요."
      )
    );

    const web = WEB[baseCode(code)];

    web.matches.forEach(match => {
      const row = element("div", "match");
      const copy = element("div");

      copy.append(
        element("h3", "", TYPES[match.code].name),
        element("p", "", match.reason)
      );

      row.append(
        makeBadge(match.code, true),
        copy
      );

      section.append(row);
    });

    section.append(
      element(
        "p",
        "muted small match-note",
        "비슷한 연애 성향을 바탕으로 한 재미용 추천이에요."
      )
    );

    return section;
  }

  function renderComparison(code, friend) {
    const section = element("section", "panel pink");

    const commonLength = Math.min(code.length, friend.length);

    const sameBase = baseCode(code) === baseCode(friend);

    let comparisonTitle = "우리의 마음이 만나는 순간";

    if (code === friend) {
      comparisonTitle = "우리, 같은 불빛이네요";
    } else if (sameBase) {
      comparisonTitle = "우리, 기본 불빛이 같아요";
    }

    section.append(
      element("p", "eyebrow", "우리 둘의 연애 불빛"),
      element("h2", "", comparisonTitle)
    );

    const comparison = element("div", "comparison");

    function person(label, typeCode) {
      const node = element("div");

      node.append(
        makeBadge(typeCode, true),
        element("p", "muted small", label),
        element("strong", "", resultName(typeCode))
      );

      return node;
    }

    comparison.append(
      person("나", code),
      element("span", "accent", "와"),
      person("친구", friend)
    );

    section.append(comparison);

    AXES.slice(0, commonLength).forEach((axis, index) => {
      const same = code[index] === friend[index];

      const row = element("div", "comparison-item");

      row.append(
        element(
          "h3",
          "",
          `${axis.title} · ${same ? "비슷해요" : "서로 달라요"}`
        )
      );

      if (same) {
        row.append(
          element(
            "p",
            "",
            axis.same[Number(code[index]) - 1]
          )
        );
      } else {
        row.append(
          element(
            "p",
            "muted",
            `나는 ${axis.sides[Number(code[index]) - 1]}이에요.`
          ),
          element(
            "p",
            "muted",
            `친구는 ${axis.sides[Number(friend[index]) - 1]}이에요.`
          ),
          element("p", "", axis.different)
        );
      }

      section.append(row);
    });

    if (code.length !== friend.length) {
      section.append(
        element(
          "p",
          "small muted comparison-note",
          "이전 테스트 결과가 포함되어 두 사람의 공통 성향 세 가지만 비교했어요."
        )
      );
    }

    section.append(
      element(
        "p",
        "small muted",
        "다른 점도 대화의 시작이 될 수 있어요. 재미로 비교해 보세요."
      )
    );

    return section;
  }

  function storyFileName(code) {
    return `연애불빛_${TYPES[baseCode(code)].name.replace(" ", "_")}.jpg`;
  }

  // 화면에 그려진 그림을 파일로 바꿉니다. 서버로 보내지 않습니다.
  function imageToFile(image, name) {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement("canvas");

      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      canvas.getContext("2d").drawImage(image, 0, 0);

      canvas.toBlob(
        blob => blob
          ? resolve(new File([blob], name, { type: "image/jpeg" }))
          : reject(new Error("그림을 준비하지 못했어요.")),
        "image/jpeg",
        0.92
      );
    });
  }

  // 스토리용 세로 그림입니다. 단추를 눌렀을 때만 그림을 불러옵니다.
  function renderStoryImage(code) {
    const box = element("div", "story-box");
    const panel = element("div", "story-panel");
    let file = null;

    panel.hidden = true;

    const open = button(
      "스토리에 올릴 그림 받기",
      "btn outline",
      () => {
        if (!panel.hidden) {
          panel.hidden = true;
          open.setAttribute("aria-expanded", "false");
          return;
        }

        panel.hidden = false;
        open.setAttribute("aria-expanded", "true");

        if (panel.childElementCount > 0) {
          return;
        }

        const image = element("img", "story-image");

        image.setAttribute(
          "alt",
          `${resultName(code)} 결과 그림. ${webCopy(code).hook}`
        );
        image.setAttribute("width", "1080");
        image.setAttribute("height", "1920");

        const save = button(
          "그림 저장·공유하기",
          "btn primary",
          () => saveStory()
        );

        save.disabled = true;

        async function saveStory() {
          if (
            file &&
            typeof navigator.canShare === "function" &&
            navigator.canShare({ files: [file] })
          ) {
            try {
              await navigator.share({ files: [file] });
              return;
            } catch (error) {
              if (error && error.name === "AbortError") {
                return;
              }
            }
          }

          const link = element("a");

          link.setAttribute("href", image.getAttribute("src"));
          link.setAttribute("download", storyFileName(code));
          link.click();

          announce("저장되지 않으면 그림을 길게 눌러 저장해 주세요.");
        }

        image.addEventListener("load", async () => {
          try {
            file = await imageToFile(image, storyFileName(code));
          } catch {
            file = null;
          }

          save.disabled = false;
        });

        image.addEventListener("error", () => {
          announce("그림을 불러오지 못했어요. 잠시 뒤 다시 눌러 주세요.");
          panel.replaceChildren();
          panel.hidden = true;
          open.setAttribute("aria-expanded", "false");
        });

        image.setAttribute("src", `img/story/${code}.jpg`);

        panel.append(
          image,
          save,
          element(
            "p",
            "small muted center",
            "저장이 안 되면 그림을 길게 눌러 주세요. 스토리의 링크 스티커에 궁합 링크를 붙이면 친구가 바로 해 볼 수 있어요."
          )
        );
      }
    );

    open.setAttribute("aria-expanded", "false");
    box.append(open, panel);

    return box;
  }

  function renderShareActions(code, shared) {
    const section = element("section", "actions");

    if (shared) {
      section.append(
        button(
          "나도 테스트하고 친구와 궁합 보기",
          "btn primary",
          () => {
            friendCode = code;
            startQuiz();
          }
        ),
        button(
          "이 결과 링크 복사",
          "btn outline",
          event => copyLink(
            resultUrl(code),
            event.currentTarget
          )
        )
      );

      return section;
    }

    const copyRow = element("div", "copy-row");

    copyRow.append(
      button(
        "결과 링크 복사",
        "btn outline",
        event => copyLink(
          resultUrl(code),
          event.currentTarget
        )
      ),
      button(
        "궁합 링크 복사",
        "btn outline",
        event => copyLink(
          inviteUrl(code),
          event.currentTarget
        )
      )
    );

    // 친구 링크로 들어와 테스트를 마치면, 초대한 친구는 아직 궁합을 못 봤습니다.
    const paired = validCode(friendCode);
    const sendBack = paired && !pairSeen;

    if (sendBack) {
      section.append(
        button(
          "친구에게 우리 궁합 보내기",
          "btn primary",
          event => shareLink(
            "우리 둘의 연애 불빛",
            "우리 궁합 나왔어! 눌러서 같이 보자.",
            pairUrl(code, friendCode),
            event.currentTarget
          )
        )
      );
    }

    const shareMine = button(
      "내 결과 공유하기",
      paired ? "btn outline" : "btn primary",
      event => shareLink(
        "나의 연애 불빛 찾기",
        resultShareText(code),
        resultUrl(code),
        event.currentTarget
      )
    );

    const inviteFriend = button(
      paired ? "다른 친구랑 궁합 보기" : "친구랑 궁합 보기",
      paired && !sendBack ? "btn primary" : "btn secondary",
      event => shareLink(
        "우리 둘, 연애하면 잘 맞을까?",
        `나는 ${resultName(code)} 유형이래. 너도 해 보고 우리 궁합을 확인해 봐!`,
        inviteUrl(code),
        event.currentTarget
      )
    );

    section.append(
      ...(paired ? [inviteFriend, shareMine] : [shareMine, inviteFriend]),
      renderStoryImage(code),
      copyRow,
      element(
        "p",
        "small muted center",
        sendBack
          ? "우리 궁합 링크에는 두 사람의 유형만 들어가요. 개별 답변은 포함되지 않아요."
          : "궁합 링크에는 내 유형만 들어가요. 개별 답변은 포함되지 않아요."
      )
    );

    return section;
  }

  function shuffle(items) {
    const copy = [...items];

    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
  }

  function renderGame(code) {
    const section = element("section", "panel");

    section.append(
      element("p", "eyebrow", "작은 데이트 게임"),
      element("h2", "", "오늘 나에게 어울리는 데이트는?"),
      element(
        "p",
        "muted",
        "마음이 가는 불빛 카드 한 장을 뒤집어 보세요."
      )
    );

    const grid = element("div", "game-grid");
    const output = element("div", "game-output");

    output.setAttribute("aria-live", "polite");
    output.setAttribute("aria-atomic", "true");
    output.hidden = true;

    const replay = button(
      "카드 다시 섞기",
      "btn outline game-replay",
      () => {
        resetGame();

        const first = grid.querySelector("button");

        if (first) {
          first.focus();
        }
      }
    );

    replay.hidden = true;

    function resetGame() {
      grid.replaceChildren();
      output.replaceChildren();

      output.hidden = true;
      replay.hidden = true;

      let opened = false;

      const base = baseCode(code);
      const matches = WEB[base].matches;

      const deck = shuffle([
        base,
        matches[0].code,
        matches[1].code
      ]);

      deck.forEach((typeCode, index) => {
        const card = button(
          `${index + 1}번 카드`,
          "game-card",
          () => {
            if (opened) {
              return;
            }

            opened = true;

            for (const item of grid.children) {
              item.disabled = true;
            }

            card.classList.add("chosen");
            card.textContent = "열린 카드";

            const date = DATES[typeCode];

            output.hidden = false;

            output.append(
              element("h3", "accent", date.title),
              element("p", "", date.text),
              element(
                "p",
                "small muted",
                `${TYPES[typeCode].name} 유형과 함께 상상해 보세요.`
              )
            );

            replay.hidden = false;
          }
        );

        card.setAttribute(
          "aria-label",
          `${index + 1}번 데이트 카드 뒤집기`
        );

        grid.append(card);
      });
    }

    section.append(grid, output, replay);

    resetGame();

    return section;
  }

  // 아이폰은 앱스토어로 바로, 나머지는 설치 안내 쪽으로 보냄. 결과는 어디에도 보내지 않고, 애플에는 홈페이지 이름과 들어온 채널 이름(인스타 등)만 전함
  function storeLink(link) {
    const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
    link.setAttribute("href", !ios ? "app.html" : window.pickonStore ? window.pickonStore("lovetest") : "https://apps.apple.com/kr/app/id6845802739?pt=129969937&ct=lovetest&mt=8");
    link.setAttribute("referrerpolicy", ios ? "origin" : "no-referrer");
  }

  function renderAppLink(code) {
    const box = element("section", "app-box");

    box.append(
      element("p", "eyebrow", "PICKON LOVE"),
      element("h2", "", webCopy(code).cta),
      element(
        "p",
        "muted",
        "픽온러브는 매일 저녁 6시에 몇 분만 소개해 드려요. 첫마디가 어려우면 질문 카드에서 골라 보내도 돼요."
      )
    );

    const link = element(
      "a",
      "btn primary",
      "픽온러브 앱 받기"
    );

    storeLink(link);

    box.append(
      link,
      element("p", "small muted", "만 19세 이상 이용 가능"),
      element(
        "p",
        "small muted app-type-note",
        "앱에서는 기본 8가지 불빛으로 보여요."
      )
    );

    return box;
  }

  function renderResult(code, shared) {
    if (!validCode(code)) {
      renderIntro();
      return;
    }

    // 이전 결과에서 선택한 성격 유형을 가져오지 않습니다.
    selectedMbti = null;

    const screen = makeScreen();

    document.title =
      `${resultName(code)} | 나의 연애 불빛 찾기`;

    screen.append(resultCard(code, shared));

    if (validCode(friendCode)) {
      screen.append(
        renderComparison(code, friendCode)
      );
    }

    screen.append(renderShareActions(code, shared));

    // 내 결과를 본 사람에게는 공유 바로 아래에서 앱을 안내합니다(맨 아래까지 내리지 않아도 보이게).
    // 친구가 공유한 결과에는 내 성격 유형을 덧붙이지 않고, 테스트를 먼저 권한 뒤 앱은 아래에서 안내합니다.
    if (!shared) {
      screen.append(
        renderAppLink(code),
        renderMbtiSection(code)
      );
    }

    screen.append(
      renderAxes(code),
      renderDetails(code),
      renderMatches(code),
      renderGame(code)
    );

    if (shared) {
      screen.append(renderAppLink(code));
    } else {
      const again = element("a", "btn secondary", "픽온러브 앱 받기");
      storeLink(again);
      screen.append(again);
    }

    if (shared) {
      screen.append(
        button(
          "내 연애 불빛 찾기",
          "btn outline",
          () => {
            friendCode = null;
            startQuiz();
          }
        )
      );
    } else {
      screen.append(
        button(
          "테스트 다시 하기",
          "btn outline",
          startQuiz
        )
      );
    }

    screen.append(
      button(
        "처음 화면으로",
        "btn plain",
        () => {
          friendCode = null;
          answers = [];
          current = 0;
          navigationLocked = false;
          selectedMbti = null;

          updateUrl(cleanUrl().href);
          renderIntro();
        }
      )
    );

    showScreen(screen);

    answers = [];
  }

  function loadFromUrl() {
    const url = new URL(window.location.href);

    answers = [];
    current = 0;
    navigationLocked = false;
    selectedMbti = null;

    const incoming = url.searchParams.get("with");

    friendCode = validCode(incoming) ? incoming : null;
    pairSeen = url.searchParams.get("seen") === "1";

    const matched = /^#r=([12]{3,4})$/.exec(url.hash);

    if (matched && validCode(matched[1])) {
      const code = matched[1];

      renderResult(code, !friendCode);

      return;
    }

    renderIntro();
  }

  window.addEventListener("hashchange", loadFromUrl);

  loadFromUrl();
})();
