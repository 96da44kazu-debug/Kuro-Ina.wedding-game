/* =========================================================
 * data_world.js — フロア・マップ・座標・アイテム定数設定
 * ========================================================= */

window.WORLD_DATA = {
  mapW: 480,
  mapH: 320,

  floors: {
    1: { mapSrc: 'map_1f.jpeg', maskSrc: 'mask_1f.png' },
    2: { mapSrc: 'map_2f.jpeg', maskSrc: 'mask_2f.png' }
  },

  positions: {
    groomSeat: { x: 42, y: 145 },
    brideSeat: { x: 42, y: 153 },
    gacha: { x: 311, y: 183 },
    pond: { xMin: 351, xMax: 393, yMin: 276, yMax: 293 },
    stairs1Fto2F: { x: 229, yMin: 125, yMax: 143, yCenter: 134 },
    stairs2Fto1F: { x: 243, yMin: 150, yMax: 169, yCenter: 159 },
    chapelAltar: { x: 30, y: 238 },
    treasure: { x: 68, y: 73 }
  },

// 1Fの調べるポイント（プロフィールブック・アルバム・2人の年表・カエル・花）
  inspectSpots1F: [
    {
      id: 'profile_book', x: 112, y: 170,
      label: '未来へひろがるwedding',
      text: '中学校 啓林館 理科の 教科書ふうの\nプロフィールブックだ！\nふたりの プロフィールが のっている！'
    },
    {
      id: 'album', x: 430, y: 201,
      label: 'おもいでアルバム',
      text: 'ふたりの 冒険と 思い出の しゃしんが\nいっぱい はってある！'
    },
    {
      id: 'timeline', x: 397, y: 202,
      label: '2人の年表',
      text: '出会いから 結婚式までの あゆみが\n巻物ふうの 年表に なっている！'
    },
    {
      id: 'frog_plushies', x: 214, y: 190,
      label: '２匹のカエルのぬいぐるみ',
      text: 'ピンクと みどりの かえるが\nなかよく 並んでいる\nかわいいね'
    },
    {
      id: 'desk_flower', x: 356, y: 175,
      label: '机の花',
      text: 'よくみると これは 網状脈\n双子葉類だから そうしようなんて\nしょーもないこと 言ってたな…'
    }
  ],
  // 2Fの調べるポイント（フィッティングルーム①・②）
  inspectSpots2F: [
    {
      id: 'fitting_room_1', x: 165, y: 78,
      label: 'フィッティングルーム①',
      text: 'ここで 服装（ゲスト / 新郎 / 新婦）を\n変えられるぞ！',
      isFitting: true
    },
    {
      id: 'fitting_room_2', x: 178, y: 78,
      label: 'フィッティングルーム②',
      text: 'ここで 服装（ゲスト / 新郎 / 新婦）を\n変えられるぞ！',
      isFitting: true
    }
  ],
  secretItems: [
    { id: 'kw1', x: 430, y: 260, word: '『かがく』' },
    { id: 'kw2', x: 210, y: 265, word: '『ばれー』' },
    { id: 'kw3', x: 95,  y: 120, word: '『きょういく』' }
  ],

  coinSpots: [
    { floor: 1, x: 290, y: 160 }, { floor: 1, x: 380, y: 160 }, { floor: 1, x: 420, y: 240 },
    { floor: 1, x: 180, y: 260 }, { floor: 1, x: 120, y: 190 }, { floor: 1, x: 260, y: 270 },
    { floor: 2, x: 290, y: 220 }, { floor: 2, x: 360, y: 200 }, { floor: 2, x: 140, y: 230 },
    { floor: 2, x: 330, y: 140 }
  ],

  gachaAllItems: [
    '金があしらわれた袈裟',
    'アユモドキ',
    '京都水族館にいたオオサンショウウオ',
    '父が手作りした芳香剤',
    'おじいちゃんの作ったお米',
    'ラーメン一蓮家のスタンプカード',
    '母がつんできた茶葉',
    '王将のスタンプカード',
    '林さんおすすめのそば',
    '端切れを使った手作り缶バッチ',
    'よくなげたふにゃふにゃのサッカーボール'
  ]
};