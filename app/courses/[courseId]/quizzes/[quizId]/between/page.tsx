"use client";

import { Button } from "@/components/ui/button";
import { 
  ChevronRight, 
  ChevronLeft,
  ArrowRight,
  BarChart3,
  ArrowLeft,
  Play
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { use } from "react";

// Mock data for quiz session
const quizSession = {
  id: 1,
  title: "Ch. 1-2 Design Book Reading",
  courseName: "Human-Computer Interaction",
  currentQuestion: 1,
  nextQuestion: 2,
  totalQuestions: 3,
  studentsAnswered: 15,
  totalStudents: 16
};

export default function QuizBetweenPage({ params }: { params: { courseId: string; quizId: string } }) {
  const router = useRouter();

  const handleNextQuestion = () => {
    console.log("Going to next question");
    // Check if this is the last question
    if (quizSession.currentQuestion >= quizSession.totalQuestions) {
      // Redirect to end of quiz screen
      router.push(`/courses/${params.courseId}/quizzes/${params.quizId}/end`);
    } else {
      // Go to next question
      router.push(`/courses/${params.courseId}/quizzes/${params.quizId}/live`);
    }
  };

  const handleViewResults = () => {
    console.log("Viewing question results");
    router.push(`/courses/${params.courseId}/quizzes/${params.quizId}/question-results`);
  };

  const handleGoBack = () => {
    console.log("Going back to previous question");
    router.push(`/courses/${params.courseId}/quizzes/${params.quizId}/live`);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Navbar */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/courses" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">Q</span>
                </div>
                <span className="text-2xl font-bold text-neutral-900">Quizzy</span>
              </Link>
            </div>
            <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
              <Image
                src="/avatar.png"
                alt="User Avatar"
                width={48}
                height={48}
                className="rounded-full"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-neutral-500 mb-6">
          <Link href="/courses" className="hover:text-neutral-700">Courses</Link>
          <ChevronRight className="w-4 h-4" />
          <span>{quizSession.courseName}</span>
          <ChevronRight className="w-4 h-4" />
          <Link href={`/courses/${params.courseId}`} className="hover:text-neutral-700">Quizzes</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-neutral-500">{quizSession.title}</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-neutral-900 font-medium">Live</span>
        </div>

        {/* Quiz Header */}
        <div className="mb-16">
          <h1 className="text-2xl font-semibold text-neutral-900 mb-2">
            {quizSession.title}
          </h1>
        </div>

        {/* Question Complete Status */}
        <div className="text-center mb-16">
          <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-4xl font-bold">✓</span>
            </div>
          </div>
          <h2 className="text-4xl font-semibold text-neutral-900 mb-4">
            Question {quizSession.currentQuestion} Complete
          </h2>
          <p className="text-xl text-neutral-600 mb-2">
            {quizSession.studentsAnswered} of {quizSession.totalStudents} students answered
          </p>
          <p className="text-lg text-neutral-500">
            Ready to move to the next question?
          </p>
        </div>

        {/* Action Buttons */}
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Demo Navigation */}
          <div className="flex justify-center mb-4">
            <Link href="/demo">
              <Button variant="outline" className="h-9 px-4 rounded-lg">
                <Play className="w-4 h-4 mr-2" />
                Demo Navigation
              </Button>
            </Link>
          </div>
          
          {/* Next Question Button */}
          <Button
            onClick={handleNextQuestion}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white text-3xl font-medium py-8 px-16 rounded-2xl h-auto"
          >
            {quizSession.currentQuestion >= quizSession.totalQuestions 
              ? "Finish Quiz" 
              : `Next Question (Q${quizSession.nextQuestion})`
            }
            <ArrowRight className="w-8 h-8 ml-4" />
          </Button>

          {/* View Results Button */}
          <Button
            onClick={handleViewResults}
            variant="outline"
            className="w-full text-3xl font-medium py-8 px-16 rounded-2xl h-auto border-2 shadow-sm"
          >
            <BarChart3 className="w-8 h-8 mr-4" />
            View Q{quizSession.currentQuestion} Results
          </Button>

          {/* Go Back Button */}
          <Button
            onClick={handleGoBack}
            variant="outline"
            className="w-full text-3xl font-medium py-8 px-16 rounded-2xl h-auto border-2 shadow-sm"
          >
            <ArrowLeft className="w-8 h-8 mr-4" />
            Go Back to Q{quizSession.currentQuestion}
          </Button>
        </div>

        {/* Progress Indicator */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-sm border border-neutral-200">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            <span className="text-sm font-medium text-neutral-700">
              Question {quizSession.currentQuestion} of {quizSession.totalQuestions}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
