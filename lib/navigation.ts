import { siteConfig } from "@/lib/site-config";

export type NavLink = {
  href: string;
  label: string;
};

export type NavGroup = {
  id: string;
  label: string;
  items: readonly NavLink[];
};

/** ヘッダー「AIに相談」用（外部リンク・NotebookLM） */
export const aiConsultNavLink = {
  label: "AIに相談",
} as const;

/** ヘッダー「お問い合わせ」用（目立つCTA） */
export const contactNavLink = {
  href: "/contact",
  label: "お問い合わせ",
} as const;

/** ヘッダー「働きたい方へ」用 */
export const recruitNavLink = {
  href: "/recruit",
  label: "働きたい方へ",
} as const;

/** ヘッダー・フッター共通の階層ナビ */
export const navGroups: readonly NavGroup[] = [
  { id: "ritanowa", label: "りたのわについて", items: [
    { href: "/about", label: "私たちについて" },
    { href: "/philosophy", label: "経営理念" },
    { href: "/#director-message", label: "代表挨拶" },
    { href: "/staff", label: "スタッフ紹介" },
    { href: "/daily", label: "りたのわの日常" },
    { href: "/family-voices", label: "ご家族の声" },
    { href: "/company", label: "運営会社" },
  ] },
  { id: "pediatric", label: "訪問看護について", items: [
    { href: "/#specialty", label: siteConfig.specialtyCross },
    { href: "/#concern-gateway", label: "お悩みから探す" },
    { href: "/futoko", label: "不登校のご家庭へ" },
    { href: "/age-support", label: "年齢別の支援内容" },
    { href: "/visit-nursing", label: "小児精神科訪問看護とは" },
    { href: "/adult", label: "大人・女性の精神科訪問看護" },
    { href: "/for-whom", label: "お子さま・ご家族へ" },
  ] },
  { id: "usage", label: "ご利用案内", items: [
    { href: "/flow", label: "利用の流れ" },
    { href: "/pricing", label: "ご利用料金" },
    { href: "/area", label: "対応地域" },
    { href: "/faq", label: "よくある質問" },
  ] },
  { id: "information", label: "お役立ち情報", items: [
    { href: "/guide", label: "ご相談のヒント" },
    { href: "/resources", label: "群馬の相談窓口・制度" },
    { href: "/blog", label: "コラム" },
    { href: "/news", label: "お知らせ" },
    { href: "/events", label: "イベント情報" },
    { href: "/partnership", label: "学校・関係機関の皆さまへ" },
    { href: "/community", label: "協力パートナー" },
    { href: "/group-home", label: "グループホーム（開設予定）" },
    { href: "/clinic", label: "連携クリニック" },
  ] },
  { id: "support", label: "お問い合わせ", items: [
    { href: "/contact", label: "お問い合わせ" },
  ] },
] as const;

/** ヘッダー用（お問い合わせは contactNavLink で別表示） */
export const headerNavGroups = navGroups.filter((g) => g.id !== "support");
