/* ==========================================================================
   대한공조냉동 · 나우이엘 총판 홈페이지·시공사례 블로그 스크립트
   - 외부 라이브러리/CDN 없이 바닐라 JS로만 동작합니다.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     기본 정보
     ------------------------------------------------------------------------ */
  var PHONE_TEXT = '010-8688-8616';
  var SMS_NUMBER = '01086888616';

  var CATEGORY_LABELS = {
    all: '전체',
    dehumidifier: '제습기 시공',
    hvac: '냉난방기',
    repair: '저온창고·수리'
  };

  /* ------------------------------------------------------------------------
     시공 사례 데이터 (실제 이력 기반)
     ------------------------------------------------------------------------ */
  var POSTS = [
    {
      id: 'case-cha-univ-heater',
      thumb: 'hvac',
      category: 'hvac',
      date: '2026.12.18',
      location: '포천 · 차의과학대학교 강의실',
      model: '스탠드형 온풍기',
      title: '[냉난방·온풍기] 포천 차의과학대학교 강의실 스탠드형 온풍기 설치 및 배관 시공',
      excerpt: '포천 차의과학대학교 계단식 강의실에 스탠드형 온풍기를 설치하고, 타공 흡음벽면을 따라 배관·드레인을 깔끔하게 고정한 뒤 복도 오픈 천장 상부와 사물함 옆 벽면 관통부까지 외부로 연결 마감한 시공 사례입니다.',
      photos: [
        { src: './images/cha-heater-01.jpg', alt: '강의실 코너에 설치된 스탠드형 온풍기와 타공 흡음벽면을 따라 배관이 고정된 모습' },
        { src: './images/cha-heater-02.jpg', alt: '타공 흡음벽면 앞에 세워진 스탠드형 온풍기 정면과 상부 배관 연결부' },
        { src: './images/cha-heater-03.jpg', alt: '계단식 책상이 놓인 강의실 전체 전경과 벽면을 따라 깔끔하게 고정된 배관' },
        { src: './images/cha-heater-04.jpg', alt: '복도 오픈 천장 메쉬 상단을 지나는 배관 경로' },
        { src: './images/cha-heater-05.jpg', alt: '천장 상부 배관과 고정 마감 상태' },
        { src: './images/cha-heater-06.jpg', alt: '복도 사물함 옆으로 내려오는 수직 배관과 벽면 관통 마감' }
      ],
      tags: ['냉난방기', '스탠드형 온풍기', '온풍기 설치', '차의과학대학교', '포천'],
      highlights: ['포천 차의과학대학교 강의실', '스탠드형 온풍기 설치', '타공 흡음벽면 배관·드레인 고정', '복도 천장·사물함 옆 관통 마감'],
      overview: '포천 차의과학대학교 계단식 강의실에 스탠드형 온풍기를 설치한 현장입니다. 타공 흡음벽면을 따라 배관과 드레인을 깔끔하게 고정하고, 복도 오픈 천장 상부와 사물함 옆 벽면 관통부를 거쳐 외부로 연결 마감했습니다.',
      sections: [
        {
          title: '현장 진단',
          paragraphs: [
            '포천 차의과학대학교의 계단식 강의실은 타공 흡음판으로 마감된 벽면과 높은 천장을 갖춘 공간이었습니다.',
            '스탠드형 온풍기를 강의실 안에 설치하더라도, 배관과 드레인은 강의실 밖 복도를 지나 외부까지 이어지는 경로를 함께 정리해야 했습니다.',
            '타공 흡음벽면과 계단식 좌석, 복도 사물함과 통행 동선을 해치지 않도록 배관 경로와 고정 위치를 먼저 확인했습니다.'
          ]
        },
        {
          title: '시공 과정',
          type: 'steps',
          items: [
            '설치 위치 확인 — 계단식 강의실 구조와 타공 흡음벽면 상태를 확인하고, 스탠드형 온풍기를 세울 코너 위치를 정했습니다.',
            '스탠드형 온풍기 설치 — 강의실 코너에 스탠드형 온풍기를 설치하고 상부 배관을 연결했습니다.',
            '벽면 배관·드레인 고정 — 타공 흡음벽면을 따라 배관과 드레인을 정리하고, 흔들리지 않도록 깔끔하게 고정했습니다.',
            '복도 오픈 천장 배관 시공 — 복도 오픈 천장 메쉬 상부로 배관 경로를 이어 보기 좋게 고정 마감했습니다.',
            '벽면 관통 및 외부 연결 — 복도 사물함 옆으로 수직 배관을 내리고 벽면 관통부를 마감해 외부로 연결했습니다.'
          ]
        }
      ],
      equipment: [
        { name: '스탠드형 온풍기', note: '강의실 코너 설치' },
        { name: '배관 · 드레인', note: '타공 흡음벽면을 따라 고정' },
        { name: '고정·마감 자재', note: '복도 오픈 천장 및 벽면 관통부 마감' }
      ],
      points: [
        '타공 흡음벽면을 따라 배관과 드레인을 정리해 강의실 벽면이 깔끔하게 유지됩니다.',
        '복도 오픈 천장 상부와 사물함 옆 벽면 관통부까지 배관 경로를 이어 외부로 연결 마감했습니다.',
        '계단식 좌석과 복도 동선을 해치지 않는 위치에 장비와 배관을 배치했습니다.'
      ],
      closing: '학교 강의실·강당처럼 층고가 높고 벽면 마감이 중요한 공간의 온풍기·냉난방기 설치도 현장 구조를 먼저 확인한 뒤 배관 경로까지 정리해 시공합니다. 설치를 검토 중인 공간의 용도와 구조를 알려주시면 적합한 장비와 시공 방법을 안내해 드립니다.',
      searchText: '차의과학대학교 차의과대 포천 강의실 계단식 강의실 스탠드형 온풍기 난방 온풍기 배관 드레인 타공 흡음벽면 흡음판 복도 오픈 천장 메쉬 사물함 벽면 관통 외부 연결'
    },
    {
      id: 'case-univ-ned066p',
      thumb: 'dehumidifier',
      category: 'dehumidifier',
      date: '2026.12.07',
      location: '경기도 · 대학교 복도',
      model: '나우이엘 NED-066P',
      title: '[제습기 시공] 경기도 대학교 복도 나우이엘 NED-066P 펌프형 제습기 설치',
      excerpt: '배수구가 없는 대학교 복도에 배수펌프 일체형 NED-066P를 설치하고, 응축수를 창문 너머 외부로 자동 배수하도록 시공한 현장입니다.',
      tags: ['제습기 시공', 'NED-066P', '펌프형 제습기', '자동배수', '학교·대학'],
      highlights: ['배수구 없는 복도', '내장 배수펌프 자동 배수', '창문 너머 외부 배수', '기존 콘센트 직결'],
      overview: '대학교 건물 복도는 하루 종일 학생들이 오가고 외부 공기가 유입되지만, 창문 개방이나 환기가 제한적인 공간이 많습니다. 장마철이나 기온 차가 큰 시기에는 벽면·바닥 결로와 눅눅한 습기, 곰팡이와 꿉꿉한 냄새로 이어지기 쉬워 선제적인 습도 관리가 필요합니다. 이번 현장은 바닥 배수구가 없는 복도였기에, 내장 배수펌프가 장착된 나우이엘 NED-066P 펌프형 제습기를 적용하고 배수호스를 창문 너머 외부로 연결했습니다.',
      sections: [
        {
          title: '현장 진단',
          paragraphs: [
            '복도에는 화장실이나 기계실처럼 응축수를 바로 흘려보낼 배수구가 없는 경우가 대부분입니다.',
            '많은 사람이 이용하는 학교 복도에 물통을 수시로 비워야 하는 일반 제습기를 두면 금방 물이 차서 가동이 멈추거나 관리 부담이 커집니다.',
            '학생 통행 동선과 소방시설 개폐 공간을 침범하지 않는 설치 위치 선정도 함께 검토했습니다.'
          ]
        },
        {
          title: '시공 과정',
          type: 'steps',
          items: [
            '현장 확인 및 설치 위치 선정 — 통행 동선과 소화전 등 소방설비 개폐에 방해되지 않도록 벽면에 밀착되는 위치를 잡았습니다.',
            '나우이엘 NED-066P 펌프형 제습기 설치 — 배수펌프가 내장된 모델로 복도 여러 곳에 배치했습니다.',
            '배수호스 배관 시공 — 벽면 모서리와 사물함·기둥 라인을 따라 호스를 천장 쪽으로 올려, 창문 너머 외부로 이어지도록 정리했습니다.',
            '전원 연결 및 시운전 — 기존 벽면 콘센트에 바로 연결해 추가 전기공사 없이 마무리하고, 펌프 배수와 운전 상태를 확인했습니다.'
          ]
        }
      ],
      equipment: [
        { name: '나우이엘 NED-066P', note: '펌프 장착형 제습기 · 복도 여러 대 설치' },
        { name: '배수호스', note: '창문 너머 외부 배수 라인용' },
        { name: '배수 라인 고정·마감 자재', note: '벽면 모서리·기둥 라인 정리용' }
      ],
      points: [
        '내장 배수펌프가 응축수를 위로 밀어 올려, 배수구 없는 복도에서도 물통을 비우지 않고 연속 운전이 가능합니다.',
        '배수호스를 창문 너머 외부로 빼 실내 벽면 오염과 바닥 물 고임을 줄였습니다.',
        '통행 동선과 소방설비를 피해 벽면에 밀착 배치하고, 기존 콘센트를 활용해 추가 공사 없이 깔끔하게 마무리했습니다.'
      ],
      closing: '학교 복도, 실습실, 사물함 주변, 지하 공간처럼 배수구가 마땅치 않아 제습기 설치를 망설였던 현장이라면 펌프 장착형 제습기가 확실한 해답이 됩니다. 현장 구조에 맞는 용량 선정부터 배수 동선 설계, 설치 후 A/S까지 대한공조냉동이 책임집니다.',
      searchText: '대학교 복도 실습실 사물함 소방설비 소화전 결로 곰팡이 장마 응축수 배수펌프 배수호스 창문 콘센트 습기 제거'
    },
    {
      id: 'case-cheorwon-ne80s',
      thumb: 'waterplant',
      category: 'dehumidifier',
      date: '2026.12.15',
      location: '강원 철원 · 갈말정수장 / 동송정수장',
      model: '나우이엘 NE-80S',
      title: '[제습기 납품] 철원 갈말·동송정수장 나우이엘 NE-80S 산업용 제습기 공급',
      excerpt: '철원 갈말정수장과 동송정수장에 나우이엘 NE-80S 산업용 제습기를 순차 납품했습니다. 정수장 실내 습도 관리에 맞춘 대용량 모델 공급 사례입니다.',
      tags: ['제습기 납품', 'NE-80S', '산업용 제습기', '정수장', '철원'],
      highlights: ['철원 갈말·동송정수장', '나우이엘 NE-80S 대용량', '정수장 습도 관리용', '박스 포장 순차 납품'],
      overview: '정수장은 물을 다루는 설비와 배관이 밀집해 있어 실내 습도가 높아지기 쉽고, 계절에 따라 결로와 부식 관리가 필요한 공간입니다. 대한공조냉동은 철원 갈말정수장과 동송정수장에 나우이엘 NE-80S 산업용 제습기를 순차적으로 공급했습니다. 용량과 설치 환경을 먼저 확인한 뒤 현장에 맞는 모델로 진행한 납품 사례입니다.',
      sections: [
        {
          title: '현장 진단',
          paragraphs: [
            '정수장 실내는 배관·밸브·계측 설비가 많아 상대습도가 올라가면 결로와 금속 부식, 바닥 물기로 이어질 수 있습니다.',
            '넓은 공간과 설비 배치를 고려해 일반 가정용이 아닌 대용량 산업용 제습기가 필요했습니다.',
            '철원 갈말정수장과 동송정수장 두 곳에 순차적인 공급이 필요한 상황이었습니다.'
          ]
        },
        {
          title: '진행 과정',
          type: 'steps',
          items: [
            '요청 모델 확인 — 정수장 측 요청 사항에 맞춰 나우이엘 NE-80S로 모델을 확정했습니다.',
            '발주서 작성 — 갈말정수장에 이어 동송정수장까지 각 현장의 수령인·주소·연락처에 맞춰 발주서를 작성했습니다.',
            '택배 선불 발송 — 박스 포장 상태로 각 정수장에 순차 발송했습니다.',
            '납품 확인 — 갈말정수장, 동송정수장 순으로 제습기 공급을 마무리했습니다.'
          ]
        }
      ],
      equipment: [
        { name: '나우이엘 NE-80S', note: '산업용 대용량 제습기 · 정수장 습도 관리용' },
        { name: '박스 포장 출고', note: '택배 선불 발송' }
      ],
      points: [
        '정수장처럼 넓고 설비가 많은 공간에는 대용량 산업용 모델(NE-80S)로 공간에 맞는 습도 관리를 지원합니다.',
        '갈말·동송 두 정수장에 순차 납품해 현장 일정에 맞춰 대응했습니다.',
        '나우이엘 공식 총판으로 정품 공급과 발주·세금계산서 처리를 투명하게 진행합니다.'
      ],
      closing: '공장, 정수장, 학교 급식실·실습실, 지하 창고 등 습도 관리가 필요한 현장에 맞춰 용량 선정부터 납품·설치까지 상담해 드립니다. 필요한 공간의 면적과 현재 습도 상황을 알려주시면 적합한 모델을 안내해 드립니다.',
      searchText: '정수장 상수도 배관 결로 부식 철원 갈말 동송 대용량 납품 발주서 택배 발송 산업용 제습기 급식실 지하 창고'
    },
    {
      id: 'case-coldstorage-3hp',
      thumb: 'cold',
      category: 'repair',
      date: '2026.11.23',
      location: '경기북부 · 상업용 저온창고',
      model: '3HP 콤프레샤 · R22',
      title: '[저온창고·수리] 상업용 저온창고 3HP 콤프레샤·전자릴레이 교체 및 R22 냉매 충전',
      excerpt: '냉각이 되지 않던 상업용 저온창고를 진단해 3HP 콤프레샤와 전자릴레이를 교체하고, 진공 작업 후 R22 냉매를 정량 충전한 수리 사례입니다.',
      tags: ['저온창고·수리', '3HP 콤프레샤', '전자릴레이', 'R22 냉매', '냉동설비'],
      highlights: ['3HP 콤프레샤 교체', '전자릴레이 교체', '진공 작업 후 R22 정량 충전', '시운전·온도 확인'],
      overview: '상업용 저온창고의 냉각 성능이 떨어져 보관 중인 물류에 문제가 생길 수 있는 상황이었습니다. 현장 진단 결과 콤프레샤와 전자릴레이 이상이 확인되어 부품을 교체하고, 시스템 내부 진공 작업을 거쳐 R22 냉매를 정량 충전했습니다.',
      sections: [
        {
          title: '현장 진단',
          paragraphs: [
            '저온창고 내부 온도가 설정 온도까지 내려가지 않고 냉각이 제대로 유지되지 않는 증상이었습니다.',
            '전기 제어 계통의 전자릴레이 상태와 콤프레샤 가동 여부, 냉매 압력과 충전량을 순서대로 점검했습니다.',
            '점검 결과 3HP 콤프레샤와 전자릴레이 교체, R22 냉매 보충이 필요한 것으로 판단했습니다.'
          ]
        },
        {
          title: '수리 과정',
          type: 'steps',
          items: [
            '전원 차단 및 안전 확인 — 작업 전 전원을 차단하고 계통 상태를 확인했습니다.',
            '3HP 콤프레샤 교체 — 기존 콤프레샤를 분리하고 새 3HP 콤프레샤를 설치했습니다.',
            '전자릴레이 교체 — 제어 계통의 전자릴레이를 새 부품으로 교체해 접점 불량을 제거했습니다.',
            '진공 작업 및 R22 냉매 정량 충전 — 배관 내부를 진공으로 뽑아 수분과 불응축가스를 제거한 뒤 R22를 규정량 충전했습니다.',
            '누설 점검 및 시운전 — 압력과 운전 전류를 확인하고, 저온창고 내부 온도가 정상적으로 내려가는지 확인했습니다.'
          ]
        }
      ],
      equipment: [
        { name: '3HP 콤프레샤', note: '저온창고용 냉동 콤프레샤 교체' },
        { name: '전자릴레이', note: '전기 제어 계통 부품 교체' },
        { name: 'R22 냉매', note: '진공 작업 후 정량 충전' }
      ],
      points: [
        '콤프레샤만 교체하고 끝내지 않고 전자릴레이와 냉매 상태를 함께 점검해 재발 원인을 줄였습니다.',
        '냉매 충전 전 진공 작업을 충실히 진행해 내부 수분과 불응축가스를 제거했습니다.',
        '부품별 단가와 작업 내역을 견적서로 투명하게 안내하고, 필요한 부품만 교체해 불필요한 비용을 줄였습니다.'
      ],
      closing: '저온·냉동창고는 온도가 조금만 올라가도 보관품 손실로 이어질 수 있습니다. 냉각 불량, 이상 소음, 계속 돌아가는 콤프레샤 등 증상이 있다면 늦기 전에 점검을 받아보시길 권합니다.',
      searchText: '저온창고 냉동창고 냉각 불량 콤프레샤 전자릴레이 릴레이 냉매 누설 진공 R22 수리 긴급 A/S 상업용 창고'
    },
    {
      id: 'case-hvac-fanmotor',
      thumb: 'hvac',
      category: 'hvac',
      date: '2026.12.18',
      location: '학교 · 관공서 · 상가',
      model: '시스템에어컨 · 팬모터',
      title: '[냉난방기] 학교·관공서·상가 시스템에어컨 점검 및 팬모터 교체 작업',
      excerpt: '학교·관공서·상가에 설치된 시스템에어컨의 소음과 과열 원인을 진단하고, 이상이 확인된 팬모터를 현장에서 교체한 뒤 시운전까지 마친 작업 사례입니다.',
      tags: ['냉난방기', '시스템에어컨', '팬모터 교체', '소음·과열', '학교·관공서'],
      highlights: ['소음·과열 원인 진단', '현장 팬모터 교체', '실내외기 점검', '교체 후 시운전 확인'],
      overview: '학교, 관공서, 상가처럼 냉방·난방을 오래 가동하는 공간에서는 실내외기 팬모터의 마모로 소음이나 과열이 생기기 쉽습니다. 현장 점검으로 이상 부위를 확인하고 팬모터를 교체한 뒤, 풍량과 이상음, 운전 전류를 다시 확인하며 마무리했습니다.',
      sections: [
        {
          title: '현장 진단',
          paragraphs: [
            '시스템에어컨 가동 시 평소보다 큰 소음이 나거나, 시간이 지나면 바람이 약해지고 실외기 주변이 뜨거워지는 증상이 있었습니다.',
            '실내기·실외기 팬의 회전 상태와 모터 베어링 유격, 전원·제어 신호, 응축기 주변 오염 상태를 점검했습니다.',
            '점검 결과 팬모터 마모·불량이 의심되어 모터 교체가 필요했습니다.'
          ]
        },
        {
          title: '작업 과정',
          type: 'steps',
          items: [
            '안전 조치 — 작업 전 전원을 차단하고 실외기·실내기 주변 안전을 확인했습니다.',
            '이상 부위 분해·점검 — 팬 커버를 열고 팬 날개와 모터 상태, 회전 저항을 확인했습니다.',
            '팬모터 교체 — 규격에 맞는 팬모터로 교체하고 팬 날개를 다시 체결했습니다.',
            '주변 정리 — 먼지와 오염을 제거하고 나사·배선이 제대로 고정됐는지 확인했습니다.',
            '시운전 — 풍량, 이상음, 진동, 운전 전류를 확인해 정상 작동 여부를 점검했습니다.'
          ]
        }
      ],
      equipment: [
        { name: '팬모터', note: '시스템에어컨 실내외기용 교체 부품' },
        { name: '현장 공구·측정 장비', note: '분해·조립 및 운전 전류 확인용' }
      ],
      points: [
        '소음 증상만 보고 모터를 바꾸는 것이 아니라, 팬 날개와 오염, 전원 상태를 함께 확인해 정확한 원인을 찾았습니다.',
        '학교·관공서는 수업이나 업무 시간에 지장이 없도록 현장 일정에 맞춰 작업을 진행했습니다.',
        '교체 후 시운전까지 확인해 같은 증상이 반복되지 않도록 점검 포인트를 안내했습니다.'
      ],
      closing: '시스템에어컨에서 평소와 다른 소음이나 과열, 약한 바람이 느껴진다면 팬모터·오염·냉매 등 원인을 정확히 진단하는 것이 먼저입니다. 상가·관공서·학교 등 다중 이용 시설의 정기 점검과 A/S도 상담해 드립니다.',
      searchText: '시스템에어컨 냉난방기 에어컨 소음 과열 바람 약함 팬모터 교체 실외기 실내기 관공서 학교 상가 점검 시운전 아파트'
    }
  ];

  /* ------------------------------------------------------------------------
     인라인 SVG 썸네일 (외부 이미지 없음, 카드·모달에서 uid로 ID 충돌 방지)
     ------------------------------------------------------------------------ */
  function thumbDehumidifier(uid) {
    return '' +
      '<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
        '<defs>' +
          '<linearGradient id="bg-' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F8FBFF"/><stop offset="1" stop-color="#DCEBFB"/></linearGradient>' +
          '<linearGradient id="unit-' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E8F1FB"/></linearGradient>' +
        '</defs>' +
        '<rect width="400" height="180" fill="url(#bg-' + uid + ')"/>' +
        '<circle cx="352" cy="34" r="52" fill="#CFE3FA" opacity="0.55"/>' +
        '<circle cx="34" cy="150" r="40" fill="#D9EAFB" opacity="0.5"/>' +
        '<path d="M40 0V152M150 0V152" stroke="#DCE9F6" stroke-width="1.5" opacity="0.8"/>' +
        '<path d="M0 152H400" stroke="#BDD3EA" stroke-width="2"/>' +
        '<rect x="300" y="22" width="66" height="72" rx="6" fill="#E4F2FF" stroke="#163A66" stroke-width="2.5"/>' +
        '<path d="M333 22V94M300 58H366" stroke="#163A66" stroke-width="1.8" opacity="0.5"/>' +
        '<rect x="294" y="94" width="78" height="5" rx="2.5" fill="#163A66" opacity="0.18"/>' +
        '<g fill="none" stroke="#2B7DE9" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="5 5">' +
          '<path d="M18 84h36M18 104h36M18 124h36"/>' +
        '</g>' +
        '<path d="M54 79l6 5-6 5M54 99l6 5-6 5M54 119l6 5-6 5" fill="none" stroke="#2B7DE9" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<ellipse cx="128" cy="151" rx="62" ry="5" fill="#0F294A" opacity="0.1"/>' +
        '<rect x="72" y="64" width="112" height="86" rx="12" fill="url(#unit-' + uid + ')" stroke="#163A66" stroke-width="2.5"/>' +
        '<rect x="83" y="73" width="90" height="16" rx="5" fill="#EAF3FD" stroke="#D2E2F4"/>' +
        '<rect x="83" y="96" width="62" height="42" rx="6" fill="#F8FBFF" stroke="#D2E2F4"/>' +
        '<g stroke="#B4CAE3" stroke-width="3.4" stroke-linecap="round"><path d="M90 105h48M90 116h48M90 127h48"/></g>' +
        '<rect x="152" y="97" width="24" height="14" rx="4" fill="#0F294A"/>' +
        '<circle cx="170" cy="128" r="6.5" fill="#1D63B8"/>' +
        '<path d="M170 132v-9M166.7 126.7 170 123.5l3.3 3.2" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M164 126c30 0 42-10 42-36 0-24 8-32 30-32h124" fill="none" stroke="#1D63B8" stroke-width="3.4" stroke-linecap="round"/>' +
        '<path d="M356 52l8 6-8 6" fill="none" stroke="#1D63B8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M330 34c0 0 4.2 5.6 4.2 8.8a4.2 4.2 0 0 1-8.4 0c0-3.2 4.2-8.8 4.2-8.8z" fill="#7FC0FF"/>' +
        '<path d="M262 68c0 0 3.4 4.5 3.4 7a3.4 3.4 0 0 1-6.8 0c0-2.5 3.4-7 3.4-7z" fill="#7FC0FF"/>' +
      '</svg>';
  }

  function thumbWaterPlant(uid) {
    return '' +
      '<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
        '<defs>' +
          '<linearGradient id="bg-' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6FAFF"/><stop offset="1" stop-color="#D9EAFB"/></linearGradient>' +
          '<linearGradient id="water-' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CC1F5"/><stop offset="1" stop-color="#4E9CE8"/></linearGradient>' +
          '<linearGradient id="unit-' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E8F1FB"/></linearGradient>' +
        '</defs>' +
        '<rect width="400" height="180" fill="url(#bg-' + uid + ')"/>' +
        '<circle cx="60" cy="42" r="44" fill="#CFE3FA" opacity="0.5"/>' +
        '<rect x="0" y="150" width="400" height="30" fill="#D6E7F8"/>' +
        '<path d="M0 150H400" stroke="#B5CDE6" stroke-width="2"/>' +
        '<rect x="34" y="52" width="54" height="98" rx="10" fill="#FFFFFF" stroke="#163A66" stroke-width="2.5"/>' +
        '<path d="M34 104h54v36a10 10 0 0 1-10 10H44a10 10 0 0 1-10-10z" fill="url(#water-' + uid + ')" opacity="0.85"/>' +
        '<path d="M34 104c9-5 18 5 27 0s18 5 27 0" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.7"/>' +
        '<path d="M46 42h30" stroke="#163A66" stroke-width="2.5" stroke-linecap="round"/>' +
        '<rect x="52" y="30" width="18" height="12" rx="3" fill="#E4F0FC" stroke="#163A66" stroke-width="2.2"/>' +
        '<rect x="98" y="72" width="44" height="78" rx="9" fill="#FFFFFF" stroke="#163A66" stroke-width="2.5"/>' +
        '<path d="M98 112h44v29a9 9 0 0 1-9 9h-26a9 9 0 0 1-9-9z" fill="url(#water-' + uid + ')" opacity="0.75"/>' +
        '<path d="M98 112c7-4 15 4 22 0s15 4 22 0" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.7"/>' +
        '<path d="M108 64h24" stroke="#163A66" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M142 122h34" stroke="#163A66" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M142 122h34" stroke="#8CC1F5" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="2 6"/>' +
        '<ellipse cx="272" cy="152" rx="82" ry="6" fill="#0F294A" opacity="0.1"/>' +
        '<rect x="214" y="66" width="52" height="84" rx="9" fill="url(#unit-' + uid + ')" stroke="#163A66" stroke-width="2.5"/>' +
        '<rect x="222" y="76" width="36" height="12" rx="4" fill="#0F294A"/>' +
        '<g stroke="#B4CAE3" stroke-width="3" stroke-linecap="round"><path d="M223 98h34M223 108h34M223 118h34M223 128h34"/></g>' +
        '<circle cx="240" cy="140" r="4.5" fill="#1D63B8"/>' +
        '<rect x="278" y="76" width="52" height="74" rx="9" fill="url(#unit-' + uid + ')" stroke="#163A66" stroke-width="2.5"/>' +
        '<rect x="286" y="85" width="36" height="12" rx="4" fill="#0F294A"/>' +
        '<g stroke="#B4CAE3" stroke-width="3" stroke-linecap="round"><path d="M287 106h34M287 116h34M287 126h34"/></g>' +
        '<circle cx="304" cy="139" r="4.5" fill="#1D63B8"/>' +
        '<circle cx="352" cy="40" r="21" fill="#1D63B8"/>' +
        '<text x="352" y="45" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FFFFFF">40%</text>' +
        '<path d="M348 72c0 0 5 6.6 5 10.4a5 5 0 0 1-10 0c0-3.8 5-10.4 5-10.4z" fill="#4E9CE8"/>' +
      '</svg>';
  }

  function thumbColdStorage(uid) {
    return '' +
      '<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
        '<defs>' +
          '<linearGradient id="bg-' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4F9FF"/><stop offset="1" stop-color="#D6E7FA"/></linearGradient>' +
          '<linearGradient id="unit-' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E7F0FA"/></linearGradient>' +
        '</defs>' +
        '<rect width="400" height="180" fill="url(#bg-' + uid + ')"/>' +
        '<rect x="256" y="18" width="128" height="132" rx="8" fill="#E3EFFC" stroke="#163A66" stroke-width="2.5"/>' +
        '<path d="M288 18v132M320 18v132M352 18v132" stroke="#B5CDE6" stroke-width="1.6"/>' +
        '<rect x="300" y="44" width="44" height="106" rx="6" fill="#F7FBFF" stroke="#163A66" stroke-width="2.2"/>' +
        '<path d="M310 44v106" stroke="#163A66" stroke-width="1.5" opacity="0.35"/>' +
        '<rect x="326" y="92" width="5" height="18" rx="2.5" fill="#163A66"/>' +
        '<g stroke="#7FB7F2" stroke-width="2" stroke-linecap="round" opacity="0.85">' +
          '<path d="M286 56v18M277 65h18M280 59l12 12M292 59l-12 12"/>' +
          '<path d="M356 116v14M349 123h14M351.5 118.5l9 9M360.5 118.5l-9 9"/>' +
        '</g>' +
        '<ellipse cx="126" cy="152" rx="78" ry="6" fill="#0F294A" opacity="0.1"/>' +
        '<rect x="48" y="48" width="156" height="102" rx="12" fill="url(#unit-' + uid + ')" stroke="#163A66" stroke-width="2.5"/>' +
        '<circle cx="92" cy="99" r="30" fill="#EEF6FF" stroke="#1D63B8" stroke-width="2.4"/>' +
        '<g fill="#B9D6F5" stroke="#1D63B8" stroke-width="1.6">' +
          '<path d="M92 99c0-15 5-24 13-24 5 0 8 4 8 8 0 9-8 16-21 16z"/>' +
          '<path d="M92 99c15 0 24 5 24 13 0 5-4 8-8 8-9 0-16-8-16-21z"/>' +
          '<path d="M92 99c0 15-5 24-13 24-5 0-8-4-8-8 0-9 8-16 21-16z"/>' +
          '<path d="M92 99c-15 0-24-5-24-13 0-5 4-8 8-8 9 0 16 8 16 21z"/>' +
        '</g>' +
        '<circle cx="92" cy="99" r="6" fill="#163A66"/>' +
        '<g stroke="#B4CAE3" stroke-width="3.2" stroke-linecap="round"><path d="M134 72h56M134 86h56M134 100h56M134 114h56M134 128h56"/></g>' +
        '<rect x="136" y="136" width="20" height="8" rx="2" fill="#0F294A"/>' +
        '<path d="M204 82h52M204 116h52" stroke="#163A66" stroke-width="3.6" stroke-linecap="round"/>' +
        '<circle cx="228" cy="82" r="11" fill="#FFFFFF" stroke="#1D63B8" stroke-width="2.4"/>' +
        '<path d="M228 82l5-5" stroke="#1D63B8" stroke-width="2" stroke-linecap="round"/>' +
        '<circle cx="228" cy="116" r="7" fill="#1D63B8"/>' +
        '<rect x="270" y="154" width="52" height="20" rx="10" fill="#0F294A"/>' +
        '<text x="296" y="168" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">3HP · R22</text>' +
      '</svg>';
  }

  function thumbSystemAc(uid) {
    return '' +
      '<svg viewBox="0 0 400 180" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
        '<defs>' +
          '<linearGradient id="bg-' + uid + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7FBFF"/><stop offset="1" stop-color="#D8E9FB"/></linearGradient>' +
          '<linearGradient id="unit-' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E7F0FA"/></linearGradient>' +
        '</defs>' +
        '<rect width="400" height="180" fill="url(#bg-' + uid + ')"/>' +
        '<rect x="0" y="0" width="400" height="28" fill="#DCEBFB"/>' +
        '<path d="M0 28H400" stroke="#B5CDE6" stroke-width="2"/>' +
        '<rect x="96" y="18" width="150" height="50" rx="12" fill="url(#unit-' + uid + ')" stroke="#163A66" stroke-width="2.5"/>' +
        '<rect x="110" y="30" width="122" height="10" rx="5" fill="#DCEBFB" stroke="#B9D2EC"/>' +
        '<circle cx="222" cy="54" r="4" fill="#2B7DE9"/>' +
        '<path d="M120 46h16M146 46h16M172 46h16" stroke="#9FBEE0" stroke-width="4" stroke-linecap="round"/>' +
        '<g fill="none" stroke="#2B7DE9" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="5 5">' +
          '<path d="M132 76c-5 11-4 22 1 33"/>' +
          '<path d="M170 76v34"/>' +
          '<path d="M208 76c5 11 4 22-1 33"/>' +
        '</g>' +
        '<g fill="none" stroke="#2B7DE9" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M128 105l5 7 5-7"/>' +
          '<path d="M165 106l5 7 5-7"/>' +
          '<path d="M203 105l5 7 5-7"/>' +
        '</g>' +
        '<rect x="26" y="104" width="56" height="56" rx="4" fill="#E3EFFC" stroke="#9FBFE4" stroke-width="1.8"/>' +
        '<g fill="#9FBFE4">' +
          '<rect x="35" y="113" width="10" height="8" rx="1"/><rect x="49" y="113" width="10" height="8" rx="1"/><rect x="63" y="113" width="10" height="8" rx="1"/>' +
          '<rect x="35" y="127" width="10" height="8" rx="1"/><rect x="49" y="127" width="10" height="8" rx="1"/><rect x="63" y="127" width="10" height="8" rx="1"/>' +
          '<rect x="35" y="141" width="10" height="8" rx="1"/><rect x="49" y="141" width="20" height="19" rx="1"/>' +
        '</g>' +
        '<circle cx="318" cy="94" r="42" fill="#FFFFFF" stroke="#1D63B8" stroke-width="2.6"/>' +
        '<g fill="#BBD8F6" stroke="#1D63B8" stroke-width="1.6">' +
          '<path d="M318 94c0-21 7-34 18-34 7 0 11 6 11 12 0 13-11 22-29 22z"/>' +
          '<path d="M318 94c21 0 34 7 34 18 0 7-6 11-12 11-13 0-22-11-22-29z"/>' +
          '<path d="M318 94c0 21-7 34-18 34-7 0-11-6-11-12 0-13 11-22 29-22z"/>' +
          '<path d="M318 94c-21 0-34-7-34-18 0-7 6-11 12-11 13 0 22 11 22 29z"/>' +
        '</g>' +
        '<circle cx="318" cy="94" r="9" fill="#163A66"/>' +
        '<circle cx="318" cy="94" r="3.4" fill="#7FC0FF"/>' +
        '<rect x="266" y="144" width="92" height="22" rx="11" fill="#0F294A"/>' +
        '<text x="312" y="159" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FFFFFF">팬모터 교체</text>' +
        '<path d="M0 160H400" stroke="#B5CDE6" stroke-width="2"/>' +
      '</svg>';
  }

  function getThumb(post, uid) {
    switch (post.thumb) {
      case 'waterplant':
        return thumbWaterPlant(uid);
      case 'cold':
        return thumbColdStorage(uid);
      case 'hvac':
        return thumbSystemAc(uid);
      case 'dehumidifier':
      default:
        return thumbDehumidifier(uid);
    }
  }

  /* ------------------------------------------------------------------------
     회사소개 · 직접 시공·국가기술자격 증빙 사진 (라이트박스 전용)
     ------------------------------------------------------------------------ */
  var TRUST_PHOTOS = [
    {
      src: './images/direct-banner.jpg',
      alt: "대한공조냉동은 설치·시공·견적까지 '직접'합니다. 중간없이, 말단 시공업체도 없이 처음부터 끝까지 책임시공합니다.",
      caption: '대한공조냉동 직접 시공 안내 — 설치·시공·견적까지 ‘직접’ 책임시공'
    },
    {
      src: './images/cert-hrdk.jpg',
      alt: '한국산업인력공단 국가기술자격 취득사항 확인서 — 성명 조송현, 공조냉동기계산업기사 2016.07.15, 가스기능사 2016.06.24, 공조냉동기계기능사 2015.12.11 (생년월일·주소 비공개 처리)',
      caption: '국가기술자격 취득사항 확인서 — 공조냉동기계산업기사(2016.07.15) · 가스기능사(2016.06.24) · 공조냉동기계기능사(2015.12.11)'
    }
  ];

  /* ------------------------------------------------------------------------
     현장 사진 갤러리 (사진이 있는 시공 사례 전용)
     ------------------------------------------------------------------------ */
  function hasPhotos(post) {
    return !!(post && post.photos && post.photos.length);
  }

  function galleryTemplate(post) {
    var photos = post.photos;
    var first = photos[0];
    var thumbs = photos.map(function (photo, i) {
      var active = i === 0;
      return '' +
        '<button type="button" class="gallery-thumb' + (active ? ' is-active' : '') + '" data-gallery-thumb="' + i + '"' +
          ' aria-label="' + (i + 1) + '번 사진 보기: ' + escapeHtml(photo.alt) + '"' +
          (active ? ' aria-current="true"' : '') + '>' +
          '<img src="' + escapeHtml(photo.src) + '" alt="" loading="lazy" decoding="async">' +
        '</button>';
    }).join('');

    return '' +
      '<div class="gallery" aria-label="현장 사진 갤러리">' +
        '<div class="gallery-stage">' +
          '<button type="button" class="gallery-open" data-gallery-zoom aria-label="현재 사진 크게 보기">' +
            '<img class="gallery-main" data-gallery-main src="' + escapeHtml(first.src) + '" alt="' + escapeHtml(first.alt) + '" decoding="async">' +
            '<span class="gallery-zoom-hint" aria-hidden="true"><svg class="icon"><use href="#i-zoom"/></svg>크게 보기</span>' +
          '</button>' +
          '<button type="button" class="gallery-nav gallery-prev" data-gallery-prev aria-label="이전 사진">' +
            '<svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg>' +
          '</button>' +
          '<button type="button" class="gallery-nav gallery-next" data-gallery-next aria-label="다음 사진">' +
            '<svg class="icon" aria-hidden="true"><use href="#i-arrow-right"/></svg>' +
          '</button>' +
          '<span class="gallery-counter" data-gallery-counter aria-live="polite">1 / ' + photos.length + '</span>' +
        '</div>' +
        '<div class="gallery-thumbs" role="group" aria-label="현장 사진 목록">' + thumbs + '</div>' +
      '</div>';
  }

  /* ------------------------------------------------------------------------
     유틸리티
     ------------------------------------------------------------------------ */
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildHaystack(post) {
    var parts = [
      post.title,
      post.excerpt,
      post.location,
      post.model,
      post.date,
      CATEGORY_LABELS[post.category] || '',
      post.tags.join(' '),
      post.highlights.join(' '),
      post.overview,
      post.closing,
      post.searchText || ''
    ];
    post.sections.forEach(function (section) {
      parts.push(section.title);
      if (section.paragraphs) parts.push(section.paragraphs.join(' '));
      if (section.items) parts.push(section.items.join(' '));
    });
    post.equipment.forEach(function (eq) {
      parts.push(eq.name + ' ' + eq.note);
    });
    parts.push(post.points.join(' '));
    return parts.join(' ').toLowerCase();
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /* ------------------------------------------------------------------------
     DOM 참조
     ------------------------------------------------------------------------ */
  var header = document.getElementById('site-header');
  var nav = document.getElementById('primary-nav');
  var navToggle = document.getElementById('nav-toggle');

  var els = {
    grid: document.getElementById('post-grid'),
    tabs: Array.prototype.slice.call(document.querySelectorAll('.filter-tab')),
    search: document.getElementById('post-search'),
    searchClear: document.getElementById('search-clear'),
    resultInfo: document.getElementById('result-info'),
    empty: document.getElementById('empty-state'),
    reset: document.getElementById('reset-filter'),

    modal: document.getElementById('post-modal'),
    modalPanel: document.querySelector('#post-modal .modal-panel'),
    modalCategory: document.getElementById('modal-category'),
    modalBody: document.getElementById('modal-body'),
    modalClose: document.getElementById('modal-close'),
    modalPrev: document.getElementById('modal-prev'),
    modalNext: document.getElementById('modal-next'),
    modalCount: document.getElementById('modal-count'),

    lightbox: document.getElementById('photo-lightbox'),
    lightboxImg: document.getElementById('lightbox-img'),
    lightboxCaption: document.getElementById('lightbox-caption'),
    lightboxCounter: document.getElementById('lightbox-counter'),
    lightboxClose: document.getElementById('lightbox-close'),
    lightboxPrev: document.getElementById('lightbox-prev'),
    lightboxNext: document.getElementById('lightbox-next'),

    form: document.getElementById('inquiry-form'),
    result: document.getElementById('inquiry-result'),
    region: document.getElementById('f-region'),
    type: document.getElementById('f-type'),
    detail: document.getElementById('f-detail'),
    name: document.getElementById('f-name'),
    phone: document.getElementById('f-phone')
  };

  /* ------------------------------------------------------------------------
     시공 사례 목록 · 필터 · 검색
     ------------------------------------------------------------------------ */
  var state = {
    filter: 'all',
    query: '',
    visible: [],
    modalIndex: -1,
    lastFocus: null,
    photoIndex: 0,
    lightboxOpen: false,
    lightboxTrust: false,
    trustIndex: 0,
    lightboxFocus: null
  };

  /* 탭별 카운트를 POSTS 데이터와 항상 일치시킵니다. */
  function syncFilterCounts() {
    els.tabs.forEach(function (tab) {
      var filter = tab.dataset.filter;
      var count = filter === 'all'
        ? POSTS.length
        : POSTS.filter(function (post) { return post.category === filter; }).length;
      var badge = tab.querySelector('.count');
      if (badge) badge.textContent = String(count);
    });
  }

  function matches(post) {
    if (state.filter !== 'all' && post.category !== state.filter) return false;
    var q = state.query.trim().toLowerCase();
    if (!q) return true;
    if (!post._hay) post._hay = buildHaystack(post);
    return q.split(/\s+/).every(function (token) {
      return post._hay.indexOf(token) !== -1;
    });
  }

  function cardTemplate(post) {
    var tags = post.tags.slice(0, 3).map(function (tag) {
      return '<li>' + escapeHtml(tag) + '</li>';
    }).join('');

    var thumbInner = hasPhotos(post)
      ? '<img class="post-thumb-img" src="' + escapeHtml(post.photos[0].src) + '" alt="' + escapeHtml(post.photos[0].alt) + '" loading="lazy" decoding="async">' +
        (post.photos.length > 1
          ? '<span class="post-photo-count" aria-hidden="true"><svg class="icon"><use href="#i-zoom"/></svg>' + post.photos.length + '장</span>'
          : '')
      : getThumb(post, 'card-' + post.id);

    return '' +
      '<article class="post-card" data-category="' + escapeHtml(post.category) + '">' +
        '<div class="post-thumb' + (hasPhotos(post) ? ' has-photo' : '') + '">' +
          thumbInner +
          '<span class="post-chip">' + escapeHtml(CATEGORY_LABELS[post.category]) + '</span>' +
        '</div>' +
        '<div class="post-body">' +
          '<div class="post-meta">' +
            '<span><svg class="icon" aria-hidden="true"><use href="#i-calendar"/></svg>' + escapeHtml(post.date) + '</span>' +
            '<span><svg class="icon" aria-hidden="true"><use href="#i-pin"/></svg>' + escapeHtml(post.location) + '</span>' +
          '</div>' +
          '<h3 class="post-title">' +
            '<button type="button" class="post-open" data-post-id="' + escapeHtml(post.id) + '">' + escapeHtml(post.title) + '</button>' +
          '</h3>' +
          '<p class="post-excerpt">' + escapeHtml(post.excerpt) + '</p>' +
          '<ul class="post-tags" aria-label="태그">' + tags + '</ul>' +
          '<span class="post-more" aria-hidden="true">시공 상세 보기 <svg class="icon"><use href="#i-arrow-right"/></svg></span>' +
        '</div>' +
      '</article>';
  }

  function buildResultText(count) {
    var query = state.query.trim();
    if (count === 0) {
      return query ? '\u201C' + query + '\u201D 검색 결과가 없습니다.' : '해당 카테고리의 시공 사례가 없습니다.';
    }
    var parts = [];
    if (state.filter !== 'all') parts.push(CATEGORY_LABELS[state.filter]);
    parts.push('총 ' + count + '건의 시공 사례');
    var text = parts.join(' · ');
    if (query) text += ' · \u201C' + query + '\u201D 검색 결과';
    return text;
  }

  function renderPosts() {
    var visible = POSTS.filter(matches);
    state.visible = visible;

    els.grid.innerHTML = visible.map(cardTemplate).join('');
    els.grid.hidden = visible.length === 0;
    els.empty.hidden = visible.length !== 0;
    els.resultInfo.textContent = buildResultText(visible.length);
    els.searchClear.hidden = els.search.value.length === 0;
  }

  function setFilter(filter, focusTab) {
    state.filter = filter;
    els.tabs.forEach(function (tab) {
      var active = tab.dataset.filter === filter;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active) {
        els.grid.setAttribute('aria-labelledby', tab.id);
        if (focusTab) tab.focus();
      }
    });
    renderPosts();
  }

  els.tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      setFilter(tab.dataset.filter, false);
    });
    tab.addEventListener('keydown', function (event) {
      var idx = els.tabs.indexOf(tab);
      var next = null;
      if (event.key === 'ArrowRight') next = (idx + 1) % els.tabs.length;
      else if (event.key === 'ArrowLeft') next = (idx - 1 + els.tabs.length) % els.tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = els.tabs.length - 1;
      if (next !== null) {
        event.preventDefault();
        setFilter(els.tabs[next].dataset.filter, true);
      }
    });
  });

  els.search.addEventListener('input', function () {
    state.query = els.search.value;
    els.searchClear.hidden = els.search.value.length === 0;
    renderPosts();
  });

  els.searchClear.addEventListener('click', function () {
    els.search.value = '';
    state.query = '';
    els.searchClear.hidden = true;
    renderPosts();
    els.search.focus();
  });

  els.reset.addEventListener('click', function () {
    els.search.value = '';
    state.query = '';
    els.searchClear.hidden = true;
    setFilter('all', false);
  });

  els.grid.addEventListener('click', function (event) {
    var trigger = event.target.closest('.post-open');
    if (!trigger) return;
    openModal(trigger.dataset.postId, trigger);
  });

  /* ------------------------------------------------------------------------
     시공 사례 상세 모달
     ------------------------------------------------------------------------ */
  function renderModal(index, photoIndex) {
    var post = state.visible[index];
    if (!post) return;

    closeLightbox(true);
    state.photoIndex = hasPhotos(post) ? clampPhotoIndex(post, photoIndex || 0) : 0;

    var sectionsHtml = post.sections.map(function (section) {
      var body = '';
      if (section.type === 'steps' && section.items) {
        body = '<ol class="detail-steps">' + section.items.map(function (item) {
          return '<li>' + escapeHtml(item) + '</li>';
        }).join('') + '</ol>';
      } else {
        body = (section.paragraphs || []).map(function (paragraph) {
          return '<p>' + escapeHtml(paragraph) + '</p>';
        }).join('');
      }
      return '<section class="detail-block"><h3>' + escapeHtml(section.title) + '</h3>' + body + '</section>';
    }).join('');

    var metaHtml = '' +
      '<li><svg class="icon" aria-hidden="true"><use href="#i-calendar"/></svg>' + escapeHtml(post.date) + '</li>' +
      '<li><svg class="icon" aria-hidden="true"><use href="#i-pin"/></svg>' + escapeHtml(post.location) + '</li>' +
      '<li><svg class="icon" aria-hidden="true"><use href="#i-award"/></svg>' + escapeHtml(post.model) + '</li>';

    var highlightsHtml = post.highlights.map(function (item) {
      return '<li>' + escapeHtml(item) + '</li>';
    }).join('');

    var equipHtml = post.equipment.map(function (eq) {
      return '' +
        '<div class="equip-item">' +
          '<span class="equip-dot"><svg class="icon" aria-hidden="true"><use href="#i-clipboard"/></svg></span>' +
          '<div><strong>' + escapeHtml(eq.name) + '</strong><span>' + escapeHtml(eq.note) + '</span></div>' +
        '</div>';
    }).join('');

    var pointsHtml = post.points.map(function (point) {
      return '<li><svg class="icon" aria-hidden="true"><use href="#i-check"/></svg><span>' + escapeHtml(point) + '</span></li>';
    }).join('');

    var bannerHtml = hasPhotos(post)
      ? galleryTemplate(post)
      : getThumb(post, 'modal-' + post.id);

    els.modalBody.innerHTML = '' +
      '<div class="modal-banner' + (hasPhotos(post) ? ' has-gallery' : '') + '">' + bannerHtml + '</div>' +
      '<div class="modal-content">' +
        '<h2 class="modal-title" id="modal-title">' + escapeHtml(post.title) + '</h2>' +
        '<ul class="modal-meta">' + metaHtml + '</ul>' +
        '<ul class="modal-highlights" aria-label="핵심 포인트">' + highlightsHtml + '</ul>' +
        '<p class="modal-overview">' + escapeHtml(post.overview) + '</p>' +
        sectionsHtml +
        '<section class="detail-block">' +
          '<h3>투입 장비·자재</h3>' +
          '<div class="equip-grid">' + equipHtml + '</div>' +
        '</section>' +
        '<section class="detail-block">' +
          '<h3>현장 포인트</h3>' +
          '<ul class="point-list">' + pointsHtml + '</ul>' +
        '</section>' +
        '<p class="modal-closing">' + escapeHtml(post.closing) + '</p>' +
        '<div class="modal-cta">' +
          '<div><strong>비슷한 현장이신가요?</strong><p>현장 상황을 확인하고 필요한 용량과 견적을 안내해 드립니다.</p></div>' +
          '<a class="btn btn-primary" href="tel:' + PHONE_TEXT + '"><svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg>' + PHONE_TEXT + ' 전화 문의</a>' +
        '</div>' +
      '</div>';

    els.modalCategory.textContent = CATEGORY_LABELS[post.category] || '';
    els.modalCount.textContent = (index + 1) + ' / ' + state.visible.length;

    var prevPost = index > 0 ? state.visible[index - 1] : null;
    var nextPost = index < state.visible.length - 1 ? state.visible[index + 1] : null;
    els.modalPrev.disabled = !prevPost;
    els.modalNext.disabled = !nextPost;
    els.modalPrev.setAttribute('aria-label', prevPost ? '이전 글: ' + prevPost.title : '이전 글이 없습니다');
    els.modalNext.setAttribute('aria-label', nextPost ? '다음 글: ' + nextPost.title : '다음 글이 없습니다');

    els.modalBody.scrollTop = 0;

    if (hasPhotos(post)) updateGallery(post);
  }

  /* ------------------------------------------------------------------------
     모달 내 현장 사진 갤러리 · 전체 화면 확대 보기(라이트박스)
     ------------------------------------------------------------------------ */
  function clampPhotoIndex(post, index) {
    var max = post.photos.length - 1;
    if (index < 0) return 0;
    if (index > max) return max;
    return index;
  }

  function updateGallery(post) {
    var gallery = els.modalBody.querySelector('.gallery');
    if (!gallery || !hasPhotos(post)) return;
    var i = clampPhotoIndex(post, state.photoIndex);
    state.photoIndex = i;
    var photo = post.photos[i];

    var main = gallery.querySelector('[data-gallery-main]');
    if (main) {
      main.src = photo.src;
      main.alt = photo.alt;
    }
    var zoomBtn = gallery.querySelector('[data-gallery-zoom]');
    if (zoomBtn) zoomBtn.setAttribute('aria-label', '현재 사진 크게 보기: ' + photo.alt);
    var counter = gallery.querySelector('[data-gallery-counter]');
    if (counter) counter.textContent = (i + 1) + ' / ' + post.photos.length;

    var thumbs = gallery.querySelectorAll('[data-gallery-thumb]');
    Array.prototype.forEach.call(thumbs, function (btn) {
      var active = Number(btn.dataset.galleryThumb) === i;
      btn.classList.toggle('is-active', active);
      if (active) btn.setAttribute('aria-current', 'true');
      else btn.removeAttribute('aria-current');
    });

    var prev = gallery.querySelector('[data-gallery-prev]');
    var next = gallery.querySelector('[data-gallery-next]');
    if (prev) prev.disabled = i === 0;
    if (next) next.disabled = i === post.photos.length - 1;
  }

  function activeGalleryPhotos() {
    if (state.lightboxTrust) return TRUST_PHOTOS;
    var post = state.visible[state.modalIndex];
    return hasPhotos(post) ? post.photos : null;
  }

  function stepGallery(delta) {
    if (state.lightboxTrust) {
      var tNext = state.trustIndex + delta;
      if (tNext < 0 || tNext >= TRUST_PHOTOS.length) return;
      state.trustIndex = tNext;
      if (state.lightboxOpen) renderLightbox();
      return;
    }
    var post = state.visible[state.modalIndex];
    if (!hasPhotos(post)) return;
    var next = state.photoIndex + delta;
    if (next < 0 || next >= post.photos.length) return;
    state.photoIndex = next;
    updateGallery(post);
    if (state.lightboxOpen) renderLightbox();
  }

  function renderLightbox() {
    var photos = activeGalleryPhotos();
    if (!photos || !photos.length) return;
    var i = state.lightboxTrust ? state.trustIndex : state.photoIndex;
    if (i < 0) i = 0;
    if (i > photos.length - 1) i = photos.length - 1;
    if (state.lightboxTrust) state.trustIndex = i; else state.photoIndex = i;
    var photo = photos[i];

    els.lightboxImg.src = photo.src;
    els.lightboxImg.alt = photo.alt;
    els.lightboxCaption.textContent = photo.caption || photo.alt;
    els.lightboxCounter.textContent = (i + 1) + ' / ' + photos.length;
    els.lightboxPrev.disabled = i === 0;
    els.lightboxNext.disabled = i === photos.length - 1;
  }

  function openLightbox(trigger) {
    var post = state.visible[state.modalIndex];
    if (!hasPhotos(post)) return;
    state.lightboxTrust = false;
    state.lightboxFocus = trigger || document.activeElement;
    renderLightbox();
    els.lightbox.hidden = false;
    void els.lightbox.offsetWidth;
    els.lightbox.classList.add('is-open');
    state.lightboxOpen = true;
    document.body.classList.add('modal-open');
    els.lightboxClose.focus({ preventScroll: true });
  }

  function openTrustLightbox(index, trigger) {
    if (!TRUST_PHOTOS[index]) return;
    state.lightboxTrust = true;
    state.trustIndex = index;
    state.lightboxFocus = trigger || document.activeElement;
    renderLightbox();
    els.lightbox.hidden = false;
    void els.lightbox.offsetWidth;
    els.lightbox.classList.add('is-open');
    state.lightboxOpen = true;
    document.body.classList.add('modal-open');
    els.lightboxClose.focus({ preventScroll: true });
  }

  function closeLightbox(silent) {
    if (!state.lightboxOpen) return;
    state.lightboxOpen = false;
    var wasTrust = state.lightboxTrust;
    state.lightboxTrust = false;
    els.lightbox.classList.remove('is-open');
    els.lightbox.hidden = true;
    var target = state.lightboxFocus;
    state.lightboxFocus = null;
    if (!silent) {
      if (els.modal.hidden) document.body.classList.remove('modal-open');
      if (wasTrust) {
        if (target && typeof target.focus === 'function') target.focus({ preventScroll: true });
      } else if (target && typeof target.focus === 'function' && !els.modal.hidden) {
        target.focus({ preventScroll: true });
      } else if (!els.modal.hidden) {
        els.modalClose.focus({ preventScroll: true });
      }
    }
  }

  function onModalKeydown(event) {
    if (els.modal.hidden) return;

    /* 사진 확대 보기(라이트박스)가 열려 있으면 라이트박스 키 조작을 먼저 처리 */
    if (state.lightboxOpen) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox(false);
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepGallery(-1);
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepGallery(1);
        return;
      }
      if (event.key === 'Tab') {
        var lbFocusables = Array.prototype.slice.call(
          els.lightbox.querySelectorAll('button:not(:disabled)')
        ).filter(function (el) { return el.offsetParent !== null; });
        if (!lbFocusables.length) return;
        var lbFirst = lbFocusables[0];
        var lbLast = lbFocusables[lbFocusables.length - 1];
        if (!els.lightbox.contains(document.activeElement)) {
          event.preventDefault();
          lbFirst.focus();
          return;
        }
        if (event.shiftKey && document.activeElement === lbFirst) {
          event.preventDefault();
          lbLast.focus();
        } else if (!event.shiftKey && document.activeElement === lbLast) {
          event.preventDefault();
          lbFirst.focus();
        }
      }
      return;
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      closeModal();
      return;
    }
    if (event.key === 'ArrowLeft') {
      stepModal(-1);
      return;
    }
    if (event.key === 'ArrowRight') {
      stepModal(1);
      return;
    }
    if (event.key === 'Tab') {
      var focusables = Array.prototype.slice.call(
        els.modal.querySelectorAll('button:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) {
        return el.offsetParent !== null;
      });
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];

      if (!els.modal.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
        return;
      }
      if (event.shiftKey) {
        if (document.activeElement === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  function openModal(id, trigger, photoIndex) {
    var index = state.visible.findIndex(function (post) { return post.id === id; });
    if (index < 0) {
      /* 현재 필터·검색에 가려져 있으면 전체 목록으로 되돌린 뒤 엽니다. */
      els.search.value = '';
      state.query = '';
      els.searchClear.hidden = true;
      setFilter('all', false);
      index = state.visible.findIndex(function (post) { return post.id === id; });
      if (index < 0) return;
    }

    state.lastFocus = trigger || document.activeElement;
    state.modalIndex = index;
    renderModal(index, photoIndex);

    els.modal.hidden = false;
    document.body.classList.add('modal-open');
    /* transition이 적용되도록 한 프레임 뒤에 is-open 추가 */
    void els.modal.offsetWidth;
    els.modal.classList.add('is-open');
    document.addEventListener('keydown', onModalKeydown);

    els.modalClose.focus({ preventScroll: true });
  }

  function closeModal() {
    if (els.modal.hidden) return;

    closeLightbox(true);
    els.modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
    document.removeEventListener('keydown', onModalKeydown);

    window.setTimeout(function () {
      if (!els.modal.classList.contains('is-open')) els.modal.hidden = true;
    }, prefersReducedMotion() ? 0 : 220);

    if (state.lastFocus && typeof state.lastFocus.focus === 'function') {
      state.lastFocus.focus({ preventScroll: true });
    }
    state.modalIndex = -1;
    state.lastFocus = null;
  }

  function stepModal(delta) {
    if (state.modalIndex < 0) return;
    var next = state.modalIndex + delta;
    if (next < 0 || next >= state.visible.length) return;
    state.modalIndex = next;
    renderModal(next);
  }

  els.modalBody.addEventListener('click', function (event) {
    var post = state.visible[state.modalIndex];
    if (!hasPhotos(post)) return;

    if (event.target.closest('[data-gallery-prev]')) {
      stepGallery(-1);
      return;
    }
    if (event.target.closest('[data-gallery-next]')) {
      stepGallery(1);
      return;
    }
    var thumb = event.target.closest('[data-gallery-thumb]');
    if (thumb) {
      state.photoIndex = clampPhotoIndex(post, Number(thumb.dataset.galleryThumb));
      updateGallery(post);
      return;
    }
    if (event.target.closest('[data-gallery-zoom]')) {
      openLightbox(event.target.closest('[data-gallery-zoom]'));
    }
  });

  /* 갤러리 스와이프(모바일 좌우 넘기기) */
  function bindSwipe(el, onSwipe) {
    var startX = 0;
    var startY = 0;
    var tracking = false;
    el.addEventListener('touchstart', function (event) {
      if (event.touches.length !== 1) return;
      startX = event.touches[0].clientX;
      startY = event.touches[0].clientY;
      tracking = true;
    }, { passive: true });
    el.addEventListener('touchend', function (event) {
      if (!tracking) return;
      tracking = false;
      var touch = event.changedTouches[0];
      var dx = touch.clientX - startX;
      var dy = touch.clientY - startY;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        onSwipe(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }
  bindSwipe(els.lightbox, function (delta) { stepGallery(delta); });
  var swipeStart = null;
  els.modalBody.addEventListener('touchstart', function (event) {
    if (event.touches.length === 1 && event.target.closest('.gallery-stage')) {
      swipeStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }
  }, { passive: true });
  els.modalBody.addEventListener('touchend', function (event) {
    if (!swipeStart) return;
    var touch = event.changedTouches[0];
    var dx = touch.clientX - swipeStart.x;
    var dy = touch.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.4) stepGallery(dx < 0 ? 1 : -1);
  }, { passive: true });

  els.lightboxClose.addEventListener('click', function () { closeLightbox(false); });
  els.lightboxPrev.addEventListener('click', function () { stepGallery(-1); });
  els.lightboxNext.addEventListener('click', function () { stepGallery(1); });
  els.lightbox.addEventListener('click', function (event) {
    var target = event.target;
    if (target.hasAttribute && target.hasAttribute('data-lightbox-close')) closeLightbox(false);
  });

  /* 홈페이지 대표 현장 포토(쇼케이스) 클릭 → 해당 사례 모달을 해당 사진부터 열기 */
  Array.prototype.forEach.call(document.querySelectorAll('[data-gallery-post]'), function (el) {
    el.addEventListener('click', function () {
      openModal(el.dataset.galleryPost, el, Number(el.dataset.galleryIndex || 0));
    });
  });

  /* 회사소개 직접 시공·자격 증빙 카드 클릭 → 라이트박스로 크게 보기 */
  Array.prototype.forEach.call(document.querySelectorAll('[data-trust-index]'), function (el) {
    el.addEventListener('click', function () {
      openTrustLightbox(Number(el.dataset.trustIndex), el);
    });
  });

  /* 모달 밖(회사소개 섹션)에서 연 라이트박스의 키보드 조작 */
  document.addEventListener('keydown', function (event) {
    if (!state.lightboxOpen || !state.lightboxTrust) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeLightbox(false);
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      stepGallery(-1);
      return;
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      stepGallery(1);
      return;
    }
    if (event.key === 'Tab') {
      var lbFocusables = Array.prototype.slice.call(
        els.lightbox.querySelectorAll('button:not(:disabled)')
      ).filter(function (el) { return el.offsetParent !== null; });
      if (!lbFocusables.length) return;
      var lbFirst = lbFocusables[0];
      var lbLast = lbFocusables[lbFocusables.length - 1];
      if (!els.lightbox.contains(document.activeElement)) {
        event.preventDefault();
        lbFirst.focus();
        return;
      }
      if (event.shiftKey && document.activeElement === lbFirst) {
        event.preventDefault();
        lbLast.focus();
      } else if (!event.shiftKey && document.activeElement === lbLast) {
        event.preventDefault();
        lbFirst.focus();
      }
    }
  });

  els.modalClose.addEventListener('click', closeModal);
  els.modalPrev.addEventListener('click', function () { stepModal(-1); });
  els.modalNext.addEventListener('click', function () { stepModal(1); });
  els.modal.addEventListener('click', function (event) {
    if (event.target && event.target.hasAttribute('data-close-modal')) closeModal();
  });

  /* ------------------------------------------------------------------------
     헤더 · 모바일 메뉴 · 스크롤 상태
     ------------------------------------------------------------------------ */
  function setNavOpen(open) {
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  }

  navToggle.addEventListener('click', function () {
    setNavOpen(!nav.classList.contains('is-open'));
  });

  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) setNavOpen(false);
  });

  document.addEventListener('click', function (event) {
    if (!nav.classList.contains('is-open')) return;
    if (!header.contains(event.target)) setNavOpen(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setNavOpen(false);
      navToggle.focus();
    }
  });

  function updateHeaderState() {
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  /* 스크롤 위치에 따른 내비게이션 활성 표시 */
  var navLinks = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
  var observedSections = navLinks.map(function (link) {
    return document.querySelector(link.getAttribute('href'));
  }).filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    observedSections.forEach(function (section) { spy.observe(section); });
  }

  /* ------------------------------------------------------------------------
     견적 문의 폼: 서버 전송 없이 내용을 정리해 전화/문자로 보내도록 안내
     ------------------------------------------------------------------------ */
  function setFieldError(fieldId, errorId, show) {
    var field = document.getElementById(fieldId);
    var error = document.getElementById(errorId);
    if (!field || !error) return;
    field.classList.toggle('has-error', show);
    error.hidden = !show;
    var control = field.querySelector('input, select, textarea');
    if (control) control.setAttribute('aria-invalid', show ? 'true' : 'false');
  }

  var fieldPairs = [
    { control: els.region, fieldId: 'field-region', errorId: 'err-region' },
    { control: els.type, fieldId: 'field-type', errorId: 'err-type' },
    { control: els.detail, fieldId: 'field-detail', errorId: 'err-detail' },
    { control: els.phone, fieldId: 'field-phone', errorId: 'err-phone' }
  ];

  fieldPairs.forEach(function (pair) {
    var clearError = function () {
      if (document.getElementById(pair.fieldId).classList.contains('has-error')) {
        setFieldError(pair.fieldId, pair.errorId, false);
      }
    };
    pair.control.addEventListener('input', clearError);
    pair.control.addEventListener('change', clearError);
  });

  function buildMessage(data) {
    var lines = [
      '[대한공조냉동 견적 문의]',
      '현장 지역: ' + data.region,
      '문의 유형: ' + data.type,
      '필요 품목·증상: ' + data.detail
    ];
    if (data.name) lines.push('성함/상호: ' + data.name);
    lines.push('연락처: ' + data.phone);
    return lines.join('\n');
  }

  function copyText(text, statusEl) {
    var finish = function (ok) {
      statusEl.textContent = ok
        ? '문의 내용이 클립보드에 복사되었습니다. 문자 앱에 붙여넣어 보내주세요.'
        : '복사에 실패했습니다. 화면의 내용을 길게 눌러 복사해 주세요.';
      window.setTimeout(function () {
        statusEl.textContent = '';
      }, 6000);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { finish(true); }, function () { legacyCopy(); });
    } else {
      legacyCopy();
    }

    function legacyCopy() {
      var ok = false;
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.left = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch (err) {
        ok = false;
      }
      finish(ok);
    }
  }

  function showResult(data) {
    var message = buildMessage(data);
    var smsHref = 'sms:' + SMS_NUMBER + '?body=' + encodeURIComponent(message);
    var result = els.result;
    result.replaceChildren();

    var icon = document.createElement('div');
    icon.className = 'result-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = '<svg class="icon"><use href="#i-check"/></svg>';

    var title = document.createElement('h3');
    title.textContent = '문의 내용이 정리되었습니다';

    var lead = document.createElement('p');
    lead.className = 'result-lead';
    lead.innerHTML = '아래 내용으로 <strong>010-8688-8616</strong>에 바로 전화하시거나 문자로 보내실 수 있습니다.<br>' +
      '이 홈페이지는 정적 페이지라 <strong>입력하신 내용이 자동으로 전송되지는 않았습니다.</strong>';

    var list = document.createElement('dl');
    list.className = 'result-list';
    [
      ['현장 지역', data.region],
      ['문의 유형', data.type],
      ['필요 품목·증상', data.detail],
      ['성함/상호', data.name || '미입력'],
      ['연락처', data.phone]
    ].forEach(function (row) {
      var wrap = document.createElement('div');
      var dt = document.createElement('dt');
      dt.textContent = row[0];
      var dd = document.createElement('dd');
      dd.textContent = row[1];
      wrap.appendChild(dt);
      wrap.appendChild(dd);
      list.appendChild(wrap);
    });

    var actions = document.createElement('div');
    actions.className = 'result-actions';

    var callLink = document.createElement('a');
    callLink.className = 'btn btn-primary btn-lg';
    callLink.href = 'tel:' + PHONE_TEXT;
    callLink.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg>' + PHONE_TEXT + ' 전화 연결';

    var smsLink = document.createElement('a');
    smsLink.className = 'btn btn-outline btn-lg';
    smsLink.href = smsHref;
    smsLink.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-message"/></svg>문자 앱으로 문의 내용 보내기';

    var rowButtons = document.createElement('div');
    rowButtons.className = 'result-actions-row';

    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn btn-ghost';
    copyBtn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-copy"/></svg>내용 복사';

    var editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'btn btn-ghost';
    editBtn.innerHTML = '<svg class="icon" aria-hidden="true"><use href="#i-arrow-left"/></svg>다시 작성';

    rowButtons.appendChild(copyBtn);
    rowButtons.appendChild(editBtn);
    actions.appendChild(callLink);
    actions.appendChild(smsLink);
    actions.appendChild(rowButtons);

    var hint = document.createElement('p');
    hint.className = 'result-hint';
    hint.textContent = "PC에서는 문자 앱이 열리지 않을 수 있습니다. 그럴 때는 '내용 복사'를 눌러 010-8688-8616으로 문자를 보내주세요.";

    var status = document.createElement('p');
    status.className = 'copy-status';
    status.setAttribute('role', 'status');

    result.appendChild(icon);
    result.appendChild(title);
    result.appendChild(lead);
    result.appendChild(list);
    result.appendChild(actions);
    result.appendChild(hint);
    result.appendChild(status);

    els.form.hidden = true;
    result.hidden = false;
    result.focus({ preventScroll: true });
    result.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });

    copyBtn.addEventListener('click', function () { copyText(message, status); });
    editBtn.addEventListener('click', function () {
      result.hidden = true;
      els.form.hidden = false;
      els.region.focus();
    });
  }

  els.form.addEventListener('submit', function (event) {
    event.preventDefault();

    var data = {
      region: els.region.value.trim(),
      type: els.type.value,
      detail: els.detail.value.trim(),
      name: els.name.value.trim(),
      phone: els.phone.value.trim()
    };
    var digits = data.phone.replace(/\D/g, '');

    var errors = {
      region: data.region.length === 0,
      type: data.type.length === 0,
      detail: data.detail.length === 0,
      phone: !/^0\d{8,10}$/.test(digits) || digits.length < 9
    };

    setFieldError('field-region', 'err-region', errors.region);
    setFieldError('field-type', 'err-type', errors.type);
    setFieldError('field-detail', 'err-detail', errors.detail);
    setFieldError('field-phone', 'err-phone', errors.phone);

    var firstInvalid = null;
    if (errors.region) firstInvalid = els.region;
    else if (errors.type) firstInvalid = els.type;
    else if (errors.detail) firstInvalid = els.detail;
    else if (errors.phone) firstInvalid = els.phone;

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    showResult(data);
  });

  /* ------------------------------------------------------------------------
     초기 렌더링
     ------------------------------------------------------------------------ */
  syncFilterCounts();
  renderPosts();
})();
