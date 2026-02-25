'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Image from "next/image";

export const Header = () => {
  const pathname = usePathname();
  const isTopPage = pathname === '/';
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="flex justify-between items-center h-[6vh] p-3 pl-18 bg-myColor-gray6">
      <Image 
        src='/portfolio-logo8.svg'
        alt='main-logo' 
        width={150}
        height={50}
        className="w-80 h-auto"
      />


      {!isTopPage && (
        <button onClick={() => setIsOpen(!isOpen)}>
          {/* ハンバーガーアイコン */}
          <div className="space-y-1">
            <div className="w-6 h-0.5 bg-black"></div>
            <div className="w-6 h-0.5 bg-black"></div>
            <div className="w-6 h-0.5 bg-black"></div>
          </div>
        </button>
      )}
      {/* {isOpen && <MobileMenu />} */}
    </header>
  );
};