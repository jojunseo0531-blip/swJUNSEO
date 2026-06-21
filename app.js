// ==========================================
// Moodify - Application Logic & Music Data
// ==========================================

// 1. MUSIC DATABASE (40 Songs - 5 songs per each of 8 moods)
const SONGS = [
  // 행복 (Happy)
  {
    id: 1,
    title: "Dynamite",
    artist: "BTS",
    tags: ["행복"],
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&auto=format&fit=crop&q=80",
    story: "전 세계를 희망과 활력으로 물들인 경쾌한 디스코 팝 곡입니다. 코로나19로 힘든 시기를 겪는 대중에게 활력을 불어넣고자 하는 멤버들의 진솔한 마음이 담겨 있습니다.",
    lyrics: "Shining through the city with a little funk and soul / So light it up like dynamite, woah"
  },
  {
    id: 2,
    title: "Happy",
    artist: "Pharrell Williams",
    tags: ["행복"],
    cover: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&auto=format&fit=crop&q=80",
    story: "영화 '슈퍼배드 2'의 OST로 수록되어 전 세계적인 메가 히트를 기록한 곡입니다. 어떤 난관이 있어도 행복을 잃지 말자는 메시지를 박수 소리와 밝은 소울 비트로 유쾌하게 풀어냈습니다.",
    lyrics: "Because I'm happy / Clap along if you feel like a room without a roof"
  },
  {
    id: 3,
    title: "붉은 노을",
    artist: "BIGBANG",
    tags: ["행복", "드라이브"],
    cover: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=300&auto=format&fit=crop&q=80",
    story: "이문세의 클래식 명곡을 빅뱅만의 트렌디하고 세련된 힙합 팝 사운드로 리메이크한 노래입니다. 세대를 아우르는 경쾌하고 희망찬 멜로디가 에너지를 선사합니다.",
    lyrics: "난 너를 사랑해 (Oh I love you girl) 이 세상은 너뿐이야 소리쳐 부르지만"
  },
  {
    id: 4,
    title: "오랜 날 오랜 밤",
    artist: "AKMU (악뮤)",
    tags: ["행복", "설렘"],
    cover: "https://images.unsplash.com/photo-1490730141103-6cac27aaab94?w=300&auto=format&fit=crop&q=80",
    story: "사랑했던 사람과의 지난 시간들을 소중하고 아름다운 기억으로 간직하겠다는 마음을 밝고 서정적인 멜로디에 담아냈습니다. 순수한 감성의 보이스 하모니가 따스함을 안겨줍니다.",
    lyrics: "오랜 날 오랜 밤 동안 정말 사랑했던 바람에 그랬던 거야"
  },
  {
    id: 5,
    title: "밤편지",
    artist: "아이유 (IU)",
    tags: ["행복", "휴식"],
    cover: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=300&auto=format&fit=crop&q=80",
    story: "어두운 밤, 사랑하는 사람의 잠자리가 평온하길 바라며 조심스럽게 띄우는 편지 같은 노래입니다. 아이유의 맑고 고요한 목소리가 깊은 심리적 안정감과 소박한 행복을 느끼게 합니다.",
    lyrics: "이 밤 그날의 반딧불을 당신의 창 가까이 보낼게요 / 음 사랑한다는 말이에요"
  },

  // 슬픔 (Sad)
  {
    id: 6,
    title: "하루 끝",
    artist: "아이유 (IU)",
    tags: ["슬픔", "설렘"],
    cover: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=300&auto=format&fit=crop&q=80",
    story: "상대방을 향한 큰 호감과 짝사랑의 초조함을 숨긴 채, 하루의 끝에 느끼는 쓸쓸함과 복잡한 마음을 이중적인 밝고 아련한 업템포 리듬으로 노래했습니다.",
    lyrics: "제 자릴 못 찾고 헤매는 내 맘이 말하잖아 / 내 마음에 한 번만 들어와 봐요"
  },
  {
    id: 7,
    title: "한 페이지가 될 수 있게",
    artist: "DAY6",
    tags: ["슬픔", "드라이브"],
    cover: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=300&auto=format&fit=crop&q=80",
    story: "우리의 청춘 중 한 페이지를 아름답게 채워 나가자는 다짐을 청량한 록 사운드로 쏟아낸 노래입니다. 지나간 아픔을 딛고 앞으로 나아가는 젊음의 아련한 찬가로 꼽힙니다.",
    lyrics: "아름다운 청춘의 한 장을 함께 써 내려가자 / 너와의 추억들로 가득 채우고 싶어"
  },
  {
    id: 8,
    title: "시든 꽃에 물을 주듯",
    artist: "HYNN (박혜원)",
    tags: ["슬픔"],
    cover: "https://images.unsplash.com/photo-1484829301302-d4cf95786762?w=300&auto=format&fit=crop&q=80",
    story: "이미 시들어 사랑의 기운이 꺼진 관계를 되살리려 헛되이 애쓰는 마음의 아픔을 식물에 빗대어 절규하듯 노래합니다. 폭발적인 보컬 실력과 가슴 아픈 가사가 돋보입니다.",
    lyrics: "시든 꽃에 물을 주듯 아무리 노력해봐도 / 우리 이미 끝난 사이라는 걸 나도 잘 알고 있어"
  },
  {
    id: 9,
    title: "모든 날, 모든 순간",
    artist: "폴킴",
    tags: ["슬픔", "휴식"],
    cover: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=300&auto=format&fit=crop&q=80",
    story: "기적처럼 만난 소중한 사랑이 삶의 고단함 속에서 유일한 위로가 되어준 것에 대한 고마움과, 그에 얽힌 아프고 아련한 추억들을 진정성 있는 미성으로 읊어낸 감성 발라드입니다.",
    lyrics: "갈 수 없는 나라에 홀로 버려진 것처럼 / 언제나 나를 믿어준 너에게 감사해"
  },
  {
    id: 10,
    title: "이런 엔딩 (Ending Scene)",
    artist: "아이유 (IU)",
    tags: ["슬픔"],
    cover: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=300&auto=format&fit=crop&q=80",
    story: "이별의 마침표를 찍는 순간, 서로를 사랑했지만 더 이상 함께할 수 없음을 인정하며 가장 어울리는 결말을 선물해 주려는 애틋하고도 처연한 감성을 담은 잔잔한 발라드입니다.",
    lyrics: "아무 말도 못 하고 난 울기만 하잖아 / 너는 더 행복할 권리가 있어"
  },

  // 공부 (Study)
  {
    id: 11,
    title: "Rain Drop",
    artist: "아이유 (IU)",
    tags: ["공부", "휴식"],
    cover: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=300&auto=format&fit=crop&q=80",
    story: "촉촉이 내리는 빗방울을 보며 사랑에 대한 상상을 차분하고 동화적으로 그려냈습니다. 미디움 템포의 가벼운 어쿠스틱 사운드가 마음의 소음을 차단하고 공부 효율을 높여 줍니다.",
    lyrics: "소나기가 내리려나 봐요 / 내 머리 위로 떨어지는 빗방울 하나"
  },
  {
    id: 12,
    title: "Lo-Fi Study Beats",
    artist: "Lofi Girl",
    tags: ["공부", "집중"],
    cover: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&auto=format&fit=crop&q=80",
    story: "전 세계 학생들과 개발자들의 영원한 동반자, 로파이 걸 채널의 시그니처 앰비언트 비트입니다. 적당한 백색소음과 심박수와 일치하는 편안한 템포가 두뇌의 인지력을 향상시킵니다.",
    lyrics: "(가사 없는 연주곡 - 편안한 로파이 비트가 집중력을 보조합니다)"
  },
  {
    id: 13,
    title: "봄날",
    artist: "BTS",
    tags: ["공부", "슬픔"],
    cover: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=300&auto=format&fit=crop&q=80",
    story: "그리운 친구들과의 재회를 기다리는 따뜻한 메시지를 담은 대중적인 얼터너티브 힙합 곡입니다. 곡 전체를 지배하는 고요하면서도 아련한 신디사이저 리프가 마음을 편하게 가라앉힙니다.",
    lyrics: "보고 싶다 이렇게 말하니까 더 보고 싶다 / 너희 사진을 보고 있어도 보고 싶다"
  },
  {
    id: 14,
    title: "River Flows In You",
    artist: "이루마",
    tags: ["공부", "집중"],
    cover: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300&auto=format&fit=crop&q=80",
    story: "이루마의 대표적인 뉴에이지 피아노곡으로, 마음을 어루만져 주는 따뜻하고 유려한 멜로디 선율이 일품입니다. 집중력이 필요한 시험기간이나 책을 읽을 때 배경음으로 탁월합니다.",
    lyrics: "(가사 없는 피아노 연주곡 - 강물이 흐르듯 부드러운 선율이 마음에 스며듭니다)"
  },
  {
    id: 15,
    title: "Gymnopédie No.1",
    artist: "Erik Satie",
    tags: ["공부", "휴식"],
    cover: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300&auto=format&fit=crop&q=80",
    story: "에릭 사티가 작곡한 기묘하고 평화로운 분위기의 클래식 피아노 소품입니다. 불필요한 긴장을 낮추고 차분한 몰입을 가능케 하는 미니멀한 구성이 특징입니다.",
    lyrics: "(가사 없는 클래식 피아노곡 - 정적인 선율이 무거운 생각들을 덜어냅니다)"
  },

  // 운동 (Exercise)
  {
    id: 16,
    title: "Power",
    artist: "Kanye West",
    tags: ["운동"],
    cover: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=300&auto=format&fit=crop&q=80",
    story: "웅장한 군가풍의 코러스와 가슴을 쿵쾅거리게 하는 묵직한 힙합 베이스가 듣는 이의 아드레날린을 폭발시키는 파워 앤섬입니다. 고강도 웨이트나 인터벌 러닝에 완벽히 어울립니다.",
    lyrics: "No one man should have all that power / The clock's ticking, I just count the hours"
  },
  {
    id: 17,
    title: "Butter",
    artist: "BTS",
    tags: ["운동", "행복"],
    cover: "https://images.unsplash.com/photo-1502904585520-fa45145f94b4?w=300&auto=format&fit=crop&q=80",
    story: "도입부의 묵직한 신스 베이스라인이 단번에 귀를 사로잡는 청량한 댄스 팝 곡입니다. 흥겨운 비트에 맞춰 신나게 러닝이나 스트레칭을 할 때 페이스를 유지하는 힘이 됩니다.",
    lyrics: "Smooth like butter, like a criminal undercover / Gon' pop like trouble breaking into your heart like that"
  },
  {
    id: 18,
    title: "Level Up",
    artist: "Ciara",
    tags: ["운동"],
    cover: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=300&auto=format&fit=crop&q=80",
    story: "어제보다 나은 오늘의 나로 계속 '레벨 업'하자는 자기계발 메시지를 극도로 빠른 템포와 격동적인 춤 비트에 실어냈습니다. 홈트레이닝 및 스피닝 중 동기부여에 매우 효과적입니다.",
    lyrics: "Level up, level up, level up, level up, level up / All this on me, so yummy, all this oh so sweet"
  },
  {
    id: 19,
    title: "Believer",
    artist: "Imagine Dragons",
    tags: ["운동", "집중"],
    cover: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=300&auto=format&fit=crop&q=80",
    story: "마음의 고통을 딛고 스스로를 믿으며 전진하겠다는 단단한 신념을 보컬 댄 레이놀즈의 강인한 음색과 우렁찬 퍼커션 비트로 담았습니다. 격렬한 크로스핏 세션의 배경 음악으로 손색없습니다.",
    lyrics: "Pain! You made me a, you made me a believer, believer / Pain! You break me down and build me up"
  },
  {
    id: 20,
    title: "챔피언",
    artist: "싸이 (PSY)",
    tags: ["운동", "행복"],
    cover: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&auto=format&fit=crop&q=80",
    story: "록 밴드 '산울림'의 리프를 샘플링하여, 일상에 지친 우리 모두가 자기 삶의 진짜 챔피언이자 주인공이라고 외치는 에너제틱한 댄스곡입니다. 유산소 운동 텐션을 최대로 올려줍니다.",
    lyrics: "둥근 해가 떴습니다 자리에서 일어나 / 소리 지르는 네가 음악에 미치는 네가 챔피언"
  },

  // 휴식 (Rest)
  {
    id: 21,
    title: "옥탑방 (Rooftop)",
    artist: "N.Flying (엔플라잉)",
    tags: ["휴식", "설렘"],
    cover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=300&auto=format&fit=crop&q=80",
    story: "어느 여름날 밤, 옥탑방 간이 의자에 나란히 앉아 함께 별을 보던 연인들의 예쁘고 평온했던 순간을 밴드 사운드로 풋풋하게 담아낸 곡입니다. 편안히 기댄 채 들으며 이완하기 좋습니다.",
    lyrics: "너는 별을 보자며 내 손을 잡아 끌었지 / 좁은 옥탑방에 누워 밤하늘에 별을 그리며"
  },
  {
    id: 22,
    title: "Strawberry Moon",
    artist: "아이유 (IU)",
    tags: ["휴식", "설렘"],
    cover: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=300&auto=format&fit=crop&q=80",
    story: "포근하고 몽환적인 핑크빛 딸기 달(Strawberry Moon)이 뜬 밤하늘 아래서 즐기는 꿈결 같은 휴식과 낭만을 형상화한 곡입니다. 긴 하루의 끝자락을 달콤하게 어루만져 줍니다.",
    lyrics: "달이 익어가니 서둘러 젊은 피를 마셔라 / 삶이 어떻게 더 완벽해, ooh 우리 둘의 strawberry moon"
  },
  {
    id: 23,
    title: "Re:wind",
    artist: "이세계아이돌",
    tags: ["휴식", "행복"],
    cover: "https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=300&auto=format&fit=crop&q=80",
    story: "함께 나눈 소중한 시간과 추억들을 회상하며 다시 만나게 될 기적을 노래한 따뜻한 팝 발라드입니다. 부드러운 피아노와 어쿠스틱 선율이 상처받고 피곤한 마음을 토닥여 줍니다.",
    lyrics: "다시 한 번 그때의 기적을 보여줘 / 영원을 약속할게 내 맘을 전해줘"
  },
  {
    id: 24,
    title: "comethru",
    artist: "Jeremy Zucker",
    tags: ["휴식"],
    cover: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?w=300&auto=format&fit=crop&q=80",
    story: "복잡한 바깥 세계에서 잠시 탈출하여 나만의 고요한 방 구석에서 듣기 좋은 감미로운 어쿠스틱 기타 팝입니다. 혼자만의 충전 시간이 필요한 휴식 시간에 최적화되어 있습니다.",
    lyrics: "Now I'm shaking, drinking all this coffee / Runnin' from these thoughts, baby, need you to comethru"
  },
  {
    id: 25,
    title: "바다 (Ocean Breeze)",
    artist: "기리보이",
    tags: ["휴식", "드라이브"],
    cover: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?w=300&auto=format&fit=crop&q=80",
    story: "무덥고 답답한 도시의 빌딩 숲을 탈출해 시원한 바닷바람이 부는 모래사장에 털썩 누운 상상을 자아내는 이지리스닝 로파이 힙합곡입니다. 일탈을 갈망하는 휴식 시간에 추천합니다.",
    lyrics: "시원한 바람이 불어오는 곳으로 가 / 그냥 훌쩍 떠나버려 우리 둘이서"
  },

  // 드라이브 (Drive)
  {
    id: 26,
    title: "여행",
    artist: "볼빨간사춘기",
    tags: ["드라이브", "행복"],
    cover: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=300&auto=format&fit=crop&q=80",
    story: "꽉 막힌 일상을 벗어나 여권 가방을 메고 드넓은 공항으로 떠나는 길의 설렘을 톡톡 튀는 일렉기타 리프로 시원하게 질주하는 청량 드라이브 팝의 대표주자입니다.",
    lyrics: "저 오늘 떠나요 공항으로 / 핸드폰 꺼놔요 제발 날 찾지 말아줘"
  },
  {
    id: 27,
    title: "Blinding Lights",
    artist: "The Weeknd",
    tags: ["드라이브", "운동"],
    cover: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=300&auto=format&fit=crop&q=80",
    story: "80년대 복고풍 레트로 신스웨이브(Synthwave) 감성을 세련되게 부활시켜 글로벌 1위를 차지한 곡입니다. 쉴 새 없이 몰아치는 청량한 신디사이저 사운드가 밤 드라이브 시 가속 페달을 밟고 싶게 만듭니다.",
    lyrics: "I'm blinded by the lights / No, I can't sleep until I feel your touch"
  },
  {
    id: 28,
    title: "Hype Boy",
    artist: "NewJeans",
    tags: ["드라이브", "설렘"],
    cover: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=300&auto=format&fit=crop&q=80",
    story: "독특한 뭄바톤 비트와 트렌디한 일렉트로 팝 사운드가 어우러져 청량한 드라이빙 감성을 연출합니다. 차창을 활짝 열고 불어오는 바람을 느끼며 신나게 듣기 좋습니다.",
    lyrics: "Baby, 하필 너라서 맘에 걸려 / Cause I know what you like boy"
  },
  {
    id: 29,
    title: "아로하 (Aloha)",
    artist: "조정석",
    tags: ["드라이브", "행복"],
    cover: "https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=300&auto=format&fit=crop&q=80",
    story: "드라마 '슬기로운 의사생활' OST로 수록되어 쿨의 명곡을 사랑스럽게 리메이크했습니다. 햇살이 내리쬐는 낮 시간의 평화롭고 달콤한 드라이브에 더없이 어울리는 밝은 미소 가득한 미디엄 템포 곡입니다.",
    lyrics: "어두운 불빛 아래 촛불 하나 / 와인 잔에 담긴 약속 하나"
  },
  {
    id: 30,
    title: "Speeding",
    artist: "Joe Satriani",
    tags: ["드라이브"],
    cover: "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?w=300&auto=format&fit=crop&q=80",
    story: "세계적인 전설의 기타리스트 조 사트리아니의 박진감 넘치는 일렉트릭 기타 연주곡입니다. 가쁜 숨을 몰아쉬는 듯한 리듬과 청량한 벤딩 기타 연주가 질주 쾌감을 일깨웁니다.",
    lyrics: "(가사 없는 기타 인스트루멘탈 - 시원하고 빠른 전개가 드라이브의 흥을 돋웁니다)"
  },

  // 설렘 (Excitement)
  {
    id: 31,
    title: "신호등",
    artist: "이무진",
    tags: ["설렘", "행복"],
    cover: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=300&auto=format&fit=crop&q=80",
    story: "성인이라는 사회에 첫발을 디딘 초년생의 설레면서도 혼란스러운 감정을 빨갛고 파란 신호등과 노란색의 대기 상태에 빗댄 재치 있고 신나는 청춘 송입니다.",
    lyrics: "붉은색 푸른색 그 사이 3초 그 짧은 시간 / 노란색 빛을 발하는 내 머릿속의 빨간불"
  },
  {
    id: 32,
    title: "밤하늘의 별을 (2020)",
    artist: "경서",
    tags: ["설렘"],
    cover: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&auto=format&fit=crop&q=80",
    story: "2010년 엄청난 인기를 끌었던 미니홈피 대표 고백 송 양정승의 원곡을 경서 특유의 맑고 풋풋한 목소리로 세련되게 재해석했습니다. 고백을 앞둔 두근거리는 설렘을 담고 있습니다.",
    lyrics: "밤하늘의 별을 따서 너에게 줄래 / 너는 내게 가장 귀한 사람이니까"
  },
  {
    id: 33,
    title: "Ditto",
    artist: "NewJeans",
    tags: ["설렘", "공부"],
    cover: "https://images.unsplash.com/photo-1516575307990-8805096db5cd?w=300&auto=format&fit=crop&q=80",
    story: "신비롭고 몽환적인 볼티모어 클럽 댄스 장르를 결합하여, 유년 시절의 아련하고 신비로운 첫사랑의 떨림과 짝사랑의 아련한 설렘을 녹스텔지어 감성으로 복원해 낸 명작입니다.",
    lyrics: "Stay in the middle / Like you a little, don't want no riddle"
  },
  {
    id: 34,
    title: "주저하는 연인들을 위해",
    artist: "잔나비",
    tags: ["설렘", "슬픔"],
    cover: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=300&auto=format&fit=crop&q=80",
    story: "상처받는 것이 두려워 시작을 망설이는 연인들의 솔직하고 서툰 감정을 빈티지하고 낭만적인 밴드 사운드로 노래했습니다. 감성의 서정성이 가슴을 저미게 합니다.",
    lyrics: "나는 읽기 쉬운 마음이야 / 당신도 슥 훑고 가셔요"
  },
  {
    id: 35,
    title: "Love Lee",
    artist: "AKMU (악뮤)",
    tags: ["설렘", "행복"],
    cover: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80",
    story: "러블리(Lovely)와 악뮤 남매의 성씨인 이(Lee)를 재치 있게 결합하여, 통통 튀는 사랑에 빠진 솔직하고 귀여운 기분을 경쾌한 어쿠스틱 사운드로 흥겹게 풀어냈습니다.",
    lyrics: "너에게는 다 퍼주고 싶어 / 내 맘이 말하는 귀여운 소리를 들어봐"
  },

  // 집중 (Focus)
  {
    id: 36,
    title: "Deep Focus Lofi",
    artist: "Ambient Lab",
    tags: ["집중", "공부"],
    cover: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=300&auto=format&fit=crop&q=80",
    story: "부드럽고 둥글둥글한 비트와 은은하게 울리는 피아노 건반 소리가 코딩이나 설계, 독서 등의 장시간 몰입 업무 시 잡념을 분산시키고 집중을 보조하는 인스트루멘탈 엠비언트 비트입니다.",
    lyrics: "(가사 없는 연주곡 - 심층 집중 상태를 도와주는 편안한 루프 비트)"
  },
  {
    id: 37,
    title: "Canon in D (Piano Cover)",
    artist: "Pachelbel",
    tags: ["집중"],
    cover: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=300&auto=format&fit=crop&q=80",
    story: "파헬벨의 위대한 명곡인 캐논을 피아노 단독 편곡으로 연주해 안정된 박자감을 느끼게 해 줍니다. 수학 계산이나 논리적 사고 시 두뇌에 정밀한 집중 공간을 창출합니다.",
    lyrics: "(가사 없는 피아노곡 - 대칭적인 선율 구조가 논리적 집중력을 배가시킵니다)"
  },
  {
    id: 38,
    title: "Midnight City Ambient",
    artist: "Sleepy Town",
    tags: ["집중", "휴식"],
    cover: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&auto=format&fit=crop&q=80",
    story: "도심의 창밖으로 떨어지는 고즈넉한 빗소리와 부드러운 신디사이저 패드가 어우러져, 완벽히 고립된 나만의 작업 영역을 느낄 수 있도록 설계된 몰입형 엠비언트입니다.",
    lyrics: "(가사 없는 빗소리 엠비언트 - 내면의 소리에 집중할 수 있는 차분한 소음입니다)"
  },
  {
    id: 39,
    title: "Space Journey",
    artist: "Synthwave Pilot",
    tags: ["집중"],
    cover: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=300&auto=format&fit=crop&q=80",
    story: "은하수 사이를 조용히 여행하는 우주 비행사처럼, 잔잔하고 웅장하게 퍼지는 전자 음향(Synth Pad)이 귀를 포근하게 덮어주어 불필요한 시선과 생각을 가둬 몰입감을 고양합니다.",
    lyrics: "(가사 없는 신스 패드 연주곡 - 우주의 공명처럼 맑게 집중을 지탱합니다)"
  },
  {
    id: 40,
    title: "에필로그 (Epilogue)",
    artist: "아이유 (IU)",
    tags: ["집중", "휴식"],
    cover: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=300&auto=format&fit=crop&q=80",
    story: "질문의 끝에 다다라 소박하고 차분하게 마음을 고백하듯 흘러나오는 피아노 소품 위에 얹어지는 보컬이 매력적입니다. 일과를 끝낸 성찰적 집중 및 일지 작성 시 곁들이기 좋은 차분한 곡입니다.",
    lyrics: "나를 알게 되어서 기뻤는지 / 나를 사랑해서 좋았었는지"
  }
];

// 2. STATE MANAGEMENT
let selectedMoods = [];
let libraryIds = [];
let toastTimeout = null;

// 3. INITIALIZATION ON PAGE LOAD
document.addEventListener("DOMContentLoaded", () => {
  // Load library from LocalStorage
  const savedLibrary = localStorage.getItem("moodify_library");
  if (savedLibrary) {
    try {
      libraryIds = JSON.parse(savedLibrary);
    } catch (e) {
      console.error("Failed to parse library from LocalStorage:", e);
      libraryIds = [];
    }
  }
  
  updateLibraryBadge();
  
  // Attach key events (Esc to close modal, etc.)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
    }
  });
  
  // Set default view
  showSection("home");
});

// 4. NAVIGATION SECTION CONTROL
function showSection(sectionId) {
  // Toggle Active Class for nav buttons
  const navHome = document.getElementById("nav-home");
  const navLibrary = document.getElementById("nav-library");
  
  if (sectionId === "home") {
    navHome.classList.add("active");
    navLibrary.classList.remove("active");
    
    document.getElementById("section-home").classList.add("active");
    document.getElementById("section-library").classList.remove("active");
  } else if (sectionId === "library") {
    navHome.classList.remove("active");
    navLibrary.classList.add("active");
    
    document.getElementById("section-home").classList.remove("active");
    document.getElementById("section-library").classList.add("active");
    
    // Render My Library list
    renderLibrary();
  }
  
  // Scroll to top of section
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// 5. USER MOOD CARD SELECTION (Step 1)
function toggleMood(cardElement) {
  const mood = cardElement.getAttribute("data-mood");
  
  // Check if it's already active
  if (cardElement.classList.contains("active")) {
    cardElement.classList.remove("active");
    selectedMoods = selectedMoods.filter(m => m !== mood);
  } else {
    cardElement.classList.add("active");
    selectedMoods.push(mood);
  }
  
  // If user selected something, hide alert immediately
  if (selectedMoods.length > 0) {
    document.getElementById("alert-msg").classList.remove("show");
  }
}

// 6. RECOMMENDATION CUBIC FILTERING (Step 2)
function getRecommendations() {
  const alertMsg = document.getElementById("alert-msg");
  const btnRecommend = document.getElementById("btn-recommend");
  const resultsSection = document.getElementById("results-section");
  const songListContainer = document.getElementById("song-list");
  const resultsCount = document.getElementById("results-count");
  const vinylElement = document.getElementById("hero-vinyl");
  
  // Step 1: Validation Check
  if (selectedMoods.length === 0) {
    alertMsg.classList.add("show");
    
    // Add temporary shake animation to button for high quality interactions
    btnRecommend.style.animation = "none";
    setTimeout(() => {
      btnRecommend.style.animation = "bounce 0.4s ease";
    }, 10);
    return;
  }
  
  alertMsg.classList.remove("show");
  
  // Interactive Loader simulation
  const btnText = btnRecommend.querySelector(".btn-text");
  const btnLoader = btnRecommend.querySelector(".btn-loader");
  
  btnRecommend.disabled = true;
  btnText.style.display = "none";
  btnLoader.style.display = "inline-flex";
  
  // Speed up vinyl spin during load animation
  if (vinylElement) {
    vinylElement.style.animation = "spin 2s linear infinite";
  }
  
  setTimeout(() => {
    // Restore button states
    btnRecommend.disabled = false;
    btnText.style.display = "inline";
    btnLoader.style.display = "none";
    if (vinylElement) {
      vinylElement.style.animation = "spin 12s linear infinite";
    }
    
    // Filter matching songs
    // A song matches if it has at least one of the selected tags
    let matchedSongs = SONGS.filter(song => {
      return song.tags.some(tag => selectedMoods.includes(tag));
    });
    
    // SMART SORTING:
    // Sort songs by the number of matching tags (descending), so the most relevant songs are on top.
    matchedSongs.sort((a, b) => {
      const matchCountA = a.tags.filter(t => selectedMoods.includes(t)).length;
      const matchCountB = b.tags.filter(t => selectedMoods.includes(t)).length;
      if (matchCountA !== matchCountB) {
        return matchCountB - matchCountA; // More matches first
      }
      return a.id - b.id; // Secondary sorting by ID
    });
    
    // Render Results
    resultsCount.textContent = `총 ${matchedSongs.length}곡 매칭됨`;
    
    if (matchedSongs.length === 0) {
      songListContainer.innerHTML = `
        <div style="text-align: center; padding: 40px; color: var(--text-muted);">
          어라? 매칭되는 곡이 없어요. 다른 태그를 선택해 보세요! 🎵
        </div>
      `;
    } else {
      songListContainer.innerHTML = matchedSongs.map(song => renderSongCard(song, 'recommend')).join('');
    }
    
    // Show results and scroll
    resultsSection.style.display = "block";
    
    // Slight delay to ensure CSS display update registers for smooth scrolling
    setTimeout(() => {
      resultsSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
    
  }, 1000); // 1-second delightful curation delay
}

// Render single song card HTML template
function renderSongCard(song, type) {
  const isAdded = libraryIds.includes(song.id);
  const actionButton = type === 'recommend' 
    ? `<button class="btn-action btn-add ${isAdded ? 'in-library' : ''}" onclick="toggleLibrary(${song.id})" title="${isAdded ? '보관함에서 제거' : '보관함에 추가'}">♥</button>`
    : `<button class="btn-action btn-delete" onclick="removeFromLibrary(${song.id})" title="보관함에서 삭제">✕</button>`;
    
  return `
    <div class="song-card" data-id="${song.id}">
      <div class="song-info-wrap">
        <div class="song-cover-wrap">
          <img src="${song.cover}" alt="${song.title} 앨범 커버" class="song-cover" loading="lazy" />
        </div>
        <div class="song-details">
          <div class="song-meta">
            <span class="song-artist">${song.artist}</span>
            <div class="song-tags">
              ${song.tags.map(t => `<span class="song-tag">${t}</span>`).join('')}
            </div>
          </div>
          <div class="song-title-row">
            <h3 class="song-title">${song.title}</h3>
          </div>
        </div>
      </div>
      <div class="song-actions">
        <button class="btn-action btn-story" onclick="openStory(${song.id})" title="비하인드 스토리">?</button>
        ${actionButton}
      </div>
    </div>
  `;
}

// 7. MY LIBRARY STORAGE & CRUD (Step 3)
function updateLibraryBadge() {
  const badge = document.getElementById("library-badge");
  if (badge) {
    badge.textContent = libraryIds.length;
    // Add pop-in effect to badge
    badge.style.transform = "scale(1.3)";
    setTimeout(() => {
      badge.style.transform = "scale(1)";
    }, 200);
  }
}

function saveLibraryToStorage() {
  localStorage.setItem("moodify_library", JSON.stringify(libraryIds));
  updateLibraryBadge();
}

function toggleLibrary(songId) {
  const index = libraryIds.indexOf(songId);
  const song = SONGS.find(s => s.id === songId);
  
  if (index > -1) {
    libraryIds.splice(index, 1);
    showToast(`💔 '${song.title}' 보관함에서 삭제되었습니다.`);
  } else {
    libraryIds.push(songId);
    showToast(`💖 '${song.title}' 내 보관함에 담겼습니다!`);
  }
  
  saveLibraryToStorage();
  
  // Re-sync UI
  updateSongCardStates();
}

function removeFromLibrary(songId) {
  const song = SONGS.find(s => s.id === songId);
  libraryIds = libraryIds.filter(id => id !== songId);
  
  showToast(`💔 '${song ? song.title : '곡'}' 보관함에서 삭제되었습니다.`);
  saveLibraryToStorage();
  
  // Refresh the library list view
  renderLibrary();
}

function clearLibrary() {
  if (libraryIds.length === 0) {
    showToast("🧹 이미 보관함이 비어있습니다.");
    return;
  }
  
  if (confirm("정말로 내 보관함의 모든 음악을 지우시겠습니까?")) {
    libraryIds = [];
    saveLibraryToStorage();
    renderLibrary();
    showToast("🧹 보관함의 모든 음악이 삭제되었습니다.");
  }
}

// Render My Library list
function renderLibrary() {
  const libraryListContainer = document.getElementById("library-list");
  const libraryEmpty = document.getElementById("library-empty");
  const btnClear = document.getElementById("btn-clear");
  
  const savedSongs = SONGS.filter(song => libraryIds.includes(song.id));
  
  if (savedSongs.length === 0) {
    libraryEmpty.classList.add("show");
    libraryListContainer.innerHTML = "";
    if (btnClear) btnClear.style.display = "none";
  } else {
    libraryEmpty.classList.remove("show");
    libraryListContainer.innerHTML = savedSongs.map(song => renderSongCard(song, 'library')).join('');
    if (btnClear) btnClear.style.display = "block";
  }
}

// Synchronize Heart buttons in recommendation list without rebuilding the list
function updateSongCardStates() {
  const recommendList = document.getElementById("song-list");
  if (!recommendList) return;
  
  const songCards = recommendList.querySelectorAll(".song-card");
  songCards.forEach(card => {
    const songId = parseInt(card.getAttribute("data-id"));
    const btnAdd = card.querySelector(".btn-add");
    
    if (btnAdd) {
      const isAdded = libraryIds.includes(songId);
      if (isAdded) {
        btnAdd.classList.add("in-library");
        btnAdd.title = "보관함에서 제거";
      } else {
        btnAdd.classList.remove("in-library");
        btnAdd.title = "보관함에 추가";
      }
    }
  });
}

// 8. BEHIND STORY MODAL POPUP (Step 4)
function openStory(songId) {
  const song = SONGS.find(s => s.id === songId);
  if (!song) return;
  
  document.getElementById("modal-art").innerHTML = `<img src="${song.cover}" alt="${song.title} 앨범 커버" />`;
  document.getElementById("modal-tag").textContent = song.tags.map(t => `#${t}`).join(' ');
  document.getElementById("modal-title").textContent = song.title;
  document.getElementById("modal-artist").textContent = song.artist;
  document.getElementById("modal-story").textContent = song.story;
  document.getElementById("modal-lyrics").textContent = song.lyrics;
  
  const overlay = document.getElementById("modal-overlay");
  overlay.classList.add("show");
  
  // Add blur scale effect to page behind
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const overlay = document.getElementById("modal-overlay");
  if (overlay) {
    overlay.classList.remove("show");
  }
  document.body.style.overflow = "";
}

// 9. TOAST MANAGER
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  
  toast.textContent = message;
  toast.classList.add("show");
  
  if (toastTimeout) {
    clearTimeout(toastTimeout);
  }
  
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}
