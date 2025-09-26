"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronRight, 
  Play, 
  Users, 
  BookOpen, 
  BarChart3,
  Settings,
  Eye,
  Clock,
  CheckCircle,
  ArrowRight,
  Home
} from "lucide-react";
import Link from "next/link";

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-neutral-200 h-[88px] flex items-center justify-between px-5">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg"></div>
            </div>
            <h1 className="text-2xl font-medium text-black">Quizzy Demo</h1>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="outline" className="h-9 px-4 rounded-lg">
              <Home className="w-4 h-4 mr-2" />
              Home
            </Button>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="px-10 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-5xl font-semibold text-neutral-900 mb-4 tracking-tight">
            Demo Navigation
          </h1>
          <p className="text-base text-neutral-700 max-w-3xl leading-relaxed">
            Navigate to any screen in the application for demo purposes. This includes all instructor and student flows.
          </p>
        </div>

        {/* Instructor Flows */}
        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-neutral-900 mb-6">Instructor Flows</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Course Management */}
            <Card className="bg-white border-neutral-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  Course Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/courses">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <BookOpen className="w-4 h-4 mr-2" />
                    View All Courses
                  </Button>
                </Link>
                <Link href="/courses/1">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <ChevronRight className="w-4 h-4 mr-2" />
                    Course Detail (HCI)
                  </Button>
                </Link>
                <Link href="/courses/1/quizzes/new">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <Settings className="w-4 h-4 mr-2" />
                    Create New Quiz
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Quiz Management */}
            <Card className="bg-white border-neutral-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Quiz Management
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/courses/1/quizzes/1">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <Eye className="w-4 h-4 mr-2" />
                    Quiz Detail
                  </Button>
                </Link>
                <Link href="/courses/1/quizzes/1/results">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Quiz Results
                  </Button>
                </Link>
                <Link href="/courses/1/quizzes/1/launch">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <Play className="w-4 h-4 mr-2" />
                    Launch Quiz
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Live Quiz Flow */}
            <Card className="bg-white border-neutral-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  Live Quiz Flow
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/courses/1/quizzes/1/live">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <Play className="w-4 h-4 mr-2" />
                    Live Question
                  </Button>
                </Link>
                <Link href="/courses/1/quizzes/1/live-results">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Live Results
                  </Button>
                </Link>
                <Link href="/courses/1/quizzes/1/between">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <Clock className="w-4 h-4 mr-2" />
                    Between Questions
                  </Button>
                </Link>
                <Link href="/courses/1/quizzes/1/question-results">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Question Results
                  </Button>
                </Link>
                <Link href="/courses/1/quizzes/1/end">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    End of Quiz
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Student Flows */}
        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-neutral-900 mb-6">Student Flows</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Student Entry */}
            <Card className="bg-white border-neutral-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Student Entry
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/student">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <Users className="w-4 h-4 mr-2" />
                    Join Quiz Screen
                  </Button>
                </Link>
                <Link href="/join/148210">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <ChevronRight className="w-4 h-4 mr-2" />
                    Join with Code (148210)
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Student Quiz Flow */}
            <Card className="bg-white border-neutral-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Play className="w-5 h-5" />
                  Student Quiz Flow
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/student/waiting">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <Clock className="w-4 h-4 mr-2" />
                    Waiting for Quiz Start
                  </Button>
                </Link>
                <Link href="/student/question">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <Play className="w-4 h-4 mr-2" />
                    Active Question
                  </Button>
                </Link>
                <Link href="/student/answer-feedback">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Answer Feedback
                  </Button>
                </Link>
                <Link href="/student/quiz-complete">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Quiz Complete
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Quick Flows */}
            <Card className="bg-white border-neutral-200 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ArrowRight className="w-5 h-5" />
                  Quick Flows
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Link href="/demo-quiz">
                  <Button variant="outline" className="w-full h-9 rounded-lg justify-start">
                    <Play className="w-4 h-4 mr-2" />
                    Demo Quiz Flow
                  </Button>
                </Link>
                <div className="pt-2">
                  <Badge variant="secondary" className="bg-sky-200 text-neutral-900 text-xs">
                    Complete instructor flow
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Flow Diagrams */}
        <div className="mb-12">
          <h2 className="text-3xl font-semibold text-neutral-900 mb-6">Flow Diagrams</h2>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Instructor Flow */}
            <Card className="bg-white border-neutral-200 shadow-sm">
              <CardHeader>
                <CardTitle>Instructor Flow</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span>Courses → Course Detail → Create Quiz</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span>Quiz Detail → Launch Quiz → Live Question</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span>Between Questions → Question Results → End</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                    <span>Quiz Results (View Summary)</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Student Flow */}
            <Card className="bg-white border-neutral-200 shadow-sm">
              <CardHeader>
                <CardTitle>Student Flow</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-sky-500 rounded-full"></div>
                    <span>Join Quiz → Waiting Screen</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-sky-500 rounded-full"></div>
                    <span>Active Question → Answer Feedback</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-sky-500 rounded-full"></div>
                    <span>Quiz Complete (Results)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Access */}
        <div className="bg-orange-100 border border-orange-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-neutral-900 mb-4">Quick Access</h3>
          <div className="flex flex-wrap gap-3">
            <Link href="/courses/1/quizzes/1/launch">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white h-9 px-4 rounded-lg">
                <Play className="w-4 h-4 mr-2" />
                Start Instructor Demo
              </Button>
            </Link>
            <Link href="/student">
              <Button className="bg-sky-500 hover:bg-sky-600 text-white h-9 px-4 rounded-lg">
                <Users className="w-4 h-4 mr-2" />
                Start Student Demo
              </Button>
            </Link>
            <Link href="/demo-quiz">
              <Button variant="outline" className="h-9 px-4 rounded-lg">
                <ArrowRight className="w-4 h-4 mr-2" />
                Complete Flow Demo
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
