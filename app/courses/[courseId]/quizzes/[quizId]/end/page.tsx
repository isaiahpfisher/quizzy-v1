"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ChevronRight, 
  BarChart3,
  ArrowLeft,
  CheckCircle,
  Users,
  Clock,
  Trophy,
  PlayIcon
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Mock data for quiz completion
const quizCompletion = {
  id: 1,
  title: "Ch. 1-2 Design Book Reading",
  courseName: "Human-Computer Interaction",
  totalQuestions: 16,
  completedQuestions: 16,
  totalStudents: 16,
  studentsCompleted: 15,
  averageScore: 78,
  totalTime: "12:34",
  completionRate: 94
};

export default function QuizEndPage({ params }: { params: { courseId: string; quizId: string } }) {
  const router = useRouter();

  const handleViewResults = () => {
    console.log("Viewing results summary");
    router.push(`/courses/${params.courseId}/quizzes/${params.quizId}/results`);
  };

  const handleGoBack = () => {
    console.log("Going back to last question");
    router.push(`/courses/${params.courseId}/quizzes/${params.quizId}/between`);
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
          <span>{quizCompletion.courseName}</span>
          <ChevronRight className="w-4 h-4" />
          <Link href={`/courses/${params.courseId}`} className="hover:text-neutral-700">Quizzes</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-neutral-500">{quizCompletion.title}</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-neutral-900 font-medium">Live</span>
        </div>

        {/* Quiz Header */}
        <div className="mb-16">
          <h1 className="text-2xl font-semibold text-neutral-900 mb-2">
            {quizCompletion.title}
          </h1>
        </div>

        {/* End of Quiz Title */}
        <div className="text-center mb-16">
          <h2 className="text-6xl font-semibold text-neutral-900 mb-8">
            End of Quiz
          </h2>
          
          {/* Completion Celebration */}
          <div className="w-32 h-32 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center">
              <Trophy className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>

        {/* Quiz Statistics */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card className="bg-white border-neutral-200 shadow-sm">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="text-3xl font-bold text-neutral-900 mb-1">
                    {quizCompletion.completedQuestions}
                  </div>
                  <div className="text-sm text-neutral-500">Questions Completed</div>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="text-3xl font-bold text-neutral-900 mb-1">
                    {quizCompletion.studentsCompleted}
                  </div>
                  <div className="text-sm text-neutral-500">Students Completed</div>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Trophy className="w-8 h-8 text-orange-600" />
                  </div>
                  <div className="text-3xl font-bold text-neutral-900 mb-1">
                    {quizCompletion.averageScore}%
                  </div>
                  <div className="text-sm text-neutral-500">Average Score</div>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-8 h-8 text-purple-600" />
                  </div>
                  <div className="text-3xl font-bold text-neutral-900 mb-1">
                    {quizCompletion.totalTime}
                  </div>
                  <div className="text-sm text-neutral-500">Total Time</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Demo Navigation */}
          <div className="flex justify-center mb-4">
            <Link href="/demo">
              <Button variant="outline" className="h-9 px-4 rounded-lg">
                <PlayIcon className="w-4 h-4 mr-2" />
                Demo Navigation
              </Button>
            </Link>
          </div>
          
          {/* View Results Summary Button */}
          <Button
            onClick={handleViewResults}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white text-3xl font-medium py-8 px-16 rounded-2xl h-auto"
          >
            View Results Summary
            <BarChart3 className="w-8 h-8 ml-4" />
          </Button>

          {/* Go Back Button */}
          <Button
            onClick={handleGoBack}
            variant="outline"
            className="w-full text-3xl font-medium py-8 px-16 rounded-2xl h-auto border-2 shadow-sm"
          >
            <ArrowLeft className="w-8 h-8 mr-4" />
            Go Back to Q{quizCompletion.completedQuestions}
          </Button>
        </div>

        {/* Completion Message */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-6 py-3 rounded-full text-lg font-medium">
            <CheckCircle className="w-5 h-5" />
            Quiz Successfully Completed
          </div>
          <p className="mt-4 text-lg text-neutral-600">
            Great job! All {quizCompletion.completedQuestions} questions have been completed.
          </p>
        </div>
      </div>
    </div>
  );
}
