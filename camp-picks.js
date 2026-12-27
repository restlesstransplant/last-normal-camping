(function () {
  'use strict';

  const REGIONS = [
    { id: 'all', label: '전체' },
    { id: 'incheon', label: '인천' },
    { id: 'ganghwa', label: '강화' },
    { id: 'taean', label: '충청·태안' },
    { id: 'gyeonggi', label: '경기·수도권' },
    { id: 'gangwon', label: '강원' },
    { id: 'jeolla', label: '전라' },
    { id: 'gyeongsang', label: '경상' },
    { id: 'jeju', label: '제주' }
  ];

  const PICKS = [
    // 인천
    {
      grp: 'incheon', badge: '인천', region: '인천 중구',
      name: '영종씨사이드파크 텐트캠핑장',
      owner: '공공', winter: '동계 운영', winterCls: 'yes',
      tags: ['서해·방풍림', '장작·숯 가능', '차량 진입 불가'],
      note: '인천시설공단 공원 민간 위탁 · 연중무휴. 텐트 구역 장작·숯 가능, 4×4m 데크 45,620원대(전기·봉투 포함). 차량 진입 불가, 방풍림 때문에 자리별 시야 차이.'
    },
    {
      grp: 'incheon', badge: '인천', region: '인천 서구',
      name: '청라 해변공원 캠핑장',
      owner: '공공', winter: '동계 확인 필요', winterCls: 'check',
      tags: ['오토캠핑', '서해·노을 전망', '매점 장작'],
      note: '인천시설공단 공원 위탁 · 차량이 사이트 옆으로 들어가는 오토캠핑. 주말 40,000원, 노을공원 전망대에서 서해·영종도 조망, 매점에서 장작 판매.'
    },
    {
      grp: 'incheon', badge: '인천', region: '인천 옹진군 영흥도',
      name: '영흥도 장경리해변 야영장',
      owner: '공공', winter: '동계 운영', winterCls: 'yes',
      tags: ['해변 코앞', '개별 화로', '차량 진입 불가'],
      note: '옹진군 운영 · 해변 바로 앞, 개별 화로, 사계절 운영. 40,000원, 차량 진입 불가. 장작 반입 규정은 전화로 확인.'
    },
    {
      grp: 'incheon', badge: '인천', region: '인천 옹진군 영흥도',
      name: '영흥도 선재오토캠핑장',
      owner: '민간', winter: '동계 확인 필요', winterCls: 'check',
      tags: ['해변 코앞', '오토캠핑', '37면'],
      note: '민간 운영 · 해변 바로 앞 37면 오토캠핑 · 50,000원부터. 동계 운영 여부와 장작 규정은 예약 전 확인.'
    },

    // 강화
    {
      grp: 'ganghwa', badge: '강화', region: '인천 강화군',
      name: '강화 함허동천 야영장',
      owner: '공공', winter: '동계 확인 필요', winterCls: 'check',
      tags: ['마니산 계곡', '손수레', '18,000원'],
      note: '강화군시설관리공단 직영 · 마니산 계곡·산세, 18,000원. 차량 진입 불가로 손수레 이용. 동계 운영과 장작 규정은 확인 필요.'
    },
    {
      grp: 'ganghwa', badge: '강화', region: '인천 강화군',
      name: '강화 씨사이드힐 캠핑장',
      owner: '민간', winter: '동계 확인 필요', winterCls: 'check',
      tags: ['전 자리 바다뷰', '석모도뷰', '30,000원~'],
      note: '민간 운영 · 바닷가 언덕 계단식 사이트라 전 자리에서 바다와 석모도를 봅니다. 30,000원부터, 동계 운영은 확인 필요.'
    },
    {
      grp: 'ganghwa', badge: '강화', region: '인천 강화군',
      name: '강화 크로바 캠핑장',
      owner: '민간', winter: '동계 확인 필요', winterCls: 'check',
      tags: ['바다 코앞', '오토캠핑', '10면'],
      note: '민간 운영 · 바다 바로 앞 10면, 차량 진입 가능, 주말 60,000원. 소규모라 동계·주말 예약은 미리 확인.'
    },

    // 충청·태안
    {
      grp: 'taean', badge: '태안', region: '충남 태안군',
      name: '태안해안국립공원 학암포 야영장',
      owner: '공공', winter: '동계 50% 운영', winterCls: 'part',
      tags: ['장작 가능', '송림·해변', '샤워 휴무'],
      note: '국립공원공단 직영 · 텐트 밖 화로대에서 장작 가능. 동계 전체 영지의 50% 운영, 12~3월 샤워·온수 미운영·600W 제한. 오토 30,000원·캠핑카 35,000원, 송림 뒤라 탁 트인 바다뷰는 제한.'
    },
    {
      grp: 'taean', badge: '태안', region: '충남 태안군',
      name: '태안 꾸지나무골 해수욕장 캠핑장',
      owner: '민간', winter: '동계 확인 필요', winterCls: 'check',
      tags: ['해변 바로 앞', '노지 운영', '어촌계'],
      note: '장구도어촌계 운영 · 해수욕장 바로 앞. 데크 수리로 2026년 말까지 노지 운영. 장작 가능 여부와 동계 운영은 전화로 확인.'
    },

    // 경기·수도권
    {
      grp: 'gyeonggi', badge: '경기', region: '경기 가평군',
      name: '가평 자라섬 캠핑장',
      owner: '공공', winter: '동계 운영', winterCls: 'yes',
      tags: ['북한강·섬', '공단 직영', '4×4m 데크'],
      note: '가평군시설관리공단 · 북한강 자라섬, 사이트 A/B 4×4m 데크(주말 45,000원·평일 35,000원·전기 사용). 2026년 11월 안내 기준 동계 정상 운영, 오토캠핑장은 주차장 전환. 데크 위 화로 금지.'
    },
    {
      grp: 'gyeonggi', badge: '경기', region: '경기 고양시',
      name: '북한산 사기막야영장',
      owner: '공공', winter: '동계 운영(일부)', winterCls: 'part',
      tags: ['국립공원', '숯·장작 불가', '계곡'],
      note: '국립공원공단 직영 · 북한산 계곡의 탄소중립 야영장. 숯과 장작 모두 불가. 동계 C45~C61 일부 사이트 휴무(12/1~2/28).'
    },

    // 강원
    {
      grp: 'gangwon', badge: '강원', region: '강원 고성군',
      name: '고성 송지호 오토캠핑장',
      owner: '공공', winter: '동계 운영', winterCls: 'yes',
      tags: ['해변·송지호', '오토 90면', '개별 화로'],
      note: '고성군 공립 직영 · 송지호해수욕장 바로 앞 90면, 사계절 운영. 송지호 호수와 동해를 함께 보고 전기·온수·개별 화로. 차박·루프탑 금지, 장작 판매 여부는 확인 필요.'
    },
    {
      grp: 'gangwon', badge: '강원', region: '강원 속초시',
      name: '설악산 설악동자동차야영장',
      owner: '공공', winter: '동계 운영', winterCls: 'yes',
      tags: ['국립공원', '장작 가능', '연중 운영'],
      note: '국립공원공단 직영 · 설악산국립공원 · 연중 운영, 동절기에도 전 사이트 운영. 장작 가능. 폭설 시 사이트 변경 가능, 동절기 소청 화장실 휴무.'
    },

    // 전라
    {
      grp: 'jeolla', badge: '전라', region: '전남 완도군',
      name: '다도해해상국립공원 구계등야영장',
      owner: '공공', winter: '동계 운영', winterCls: 'yes',
      tags: ['몽돌해변·바다뷰', '국립공원', '장작 불가'],
      note: '국립공원공단 직영 · 완도 몽돌해변과 맞닿은 소규모 해안 야영장 · 연중 운영. 일반영지 주말 12,000원·주중 9,000원, 온수 샤워. 장작 불가.'
    },
    {
      grp: 'jeolla', badge: '전라', region: '전남 신안군',
      name: '다도해해상국립공원 시목야영장',
      owner: '공공', winter: '동계 운영', winterCls: 'yes',
      tags: ['서해·시목해변', '장작 가능', '차박 불가'],
      note: '국립공원공단 직영 · 신안 도초도 시목해변 · 연중 운영. 숯불·장작 가능(화로대 필수), 차박 불가. 일반영지 주말 9,000원·주중 6,000원.'
    },

    // 경상
    {
      grp: 'gyeongsang', badge: '경상', region: '경남 거제시',
      name: '한려해상국립공원 학동자동차야영장',
      owner: '공공', winter: '동계 운영', winterCls: 'yes',
      tags: ['몽돌해변·바다뷰', '장작 가능', '샤워 휴무'],
      note: '국립공원공단 직영 · 학동몽돌해수욕장이 정원처럼 보이는 한려해상 야영장 · 연중 운영. 장작 가능. 동계(12/1~3/31) 샤워장 휴무.'
    },
    {
      grp: 'gyeongsang', badge: '경상', region: '경남 산청군',
      name: '지리산국립공원 내원야영장',
      owner: '공공', winter: '동계 운영', winterCls: 'yes',
      tags: ['지리산 계곡', '장작 가능', '차박 불가'],
      note: '국립공원공단 직영 · 지리산 계곡 · 연중 운영. 장작 가능. 자동차야영장 주말 30,000원·주중 20,000원(전기 포함), 차박 불가.'
    },

    // 제주
    {
      grp: 'jeju', badge: '제주', region: '제주 제주시',
      name: '교래자연휴양림 야영장',
      owner: '공공', winter: '동계 부분 운영', winterCls: 'part',
      tags: ['곶자왈 숲', '숯·장작 불가', '전기 없음'],
      note: '제주도 공립 휴양림 · 곶자왈 숲 · 동계 부분 운영(1~2월 일부 구역). 숯불·장작 금지로 가스버너만, 야영장 전기 없음.'
    },
    {
      grp: 'jeju', badge: '제주', region: '제주 서귀포시',
      name: '붉은오름자연휴양림 숲속야영장',
      owner: '공공', winter: '동계 운영(15면)', winterCls: 'part',
      tags: ['숲·데크', '전기 있음', '기상 통제 중'],
      note: '서귀포시 공립 휴양림 · 삼나무·해송 숲 데크 30면 · 연중 운영(1~2월 홀수 15면). 숯불·번개탄 금지로 가스버너만, 데크 전기 있음. 2026-12-26부터 기상 악화로 입장 통제 중.'
    }
  ];

  let activeGroup = 'all';

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function mapUrl(q) {
    return 'https://m.map.naver.com/search2/search.naver?query=' + encodeURIComponent(q);
  }

  function render(opts) {
    const strip = document.getElementById('recRegionStrip');
    const wrap = document.getElementById('recGridWrap');
    const count = document.getElementById('recCountLbl');
    if (!strip || !wrap) return;

    const counts = {};
    PICKS.forEach(function (r) { counts[r.grp] = (counts[r.grp] || 0) + 1; });

    strip.innerHTML = REGIONS.map(function (reg) {
      const n = reg.id === 'all' ? PICKS.length : (counts[reg.id] || 0);
      return '<button type="button" class="chip ' + (activeGroup === reg.id ? 'active' : '') + '" data-rec-group="' + reg.id + '">' + esc(reg.label) + ' ' + n + '</button>';
    }).join('');

    strip.querySelectorAll('[data-rec-group]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeGroup = btn.getAttribute('data-rec-group');
        render(opts);
      });
    });

    const items = PICKS.filter(function (r) { return activeGroup === 'all' || r.grp === activeGroup; });
    if (count) count.textContent = items.length + '곳';

    wrap.innerHTML = '<div class="rec-grid">' + items.map(function (r) {
      const ownerCls = r.owner === '공공' ? 'owner-public' : 'owner-private';
      const tags = (r.tags || []).map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('');
      return '<article class="rec-card">' +
        '<div class="rec-badges">' +
          '<span class="rec-badge rec-region">' + esc(r.badge) + '</span>' +
          '<span class="rec-badge ' + ownerCls + '">' + esc(r.owner) + '</span>' +
          '<span class="rec-badge winter-' + r.winterCls + '">' + esc(r.winter) + '</span>' +
        '</div>' +
        '<h3 class="rec-name">' + esc(r.name) + '</h3>' +
        '<p class="rec-note">' + esc(r.note) + '</p>' +
        '<div class="rec-tags">' + tags + '</div>' +
        '<div class="rec-actions">' +
          '<a class="btn sm ghost" href="' + mapUrl(r.name + ' ' + r.region) + '" target="_blank" rel="noopener">네이버 지도</a>' +
          '<button type="button" class="btn sm rec-log-btn" data-rec-name="' + esc(r.name) + '" data-rec-region="' + esc(r.region) + '">이 곳으로 기록 쓰기</button>' +
        '</div>' +
      '</article>';
    }).join('') + '</div>';

    wrap.querySelectorAll('.rec-log-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (opts && typeof opts.onWrite === 'function') {
          opts.onWrite({
            place: btn.getAttribute('data-rec-name'),
            region: btn.getAttribute('data-rec-region')
          });
        }
      });
    });
  }

  window.CampPicks = { render: render };
})();
