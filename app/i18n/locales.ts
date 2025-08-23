export interface Locale {
  code: string;
  name: string;
  flag: string; // 旗帜emoji或图标
}

export interface Translations {
  common: {
    siteName: string;
    subtitle: string;
  };
  home: {
    mainTitle: string;
    subtitle: string;
    drawSignButton: string;
    stepsTitle: string;
    stepsDescription: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    feature1Title: string;
    feature1Description: string;
    feature2Title: string;
    feature2Description: string;
    feature3Title: string;
    feature3Description: string;
  };
  header: {
    siteName: string;
    fortuneTelling: string;
    signCollection: string;
    aboutUs: string;
  };
  draw: {
    signNumber: string;
    needConfirmation: string;
    throwCups: string;
    retryThrow: string;
    viewResult: string;
    holyCupMessage: string;
    negativeCupMessage: string;
    cupExplanation1: string;
    cupExplanation2: string;
  };
  result: {
    signTitle: string;
    signPoem: string;
    interpretation: string;
    detailedAnalysis: string;
    background: string;
    backToHome: string;
  };
  footer: {
    siteName: string;
    blessing: string;
    copyright: string;
    tradition: string;
    guidance: string;
    respect: string;
  };
  meta: {
    homeTitle: string;
    homeDescription: string;
    homeKeywords: string;
    aboutTitle: string;
    aboutDescription: string;
    aboutKeywords: string;
    blogTitle: string;
    blogDescription: string;
    blogKeywords: string;
  };
  ui: {
    siteName: string;
    openMenu: string;
    switchToChinese: string;
    switchToJapanese: string;
  };
  divine: {
    title: string;
    subtitle: string;
    throwButton: string;
    praying: string;
    explanation: string;
  };
  index: {
    title: string;
    subtitle: string;
    drawTitle: string;
    drawSubtitle: string;
    startDraw: string;
    stepsTitle: string;
    stepsIntro: string;
    stepOne: string;
    stepTwo: string;
    stepThree: string;
    reportData: string;
    fullName: string;
    gender: string;
    age: string;
    question: string;
    finalStep: string;
    requirementsTitle: string;
    req1: string;
    req2: string;
    req3: string;
    req4: string;
  };
}

export const locales: Locale[] = [
  { code: 'zh', name: '简体中文', flag: '🇨🇳' },
  { code: 'tr', name: '繁體中文', flag: '🇭🇰' },
  { code: 'jp', name: '日本語', flag: '🇯🇵' }
];

export const translations: Record<string, Translations> = {
  zh: {
    common: {
      siteName: '黄大仙灵签',
      subtitle: '承蒙黄大仙师恩准，传承古法，指引迷津'
    },
    home: {
      mainTitle: '黄大仙灵签',
      subtitle: '承蒙黄大仙师恩准，传承古法，指引迷津',
      drawSignButton: '虔诚求签',
      stepsTitle: '求签步骤',
      stepsDescription: '求签前先合手，默念「大仙大仙，指点迷津」并说出求签内容：',
      step1: '中文全名',
      step2: '信男（女）',
      step3: '虚龄岁数',
      step4: '禀报求问之事',
      feature1Title: '灵签典籍',
      feature1Description: '百年传承，古法今用',
      feature2Title: '神明指引',
      feature2Description: '诚心求问，明灯指路',
      feature3Title: '详解解签',
      feature3Description: '专业解析，趋吉避凶'
    },
    header: {
      siteName: '黄大仙灵签',
      fortuneTelling: '求签问事',
      signCollection: '灵签典籍',
      aboutUs: '关于本殿'
    },
    draw: {
      signNumber: '第 {number} 签',
      needConfirmation: '仙签已定，是否需要投掷圣杯确认？',
      throwCups: '投掷圣杯',
      retryThrow: '重新投掷圣杯',
      viewResult: '立即解签',
      holyCupMessage: '恭喜！得到圣杯，可查看解签',
      negativeCupMessage: '未得圣杯，请重新求签'
    },
    result: {
      signTitle: '第{number}签',
      signPoem: '签诗',
      interpretation: '解曰',
      detailedAnalysis: '仙机',
      background: '典故',
      backToHome: '返回首页'
    },
    footer: {
      siteName: '黄大仙灵签殿堂',
      blessing: '承蒙黄大仙师恩准',
      copyright: '版权所有',
      tradition: '传承古法',
      guidance: '指引迷津',
      respect: '虔诚求签 • 谨慎参考'
    }
  },
  tr: {
    common: {
      siteName: '黃大仙靈籤',
      subtitle: '承蒙黃大仙師恩准，傳承古法，指引迷津'
    },
    home: {
      mainTitle: '黃大仙靈籤',
      subtitle: '承蒙黃大仙師恩准，傳承古法，指引迷津',
      drawSignButton: '虔誠求籤',
      stepsTitle: '求籤步驟',
      stepsDescription: '求籤前先合手，默念「大仙大仙，指點迷津」並說出求籤內容：',
      step1: '中文全名',
      step2: '信男（女）',
      step3: '虛歲歲數',
      step4: '稟報求問之事',
      feature1Title: '靈籤典籍',
      feature1Description: '百年傳承，古法今用',
      feature2Title: '神明指引',
      feature2Description: '誠心求問，明燈指路',
      feature3Title: '詳解解籤',
      feature3Description: '專業解析，趨吉避凶'
    },
    header: {
      siteName: '黃大仙靈籤',
      fortuneTelling: '求籤問事',
      signCollection: '靈籤典籍',
      aboutUs: '關於本殿'
    },
    draw: {
      signNumber: '第 {number} 籤',
      needConfirmation: '仙籤已定，是否需要投擲聖杯確認？',
      throwCups: '投擲聖杯',
      retryThrow: '重新投擲聖杯',
      viewResult: '立即解籤',
      holyCupMessage: '恭喜！得到聖杯，可查看解籤',
      negativeCupMessage: '未得聖杯，請重新求籤'
    },
    result: {
      signTitle: '第{number}籤',
      signPoem: '籤詩',
      interpretation: '解曰',
      detailedAnalysis: '仙機',
      background: '典故',
      backToHome: '返回首頁'
    },
    footer: {
      siteName: '黃大仙靈籤殿堂',
      blessing: '承蒙黃大仙師恩准',
      copyright: '版權所有',
      tradition: '傳承古法',
      guidance: '指引迷津',
      respect: '虔誠求籤 • 謹慎參考'
    }
  },
  jp: {
    common: {
      siteName: '黄大仙霊籤',
      subtitle: '黄大仙師の恩恵により、古法を伝承し、迷いを導く'
    },
    home: {
      mainTitle: '黄大仙霊籤',
      subtitle: '黄大仙師の恩恵により、古法を伝承し、迷いを導く',
      drawSignButton: '虔誠に籤を求める',
      stepsTitle: '籤引きの手順',
      stepsDescription: '籤引きの前に合掌し、「大仙大仙、迷いを導いてください」と唱え、求める内容を述べてください：',
      step1: '中文姓名',
      step2: '信男（女）',
      step3: '数え年',
      step4: 'お尋ねしたいこと',
      feature1Title: '霊籤典籍',
      feature1Description: '百年の伝承、古法の現代活用',
      feature2Title: '神明の導き',
      feature2Description: '誠心を込めて問えば、明かりが道を示す',
      feature3Title: '詳細解籤',
      feature3Description: '専門的解析、吉凶を見極める'
    },
    header: {
      siteName: '黄大仙霊籤',
      fortuneTelling: '籤引き占い',
      signCollection: '霊籤典籍',
      aboutUs: '当殿について'
    },
    draw: {
      signNumber: '第 {number} 籤',
      needConfirmation: '仙籤が決まりました。聖杯を投げて確認しますか？',
      throwCups: '聖杯を投げる',
      retryThrow: '聖杯を再度投げる',
      viewResult: '解籤を見る',
      holyCupMessage: 'おめでとうございます！聖杯が出ました。解籤をご覧ください',
      negativeCupMessage: '聖杯が出ませんでした。再度籤を求めてください'
    },
    result: {
      signTitle: '第{number}籤',
      signPoem: '籤詩',
      interpretation: '解籤',
      detailedAnalysis: '詳解',
      background: '典故',
      backToHome: 'ホームに戻る'
    },
    footer: {
      siteName: '黄大仙霊籤殿堂',
      blessing: '黄大仙師の恩恵により',
      copyright: '著作権所有',
      tradition: '古法伝承',
      guidance: '迷いを導く',
      respect: '虔誠な籤引き • 慎重な参考'
    }
  }
};