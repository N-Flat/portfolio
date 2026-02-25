'use client';

import Link from "next/link";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import { Work } from "@prisma/client";
import Image from "next/image";

export default function Works() {
  //phpでいうworks = [];の状態。setWorksにデータを入れると
  //画面が更新され、worksにsetWorksの引数が入る。
  const [largeWorks, setLargeWorks] = useState<Work[]>([]);
  const [smallWorks, setSmallWorks] = useState<Work[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTarget = useRef(0);
  const isAnimating = useRef(false);

  useEffect(() => {
    fetch('/api/works')
      .then(res => res.json()) //jsonに変換
      .then(data => {
        setLargeWorks(data.large);
        setSmallWorks(data.small);
      }); //ここでworksにデータが入る
  }, [])

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      scrollTarget.current += e.deltaY; // ← 蓄積して慣性っぽく
      const maxScroll = el.scrollWidth - el.clientWidth;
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

        // 現在位置と目標の差をなめらかに埋めていく
        const diff = scrollTarget.current - el.scrollLeft;
        el.scrollLeft += diff * 0.1; // ← 0.1 を小さくするともっとヌルヌル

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
    <div ref={containerRef} className="overflow-x-scroll flex hidden-scrollbar">
      <div className="h-full w-[30vw] items-center flex-none flex">
        <h1 className="mr-auto ml-auto font-black text-5xl">Works</h1>
      </div>
      {largeWorks.map(work => (
        <div key={work.id} className="h-full p-5 items-center flex-none flex">

          <Card  
            className={`h-[50vh] w-[70vh] overflow-hidden relative pt-0 gap-1`}
          >
            <div className='relative h-[73%]'>
              <Image 
                src={work.image} 
                alt={work.title} 
                fill
                className="object-cover"
              />
            </div>
            <div className="p-2 h-[27%] line-clamp-3">
              <CardHeader className="p-1">
                <CardTitle className="break-all text-3xl">{work.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-1">
                <CardDescription className="break-all line-clamp-3 text-xl">{work.description}</CardDescription>
              </CardContent>
              <div className="p-1">
                {work.tech}
              </div>
            </div>
            
          </Card>
        </div>
        
      ))}

      {Array.from({ length: Math.ceil(smallWorks.length / 2) }).map((_, i) => {
      const first = smallWorks[i * 2];
      const second = smallWorks[i * 2 + 1];

      return (
        <div
          key={i}
          className="h-full p-5 flex-none flex flex-col justify-center items-center gap-6"
        >
          {[first, second].map(
            (work) =>
              work && (
                <Card key={work.id} className="w-[38vh]  p-0 overflow-hidden relative gap-0">
                  <div className="relative min-h-[18.7vh]">
                    <Image
                      src={work.image}
                      alt={work.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-2">
                    <CardHeader className="p-1 gap-0">
                      <CardTitle className="break-all text-xl">{work.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-1">
                      <CardDescription className="break-all line-clamp-3">
                        {work.description}
                      </CardDescription>
                    </CardContent>
                    <div className="p-1">
                      {work.tech}
                    </div>
                  </div>
                </Card>
              )
          )}
        </div>
      );
    })}
    </div>
  );
}

