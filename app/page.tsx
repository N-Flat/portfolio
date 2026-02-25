'use client';

import Link from "next/link";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { Work } from "@prisma/client";
import Image from "next/image";

export default function Home() {
  //phpでいうworks = [];の状態。setWorksにデータを入れると
  //画面が更新され、worksにsetWorksの引数が入る。
  const [works, setWorks] = useState<Work[]>([]);

  useEffect(() => {
    fetch('/api/works')
      .then(res => res.json()) //jsonに変換
      .then(data => setWorks(data)); //ここでworksにデータが入る
  }, [])
}



