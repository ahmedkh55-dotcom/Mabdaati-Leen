
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { UserState, Question } from '../types';
import { LIBRARY_RESOURCES } from '../constants';

interface DashboardProps {
  userState: UserState;
  allQuestions: Question[];
  onStartQuiz: () => void;
  onReviewMistakes: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ userState, allQuestions, onStartQuiz, onReviewMistakes }) => {
  const data = [
    { name: 'العلمي', score: 65, fullMark: 100, color: '#8B5CF6' },
    { name: 'الرياضي', score: 80, fullMark: 100, color: '#EC4899' },
    { name: 'اللغوي', score: 90, fullMark: 100, color: '#10B981' },
    { name: 'المرونة', score: 70, fullMark: 100, color: '#F59E0B' },
  ];

  // Random Tip logic
  const randomTip = React.useMemo(() => {
     const tips = LIBRARY_RESOURCES.filter(r => r.type === 'doc' || r.type === 'image');
     return tips[Math.floor(Math.random() * tips.length)];
  }, []);

  const nextMilestone = Math.ceil((userState.points + 1) / 1000) * 1000;
  const progressToMilestone = ((userState.points % 1000) / 1000) * 100;
  
  // Calculate Stats
  const totalAttempts = userState.completedQuestions.length;
  const calculatedAccuracy = totalAttempts > 0 ? Math.round(((totalAttempts - userState.mistakes.length) / totalAttempts) * 100) : 100;

  // Mistakes Preview Logic
  const mistakeQuestions = allQuestions.filter(q => userState.mistakes.includes(q.id));

  const handleExportReport = () => {
    const reportDate = new Date().toLocaleDateString('ar-SA');
    const content = `
      تقرير أداء الطالبة: ${userState.name}
      تاريخ التقرير: ${reportDate}
      ----------------------------------------
      الدرجة الحالية (النقاط): ${userState.points}
      الصف: ${userState.grade}
      
      إحصائيات الأداء:
      - عدد الأسئلة المكتملة: ${totalAttempts}
      - نسبة الدقة العامة: ${calculatedAccuracy}%
      - أيام التدريب المتواصل: ${userState.streak}
      
      مناطق التحسين (الأخطاء النشطة): ${userState.mistakes.length} سؤال
      
      نصيحة المعلم الذكي:
      استمري في التدريب على "الاستدلال العلمي" لرفع الدقة.
      
      تم استخراج هذا التقرير من منصة "مبدعتي لين"
    `;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `تقرير_لين_${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-20">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary to-purple-600 rounded-3xl p-6 text-white shadow-lg relative overflow-hidden group">
        <div className="relative z-10">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-3xl font-bold mb-2">مرحباً بعودتك، {userState.name}! 🌟</h1>
                    <p className="opacity-90 text-lg mb-6">أنتِ تقتربين من تحقيق هدفك. والدك فخور بك جداً!</p>
                </div>
                <button 
                  onClick={handleExportReport}
                  className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl text-sm font-bold backdrop-blur-sm transition flex items-center gap-2"
                  title="تنزيل تقرير الأداء"
                >
                  <span>📥</span> تصدير النتائج
                </button>
            </div>
            <div className="flex gap-4">
                <button 
                    onClick={onStartQuiz}
                    className="bg-white text-primary px-6 py-2 rounded-full font-bold hover:bg-gray-100 transition shadow-lg transform hover:-translate-y-1"
                >
                    تابعي التدريب
                </button>
            </div>
        </div>
        <div className="absolute -left-10 -bottom-20 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl group-hover:opacity-20 transition-opacity duration-1000"></div>
        <div className="absolute top-10 right-10 text-9xl opacity-10 animate-wiggle">🚀</div>
      </div>

      {/* Tip of the Day */}
      <div className="bg-orange-50 border border-orange-100 p-5 rounded-2xl flex items-start gap-4">
          <div className="bg-white p-3 rounded-full text-2xl shadow-sm">💡</div>
          <div>
              <h3 className="font-bold text-orange-800 text-lg">همسة ذكية لليوم</h3>
              <p className="text-gray-600 text-sm mt-1">{randomTip.title}: تذكري دائماً أن التدرب المستمر هو سر الإبداع.</p>
          </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'النقاط', value: userState.points, icon: '💎', color: 'bg-blue-100 text-blue-600' },
          { label: 'الأسئلة المكتملة', value: userState.completedQuestions.length, icon: '✅', color: 'bg-green-100 text-green-600' },
          { label: 'أيام متتالية', value: userState.streak, icon: '🔥', color: 'bg-orange-100 text-orange-600' },
          { label: 'يحتاج مراجعة', value: userState.mistakes.length, icon: '⚠️', color: 'bg-red-100 text-red-600' },
        ].map((stat, idx) => (
          <div key={idx} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center hover:shadow-md transition-shadow">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-2 ${stat.color}`}>
              {stat.icon}
            </div>
            <div className="text-2xl font-bold text-gray-800">{stat.value}</div>
            <div className="text-xs text-gray-500">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Radar Chart (Skills Profile) */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
             <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <span>🧠</span> بصمة الموهبة
                </h3>
             </div>
             <div className="h-64 w-full flex items-center justify-center text-xs">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                        <PolarGrid stroke="#e5e7eb" />
                        <PolarAngleAxis dataKey="name" tick={{ fill: '#4B5563', fontSize: 12, fontWeight: 'bold' }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar
                            name="المهارات"
                            dataKey="score"
                            stroke="#8B5CF6"
                            strokeWidth={3}
                            fill="#8B5CF6"
                            fillOpacity={0.3}
                        />
                        <Tooltip contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                    </RadarChart>
                </ResponsiveContainer>
             </div>
             <p className="text-center text-xs text-gray-400 mt-[-10px]">تحليل جوانب القوة لديكِ</p>
          </div>

          {/* Bar Chart */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800">الأداء حسب المجال</h3>
            </div>
            <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} barSize={40}>
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                <Bar dataKey="score" radius={[10, 10, 10, 10]}>
                    {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                </Bar>
                </BarChart>
            </ResponsiveContainer>
            </div>
          </div>
      </div>

      {/* Dedicated Mistakes Section */}
      <div className="bg-red-50 rounded-3xl p-6 border border-red-100 relative overflow-hidden">
          <div className="flex justify-between items-center mb-4 relative z-10">
              <h3 className="text-xl font-bold text-red-800 flex items-center gap-2">
                  <span>🎯</span> بنك التحديات (مراجعة الأخطاء)
              </h3>
              {mistakeQuestions.length > 0 && (
                 <span className="bg-white text-red-600 px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                     {mistakeQuestions.length} أسئلة
                 </span>
              )}
          </div>

          {mistakeQuestions.length > 0 ? (
              <div className="relative z-10">
                  <p className="text-red-600 mb-4 text-sm">هذه الأسئلة تحتاج إلى جولة أخرى منكِ لتثبيت المعلومة!</p>
                  
                  {/* Cards Preview */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
                      {mistakeQuestions.slice(0, 3).map((q) => (
                          <div key={q.id} className="bg-white p-4 rounded-xl shadow-sm border-r-4 border-r-red-400">
                              <div className="flex justify-between text-xs text-gray-400 mb-2">
                                  <span>{q.category}</span>
                                  <span className="text-red-400 font-bold">{q.difficulty}</span>
                              </div>
                              <p className="text-gray-800 font-medium text-sm line-clamp-2 leading-relaxed">
                                  {q.text}
                              </p>
                          </div>
                      ))}
                      {mistakeQuestions.length > 3 && (
                          <div className="bg-white/50 p-4 rounded-xl border border-dashed border-red-200 flex items-center justify-center text-red-400 font-bold">
                              +{mistakeQuestions.length - 3} أسئلة أخرى
                          </div>
                      )}
                  </div>

                  <button 
                      onClick={onReviewMistakes}
                      className="w-full bg-red-500 text-white py-3 rounded-xl font-bold shadow-lg hover:bg-red-600 transition flex items-center justify-center gap-2"
                  >
                      <span>🔄</span> البدء في معالجة الأخطاء
                  </button>
              </div>
          ) : (
              <div className="text-center py-8 relative z-10">
                  <div className="text-6xl mb-2 animate-bounce-small">🌟</div>
                  <h4 className="text-xl font-bold text-gray-800">سجل نظيف تماماً!</h4>
                  <p className="text-gray-500 mt-2">أحسنتِ يا لين، لا توجد أخطاء تحتاج للمراجعة حالياً.</p>
              </div>
          )}
          
          {/* Decorative Background */}
          <div className="absolute -right-10 -bottom-10 text-9xl text-red-100 opacity-50 rotate-12 pointer-events-none">
              🎯
          </div>
      </div>

      {/* Detailed Analysis & Milestone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Next Milestone */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
             <div className="flex justify-between items-end mb-2">
                 <h3 className="font-bold text-gray-700">الهدف القادم: {nextMilestone} نقطة</h3>
                 <span className="text-xs text-primary font-bold">{Math.round(progressToMilestone)}%</span>
             </div>
             <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                 <div className="bg-gradient-to-r from-primary to-purple-400 h-3 rounded-full transition-all duration-1000" style={{width: `${progressToMilestone}%`}}></div>
             </div>
             <p className="text-xs text-gray-400 mt-2 text-left">أنتِ قادرة على الوصول للقمة! 🏔️</p>
          </div>

          {/* Accuracy Card */}
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                  <h3 className="font-bold text-gray-700 mb-1">دقة الإجابات</h3>
                  <p className="text-sm text-gray-500">نسبة إجاباتك الصحيحة من المحاولة الأولى</p>
              </div>
              <div className="relative w-20 h-20 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                      <path className="text-gray-100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                      <path className={`${calculatedAccuracy > 80 ? 'text-green-500' : calculatedAccuracy > 60 ? 'text-yellow-500' : 'text-red-500'} transition-all duration-1000`} strokeDasharray={`${calculatedAccuracy}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                  </svg>
                  <span className="absolute font-bold text-gray-800">{calculatedAccuracy}%</span>
              </div>
          </div>
      </div>
    </div>
  );
};

export default Dashboard;
