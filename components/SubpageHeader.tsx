import Link from "next/link";
import { BookOpen, Blocks, CalendarHeart, Flower2, Footprints, HeartHandshake, House, MapPin, MessageCircle, Phone, Sprout, Stethoscope, Users, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type SubpageHeaderProps = {
  title: string;
  description?: string;
};

type PageTheme = {
  paper: string;
  cutout: string;
  secondary: string;
  ink: string;
  icon: LucideIcon;
  artwork?: string;
};

const pink: PageTheme = { paper: "#fce8ec", cutout: "#eda7bb", secondary: "#f9dba0", ink: "#91465d", icon: Flower2, artwork: "/ritanowa-smile-flower.svg" };
const blue: PageTheme = { paper: "#e5f4fc", cutout: "#a9d9ed", secondary: "#cce6ae", ink: "#326b86", icon: House };
const yellow: PageTheme = { paper: "#fff2ce", cutout: "#f5ce67", secondary: "#f2b7aa", ink: "#80601d", icon: Footprints };
const peach: PageTheme = { paper: "#fce8db", cutout: "#efb590", secondary: "#f2d277", ink: "#92543b", icon: Users, artwork: "/ritanowa-faces-upright.svg" };
const purple: PageTheme = { paper: "#f0e8fa", cutout: "#c7afe4", secondary: "#f3d486", ink: "#70548f", icon: BookOpen };
const green: PageTheme = { paper: "#ebf6df", cutout: "#b5d792", secondary: "#b8e2ef", ink: "#4e7740", icon: Sprout };

const titleThemes: Record<string, PageTheme> = {
  "私たちについて": pink,
  "小児精神科訪問看護とは": blue,
  "大人・女性の精神科訪問看護": { ...pink, artwork: undefined, icon: HeartHandshake },
  "お子さま・ご家族へ": { ...green, icon: HeartHandshake, artwork: "/ritanowa-faces-upright.svg" },
  "年齢別の支援内容": { ...green, icon: Blocks },
  "ご利用の流れ": yellow,
  "料金・費用について": { ...yellow, icon: Wallet },
  "対応地域・アクセス": { ...blue, icon: MapPin },
  "よくある質問": { ...yellow, icon: MessageCircle },
  "スタッフ紹介": peach,
  "りたのわの日常": { ...green, artwork: "/ritanowa-smile-flower.svg" },
  "利用者様・ご家族の声": { ...pink, icon: MessageCircle, artwork: undefined },
  "ブログ・コラム": purple,
  "ご相談のヒント": { ...purple, icon: MessageCircle },
  "お役立ち情報": purple,
  "お知らせ": { ...yellow, icon: MessageCircle },
  "イベント情報": { ...peach, artwork: undefined, icon: CalendarHeart },
  "学校・関係機関の皆さまへ": { ...blue, icon: HeartHandshake },
  "協力サポーター": { ...green, icon: Users },
  "グループホーム": { ...green, icon: House },
  "連携クリニック": { ...blue, icon: Stethoscope },
  "お問い合わせ": { ...pink, artwork: undefined, icon: Phone },
  "プライバシーポリシー": { ...blue, icon: BookOpen },
  "重要事項説明書": { ...yellow, icon: BookOpen },
};

export function SubpageHeader({ title, description }: SubpageHeaderProps) {
  const theme = Object.hasOwn(titleThemes, title) ? titleThemes[title] : purple;
  const Icon = theme.icon;
  return (
    <header
      className="relative overflow-hidden border-b border-border/60 py-8 sm:py-12 md:py-14 dark:bg-background! dark:bg-none!"
      style={{
        backgroundColor: theme.paper,
        backgroundImage: `radial-gradient(ellipse 100% 100% at left top, ${theme.cutout} 0 97%, transparent 99%), radial-gradient(ellipse 100% 100% at right bottom, ${theme.secondary} 0 97%, transparent 99%)`,
        backgroundSize: "clamp(65px, 14vw, 195px) clamp(60px, 12vw, 145px), clamp(75px, 15vw, 220px) clamp(65px, 12vw, 130px)",
        backgroundPosition: "left top, right bottom",
        backgroundRepeat: "no-repeat",
        borderRadius: "0 0 44px 28px",
      }}
    >
      <div className="page-container relative grid min-w-0 max-w-5xl grid-cols-[minmax(0,1fr)_78px] items-center gap-x-4 gap-y-2 sm:grid-cols-[minmax(0,1fr)_150px] sm:gap-x-8 md:grid-cols-[minmax(0,1fr)_190px]">
        <p className="col-span-2 mb-1 flex flex-wrap items-center gap-x-1 text-sm font-medium text-muted-foreground sm:col-span-1 sm:text-base">
          <Link
            href="/"
            className="rounded-full text-[var(--ritanowa-terracotta-text)] hover:underline"
          >
            トップ
          </Link>
          <span className="text-muted-foreground"> / </span>
          <span className="text-muted-foreground">{title}</span>
        </p>
        <h1 className="col-start-1 row-start-2 text-balance text-[clamp(1.5rem,4.5vw,2.5rem)] font-bold leading-snug tracking-tight">
          {title}
        </h1>
        <div aria-hidden="true" className="pointer-events-none col-start-2 row-start-2 flex items-center justify-center self-center sm:row-span-3 sm:row-start-1">
          <div
            className="relative flex size-[76px] rotate-6 items-center justify-center rounded-[42%_58%_48%_52%] border-[3px] border-white/90 bg-white/60 shadow-sm sm:size-32 md:size-36"
            style={{ color: theme.ink, boxShadow: `5px 5px 0 ${theme.cutout}` }}
          >
            {theme.artwork ? (
              <div
                className="size-[64px] -rotate-6 bg-contain bg-center bg-no-repeat sm:size-28 md:size-32"
                style={{ backgroundImage: `url("${theme.artwork}")` }}
              />
            ) : (
              <Icon className="size-10 -rotate-6 sm:size-[68px] md:size-[76px]" strokeWidth={1.65} />
            )}
          </div>
        </div>
        {description ? (
          <p className="col-span-2 mt-1 text-pretty text-base leading-[1.8] text-muted-foreground sm:col-span-1 sm:text-lg md:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </header>
  );
}
