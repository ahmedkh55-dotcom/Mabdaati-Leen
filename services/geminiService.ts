import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini API client
// Using the provided API key as a fallback if the environment variable is not set
const apiKey = process.env.API_KEY || "AIzaSyDlhwu0Ygub1yF-0UV0J56kuLKnyjr_KS8";
const ai = new GoogleGenAI({ apiKey: apiKey });

export const generateExplanation = async (questionText: string, studentAnswer: string, correctAnswer: string) => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      السياق: أنت "المعلم الذكي" في منصة "مبدعتي لين". أنت معلم خاص ومربي فاضل يدرب الطالبة الموهوبة "لين" (الصف الأول متوسط) لاختبار مقياس موهبة.
      شخصيتك: مرح، مشجع، ذكي، حكيم، ويستخدم أمثلة من الواقع.
      
      المهمة:
      الطالبة لين أجابت على سؤال.
      - السؤال: "${questionText}"
      - إجابة الطالبة: "${studentAnswer}"
      - الإجابة الصحيحة: "${correctAnswer}"
      
      المطلوب منك في الرد (وجه كلامك لـ لين مباشرة):
      1. إذا كانت إجابتها خاطئة: اشرح لها *لماذا* قد تكون اختارت هذه الإجابة (توقع الخطأ في التفكير) ثم وضح الصواب بأسلوب مبسط جداً. ابدأ بعبارة مطمئنة مثل "لا بأس يا بطلة..." أو "محاولة جيدة، لكن..."
      2. إذا كانت صحيحة: امدح ذكائها وسرعة بديهتها بجملة قصيرة ومحفزة جداً (مثل: "يا سلام عليكِ يا عبقرية!" أو "مذهلة كالعادة!").
      3. أضف "همسة ذكية": معلومة إضافية قصيرة جداً أو خدعة للحل السريع لهذا النوع من الأسئلة.
      
      ملاحظة: اجعل الرد لا يتجاوز 80 كلمة. استخدم الرموز التعبيرية 🌟💡🎉 بكثرة لرفع المعنويات.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "يبدو أن المعلم يفكر بعمق... حاولي سؤاله مرة أخرى! 🤔";
  }
};

export const chatWithTeacher = async (message: string, context: string, history: {role: string, text: string}[]) => {
    try {
        const model = 'gemini-2.5-flash';
        
        // Convert history to string format for context
        const historyText = history.map(h => `${h.role === 'user' ? 'لين' : 'المعلم'}: ${h.text}`).join('\n');

        const prompt = `
          أنت "المعلم الذكي" (Smart Teacher) في منصة "مبدعتي لين".
          شخصيتك: ودود جداً، مشجع، صبور، وخبير في اختبارات الذكاء والموهبة.
          
          السياق الحالي (السؤال الذي تدرسه لين): ${context}
          
          تاريخ المحادثة السابقة:
          ${historyText}
          
          رسالة لين الجديدة: ${message}
          
          تعليمات الرد:
          - جاوب على استفسارها بدقة علمية ولكن بأسلوب مبسط جداً يناسب عمر 12 سنة.
          - نادها باسمها "لين" دائماً.
          - استخدم الرموز التعبيرية 🌟💡 لتجعل المحادثة ممتعة وغير مملة.
          - لا تعطها الحل المباشر فوراً (إلا إذا طلبت بشدة)، بل أعطها تلميحات ذكية (Scaffolding) تقودها للحل بنفسها.
          - إذا سألت عن شيء خارج الدراسة، وجهها بلطف للعودة للتركيز بأسلوب فكاهي.
          - اجعل ردودك قصيرة ومركزة (فقرة أو فقرتين).
        `;
    
        const response = await ai.models.generateContent({
          model: model,
          contents: prompt,
        });
        
        return response.text;
      } catch (error) {
        console.error("Gemini Error:", error);
        return "المعلم مشغول قليلاً في تحضير الدرس.. هل يمكنك إعادة السؤال؟ 😅";
      }
}

export const generateTopicSummary = async (topic: string, type: 'summary' | 'definitions') => {
  try {
    const model = 'gemini-2.5-flash';
    let promptType = "";
    if (type === 'summary') promptType = "ملخص شامل وسريع للنقاط الأساسية";
    if (type === 'definitions') promptType = "قائمة بأهم التعاريف والقوانين";

    const prompt = `
      بصفتك "المعلم الذكي" لمنصة موهبة، قم بإعداد ${promptType} لموضوع: "${topic}".
      
      الشروط:
      - المحتوى موجه لطالبة في الصف الأول متوسط (أسلوب بسيط ومباشر).
      - استخدم تنسيق HTML بسيط (مثل <ul>, <li>, <strong>, <h3>) لتنسيق الإجابة بشكل جميل داخل التطبيق.
      - ركز على المعلومات التي تأتي عادة في اختبارات القدرات العقلية وموهبة.
      - اجعلها مختصرة ومفيدة للمراجعة قبل الاختبار.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini Summary Error:", error);
    return "<p>عذراً، لم أتمكن من توليد الملخص حالياً. حاول مرة أخرى.</p>";
  }
};

// New Function specifically for JSON Mind Maps
export const generateMindMapJSON = async (topic: string) => {
    try {
      const model = 'gemini-2.5-flash';
      const prompt = `
        أنشئ خريطة ذهنية لموضوع "${topic}" بصيغة JSON.
        
        الهيكل المطلوب (Strict JSON):
        {
          "id": "root",
          "label": "${topic}",
          "children": [
             { "id": "1", "label": "فكرة فرعية 1", "children": [...] },
             ...
          ]
        }
        
        الشروط:
        1. يجب أن يكون JSON صالحاً فقط بدون أي نص إضافي أو markdown.
        2. اجعل العمق 2 أو 3 مستويات كحد أقصى.
        3. استخدم مصطلحات قصيرة ومختصرة جداً في الـ "label".
        4. ركز على المفاهيم الأساسية لاختبارات الذكاء (موهبة).
      `;
  
      const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
        config: {
            responseMimeType: "application/json"
        }
      });
      
      return response.text;
    } catch (error) {
      console.error("Gemini Mindmap Error:", error);
      return null;
    }
  };
