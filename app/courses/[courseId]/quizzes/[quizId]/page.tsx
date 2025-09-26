"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronRight, 
  Edit, 
  MoreHorizontal, 
  Play,
  Clock,
  Users,
  BookOpen,
  CheckCircle
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Mock data for quiz
const quiz = {
  id: 1,
  title: "Ch. 1-2 Design Book Reading",
  description: "Minim proident minim aliquip amet dolor ullamco sit consequat qui elit anim tempor pariatur in voluptate. Ex cillum sunt anim do irure minim in id ex. Eiusmod mollit laborum quis sunt.",
  courseName: "Human-Computer Interaction",
  status: "Completed", // Changed to show results view
  questions: 3,
  timeLimit: "5 minutes",
  students: 13,
  completedStudents: 12,
  averageScore: 78,
  graded: true,
  anonymous: false,
  liveResults: false,
  autoAdvance: true,
  timerLength: 45
};

export default function QuizDetailPage({ params }: { params: { courseId: string; quizId: string } }) {
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  const handleLaunchQuiz = () => {
    // Handle quiz launch logic
    console.log("Launching quiz:", quiz.id);
  };

  const handleEditQuiz = () => {
    // Navigate to edit quiz page
    console.log("Editing quiz:", quiz.id);
  };

  const handleMoreActions = () => {
    setIsMoreMenuOpen(!isMoreMenuOpen);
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
          <span>{quiz.courseName}</span>
          <ChevronRight className="w-4 h-4" />
          <Link href={`/courses/${params.courseId}`} className="hover:text-neutral-700">Quizzes</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-neutral-900 font-medium">{quiz.title}</span>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-5xl font-semibold text-neutral-900 mb-4">{quiz.title}</h1>
              <p className="text-neutral-500 text-lg max-w-3xl">{quiz.description}</p>
            </div>
            
            {/* Action Buttons */}
            <div className="flex items-center gap-3 ml-8">
              <Link href="/demo">
                <Button variant="outline" className="h-9 px-4 rounded-lg border-neutral-200 hover:bg-neutral-50">
                  <Play className="w-4 h-4 mr-2" />
                  Demo Nav
                </Button>
              </Link>
              <Button
                onClick={handleEditQuiz}
                variant="outline"
                className="h-9 px-4 rounded-lg border-neutral-200 hover:bg-neutral-50"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
              
              <div className="relative">
                <Button
                  onClick={handleMoreActions}
                  variant="outline"
                  className="h-9 px-4 rounded-lg border-neutral-200 hover:bg-neutral-50"
                >
                  <MoreHorizontal className="w-4 h-4 mr-2" />
                  More
                </Button>
                
                {isMoreMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-neutral-200 rounded-lg shadow-lg z-10">
                    <div className="py-2">
                      <button className="w-full px-4 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-50">
                        Duplicate Quiz
                      </button>
                      <button className="w-full px-4 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-50">
                        Export Results
                      </button>
                      <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50">
                        Delete Quiz
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Quiz Status and Info */}
        <div className="mb-12">
          <div className="flex items-center gap-6 mb-8">
            <Badge 
              variant="secondary" 
              className={`px-3 py-1 text-sm ${
                quiz.status === "Ready to Launch" 
                  ? "bg-green-100 text-green-800" 
                  : quiz.status === "Completed"
                  ? "bg-blue-100 text-blue-800"
                  : "bg-yellow-100 text-yellow-800"
              }`}
            >
              <CheckCircle className="w-4 h-4 mr-1" />
              {quiz.status}
            </Badge>
            
            <div className="flex items-center gap-4 text-sm text-neutral-600">
              <div className="flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                <span>{quiz.questions} Questions</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{quiz.timeLimit}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{quiz.students} Students</span>
              </div>
              {quiz.status === "Completed" && (
                <>
                  <div className="flex items-center gap-1">
                    <CheckCircle className="w-4 h-4" />
                    <span>{quiz.completedStudents} Completed</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="font-medium text-green-600">{quiz.averageScore}% Avg</span>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Quiz Settings Summary */}
          <div className="bg-white border border-neutral-200 rounded-lg p-6 mb-8">
            <h3 className="text-lg font-medium text-neutral-900 mb-4">Quiz Settings</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-sm">
                <div className="text-neutral-500">Graded</div>
                <div className="font-medium text-neutral-900">
                  {quiz.graded ? "Yes" : "No"}
                </div>
              </div>
              <div className="text-sm">
                <div className="text-neutral-500">Anonymous</div>
                <div className="font-medium text-neutral-900">
                  {quiz.anonymous ? "Yes" : "No"}
                </div>
              </div>
              <div className="text-sm">
                <div className="text-neutral-500">Live Results</div>
                <div className="font-medium text-neutral-900">
                  {quiz.liveResults ? "Yes" : "No"}
                </div>
              </div>
              <div className="text-sm">
                <div className="text-neutral-500">Auto-Advance</div>
                <div className="font-medium text-neutral-900">
                  {quiz.autoAdvance ? `${quiz.timerLength}s` : "No"}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center">
          {quiz.status === "Completed" ? (
            <div className="flex gap-4">
              <Link href={`/courses/${params.courseId}/quizzes/${params.quizId}/results`}>
                <Button className="bg-orange-500 hover:bg-orange-600 text-white text-lg font-medium px-8 py-3 rounded-lg h-12">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  View Results
                </Button>
              </Link>
              <Link href={`/courses/${params.courseId}/quizzes/${params.quizId}/launch`}>
                <Button
                  variant="outline"
                  className="text-lg font-medium px-8 py-3 rounded-lg h-12 border-2"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Launch Again
                </Button>
              </Link>
            </div>
          ) : (
            <Link href={`/courses/${params.courseId}/quizzes/${params.quizId}/launch`}>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white text-2xl font-medium px-16 py-8 rounded-2xl h-auto min-h-[106px] w-full max-w-[527px]">
                <Play className="w-8 h-8 mr-4" />
                Launch Quiz
              </Button>
            </Link>
          )}
        </div>

        {/* Quiz Preview/Questions Section */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-neutral-900 mb-6">Quiz Preview</h2>
          <div className="bg-white border border-neutral-200 rounded-lg p-6">
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-neutral-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-neutral-900 mb-2">Quiz Questions</h3>
              <p className="text-neutral-500 mb-6">
                This quiz contains {quiz.questions} questions. Click "Launch Quiz" above to start the quiz session.
              </p>
              <div className="flex justify-center gap-4">
                <Button variant="outline" onClick={handleEditQuiz} className="h-10 px-6 rounded-lg">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Questions
                </Button>
                <Button variant="outline" className="h-10 px-6 rounded-lg">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Preview Quiz
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Click outside to close more menu */}
      {isMoreMenuOpen && (
        <div 
          className="fixed inset-0 z-0" 
          onClick={() => setIsMoreMenuOpen(false)}
        />
      )}
    </div>
  );
}
