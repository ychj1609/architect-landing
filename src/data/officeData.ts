/**
 * 사무소 문구, 전문 분야, 자가진단 질문·결과 문장
 *
 * 화면 글자는 이 파일만 고치면 됩니다. id 값은 진단 로직이 사용하므로 바꾸지 마세요.
 * label, checkpoint, title, hint 같은 문장은 자유롭게 수정하거나, 선택지 블록을 추가해도 됩니다.
 *
 * 카카오톡 링크 미리보기는 페이지를 실행하기 전의 HTML을 읽습니다.
 * 사무소명·한 줄 소개를 바꾸면 index.html 의 title, description, og 태그도 같이 고쳐 주세요.
 */

export const office = {
  name: '윤선건축사사무소',
  architectName: '윤정선',
  architectRole: '대표 건축사',
  phoneDisplay: '031-946-1695',
  regionSummary: '서울 전 지역 · 경기 북부(고양/일산, 파주, 의정부, 양주 등)',
}

export const architectLine = `${office.architectRole} ${office.architectName}`

export const legalNotice =
  '본 자가진단 결과는 기초 상담용이며, 정확한 합법화 여부는 현장 실측 및 건축물대장·법규 검토 후 안내해 드립니다.'

export const shareMeta = {
  title: 'OO건축사사무소',
  description:
    '서울·경기 북부 위반건축물 양성화, 용도변경 인허가, 공사·해체감리. 대표 건축사 직접 상담.',
}

export const header = {
  callLabel: '전화 상담',
  diagnosisLabel: '1분 자가진단',
  skipLabel: '1분 자가진단으로 이동',
  navLabel: '주요 이동',
}

export const hero = {
  badge: '서울 · 경기 북부(일산·파주·의정부 등) 현장 중심 실무',
  title:
    '30년 경력의 정통 건축사가 건축설계 공사·해체감리부터 위반건축물 양성화까지 직접 검토합니다.',
  subtitle:
    '복잡한 행정 절차와 건축법 검토, 현장 경험이 풍부한 베테랑 건축사와 상의하세요. 1:1 맞춤 상담을 지원합니다.',
  primaryCta: '위반건축물 1분 자가진단 시작하기',
  secondaryCta: '대표 건축사 직통 전화 연결',
  highlights: [
    '대표 건축사가 직접 검토합니다',
    '실측, 도면, 구청·시청 협의까지 가능합니다',
  ],
}

export type Specialty = {
  id: string
  title: string
  badge?: string
  badgeTone?: 'gold' | 'navy'
  points: string[]
}

export const specialtiesSection = {
  id: 'specialties',
  eyebrow: '업무 범위',
  title: '핵심 전문 분야',
  description:
    '위반 건축물 정리부터 인허가, 감리, 유지관리 점검까지 대표 건축사가 직접 검토합니다.',
}

export const specialties: Specialty[] = [
  {
    id: 'legalization',
    title: '위반(불법)건축물 양성화 · 추인 허가',
    badge: '핵심상담',
    badgeTone: 'gold',
    points: [
      '무단 증축, 베란다·테라스 확장, 무단 용도변경 현황 검토',
      '이행강제금 대응 및 합법화(추인) 가능 여부 정밀 진단',
      '대관(구청·시청) 사전 협의부터 현장 실측, 도면 작성까지 일괄 진행',
    ],
  },
  {
    id: 'permit',
    title: '건축 설계 · 용도변경 · 대수선 인허가',
    points: [
      '근린생활시설, 다가구·다세대, 상가주택 건축 설계',
      '매매·임대차 전 필수인 건축물 용도변경 및 표시변경 인허가',
    ],
  },
  {
    id: 'supervision',
    title: '공사감리 · 건축물 해체감리',
    badge: '공신력',
    badgeTone: 'navy',
    points: [
      '건축법 및 건축물관리법에 따른 전문 공사감리 및 해체공사 감리 수행',
      '공공·지자체 지정 감리 수행 경험을 바탕으로 한 철저한 안전·품질 감독',
    ],
  },
  {
    id: 'maintenance',
    title: '건축물 유지관리 점검 · 기술 자문(감사)',
    points: [
      '노후 및 정기점검 대상 건축물 유지관리 점검 및 컨설팅',
      '건축 행정·법규 적법성 검토 및 관련 기술 자문',
    ],
  },
]

export type DiagnosisOption = {
  id: string
  label: string
  checkpoint: string
}

export type StepId = 'location' | 'buildingUse' | 'issues' | 'scale' | 'violationPeriod'

export type DiagnosisStep = {
  id: StepId
  stepLabel: string
  title: string
  hint: string
  resultTitle: string
  multiple: boolean
  options: DiagnosisOption[]
}

export const diagnosisSection = {
  id: 'diagnosis',
  eyebrow: '1분 자가진단',
  title: '위반건축물 1분 자가진단 & 상담 예약',
    description:
    '소재지, 용도, 해당 사항과 면적·시점을 고르면 상담 전에 볼 점과 준비 서류를 안내합니다. 고르신 내용은 상담 신청에 자동으로 들어갑니다.',
  incompletePrefix: '결과를 보려면 다음 항목을 선택해 주세요: ',
  missingSingleHint: '※ 항목을 1개 선택해 주세요.',
  missingMultipleHint: '※ 해당 사항을 1개 이상 선택해 주세요.',
  resultButton: '진단 결과 및 체크포인트 확인하기',
  result: {
    title: '진단 결과 및 체크포인트',
    lead: '선택하신 지역·용도·유형을 기준으로, 상담 전에 먼저 확인할 내용입니다.',
    printLabel: '결과지 인쇄하기',
    preparedAtLabel: '안내 시점',
    multiIssueNote: '함께 고르신 항목은 우선순위를 정해 같은 상담에서 이어서 검토합니다.',
    documentsTitle: '기본 준비 서류',
    documents: [
      '건축물대장 표제부',
      '건축물대장 전유부 (다세대·집합건물인 경우)',
      '위반 부위가 보이는 현황 사진',
    ],
    documentsNote:
      '서류가 아직 없어도 상담은 가능합니다. 건축물대장과 현황 사진이 있으면 검토가 빨라집니다.',
  },
}

export const diagnosisSteps: DiagnosisStep[] = [
  {
    id: 'location',
    stepLabel: 'Step 1',
    title: '소재지 선택',
    hint: '건물이 있는 지역을 하나 선택해 주세요.',
    resultTitle: '소재지에서 먼저 볼 점',
    multiple: false,
    options: [
      {
        id: 'seoul',
        label: '서울권',
        checkpoint:
          '서울은 자치구 건축과마다 사전협의 서류와 이행강제금 기준이 다릅니다. 해당 구청의 위반 접수 이력과 건축물대장의 면적을 먼저 대조합니다.',
      },
      {
        id: 'goyang',
        label: '고양·일산',
        checkpoint:
          '고양·일산은 시 건축 부서 기준과 지구단위계획 저촉 여부를 함께 봅니다. 증축·용도 차이는 현장 실측 전에 건축물대장과 맞춰 봅니다.',
      },
      {
        id: 'paju',
        label: '파주',
        checkpoint:
          '파주는 소재지가 도시지역인지에 따라 적용 법령이 달라질 수 있습니다. 용도지역을 확인한 뒤 양성화와 인허가 중 가능한 경로를 나눕니다.',
      },
      // {
      //   id: 'uijeongbu',
      //   label: '의정부',
      //   checkpoint:
      //     '의정부는 시 건축과 협의와 기존 시정 이력을 기준으로 추인 범위를 검토합니다. 통보 문서가 있으면 상담 때 함께 보시면 정확합니다.',
      // },
      {
        id: 'north',
        label: '기타 경기북부',
        checkpoint:
          '경기 북부의 다른 시·군은 조례와 용도지역 확인이 우선입니다. 활동 권역이면 현장에 나가 현황을 직접 보겠습니다.',
      },
    ],
  },
  {
    id: 'buildingUse',
    stepLabel: 'Step 2',
    title: '건물 주용도 선택',
    hint: '건물의 주된 용도를 하나 선택해 주세요.',
    resultTitle: '용도에서 먼저 볼 점',
    multiple: false,
    options: [
      {
        id: 'detached',
        label: '단독·다가구주택',
        checkpoint:
          '단독·다가구는 실제 가구 수, 주차장, 피난 계단이 위반과 대수선 판단의 기준이 됩니다. 대장의 가구 수와 현재 쓰는 현황을 비교합니다.',
      },
      {
        id: 'multi',
        label: '다세대·빌라',
        checkpoint:
          '다세대·빌라는 전유 부분과 공용 부분 중 어디가 위반인지에 따라 동의와 신청 주체가 달라집니다. 표제부와 전유부를 나눠 검토합니다.',
      },
      {
        id: 'commercial',
        label: '상가·근린생활시설',
        checkpoint:
          '상가·근린생활시설은 영업 중인 용도와 대장 용도가 다른 경우가 많습니다. 매매·임대차 전이라면 용도변경 또는 표시변경이 필요한지 먼저 가립니다.',
      },
      {
        id: 'other',
        label: '창고·공장·기타',
        checkpoint:
          '창고·공장 등은 그 용도지역에서 허용되는 용도와 증축 한도가 먼저입니다. 용도가 애매하면 실제 사용 형태를 사진으로 정리한 뒤 법규를 적용합니다.',
      },
    ],
  },
  {
    id: 'issues',
    stepLabel: 'Step 3',
    title: '해당 사항',
    hint: '해당하는 항목을 모두 선택해 주세요.',
    resultTitle: '해당 사항에서 먼저 볼 점',
    multiple: true,
    options: [
      {
        id: 'extension',
        label: '무단 증축·옥탑·베란다',
        checkpoint:
          '무단 증축·옥탑·베란다는 초과 면적, 구조 안전, 일조와 높이제한 저촉을 함께 봅니다. 철거 없이 추인이 가능한지, 일부만 가능한지를 나눕니다.',
      },
      {
        id: 'use-change',
        label: '무단 용도변경',
        checkpoint:
          '무단 용도변경은 지금 쓰는 용도가 그 지역에서 허용되는지를 먼저 확인합니다. 허용되면 신고와 허가 중 어떤 절차인지, 어렵다면 원상복구 범위를 안내합니다.',
      },
      {
        id: 'alteration',
        label: '대수선·가구수 증가',
        checkpoint:
          '벽체 철거, 계단 변경, 가구 수 증가는 대수선이나 용도변경에 해당할 수 있습니다. 허가 대상인지 신고 대상인지에 따라 도면 범위가 달라집니다.',
      },
      {
        id: 'demolition',
        label: '해체·철거 감리 문의',
        checkpoint:
          '해체·철거는 건축물관리법상 해체감리 대상인지 먼저 확인합니다. 대상이면 감리자 지정, 해체 계획, 현장 안전 순서로 진행합니다.',
      },
      {
        id: 'unsure',
        label: '기타·잘 모르겠음',
        checkpoint:
          '항목이 분명하지 않아도 됩니다. 건축물대장과 현장 사진을 기준으로 위반에 해당하는 부분부터 함께 정리합니다.',
      },
    ],
  },
  {
    id: 'scale',
    stepLabel: 'Step 4',
    title: '대략적인 면적',
    hint: '위반 부위의 대략적인 면적을 하나 선택해 주세요. 모르시면 확인 필요를 고르시면 됩니다.',
    resultTitle: '면적에 대한 참고',
    multiple: false,
    options: [
      {
        id: 'under-10',
        label: '10평 미만',
        checkpoint:
          '면적이 작아도 건폐율·용적률 초과 여부가 중요합니다. 평수보다 건축물대장 면적과의 차이를 봅니다.',
      },
      {
        id: 'mid',
        label: '10~30평',
        checkpoint:
          '이 면적은 현장 실측과 도면이 상담의 중심입니다. 어느 층, 어느 면인지 알려 주시면 검토가 빨라집니다.',
      },
      {
        id: 'over-30',
        label: '30평 이상',
        checkpoint:
          '면적이 크면 구조, 피난, 주차까지 함께 볼 수 있습니다. 한 번에 모두 합법화하기보다 가능한 범위부터 나누는 경우가 많습니다.',
      },
      {
        id: 'unknown',
        label: '확인 필요',
        checkpoint:
          '면적을 모르셔도 상담할 수 있습니다. 건축물대장과 현장 사진으로 초과 면적 범위를 좁힙니다.',
      },
    ],
  },
  {
    id: 'violationPeriod',
    stepLabel: 'Step 5',
    title: '위반이 이루어진 대략적인 시점',
    hint: '구청에 적발된 날이 아니라, 증축·용도변경 등이 실제로 이루어진 때를 기준으로 하나 선택해 주세요.',
    resultTitle: '위반 시점에 대한 참고',
    multiple: false,
    options: [
      {
        id: 'within-1-year',
        label: '1년 이내',
        checkpoint:
          '최근 1년 안의 증축·용도변경은 현재 법령과 조례를 기준으로 봅니다. 구청 적발일보다 실제 공사·사용 시작 시점이 중요하므로, 기억나는 계절이나 공사 업체가 있으면 상담 때 알려 주세요.',
      },
      {
        id: 'years-1-to-5',
        label: '1~5년 전',
        checkpoint:
          '1~5년 전 공사는 당시 법령과 지금 법령을 구분해 봅니다. 구청 적발일은 참고만 하고, 증축·용도변경이 실제로 끝난 시점을 기준으로 추인 가능 범위를 검토합니다.',
      },
      {
        id: 'over-5-years',
        label: '5년 이상 전',
        checkpoint:
          '5년 이상 지난 위반은 공사 당시 기준과 현재 기준이 다를 수 있습니다. 적발 문서의 날짜와 실제 공사 시점을 따로 대조하고, 오래된 부분부터 현황을 나눕니다.',
      },
      {
        id: 'period-unknown',
        label: '모름 / 확인 필요',
        checkpoint:
          '시점을 모르셔도 상담은 가능합니다. 건축물대장의 변경 이력과 현장 마감, 사진으로 대략적인 시기를 좁히고, 구청 적발일과 실제 공사 시점은 구분해 안내합니다.',
      },
    ],
  },
]

/** 결과 카드의 세 가지 검토 포인트로 쓰는 단계. 면적과 위반 시점은 참고 문구로 따로 보여 줍니다. */
export const summaryStepIds = ['location', 'buildingUse', 'issues'] as const satisfies readonly StepId[]

export const noteStepIds = ['scale', 'violationPeriod'] as const satisfies readonly StepId[]

export const consultationForm = {
  title: '이 내용으로 상담 신청',
  description: '위에서 고르신 진단 항목이 상담 내용에 함께 전달됩니다.',
  nameLabel: '의뢰인 성함',
  namePlaceholder: '성함을 입력해 주세요',
  phoneLabel: '연락처',
  phonePlaceholder: '010-0000-0000',
  memoLabel: '추가 메모',
  memoPlaceholder: '주소 동·호, 구청 통보 여부, 기타 궁금한 내용을 자유롭게 적어 주세요. 없으시면 비워 두셔도 됩니다.',
  summaryTitle: '상담에 포함되는 진단 내용',
  submitLabel: '건축사에게 진단 내역 보내고 상담 신청하기',
  submittingLabel: '보내는 중입니다',
  requiredHint: '성함과 연락처를 입력해 주세요.',
  phoneInvalid: '연락처는 숫자와 하이픈으로 입력해 주세요.',
}

export const consultationSuccess = {
  sentTitle: '상담 신청을 보냈습니다',
  sentBody:
    '대표 건축사가 진단 내역을 확인한 뒤 연락드립니다. 급하시면 전화로 바로 연결하셔도 됩니다. 같은 내용을 카카오톡이나 문자로도 보내 두실 수 있습니다.',
  localTitle: '상담 내용을 정리했습니다',
  localBody:
    '지금은 온라인 접수 주소가 연결되어 있지 않아 서버로는 보내지 않았습니다. 아래 버튼을 눌러 카카오톡이나 문자로 보내 주세요.',
  failedTitle: '화면에는 상담 내용을 정리해 두었습니다',
  failedBody:
    '전송 중 연결이 되지 않았습니다. 아래 버튼을 눌러 카카오톡이나 문자로 보내 주시면 같은 내용으로 상담을 이어갑니다.',
  copyLabel: '카톡/문자용 상담 내용 복사하기',
  copiedLabel: '복사했습니다. 카카오톡이나 문자 입력창에 붙여 넣으세요.',
  copyFailed: '자동 복사가 되지 않았습니다. 아래 글을 길게 눌러 전체를 선택한 뒤 복사해 주세요.',
  copyHint: '카카오톡이나 문자 앱을 연 다음, 대화 입력창에 붙여 넣으면 됩니다.',
  previewLabel: '보낼 내용',
  callLabel: '대표 건축사에게 전화하기',
  editLabel: '내용을 고쳐서 다시 신청하기',
}

export const messageTemplate = {
  heading: '[{officeName} 상담 신청]',
  architect: '담당: {architectLine}',
  officePhone: '사무소 전화: {phone}',
  clientHeading: '[의뢰인]',
  diagnosisHeading: '[1분 자가진단]',
  memoHeading: '[추가 메모]',
  emptyMemo: '(없음)',
  sentAt: '정리 시각: {sentAt}',
  fieldLine: '{label}: {value}',
  bullet: '- ',
  valueSeparator: ', ',
}

export const submissionKeys = {
  office: '사무소',
  architect: '담당 건축사',
  officePhone: '사무소 전화',
  source: '접수 경로',
  sourceValue: '원페이지 자가진단',
  submittedAt: '접수 시각',
  message: '상담 내용 전문',
}

export const footer = {
  regionLabel: '주요 수행 지역',
}
