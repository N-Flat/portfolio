'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from './button';
import { Card } from './card';
import { cn } from '@/lib/utils';

export const Navigation = () => {
  const pathname = usePathname();

  const navItems = [
    { href: '/introduction', label: 'Introduction', text: '自己紹介と経歴'},
    { href: '/works', label: 'Works', text: '作品一覧'},
    { href: '/technology', label: 'Technology', text: '現在学習中の技術'},
    { href: '/history', label: 'History', text: '学習の過程'},
    { href: '/practice-works', label: 'Practice', text: '学習目的で制作した作品' },
    { href: '/contact', label: 'Contact', text: '個人email、電話番号、学校'},
  ];

  return (
    <aside className="w-[24vw] p-[2.5%] pt-[6vh] bg-myColor-gray4 text-center">
      <nav className="grid grid-cols-1 gap-[5vh] min-h-[80vh] pt-[1vh] pb-[1vh] justify-items-center">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Button key={item.href} className={cn("relative h-[9.2vh] w-[19vw] max-w-[310px] bg-myColor-gray5 translate-y-[3px] translate-x-[3px] hover:translate-y-[5px]",isActive && "bg-myColor-gray6")} asChild>
              <Link href={item.href} className="block">
                <Card className={cn("absolute gap-0 w-full h-[100%] p-3 bottom-0 right-0 translate-y-[-6px] translate-x-[-6px] bg-myColor-gray1",isActive && "bg-myColor-gray6 text-white")}>
                  <div className="mt-auto mb-auto"><h2 className="text-[3.7vh] text-shadow-xs font-black leading-none">{item.label}</h2><p className="p-0 pt-[8px] font-medium text-[1.5vh] leading-none">{item.text}</p></div>
                </Card>
              </Link>
            </Button>
          );
        })}
      </nav>
    </aside>
  );
};