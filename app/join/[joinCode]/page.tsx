"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  ChevronRight, 
  Play, 
  Users,
  Clock,
  BookOpen,
  CheckCircle
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// Mock data for quiz based on join code
const getQuizByJoinCode = (joinCode: string) => {
  // In a real app, this would fetch from your API
  if (joinCode === "148210") {
    return {
      id: 1,
      title: "Ch. 1-2 Design Book Reading",
      description: "Minim proident minim aliquip amet dolor ullamco sit consequat qui elit anim tempor pariatur in voluptate. Ex cillum sunt anim do irure minim in id ex. Eiusmod mollit laborum quis sunt.",
      courseName: "Human-Computer Interaction",
      instructor: "Professor David North",
      questions: 16,
      timeLimit: "45 minutes",
      graded: true,
      studentsJoined: 16,
      status: "Waiting to Start"
    };
  }
  return null;
};

export default function JoinQuizPage({ params }: { params: { joinCode: string } }) {
  const router = useRouter();
  const [studentName, setStudentName] = useState("");
  const [isJoining, setIsJoining] = useState(false);
  const [quiz, setQuiz] = useState<any>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const quizData = getQuizByJoinCode(params.joinCode);
    if (quizData) {
      setQuiz(quizData);
    } else {
      setError("Invalid join code. Please check the code and try again.");
    }
  }, [params.joinCode]);

  const handleJoinQuiz = async () => {
    if (!studentName.trim()) {
      setError("Please enter your name to join the quiz.");
      return;
    }

    setIsJoining(true);
    
    // Simulate joining the quiz
    setTimeout(() => {
      console.log(`Student ${studentName} joined quiz ${quiz?.id}`);
      // In a real app, you would redirect to the quiz session
      router.push(`/quiz/${quiz?.id}/session?student=${encodeURIComponent(studentName)}`);
    }, 1000);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-red-600 text-2xl">⚠️</span>
            </div>
            <h1 className="text-2xl font-semibold text-neutral-900 mb-2">
              Invalid Join Code
            </h1>
            <p className="text-neutral-600 mb-6">{error}</p>
            <Button
              onClick={() => router.push("/")}
              className="w-full"
            >
              Go Home
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-neutral-600">Loading quiz...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">Q</span>
              </div>
              <span className="text-2xl font-bold text-neutral-900">Quizzy</span>
            </Link>
            <div className="text-sm text-neutral-500">
              Join Code: <span className="font-mono font-medium">{params.joinCode}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Quiz Information */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-semibold text-neutral-900 mb-4">
            {quiz.title}
          </h1>
          <p className="text-lg text-neutral-600 mb-2">
            {quiz.courseName} • {quiz.instructor}
          </p>
          <p className="text-neutral-500 max-w-2xl mx-auto">
            {quiz.description}
          </p>
        </div>

        {/* Quiz Details Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-sky-100 border-sky-500 border-2 rounded-2xl">
            <CardContent className="p-6 text-center">
              <BookOpen className="w-12 h-12 text-neutral-900 mx-auto mb-4" />
              <h3 className="text-2xl font-medium text-neutral-900">
                {quiz.questions} Questions
              </h3>
            </CardContent>
          </Card>

          <Card className="bg-sky-100 border-sky-500 border-2 rounded-2xl">
            <CardContent className="p-6 text-center">
              <Clock className="w-12 h-12 text-neutral-900 mx-auto mb-4" />
              <h3 className="text-2xl font-medium text-neutral-900">
                {quiz.timeLimit}
              </h3>
            </CardContent>
          </Card>

          <Card className="bg-sky-100 border-sky-500 border-2 rounded-2xl">
            <CardContent className="p-6 text-center">
              <Users className="w-12 h-12 text-neutral-900 mx-auto mb-4" />
              <h3 className="text-2xl font-medium text-neutral-900">
                {quiz.studentsJoined} Joined
              </h3>
            </CardContent>
          </Card>
        </div>

        {/* Join Form */}
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-semibold text-neutral-900 mb-2">
                Join the Quiz
              </h2>
              <p className="text-neutral-600">
                Enter your name to join the quiz session
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="studentName" className="text-sm font-medium text-neutral-700">
                  Your Name
                </Label>
                <Input
                  id="studentName"
                  type="text"
                  placeholder="Enter your full name"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="mt-1"
                  onKeyPress={(e) => e.key === 'Enter' && handleJoinQuiz()}
                />
              </div>

              {error && (
                <div className="text-red-600 text-sm text-center">
                  {error}
                </div>
              )}

              <Button
                onClick={handleJoinQuiz}
                disabled={isJoining || !studentName.trim()}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white h-12 text-lg"
              >
                {isJoining ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Joining...
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5 mr-2" />
                    Join Quiz
                  </>
                )}
              </Button>
            </div>

            {/* Quiz Status */}
            <div className="mt-6 text-center">
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium">
                <CheckCircle className="w-4 h-4" />
                {quiz.status}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Additional Info */}
        <div className="mt-8 text-center text-sm text-neutral-500">
          <p>
            Make sure you have a stable internet connection before joining.
          </p>
          <p className="mt-1">
            The quiz will begin when the instructor starts it.
          </p>
        </div>
      </div>
    </div>
  );
}
