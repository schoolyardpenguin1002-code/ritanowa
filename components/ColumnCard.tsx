import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { BlogFrontmatter } from "@/lib/content";

const categoryColors: Record<string, string> = {
  "発達特性": "#e3f0f5",
  "ご家族向け": "#fce9e7",
  "不登校・学校生活": "#e8f1df",
  "家庭での関わり方": "#fff0d2",
  "訪問看護・連携": "#eee8f7",
  "制度・相談先": "#f8eadf",
};

// Dedicated editorial image per article. Never reuse the website's decorative drawings.
const articlePhotos: Record<string, string> = {
  "exhausted-by-child-mood": "/columns/exhausted-by-child-mood.webp",
  "play-as-nursing-support": "/columns/play-as-nursing-support.webp",
  "consult-before-diagnosis": "/columns/consult-before-diagnosis.webp",
  "what-happens-during-child-nursing-visit": "/columns/what-happens-during-child-nursing-visit.webp",
  "family-support-coordination-burden": "/columns/family-support-coordination-burden.webp",
  "group-activities-developmental-traits": "/columns/group-activities-developmental-traits.webp",
  "parent-anxiety-child-future": "/columns/parent-anxiety-illustration.webp",
  "school-refusal-no-perceived-difficulty": "/columns/school-refusal-no-perceived-difficulty.webp",
  "school-situational-speech-anxiety": "/columns/school-situational-speech-anxiety.webp",
  "turn-taking-school-support": "/columns/turn-taking-school-support.webp",
  "school-social-worker-home-nursing": "/columns/school-social-worker-home-nursing.webp",
  "school-trouble-parent-response": "/columns/school-trouble-parent-response.webp",
  "child-confidence-small-successes": "/columns/child-confidence-small-successes.webp",
  "child-expressing-feelings": "/columns/child-expressing-feelings.webp",
  "child-rigidity-family-rules": "/columns/child-rigidity-family-rules.webp",
  "parent-irritability-coping": "/columns/parent-irritability-coping.webp",
  "adhd-basics": "/columns/adhd-basics.webp",
  "asd-basics": "/columns/asd-basics.webp",
  "benkyou-okure": "/columns/benkyou-okure.webp",
  "besshitsu-hokenshitsu": "/columns/besshitsu-hokenshitsu.webp",
  "child-schedule-changes-guide": "/columns/child-schedule-changes-guide.webp",
  "coping-with-schedule-changes": "/columns/coping-with-schedule-changes.webp",
  "day-service-vs-home-nursing": "/columns/day-service-vs-home-nursing.webp",
  "developmental-diversity-and-family": "/columns/developmental-diversity-and-family.webp",
  "education-support-center-guide": "/columns/education-support-center-guide.webp",
  "evening-weekend-visit-nursing": "/columns/evening-weekend-visit-nursing.webp",
  "family-burnout": "/columns/family-burnout.webp",
  "free-school-kyoiku-shien": "/columns/free-school-kyoiku-shien.webp",
  "futoko-work-balance": "/columns/futoko-work-balance.webp",
  "game-smartphone": "/columns/game-smartphone.webp",
  "handling-losing-games": "/columns/handling-losing-games.webp",
  "helping-children-stop-gaming": "/columns/helping-children-stop-gaming.webp",
  "home-active-school-refusal": "/columns/home-active-school-refusal.webp",
  "how-to-praise": "/columns/how-to-praise.webp",
  "ict-and-dialogue": "/columns/ict-and-dialogue.webp",
  "jiritsu-shien-iryo-guide": "/columns/jiritsu-shien-iryo-guide.webp",
  "koukousei-futoko": "/columns/koukousei-futoko.webp",
  "mild-mood-and-consultation": "/columns/mild-mood-and-consultation.webp",
  "mimamori-itsumade": "/columns/mimamori-itsumade.webp",
  "mothers-need-time-too": "/columns/mothers-need-time-too.webp",
  "nursery-school-visit-support": "/columns/nursery-school-visit-support.webp",
  "nursing-school-collaboration": "/columns/nursing-school-collaboration.webp",
  "od-morning": "/columns/od-morning.webp",
  "psychiatry-feels-like-a-high-bar": "/columns/psychiatry-feels-like-a-high-bar.webp",
  "rhythm-and-medication-at-home": "/columns/rhythm-and-medication-at-home.webp",
  "ryoiku-basics": "/columns/ryoiku-basics.webp",
  "saitoko-timing": "/columns/saitoko-timing.webp",
  "samidare-toko": "/columns/samidare-toko.webp",
  "school-morning-refusal": "/columns/school-morning-refusal.webp",
  "school-refusal-and-family": "/columns/school-refusal-and-family.webp",
  "school-refusal-home-nursing": "/columns/school-refusal-home-nursing.webp",
  "sensory-sensitivity": "/columns/sensory-sensitivity.webp",
  "shusseki-atsukai": "/columns/shusseki-atsukai.webp",
  "siblings-care": "/columns/siblings-care.webp",
  "sleep-rhythm": "/columns/sleep-rhythm.webp",
  "support-staff-psychiatric-visit-nursing-checklist": "/columns/support-staff-psychiatric-visit-nursing-checklist.webp",
  "tantrum-response": "/columns/tantrum-response.webp",
  "understanding-friends-feelings": "/columns/understanding-friends-feelings.webp",
  "what-is-psychiatric-visit-nursing": "/columns/what-is-psychiatric-visit-nursing.webp",
  "when-comparing-my-child": "/columns/when-comparing-my-child.webp",
  "when-parents-disagree-about-child": "/columns/when-parents-disagree-about-child.webp",
};

// Short headline composed into each cover; the original full article title remains below.
const coverCopy: Record<string, { lead: string; focus: string; tail: string; accent: string; paper: string; position?: string }> = {
  "exhausted-by-child-mood": { lead: "子どもの機嫌に", focus: "振り回されて疲れたら", tail: "親の気持ちも大切に", accent: "#a65759", paper: "#faeae3", position: "70% center" },
  "play-as-nursing-support": { lead: "ゲームや遊びも", focus: "看護の支援？", tail: "遊びの中で見えること", accent: "#467763", paper: "#f1f4df", position: "70% center" },
  "consult-before-diagnosis": { lead: "診断がなくても", focus: "相談できる？", tail: "ご相談から利用まで", accent: "#795f91", paper: "#f4edf5", position: "70% center" },
  "what-happens-during-child-nursing-visit": { lead: "おうちに来る看護師", focus: "実際に何をするの？", tail: "訪問の時間をご紹介", accent: "#99703a", paper: "#fff1db", position: "70% center" },
  "family-support-coordination-burden": { lead: "支援先が増えて", focus: "親が疲れたとき", tail: "負担を軽くするヒント", accent: "#ad533f", paper: "#fff3df", position: "65% center" },
  "group-activities-developmental-traits": { lead: "発達特性のある子", focus: "集団行動が苦手", tail: "その理由と関わり方", accent: "#47745c", paper: "#edf4e4", position: "70% center" },
  "parent-anxiety-child-future": { lead: "子どもの将来が", focus: "不安なとき", tail: "今できることから", accent: "#b15b6b", paper: "#fce8e5", position: "78% center" },
  "school-refusal-no-perceived-difficulty": { lead: "不登校の子どもが", focus: "困っていない？", tail: "気持ちを尊重する支援", accent: "#49796e", paper: "#edf5e4" },
  "school-situational-speech-anxiety": { lead: "家では元気なのに", focus: "外では話せない", tail: "安心できる関わり方", accent: "#597b99", paper: "#eaf3f6" },
  "turn-taking-school-support": { lead: "お友達との遊び", focus: "順番を待てない", tail: "できる工夫を考えよう", accent: "#ab6639", paper: "#fff1d9" },
  "school-social-worker-home-nursing": { lead: "学校と訪問看護", focus: "SSWって？", tail: "家庭を支える連携", accent: "#6e6499", paper: "#f1ecf7" },
  "school-trouble-parent-response": { lead: "学校から連絡が来たら", focus: "子どものトラブル", tail: "最初にできること", accent: "#a35a43", paper: "#fff1df" },
  "child-confidence-small-successes": { lead: "すぐ諦めてしまう子に", focus: "「できた！」", tail: "小さな成功体験を", accent: "#4b795e", paper: "#edf4e2" },
  "child-expressing-feelings": { lead: "子どもの気持ち", focus: "言葉にできない", tail: "どう受け止める？", accent: "#a75e7b", paper: "#f9edf4" },
  "child-rigidity-family-rules": { lead: "子どものこだわり", focus: "どこまで？", tail: "家庭での関わり方", accent: "#ad6935", paper: "#fff1d9" },
  "parent-irritability-coping": { lead: "子育てのなかで", focus: "イライラしたら", tail: "気持ちを整えるヒント", accent: "#b15c65", paper: "#fce9e5" },
  "adhd-basics": { lead: "ADHDを知ろう", focus: "わざとじゃない", tail: "理解から始める支援", accent: "#ad533f", paper: "#fff3df" },
  "asd-basics": { lead: "ASDって何？", focus: "こだわりの理由", tail: "その子らしさを知る", accent: "#47745c", paper: "#edf4e4" },
  "benkyou-okure": { lead: "不登校中の学習", focus: "勉強の遅れ", tail: "焦らず進むヒント", accent: "#b15b6b", paper: "#fce8e5" },
  "besshitsu-hokenshitsu": { lead: "教室以外の居場所", focus: "別室・保健室登校", tail: "安心できる選択肢", accent: "#597b99", paper: "#eaf3f6" },
  "child-schedule-changes-guide": { lead: "急な予定変更", focus: "どう関わる？", tail: "見通しを持てる工夫", accent: "#ab6639", paper: "#fff1d9" },
  "coping-with-schedule-changes": { lead: "予定が変わると", focus: "パニックに", tail: "気持ちを支えるには", accent: "#6e6499", paper: "#f1ecf7" },
  "day-service-vs-home-nursing": { lead: "子どもの支援", focus: "放デイと訪問看護", tail: "違いと役割", accent: "#ad533f", paper: "#fff3df" },
  "developmental-diversity-and-family": { lead: "発達の特性", focus: "家族の負担", tail: "支援をつなぐために", accent: "#47745c", paper: "#edf4e4" },
  "education-support-center-guide": { lead: "教育支援センター", focus: "どんな場所？", tail: "利用のヒント", accent: "#b15b6b", paper: "#fce8e5" },
  "evening-weekend-visit-nursing": { lead: "夕方・夜・週末", focus: "訪問看護", tail: "暮らしに合う選択肢", accent: "#597b99", paper: "#eaf3f6" },
  "family-burnout": { lead: "お子さまを支える", focus: "ご家族の心", tail: "訪問看護でできること", accent: "#ab6639", paper: "#fff1d9" },
  "free-school-kyoiku-shien": { lead: "学校以外にも", focus: "居場所がある", tail: "フリースクールなど", accent: "#6e6499", paper: "#f1ecf7" },
  "futoko-work-balance": { lead: "不登校と親の仕事", focus: "家にいるべき？", tail: "一人で抱え込まない", accent: "#ad533f", paper: "#fff3df" },
  "game-smartphone": { lead: "ゲーム・スマホ", focus: "どう付き合う？", tail: "取り上げる前に", accent: "#47745c", paper: "#edf4e4" },
  "handling-losing-games": { lead: "ゲームで負けると", focus: "怒ってしまう", tail: "気持ちを切り替える", accent: "#b15b6b", paper: "#fce8e5" },
  "helping-children-stop-gaming": { lead: "ゲームをやめない", focus: "どう関わる？", tail: "切り替えのヒント", accent: "#597b99", paper: "#eaf3f6" },
  "home-active-school-refusal": { lead: "家では元気なのに", focus: "学校に行けない", tail: "その背景を考える", accent: "#ab6639", paper: "#fff1d9" },
  "how-to-praise": { lead: "子どもに届く", focus: "褒め方のコツ", tail: "小さな頑張りを認める", accent: "#6e6499", paper: "#f1ecf7" },
  "ict-and-dialogue": { lead: "ICTと訪問看護", focus: "対話の時間", tail: "記録との両立", accent: "#ad533f", paper: "#fff3df" },
  "jiritsu-shien-iryo-guide": { lead: "制度を知ろう", focus: "自立支援医療", tail: "負担を軽くする制度", accent: "#47745c", paper: "#edf4e4" },
  "koukousei-futoko": { lead: "高校生の不登校", focus: "進級と進路", tail: "通信制という選択", accent: "#b15b6b", paper: "#fce8e5" },
  "mild-mood-and-consultation": { lead: "症状が軽いとき", focus: "相談していい？", tail: "自分のタイミングで", accent: "#597b99", paper: "#eaf3f6" },
  "mimamori-itsumade": { lead: "見守りましょう", focus: "いつまで？", tail: "待つ支援・動く支援", accent: "#ab6639", paper: "#fff1d9" },
  "mothers-need-time-too": { lead: "頑張るお母さんへ", focus: "自分の時間", tail: "後回しにしてない？", accent: "#6e6499", paper: "#f1ecf7" },
  "nursery-school-visit-support": { lead: "園での生活を支える", focus: "保育所等訪問支援", tail: "どんな支援？", accent: "#ad533f", paper: "#fff3df" },
  "nursing-school-collaboration": { lead: "訪問看護と学校", focus: "連携って何？", tail: "一緒に子どもを支える", accent: "#47745c", paper: "#edf4e4" },
  "od-morning": { lead: "朝起きられない", focus: "怠けじゃない", tail: "起立性調節障害", accent: "#b15b6b", paper: "#fce8e5" },
  "psychiatry-feels-like-a-high-bar": { lead: "精神科の受診", focus: "ハードルが高い", tail: "不安な気持ちへ", accent: "#597b99", paper: "#eaf3f6" },
  "rhythm-and-medication-at-home": { lead: "おうちで整える", focus: "心と体のリズム", tail: "一緒に考える支援", accent: "#ab6639", paper: "#fff1d9" },
  "ryoiku-basics": { lead: "子どもの発達支援", focus: "療育ってなに？", tail: "児童発達支援・放デイ", accent: "#6e6499", paper: "#f1ecf7" },
  "saitoko-timing": { lead: "再登校の時期", focus: "誰が決める？", tail: "その子のペースで", accent: "#ad533f", paper: "#fff3df" },
  "samidare-toko": { lead: "行けたり行けない", focus: "五月雨登校", tail: "そのサインを知る", accent: "#47745c", paper: "#edf4e4" },
  "school-morning-refusal": { lead: "学校に行きたくない", focus: "朝の最初の30分", tail: "どう関わる？", accent: "#b15b6b", paper: "#fce8e5" },
  "school-refusal-and-family": { lead: "不登校・行きづらさ", focus: "家族の気持ち", tail: "一人で抱えないために", accent: "#597b99", paper: "#eaf3f6" },
  "school-refusal-home-nursing": { lead: "不登校の子どもに", focus: "訪問看護", tail: "何ができる？", accent: "#ab6639", paper: "#fff1d9" },
  "sensory-sensitivity": { lead: "音・光・服のタグ", focus: "感覚過敏", tail: "暮らしやすい工夫", accent: "#6e6499", paper: "#f1ecf7" },
  "shusseki-atsukai": { lead: "家で学ぶ選択肢", focus: "出席扱い制度", tail: "制度を知ろう", accent: "#ad533f", paper: "#fff3df" },
  "siblings-care": { lead: "お兄ちゃんばっかり", focus: "きょうだい児", tail: "一人ひとりを大切に", accent: "#47745c", paper: "#edf4e4" },
  "sleep-rhythm": { lead: "夜眠れない子", focus: "睡眠リズム", tail: "整えるヒント", accent: "#b15b6b", paper: "#fce8e5" },
  "support-staff-psychiatric-visit-nursing-checklist": { lead: "地域の支援者へ", focus: "訪問看護チェック", tail: "検討時の整理に", accent: "#597b99", paper: "#eaf3f6" },
  "tantrum-response": { lead: "癇癪が起きたら", focus: "まず何をする？", tail: "前・最中・後の支援", accent: "#ab6639", paper: "#fff1d9" },
  "understanding-friends-feelings": { lead: "友達の気持ち", focus: "分からないとき", tail: "関わり方のヒント", accent: "#6e6499", paper: "#f1ecf7" },
  "what-is-psychiatric-visit-nursing": { lead: "在宅療養を支える", focus: "精神科訪問看護", tail: "できること", accent: "#ad533f", paper: "#fff3df" },
  "when-comparing-my-child": { lead: "うちの子だけ？", focus: "比べてしまうとき", tail: "焦らずその子らしく", accent: "#47745c", paper: "#edf4e4" },
  "when-parents-disagree-about-child": { lead: "子育ての考え方", focus: "夫婦で違うとき", tail: "話し合いのヒント", accent: "#b15b6b", paper: "#fce8e5" },
};

export function ColumnCard({ slug, frontmatter }: { slug: string; frontmatter: BlogFrontmatter }) {
  const cardTints: Record<string, string> = {
    "family-support-coordination-burden": "#fff1cf",
    "group-activities-developmental-traits": "#e5f2d9",
    "parent-anxiety-child-future": "#fbe2d9",
  };
  const tint = cardTints[slug] ?? categoryColors[frontmatter.category] ?? "#f9efd8";
  const photo = articlePhotos[slug];
  const cover = coverCopy[slug];
  return (
    <Link href={`/blog/${slug}`} className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-transparent text-[#49372d] shadow-[0_3px_12px_#6346240b] transition-all hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4" style={{ backgroundColor: photo ? "#fffdf9" : tint }}>
      {photo && cover ? (
        <div className="mx-3 mt-3 overflow-hidden rounded-[16px]">
          <div aria-hidden="true" className="relative isolate aspect-[16/10] overflow-hidden" style={{ backgroundColor: cover.paper, containerType: "inline-size" }}>
            <Image src={photo} alt="" width={768} height={576} unoptimized className="absolute inset-y-0 right-0 h-full w-[66%] object-cover transition-transform duration-300 group-hover:scale-[1.025]" style={{ objectPosition: cover.position ?? "center" }} />
            <div className="absolute inset-0" style={{ background: `linear-gradient(90deg, ${cover.paper} 0%, ${cover.paper} 32%, ${cover.paper}f0 43%, ${cover.paper}a0 52%, ${cover.paper}15 67%, transparent 80%)` }} />
            <div className="absolute inset-y-0 left-0 flex w-[62%] flex-col items-start justify-center gap-1 pl-[5%] pr-1 font-bold text-[#4b382e]">
              <span className="leading-[1.35]" style={{ fontSize: "clamp(.68rem, 4.3cqw, 1rem)" }}>{cover.lead}</span>
              <span className="break-words leading-[1.23] tracking-tight" style={{ color: cover.accent, fontSize: "clamp(1.05rem, 6.5cqw, 1.85rem)", WebkitTextStroke: "1px " + cover.paper, paintOrder: "stroke fill" }}>{cover.focus}</span>
              <span className="mt-1 leading-[1.4]" style={{ fontSize: "clamp(.68rem, 3.9cqw, .95rem)" }}>{cover.tail}</span>
              <span className="mt-1 h-[3px] w-9 rounded-full opacity-60" style={{ backgroundColor: cover.accent }} />
            </div>
          </div>
        </div>
      ) : null}
      <div className={photo ? "flex flex-1 flex-col gap-3 px-5 pb-5 pt-4" : "flex flex-1 flex-col gap-3 p-5 sm:p-6"}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="border-b-2 border-[#b5906a]/40 pb-1 text-xs font-bold text-[#624d3d]">{frontmatter.category}</span>
          {frontmatter.date && <time dateTime={frontmatter.date} className="text-xs text-[#715c4d]">{frontmatter.date.replace(/-/g, ".")}</time>}
        </div>
        <h3 className="text-[1.05rem] font-bold leading-[1.6] text-[#442f20] sm:text-[1.15rem]">{frontmatter.title}</h3>
        {!photo && <p className="line-clamp-2 text-sm leading-relaxed text-[#6e594b]">{frontmatter.excerpt}</p>}
        <span className="mt-auto flex items-center gap-2 pt-3 text-sm font-bold text-[#644630] underline decoration-[#a47c60]/60 underline-offset-4">続きを読む<ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" /></span>
      </div>
    </Link>
  );
}
