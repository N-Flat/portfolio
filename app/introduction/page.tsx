'use client';

import { useEffect, useRef } from "react";
import { Card, CardHeader, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Introduction() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTarget = useRef(0);
  const isAnimating = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault(); // デフォルトのスクロールを無効化
      scrollTarget.current += e.deltaY; // スクロールの勢いを蓄積

      const maxScroll = el.scrollHeight - el.clientHeight;
      if (scrollTarget.current < 0) scrollTarget.current = 0;
      if (scrollTarget.current > maxScroll) scrollTarget.current = maxScroll;

      animateScroll();
    };

    const animateScroll = () => {
      if (isAnimating.current) return;
      isAnimating.current = true;

      const step = () => {
        const el = containerRef.current;
        if (!el) return;

        const diff = scrollTarget.current - el.scrollTop;
        el.scrollTop += diff * 0.1; // 慣性具合を調整（0.05〜0.15くらいで試してOK）

        if (Math.abs(diff) > 0.5) {
          requestAnimationFrame(step);
        } else {
          isAnimating.current = false;
        }
      };

      requestAnimationFrame(step);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div
      ref={containerRef}
      className="overflow-y-scroll hidden-scrollbar flex"
    >
      <div className="h-full w-[52vw] justify-center items-center flex">
      <Card className="w-[90%] max-w-[800px] text-left shadow-md border border-gray-200">
        <div className="flex flex-wrap">
          <CardHeader className="w-[30%] pr-0 bg-myColor-gray2">
              <Image 
                src='/nohara.jpg'
                alt="証明写真"
                width={200}
                height={400}
                className=""
              />
          </CardHeader>
          <CardContent className="w-[70%] items-center flex items-center bg-myColor-gray2">
            <div className="flex-none w-full">
              <CardTitle className="text-3xl font-bold tracking-tight pb-2">野原 裕介</CardTitle>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                2004年12月15日生まれ。<br />
                HAL東京IT学部Web学科所属。<br />
                phpとデータベースを利用したバックエンド開発を中心に学習しています。<br />
                また、ReactやNext.jsなどのフロントエンド技術も取り入れシステム全体を見通した開発を意識しています。<br />
                本サイトはNext.jsを用いて制作しました。
              </p>
            </div>
          </CardContent>
          <CardFooter className="flex pt-3 justify-center gap-3 block">
            <div className="pb-5">
              <h1 className="text-2xl pb-2 font-medium">経歴</h1>
                <ul>
                  <li><span className="pr-10">2017</span>明治大学附属中野中学校入学</li>
                  <li><span className="pr-10">2023</span>明治大学附属中野高等学校卒業</li>
                  <li><span className="pr-10">2025</span>HAL東京入学</li>
                  <li><span className="pr-10">2027</span>HAL東京卒業予定</li>
                </ul>
            </div>
            <div className="pb-5">
              <h1 className="text-2xl pb-2 font-medium">志望職種</h1>
                <p>システムエンジニア</p>
            </div>
            <div className="pb-5">
              <h1 className="text-2xl pb-2 font-medium">経験のある言語・技術</h1>
                <ul>
                  <li><span className="pr-10 inline-block w-30">言語</span>php、JavaScript、Python、（HTML、CSS）、（SQL）</li>
                  <li><span className="pr-10 inline-block w-30">フレームワーク</span>Laravel（php）、Next.js、TailwindCSS</li>
                  <li><span className="pr-10 inline-block w-30">ライブラリ</span>React、shadcn/ui</li>
                  <li><span className="pr-10 inline-block w-30">ツール・環境</span>VS code、Anaconda、MySQL、photoshop、illustLater</li>
                </ul>
            </div>
          </CardFooter>
        </div>
      </Card>
      </div>
      <div className="h-full w-[24vw] items-center flex-none flex">
        <h1 className="mr-auto ml-auto font-black text-5xl">Introduction</h1>
      </div>
    </div>
  );
}