"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Play,
  BarChart3,
  Users,
  Clock
} from "lucide-react";
import Link from "next/link";

export default function DemoQuizPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-neutral-900 mb-4">
            Quiz Demo Flow
          </h1>
          <p className="text-xl text-neutral-600">
            Test the complete quiz taking experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Quiz Launch */}
          <Card className="bg-white border-neutral-200 shadow-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Play className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                Launch Quiz
              </h3>
              <p className="text-neutral-600 mb-6">
                Start the quiz session with join code and QR code
              </p>
              <Link href="/courses/demo-course/quizzes/demo-quiz/launch">
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                  Launch Demo Quiz
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Live Quiz */}
          <Card className="bg-white border-neutral-200 shadow-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                Live Quiz Session
              </h3>
              <p className="text-neutral-600 mb-6">
                Take the quiz with timer and live results
              </p>
              <Link href="/courses/demo-course/quizzes/demo-quiz/live">
                <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                  Start Live Quiz
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Between Questions */}
          <Card className="bg-white border-neutral-200 shadow-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                Between Questions
              </h3>
              <p className="text-neutral-600 mb-6">
                Navigate between questions and view results
              </p>
              <Link href="/courses/demo-course/quizzes/demo-quiz/between">
                <Button className="w-full bg-green-500 hover:bg-green-600 text-white">
                  View Between Questions
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* End of Quiz */}
          <Card className="bg-white border-neutral-200 shadow-sm">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                End of Quiz
              </h3>
              <p className="text-neutral-600 mb-6">
                Quiz completion with summary and results
              </p>
              <Link href="/courses/demo-course/quizzes/demo-quiz/end">
                <Button className="w-full bg-purple-500 hover:bg-purple-600 text-white">
                  View End Screen
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Complete Flow Button */}
        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-r from-orange-500 to-purple-600 text-white border-0">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-4">
                Complete Quiz Flow
              </h3>
              <p className="text-lg mb-6 opacity-90">
                Experience the full quiz taking process from start to finish
              </p>
              <Link href="/courses/demo-course/quizzes/demo-quiz/launch">
                <Button className="bg-white text-orange-600 hover:bg-orange-50 text-lg px-8 py-3">
                  Start Complete Demo
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Flow Diagram */}
        <div className="mt-12">
          <h3 className="text-2xl font-semibold text-neutral-900 text-center mb-8">
            Quiz Flow
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-4 text-sm">
            <div className="bg-orange-100 text-orange-800 px-4 py-2 rounded-full">
              1. Launch Quiz
            </div>
            <div className="text-neutral-400">→</div>
            <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full">
              2. Live Quiz
            </div>
            <div className="text-neutral-400">→</div>
            <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full">
              3. Between Questions
            </div>
            <div className="text-neutral-400">→</div>
            <div className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full">
              4. End of Quiz
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
