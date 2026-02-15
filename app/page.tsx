import React from 'react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-[#121212] font-sans antialiased">
      
     {/* 1. ファーストビュー (Hero Section) */}
     <section className="h-screen flex flex-col justify-center px-8 max-w-6xl mx-auto relative overflow-hidden">
  
      {/* ▼▼▼ ここから：背景動画の追加 ▼▼▼ */}
      <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-white/80 z-10"></div>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-50 grayscale" // 白黒にして透明度を下げる
        >
          <source src="/bg-video.mp4" type="video/mp4" />
        </video>
    </div>

  {/* コンテンツ（z-indexで動画より前に出す） */}
  <div className="z-20 relative">
    <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
      SCIENCE <br />
      <span className="text-gray-300">INTEGRATION.</span>
    </h1>
          <p className="text-xl md:text-2xl font-medium max-w-xl leading-relaxed border-l-4 border-black pl-6">
            科学技術を起点に、<br />
            研究・事業・政策をつなぐ。小泉剛愼
          </p>
          <p className="mt-4 text-gray-500 text-lg">研究で終わらせない。技術を、社会に実装するためのインテグレーション。</p>
        </div>
        
        {/* 抽象図のプレースホルダ（背景的に配置） */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-10 hidden lg:block">
          <div className="w-[500px] h-[500px] border-[1px] border-black rounded-full flex items-center justify-center">
            <div className="w-[300px] h-[300px] border-[1px] border-black rounded-full animate-pulse"></div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <span className="text-xs tracking-widest uppercase font-mono text-gray-400">Scroll Down</span>
        </div>
      </section>

      {/* 2. 自己定義セクション (What I Do) - テキスト量：中 / 読了時間：10秒 */}
      <section className="py-32 bg-[#fafafa] px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-sm font-mono tracking-[0.3em] uppercase text-gray-400 mb-12">01. What I Do</h2>
          <div className="space-y-8">
            <h3 className="text-3xl md:text-4xl font-bold leading-tight">
              私は、科学技術を破壊的イノベーションの核に据え、アカデミア・ビジネス・政策を横断して社会実装まで設計するインテグレーターです。
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm text-gray-600">
              <div className="p-4 border-l border-gray-200">技術の可能性を、研究室の外へ持ち出す。</div>
              <div className="p-4 border-l border-gray-200">社会課題・制度・市場を踏まえて設計する。</div>
              <div className="p-4 border-l border-gray-200">実装までの「断絶」を埋める。</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 構造提示セクション (Three Domains) - テキスト量：中 / 横並びで構造化 */}
      <section className="py-32 px-8 max-w-6xl mx-auto">
        <h2 className="text-sm font-mono tracking-[0.3em] uppercase text-gray-400 mb-16">02. Three Domains I Work In</h2>
        <div className="grid md:grid-cols-3 gap-16">
          {/* Academia / Origin セクションの書き換え案 */}
<div className="grid md:grid-cols-2 gap-12 items-start py-12">
  <div className="order-2 md:order-1">
    <h2 className="text-2xl font-bold border-b-2 border-black inline-block mb-6">Academia / Origin</h2>
    <p className="text-gray-600 leading-relaxed">
      高校時代の研究を通じ、「問いの立て方」が成果の質を決定することを体感。
      構造が機能を生むという原理への関心は、現在の東京大学での学びや、未来ビジョン研究センターでの活動にも一貫して流れています。
    </p>
    <div className="mt-6 bg-gray-50 p-6 rounded-sm border-l-4 border-black italic text-sm text-gray-500">
      「専門知を、いかにして社会の解像度を上げるための武器に変えるか」という問いが、私の活動の基盤です。
    </div>
  </div>

  {/* ここに研究発表の画像を配置 */}
  <div className="order-1 md:order-2">
    <div className="relative aspect-video w-full shadow-2xl rounded-sm overflow-hidden group">
      <Image
        src="/presentation.jpg" // 保存したファイル名
        alt="研究発表の様子"
        fill
        className="object-cover grayscale group-hover:grayscale-0 transition duration-700 ease-in-out"
      />
      {/* キャプションを右下に配置 */}
      <div className="absolute bottom-0 right-0 bg-black text-white text-[10px] px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">
        Research Presentation
      </div>
    </div>
  </div>
</div>
          {/* Business */}
          <div className="group">
            <h3 className="text-xl font-bold mb-4 flex items-baseline">
              Business <span className="ml-2 text-xs text-gray-400 font-normal">社会実装・持続可能性</span>
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">技術をプロダクト・事業として成立させ、現場に届ける。</p>
            <div className="flex flex-wrap gap-2">
              {['フォグトラップ', '教育事業', '現場実装'].map(tag => (
                <span key={tag} className="text-[10px] px-2 py-1 bg-gray-100 rounded tracking-wider uppercase">{tag}</span>
              ))}
            </div>
          </div>
          {/* Policy */}
          <div className="group">
            <h3 className="text-xl font-bold mb-4 flex items-baseline">
              Policy <span className="ml-2 text-xs text-gray-400 font-normal">制度設計・マクロ視点</span>
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">技術が社会に届くための制度・構造を考える。</p>
            <div className="flex flex-wrap gap-2">
              {['経済安全保障', '産業政策', '制度設計'].map(tag => (
                <span key={tag} className="text-[10px] px-2 py-1 bg-gray-100 rounded tracking-wider uppercase">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. インテグレーション強調セクション (Why Integration Matters) */}
      <section className="py-32 bg-black text-white px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-sm font-mono tracking-[0.3em] uppercase text-gray-500 mb-12">03. Why Integration Matters</h2>
          <div className="relative inline-block mb-12">
            {/* ここに図解（CSSで簡易的に表現） */}
            <div className="w-64 h-64 border border-gray-700 rounded-full flex items-center justify-center relative">
              <div className="absolute -top-4 bg-black border border-white px-3 py-1 text-xs">Academia</div>
              <div className="absolute -bottom-4 bg-black border border-white px-3 py-1 text-xs">Business</div>
              <div className="absolute -left-12 top-1/2 bg-black border border-white px-3 py-1 text-xs">Policy</div>
              <div className="w-24 h-24 bg-white text-black rounded-full flex items-center justify-center font-bold text-[10px] text-center p-2">
                SCIENCE & TECH
              </div>
            </div>
          </div>
          <p className="text-xl md:text-2xl leading-relaxed text-gray-300 max-w-2xl mx-auto">
            多くのプロジェクトは、研究・事業・政策のどこかで分断されます。<br />
            私はその“間”に入り、技術が社会に届くまでを一気通貫で設計します。
          </p>
        </div>
      </section>

      {/* 5. 具体活動セクション (Selected Works) - テキスト量：多 */}
      <section className="py-32 px-8 max-w-6xl mx-auto">
        <h2 className="text-sm font-mono tracking-[0.3em] uppercase text-gray-400 mb-16">04. Selected Works</h2>
        <div className="grid gap-12">
          {/* Card 1 */}
          <div className="border-b border-gray-100 pb-12 flex flex-col md:flex-row justify-between items-start gap-8 hover:bg-gray-50 transition p-4">
            <div className="max-w-xl">
              <div className="flex gap-2 mb-4">
                <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full font-bold">Business</span>
                <span className="text-[10px] bg-green-100 text-green-600 px-2 py-0.5 rounded-full font-bold">Academia</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">フォグトラップ：環境技術の社会実装</h3>
              <p className="text-gray-500 text-sm leading-relaxed">水資源不足に対する破壊的ソリューションとしてのフォグトラップ。技術検証から持続可能な経済モデルの構築までを担当。</p>
            </div>
            <button className="text-sm font-bold border-b-2 border-black">View Project</button>
          </div>
          {/* Card 2 */}
          <div className="border-b border-gray-100 pb-12 flex flex-col md:flex-row justify-between items-start gap-8 hover:bg-gray-50 transition p-4">
            <div className="max-w-xl">
              <div className="flex gap-2 mb-4">
                <span className="text-[10px] bg-purple-100 text-purple-600 px-2 py-0.5 rounded-full font-bold">Policy</span>
                <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full font-bold">Business</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">技能実習生・制度の構造設計</h3>
              <p className="text-gray-500 text-sm leading-relaxed">単なる労働力確保ではない、技術移転と人権を両立させるための制度的アプローチと市場インセンティブの再設計。</p>
            </div>
            <button className="text-sm font-bold border-b-2 border-black">View Project</button>
          </div>
        </div>
      </section>

      {/* 6. 思想・価値観 (Core Belief) */}
      <section className="py-32 px-8 bg-[#fafafa]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-sm font-mono tracking-[0.3em] uppercase text-gray-400 mb-12">05. Core Belief</h2>
          <blockquote className="text-3xl font-bold leading-tight italic">
            “科学技術は、社会を豊かにするためにある。<br className="hidden md:block" />
            だからこそ、研究で終わらせず、実装されるところまで責任を持ちたい。”
          </blockquote>
        </div>
      </section>

      {/* 7. フッター */}
      <footer className="py-20 px-8 border-t border-gray-100">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-bold tracking-tighter text-xl text-gray-400">KOIZUMI.DEV</div>
          <div className="flex gap-8 text-sm font-medium">
            <a href="#" className="hover:underline">About</a>
            <a href="#" className="hover:underline">Works</a>
            <a href="mailto:contact@example.com" className="hover:underline">Contact</a>
          </div>
          <div className="text-xs text-gray-300 font-mono italic">
            © 2026 TAKANORI KOIZUMI. ALL RIGHTS ARCHITECTED.
          </div>
        </div>
      </footer>
    </div>
  );
}