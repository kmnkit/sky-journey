import type { Airport } from "@/lib/types";

export const AIRPORTS: Airport[] = [
  { code: "CTS", name: "新千歳空港", prefectureId: "hokkaido", lat: 42.7752, lng: 141.6924, stampDesignUrl: "", description: "北海道の玄関口" },
  { code: "HND", name: "羽田空港", prefectureId: "tokyo", lat: 35.5494, lng: 139.7798, stampDesignUrl: "", description: "日本最大の空港" },
  { code: "NRT", name: "成田空港", prefectureId: "chiba", lat: 35.7647, lng: 140.3864, stampDesignUrl: "", description: "国際線の拠点" },
  { code: "ITM", name: "伊丹空港", prefectureId: "osaka", lat: 34.7855, lng: 135.4385, stampDesignUrl: "", description: "大阪国際空港" },
  { code: "KIX", name: "関西国際空港", prefectureId: "osaka", lat: 34.4347, lng: 135.2440, stampDesignUrl: "", description: "海上空港" },
  { code: "FUK", name: "福岡空港", prefectureId: "fukuoka", lat: 33.5859, lng: 130.4510, stampDesignUrl: "", description: "九州の玄関口" },
  { code: "NGO", name: "中部国際空港", prefectureId: "aichi", lat: 34.8584, lng: 136.8122, stampDesignUrl: "", description: "セントレア" },
  { code: "OKA", name: "那覇空港", prefectureId: "okinawa", lat: 26.1958, lng: 127.6459, stampDesignUrl: "", description: "沖縄の玄関口" },
  { code: "SDJ", name: "仙台空港", prefectureId: "miyagi", lat: 38.1397, lng: 140.9170, stampDesignUrl: "", description: "東北の拠点" },
  { code: "HIJ", name: "広島空港", prefectureId: "hiroshima", lat: 34.4361, lng: 132.9194, stampDesignUrl: "", description: "広島の空の玄関" },
  { code: "KOJ", name: "鹿児島空港", prefectureId: "kagoshima", lat: 31.8034, lng: 130.7194, stampDesignUrl: "", description: "桜島を望む空港" },
  { code: "AOJ", name: "青森空港", prefectureId: "aomori", lat: 40.7347, lng: 140.6908, stampDesignUrl: "", description: "りんごの里" },
  { code: "KMQ", name: "小松空港", prefectureId: "ishikawa", lat: 36.3946, lng: 136.4068, stampDesignUrl: "", description: "北陸の拠点" },
  { code: "MYJ", name: "松山空港", prefectureId: "ehime", lat: 33.8272, lng: 132.6996, stampDesignUrl: "", description: "四国の空港" },
  { code: "TAK", name: "高松空港", prefectureId: "kagawa", lat: 34.2142, lng: 134.0156, stampDesignUrl: "", description: "うどんの国" },
  { code: "KCZ", name: "高知龍馬空港", prefectureId: "kochi", lat: 33.5461, lng: 133.6694, stampDesignUrl: "", description: "坂本龍馬の故郷" },
  { code: "NGS", name: "長崎空港", prefectureId: "nagasaki", lat: 32.9169, lng: 129.9136, stampDesignUrl: "", description: "世界初の海上空港" },
  { code: "KMJ", name: "熊本空港", prefectureId: "kumamoto", lat: 32.8373, lng: 130.8554, stampDesignUrl: "", description: "くまモンの国" },
  { code: "OIT", name: "大分空港", prefectureId: "oita", lat: 33.4794, lng: 131.7372, stampDesignUrl: "", description: "温泉県" },
  { code: "KMI", name: "宮崎空港", prefectureId: "miyazaki", lat: 31.8772, lng: 131.4497, stampDesignUrl: "", description: "南国宮崎" },
];

export function getAirportByCode(code: string): Airport | undefined {
  return AIRPORTS.find((a) => a.code === code);
}
