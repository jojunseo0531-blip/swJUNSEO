// MoodFlow / KU-Play Music Database
const songs = [
  // ==========================================
  // 기쁨 (Joy)
  // ==========================================
  {
    id: 1,
    title: "Dynamite",
    artist: "BTS",
    mood: ["기쁨", "자존감 충전"],
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80",
    story: "전 세계를 강타한 청량한 디스코 팝 곡입니다. 코로나19 시기 힘든 나날을 보내던 글로벌 리스너들에게 희망과 순수한 기쁨을 주기 위해 발표되었습니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=gdZLi9oWNZg",
    spotifyUrl: "https://open.spotify.com/track/4saklk621rR9rbz7yag16P",
    appleMusicUrl: "https://music.apple.com/kr/album/dynamite/1528151475?i=1528151476"
  },
  {
    id: 2,
    title: "Peaches",
    artist: "Justin Bieber (feat. Daniel Caesar, Giveon)",
    mood: ["기쁨", "나른한 오후"],
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80",
    story: "저스틴 비버의 감미롭고 그루비한 메가 히트곡입니다. 아내 헤일리 비버를 향한 사랑 가득한 마음에 서부 캘리포니아의 따사로운 햇빛 같은 기쁨을 얹어 달콤한 감성을 선사합니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=tQ0yjYUFKAE",
    spotifyUrl: "https://open.spotify.com/track/4iJyoZeR65R23jPWA6fs4i",
    appleMusicUrl: "https://music.apple.com/kr/album/peaches-feat-daniel-caesar-giveon/1556100543?i=1556100557"
  },
  {
    id: 3,
    title: "Happy",
    artist: "Pharrell Williams",
    mood: ["기쁨", "스트레스 해소"],
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&q=80",
    story: "영화 '슈퍼배드 2'의 OST로 삽입되어 전 세계적인 메가 히트를 기록한 곡입니다. '당신이 기쁘다면 손뼉을 쳐요'라는 단순하면서도 중독적인 메시지로 절로 어깨가 춤추게 만듭니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=ZbZSe6N_BXs",
    spotifyUrl: "https://open.spotify.com/track/60nZcImufRMA1X60bN1KJu",
    appleMusicUrl: "https://music.apple.com/kr/album/happy-from-despicable-me-2/823593445?i=823593456"
  },
  {
    id: 4,
    title: "신호등",
    artist: "이무진",
    mood: ["기쁨"],
    cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&q=80",
    story: "사회초년생이 느끼는 혼란과 설렘을 노란 불빛의 신호등에 빗대어 경쾌하게 담아냈습니다. 누구나 공감할 수 있는 재치 있는 가사와 싱그러운 멜로디가 매력적인 청량한 곡입니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=SK6Sm2Ki9tI",
    spotifyUrl: "https://open.spotify.com/track/0Q2Q2h3fR4xL8nUqWp9Mwt",
    appleMusicUrl: "https://music.apple.com/kr/album/traffic-light/1566838386?i=1566838387"
  },
  {
    id: 5,
    title: "Festival",
    artist: "잔나비",
    mood: ["기쁨"],
    cover: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&q=80",
    story: "잔나비만의 따스하고 빈티지한 감성이 가득한 트랙입니다. 복잡한 생각은 떨쳐버리고 오늘 하루만큼은 신나는 축제처럼 맘껏 즐기자는 청춘의 기쁨을 담고 있습니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=Fh_7H5Lw7H0",
    spotifyUrl: "https://open.spotify.com/track/303D8c125qJ2GkI4YfB7k6",
    appleMusicUrl: "https://music.apple.com/kr/album/festival/1455502936?i=1455502941"
  },
  {
    id: 6,
    title: "Permission to Dance",
    artist: "BTS",
    mood: ["기쁨"],
    cover: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&q=80",
    story: "코로나19 팬데믹 극복의 희망을 담아 수어로 가득한 안무와 함께 큰 울림을 주었습니다. '우리가 춤을 추는 데 허락 따위는 필요 없다'는 메시지로 전 세계인을 미소 짓게 했습니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=CuklIb9d3fI",
    spotifyUrl: "https://open.spotify.com/track/0quoc639Rcr195jWz63d64",
    appleMusicUrl: "https://music.apple.com/kr/album/permission-to-dance/1574866846?i=1574866847"
  },

  // ==========================================
  // 슬픔 (Sadness)
  // ==========================================
  {
    id: 7,
    title: "한숨",
    artist: "이하이",
    mood: ["슬픔"],
    cover: "https://images.unsplash.com/photo-1484712401471-05c7215a69eb?w=400&q=80",
    story: "지친 하루의 끝에 내쉬는 무거운 숨결을 따뜻한 손길로 어루만져 주는 곡입니다. 故 종현이 세상을 떠나기 전 작사, 작곡해 이하이에게 선물한 곡으로, 깊은 애절함이 서려 있습니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=5yXO7S1S428",
    spotifyUrl: "https://open.spotify.com/track/1P6x4N7o2g9e3v4nFkG3d7",
    appleMusicUrl: "https://music.apple.com/kr/album/breathe/1091563229?i=1091563231"
  },
  {
    id: 8,
    title: "안녕",
    artist: "폴킴",
    mood: ["슬픔"],
    cover: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=400&q=80",
    story: "드라마 '호텔 델루나'의 삽입곡으로 엄청난 사랑을 받았습니다. 사랑하지만 곁을 떠나보낼 수밖에 없는 슬픈 영혼의 작별 인사를 애절하고 아릿하게 읊조리는 웰메이드 발라드입니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=Y8Jvn5hC4h4",
    spotifyUrl: "https://open.spotify.com/track/1a2g95q1y2D8d67280xS0A",
    appleMusicUrl: "https://music.apple.com/kr/album/so-long/1476147425?i=1476147426"
  },
  {
    id: 9,
    title: "Ending Scene (이런 엔딩)",
    artist: "아이유",
    mood: ["슬픔"],
    cover: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&q=80",
    story: "더 이상 서로에게 행복이 될 수 없음을 깨달은 두 연인의 쓸쓸한 엔딩 장면을 표현했습니다. 상대방의 진짜 행복을 빌어주는 그 슬픈 진심이 서정적인 현악 연주 위로 펼쳐집니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=Rh5ok0bflB2",
    spotifyUrl: "https://open.spotify.com/track/4jVv1C2QxJ3g8J4P21FvN2",
    appleMusicUrl: "https://music.apple.com/kr/album/ending-scene/1229045550?i=1229045555"
  },
  {
    id: 10,
    title: "Someone Like You",
    artist: "Adele",
    mood: ["슬픔", "비 오는 날"],
    cover: "https://images.unsplash.com/photo-1516280440614-37939bbacd6a?w=400&q=80",
    story: "아델을 세계적 디바로 굳힌 21 앨범의 피날레 곡입니다. 전 연인이 결혼했다는 소식을 듣고 겪은 슬픔과 원망, 그리고 마침내 이겨내는 그리움을 오직 피아노와 목소리로만 표현했습니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=hLQl3WQQoQ0",
    spotifyUrl: "https://open.spotify.com/track/4ee298PzO6d4r7aK8zB6p3",
    appleMusicUrl: "https://music.apple.com/kr/album/someone-like-you/420075073?i=420075084"
  },
  {
    id: 11,
    title: "그때 헤어지면 돼",
    artist: "로이킴",
    mood: ["슬픔"],
    cover: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&q=80",
    story: "남들의 눈길이나 흔들림에 아랑곳하지 않고 오직 서로만 사랑하되, 정말 서로의 마음이 다했을 그때서야 헤어지자는 먹먹한 약속을 담은 슬프고 깊은 포크 발라드입니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=v0UvOQ2_cHY",
    spotifyUrl: "https://open.spotify.com/track/7m9O16Lg4vqg2tTvHQ6rGO",
    appleMusicUrl: "https://music.apple.com/kr/album/only-then/1347648356?i=1347648357"
  },
  {
    id: 12,
    title: "슬픔 속에 그댈 지워야만 해",
    artist: "정승환, 박윤하",
    mood: ["슬픔"],
    cover: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&q=80",
    story: "이현우의 명곡을 리메이크하여 가슴 깊은 이별의 먹먹함을 호소력 짙게 가창했습니다. 하얗게 멀어지는 사랑하는 연인의 흔적을 슬픔 속에서 억지로 지워내는 안타까움이 고스란히 담겨있습니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=UqQ19lRFe7s",
    spotifyUrl: "https://open.spotify.com/track/0f0hPzL8V7WbL537t51a2Z",
    appleMusicUrl: "https://music.apple.com/kr/album/i-have-to-forget-you-in-sadness/969850239?i=969850240"
  },

  // ==========================================
  // 공부할 때 (Study)
  // ==========================================
  {
    id: 13,
    title: "Rainy Town",
    artist: "Lo-Fi Beats",
    mood: ["공부할 때", "비 오는 날"],
    cover: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=400&q=80",
    story: "차분하게 쏟아지는 창밖의 빗소리 질감과 부드러운 재즈 힙합 리듬이 만난 로파이 음악입니다. 뇌파를 진정시키고 독서와 학업에 완전히 몰입할 수 있도록 설계된 백색소음 힐링곡입니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=5qap5aO4i9A",
    spotifyUrl: "https://open.spotify.com/track/2rn37Y9yvO7M29a1t5g1Zz",
    appleMusicUrl: "https://music.apple.com/kr/album/lo-fi-hip-hop-study-beats/1449033321"
  },
  {
    id: 14,
    title: "Gymnopédie No.1",
    artist: "Erik Satie",
    mood: ["공부할 때"],
    cover: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&q=80",
    story: "프랑스의 아방가르드 작곡가 에릭 사티가 기존의 웅장한 클래식에 반발해 만든 '가구처럼 편안한 배경음악'입니다. 불필요한 흥분을 가라앉혀 주어 최고의 학습 파트너가 됩니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=S-Xm7s9eGxU",
    spotifyUrl: "https://open.spotify.com/track/5D7oY9q999557F8vG7H7yA",
    appleMusicUrl: "https://music.apple.com/kr/album/3-gymnop%C3%A9dies-no-1-lent-et-douloureux/315367683?i=315367711"
  },
  {
    id: 15,
    title: "Spring Waltz",
    artist: "Chopin",
    mood: ["공부할 때"],
    cover: "https://images.unsplash.com/photo-1552422535-c45813c61732?w=400&q=80",
    story: "부드럽고 우아한 피아노 타건 선율이 돋보이는 왈츠 연주곡입니다. 일정한 박자와 평화로운 멜로디 구성이 집중력 스위치를 켜고 논리적인 사고를 돕는 효과가 있습니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=EFJ7kDva7JE",
    spotifyUrl: "https://open.spotify.com/track/0sgG6nQ4p5Z2gA7qK8zB6p",
    appleMusicUrl: "https://music.apple.com/kr/album/spring-waltz/1440847043"
  },
  {
    id: 16,
    title: "River Flows in You",
    artist: "Yiruma",
    mood: ["공부할 때"],
    cover: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=400&q=80",
    story: "한국을 대표하는 피아니스트 이루마의 명곡입니다. 네 마음속에 강물이 흐른다는 아름다운 시상처럼, 잔잔하고 막힘없이 흘러가는 선율이 공부와 시험 대비 몰입에 훌륭한 도움을 줍니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=7maJOI3QMu0",
    spotifyUrl: "https://open.spotify.com/track/6Z5tE0b47161m6T2t2y1GZ",
    appleMusicUrl: "https://music.apple.com/kr/album/river-flows-in-you/1440785160?i=1440785164"
  },
  {
    id: 17,
    title: "Maybe",
    artist: "Yiruma",
    mood: ["공부할 때", "나른한 오후"],
    cover: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&q=80",
    story: "부드러운 타건과 따뜻하고 조용한 여운이 감도는 피아노 명작입니다. 마치 잔잔하게 가랑비가 내리는 오후의 도서관에서 마음 편하게 공부를 열중하는 듯한 느낌을 줍니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=6Ppl7W13tq0",
    spotifyUrl: "https://open.spotify.com/track/2gZUPj2x5Y8sJ17C642fg6",
    appleMusicUrl: "https://music.apple.com/kr/album/maybe/1440785160?i=1440785172"
  },
  {
    id: 18,
    title: "Forest Library",
    artist: "Nature Focus Sound",
    mood: ["공부할 때"],
    cover: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=400&q=80",
    story: "공부방 백색소음 끝판왕으로 꼽히는 음원입니다. 숲속 깊은 도서관에서 산들바람과 맑은 새소리, 잔잔한 풀 벌레 소리를 직접 녹음한 소리가 뇌의 복잡한 알파파를 정리해 줍니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=SK6Sm2Ki9tI",
    spotifyUrl: "https://open.spotify.com/track/0Q2Q2h3fR4xL8nUqWp9Mwt",
    appleMusicUrl: "https://music.apple.com/kr/album/nature-sounds-for-studying/1449033321"
  },

  // ==========================================
  // 운동할 때 (Workout)
  // ==========================================
  {
    id: 19,
    title: "Run the World (Girls)",
    artist: "Beyoncé",
    mood: ["운동할 때"],
    cover: "https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400&q=80",
    story: "듣는 즉시 가슴을 뛰게 만드는 폭발적인 아프리칸 밀리터리 드럼 비트가 인상적입니다. 파워풀한 비욘세의 보컬이 헬스장에서 전력 질주나 고강도 유산소 트레이닝 시 극한의 페이스를 이끌어 냅니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=VBmMU_iUP6U",
    spotifyUrl: "https://open.spotify.com/track/1uXbwHH5vJojoNu9YWrn6c",
    appleMusicUrl: "https://music.apple.com/kr/album/run-the-world-girls/442436156?i=442436214"
  },
  {
    id: 20,
    title: "Believer",
    artist: "Imagine Dragons",
    mood: ["운동할 때", "스트레스 해소"],
    cover: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&q=80",
    story: "웅장하게 포문을 여는 킥 드럼과 거친 록 스피릿의 절규가 가슴을 때립니다. 마지막 한 개 세트의 근력 운동이나 한계 극복 러닝을 달릴 때 아드레날린을 폭발시키는 부스터 트랙입니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=7wtfhZwyrcc",
    spotifyUrl: "https://open.spotify.com/track/0sgG6nQ4p5Z2gA7qK8zB6p",
    appleMusicUrl: "https://music.apple.com/kr/album/believer/1440894806?i=1440894815"
  },
  {
    id: 21,
    title: "no tears left to cry",
    artist: "Ariana Grande",
    mood: ["운동할 때", "자존감 충전"],
    cover: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=400&q=80",
    story: "아리아나 그란데의 독보적인 보이스와 어우러지는 세련된 유로 댄스 및 UK 개러지 하우스 비트입니다. 상쾌하고 빠른 업템포 리듬이 카디오 및 사이클링 운동 텐션을 최대로 유지해 줍니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=ffxKSjUwKdU",
    spotifyUrl: "https://open.spotify.com/track/2qOm74hi6oebjZ2UiQAj64",
    appleMusicUrl: "https://music.apple.com/kr/album/no-tears-left-to-cry/1374523588?i=1374523595"
  },
  {
    id: 22,
    title: "Blinding Lights",
    artist: "The Weeknd",
    mood: ["운동할 때"],
    cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&q=80",
    story: "80년대 레트로 신스웨이브 비드로 구성되어 전 세계적인 신드롬을 일으켰습니다. 쉴 틈 없이 질주하는 드럼머신 비트와 멜로디가 러닝머신 위에서 최적의 심박수를 만들어내며 속도감을 줍니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=4NRXx6U8ABQ",
    spotifyUrl: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2v2zJ9a",
    appleMusicUrl: "https://music.apple.com/kr/album/blinding-lights/1499386341?i=1499386345"
  },
  {
    id: 23,
    title: "Power",
    artist: "Kanye West",
    mood: ["운동할 때", "스트레스 해소", "자존감 충전"],
    cover: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400&q=80",
    story: "킹 크림슨의 전설적인 록 비트를 샘플링하여 웅장한 박수를 유도하는 군대풍 비트의 곡입니다. 데드리프트 등 고중량 운동을 앞두고 투지와 폭발적인 힘을 얻기에 아주 탁월합니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=L53gjW-OiLM",
    spotifyUrl: "https://open.spotify.com/track/2gZUPj2x5Y8sJ17C642fg6",
    appleMusicUrl: "https://music.apple.com/kr/album/power/1440742954?i=1440742961"
  },
  {
    id: 24,
    title: "Level Up",
    artist: "Ciara",
    mood: ["운동할 때"],
    cover: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80",
    story: "'계속 레벨업해서 발전하라'는 모티베이셔널 메시지와 함께 초고속 저음 트랩 비트가 터지는 댄스 넘버입니다. 서킷 트레이닝과 고강도 인터벌 운동 시에 에너지를 지치지 않게 공급합니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=Fr83OClbB94",
    spotifyUrl: "https://open.spotify.com/track/0vj8fHq1lR3wK8s564zDNu",
    appleMusicUrl: "https://music.apple.com/kr/album/level-up/1413812838?i=1413812845"
  },

  // ==========================================
  // 위로가 필요할 때 (Comfort)
  // ==========================================
  {
    id: 25,
    title: "서른 즈음에",
    artist: "김광석",
    mood: ["위로가 필요할 때"],
    cover: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=400&q=80",
    story: "매일 이별하며 살아가는 나약한 인간의 삶과 지나가는 세월을 나지막이 노래했습니다. 화려하진 않지만 통기타 하나와 쓸쓸하면서도 묵직한 가객의 고백이 상처받은 삶에 깊은 위안을 줍니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=dHeqQu8a1h0",
    spotifyUrl: "https://open.spotify.com/track/1a2g95q1y2D8d67280xS0A",
    appleMusicUrl: "https://music.apple.com/kr/album/around-thirty/935967000?i=935967005"
  },
  {
    id: 26,
    title: "촛불하나",
    artist: "g.o.d",
    mood: ["위로가 필요할 때"],
    cover: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&q=80",
    story: "어둡고 쓸쓸한 방구석에서 혼자 우는 것 같아도, 서로가 희망을 보태주면 세상을 밝힐 촛불이 된다는 따스한 고백입니다. 힘겨운 삶의 한복판에 서 있는 모든 한국인들에게 최고의 치유송입니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=0kF5oQpM3hI",
    spotifyUrl: "https://open.spotify.com/track/0f0hPzL8V7WbL537t51a2Z",
    appleMusicUrl: "https://music.apple.com/kr/album/one-candle/1381284000"
  },
  {
    id: 27,
    title: "수고했어, 오늘도",
    artist: "옥상달빛",
    mood: ["위로가 필요할 때"],
    cover: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&q=80",
    story: "만원 지하철에 휩쓸려 무거운 몸을 이끌고 집에 오는 퇴근길에 옥상달빛이 조심스레 건네는 토닥임입니다. 거창한 철학 대신 '수고했어 오늘도, 아무도 몰라줘도'라는 속삭임이 눈물을 유도합니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=A85O87515F0",
    spotifyUrl: "https://open.spotify.com/track/4jVv1C2QxJ3g8J4P21FvN2",
    appleMusicUrl: "https://music.apple.com/kr/album/good-job-today/1449033321"
  },
  {
    id: 28,
    title: "Fix You",
    artist: "Coldplay",
    mood: ["위로가 필요할 때"],
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&q=80",
    story: "콜드플레이 보컬 크리스 마틴이 장인상을 당해 깊은 상실감에 빠진 아내 기네스 팰트로를 치유하기 위해 쓴 곡입니다. '빛이 널 집으로 인도하고 내가 널 치료해 줄게'라는 웅장한 가사가 빛을 발합니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=k4V3_G2JHtw",
    spotifyUrl: "https://open.spotify.com/track/7m9O16Lg4vqg2tTvHQ6rGO",
    appleMusicUrl: "https://music.apple.com/kr/album/fix-you/1122778327?i=1122778332"
  },
  {
    id: 29,
    title: "이름에게",
    artist: "아이유",
    mood: ["위로가 필요할 때"],
    cover: "https://images.unsplash.com/photo-1494905998402-395d579af36f?w=400&q=80",
    story: "상처 입고 소외당하는 수많은 사람들에게 잊지 않고 이름을 불러주겠노라 다짐하는 대서사 발라드입니다. 아픔의 긴 터널을 지나고 있는 이들에게 웅장하면서도 고결한 감동의 위안을 제공합니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=JsoZUPn5f6U",
    spotifyUrl: "https://open.spotify.com/track/0quoc639Rcr195jWz63d64",
    appleMusicUrl: "https://music.apple.com/kr/album/dear-name/1229045550?i=1229045561"
  },
  {
    id: 30,
    title: "Off My Face",
    artist: "Justin Bieber",
    mood: ["위로가 필요할 때"],
    cover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&q=80",
    story: "저스틴 비버의 맑은 음색과 잔잔하고 미니멀한 어쿠스틱 통기타 편곡이 조화로운 발라드입니다. 사랑이라는 깊고 아름다운 위로의 감정에 온전히 스며들어 마음의 상처를 따뜻하게 치유해 줍니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=R2t8aA7t6wU",
    spotifyUrl: "https://open.spotify.com/track/4saklk621rR9rbz7yag16P",
    appleMusicUrl: "https://music.apple.com/kr/album/off-my-face/1556100543?i=1556100548"
  },

  // ==========================================
  // 새벽 감성 (Midnight)
  // ==========================================
  {
    id: 31,
    title: "밤편지",
    artist: "아이유",
    mood: ["새벽 감성"],
    cover: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&q=80",
    story: "새벽녘 어둠 속에서 등불 아래 편지를 적어 사랑하는 사람의 깊고 평안한 밤잠을 소망하는 곡입니다. 이루어지지 못한 사랑에 대한 그리움과 나긋나긋한 서정적 감성이 새벽에 극대화됩니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=BzYnNdJh550",
    spotifyUrl: "https://open.spotify.com/track/4jVv1C2QxJ3g8J4P21FvN2",
    appleMusicUrl: "https://music.apple.com/kr/album/through-the-night/1229045550?i=1229045558"
  },
  {
    id: 32,
    title: "비도 오고 그래서 (feat. 신용재)",
    artist: "헤이즈",
    mood: ["새벽 감성", "비 오는 날"],
    cover: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?w=400&q=80",
    story: "비 내리는 밤과 차분한 새벽 공기를 가장 잘 대변하는 노래입니다. 빗소리가 전하는 서늘하고 아릿한 고독, 지나간 옛사랑의 추억을 헤이즈와 신용재의 보이스로 쓸쓸하게 담아냈습니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=afxLaQiLu-o",
    spotifyUrl: "https://open.spotify.com/track/303D8c125qJ2GkI4YfB7k6",
    appleMusicUrl: "https://music.apple.com/kr/album/you-clouds-rain-feat-shin-yong-jae/1252187680?i=1252187681"
  },
  {
    id: 33,
    title: "7 rings",
    artist: "Ariana Grande",
    mood: ["새벽 감성", "자존감 충전"],
    cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&q=80",
    story: "아리아나 그란데의 당당하고 트렌디한 새벽 힙합/알앤비 감성의 트랙입니다. '뮤직 사운드'의 유명 멜로디를 밤 드라이브에 어울리는 어두운 808베이스와 네온빛 무드로 시크하게 각색했습니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=QYh6mYIJG2Y",
    spotifyUrl: "https://open.spotify.com/track/6ocbHOo24HQYrOMj4g8vjs",
    appleMusicUrl: "https://music.apple.com/kr/album/7-rings/1450339988?i=1450340003"
  },
  {
    id: 34,
    title: "Midnight City",
    artist: "M83",
    mood: ["새벽 감성"],
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&q=80",
    story: "네온사인이 넘쳐나는 잠들지 않는 차가운 밤거리를 질주하는 듯한 몽환성을 풍기는 신스팝입니다. 후반부의 강렬한 색소폰 솔로와 화려한 신디사이저가 새벽의 몽환적인 드라이브를 완성합니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=dX3kSGcoD4k",
    spotifyUrl: "https://open.spotify.com/track/1a2g95q1y2D8d67280xS0A",
    appleMusicUrl: "https://music.apple.com/kr/album/midnight-city/464243615?i=464243617"
  },
  {
    id: 35,
    title: "시공간 (Spacetime)",
    artist: "Lo-fi Chill Out",
    mood: ["새벽 감성"],
    cover: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=400&q=80",
    story: "우주 공간을 부유하듯 떠다니는 신스 패드 사운드와 부드럽게 두드리는 에코 드럼이 조화된 인스트루멘탈 칠 아웃 트랙입니다. 새벽 시간대 머리를 비우고 명상이나 사색하기에 좋습니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=5qap5aO4i9A",
    spotifyUrl: "https://open.spotify.com/track/2rn37Y9yvO7M29a1t5g1Zz",
    appleMusicUrl: "https://music.apple.com/kr/album/spacetime/1449033321"
  },
  {
    id: 36,
    title: "우주를 줄게",
    artist: "볼빨간사춘기",
    mood: ["새벽 감성", "나른한 오후"],
    cover: "https://images.unsplash.com/photo-1494905998402-395d579af36f?w=400&q=80",
    story: "커다란 우주 속 반짝이는 별들을 커피잔에 부어 사랑하는 그 사람에게 쏟아붓고 싶다는 상큼한 곡입니다. 인디 팝 특유의 밤하늘 은하수를 연상케 하는 멜로디가 새벽을 달콤하게 물들입니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=9U8uA70yihs",
    spotifyUrl: "https://open.spotify.com/track/6Z5tE0b47161m6T2t2y1GZ",
    appleMusicUrl: "https://music.apple.com/kr/album/galaxy/1151608670?i=1151608671"
  },

  // ==========================================
  // 신규 기분: 비 오는 날 (Rainy Day) - 신규 추가 곡
  // ==========================================
  {
    id: 37,
    title: "우산",
    artist: "에픽하이 (feat. 윤하)",
    mood: ["비 오는 날"],
    cover: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&q=80",
    story: "한국의 비 오는 날을 대표하는 최고의 클래식 힙합 발라드입니다. 타블로의 서정적인 가사와 윤하의 맑은 보이스가 비 오는 날의 쓸쓸하면서도 아늑한 우산 속 분위기를 자아냅니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=NIPTyAKm1r0",
    spotifyUrl: "https://open.spotify.com/track/25Y2w9R8UItmI06n51oK13",
    appleMusicUrl: "https://music.apple.com/kr/album/umbrella-feat-younha/278550186?i=278550201"
  },
  {
    id: 38,
    title: "Rain",
    artist: "태연 (TAEYEON)",
    mood: ["비 오는 날"],
    cover: "https://images.unsplash.com/photo-1437915015400-137338b61975?w=400&q=80",
    story: "비가 내리던 날의 기억을 회상하며 잃어버린 사랑을 추억하는 재즈 풍의 차분한 미디움 템포 곡입니다. 태연의 소울풀한 보컬이 빗방울 소리와 세련되게 스며듭니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=eHir_vB1RUI",
    spotifyUrl: "https://open.spotify.com/track/7L1L37q5j6R2z4J5hO6b7h",
    appleMusicUrl: "https://music.apple.com/kr/album/rain/1080556942?i=1080556943"
  },
  {
    id: 39,
    title: "Rhythm of the Rain",
    artist: "The Cascades",
    mood: ["비 오는 날"],
    cover: "https://images.unsplash.com/photo-1498855926480-d98e83099315?w=400&q=80",
    story: "전 세계인이 비가 올 때마다 흥얼거리는 60년대 올드 팝의 전설입니다. 낙수 효과 같은 가볍고 통통 튀는 인트로 신디사이저 멜로디가 비 오는 창밖을 바라보며 사색에 잠기게 합니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=bQstQST1GiM",
    spotifyUrl: "https://open.spotify.com/track/4jVv1C2QxJ3g8J4P21FvN2",
    appleMusicUrl: "https://music.apple.com/kr/album/rhythm-of-the-rain/1282302395?i=1282302396"
  },

  // ==========================================
  // 신규 기분: 스트레스 해소 (Stress Relief) - 신규 추가 곡
  // ==========================================
  {
    id: 40,
    title: "Bang Bang",
    artist: "Jessie J, Ariana Grande, Nicki Minaj",
    mood: ["스트레스 해소"],
    cover: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&q=80",
    story: "제시 제이의 허스키한 벨팅, 아리아나 그란데의 화려한 고음, 니키 미나즈의 번개 같은 래핑이 폭발하는 곡입니다. 꽉 막힌 일상 속에서 답답한 가슴을 뻥 뚫어주는 에너지 폭발 팝송입니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=0HDdjwpPM3Y",
    spotifyUrl: "https://open.spotify.com/track/0pP4r6Lg4iJdZ1Jt1h0G04",
    appleMusicUrl: "https://music.apple.com/kr/album/bang-bang/1440825316?i=1440825442"
  },
  {
    id: 41,
    title: "APT. (아파트)",
    artist: "ROSÉ & Bruno Mars",
    mood: ["스트레스 해소"],
    cover: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=400&q=80",
    story: "한국의 전통 술자리 게임 '아파트 게임'에서 영감을 얻어 제작된 글로벌 메가 히트곡입니다. 브루노 마스와 로제의 장난스럽고 하이텐션 넘치는 비트가 머릿속 스트레스를 즉시 털어내 줍니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=ekr2nI1GPzA",
    spotifyUrl: "https://open.spotify.com/track/5u5aGxICe6CAJ1v6n8cliu",
    appleMusicUrl: "https://music.apple.com/kr/album/apt/1773784112?i=1773784113"
  },
  {
    id: 42,
    title: "붉은 노을",
    artist: "BIGBANG",
    mood: ["스트레스 해소"],
    cover: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400&q=80",
    story: "이문세의 원곡을 세련되고 에너제틱한 일렉트로닉 댄스 팝으로 각색한 국민 가요입니다. 신나게 터지는 후렴 떼창 가사가 쌓였던 스트레스와 피로를 유쾌하게 날려 보냅니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=oFk0d3B1Kyk",
    spotifyUrl: "https://open.spotify.com/track/625tE0b47161m6T2t2y1GZ",
    appleMusicUrl: "https://music.apple.com/kr/album/sunset-glow/1381285000"
  },

  // ==========================================
  // 신규 기분: 나른한 오후 (Cozy Afternoon) - 신규 추가 곡
  // ==========================================
  {
    id: 43,
    title: "Sunday Morning",
    artist: "Maroon 5",
    mood: ["나른한 오후"],
    cover: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=400&q=80",
    story: "부드러운 키보드 루프와 애덤 리바인의 달콤한 가창이 돋보이는 곡입니다. 주말 오후, 카페 창가로 쏟아지는 나른한 햇살 아래 앉아 따뜻한 커피 한 잔을 마시는 듯한 여유를 안겨줍니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=S2Cti127c54",
    spotifyUrl: "https://open.spotify.com/track/51EC3tZCcS36LsWMv2Iyjn",
    appleMusicUrl: "https://music.apple.com/kr/album/sunday-morning/1440850239?i=1440850325"
  },
  {
    id: 44,
    title: "Officially Missing You",
    artist: "Geeks (긱스)",
    mood: ["나른한 오후"],
    cover: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&q=80",
    story: "타미아의 원곡을 어쿠스틱 힙합으로 편곡해 대히트를 거둔 감성 랩 넘버입니다. 가벼운 기타 튕김 소리와 조근조근 읊조리는 가사가 나른한 오후 시간에 가장 편안하게 들립니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=T-2nslpMv_c",
    spotifyUrl: "https://open.spotify.com/track/303D8c125qJ2GkI4YfB7k6",
    appleMusicUrl: "https://music.apple.com/kr/album/officially-missing-you/1381286000"
  },
  {
    id: 45,
    title: "봄봄봄",
    artist: "로이킴",
    mood: ["나른한 오후"],
    cover: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=400&q=80",
    story: "컨트리 장르 기반의 경쾌하고 서정적인 봄 캐럴송입니다. 잔디밭이나 벤치에 누워 흐르는 구름을 바라보며 들을 때 봄바람처럼 포근하고 나른한 힐링을 줍니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=k3-BDy55tq4",
    spotifyUrl: "https://open.spotify.com/track/0f0hPzL8V7WbL537t51a2Z",
    appleMusicUrl: "https://music.apple.com/kr/album/bom-bom-bom/640061266?i=640061268"
  },

  // ==========================================
  // 신규 기분: 자존감 충전 (Confidence Booster) - 신규 추가 곡
  // ==========================================
  {
    id: 46,
    title: "Roar",
    artist: "Katy Perry",
    mood: ["자존감 충전"],
    cover: "https://images.unsplash.com/photo-1544911605-6453e2ecf538?w=400&q=80",
    story: "주변의 억압을 극복하고 마침내 맹수처럼 자신의 목소리로 포효하겠다는 당당함을 담았습니다. 스스로가 초라하게 느껴질 때 '나는 챔피언이며 내 외침을 듣게 될 것'이라는 엄청난 용기를 줍니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=CevxZvSJLk8",
    spotifyUrl: "https://open.spotify.com/track/6t8NpaSNJ1ma9vJ268ty13",
    appleMusicUrl: "https://music.apple.com/kr/album/roar/1440818531?i=1440818544"
  },
  {
    id: 47,
    title: "Love Myself",
    artist: "Hailee Steinfeld",
    mood: ["자존감 충전"],
    cover: "https://images.unsplash.com/photo-1494905998402-395d579af36f?w=400&q=80",
    story: "타인의 칭찬이나 인정 없이도 오직 나 자신만의 주도적인 사랑으로 하루를 가득 채우겠다는 자신감 찬가입니다. 에너제틱한 팝 비트와 당당한 가사가 자존감을 100% 충전시켜 줍니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=bMpFldnOtAM",
    spotifyUrl: "https://open.spotify.com/track/0eGs8e4gq5uD3aT7Twh67t",
    appleMusicUrl: "https://music.apple.com/kr/album/love-myself/1444186548?i=1444186981"
  },
  {
    id: 48,
    title: "I AM",
    artist: "IVE (아이브)",
    mood: ["자존감 충전"],
    cover: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&q=80",
    story: "내가 가는 길에 강한 확신을 가지고 당당히 날아오르겠다는 주체적인 삶의 자세를 노래했습니다. 시원하게 뿜어내는 가창력과 당당한 멜로디가 듣는 이의 기세를 한껏 드높여 줍니다.",
    youtubeUrl: "https://www.youtube.com/watch?v=6COmYeLsz4c",
    spotifyUrl: "https://open.spotify.com/track/25Y2w9R8UItmI06n51oK13",
    appleMusicUrl: "https://music.apple.com/kr/album/i-am/1681285000"
  }
];

// Browser compatibility: bind to window so it can be accessed in app.js
if (typeof window !== "undefined") {
  window.songs = songs;
}
