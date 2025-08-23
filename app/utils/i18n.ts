// 支持的语言配置
export const languages = {
  zh: {
    code: 'zh',
    name: '简体中文',
    flag: '🇨🇳'
  },
  tr: {
    code: 'tr', 
    name: '繁体中文',
    flag: '🇭🇰'
  },
  jp: {
    code: 'jp',
    name: '日本語', 
    flag: '🇯🇵'
  }
} as const;

export type LanguageCode = keyof typeof languages;

// 获取当前语言
export function getCurrentLanguage(searchParams?: URLSearchParams | null): LanguageCode {
  if (!searchParams) return 'zh';
  const lang = searchParams.get('lang') as LanguageCode;
  return lang && lang in languages ? lang : 'zh';
}

// 基础翻译文本
export const translations = {
  zh: {
    title: '黃大仙靈簽',
    subtitle: '承蒙黃大仙師恩准，傳承古法，指引迷津',
    drawButton: '虔誠求簽',
    stepsTitle: '求籤步驟',
    stepsIntro: '求籤前先合手，默念「大仙大仙，指點迷津」並說出求籤內容：',
    step1: '中文全名',
    step2: '信男（女）',
    step3: '虛齡歲數',
    step4: '稟報求問之事',
    startDrawing: '開始求簽',
    drawingTitle: '虔誠求簽',
    drawingSubtitle: '誠心祈願，靜候仙示',
    requirements: {
      title: '求簽須知',
      item1: '求簽前需虔誠祈禱，心無雜念',
      item2: '每次求簽需間隔一天以上',
      item3: '解簽內容僅供參考，切勿過分依賴',
      item4: '遵醫囑，守法規，有疑問及時諮詢專業人士'
    },
    features: {
      classics: '靈簽典籍',
      classicsDesc: '百年傳承，古法今用',
      guidance: '神明指引', 
      guidanceDesc: '誠心求問，明燈指路',
      interpretation: '詳解解簽',
      interpretationDesc: '專業解析，趨吉避凶'
    },
    nav: {
      fortune: '求籤問事',
      blog: '靈簽典籍',
      about: '關於本殿'
    },
    footer: {
      copyright: '© 2025 版權所有 • 虔誠求籤 • 謹慎參考'
    },
    meta: {
      homeTitle: '在線求簽問事',
      homeDescription: '黃大仙靈簽殿堂提供在線求簽服務，傳承黃大仙師古法，為您指引迷津。通過專業的簽文解釋和運勢分析，幫助您趨吉避凶。',
      homeKeywords: '在線求簽,黃大仙求簽,運勢預測,簽文解釋,運程分析',
      aboutTitle: '關於本殿',
      aboutDescription: '黃大仙靈簽殿堂是一個傳承古法、指引迷津的神聖空間。在這裡，我們秉承黃大仙師的慈悲精神，為眾生提供求簽問事的服務。',
      aboutKeywords: '黃大仙廟,靈簽殿堂,求簽解簽,神明指引',
      blogTitle: '靈簽典籍',
      blogDescription: '黃大仙靈簽典籍收錄百年傳承簽文，詳細解釋每支簽的含義和指引。幫助您更好地理解神明的指示，獲得人生啟發。',
      blogKeywords: '靈簽典籍,簽文解釋,黃大仙簽文,求簽指南,運勢分析'
    },
    ui: {
      siteName: '黃大仙靈簽',
      openMenu: '開啟選單',
      switchToChinese: '切換到中文',
      switchToJapanese: '日本語に切り替え'
    },
    draw: {
      signNumber: '第 {number} 簽',
      confirmationText: '仙簽已定，是否需要投擲聖杯確認？',
      throwCups: '投擲聖杯',
      retryThrow: '重新投擲聖杯',
      viewResult: '立即解簽',
      holyCupMessage: '恭喜！得到聖杯，可查看解簽',
      negativeCupMessage: '未得聖杯，請重新求簽',
      cupExplanation1: '聖杯可確認此簽是否契合您的問事，',
      cupExplanation2: '若得陰杯，建議重新求簽。'
    },
    result: {
      signTitle: '第{number}簽',
      signPoem: '簽詩',
      interpretation: '解曰',
      detailedAnalysis: '仙機',
      background: '典故',
      backToHome: '返回首頁'
    },
    divine: {
      title: '投擲聖杯',
      subtitle: '誠心祈禱，等待神明指示',
      throwButton: '投擲聖杯',
      praying: '誠心祈禱...',
      explanation: '投擲聖杯時需虔誠祈禱。若極聖杯（陽杯），則可解簽；若為陰杯，需重新求簽。',
      holyCupMessage: '恭喜，您得到了圣杯，这是一个吉兆！',
      negativeCupMessage: '您得到了阴杯，建议重新求签。'
    },
    index: {
      title: '黃大仙靈簽殿堂',
      subtitle: '承蒙黃大仙師恩准，傳承古法，指引迷津',
      drawTitle: '虔誠求簽',
      drawSubtitle: '誠心祈願，靜候仙示',
      startDraw: '開始求簽',
      stepsTitle: '求簽步驟',
      stepsIntro: '求簽前先合手，默念「大仙大仙，指點迷津」並說出求簽內容：',
      stepOne: '壹',
      stepTwo: '貳', 
      stepThree: '叁',
      reportData: '需稟報以下資料：',
      fullName: '中文全名',
      gender: '信男（女）',
      age: '虛齡歲數',
      question: '稟報求問之事',
      finalStep: '虔誠祈願後，點擊「開始求簽」按鈕',
      requirementsTitle: '求簽須知',
      req1: '求簽前需虔誠祈禱，心無雜念',
      req2: '每次求簽需間隔一天以上',
      req3: '解簽內容僅供參考，切勿過分依賴',
      req4: '遵醫囑，守法規，有疑問及時諮詢專業人士'
    },
    pages: {
      about: {
        title: '關於本殿',
        subtitle: '黃大仙靈簽殿堂',
        description: '黃大仙靈簽殿堂是一個傳承古法、指引迷津的神聖空間。在這裡，我們秉承黃大仙師的慈悲精神，為眾生提供求簽問事的服務。',
        aboutDrawing: '關於求簽',
        drawingDesc: '求簽是中國傳統文化中重要的問事方式之一。',
        notes: '注意事項',
        notesList: [
          '求簽前應當心存敬意，保持謙遜',
          '每次求簽應專注於單一問題',
          '簽詩解讀需要結合實際情況',
          '遇重大事項仍應審慎決策'
        ],
        contact: '聯絡方式',
        contactDesc: '如有任何問題或建議，歡迎聯繫。'
      },
      blog: {
        title: '靈簽典籍',
        signNumber: '第{no}簽：{title}'
      },
      fortune: {
        title: '求簽問事',
        poem: '簽詩',
        explanation: '解曰',
        summary: '小結'
      }
    }
  },
  tr: {
    title: '黃大仙靈籤',
    subtitle: '承蒙黃大仙師恩准，傳承古法，指引迷津',
    drawButton: '虔誠求籤', 
    stepsTitle: '求籤步驟',
    stepsIntro: '求籤前先合手，默念「大仙大仙，指點迷津」並說出求籤內容：',
    step1: '中文全名',
    step2: '信男（女）',
    step3: '虛齡歲數', 
    step4: '稟報求問之事',
    startDrawing: '開始求籤',
    drawingTitle: '虔誠求籤',
    drawingSubtitle: '誠心祈願，靜候仙示',
    requirements: {
      title: '求籤須知',
      item1: '求籤前需虔誠祈禱，心無雜念',
      item2: '每次求籤需間隔一天以上',
      item3: '解籤內容僅供參考，切勿過分依賴',
      item4: '遵醫囑，守法規，有疑問及時諮詢專業人士'
    },
    features: {
      classics: '靈籤典籍',
      classicsDesc: '百年傳承，古法今用',
      guidance: '神明指引',
      guidanceDesc: '誠心求問，明燈指路', 
      interpretation: '詳解解籤',
      interpretationDesc: '專業解析，趨吉避凶'
    },
    nav: {
      fortune: '求籤問事',
      blog: '靈籤典籍', 
      about: '關於本殿'
    },
    footer: {
      copyright: '© 2024 版權所有 • 虔誠求籤 • 謹慎參考'
    },
    meta: {
      homeTitle: '在線求籤問事',
      homeDescription: '黃大仙靈籤殿堂提供在線求籤服務，傳承黃大仙師古法，為您指引迷津。通過專業的籤文解釋和運勢分析，幫助您趨吉避凶。',
      homeKeywords: '在線求籤,黃大仙求籤,運勢預測,籤文解釋,運程分析',
      aboutTitle: '關於本殿',
      aboutDescription: '黃大仙靈籤殿堂是一個傳承古法、指引迷津的神聖空間。在這裡，我們秉承黃大仙師的慈悲精神，為眾生提供求籤問事的服務。',
      aboutKeywords: '黃大仙廟,靈籤殿堂,求籤解籤,神明指引',
      blogTitle: '靈籤典籍',
      blogDescription: '黃大仙靈籤典籍收錄百年傳承籤文，詳細解釋每支籤的含義和指引。幫助您更好地理解神明的指示，獲得人生啟發。',
      blogKeywords: '靈籤典籍,籤文解釋,黃大仙籤文,求籤指南,運勢分析'
    },
    ui: {
      siteName: '黃大仙靈籤',
      openMenu: '開啟選單',
      switchToChinese: '切換到中文',
      switchToJapanese: '日本語に切り替え'
    },
    draw: {
      signNumber: '第 {number} 籤',
      confirmationText: '仙籤已定，是否需要投擲聖杯確認？',
      throwCups: '投擲聖杯',
      retryThrow: '重新投擲聖杯',
      viewResult: '立即解籤',
      holyCupMessage: '恭喜！得到聖杯，可查看解籤',
      negativeCupMessage: '未得聖杯，請重新求籤',
      cupExplanation1: '聖杯可確認此籤是否契合您的問事，',
      cupExplanation2: '若得陰杯，建議重新求籤。'
    },
    result: {
      signTitle: '第{number}籤',
      signPoem: '籤詩',
      interpretation: '解曰',
      detailedAnalysis: '仙機',
      background: '典故',
      backToHome: '返回首頁'
    },
    divine: {
      title: '投擲聖杯',
      subtitle: '誠心祈禱，等待神明指示',
      throwButton: '投擲聖杯',
      praying: '誠心祈禱...',
      explanation: '投擲聖杯時需虔誠祈禱。若得聖杯（陽杯），則可解籤；若為陰杯，需重新求籤。',
      holyCupMessage: '恭喜，您得到了圣杯，这是一个吉兆！',
      negativeCupMessage: '您得到了阴杯，建议重新求签。'
    },
    index: {
      title: '黃大仙靈籤殿堂',
      subtitle: '承蒙黃大仙師恩准，傳承古法，指引迷津',
      drawTitle: '虔誠求籤',
      drawSubtitle: '誠心祈願，靜候仙示',
      startDraw: '開始求籤',
      stepsTitle: '求籤步驟',
      stepsIntro: '求籤前先合手，默念「大仙大仙，指點迷津」並說出求籤內容：',
      stepOne: '壹',
      stepTwo: '貳', 
      stepThree: '叁',
      reportData: '需稟報以下資料：',
      fullName: '中文全名',
      gender: '信男（女）',
      age: '虛齡歲數',
      question: '稟報求問之事',
      finalStep: '虔誠祈願後，點擊「開始求籤」按鈕',
      requirementsTitle: '求籤須知',
      req1: '求籤前需虔誠祈禱，心無雜念',
      req2: '每次求籤需間隔一天以上',
      req3: '解籤內容僅供參考，切勿過分依賴',
      req4: '遵醫囑，守法規，有疑問及時諮詢專業人士'
    },
    pages: {
      about: {
        title: '關於本殿',
        subtitle: '黃大仙靈籤殿堂',
        description: '黃大仙靈籤殿堂是一個傳承古法、指引迷津的神聖空間。在這裡，我們秉承黃大仙師的慈悲精神，為眾生提供求籤問事的服務。',
        aboutDrawing: '關於求籤',
        drawingDesc: '求籤是中國傳統文化中重要的問事方式之一。',
        notes: '注意事項',
        notesList: [
          '求籤前應當心存敬意，保持謙遜',
          '每次求籤應專注於單一問題',
          '籤詩解讀需要結合實際情況',
          '遇重大事項仍應審慎決策'
        ],
        contact: '聯絡方式',
        contactDesc: '如有任何問題或建議，歡迎聯繫。'
      },
      blog: {
        title: '靈籤典籍',
        signNumber: '第{no}籤：{title}'
      },
      fortune: {
        title: '求籤問事',
        poem: '籤詩',
        explanation: '解曰',
        summary: '小結'
      }
    }
  },
  jp: {
    title: '黄大仙霊籤',
    subtitle: '黄大仙師の恩恵により、古法を伝承し、迷いを導く',
    drawButton: '真心を込めて占う',
    stepsTitle: '占いの手順', 
    stepsIntro: '占いの前に手を合わせ、「大仙大仙、迷いを導いて」と唱え、占いの内容を述べてください：',
    step1: '中国語の氏名',
    step2: '信男（女）',
    step3: '数え年',
    step4: '質問したい事柄を報告',
    startDrawing: '占いを始める',
    drawingTitle: '真心を込めて占う',
    drawingSubtitle: '真心で祈願し、仙示を静かに待つ',
    requirements: {
      title: '占いの注意事項',
      item1: '占いの前には敬虎な祈りが必要で、心に雑念を持たないこと',
      item2: '占いは一日以上の間隔を空けること',
      item3: '籤の解釈は参考程度にとどめ、過度に依存しないこと',
      item4: '医師の指示を守り、法律を遵守し、疑問がある場合は専門家に相談すること'
    },
    features: {
      classics: '霊籤典籍',
      classicsDesc: '百年の伝承、古法の現代応用',
      guidance: '神明の導き',
      guidanceDesc: '真心で問えば、明かりが道を照らす',
      interpretation: '詳細な籤の解釈', 
      interpretationDesc: '専門的な解析、吉凶の判断'
    },
    nav: {
      fortune: '占い相談',
      blog: '霊籤典籍',
      about: '当殿について'
    },
    footer: {
      copyright: '© 2024 著作権所有 • 真心占い • 慎重参考'
    },
    meta: {
      homeTitle: 'オンライン占い相談',
      homeDescription: '黃大仙霊籤殿堂はオンライン占いサービスを提供し、黃大仙師の古法を伝承してあなたの迷いを導きます。専門的な籤詩の解釈と運勢分析で、吉凶を判断します。',
      homeKeywords: 'オンライン占い,黃大仙占い,運勢予測,籤詩解釈,運勢分析',
      aboutTitle: '当殿について',
      aboutDescription: '黃大仙霊籤殿堂は古法を伝承し迷いを導く神聖な空間です。ここでは黃大仙師の慈悲の精神を受け継ぎ、皆様に占い相談サービスを提供しています。',
      aboutKeywords: '黃大仙寺,霊籤殿堂,占い解釈,神明の導き',
      blogTitle: '霊籤典籍',
      blogDescription: '黃大仙霊籤典籍は百年の伝承を持つ籤文を収録し、各籤の意味と導きを詳細に解説しています。神明の指示をよりよく理解し、人生の問題解決に役立ててください。',
      blogKeywords: '霊籤典籍,籤文解釈,黃大仙籤文,占いガイド,運勢分析'
    },
    ui: {
      siteName: '黃大仙霊籤',
      openMenu: 'メニューを開く',
      switchToChinese: '中文に切り替え',
      switchToJapanese: '日本語に切り替え'
    },
    draw: {
      signNumber: '第 {number} 籤',
      confirmationText: '仙籤が決まりました。聖杯を投げて確認しますか？',
      throwCups: '聖杯を投げる',
      retryThrow: '聖杯を再度投げる',
      viewResult: '解籤を見る',
      holyCupMessage: 'おめでとうございます！聖杯が出ました。解籤をご覧ください',
      negativeCupMessage: '聖杯が出ませんでした。再度籤を求めてください',
      cupExplanation1: '聖杯でこの籤があなたの質問に合うかを確認できます。',
      cupExplanation2: '陰杯が出た場合は、再度占いを求めることをお勧めします。'
    },
    result: {
      signTitle: '第{number}籤',
      signPoem: '籤詩',
      interpretation: '解説',
      detailedAnalysis: '仙機',
      background: '典故',
      backToHome: 'ホームに戻る'
    },
    divine: {
      title: '聖杯を投げる',
      subtitle: '真心で祈り、神明の指示を待つ',
      throwButton: '聖杯を投げる',
      praying: '真心で祈っています...',
      explanation: '聖杯を投げる時は虔誠な祈りが必要です。聖杯（陽杯）が出れば解籤できます；陰杯の場合は再度占いを求めてください。',
      holyCupMessage: 'おめでとうございます！聖杯を手に入れました。これは吉兆です！',
      negativeCupMessage: '陰杯が出ました。再度籤を求めることをお勧めします。'
    },
    index: {
      title: '黄大仙霊籤殿堂',
      subtitle: '黄大仙師の恩恵により、古法を伝承し、迷いを導く',
      drawTitle: '真心を込めて占う',
      drawSubtitle: '真心で祈願し、仙示を静かに待つ',
      startDraw: '占いを始める',
      stepsTitle: '占いの手順',
      stepsIntro: '占いの前に手を合わせ、「大仙大仙、迷いを導いて」と唱え、占いの内容を述べてください：',
      stepOne: '一',
      stepTwo: '二', 
      stepThree: '三',
      reportData: '以下の情報をお知らせください：',
      fullName: '中国語の氏名',
      gender: '信男（女）',
      age: '数え年',
      question: '質問したい事柄',
      finalStep: '真心で祈願した後、「占いを始める」ボタンをクリック',
      requirementsTitle: '占いの注意事項',
      req1: '占いの前には敬虔な祈りが必要で、心に雑念を持たないこと',
      req2: '占いは一日以上の間隔を空けること',
      req3: '解釈は参考程度にとどめ、過度に依存しないこと',
      req4: '医師の指示を守り、法律を遵守し、疑問がある場合は専門家に相談すること'
    },
    pages: {
      about: {
        title: '当殿について',
        subtitle: '黃大仙霊籤殿堂',
        description: '黃大仙霊籤殿堂は古法を伝承し迷いを導く神聖な空間です。ここでは黃大仙師の慈悲の精神を受け継ぎ、皆様に占い相談サービスを提供しています。',
        aboutDrawing: '占いについて',
        drawingDesc: '占いは中国伝統文化の中で重要な問事方式の一つです。',
        notes: '注意事項',
        notesList: [
          '占いの前には敬意を持ち、謙遜さを保つこと',
          '每回の占いは単一の問題に集中すること',
          '籤詩の解釈は実際の状況と組み合わせること',
          '重大な事項については慎重に決断すること'
        ],
        contact: '連絡方法',
        contactDesc: 'ご質問やご提案がございましたら、お気軽にご連絡ください。'
      },
      blog: {
        title: '霊籤典籍',
        signNumber: '第{no}籤：{title}'
      },
      fortune: {
        title: '占い相談',
        poem: '籤詩',
        explanation: '解説',
        summary: '小結'
      }
    }
  }
} as const;

// 获取翻译文本
export function getTranslations(lang: LanguageCode) {
  return translations[lang];
}