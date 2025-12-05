
import React, { useState } from 'react';
import { UserState } from '../types';

interface SettingsProps {
  userState: UserState;
  onUpdateName: (name: string) => void;
  onUpdateTheme: (color: string) => void;
  onResetProgress: () => void;
}

const Settings: React.FC<SettingsProps> = ({ userState, onUpdateName, onUpdateTheme, onResetProgress }) => {
  const [newName, setNewName] = useState(userState.name);
  const [showConfirm, setShowConfirm] = useState(false);
  
  // Dummy states for visual completeness
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [notificationsExpanded, setNotificationsExpanded] = useState(false);
  const [notificationSettings, setNotificationSettings] = useState({
      daily: true,
      teacher: true,
      challenges: true
  });

  const colors = [
    { name: 'بنفسجي', value: '#8B5CF6', bg: 'bg-[#8B5CF6]' },
    { name: 'وردي', value: '#EC4899', bg: 'bg-[#EC4899]' },
    { name: 'أزرق', value: '#3B82F6', bg: 'bg-[#3B82F6]' },
    { name: 'زمردي', value: '#10B981', bg: 'bg-[#10B981]' },
    { name: 'برتقالي', value: '#F97316', bg: 'bg-[#F97316]' },
    { name: 'نيلي', value: '#6366F1', bg: 'bg-[#6366F1]' },
  ];

  const handleSave = () => {
    if(newName.trim()) {
      onUpdateName(newName);
      alert('تم حفظ البيانات بنجاح! ✅');
    }
  };

  const Toggle = ({ checked, onChange, label }: { checked: boolean, onChange: () => void, label: string }) => (
      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition cursor-pointer" onClick={onChange}>
          <span className="text-gray-700 font-medium text-sm">{label}</span>
          <button 
            className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ease-in-out flex items-center ${checked ? 'bg-primary justify-end' : 'bg-gray-300 justify-start'}`}
          >
              <div className="w-4 h-4 bg-white rounded-full shadow-sm"></div>
          </button>
      </div>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in pb-20">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">الإعدادات</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Profile Card */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 col-span-1 md:col-span-2">
            <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-primary to-purple-400 flex items-center justify-center text-4xl text-white font-bold shadow-lg">
                        {userState.name.charAt(0)}
                    </div>
                    <button className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-md border hover:bg-gray-50 text-gray-600">
                        📷
                    </button>
                </div>
                
                <div className="flex-1 w-full text-center md:text-right space-y-4">
                    <h3 className="font-bold text-xl text-gray-800">الملف الشخصي</h3>
                    <div className="flex gap-2">
                        <input 
                            type="text" 
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 focus:ring-2 ring-primary outline-none transition-colors"
                        />
                        <button 
                            onClick={handleSave}
                            className="bg-primary text-white px-6 py-2 rounded-xl font-bold hover:opacity-90 transition shadow-md"
                        >
                            حفظ
                        </button>
                    </div>
                     <div className="flex gap-4 justify-center md:justify-start text-sm text-gray-500 bg-gray-50 p-3 rounded-xl inline-flex">
                        <span>🏫 الصف: <strong>{userState.grade}</strong></span>
                        <span className="w-px h-4 bg-gray-300"></span>
                        <span>⭐ النقاط: <strong>{userState.points}</strong></span>
                    </div>
                </div>
            </div>
        </div>

        {/* Theme Settings */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
                <span>🎨</span> تخصيص المظهر
            </h3>
            <div className="grid grid-cols-3 gap-3">
                {colors.map((color) => (
                    <button
                        key={color.value}
                        onClick={() => onUpdateTheme(color.value)}
                        className={`group relative h-12 rounded-xl flex items-center justify-center transition-all overflow-hidden ${userState.themeColor === color.value ? 'ring-4 ring-offset-2 ring-purple-100' : 'hover:scale-105'}`}
                    >
                        <div className={`absolute inset-0 ${color.bg} opacity-80 group-hover:opacity-100`}></div>
                        {userState.themeColor === color.value && <span className="relative z-10 text-white font-bold text-lg">✓</span>}
                    </button>
                ))}
            </div>
            <p className="text-xs text-gray-400 mt-4 text-center">اختاري لونك المفضل للتطبيق</p>
        </div>

        {/* Preferences */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg text-gray-800 mb-4 flex items-center gap-2">
                <span>⚙️</span> تفضيلات التطبيق
            </h3>
            <div className="space-y-3">
                <Toggle 
                    label="المؤثرات الصوتية 🎵" 
                    checked={soundEnabled} 
                    onChange={() => setSoundEnabled(!soundEnabled)} 
                />
                
                {/* Expandable Notifications */}
                <div className="bg-gray-50 rounded-xl overflow-hidden transition-all">
                    <div 
                        className="flex items-center justify-between p-3 cursor-pointer hover:bg-gray-100" 
                        onClick={() => setNotificationsExpanded(!notificationsExpanded)}
                    >
                        <span className="text-gray-700 font-medium text-sm">الإشعارات والتذكيرات 🔔</span>
                        <span className={`text-gray-400 transform transition-transform ${notificationsExpanded ? 'rotate-180' : ''}`}>▼</span>
                    </div>
                    
                    {notificationsExpanded && (
                        <div className="px-4 pb-3 space-y-2 border-t border-gray-100 animate-fade-in">
                             <div className="flex items-center gap-2 pt-2">
                                <input 
                                    type="checkbox" 
                                    checked={notificationSettings.daily} 
                                    onChange={() => setNotificationSettings({...notificationSettings, daily: !notificationSettings.daily})}
                                    className="w-4 h-4 text-primary rounded"
                                />
                                <span className="text-xs text-gray-600">تذكير يومي بالمذاكرة</span>
                             </div>
                             <div className="flex items-center gap-2">
                                <input 
                                    type="checkbox" 
                                    checked={notificationSettings.teacher} 
                                    onChange={() => setNotificationSettings({...notificationSettings, teacher: !notificationSettings.teacher})}
                                    className="w-4 h-4 text-primary rounded"
                                />
                                <span className="text-xs text-gray-600">رسائل المعلم الذكي</span>
                             </div>
                             <div className="flex items-center gap-2">
                                <input 
                                    type="checkbox" 
                                    checked={notificationSettings.challenges} 
                                    onChange={() => setNotificationSettings({...notificationSettings, challenges: !notificationSettings.challenges})}
                                    className="w-4 h-4 text-primary rounded"
                                />
                                <span className="text-xs text-gray-600">تنبيهات التحديات الجديدة</span>
                             </div>
                        </div>
                    )}
                </div>

                 <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <span className="text-gray-700 font-medium text-sm">اللغة 🌐</span>
                    <span className="text-xs font-bold text-primary bg-purple-100 px-3 py-1 rounded-full">العربية</span>
                 </div>
            </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-red-100 col-span-1 md:col-span-2 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-2 h-full bg-red-500"></div>
             <div className="flex flex-col md:flex-row justify-between items-center gap-4 pl-4">
                 <div>
                     <h3 className="font-bold text-lg text-red-600 flex items-center gap-2">
                         <span>⚠️</span> منطقة الخطر
                     </h3>
                     <p className="text-sm text-gray-500 mt-1">حذف جميع البيانات والبدء من جديد. لا يمكن التراجع عن هذا الإجراء.</p>
                 </div>
                 
                 {!showConfirm ? (
                    <button 
                        onClick={() => setShowConfirm(true)}
                        className="bg-red-50 text-red-600 border border-red-200 px-6 py-2.5 rounded-xl font-bold hover:bg-red-600 hover:text-white transition whitespace-nowrap"
                    >
                        إعادة ضبط التقدم
                    </button>
                    ) : (
                    <div className="flex items-center gap-3 animate-fade-in">
                        <button 
                        onClick={() => { onResetProgress(); setShowConfirm(false); }}
                        className="bg-red-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md hover:bg-red-700"
                        >
                        تأكيد الحذف
                        </button>
                        <button 
                        onClick={() => setShowConfirm(false)}
                        className="text-gray-500 text-sm hover:bg-gray-100 px-4 py-2 rounded-xl"
                        >
                        إلغاء
                        </button>
                    </div>
                 )}
             </div>
        </div>

      </div>
    </div>
  );
};

export default Settings;
