
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import QuestionView from './components/QuestionView';
import Library from './components/Library';
import Settings from './components/Settings';
import { MOCK_QUESTIONS, LIBRARY_RESOURCES } from './constants';
import { Question, UserState, LibraryResource } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [questions, setQuestions] = useState<Question[]>(MOCK_QUESTIONS);
  const [showQuizSummary, setShowQuizSummary] = useState(false);
  const [sessionScore, setSessionScore] = useState({ correct: 0, total: 0 });
  const [libraryResources, setLibraryResources] = useState<LibraryResource[]>(LIBRARY_RESOURCES);
  
  // Initialize state with default values
  const defaultState: UserState = {
    name: "لين",
    grade: "أول متوسط",
    points: 1250,
    completedQuestions: [],
    mistakes: [],
    streak: 5,
    themeColor: '#8B5CF6'
  };

  // Load from LocalStorage
  const [userState, setUserState] = useState<UserState>(() => {
    try {
      const saved = localStorage.getItem('mawhiba_user_state');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Ensure new fields exist if loaded from old state
        return { ...defaultState, ...parsed };
      }
      return defaultState;
    } catch (e) {
      return defaultState;
    }
  });

  // Save to LocalStorage whenever userState changes
  useEffect(() => {
    localStorage.setItem('mawhiba_user_state', JSON.stringify(userState));
  }, [userState]);

  // Apply Theme
  useEffect(() => {
    document.documentElement.style.setProperty('--color-primary', userState.themeColor || '#8B5CF6');
  }, [userState.themeColor]);

  const handleStartQuiz = () => {
    setActiveTab('questions');
    setShowQuizSummary(false);
    setSessionScore({ correct: 0, total: 0 });
    // Find first unanswered question or start from 0 if all done
    const firstUnanswered = MOCK_QUESTIONS.findIndex(q => !userState.completedQuestions.includes(q.id));
    setCurrentQuestionIndex(firstUnanswered !== -1 ? firstUnanswered : 0);
    setQuestions(MOCK_QUESTIONS);
  };

  const handleQuestionComplete = (isCorrect: boolean) => {
    const currentQId = questions[currentQuestionIndex].id;
    
    // Update Session Score
    setSessionScore(prev => ({
        correct: prev.correct + (isCorrect ? 1 : 0),
        total: prev.total + 1
    }));

    setUserState(prev => ({
      ...prev,
      points: isCorrect ? prev.points + 10 : prev.points,
      completedQuestions: prev.completedQuestions.includes(currentQId) ? prev.completedQuestions : [...prev.completedQuestions, currentQId],
      mistakes: isCorrect 
        ? prev.mistakes.filter(id => id !== currentQId) // Remove from mistakes if corrected
        : prev.mistakes.includes(currentQId) ? prev.mistakes : [...prev.mistakes, currentQId]
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Quiz Finished
      setShowQuizSummary(true);
    }
  };

  const handleReviewMistakes = () => {
      // Filter questions to show only mistakes
      const mistakeQuestions = MOCK_QUESTIONS.filter(q => userState.mistakes.includes(q.id));
      if(mistakeQuestions.length === 0) {
          alert("أحسنت! لا توجد أخطاء لمراجعتها.");
          return;
      }
      setQuestions(mistakeQuestions);
      setCurrentQuestionIndex(0);
      setSessionScore({ correct: 0, total: 0 });
      setShowQuizSummary(false);
      setActiveTab('mistakes');
  };

  const updateProfileName = (name: string) => {
    setUserState(prev => ({ ...prev, name }));
  };

  const updateTheme = (color: string) => {
    setUserState(prev => ({ ...prev, themeColor: color }));
  };

  const resetProgress = () => {
    setUserState({
      ...defaultState,
      themeColor: userState.themeColor // Keep theme
    });
    alert("تم إعادة ضبط التقدم بنجاح.");
    setActiveTab('dashboard');
  };

  const handleAddResource = (resource: LibraryResource) => {
    setLibraryResources(prev => [...prev, resource]);
  };

  // Reset question set when leaving mistakes tab
  useEffect(() => {
      if(activeTab === 'questions') {
          setQuestions(MOCK_QUESTIONS);
      }
  }, [activeTab]);

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'dashboard' && (
        <Dashboard 
            userState={userState} 
            allQuestions={MOCK_QUESTIONS}
            onStartQuiz={handleStartQuiz}
            onReviewMistakes={handleReviewMistakes}
        />
      )}
      
      {(activeTab === 'questions' || activeTab === 'mistakes') && (
        <div className="animate-fade-in-up">
            {!showQuizSummary ? (
                <>
                    {activeTab === 'mistakes' && (
                        <div className="bg-red-100 text-red-800 p-3 rounded-xl mb-4 text-center font-bold border border-red-200">
                            وضع مراجعة الأخطاء: Kill Mistakes Mode 🎯
                        </div>
                    )}
                    <QuestionView 
                        key={questions[currentQuestionIndex].id} // Force re-render on question change
                        question={questions[currentQuestionIndex]}
                        onComplete={handleQuestionComplete}
                        onNext={handleNextQuestion}
                        currentQuestionIndex={currentQuestionIndex}
                        totalQuestions={questions.length}
                    />
                    <div className="text-center mt-4 text-gray-400 text-sm">
                        سؤال {currentQuestionIndex + 1} من {questions.length}
                    </div>
                </>
            ) : (
                <div className="flex flex-col items-center justify-center p-8 bg-white rounded-3xl shadow-lg max-w-lg mx-auto text-center mt-10">
                    <div className="text-6xl mb-4">🏆</div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">أحسنت يا بطلة!</h2>
                    <p className="text-gray-500 mb-6">لقد أكملت مجموعة الأسئلة الحالية</p>
                    
                    <div className="flex justify-center gap-8 mb-8 w-full">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-primary">{sessionScore.correct}</div>
                            <div className="text-xs text-gray-400">إجابة صحيحة</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-green-500">{sessionScore.correct * 10}</div>
                            <div className="text-xs text-gray-400">نقطة مكتسبة</div>
                        </div>
                    </div>

                    <button 
                        onClick={() => setActiveTab('dashboard')}
                        className="w-full bg-primary text-white py-3 rounded-xl font-bold shadow-lg hover:opacity-90 transition"
                    >
                        العودة للوحة القيادة
                    </button>
                </div>
            )}
        </div>
      )}

      {activeTab === 'library' && (
        <Library 
          resources={libraryResources}
          onAddResource={handleAddResource}
        />
      )}
      
      {activeTab === 'profile' && (
         <Settings 
            userState={userState}
            onUpdateName={updateProfileName}
            onUpdateTheme={updateTheme}
            onResetProgress={resetProgress}
         />
      )}
    </Layout>
  );
};

export default App;
