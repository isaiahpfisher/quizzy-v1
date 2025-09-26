"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { 
  ChevronRight, 
  Plus, 
  Clock, 
  CheckCircle, 
  Users, 
  BookOpen, 
  GraduationCap,
  MoreHorizontal,
  Edit,
  Trash2,
  X
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

// Mock data for course
const course = {
  id: 1,
  name: "Human-Computer Interaction",
  description: "Magna occaecat officia dolor. Irure est est sunt culpa veniam officia veniam nisi cupidatat tempor ipsum ullamco fugiat Lorem commodo."
};

// Mock data for existing questions
const existingQuestions = [
  {
    id: 1,
    text: "What is the chief end of man?",
    type: "Multiple Choice",
    timer: "0:45",
    points: 3,
    options: [
      "To glorify God and enjoy him forever.",
      "To live for worldly ambition and selfish gain.",
      "To live hard and die well.",
      "To eat, drink, and be merry."
    ],
    correctAnswer: 0,
    graded: true,
    liveResults: false
  },
  {
    id: 2,
    text: "Which of the following are rights secured in the U.S. Constitution?",
    type: "Multiple Select",
    timer: "1:00",
    points: 3,
    options: [
      "Freedom of speech",
      "Food, water, and shelter",
      "Freedom of assembly",
      "The right to keep and bear arms"
    ],
    correctAnswers: [0, 2, 3],
    graded: true,
    liveResults: false
  },
  {
    id: 3,
    text: "Who is your favorite professor?",
    type: "Multiple Choice",
    timer: "1:00",
    points: 3,
    options: [
      "Professor David North",
      "Professor Pat Smith",
      "Professor Daniel Griffin",
      "Professor Glen Davis"
    ],
    correctAnswer: 0,
    graded: true,
    liveResults: true
  }
];

export default function NewQuizPage({ params }: { params: { courseId: string } }) {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<"details" | "questions">("details");
  const [isQuestionSheetOpen, setIsQuestionSheetOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<any>(null);
  
  // Quiz details state
  const [quizDetails, setQuizDetails] = useState({
    title: "Ch. 1-2 Design Book Reading",
    description: "",
    graded: true,
    liveResults: false,
    anonymous: false,
    autoAdvance: true,
    timerLength: 45
  });

  // Question form state
  const [questionForm, setQuestionForm] = useState({
    type: "Multiple Choice",
    text: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    correctAnswers: [] as number[],
    points: 3,
    timer: 45,
    graded: true,
    liveResults: false
  });

  const handleStepChange = (step: "details" | "questions") => {
    setCurrentStep(step);
  };

  const handleAddQuestion = () => {
    setEditingQuestion(null);
    setQuestionForm({
      type: "Multiple Choice",
      text: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
      correctAnswers: [],
      points: 3,
      timer: 45,
      graded: true,
      liveResults: false
    });
    setIsQuestionSheetOpen(true);
  };

  const handleEditQuestion = (question: any) => {
    setEditingQuestion(question);
    setQuestionForm({
      type: question.type,
      text: question.text,
      options: [...question.options],
      correctAnswer: question.correctAnswer || 0,
      correctAnswers: question.correctAnswers || [],
      points: question.points,
      timer: parseInt(question.timer.split(':')[1]) || 45,
      graded: question.graded,
      liveResults: question.liveResults
    });
    setIsQuestionSheetOpen(true);
  };

  const handleSaveQuestion = () => {
    // Here you would save the question to your state management or API
    console.log("Saving question:", questionForm);
    setIsQuestionSheetOpen(false);
  };

  const handleCreateQuiz = () => {
    // Here you would save the quiz to your API
    console.log("Creating quiz:", quizDetails);
    // Redirect to the quiz detail page
    const newQuizId = Math.random().toString(36).substr(2, 9); // Mock quiz ID
    router.push(`/courses/${params.courseId}/quizzes/${newQuizId}`);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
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
          <span>{course.name}</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-neutral-900 font-medium">New</span>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-5xl font-semibold text-neutral-900 mb-4">New Quiz</h1>
          <p className="text-neutral-500 text-lg max-w-3xl">{course.description}</p>
        </div>

        <div className="flex gap-8">
          {/* Steps Sidebar */}
          <div className="w-64 flex-shrink-0">
            <h3 className="text-sm font-medium text-neutral-900 mb-4">Steps</h3>
            <div className="space-y-2">
              <button
                onClick={() => handleStepChange("details")}
                className={`w-full text-left p-3 rounded-lg border transition-colors ${
                  currentStep === "details"
                    ? "bg-sky-100 border-sky-500"
                    : "bg-white border-neutral-200 hover:bg-neutral-50"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-4 h-4 rounded-full border-2 mt-0.5 ${
                    currentStep === "details" ? "border-sky-500 bg-sky-500" : "border-neutral-300"
                  }`}>
                    {currentStep === "details" && (
                      <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-neutral-900">General Quiz Details</div>
                    <div className="text-xs text-neutral-500">Configure some basic settings.</div>
                  </div>
                </div>
              </button>

              <button
                onClick={() => handleStepChange("questions")}
                className={`w-full text-left p-3 rounded-lg border transition-colors ${
                  currentStep === "questions"
                    ? "bg-sky-100 border-sky-500"
                    : "bg-white border-neutral-200 hover:bg-neutral-50"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-4 h-4 rounded-full border-2 mt-0.5 ${
                    currentStep === "questions" ? "border-sky-500 bg-sky-500" : "border-neutral-300"
                  }`}>
                    {currentStep === "questions" && (
                      <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                    )}
                  </div>
                  <div>
                    <div className="text-sm font-medium text-neutral-900">Questions</div>
                    <div className="text-xs text-neutral-500">Add individual questions.</div>
                  </div>
                </div>
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {currentStep === "details" && (
              <div className="space-y-6">
                {/* Quiz Title */}
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-sm font-medium">Title</Label>
                  <Input
                    id="title"
                    value={quizDetails.title}
                    onChange={(e) => setQuizDetails({...quizDetails, title: e.target.value})}
                    className="h-9"
                  />
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-sm font-medium">Description (Optional)</Label>
                  <Textarea
                    id="description"
                    value={quizDetails.description}
                    onChange={(e) => setQuizDetails({...quizDetails, description: e.target.value})}
                    placeholder="Type your description here."
                    className="min-h-[76px]"
                  />
                </div>

                <div className="border-t border-neutral-200 pt-6">
                  {/* Graded Switch */}
                  <div className={`p-3 rounded-lg border ${
                    quizDetails.graded ? "bg-orange-100 border-orange-500" : "bg-white border-neutral-200"
                  }`}>
                    <div className="flex items-start gap-3">
                      <Switch
                        checked={quizDetails.graded}
                        onCheckedChange={(checked) => setQuizDetails({...quizDetails, graded: checked})}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="text-sm font-medium text-neutral-900">Graded</div>
                        <div className="text-xs text-neutral-500">
                          You will need to indicate correct answers for each question you add. You may also override this on any individual question.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Live Results Switch */}
                  <div className={`p-3 rounded-lg border mt-3 ${
                    quizDetails.liveResults ? "bg-orange-100 border-orange-500" : "bg-white border-neutral-200"
                  }`}>
                    <div className="flex items-start gap-3">
                      <Switch
                        checked={quizDetails.liveResults}
                        onCheckedChange={(checked) => setQuizDetails({...quizDetails, liveResults: checked})}
                        disabled={quizDetails.graded}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="text-sm font-medium text-neutral-900">Live Results</div>
                        <div className="text-xs text-neutral-500">
                          {quizDetails.graded 
                            ? "You'll need to disable grading to turn this option on."
                            : "Show results to students in real-time as they answer."
                          }
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Anonymous Switch */}
                  <div className={`p-3 rounded-lg border mt-3 ${
                    quizDetails.anonymous ? "bg-orange-100 border-orange-500" : "bg-white border-neutral-200"
                  }`}>
                    <div className="flex items-start gap-3">
                      <Switch
                        checked={quizDetails.anonymous}
                        onCheckedChange={(checked) => setQuizDetails({...quizDetails, anonymous: checked})}
                        disabled={quizDetails.graded}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="text-sm font-medium text-neutral-900">Anonymous</div>
                        <div className="text-xs text-neutral-500">
                          {quizDetails.graded 
                            ? "You'll need to disable grading to turn this option on."
                            : "Hide student identities from responses."
                          }
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Auto-Advance Timer */}
                  <div className={`p-3 rounded-lg border mt-3 ${
                    quizDetails.autoAdvance ? "bg-orange-100 border-orange-500" : "bg-white border-neutral-200"
                  }`}>
                    <div className="flex items-start gap-3">
                      <Switch
                        checked={quizDetails.autoAdvance}
                        onCheckedChange={(checked) => setQuizDetails({...quizDetails, autoAdvance: checked})}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="text-sm font-medium text-neutral-900">Auto-Advance Timer</div>
                        <div className="text-xs text-neutral-500">
                          Drag the slider below to set the default timer length for questions on this quiz. You may also override this on any individual question.
                        </div>
                        {quizDetails.autoAdvance && (
                          <div className="mt-4 space-y-2">
                            <div className="flex items-center gap-4">
                              <Slider
                                value={[quizDetails.timerLength]}
                                onValueChange={([value]) => setQuizDetails({...quizDetails, timerLength: value})}
                                max={300}
                                step={15}
                                className="flex-1"
                              />
                              <div className="bg-neutral-900 text-white px-2 py-1 rounded text-xs">
                                {formatTime(quizDetails.timerLength)}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === "questions" && (
              <div className="space-y-6">
                {/* Questions List */}
                <div className="space-y-4">
                  {existingQuestions.map((question, index) => (
                    <Card key={question.id} className="bg-white border-neutral-200 shadow-sm">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-base font-medium text-neutral-900 mb-2">
                              {question.text}
                            </h3>
                            <div className="flex items-center gap-2 mb-3">
                              <Badge variant="secondary" className="bg-sky-200 text-neutral-900 text-xs">
                                <BookOpen className="w-3 h-3 mr-1" />
                                {question.type}
                              </Badge>
                              <Badge variant="secondary" className="bg-sky-200 text-neutral-900 text-xs">
                                <Clock className="w-3 h-3 mr-1" />
                                {question.timer} Timer
                              </Badge>
                              {question.liveResults && (
                                <Badge variant="secondary" className="bg-sky-200 text-neutral-900 text-xs">
                                  <Users className="w-3 h-3 mr-1" />
                                  Live Results
                                </Badge>
                              )}
                            </div>
                            <div className="text-xs text-neutral-500 mb-4">
                              {question.graded && "*Please indicate the correct answer for grading purposes."}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditQuestion(question)}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {/* Handle delete */}}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>

                        {/* Question Options */}
                        <div className="grid grid-cols-2 gap-4">
                          {question.options.map((option, optionIndex) => (
                            <div key={optionIndex} className="flex items-center gap-2">
                              {question.type === "Multiple Choice" ? (
                                <div className={`w-4 h-4 rounded-full border-2 ${
                                  question.correctAnswer === optionIndex 
                                    ? "border-orange-500 bg-orange-500" 
                                    : "border-neutral-300"
                                }`}>
                                  {question.correctAnswer === optionIndex && (
                                    <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                                  )}
                                </div>
                              ) : (
                                <div className={`w-4 h-4 rounded border ${
                                  question.correctAnswers?.includes(optionIndex)
                                    ? "border-orange-500 bg-orange-500" 
                                    : "border-neutral-300"
                                }`}>
                                  {question.correctAnswers?.includes(optionIndex) && (
                                    <CheckCircle className="w-3 h-3 text-white m-0.5" />
                                  )}
                                </div>
                              )}
                              <span className="text-sm text-neutral-900">{option}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          <div className="text-xs text-neutral-500">
                            {question.points}pts
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Add Question Button */}
                <Button 
                  onClick={handleAddQuestion} 
                  variant="outline"
                  className="w-full h-12 rounded-lg border-2 border-dashed border-neutral-300 hover:border-orange-500 hover:bg-orange-50 text-neutral-600 hover:text-orange-600"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Question
                </Button>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex items-center gap-4 mt-8">
              {currentStep === "details" && (
                <Button onClick={() => handleStepChange("questions")} className="bg-orange-500 hover:bg-orange-600 h-10 px-6 rounded-lg">
                  Add Questions
                </Button>
              )}
              {currentStep === "questions" && (
                <Button onClick={handleCreateQuiz} className="bg-orange-500 hover:bg-orange-600 h-10 px-6 rounded-lg">
                  Create Quiz
                </Button>
              )}
              <Button variant="outline" className="h-10 px-6 rounded-lg">
                Cancel
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Question Sheet Modal */}
      <Sheet open={isQuestionSheetOpen} onOpenChange={setIsQuestionSheetOpen}>
        <SheetContent className="w-[600px] sm:max-w-none p-0">
          <div className="flex flex-col h-full">
            <SheetHeader className="px-6 py-4 border-b border-neutral-200">
              <SheetTitle className="text-xl font-semibold text-neutral-900">Quiz Question</SheetTitle>
              <SheetDescription className="text-neutral-600">
                Add or edit a question for your quiz.
              </SheetDescription>
            </SheetHeader>
            
            <div className="flex-1 px-6 py-6 space-y-6 overflow-y-auto">
            {/* Question Type */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-neutral-900">Question Type</Label>
              <Select value={questionForm.type} onValueChange={(value) => setQuestionForm({...questionForm, type: value})}>
                <SelectTrigger className="h-10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Multiple Choice">Multiple Choice</SelectItem>
                  <SelectItem value="Multiple Select">Multiple Select</SelectItem>
                  <SelectItem value="True/False">True/False</SelectItem>
                  <SelectItem value="Short Answer">Short Answer</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Question Text */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-neutral-900">Question Text</Label>
              <Textarea
                value={questionForm.text}
                onChange={(e) => setQuestionForm({...questionForm, text: e.target.value})}
                placeholder="What is the chief end of man?"
                className="min-h-[100px] resize-none"
              />
            </div>

            {/* Timer Settings */}
            <div className={`p-5 rounded-xl border-2 transition-colors ${
              questionForm.timer > 0 
                ? "bg-gradient-to-r from-orange-50 to-amber-50 border-orange-200 shadow-sm" 
                : "bg-gradient-to-r from-neutral-50 to-gray-50 border-neutral-200"
            }`}>
              <div className="flex items-start gap-4">
                <Switch
                  checked={questionForm.timer > 0}
                  onCheckedChange={(checked) => setQuestionForm({...questionForm, timer: checked ? 45 : 0})}
                  className="mt-1 data-[state=checked]:bg-orange-500"
                />
                <div className="flex-1">
                  <div className="text-sm font-semibold text-neutral-900 mb-1">
                    Auto-Advance Timer (Default: {formatTime(45)})
                  </div>
                  <div className="text-xs text-neutral-600 mb-4">
                    Use the slider below to set the timer.
                  </div>
                  {questionForm.timer > 0 && (
                    <div className="flex items-center gap-4">
                      <Slider
                        value={[questionForm.timer]}
                        onValueChange={([value]) => setQuestionForm({...questionForm, timer: value})}
                        max={300}
                        step={15}
                        className="flex-1"
                      />
                      <div className="bg-gradient-to-r from-neutral-800 to-neutral-900 text-white px-4 py-2 rounded-lg text-sm font-mono min-w-[70px] text-center h-8 flex items-center justify-center shadow-sm">
                        {formatTime(questionForm.timer)}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Live Results */}
            <div className={`p-5 rounded-xl border-2 transition-colors ${
              questionForm.liveResults 
                ? "bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200 shadow-sm" 
                : "bg-gradient-to-r from-neutral-50 to-gray-50 border-neutral-200"
            }`}>
              <div className="flex items-start gap-4">
                <Switch
                  checked={questionForm.liveResults}
                  onCheckedChange={(checked) => setQuestionForm({...questionForm, liveResults: checked})}
                  disabled={questionForm.graded}
                  className="mt-1 data-[state=checked]:bg-blue-500"
                />
                <div className="flex-1">
                  <div className="text-sm font-semibold text-neutral-900 mb-1">Live Results</div>
                  <div className="text-xs text-neutral-600">
                    {questionForm.graded 
                      ? "Please disable grading to enable this option."
                      : "Show results to students in real-time."
                    }
                  </div>
                </div>
              </div>
            </div>

            {/* Options */}
            <div className="space-y-5">
              <h4 className="text-lg font-semibold text-neutral-900">Options</h4>
              <div className="space-y-4">
                {questionForm.options.map((option, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 rounded-lg border border-neutral-200 hover:border-neutral-300 transition-colors">
                    <button
                      onClick={() => setQuestionForm({...questionForm, correctAnswer: index})}
                      className="flex items-center justify-center w-6 h-6 rounded-full hover:bg-neutral-100 transition-colors"
                    >
                      <div className={`w-5 h-5 rounded-full border-2 transition-all ${
                        questionForm.correctAnswer === index 
                          ? "border-orange-500 bg-orange-500 shadow-sm" 
                          : "border-neutral-300 hover:border-orange-300"
                      }`}>
                        {questionForm.correctAnswer === index && (
                          <div className="w-2.5 h-2.5 bg-white rounded-full m-0.5"></div>
                        )}
                      </div>
                    </button>
                    <Input
                      value={option}
                      onChange={(e) => {
                        const newOptions = [...questionForm.options];
                        newOptions[index] = e.target.value;
                        setQuestionForm({...questionForm, options: newOptions});
                      }}
                      placeholder={`Option ${index + 1}`}
                      className="flex-1 h-11 border-neutral-200 focus:border-orange-300 focus:ring-orange-200"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newOptions = questionForm.options.filter((_, i) => i !== index);
                        setQuestionForm({...questionForm, options: newOptions});
                      }}
                      className="h-11 w-11 p-0 flex items-center justify-center hover:bg-red-50 hover:border-red-300 hover:text-red-600 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuestionForm({...questionForm, options: [...questionForm.options, ""]})}
                  className="h-11 px-6 w-full border-dashed border-2 border-neutral-300 hover:border-orange-400 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Option
                </Button>
              </div>
            </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-neutral-200 bg-neutral-50">
              <Button variant="outline" onClick={() => setIsQuestionSheetOpen(false)} className="h-11 px-6 rounded-lg">
                Cancel
              </Button>
              <Button onClick={handleSaveQuestion} className="bg-orange-500 hover:bg-orange-600 h-11 px-6 rounded-lg shadow-sm">
                Save
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
