import React, { useState, useEffect, useRef } from 'react';
import { Question, Difficulty } from '../types';
import { generateExplanation, chatWithTeacher } from '../services/geminiService';

interface QuestionViewProps {
  question: Question;
  onComplete: (isCorrect: boolean) => void;
  onNext: () => void;
  currentQuestionIndex: number;
  totalQuestions: number;
}

const QuestionView: React.FC<QuestionViewProps> = ({ question, onComplete, onNext, currentQuestionIndex, totalQuestions }) => {
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const [aiMessage, setAiMessage] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [eliminatedChoices, setEliminatedChoices] = useState<number[]>([]);
  const [showQuickHint, setShowQuickHint] = useState(false);
  const [activeTab, setActiveTab] = useState<'simple' | 'advanced' | 'visual'>('simple');
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<{role: 'user'|'ai', text: string}[]>([]);
  const chatEndRef = useRef<HTMLDivElement>(null);
  
  // Teacher Avatar State
  const [teacherState, setTeacherState] = useState<'idle' | 'thinking' | 'happy' | 'neutral'>('idle');

  // Scroll to bottom of chat
  useEffect(() => {
    if (chatOpen) {
      setTimeout(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [chatHistory, chatOpen]);

  // Reset state on new question
  useEffect(() => {
      setTeacherState('idle');
      setAiMessage(null);
      setChatHistory([]);
      setShowQuickHint(false);
      setEliminatedChoices([]);
      setSelectedChoice(null);
      setIsSubmitted(false);
      setShowExplanation(false);
  }, [question]);

  const handleChoiceSelect = (index: number) => {
    if (isSubmitted) return;
    if (eliminatedChoices.includes(index)) return;
    setSelectedChoice(index);
  };

  const handleSubmit = () => {
    if (selectedChoice === null) return;
    setIsSubmitted(true);
    const correct = selectedChoice === question.correctIndex;
    onComplete(correct);
    
    setTeacherState(correct ? 'happy' : 'neutral');
    
    // Auto-fetch AI feedback if wrong to help immediately
    if (!correct) {
        handleAskAI(true); 
    }
    
    setShowExplanation(true);
  };

  const handleAskAI = async (autoTrigger = false) => {
    setLoadingAi(true);
    if (!autoTrigger) setTeacherState('thinking');
    
    const choiceText = selectedChoice !== null ? question.choices[selectedChoice] : "لم أجب بعد";
    const correctText = question.choices[question.correctIndex];
    
    const explanation = await generateExplanation(question.text, choiceText, correctText);
    
    setAiMessage(explanation);
    setLoadingAi(false);
    if (!autoTrigger) setTeacherState('happy');
  };

  const handleEliminate = () => {
    const wrongIndices = question.choices.map((_, i) => i).filter(i => i !== question.correctIndex);
    const toEliminate = wrongIndices.sort(() => 0.5 - Math.random()).slice(0, 2);
    setEliminatedChoices(toEliminate);
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      if(!chatInput.trim()) return;
      const userMsg = chatInput;
      
      setChatHistory(prev => [...prev, {role: 'user', text: userMsg}]);
      setChatInput("");
      setTeacherState('thinking');
      
      const response = await chatWithTeacher(userMsg, question.text, chatHistory);
      
      setChatHistory(prev => [...prev, {role: 'ai', text: response || "..."}]);
      setTeacherState('idle');
  }

  // Teacher Avatar Component
  const TeacherAvatar = ({ state }: { state: string }) => {
      const emojis = {
          idle: '👨‍🏫',
          thinking: '🤔',
          happy: '🌟',
          neutral: '🧐'
      };
      return (
          <div className="flex items-end gap-2 group cursor-pointer" onClick={() => setChatOpen(true)}>
             <div className="bg-white px-3 py-2 rounded-2xl rounded-bl-none shadow-sm border border-gray-100 mb-6 animate-fade-in opacity-0 group-hover:opacity-100 transition-opacity">
                 <p className="text-xs font-bold text-primary">أنا هنا للمساعدة!</p>
             </div>
             <div className={`w-16 h-16 bg-white rounded-full shadow-lg border-2 border-primary flex items-center justify-center text-3xl transition-all duration-300 ${state === 'thinking' ? 'animate-pulse' : 'animate-bounce-small'}`}>
                  {emojis[state as keyof typeof emojis]}
             </div>
          </div>
      );
  };

  // Progress Bar
  const progressPercent = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-24 md:pb-0 relative">
      
      {/* Teacher Floating Presence */}
      <div className="absolute top-0 left-4 z-10 hidden md:block">
          <TeacherAvatar state={teacherState} />
      </div>

      {/* Progress Bar */}
      <div className="bg-gray-200 rounded-full h-2.5 w-full mb-4 overflow-hidden">
         <div 
           className="bg-primary h-2.5 rounded-full transition-all duration-700 ease-out" 
           style={{ width: `${progressPercent}%` }}
         ></div>
      </div>

      {/* Top Bar */}
      <div className="flex justify-between items-center text-sm text-gray-500 font-medium bg-white/50 p-2 rounded-full backdrop-blur-sm">
        <span className={`px-4 py-1 rounded-full shadow-sm transition-colors ${question.difficulty === Difficulty.EASY ? 'bg-green-100 text-green-700' : question.difficulty === Difficulty.HARD ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
          {question.difficulty}
        </span>
        <span className="bg-purple-50 text-primary px-4 py-1 rounded-full shadow-sm">{question.category}</span>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-[2rem] shadow-xl p-6 md:p-10 relative transition-all duration-500 animate-fade-in-up border border-gray-50">
        
        {/* Visual Hint */}
        {question.visualHint && (
           <div className="mb-6 rounded-2xl overflow-hidden border border-gray-100 shadow-inner bg-gray-50">
               <img src={question.visualHint} alt="تلميح بصري" className="w-full h-auto max-h-64 object-contain mx-auto transition-transform hover:scale-105 duration-700" />
           </div>
        )}

        <div className="flex justify-between items-start gap-4 mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 leading-relaxed text-right flex-1">
            {question.text}
            </h2>
            {/* Quick Hint Button */}
            {!isSubmitted && (
                <div className="relative">
                    <button 
                        onClick={() => setShowQuickHint(!showQuickHint)}
                        className="bg-yellow-50 text-yellow-600 w-10 h-10 rounded-full flex items-center justify-center shadow-sm hover:bg-yellow-100 transition border border-yellow-200"
                        title="تلميح سريع"
                    >
                        💡
                    </button>
                    {showQuickHint && (
                        <div className="absolute top-12 left-0 w-64 bg-yellow-50 border border-yellow-200 p-3 rounded-xl text-sm text-yellow-800 shadow-xl z-20 animate-fade-in text-right">
                            <strong>تلميح:</strong> {question.eliminationHint}
                        </div>
                    )}
                </div>
            )}
        </div>

        <div className="space-y-4">
          {question.choices.map((choice, index) => {
            let stateClass = "border-gray-100 hover:border-primary/50 hover:bg-purple-50/50 hover:shadow-md cursor-pointer";
            let icon = ['أ', 'ب', 'ج', 'د'][index];
            
            if (eliminatedChoices.includes(index)) {
                stateClass = "opacity-30 cursor-not-allowed border-gray-100 bg-gray-50 grayscale decoration-slice";
                icon = "✕";
            } else if (isSubmitted) {
              if (index === question.correctIndex) {
                  stateClass = "bg-green-50 border-green-500 text-green-800 ring-2 ring-green-500 shadow-green-100";
                  icon = "✓";
              }
              else if (index === selectedChoice) {
                  stateClass = "bg-red-50 border-red-500 text-red-800 ring-2 ring-red-500 shadow-red-100";
                  icon = "✕";
              }
              else stateClass = "opacity-50 border-gray-200";
            } else if (selectedChoice === index) {
              stateClass = "border-primary bg-purple-50 text-primary ring-2 ring-primary ring-opacity-50 shadow-lg transform scale-[1.02]";
            }

            return (
              <button
                key={index}
                onClick={() => handleChoiceSelect(index)}
                disabled={isSubmitted || eliminatedChoices.includes(index)}
                className={`w-full p-4 rounded-2xl border-2 text-right transition-all duration-300 flex items-center justify-between group ${stateClass} focus:outline-none relative overflow-hidden`}
              >
                <span className={`font-bold text-lg relative z-10 ${eliminatedChoices.includes(index) ? 'line-through decoration-red-500' : ''}`}>{choice}</span>
                <span className={`w-10 h-10 rounded-full border-2 flex items-center justify-center text-lg font-bold transition-all duration-300 ${isSubmitted && (index === question.correctIndex || index === selectedChoice) ? 'bg-white border-transparent' : 'border-current opacity-40 group-hover:opacity-100'}`}>
                  {icon}
                </span>
              </button>
            );
          })}
        </div>

        {/* Action Buttons */}
        {!isSubmitted ? (
          <div className="mt-10 flex gap-4 animate-fade-in">
            <button
              onClick={handleSubmit}
              disabled={selectedChoice === null}
              className="flex-1 bg-gradient-to-r from-primary to-purple-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-purple-200 hover:shadow-xl hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none transition-all duration-300 text-lg"
            >
              اعتماد الإجابة
            </button>
            <button
                onClick={handleEliminate}
                disabled={eliminatedChoices.length > 0}
                className="px-5 py-3 border-2 border-gray-100 rounded-2xl text-gray-400 hover:text-red-500 hover:border-red-100 hover:bg-red-50 transition-all duration-300 tooltip flex flex-col items-center justify-center hover:shadow-md"
                title="حذف إجابتين"
            >
                <span className="text-2xl">💣</span>
            </button>
          </div>
        ) : (
          <div className="mt-10 animate-fade-in-up space-y-6">
             {/* Feedback Section */}
             <div className={`rounded-3xl p-1 bg-gradient-to-br ${selectedChoice === question.correctIndex ? 'from-green-400 to-green-100' : 'from-blue-400 to-purple-200'}`}>
                 <div className="bg-white rounded-[1.4rem] p-6 h-full">
                    <div className="flex justify-between items-start mb-6 border-b pb-4 border-gray-100">
                        <div>
                            <h3 className={`font-black text-xl mb-1 flex items-center gap-2 ${selectedChoice === question.correctIndex ? 'text-green-600' : 'text-primary'}`}>
                                {selectedChoice === question.correctIndex ? '🎉 إجابة رائعة!' : '💡 فرصة للتعلم'}
                            </h3>
                            <p className="text-gray-400 text-sm">إليك التفاصيل يا مبدعة</p>
                        </div>
                        <div className="flex bg-gray-100 p-1 rounded-xl">
                            {(['simple', 'advanced', 'visual'] as const).map(tab => (
                                <button 
                                    key={tab}
                                    onClick={() => setActiveTab(tab)} 
                                    className={`px-3 py-1.5 rounded-lg text-sm font-bold transition-all ${activeTab === tab ? 'bg-white shadow text-gray-800' : 'text-gray-400 hover:text-gray-600'}`}
                                >
                                    {tab === 'simple' ? 'مبسط' : tab === 'advanced' ? 'عميق' : 'تخيلي'}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="text-gray-700 leading-8 text-lg min-h-[80px]">
                        {activeTab === 'simple' && question.explanations.scenario1_simple}
                        {activeTab === 'advanced' && question.explanations.scenario2_advanced}
                        {activeTab === 'visual' && question.explanations.scenario3_visual}
                    </div>
                    
                    {/* AI Teacher Feedback Box */}
                    <div className="mt-6 bg-purple-50 rounded-2xl p-4 border border-purple-100 relative group">
                        <div className="absolute -top-3 right-4 bg-white text-primary text-xs font-bold px-3 py-1 rounded-full shadow-sm border border-purple-100 flex items-center gap-1">
                            <span>🧠</span> تعليق المعلم الذكي
                        </div>
                        {loadingAi ? (
                             <div className="flex items-center gap-2 text-primary py-2 animate-pulse">
                                 <span className="text-xl">✍️</span> المعلم يكتب لكِ تعليقاً خاصاً...
                             </div>
                        ) : aiMessage ? (
                            <div className="pt-2 text-gray-700 leading-relaxed">
                                {aiMessage}
                            </div>
                        ) : (
                            <button 
                                onClick={() => handleAskAI(false)}
                                className="w-full text-center py-2 text-primary font-bold hover:bg-purple-100 rounded-xl transition-colors flex items-center justify-center gap-2"
                            >
                                <span>🔮</span> هل تريدين شرحاً إضافياً من المعلم؟
                            </button>
                        )}
                    </div>
                 </div>
             </div>

             <div className="flex gap-4">
                <button
                onClick={onNext}
                className="flex-1 bg-gray-900 text-white py-4 rounded-2xl font-bold shadow-xl hover:bg-black transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3 group"
                >
                    <span>السؤال التالي</span>
                    <span className="group-hover:-translate-x-1 transition-transform">←</span>
                </button>
                <button 
                    onClick={() => setChatOpen(true)}
                    className="w-16 bg-white border-2 border-purple-100 text-primary rounded-2xl font-bold hover:bg-purple-50 hover:border-primary transition-all shadow-md flex items-center justify-center text-2xl relative"
                    title="محادثة مع المعلم"
                >
                    💬
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse border border-white"></span>
                </button>
            </div>
          </div>
        )}
      </div>

       {/* Chat Modal - Responsive & Interactive */}
       {chatOpen && (
           <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4 bg-gray-900/60 backdrop-blur-sm animate-fade-in">
               <div className="bg-white w-full md:w-[480px] h-[85vh] md:h-[650px] md:rounded-3xl rounded-t-3xl flex flex-col shadow-2xl overflow-hidden relative animate-fade-in-up">
                   
                   {/* Chat Header */}
                   <div className="p-4 bg-gradient-to-r from-primary to-purple-600 text-white flex justify-between items-center shadow-md z-10">
                       <div className="flex items-center gap-3">
                           <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl backdrop-blur-md border border-white/30">
                               👨‍🏫
                           </div>
                           <div>
                               <h3 className="font-bold text-lg">المعلم الذكي</h3>
                               <p className="text-xs opacity-80 flex items-center gap-1">
                                   <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                   متصل الآن للمساعدة (Copilot)
                               </p>
                           </div>
                       </div>
                       <button onClick={() => setChatOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition">✕</button>
                   </div>
                   
                   {/* Chat Messages Area */}
                   <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 scroll-smooth">
                       <div className="flex justify-start animate-fade-in-up">
                           <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tr-none text-gray-700 shadow-sm max-w-[85%] leading-relaxed">
                               أهلاً يا لين! 👋 <br/>
                               أنا هنا لمساعدتك في فهم سؤال: <b>"{question.text.substring(0, 30)}..."</b>. <br/>
                               لا تترددي في طرح أي سؤال، أنا هنا لأجلك!
                           </div>
                       </div>
                       
                       {chatHistory.map((msg, i) => (
                           <div key={i} className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'} animate-fade-in-up`}>
                               <div className={`max-w-[85%] p-3 px-4 rounded-2xl shadow-sm text-sm leading-relaxed ${
                                   msg.role === 'user' 
                                   ? 'bg-white border border-gray-100 text-gray-800 rounded-tr-none' 
                                   : 'bg-primary text-white rounded-tl-none shadow-purple-200'
                               }`}>
                                   {msg.text}
                               </div>
                           </div>
                       ))}
                       {teacherState === 'thinking' && (
                           <div className="flex justify-end animate-pulse">
                               <div className="bg-purple-100 text-primary text-xs px-3 py-1 rounded-full">
                                   المعلم يكتب...
                               </div>
                           </div>
                       )}
                       <div ref={chatEndRef} />
                   </div>
                   
                   {/* Input Area */}
                   <form onSubmit={handleChatSubmit} className="p-4 bg-white border-t flex gap-2 items-center">
                       <input 
                           value={chatInput}
                           onChange={e => setChatInput(e.target.value)}
                           className="flex-1 bg-gray-100 border-transparent focus:bg-white border focus:border-primary rounded-full px-5 py-3 outline-none focus:ring-2 ring-primary/20 transition text-right shadow-inner"
                           placeholder="اكتبي سؤالك هنا..."
                           autoFocus
                       />
                       <button 
                         type="submit" 
                         disabled={!chatInput.trim()} 
                         className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center disabled:opacity-50 disabled:scale-100 hover:bg-purple-700 transition shadow-lg transform hover:scale-110 hover:rotate-90 active:scale-95 duration-200"
                       >
                           ↑
                       </button>
                   </form>
               </div>
           </div>
       )}
    </div>
  );
};

export default QuestionView;