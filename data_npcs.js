/* =========================================================
 * data_npcs.js — NPCの配置・見た目・巡回・怒りセリフ設定
 * ========================================================= */

window.NPCS_DATA = {
  1: [
    {
      id: 'reception',
      x: 288, y: 210, dir: 'down',
      style: 'reception', color: '#e67e22', isBride: false,
      angryTimer: 0,
      angryMsg: 'うけつけ「イテッ！\nものを なげないで ください！」'
    },
    {
      id: 'staff',
      x: 340, y: 208, dir: 'left',
      style: 'default', color: '#27ae60', isBride: false,
      angryTimer: 0,
      angryMsg: 'スタッフ「うわっ、あぶないっ！」'
    },
    {
      id: 'cook',
      x: 392, y: 111, dir: 'down',
      style: 'default', color: '#f8fafc', isBride: false,
      angryTimer: 0,
      angryMsg: 'コック「ガハハ！ わしに ぶつけるとは いい度胸じゃ！」'
    },
    {
      id: 'guest1',
      x: 100, y: 170, dir: 'right',
      style: 'default', color: '#8e44ad', isBride: false,
      angryTimer: 0,
      angryMsg: 'ゲスト「おっ！ いきなり なんだ！？」'
    },
    {
      id: 'brother',
      x: 382, y: 205, dir: 'down',
      style: 'default', color: '#0ea5e9', isBride: false,
      angryTimer: 0,
      angryMsg: 'おとうと「イテッ！ つりざお あげないぞ！」'
    },
    {
      id: 'groom_npc',
      x: window.WORLD_DATA.positions.groomSeat.x,
      y: window.WORLD_DATA.positions.groomSeat.y,
      dir: 'down',
      style: 'groom', color: '#212121', isBride: false,
      angryTimer: 0,
      angryMsg: 'しんろう「イテッ！ なにするんだー！」'
    },
    {
      id: 'bride_npc',
      x: window.WORLD_DATA.positions.brideSeat.x,
      y: window.WORLD_DATA.positions.brideSeat.y,
      dir: 'down',
      style: 'bride', color: '#ffffff', isBride: true,
      angryTimer: 0,
      angryMsg: 'しんぷ「きゃっ！ あぶないよー！」'
    },
    {
      id: 'koi_oyaji',
      x: 333, y: 296, dir: 'right',
      style: 'koi', color: '#6b7280', isBride: false,
      angryTimer: 0,
      angryMsg: 'こいおやじ「わしに ぶつけるな！」'
    }
  ],

  2: [
    {
      id: 'staff2',
      x: 245, y: 225, dir: 'right',
      style: 'default', color: '#27ae60', isBride: false,
      angryTimer: 0,
      angryMsg: 'スタッフ「2Fで なげちゃ ダメだよー！」'
    },
    {
      id: 'groom_2f',
      x: 42, y: 234, dir: 'right',
      style: 'groom', color: '#212121', isBride: false,
      angryTimer: 0,
      angryMsg: 'しんろう「式の まえに 当てないでー！」'
    },
    {
      id: 'bride_2f',
      x: 42, y: 249, dir: 'right',
      style: 'bride', color: '#ffffff', isBride: true,
      angryTimer: 0,
      angryMsg: 'しんぷ「きゃっ！ ドレスが よごれちゃう！」'
    },
    {
      id: 'groom_mother',
      x: 43, y: 110, dir: 'right',
      style: 'default', color: '#ec4899', isBride: false,
      angryTimer: 0,
      angryMsg: 'しんろうのはは「あら、もう！ 落ち着きなさい！」'
    },
    {
      id: 'groom_father',
      x: 104, y: 93, dir: 'down',
      style: 'default', color: '#475569', isBride: false,
      angryTimer: 0,
      angryMsg: 'しんろうのちち「うわっ！ 秘宝のこと ばれたか！？」',
      // ぐるぐる歩き回る範囲（右下→左下→左上→右上）
      patrol: [
        { x: 104, y: 93 },
        { x: 104, y: 157 },
        { x: 71,  y: 157 },
        { x: 71,  y: 93 }
      ],
      patrolIdx: 1,
      patrolSpeed: 28
    }
  ]
};