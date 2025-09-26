import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Users, GraduationCap, Play } from "lucide-react";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-sm">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg"></div>
          </div>
          <h1 className="text-3xl font-semibold text-black">Quizzy</h1>
        </div>
        
        <div className="text-center sm:text-left">
          <h2 className="text-2xl font-semibold mb-4">Welcome to Quizzy</h2>
          <p className="text-gray-600 mb-6 max-w-md">
            Interactive quiz platform for students and instructors. Join quizzes instantly or create and manage your own.
          </p>
        </div>

        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <Link href="/student">
            <Button className="bg-orange-500 hover:bg-orange-600 text-white h-12 px-8 rounded-lg flex items-center gap-2">
              <Users className="w-5 h-5" />
              Student Portal
            </Button>
          </Link>
          <Link href="/courses">
            <Button variant="outline" className="h-12 px-8 rounded-lg flex items-center gap-2">
              <GraduationCap className="w-5 h-5" />
              Professor Portal
            </Button>
          </Link>
        </div>

        <div className="flex gap-3 items-center flex-col sm:flex-row">
          <Link href="/demo">
            <Button variant="outline" className="h-10 px-6 rounded-lg flex items-center gap-2">
              <Play className="w-4 h-4" />
              Demo Navigation
            </Button>
          </Link>
        </div>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <Link href="/courses" className="flex items-center gap-2 hover:underline hover:underline-offset-4">
          <GraduationCap className="w-4 h-4" />
          Instructor Dashboard
        </Link>
        <Link href="/student" className="flex items-center gap-2 hover:underline hover:underline-offset-4">
          <Users className="w-4 h-4" />
          Student Portal
        </Link>
        <Link href="/demo" className="flex items-center gap-2 hover:underline hover:underline-offset-4">
          <Play className="w-4 h-4" />
          Demo Navigation
        </Link>
      </footer>
    </div>
  );
}
