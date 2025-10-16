"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

// 헤더 컴포넌트
export default function Header() {
  const router = useRouter();

  return (
    <header className="border-b border-system-violet-1">
      <div className="px-4 md:px-6 lg:px-20 py-4">
        <Image
          src="/title.png"
          alt="do it!"
          onClick={() => router.push("/")}
          width={160}
          height={40}
          priority
          className="hidden md:block w-20 md:w-32 lg:w-40 hover:cursor-pointer"
        />

        <Image
          src="/title-small.png"
          alt="do it!"
          onClick={() => router.push("/")}
          width={160}
          height={40}
          priority
          className="block md:hidden w-12 hover:cursor-pointer"
        />
      </div>
    </header>
  );
}
