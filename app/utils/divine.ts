import { getTranslations } from "~/utils/i18n";

// 投掷圣杯的结果类型
export type DivineResult = {
  isHoly: boolean;  // 是否为圣杯
  message: string;  // 提示信息
};

// 投掷圣杯的概率配置
const HOLY_CUP_PROBABILITY = 0.5; // 50% 的概率出现圣杯

// 投掷圣杯
export function throwHolyCup(lang: string = 'zh'): DivineResult {
  const t = getTranslations(lang as any);
  const random = Math.random();
  
  if (random < HOLY_CUP_PROBABILITY) {
    return {
      isHoly: true,
      message: t.divine.holyCupMessage
    };
  } else {
    return {
      isHoly: false,
      message: t.divine.negativeCupMessage
    };
  }
}
