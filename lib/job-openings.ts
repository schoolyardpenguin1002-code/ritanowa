/**
 * 募集中の求人。
 * ここを直すと採用ページの表示と構造化データ（JobPosting）の両方が変わります。
 * ※募集を止めるときは openings を空配列にしてください。
 */

export type JobOpening = {
  id: string;
  /** 求人タイトル（構造化データにもそのまま使われます） */
  title: string;
  /** 職種の表示名 */
  occupation: string;
  /** 応募資格 */
  qualification: string;
  /** 仕事内容（3〜4行） */
  summary: string;
  /** 時給（円・数値） */
  hourlyWage: number;
  /** 勤務時間の表示 */
  hours: string;
  /** 勤務日数の表示 */
  days: string;
};

/** 募集の共通条件（全職種でそろえる） */
export const jobCommonTerms = {
  /** 掲載日（構造化データ用・YYYY-MM-DD） */
  datePosted: "2026-08-01",
  /** 掲載終了予定（構造化データ用） */
  validThrough: "2027-03-31",
  employmentTypeLabel: "常勤・スポット（1件ずつ）",
  /** 構造化データ用の雇用形態 */
  employmentType: ["FULL_TIME", "PART_TIME"],
  benefits: [
    "オンコール・夜勤はありません",
    "直行直帰OK",
    "入職後はしばらく同行訪問。ひとりで行けると思えるまで一緒に回ります",
    "Wワーク可",
    "社会保険完備（法定どおり）",
  ],
} as const;

export const jobOpenings: readonly JobOpening[] = [
  {
    id: "nurse-ot",
    title: "看護師・准看護師・作業療法士（常勤・スポット）",
    occupation: "看護師・准看護師・作業療法士",
    qualification:
      "看護師・准看護師・作業療法士いずれかの免許をお持ちの方。訪問の経験は不問です。ブランクのある方、病院・施設と兼務されている方もご相談ください。",
    summary:
      "精神科・小児の訪問看護（リハビリ・生活支援を含む）が中心です。ご本人の暮らしの場に伺い、生活のリズムや困りごとをご家族と一緒に整えていきます。働く曜日・時間帯は、ご希望に合わせて組みます。",
    // スポット1件4,000円（移動・記録込みでおおむね60〜120分）の時給換算の下限目安
    hourlyWage: 2000,
    hours: "訪問1件 30〜60分（移動・記録の時間を含む）。曜日・時間帯はご希望に合わせて組みます",
    days: "スポットは週1件から。常勤（月給30万円〜・年間休日115日）もご相談ください。",
  },
];
