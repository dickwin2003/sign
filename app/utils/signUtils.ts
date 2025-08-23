import hdxData from "~/data/hdx.json";
import hdxJpData from "~/data/hdx_jp.json";
import hdxTrData from "~/data/hdx_tr.json";
import type { LanguageCode } from "~/utils/i18n";

export interface SignRecord {
  no: number;
  qt: string;
  jx: string;
  qs: string;
  jy: string;
  xj: string;
  dg: string;
}

// 根据语言获取对应的数据文件
function getDataByLanguage(lang: LanguageCode) {
  switch (lang) {
    case 'jp':
      return hdxJpData;
    case 'tr':
      return hdxTrData;
    case 'zh':
    default:
      return hdxData;
  }
}

export function getRandomSign(lang: LanguageCode = 'zh'): SignRecord {
  const data = getDataByLanguage(lang);
  const records = data.records as SignRecord[];
  const randomIndex = Math.floor(Math.random() * records.length);
  return records[randomIndex];
}

export function getAllSigns(lang: LanguageCode = 'zh'): SignRecord[] {
  const data = getDataByLanguage(lang);
  return data.records as SignRecord[];
}

export function getSignByNumber(no: string, lang: LanguageCode = 'zh'): SignRecord | undefined {
  const data = getDataByLanguage(lang);
  const records = data.records as SignRecord[];
  return records.find(record => record.no.toString() === no);
}

export function getSign(no: number, lang: LanguageCode = 'zh'): SignRecord | undefined {
  const data = getDataByLanguage(lang);
  const records = data.records as SignRecord[];
  return records.find(record => record.no === no);
}
