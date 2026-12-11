// 레이싱 방 경기장 설계. 고친 뒤: node tools/trackgen.js
// 방향: (0,0)에서 북쪽으로 출발, R = 오른쪽(시계 방향) 커브. 마지막엔 북쪽으로 (0,0)에 들어와야 함 (X 두 개가 길이를 맞춰 줌)
module.exports = ({ S, R, L, U, X, RB, BG }) => [
  {
    id: 'kgp', stretch: 1.15, name: '코리아 그랑프리', theme: 'grass', diff: 2, w: 20,
    desc: '오르막 에스 커브, 터널, 시케인, 헤어핀이 다 있는 F1 서킷',
    segs: [
      S(600, { boost: 0.08, item: 0.55 }), R(90, 60), S(350, { item: 0.5 }), L(60, 80, { e: 5 }), R(60, 80, { e: 11 }), S(200, { e: 16 }), R(90, 120, { e: 16 }),
      S(300, { e: 10, tunnel: true }), L(30, 60, { e: 8 }), R(60, 60, { e: 6 }), L(30, 60, { e: 5 }), S(200, { e: 3, boost: 0.3, item: 0.7 }),
      R(180, 35, { e: 2 }), S(150, { e: 2 }), L(180, 35, { e: 1 }),
      S(300, { e: 0 }), R(90, 50), X({ item: 0.5 }), R(90, 60), X(),
    ],
  },
  {
    id: 'desert', name: '사막 점프 랠리', theme: 'desert', diff: 2, w: 18,
    desc: '모래 언덕을 넘나드는 랠리. 사막을 가로지르는 점프 지름길',
    segs: [
      S(400, { boost: 0.1 }), S(200, { e: 6, jump: [0.5, 3] }), R(90, 70, { e: 2 }), S(200, { e: 8, item: 0.5 }), S(200, { e: 0 }),
      S(100, { label: 'A' }), BG('R', 140, { mid: { e: 8, item: 0.5 }, e: 0 }), S(100, { label: 'B' }),
      R(90, 80), S(300, { e: 6, jump: [0.4, 3.5], item: 0.8 }), S(200, { e: 0 }),
      R(90, 60), X({ item: 0.4 }), R(90, 60), X(),
    ],
    shortcuts: [{ from: 'A', to: 'B', mud: [0.47, 0.53], w: 9, jumps: [[0.5, 3.5]] }],
  },
  {
    id: 'ice', stretch: 1.4, name: '아이스 드리프트', theme: 'snow', diff: 3, w: 16,
    desc: '빙판 지그재그 U턴, 얼음 동굴 터널, 로타리',
    segs: [
      S(350, { boost: 0.15, item: 0.6 }), R(90, 40), S(220), U('R', 28), S(150, { item: 0.5, e: 5 }), U('L', 28, { e: 7 }), S(150, { e: 12 }), U('R', 28, { e: 14 }), S(150, { e: 18 }), U('L', 28, { e: 18 }), S(150, { e: 14 }),
      R(90, 50, { e: 12 }), S(250, { tunnel: true, e: 6 }), RB(34, 'straight'), S(150, { item: 0.5, e: 0 }), R(90, 50), X(), R(90, 50), X(),
    ],
  },
  {
    id: 'neon', stretch: 1.4, name: '네온 시티 나이트', theme: 'night', diff: 3, w: 16,
    desc: '로타리 지나 빙글 올라가 자기 길 위를 건너는 밤의 시가지',
    segs: [
      S(400, { boost: 0.1, item: 0.7 }), RB(36, 'straight'), S(250), L(270, 70, { e: 13 }), S(150, { e: 13 }), S(150, { e: 3 }),
      R(90, 60, { e: 0 }), S(350, { tunnel: true, item: 0.6 }), R(90, 60), X({ item: 0.5 }), R(90, 60), X(),
    ],
  },
  {
    id: 'beach', name: '해변 서킷', theme: 'beach', diff: 1, w: 22,
    desc: '넓고 완만한 바닷가 서킷. 해변 로타리',
    segs: [
      S(500, { boost: 0.1, item: 0.6 }), R(60, 120), S(200, { e: 6 }), R(30, 120, { e: 2 }), S(300, { e: 8, item: 0.5 }), RB(40, 'straight'), S(250, { e: 0 }),
      R(90, 100), S(400, { e: 6, boost: 0.3, item: 0.7 }), R(90, 100), X({ item: 0.5 }), R(90, 100), X(),
    ],
  },
  {
    id: 'canyon', name: '붉은 협곡', theme: 'canyon', diff: 3, w: 18,
    desc: '바위산 터널과 협곡 우회로. 바위 속 터널 지름길',
    segs: [
      S(400, { boost: 0.1, item: 0.6 }), S(200, { e: 8 }), R(90, 60, { e: 12 }), S(250, { e: 14, label: 'A' }),
      BG('R', 120, { in: { e: 10 }, mid: { e: 8, item: 0.5 }, e: 14 }), S(200, { e: 14, label: 'B' }),
      R(90, 70, { e: 10 }), S(300, { e: 4, tunnel: true }), R(45, 80), L(45, 80), S(200, { e: 0, jump: [0.5, 3.5], item: 0.2 }),
      R(90, 60), X({ item: 0.5 }), R(90, 60), X(),
    ],
    shortcuts: [{ from: 'A', to: 'B', mud: [0.47, 0.53], w: 9, tunnel: true, e: 14 }],
  },
  {
    id: 'autumn', stretch: 1.4, name: '단풍 고개', theme: 'autumn', diff: 3, w: 16,
    desc: 'U턴 네 번으로 36m를 올라가 정상 터널을 지나 내려오는 산길',
    segs: [
      S(300, { boost: 0.15 }), S(150, { e: 6 }), U('R', 30, { e: 10 }), S(200, { e: 18, item: 0.5 }), U('L', 30, { e: 22 }), S(200, { e: 30 }), U('R', 30, { e: 34 }),
      S(150, { e: 36, tunnel: true }), S(400, { e: 22, item: 0.5 }), S(300, { e: 6 }), R(90, 60, { e: 0 }), X({ item: 0.5 }), R(90, 60), X(),
    ],
  },
  {
    id: 'volcano', stretch: 1.5, name: '화산 용암 서킷', theme: 'volcano', diff: 3, w: 18,
    desc: '용암 위 끊어진 다리, 분화구 로타리, 화산 속 터널',
    segs: [
      S(400, { boost: 0.15, item: 0.7 }), S(200, { e: 10 }), R(90, 80, { e: 12 }), S(300, { e: 12, gap: [0.5, 18, 3] }), R(90, 80, { e: 10 }),
      S(200, { e: 4, item: 0.5 }), RB(38, 'straight'), S(250, { e: 0, tunnel: true }), R(90, 70), X({ item: 0.5 }), R(90, 70), X(),
    ],
  },
  {
    id: 'port', name: '항구 컨테이너 시티', theme: 'port', diff: 2, w: 18,
    desc: '직각 코너 컨테이너 골목, 부두 로타리. 컨테이너 속 지름길',
    segs: [
      S(400, { boost: 0.1, item: 0.6 }), R(90, 30), S(200, { e: 8 }), L(90, 30, { e: 10 }), S(150, { e: 10 }), R(90, 30, { e: 6 }),
      S(200, { label: 'A', item: 0.5, e: 0 }), BG('R', 120, { mid: { item: 0.6 } }), S(150, { label: 'B' }),
      RB(32, 'right'), S(300, { item: 0.5, e: 8, jump: [0.8, 3] }), R(90, 40, { e: 4 }), X({ e: 0 }), R(90, 40), X(),
    ],
    shortcuts: [{ from: 'A', to: 'B', mud: [0.47, 0.53], w: 8, tunnel: true }],
  },
  {
    id: 'rainbow', stretch: 1.5, name: '무지개 로드', theme: 'rainbow', diff: 3, w: 20, e0: 20,
    desc: '하늘 위 무지개 길. 빙글 올라가 자기 길 위를 넘고 끊어진 다리를 뛰어넘는다',
    segs: [
      S(400, { boost: 0.1, item: 0.7 }), S(200, { e: 26 }), L(270, 70, { e: 40 }), S(200, { e: 40 }), S(150, { e: 32 }), R(90, 70, { e: 30 }),
      S(300, { e: 30, gap: [0.5, 20, 3] }), R(90, 70, { e: 26 }), RB(36, 'straight', { e: 24 }), X({ e: 22, item: 0.5 }), R(90, 70, { e: 20 }), X({ e: 20 }),
    ],
  },
  {
    id: 'jungle', stretch: 1.3, name: '정글 어드벤처', theme: 'jungle', diff: 3, w: 14,
    desc: '좁은 진흙길과 U턴, 동굴 터널. 정글을 뛰어넘는 점프 지름길',
    segs: [
      S(300, { boost: 0.15, e: 6 }), R(90, 40, { e: 8 }), S(150, { label: 'A', mud: [0.3, 40], e: 8 }),
      BG('R', 100, { mid: { item: 0.5 } }), S(100, { label: 'B', e: 8 }),
      R(90, 40, { e: 10 }), S(200, { tunnel: true, e: 12 }), S(150, { e: 4 }), U('L', 25), S(150, { item: 0.5 }), U('R', 25), S(200),
      R(90, 50, { e: 0 }), X({ mud: [0.4, 40], item: 0.6 }), R(90, 50), X(),
    ],
    shortcuts: [{ from: 'A', to: 'B', mud: [0.47, 0.53], w: 8, jumps: [[0.5, 3]] }],
  },
  {
    id: 'dusk', stretch: 1.4, name: '선셋 스피드웨이', theme: 'dusk', diff: 1, w: 24,
    desc: '노을 지는 초고속 서킷. 언덕 터널과 긴 직선',
    segs: [
      S(700, { boost: [0.05, 0.6], item: 0.5 }), R(90, 140), X({ item: 0.5 }), R(90, 140, { e: 6 }), S(400, { e: 10, tunnel: true }),
      L(45, 150, { e: 6 }), R(45, 150, { e: 2 }), S(300, { e: 0, item: 0.5 }), R(90, 140), S(200), R(90, 140), X(),
    ],
  },
  {
    id: 'figure8', stretch: 1.3, name: '8자 고가도로', theme: 'dusk', diff: 2, w: 22,
    desc: '8자로 꼬인 코스. 다리 위로 지나간 길을 다시 아래로 지나고 로타리도 두 번',
    segs: [
      S(250, { e: 14, boost: 0.1 }), S(250, { e: 4, item: 0.5 }), R(90, 80, { e: 0 }), S(60), RB(34, 'straight'), S(60), R(90, 80), S(170, { item: 0.5 }), R(90, 80),
      X({ item: 0.4 }), L(90, 80), X({ item: 0.5 }), L(90, 80), S(80), RB(34, 'straight'), S(40), L(90, 80), S(130),
    ],
  },
  {
    id: 'skyway', stretch: 1.4, name: '구름 위 하이웨이', theme: 'sky', diff: 3, w: 20, e0: 20,
    desc: '구름 위 고속도로. 빙글 올라가는 고리와 끊어진 다리, 하늘 로타리',
    segs: [
      S(500, { boost: 0.08, item: 0.6 }), S(200, { e: 24 }), R(90, 100, { e: 28 }), S(300, { e: 30, gap: [0.5, 18, 3] }), L(270, 70, { e: 44 }),
      S(300, { e: 36, item: 0.5 }), S(300, { e: 28, gap: [0.5, 20, 3] }), R(90, 100, { e: 26 }), RB(36, 'straight', { e: 24 }), X({ e: 22, item: 0.5 }), R(90, 100, { e: 20 }), X({ e: 20 }),
    ],
  },
  {
    id: 'factory', stretch: 1.2, name: '기계 공장', theme: 'factory', diff: 4, w: 14,
    desc: '좁은 공장 통로에 밀어내는 블록, 프레스, 회전 막대. 컨베이어 점프 지름길',
    segs: [
      S(300, { posts: [0.5, 5] }), R(90, 25), S(150, { mover: { k: 'slide', at: 0.5, period: 2.6 } }), L(90, 25), S(150, { item: 0.5 }), R(90, 25),
      S(150, { label: 'A' }), BG('R', 100, { in: { mover: { k: 'crush', at: 0.6, period: 3.2 } }, mid: { oil: [0.3, 30], item: 0.6 }, out: { mover: { k: 'slide', at: 0.4, period: 2.2 } } }), S(150, { label: 'B' }),
      R(90, 40, { e: 6 }), S(250, { e: 10, mover: { k: 'spin', at: 0.5, period: 4 }, item: 0.2 }), R(90, 40, { e: 10 }), X({ oil: [0.5, 30], item: 0.3, e: 2 }), R(90, 40), X(),
    ],
    shortcuts: [{ from: 'A', to: 'B', mud: [0.47, 0.53], w: 8, jumps: [[0.5, 3]], e: 0 }],
  },
  {
    id: 'tomb', stretch: 1.3, name: '피라미드 유적', theme: 'tomb', diff: 3, w: 18,
    desc: '모래 언덕과 무너진 다리, 피라미드 속 터널, 오벨리스크 로타리',
    segs: [
      S(400, { boost: 0.1, item: 0.6 }), S(150, { e: 8 }), S(150, { e: 0 }), R(90, 70), S(200, { e: 10 }), S(200, { e: 12, gap: [0.4, 18, 3] }), S(150, { e: 4, item: 0.6 }), R(90, 70),
      S(300, { e: 2, tunnel: true }), RB(36, 'straight'), S(150, { e: 8 }), S(150, { e: 0, item: 0.5 }), R(90, 70), X({ posts: [0.3, 6] }), R(90, 70), X(),
    ],
  },
  {
    id: 'canyonjump', name: '협곡 대점프', theme: 'canyon', diff: 4, w: 18,
    desc: '끊어진 협곡 다리 세 번. 출렁다리 점프 지름길까지',
    segs: [
      S(400, { boost: 0.1, item: 0.6 }), S(200, { e: 12 }), R(90, 70, { e: 14 }), S(350, { e: 14, gap: [0.5, 22, 3] }), R(90, 70, { e: 12 }),
      S(150, { e: 10, label: 'A' }), BG('L', 120, { mid: { e: 14, item: 0.5 }, e: 10 }), S(150, { e: 10, label: 'B' }),
      S(300, { e: 12, gap: [0.5, 24, 3.2] }), R(90, 70, { e: 12 }), X({ e: 12, item: 0.5 }), S(300, { e: 12, gap: [0.5, 22, 3] }), S(200, { e: 0 }), R(90, 70), X(),
    ],
    shortcuts: [{ from: 'A', to: 'B', mud: [0.47, 0.53], w: 8, e: 10, jumps: [[0.5, 3]] }],
  },
  {
    id: 'icecastle', stretch: 1.3, name: '얼음 성 미로', theme: 'snow', diff: 5, w: 13,
    desc: '빙판 위 좁은 U턴 지그재그와 미는 블록, 얼음 동굴, 얼음 로타리',
    segs: [
      S(300, { boost: 0.1 }), R(90, 30), S(200), U('R', 22), S(120, { mover: { k: 'slide', at: 0.5, period: 2.4 } }), U('L', 22, { e: 4 }), S(120, { item: 0.5, e: 8 }), U('R', 22, { e: 10 }),
      S(120, { mover: { k: 'slide', at: 0.5, period: 2.0, phase: 0.4 } }), U('L', 22, { e: 12 }), S(150, { e: 10 }),
      R(90, 40, { e: 8 }), S(250, { tunnel: true, e: 4 }), RB(30, 'straight'), S(150, { item: 0.5, e: 0 }), R(90, 40), X({ mover: { k: 'spin', at: 0.5, period: 3.6 } }), R(90, 40), X({ item: 0.5 }),
    ],
  },
  {
    id: 'neonclover', stretch: 1.5, name: '네온 클로버 인터체인지', theme: 'night', diff: 3, w: 16,
    desc: '빙글 돌아 올라가 자기 길 위를 건너는 고가 교차로와 지하 터널',
    segs: [
      S(400, { boost: 0.1, item: 0.7 }), L(270, 70, { e: 13 }), S(200, { e: 13 }), S(150, { e: 2 }), R(90, 60, { e: 0 }),
      S(300, { tunnel: true, item: 0.6 }), RB(34, 'straight'), S(150), R(90, 60), X({ jump: [0.5, 3], item: 0.3 }), R(90, 60), X(),
    ],
  },
  {
    id: 'junglefalls', name: '정글 폭포 점프', theme: 'jungle', diff: 4, w: 15,
    desc: '진흙탕과 U턴, 폭포 위 끊어진 다리. 늪을 가로지르는 진흙 지름길',
    segs: [
      S(200, { boost: 0.15, label: 'A' }), BG('L', 110, { mid: { e: 4, item: 0.5 }, e: 0 }), S(150, { label: 'B' }),
      S(200, { e: 10 }), R(90, 60, { e: 12 }), S(250, { e: 12, gap: [0.5, 20, 3] }), R(90, 60, { e: 8 }), S(150, { e: 2, mud: [0.3, 50] }),
      U('L', 25), S(150, { item: 0.5 }), U('R', 25), S(200),
      R(90, 60), X({ mud: [0.5, 40], item: 0.4 }), R(90, 60), X(),
    ],
    shortcuts: [{ from: 'A', to: 'B', mud: [0.47, 0.53], w: 9, jumps: [[0.55, 3]] }],
  },
  {
    id: 'lavahell', stretch: 1.25, name: '용암 지옥 다리', theme: 'volcano', diff: 5, w: 13,
    desc: '용암 위 좁은 다리에서 U턴, 프레스와 회전 막대, 끊어진 곳 세 군데. 진짜 지옥',
    segs: [
      S(300), S(200, { e: 12 }), R(90, 50, { e: 14 }), S(300, { e: 14, gap: [0.5, 20, 3] }), R(90, 50, { e: 12 }),
      S(150, { e: 12, mover: { k: 'crush', at: 0.5, period: 2.8 } }), U('L', 24, { e: 12 }), S(150, { e: 12, mover: { k: 'spin', at: 0.5, period: 3.4 }, item: 0.2 }), U('R', 24, { e: 12 }),
      S(250, { e: 12, gap: [0.6, 22, 3] }), R(90, 50, { e: 12 }), X({ e: 12, oil: [0.3, 30], item: 0.6 }), S(250, { e: 12, gap: [0.5, 22, 3] }), S(150, { e: 0 }), R(90, 50), X({ item: 0.5 }),
    ],
  },
  {
    id: 'beachcoaster', name: '해변 롤러코스터', theme: 'beach', diff: 2, w: 22,
    desc: '롤러코스터처럼 오르내리는 해변길. 모래사장 지름길과 로타리',
    segs: [
      S(500, { boost: 0.05, item: 0.6 }), S(200, { e: 8 }), S(200, { e: 0, jump: [0.3, 3] }), R(90, 100), S(200, { e: 8 }), S(200, { e: 0 }),
      S(100, { label: 'A' }), BG('R', 130, { mid: { e: 10, item: 0.5 }, e: 0 }), S(100, { e: 0, label: 'B' }),
      R(90, 100), S(300, { e: 8, jump: [0.6, 3], item: 0.3 }), S(200, { e: 0 }), RB(40, 'straight'), R(90, 100), X({ item: 0.5 }), R(90, 100), X(),
    ],
    shortcuts: [{ from: 'A', to: 'B', mud: [0.47, 0.53], w: 10, jumps: [[0.55, 3]] }],
  },
  {
    id: 'autumnpass', stretch: 1.15, name: '단풍 대협곡 고개', theme: 'autumn', diff: 4, w: 15,
    desc: 'U턴 세 번으로 44m를 올라 정상 터널을 지나고, 내려오며 처음 길 위를 다리로 건넌다',
    segs: [
      S(400, { boost: 0.05 }), S(200, { e: 8 }), R(90, 40, { e: 10 }), S(200, { e: 16, item: 0.5 }), U('L', 28, { e: 20 }), S(200, { e: 26 }), U('R', 28, { e: 30 }),
      S(200, { e: 36, posts: [0.4, 5] }), U('L', 28, { e: 40 }), S(350, { e: 44, tunnel: true }), L(90, 60, { e: 42 }), S(300, { e: 30, item: 0.5 }), S(200, { e: 20 }),
      L(90, 60, { e: 16 }), S(300, { e: 12 }), R(90, 60, { e: 8 }), X({ e: 4, mud: [0.5, 30], item: 0.5 }), R(90, 60, { e: 0 }), X(), R(90, 60), S(150),
    ],
  },
  {
    id: 'rainbowsky', stretch: 1.1, name: '무지개 하늘 미로', theme: 'rainbow', diff: 5, w: 14, e0: 25,
    desc: '하늘 높이 뜬 좁은 무지개 길. U턴, 회전 막대, 낭떠러지, 자기 길 위를 넘는 고리',
    segs: [
      S(400, { boost: 0.08 }), S(200, { e: 30 }), R(90, 50, { e: 32 }), S(300, { e: 34, gap: [0.5, 20, 3] }), U('L', 26, { e: 36 }),
      S(200, { e: 38, mover: { k: 'spin', at: 0.5, period: 3.2 }, item: 0.2 }), U('R', 26, { e: 40 }), S(250, { e: 40, gap: [0.5, 22, 3] }), R(90, 50, { e: 38 }),
      S(800, { e: 32, mover: { k: 'slide', at: 0.3, period: 2.2 }, item: 0.6 }), L(270, 50, { e: 46 }), S(200, { e: 40 }), S(250, { e: 34, gap: [0.5, 22, 3] }),
      X({ e: 30, mover: { k: 'spin', at: 0.5, period: 3 } }), R(90, 50, { e: 26 }), X({ e: 25, item: 0.5 }),
    ],
  },
  // ---- 새 코스 ----
  {
    id: 'alpine', name: '알프스 U턴 고개', theme: 'grass', diff: 4, w: 16,
    desc: 'U턴 다섯 번으로 60m를 올라가는 산길. 정상 터널을 지나 단숨에 내려온다',
    segs: [
      S(400, { boost: 0.1 }), R(90, 50), S(150, { e: 6 }), U('L', 26, { e: 10 }), S(200, { e: 18, item: 0.5 }), U('R', 26, { e: 22 }), S(200, { e: 30 }), U('L', 26, { e: 34 }),
      S(200, { e: 42, item: 0.5 }), U('R', 26, { e: 46 }), S(200, { e: 54 }), U('L', 26, { e: 58 }), S(400, { e: 60, tunnel: true }),
      L(90, 60, { e: 58 }), S(400, { e: 42, item: 0.5 }), RB(34, 'straight'), S(400, { e: 20 }), S(250, { e: 8 }), L(90, 60, { e: 4 }), X({ e: 0 }), L(90, 60), X(),
    ],
  },
  {
    id: 'metro', name: '지하철 터널 런', theme: 'night', diff: 3, w: 16,
    desc: '도시 밑 긴 지하 터널과 광장 로타리, 뒷골목 지름길',
    segs: [
      S(400, { boost: 0.1, item: 0.4 }), S(400, { tunnel: true }), R(90, 50), S(200, { item: 0.5 }), RB(36, 'straight'),
      S(200, { label: 'A' }), BG('R', 120, { mid: { tunnel: true } }), S(150, { label: 'B' }),
      R(90, 60), S(400, { tunnel: true, item: 0.5 }), S(200, { e: 12 }), R(90, 60, { e: 14 }), X({ e: 14, item: 0.5 }), S(150, { e: 0 }), R(90, 60), X(),
    ],
    shortcuts: [{ from: 'A', to: 'B', mud: [0.47, 0.53], w: 8 }],
  },
  {
    id: 'roundcity', name: '로타리 시티', theme: 'port', diff: 2, w: 18,
    desc: '로타리 네 개를 지나는 항구 도시. 공원을 가로지르는 진흙 지름길',
    segs: [
      S(400, { boost: 0.1, item: 0.6, e: 6 }), RB(34, 'straight'), S(150, { e: 10 }), RB(34, 'right'),
      S(200, { label: 'A', item: 0.5, e: 4 }), BG('R', 130, { mid: { item: 0.5 } }), S(150, { label: 'B' }),
      RB(36, 'right'), S(300, { item: 0.5, e: 0 }), R(90, 40), X(), RB(34, 'straight'), R(90, 40), X(),
    ],
    shortcuts: [{ from: 'A', to: 'B', mud: [0.47, 0.53], w: 10, jumps: [[0.55, 3]] }],
  },
  {
    id: 'village', name: '시골 마을 지름길', theme: 'grass', diff: 3, w: 16,
    desc: '지름길 세 개! 점프 지름길, 진흙 지름길, 터널 지름길 중 골라 타기',
    segs: [
      S(300, { boost: 0.1, label: 'A1' }), BG('L', 120, { mid: { e: 6, item: 0.5 }, e: 0 }), S(100, { label: 'B1' }),
      R(90, 50), S(100, { label: 'A2' }), BG('R', 110, { mid: { e: 4, item: 0.5 }, e: 0 }), S(100, { label: 'B2' }),
      R(90, 50), S(100, { label: 'A3' }), BG('L', 120, { mid: { item: 0.5 } }), S(100, { label: 'B3' }), S(200),
      R(90, 50), X({ item: 0.5 }), R(90, 50), X(),
    ],
    shortcuts: [{ from: 'A1', to: 'B1', mud: [0.47, 0.53], w: 9, jumps: [[0.5, 3.5]] }, { from: 'A2', to: 'B2', mud: [0.47, 0.53], w: 10, jumps: [[0.55, 3]] }, { from: 'A3', to: 'B3', mud: [0.47, 0.53], w: 9, tunnel: true }],
  },
  {
    id: 'hangang', name: '한강 고속도로', theme: 'dusk', diff: 1, w: 22,
    desc: '노을 지는 강변을 달리는 초고속 코스. 긴 직선과 다리 밑 터널',
    segs: [
      S(700, { boost: 0.08, item: 0.5 }), R(90, 90), S(500, { e: 8, item: 0.5 }), L(45, 120, { e: 10 }), R(45, 120, { e: 10 }), S(400, { e: 4 }),
      R(90, 80, { item: 0.5 }), S(600, { e: 0, tunnel: true }), R(90, 70), X({ item: 0.5 }), R(90, 70), X(),
    ],
  },
  {
    id: 'snowpeak', name: '설산 스노 랠리', theme: 'snow', diff: 4, w: 15,
    desc: '눈 덮인 산을 U턴으로 오르고, 정상에서 진흙 지름길과 점프로 내려온다',
    segs: [
      S(350, { boost: 0.1 }), R(90, 45), S(150, { e: 6 }), U('L', 26, { e: 10 }), S(200, { e: 16, item: 0.5 }), U('R', 26, { e: 20 }), S(150, { e: 22 }),
      S(100, { label: 'A', e: 22 }), BG('R', 120, { mid: { e: 22, item: 0.5 }, e: 22 }), S(100, { label: 'B', e: 22 }),
      R(90, 55, { e: 16 }), S(300, { e: 8, jump: [0.5, 3] }), S(200, { e: 0, item: 0.5 }), R(90, 50), X(), R(90, 50), X(),
    ],
    shortcuts: [{ from: 'A', to: 'B', mud: [0.47, 0.53], w: 9 }],
  },
  {
    id: 'sandstorm', name: '모래폭풍 오아시스', theme: 'desert', diff: 3, w: 18,
    desc: '헤어핀과 로타리, 오아시스를 가로지르는 점프 지름길',
    segs: [
      S(400, { boost: 0.1, item: 0.5 }), L(90, 60), S(200, { e: 5, jump: [0.5, 3] }), S(100, { e: 0 }), R(180, 45, { e: 2 }), S(300, { e: 0, item: 0.5 }), RB(36, 'straight'),
      S(150, { label: 'A' }), BG('L', 130, { mid: { item: 0.5 } }), S(120, { label: 'B' }),
      R(90, 60), S(350, { tunnel: true }), R(90, 60), X({ item: 0.5 }), R(90, 60), X(),
    ],
    shortcuts: [{ from: 'A', to: 'B', mud: [0.47, 0.53], w: 9, jumps: [[0.5, 3]] }],
  },
  // ---------- 라이센스 시험 코스 (lic: 일반 레이스 목록에는 안 나옴) ----------
  {
    id: 'licB', lic: true, name: 'B급 시험장', theme: 'grass', diff: 1, w: 18,
    desc: '넓은 길, 부드러운 커브',
    segs: [S(300), R(90, 60), S(200), L(45, 80), R(45, 80), S(150), R(90, 60), S(100), R(90, 60), X(), R(90, 60), X()],
  },
  {
    id: 'licA', lic: true, name: 'A급 시험장', theme: 'port', diff: 2, w: 16,
    desc: '헤어핀 두 개와 시케인',
    segs: [S(300), R(90, 40), S(200), L(90, 30), S(80), R(180, 25), S(150), L(90, 30), S(100), L(30, 40), R(60, 40), L(30, 40), S(150), R(90, 50), S(200), R(90, 50), X(), R(90, 50), X()],
  },
  {
    id: 'licIB', lic: true, name: '국제 B급 시험장', theme: 'canyon', diff: 3, w: 15,
    desc: '오르락내리락 S자와 점프',
    segs: [S(250), R(60, 70, { e: 6 }), L(60, 70, { e: 12 }), R(60, 70, { e: 8 }), L(60, 70, { e: 3 }), S(200, { e: 4, jump: [0.5, 3] }), S(100, { e: 0 }), R(90, 50), S(200), R(90, 50), S(150), R(90, 45), X(), R(90, 45), X()],
  },
  {
    id: 'licIA', lic: true, name: '국제 A급 시험장', theme: 'snow', diff: 4, w: 13,
    desc: '좁은 빙판 U턴과 로타리',
    segs: [S(250), R(90, 35), S(120), U('L', 30), S(120), U('R', 30), S(260), R(90, 40), RB(30, 'straight'), S(150), R(90, 40), X(), R(90, 40), X()],
  },
  {
    id: 'licS', lic: true, name: 'S급 시험장', theme: 'night', diff: 5, w: 15,
    desc: '하이퍼카로 달리는 고속 코너 지옥',
    segs: [S(400), R(70, 120), L(40, 100), R(60, 110), S(300), R(90, 90), L(30, 120), R(30, 100), S(250), R(90, 90), X(), R(90, 80), X()],
  },
];
