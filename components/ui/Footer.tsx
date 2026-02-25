'use client';

export const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-3">
      <div className="container mx-auto flex justify-between items-center">
        <p className="text-[10px]">©YUSUKE NOHARA</p>
        <nav className="flex gap-6 font-light">
          <a href="/works">Works</a>
          <a href="/introduction">Introduction</a>
          <a href="/practice-works">Practice Works</a>
          <a href="/technology">Technology</a>
          <a href="/contact">Contact</a>
        </nav>
        <button className="border border-white px-4 py-2">↑</button>
      </div>
    </footer>
  );
};
