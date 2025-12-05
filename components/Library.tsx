
import React, { useState } from 'react';
import { LibraryResource } from '../types';
import { generateTopicSummary, generateMindMapJSON } from '../services/geminiService';

interface LibraryProps {
  resources: LibraryResource[];
  onAddResource: (resource: LibraryResource) => void;
}

// Recursive Tree Node for Mind Map
const MindMapNode = ({ node, isRoot = false }: { node: any, isRoot?: boolean }) => {
    if (!node) return null;

    return (
        <div className="flex flex-col items-center">
            <div className={`
                relative z-10 px-4 py-2 rounded-xl shadow-md font-bold text-center border-2 transition-all hover:scale-105
                ${isRoot 
                    ? 'bg-primary text-white border-primary text-lg mb-6' 
                    : 'bg-white text-gray-800 border-purple-100 text-sm mb-4 hover:border-primary'}
            `}>
                {node.label}
                {/* Connector line pointing down */}
                {node.children && node.children.length > 0 && (
                     <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-0.5 h-4 bg-gray-300"></div>
                )}
            </div>

            {node.children && node.children.length > 0 && (
                <div className="flex gap-4 md:gap-8 relative pt-4">
                     {/* Horizontal connector line for children */}
                     {node.children.length > 1 && (
                         <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[calc(100%-2rem)] border-t-2 border-gray-300"></div>
                     )}
                    
                    {node.children.map((child: any, idx: number) => (
                        <div key={idx} className="relative flex flex-col items-center">
                             {/* Connector from horizontal bar to child */}
                             <div className="absolute -top-4 w-0.5 h-4 bg-gray-300"></div>
                             <MindMapNode node={child} />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

const Library: React.FC<LibraryProps> = ({ resources, onAddResource }) => {
  const [selectedResource, setSelectedResource] = useState<LibraryResource | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'pdf' | 'video' | 'image' | 'doc'>('all');
  
  // State for Visual Mind Map
  const [showMindMap, setShowMindMap] = useState(false);
  const [mindMapData, setMindMapData] = useState<any>(null);

  const [newResource, setNewResource] = useState({
    title: '',
    type: 'doc' as 'doc' | 'pdf' | 'video' | 'image',
    content: ''
  });

  // Filter Logic
  const filteredResources = resources.filter(res => {
    const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = activeFilter === 'all' || res.type === activeFilter;
    return matchesSearch && matchesType;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newResource.title || !newResource.content) return;

    const colors = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const resource: LibraryResource = {
      id: Date.now().toString(),
      type: newResource.type,
      title: newResource.title,
      color: randomColor,
      content: `<h3 class="font-bold text-lg mb-2">${newResource.title}</h3><p>${newResource.content.replace(/\n/g, '<br/>')}</p>`
    };

    onAddResource(resource);
    setIsAdding(false);
    setNewResource({ title: '', type: 'doc', content: '' });
  };

  const handlePrint = () => {
      if(!selectedResource) return;
      
      const printWindow = window.open('', '', 'width=800,height=600');
      if (printWindow) {
          printWindow.document.write(`
            <html dir="rtl">
              <head>
                <title>${selectedResource.title}</title>
                <style>
                   body { font-family: 'Courier New', Courier, monospace; padding: 40px; background: #fff; }
                   h1 { color: #333; border-bottom: 2px solid #333; padding-bottom: 10px; }
                   .content { line-height: 2; font-size: 16px; margin-top: 20px; border-left: 2px solid #e5e7eb; padding-left: 20px; }
                   .footer { margin-top: 50px; font-size: 12px; color: #999; text-align: center; }
                </style>
              </head>
              <body>
                <h1>${selectedResource.title}</h1>
                <div class="content">${selectedResource.content}</div>
                <div class="footer">تم التصدير من منصة مبدعتي لين</div>
                <script>window.print();</script>
              </body>
            </html>
          `);
          printWindow.document.close();
      }
  };

  const handleGenerateSummary = async (type: 'summary' | 'mindmap' | 'definitions') => {
      if(!selectedResource) return;
      setLoadingSummary(true);
      
      if (type === 'mindmap') {
          // Generate JSON structure for Mind Map
          const jsonStr = await generateMindMapJSON(selectedResource.title);
          try {
              if (jsonStr) {
                 const parsed = JSON.parse(jsonStr.replace(/```json|```/g, ''));
                 setMindMapData(parsed);
                 setShowMindMap(true);
              }
          } catch(e) {
              console.error("Failed to parse mindmap", e);
              alert("تعذر إنشاء الخريطة الذهنية، حاول مرة أخرى.");
          }
      } else {
        // Text based generation
        const aiContent = await generateTopicSummary(selectedResource.title, type);
        const updatedContent = selectedResource.content + `<hr class="my-6 border-dashed border-gray-300"/><div class="bg-yellow-50 p-4 rounded-xl border border-yellow-200 notebook-lines"><strong>✨ ملخص الذكاء الاصطناعي (${type === 'definitions' ? 'تعاريف' : 'ملخص'}):</strong><br/>${aiContent}</div>`;
        setSelectedResource({...selectedResource, content: updatedContent});
      }
      
      setLoadingSummary(false);
  };

  // Helper to strip HTML for preview
  const getPreviewText = (html: string) => {
    return html.replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim().substring(0, 120) + (html.length > 120 ? '...' : '');
  };

  const filterTabs = [
    { id: 'all', label: 'الكل', icon: '📚' },
    { id: 'doc', label: 'ملخصات', icon: '📝' },
    { id: 'image', label: 'صور', icon: '🖼️' },
    { id: 'pdf', label: 'ملفات PDF', icon: '📄' },
    { id: 'video', label: 'فيديو', icon: '🎬' },
  ];

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h2 className="text-2xl font-bold text-gray-800">مكتبة المصادر والمراجع</h2>
           <p className="text-gray-500 text-sm">دفتر الملاحظات الرقمي الخاص بكِ</p>
        </div>
        
        {/* Search Bar */}
        <div className="relative w-full md:w-64">
          <input 
            type="text" 
            placeholder="بحث في المكتبة..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl py-2 px-4 pr-10 focus:ring-2 ring-primary outline-none shadow-sm text-sm"
          />
          <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {filterTabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveFilter(tab.id as any)}
            className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
              activeFilter === tab.id 
              ? 'bg-gray-800 text-white shadow-md' 
              : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-100'
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>
      
      {/* Resources Grid */}
      {filteredResources.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredResources.map((res) => (
            <button 
              key={res.id} 
              onClick={() => { setSelectedResource(res); setMindMapData(null); setShowMindMap(false); }}
              className="bg-white rounded-2xl shadow-sm hover:shadow-xl p-0 flex flex-col items-stretch transform hover:-translate-y-1 transition-all duration-300 text-right w-full overflow-hidden border border-gray-100 group h-full"
            >
              <div className={`h-2 ${res.color} w-full`}></div>
              <div className="p-5 flex flex-col h-full w-full">
                  <div className="flex justify-between items-start w-full mb-3">
                       <div className={`w-12 h-12 min-w-[3rem] rounded-2xl bg-gray-50 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform shadow-inner`}>
                         {res.type === 'doc' ? '📝' : res.type === 'image' ? '🖼️' : res.type === 'pdf' ? '📄' : '🎬'}
                       </div>
                       <div className="flex gap-1">
                          <span className={`text-[10px] px-2 py-1 rounded-md bg-gray-100 text-gray-500 font-bold border border-gray-200`}>
                              {res.type === 'doc' ? 'مقال' : res.type === 'image' ? 'صورة' : res.type === 'pdf' ? 'ملف' : 'فيديو'}
                          </span>
                       </div>
                  </div>

                  <div className="flex-1 w-full">
                    <h3 className="font-bold text-gray-800 text-lg leading-tight group-hover:text-primary transition-colors mb-2">
                        {res.title}
                    </h3>
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 font-medium opacity-80">
                        {getPreviewText(res.content)}
                    </p>
                  </div>
                  
                  <div className="flex gap-2 mt-4 pt-3 border-t border-gray-50 w-full">
                      <span className="text-[10px] bg-gray-50 text-gray-400 px-2 py-1 rounded-md">موهبة</span>
                      <span className="text-[10px] bg-gray-50 text-gray-400 px-2 py-1 rounded-md">1446</span>
                  </div>
              </div>
            </button>
          ))}
          
          {/* Add Resource Button */}
          <button 
            onClick={() => setIsAdding(true)}
            className="border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center text-gray-400 hover:text-primary hover:border-primary hover:bg-purple-50 transition-all group min-h-[220px]"
          >
            <div className="w-12 h-12 rounded-full bg-gray-100 group-hover:bg-white flex items-center justify-center mb-3 transition-colors">
              <span className="text-3xl text-primary">+</span>
            </div>
            <span className="text-sm font-bold">إضافة مرجع جديد</span>
          </button>
        </div>
      ) : (
        <div className="text-center py-12 text-gray-400 bg-white rounded-3xl border border-dashed border-gray-200">
           <p className="text-4xl mb-2">🕵️‍♀️</p>
           <p>لا توجد نتائج مطابقة لبحثك.</p>
        </div>
      )}

      {/* Add Resource Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl w-full max-w-lg flex flex-col shadow-2xl overflow-hidden">
             <div className="p-6 border-b bg-gray-50 flex justify-between items-center">
               <h3 className="text-xl font-bold text-gray-800">إضافة إلى الدفتر</h3>
               <button onClick={() => setIsAdding(false)} className="text-gray-400 hover:text-red-500 transition">✕</button>
             </div>
             
             <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">العنوان</label>
                  <input 
                    type="text" 
                    required
                    value={newResource.title}
                    onChange={(e) => setNewResource({...newResource, title: e.target.value})}
                    placeholder="مثال: ملخص الفيزياء"
                    className="w-full border rounded-xl px-4 py-2 focus:ring-2 ring-primary outline-none bg-gray-50"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">النوع</label>
                  <select 
                    value={newResource.type}
                    onChange={(e) => setNewResource({...newResource, type: e.target.value as any})}
                    className="w-full border rounded-xl px-4 py-2 focus:ring-2 ring-primary outline-none bg-gray-50"
                  >
                      <option value="doc">مقال / ملخص</option>
                      <option value="image">صورة</option>
                      <option value="pdf">ملف PDF</option>
                      <option value="video">فيديو</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">المحتوى</label>
                  <textarea 
                    required
                    value={newResource.content}
                    onChange={(e) => setNewResource({...newResource, content: e.target.value})}
                    placeholder="اكتبي هنا..."
                    rows={5}
                    className="w-full border rounded-xl px-4 py-2 focus:ring-2 ring-primary outline-none bg-gray-50 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button 
                    type="submit"
                    className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-purple-700 transition shadow-lg"
                  >
                    حفظ
                  </button>
                </div>
             </form>
          </div>
        </div>
      )}

      {/* Notebook Viewer Modal (Improved) */}
      {selectedResource && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-70 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#fffef0] rounded-lg w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden relative border-l-[12px] border-l-gray-300">
            {/* Spiral Binding Effect (Visual) */}
            <div className="absolute left-[8px] top-0 bottom-0 flex flex-col justify-evenly py-4 z-20 pointer-events-none">
                {[...Array(10)].map((_, i) => (
                    <div key={i} className="w-4 h-4 bg-gray-800 rounded-full shadow-inner opacity-80"></div>
                ))}
            </div>

            {/* Header */}
            <div className={`p-6 border-b border-gray-200 flex justify-between items-center bg-white sticky top-0 z-10 pl-12`}>
               <div>
                  <h3 className="text-2xl font-bold font-serif text-gray-800">{selectedResource.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded text-white ${selectedResource.color} opacity-80`}>
                      {selectedResource.type.toUpperCase()}
                  </span>
               </div>
               
               <div className="flex gap-2">
                   {showMindMap && (
                       <button onClick={() => setShowMindMap(false)} className="bg-gray-100 px-3 py-1 rounded-lg text-sm text-gray-600 font-bold">
                           عودة للنص 📝
                       </button>
                   )}
                   <button 
                     onClick={handlePrint}
                     className="hover:bg-gray-100 rounded-lg px-3 py-1 text-sm text-gray-600 flex items-center gap-2 transition"
                   >
                     <span>🖨️</span>
                   </button>
                   <button 
                     onClick={() => setSelectedResource(null)}
                     className="hover:bg-red-50 hover:text-red-500 rounded-full w-8 h-8 flex items-center justify-center transition"
                   >
                     ✕
                   </button>
               </div>
            </div>
            
            {/* Content Area */}
            <div className="p-8 md:p-12 overflow-y-auto overflow-x-hidden text-gray-800 leading-9 text-lg flex-1 pl-12 relative bg-[#fffef0]">
               {showMindMap && mindMapData ? (
                   <div className="w-full flex justify-center py-10 animate-fade-in-up">
                        <MindMapNode node={mindMapData} isRoot={true} />
                   </div>
               ) : (
                   <div 
                        dangerouslySetInnerHTML={{ __html: selectedResource.content }} 
                        className="prose max-w-none font-serif relative z-10"
                        style={{
                            backgroundImage: 'linear-gradient(#e5e7eb 1px, transparent 1px)',
                            backgroundSize: '100% 2.5rem'
                        }}
                    />
               )}
            </div>
            
            {/* AI Tools Footer */}
            <div className="p-4 border-t bg-white flex flex-wrap gap-2 justify-center items-center pl-10 shadow-[0_-5px_15px_rgba(0,0,0,0.05)]">
              <span className="text-xs text-primary font-bold ml-2">مساعد الذكاء الاصطناعي:</span>
              <button 
                onClick={() => handleGenerateSummary('summary')} 
                disabled={loadingSummary}
                className="bg-purple-50 text-purple-700 border border-purple-200 px-4 py-2 rounded-full text-sm hover:bg-purple-100 transition flex items-center gap-2 disabled:opacity-50"
              >
                 ✨ تلخيص
              </button>
              <button 
                onClick={() => handleGenerateSummary('mindmap')} 
                disabled={loadingSummary}
                className="bg-blue-50 text-blue-700 border border-blue-200 px-4 py-2 rounded-full text-sm hover:bg-blue-100 transition flex items-center gap-2 disabled:opacity-50"
              >
                 {loadingSummary && !showMindMap ? 'جاري الرسم...' : '🧠 خريطة ذهنية'}
              </button>
              <button 
                onClick={() => handleGenerateSummary('definitions')} 
                disabled={loadingSummary}
                className="bg-green-50 text-green-700 border border-green-200 px-4 py-2 rounded-full text-sm hover:bg-green-100 transition flex items-center gap-2 disabled:opacity-50"
              >
                 📖 استخراج مفاهيم
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Library;
