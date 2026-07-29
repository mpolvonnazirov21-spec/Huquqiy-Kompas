import React, { useState, useEffect, useRef } from 'react';
import { 
  Scale, 
  BookOpen, 
  MessageSquare, 
  Shield, 
  Search, 
  ChevronRight, 
  Info, 
  Gavel,
  Briefcase,
  HeartPulse,
  User,
  ArrowLeft,
  Send,
  Loader2,
  Users,
  CheckCircle2,
  HelpCircle,
  PlusCircle,
  MessageCircle,
  Trophy,
  XCircle,
  Award,
  Moon,
  Sun,
  Globe,
  Library,
  Download,
  GraduationCap,
  Venus,
  Mic,
  MicOff,
  FileText,
  Paperclip,
  Trash2,
  Volume2,
  Square,
  Pause,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { GoogleGenAI, Modality } from "@google/genai";
import { RIGHTS_DATA, RightCategory, RightArticle } from './data/rights';
import { SCENARIOS_DATA, Scenario } from './data/scenarios';
import { QUIZZES_DATA, Quiz, Question } from './data/quizzes';
import { LITERATURE_DATA, Book } from './data/literature';
import { getLegalExplanation } from './services/gemini';
import { loadDocument, DocumentContent } from './services/documentService';
import { Card, CardContent, CardHeader } from './components/Card';
import { cn } from './utils/cn';
import { translations, Language } from './translations';

import { SOCIAL_ECONOMIC_RIGHTS } from './data/social_economic';

type View = 'home' | 'categories' | 'article' | 'consultant' | 'about' | 'scenarios' | 'forum' | 'quizzes' | 'social_economic' | 'lawyers' | 'literature' | 'search';

interface Topic {
  id: number;
  title: string;
  author: string;
  content: string;
  created_at: string;
}

interface Comment {
  id: number;
  topic_id: number;
  author: string;
  content: string;
  is_expert: number;
  created_at: string;
}

export default function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedCategory, setSelectedCategory] = useState<RightCategory | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<RightArticle | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'ai', content: string, image?: string }[]>([]);
  const [isLastInputVoice, setIsLastInputVoice] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [attachedFile, setAttachedFile] = useState<DocumentContent | null>(null);
  const [attachedImage, setAttachedImage] = useState<{ data: string, mimeType: string, preview: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Forum state
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newTopicTitle, setNewTopicTitle] = useState('');
  const [newTopicContent, setNewTopicContent] = useState('');
  const [newCommentContent, setNewCommentContent] = useState('');
  const [isExpertMode, setIsExpertMode] = useState(false);
  const [language, setLanguage] = useState<Language>('ru');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const t = translations[language];

  const getLangText = (data: any, lang: Language): string => {
    if (!data) return '';
    if (typeof data === 'string') return data;
    return data[lang] || data['ru'] || Object.values(data)[0] as string || '';
  };

  const getLangArray = (data: any, lang: Language): string[] => {
    if (!data) return [];
    if (Array.isArray(data)) return data;
    return data[lang] || data['ru'] || Object.values(data)[0] as string[] || [];
  };

  // Theme and Language initialization
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark';
    if (savedTheme) {
      setTheme(savedTheme);
    }
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang) setLanguage(savedLang);
  }, []);

  // Sync theme to DOM and localStorage
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  // Quiz state
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [litFilter, setLitFilter] = useState<'all' | 'uzbekistan' | 'international'>('all');
  const [isRecording, setIsRecording] = useState(false);
  const [sttLang, setSttLang] = useState('ru-RU');
  const [sttStatus, setSttStatus] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingIndex, setSpeakingIndex] = useState<number | null>(null);
  const [speechRate, setSpeechRate] = useState(1.0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const recognitionRef = useRef<any>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (currentView === 'consultant') {
      scrollToBottom();
    }
  }, [chatHistory, currentView, isTyping]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (currentView === 'forum') {
      fetchTopics();
    }
  }, [currentView]);

  const fetchTopics = async () => {
    const res = await fetch('/api/topics');
    const data = await res.json();
    setTopics(data);
  };

  const fetchComments = async (topicId: number) => {
    const res = await fetch(`/api/topics/${topicId}/comments`);
    const data = await res.json();
    setComments(data);
  };

  const handleCreateTopic = async () => {
    if (!newTopicTitle || !newTopicContent) return;
    await fetch('/api/topics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTopicTitle, author: 'Пользователь', content: newTopicContent })
    });
    setNewTopicTitle('');
    setNewTopicContent('');
    fetchTopics();
    setSelectedTopic(null);
  };

  const handleAddComment = async () => {
    if (!newCommentContent || !selectedTopic) return;
    await fetch(`/api/topics/${selectedTopic.id}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        author: isExpertMode ? (language === 'ru' ? 'Юрист-эксперт' : 'Legal Expert') : 'Пользователь', 
        content: newCommentContent,
        is_expert: isExpertMode
      })
    });
    setNewCommentContent('');
    fetchComments(selectedTopic.id);
  };

  const handleCategoryClick = (category: RightCategory) => {
    setSelectedCategory(category);
    setCurrentView('categories');
  };

  const handleArticleClick = (article: RightArticle) => {
    setSelectedArticle(article);
    setCurrentView('article');
  };

  const handleSendMessage = async () => {
    if (!chatInput.trim() && !attachedFile && !attachedImage) return;

    // Stop TTS if playing
    stopSpeaking();

    let userMsg = chatInput;
    if (attachedFile) {
      userMsg = `[Файл: ${attachedFile.metadata.name}]\n\nСодержимое документа:\n${attachedFile.text}\n\nВопрос пользователя: ${chatInput || 'Проанализируй этот документ.'}`;
    } else if (attachedImage) {
      userMsg = chatInput || (language === 'ru' ? 'Проанализируй это изображение.' : language === 'en' ? 'Analyze this image.' : 'Ushbu tasvirni tahlil qiling.');
    }

    const displayMsg = attachedFile 
      ? `📎 ${attachedFile.metadata.name}${chatInput ? `\n\n${chatInput}` : ''}` 
      : attachedImage 
        ? `🖼️ ${t.imageLabel}${chatInput ? `\n\n${chatInput}` : ''}`
        : chatInput;
    
    const isVoiceRequest = isLastInputVoice;
    const currentImage = attachedImage;
    
    setChatInput('');
    setAttachedFile(null);
    setAttachedImage(null);
    setIsLastInputVoice(false);
    setChatHistory(prev => [...prev, { role: 'user', content: displayMsg, image: currentImage?.preview }]);
    setIsTyping(true);

    const response = await getLegalExplanation(
      userMsg, 
      isVoiceRequest, 
      currentImage ? { data: currentImage.data, mimeType: currentImage.mimeType } : undefined
    );
    
    const aiResponse = response || 'Ошибка';
    setChatHistory(prev => [...prev, { role: 'ai', content: aiResponse }]);
    setIsTyping(false);

    // If it was a voice request, automatically read out the response
    if (isVoiceRequest && aiResponse !== 'Ошибка') {
      handleSpeak(aiResponse, chatHistory.length + 1);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessingFile(true);
    try {
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
          const base64 = event.target?.result as string;
          const data = base64.split(',')[1];
          setAttachedImage({
            data,
            mimeType: file.type,
            preview: base64
          });
          setAttachedFile(null);
        };
        reader.readAsDataURL(file);
      } else {
        const content = await loadDocument(file);
        setAttachedFile(content);
        setAttachedImage(null);
      }
    } catch (error: any) {
      alert(error.message);
    } finally {
      setIsProcessingFile(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  /**
   * Speech-to-Text Implementation
   * Supports: Uzbek, Russian, English
   */
  const toggleSpeechRecognition = () => {
    if (isRecording) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
          recognitionRef.current = null;
        } catch (e) {
          console.error('Error aborting recognition:', e);
        }
      }
      setIsRecording(false);
      setSttStatus(null);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert(t.sttNoSupport);
      return;
    }

    // Ensure any stale recognition is aborted
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch (e) {}
    }

    const newRecognition = new SpeechRecognition();
    recognitionRef.current = newRecognition;
    
    // Configuration - simplified for maximum stability
    newRecognition.lang = sttLang;
    newRecognition.interimResults = false;
    newRecognition.continuous = false; 
    newRecognition.maxAlternatives = 1;

    newRecognition.onstart = () => {
      setIsRecording(true);
      setSttStatus('Слушаю...');
    };

    newRecognition.onresult = (event: any) => {
      setSttStatus(null);
      const transcript = event.results[0][0].transcript;
      if (transcript) {
        setChatInput(prev => prev + (prev ? ' ' : '') + transcript);
        setIsLastInputVoice(true);
      }
    };

    newRecognition.onerror = (event: any) => {
      console.error('Speech recognition error:', event.error);
      setIsRecording(false);
      setSttStatus(null);
      recognitionRef.current = null;
      
      switch (event.error) {
        case 'not-allowed':
        case 'service-not-allowed':
          alert('Доступ к микрофону заблокирован. Проверьте настройки браузера и системы.');
          break;
        case 'audio-capture':
          alert('Ошибка захвата звука. Пожалуйста, убедитесь, что микрофон не занят другим приложением и попробуйте еще раз через несколько секунд.');
          break;
        case 'network':
          alert('Ошибка сети. Проверьте интернет-соединение.');
          break;
        case 'no-speech':
          // Just stop silently
          break;
        default:
          alert(`${t.sttError}: ${event.error}`);
      }
    };

    newRecognition.onend = () => {
      setIsRecording(false);
      setSttStatus(null);
      recognitionRef.current = null;
    };

    // Small delay to ensure hardware is released from any previous aborts
    setTimeout(() => {
      try {
        if (recognitionRef.current === newRecognition) {
          newRecognition.start();
        }
      } catch (e: any) {
        console.error('Failed to start recognition:', e);
        setIsRecording(false);
        recognitionRef.current = null;
      }
    }, 150);
  };

  const handleQuizAnswer = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);
    if (index === activeQuiz!.questions[currentQuestionIndex].correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < activeQuiz!.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  const renderHeaderNav = () => (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setCurrentView('home')}
          >
            <div className="w-8 h-8 bg-uz-blue rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
              <Scale className="text-white w-5 h-5" />
            </div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white hidden sm:block">
              {t.appName}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-all"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            
            <div className="relative group">
              <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-all flex items-center gap-1">
                <Globe className="w-5 h-5" />
                <span className="text-[10px] font-bold uppercase">{language.split('_')[0]}</span>
              </button>
              <div className="absolute right-0 top-full mt-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[60] min-w-[140px] overflow-hidden">
                {(['uz_lat', 'uz_cyr', 'ru', 'en'] as Language[]).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => changeLanguage(lang)}
                    className={cn(
                      "w-full text-left px-4 py-2.5 text-xs hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors",
                      language === lang ? "text-uz-blue font-bold" : "text-slate-600 dark:text-slate-400"
                    )}
                  >
                    {lang === 'uz_lat' ? 'O\'zbek (L)' : lang === 'uz_cyr' ? 'Ўзбек (К)' : lang === 'ru' ? 'Русский' : 'English'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );

  const renderHome = () => (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto space-y-12 py-12"
    >
      <section className="text-center space-y-6">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white tracking-tight">
          {t.appName}
        </h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-lg mx-auto text-base leading-relaxed">
          {t.mission}
        </p>
        
        <div className="max-w-xl mx-auto relative mt-10">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text"
            placeholder={t.searchPlaceholder}
            className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm focus:ring-2 focus:ring-uz-blue/20 focus:border-uz-blue outline-none transition-all dark:text-white text-base"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value.length > 0) setCurrentView('search');
            }}
            onKeyDown={(e) => e.key === 'Enter' && searchQuery.trim() && setCurrentView('search')}
          />
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {[
          { id: 'categories', title: t.categories, icon: Shield, color: 'bg-blue-50 text-blue-600' },
          { id: 'consultant', title: t.consultant, icon: MessageSquare, color: 'bg-indigo-50 text-indigo-600' },
          { id: 'scenarios', title: t.examples, icon: Gavel, color: 'bg-emerald-50 text-emerald-600' },
          { id: 'quizzes', title: t.quizzes, icon: Trophy, color: 'bg-amber-50 text-amber-600' },
          { id: 'forum', title: t.forum, icon: Users, color: 'bg-purple-50 text-purple-600' },
          { id: 'literature', title: t.legalLiterature, icon: Library, color: 'bg-white dark:bg-slate-800 text-slate-600' },
        ].map((item) => (
          <button 
            key={item.id}
            onClick={() => setCurrentView(item.id as View)}
            className="group p-6 md:p-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl text-left transition-all hover:border-uz-blue hover:shadow-lg hover:-translate-y-1"
          >
            <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110", item.color)}>
              <item.icon className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{item.title}</h3>
            <div className="flex items-center text-slate-400 text-xs font-medium group-hover:text-uz-blue transition-colors">
              {t.readMore} <ChevronRight className="w-3 h-3 ml-1" />
            </div>
          </button>
        ))}
      </section>

      <div className="pt-12 border-t border-slate-100 dark:border-slate-800">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-slate-400 text-xs font-medium">
          <p>© 2024 {t.appName}. {t.allRightsReserved}</p>
          <div className="flex gap-6">
            <button onClick={() => setCurrentView('about')} className="hover:text-uz-blue transition-colors">{t.about}</button>
            <button className="hover:text-uz-blue transition-colors">Privacy</button>
            <button className="hover:text-uz-blue transition-colors">Terms</button>
          </div>
        </div>
      </div>
    </motion.div>
  );

  const renderScenarios = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => setCurrentView('home')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"><ArrowLeft className="w-5 h-5 dark:text-white" /></button>
        <h2 className="text-3xl font-serif font-bold text-slate-900 dark:text-white">{t.examples}</h2>
      </div>
      <div className="grid gap-6">
        {SCENARIOS_DATA.map((scenario) => (
          <Card key={scenario.id} className="overflow-visible">
            <CardHeader className="bg-slate-50/50 dark:bg-slate-800/50 p-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{getLangText(scenario.title, language)}</h3>
            </CardHeader>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">{t.situation}</h4>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{getLangText(scenario.description, language)}</p>
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-uz-green uppercase tracking-widest">{t.outcome}</h4>
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{getLangText(scenario.outcome, language)}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100 dark:border-slate-700">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">{t.rightsInvolved}</h4>
                  <div className="flex flex-wrap gap-2">
                    {getLangArray(scenario.rightsInvolved, language).map((r, i) => <span key={i} className="bg-uz-blue/10 text-uz-blue px-2 py-1 rounded text-[10px] font-bold">{r}</span>)}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">{t.legalBasis}</h4>
                  <div className="flex flex-wrap gap-2">
                    {getLangArray(scenario.legalBasis, language).map((l, i) => <span key={i} className="bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 px-2 py-1 rounded text-[10px] font-bold border border-slate-200 dark:border-slate-600">{l}</span>)}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  );

  const renderForum = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => setCurrentView('home')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"><ArrowLeft className="w-5 h-5 dark:text-white" /></button>
          <h2 className="text-3xl font-serif font-bold text-slate-900 dark:text-white">{t.forum}</h2>
        </div>
        {!selectedTopic && (
          <button 
            onClick={() => setSelectedTopic({ id: 0, title: '', author: '', content: '', created_at: '' })}
            className="flex items-center gap-2 bg-uz-blue text-white px-4 py-2 rounded-xl font-bold text-sm"
          >
            <PlusCircle className="w-4 h-4" /> {t.createTopic}
          </button>
        )}
      </div>

      {selectedTopic && selectedTopic.id === 0 ? (
        <Card>
          <CardContent className="p-8 space-y-4">
            <h3 className="text-xl font-bold dark:text-white">{t.createTopic}</h3>
            <input 
              type="text" 
              placeholder={t.topicTitle} 
              className="w-full p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-uz-blue/20 dark:text-white"
              value={newTopicTitle}
              onChange={(e) => setNewTopicTitle(e.target.value)}
            />
            <textarea 
              placeholder={t.topicContent} 
              className="w-full p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-uz-blue/20 h-32 dark:text-white"
              value={newTopicContent}
              onChange={(e) => setNewTopicContent(e.target.value)}
            />
            <div className="flex gap-2">
              <button onClick={handleCreateTopic} className="bg-uz-blue text-white px-6 py-2 rounded-xl font-bold">{t.postTopic}</button>
              <button onClick={() => setSelectedTopic(null)} className="text-slate-500 font-bold px-6 py-2">{t.back}</button>
            </div>
          </CardContent>
        </Card>
      ) : selectedTopic ? (
        <div className="space-y-6">
          <button onClick={() => setSelectedTopic(null)} className="flex items-center text-slate-500 hover:text-uz-blue transition-colors font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" /> {t.backToList}
          </button>
          <Card>
            <CardContent className="p-8 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{selectedTopic.title}</h3>
                <span className="text-xs text-slate-400">{new Date(selectedTopic.created_at).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <User className="w-4 h-4" /> {selectedTopic.author}
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{selectedTopic.content}</p>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-uz-blue" /> {t.comments} ({comments.length})
            </h4>
            {comments.map((comment) => (
              <div key={comment.id} className={cn("p-6 rounded-2xl border transition-colors shadow-sm", comment.is_expert ? "bg-white dark:bg-uz-blue/10 border-uz-blue/20" : "bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700")}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className={cn("font-bold text-sm", comment.is_expert ? "text-uz-blue" : "text-slate-900 dark:text-white")}>{comment.author}</span>
                    {comment.is_expert === 1 && <span className="bg-uz-blue text-white text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">{t.expert}</span>}
                  </div>
                  <span className="text-[10px] text-slate-400">{new Date(comment.created_at).toLocaleString()}</span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300">{comment.content}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4 pt-6 border-t border-slate-100 dark:border-slate-700">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-slate-900 dark:text-white">{t.addComment}</h4>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={isExpertMode} onChange={(e) => setIsExpertMode(e.target.checked)} className="w-4 h-4 text-uz-blue rounded" />
                <span className="text-xs text-slate-500">{t.expertMode}</span>
              </label>
            </div>
            <textarea 
              placeholder={t.addComment} 
              className="w-full p-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl outline-none focus:ring-2 focus:ring-uz-blue/20 h-24 text-sm dark:text-white"
              value={newCommentContent}
              onChange={(e) => setNewCommentContent(e.target.value)}
            />
            <button onClick={handleAddComment} className="bg-uz-blue text-white px-8 py-2 rounded-xl font-bold text-sm">{t.postComment}</button>
          </div>
        </div>
      ) : (
        <div className="grid gap-4">
          {topics.map((topic) => (
            <Card key={topic.id} className="cursor-pointer hover:border-uz-blue transition-all" onClick={() => { setSelectedTopic(topic); fetchComments(topic.id); }}>
              <CardContent className="p-6 flex items-center justify-between">
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-900 dark:text-white">{topic.title}</h3>
                  <div className="flex items-center gap-4 text-xs text-slate-400">
                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> {topic.author}</span>
                    <span>{new Date(topic.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
                <ChevronRight className="text-slate-300 w-5 h-5" />
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </motion.div>
  );

  const renderQuizzes = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => setCurrentView('home')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"><ArrowLeft className="w-5 h-5 dark:text-white" /></button>
        <h2 className="text-3xl font-serif font-bold text-slate-900 dark:text-white">{t.quizzes}</h2>
      </div>

      {!activeQuiz ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {QUIZZES_DATA.map((quiz) => (
            <Card key={quiz.id} className="cursor-pointer hover:border-uz-green transition-all" onClick={() => { setActiveQuiz(quiz); setCurrentQuestionIndex(0); setScore(0); setShowResult(false); setSelectedOption(null); setIsAnswered(false); }}>
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-uz-green/10 rounded-xl flex items-center justify-center">
                  <HelpCircle className="text-uz-green w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{getLangText(quiz.title, language)}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm">{quiz.questions.length} {t.questionsCount}</p>
                <button className="text-uz-green text-sm font-bold uppercase tracking-widest">{t.startQuiz}</button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : showResult ? (
        <Card className="text-center p-12 space-y-6">
          <div className="w-20 h-20 bg-uz-green/10 rounded-full flex items-center justify-center mx-auto">
            <Trophy className="text-uz-green w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h3 className="text-3xl font-bold dark:text-white">{t.quizCompleted}</h3>
            <p className="text-slate-500 dark:text-slate-400">{t.yourScore}: <span className="text-uz-green font-bold">{score}</span> {t.of} {activeQuiz.questions.length}</p>
          </div>
          <button 
            onClick={() => setActiveQuiz(null)}
            className="bg-uz-blue text-white px-8 py-3 rounded-xl font-bold"
          >
            {t.backToList}
          </button>
        </Card>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{t.question} {currentQuestionIndex + 1} {t.of} {activeQuiz.questions.length}</span>
            <div className="w-32 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-uz-green transition-all duration-500" 
                style={{ width: `${((currentQuestionIndex + 1) / activeQuiz.questions.length) * 100}%` }}
              />
            </div>
          </div>
          <Card>
            <CardContent className="p-8 space-y-8">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{getLangText(activeQuiz.questions[currentQuestionIndex].text, language)}</h3>
              <div className="grid gap-3">
                {getLangArray(activeQuiz.questions[currentQuestionIndex].options, language).map((option, i) => (
                  <button 
                    key={i}
                    onClick={() => handleQuizAnswer(i)}
                    disabled={isAnswered}
                    className={cn(
                      "w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between",
                      isAnswered 
                        ? i === activeQuiz.questions[currentQuestionIndex].correctIndex
                          ? "bg-uz-green/10 border-uz-green text-uz-green font-bold"
                          : i === selectedOption
                            ? "bg-uz-red/10 border-uz-red text-uz-red"
                            : "bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 opacity-50"
                        : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-uz-blue hover:bg-slate-50 dark:hover:bg-slate-700 dark:text-white"
                    )}
                  >
                    {option}
                    {isAnswered && i === activeQuiz.questions[currentQuestionIndex].correctIndex && <CheckCircle2 className="w-5 h-5" />}
                    {isAnswered && i === selectedOption && i !== activeQuiz.questions[currentQuestionIndex].correctIndex && <XCircle className="w-5 h-5" />}
                  </button>
                ))}
              </div>

              {isAnswered && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm space-y-2"
                >
                  <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 text-sm">
                    <Info className="w-4 h-4 text-uz-blue" /> {t.explanation}
                  </h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{getLangText(activeQuiz.questions[currentQuestionIndex].explanation, language)}</p>
                  <button 
                    onClick={nextQuestion}
                    className="mt-4 w-full bg-uz-blue text-white py-3 rounded-xl font-bold"
                  >
                    {currentQuestionIndex === activeQuiz.questions.length - 1 ? t.showResult : t.nextQuestion}
                  </button>
                </motion.div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </motion.div>
  );

  const renderSocialEconomic = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => setCurrentView('home')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"><ArrowLeft className="w-5 h-5 dark:text-white" /></button>
        <h2 className="text-3xl font-serif font-bold text-slate-900 dark:text-white">{getLangText(SOCIAL_ECONOMIC_RIGHTS.title, language)}</h2>
      </div>
      <p className="text-slate-600 dark:text-slate-400">{getLangText(SOCIAL_ECONOMIC_RIGHTS.description, language)}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SOCIAL_ECONOMIC_RIGHTS.categories.map((cat) => (
          <Card key={cat.id} className="h-full flex flex-col">
            <CardHeader className="bg-white dark:bg-slate-800/50 p-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{getLangText(cat.title, language)}</h3>
            </CardHeader>
            <CardContent className="p-8 space-y-6 flex-1">
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-uz-blue uppercase tracking-widest">{t.rightsAndFreedoms}</h4>
                <ul className="space-y-2">
                  {getLangArray(cat.rights, language).map((r, i) => (
                    <li key={i} className="text-sm text-slate-700 dark:text-slate-300 flex gap-2">
                      <CheckCircle2 className="w-4 h-4 text-uz-green shrink-0 mt-0.5" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-uz-red uppercase tracking-widest">{t.duties}</h4>
                <ul className="space-y-2">
                  {getLangArray(cat.duties, language).map((d, i) => (
                    <li key={i} className="text-sm text-slate-700 dark:text-slate-300 flex gap-2">
                      <div className="w-1.5 h-1.5 bg-uz-red rounded-full shrink-0 mt-1.5" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-4 border-t border-slate-100 dark:border-slate-700">
                <p className="text-xs italic text-slate-500 dark:text-slate-400">{getLangText(cat.notes, language)}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-white dark:bg-uz-blue/10 border-slate-200 dark:border-uz-blue/20 shadow-sm">
        <CardContent className="p-8 space-y-4">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t.generalPrinciples}</h3>
          <ul className="space-y-3">
            {getLangArray(SOCIAL_ECONOMIC_RIGHTS.general_principles, language).map((p, i) => (
              <li key={i} className="text-sm text-slate-700 dark:text-slate-300 flex gap-3">
                <Info className="w-5 h-5 text-uz-blue shrink-0" />
                {p}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );

  const renderCategories = () => (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6"
    >
      <button 
        onClick={() => setCurrentView('home')}
        className="flex items-center text-slate-500 hover:text-uz-blue transition-colors font-medium"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> {t.back}
      </button>
      
      <div className="space-y-2">
        <h2 className="text-3xl font-serif font-bold text-slate-900 dark:text-white">{getLangText(selectedCategory?.title, language)}</h2>
        <p className="text-slate-500 dark:text-slate-400">{getLangText(selectedCategory?.description, language)}</p>
      </div>

      <div className="grid gap-4">
        {selectedCategory?.articles.map((article) => (
          <Card 
            key={article.id} 
            className="cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
            onClick={() => handleArticleClick(article)}
          >
            <CardContent className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-uz-blue/10 rounded-lg flex items-center justify-center">
                  <BookOpen className="text-uz-blue w-5 h-5" />
                </div>
                <span className="font-bold text-slate-900 dark:text-white">{getLangText(article.title, language)}</span>
              </div>
              <ChevronRight className="text-slate-300 w-5 h-5" />
            </CardContent>
          </Card>
        ))}
      </div>
    </motion.div>
  );

  const renderArticle = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-8"
    >
      <button 
        onClick={() => setCurrentView('categories')}
        className="flex items-center text-slate-500 hover:text-uz-blue transition-colors font-medium"
      >
        <ArrowLeft className="w-4 h-4 mr-2" /> {t.backToList}
      </button>

      <article className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-8 md:p-12 shadow-sm space-y-8 transition-colors">
        <header className="space-y-4">
          <h2 className="text-4xl font-serif font-bold text-slate-900 dark:text-white leading-tight">
            {getLangText(selectedArticle?.title, language)}
          </h2>
          <div className="h-1 w-20 bg-uz-blue rounded-full" />
        </header>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
            {getLangText(selectedArticle?.content, language)}
          </p>
        </div>

        <div className="pt-8 border-t border-slate-100 dark:border-slate-700">
          <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">{t.normativeActs}</h4>
          <div className="flex flex-wrap gap-2">
            {getLangArray(selectedArticle?.references, language).map((ref, i) => (
              <span key={i} className="bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-400 px-3 py-1 rounded-full text-xs font-medium border border-slate-200 dark:border-slate-600 shadow-sm">
                {ref}
              </span>
            ))}
          </div>
        </div>
      </article>
    </motion.div>
  );

  const handleSpeak = async (text: string, index: number) => {
    if (speakingIndex === index && isSpeaking) {
      pauseSpeaking();
      return;
    }

    if (speakingIndex === index && audioRef.current && !isSpeaking) {
      resumeSpeaking();
      return;
    }

    stopSpeaking();
    setSpeakingIndex(index);
    setIsSpeaking(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: text }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' }, // Kore is the realistic, calm, confident female voice
            },
          },
        },
      });

      const part = response.candidates?.[0]?.content?.parts?.[0];
      const base64Audio = part?.inlineData?.data;
      const mimeType = part?.inlineData?.mimeType || 'audio/wav';

      if (base64Audio) {
        // Convert base64 to Uint8Array
        const byteCharacters = atob(base64Audio);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        let byteArray = new Uint8Array(byteNumbers);

        // WAV Header logic...
        const isWav = byteArray[0] === 0x52 && byteArray[1] === 0x49 && byteArray[2] === 0x46 && byteArray[3] === 0x46;
        if (!isWav && (mimeType.includes('pcm') || mimeType === 'audio/wav')) {
          const sampleRate = 24000;
          const numChannels = 1;
          const bitsPerSample = 16;
          const header = new ArrayBuffer(44);
          const view = new DataView(header);
          view.setUint32(0, 0x52494646, false);
          view.setUint32(4, 36 + byteArray.length, true);
          view.setUint32(8, 0x57415645, false);
          view.setUint32(12, 0x666d7420, false);
          view.setUint32(16, 16, true);
          view.setUint16(20, 1, true);
          view.setUint16(22, numChannels, true);
          view.setUint32(24, sampleRate, true);
          view.setUint32(28, sampleRate * numChannels * bitsPerSample / 8, true);
          view.setUint16(32, numChannels * bitsPerSample / 8, true);
          view.setUint16(34, bitsPerSample, true);
          view.setUint32(36, 0x64617461, false);
          view.setUint32(40, byteArray.length, true);
          const combined = new Uint8Array(header.byteLength + byteArray.length);
          combined.set(new Uint8Array(header), 0);
          combined.set(byteArray, header.byteLength);
          byteArray = combined;
        }

        const blob = new Blob([byteArray], { type: 'audio/wav' });
        const audioUrl = URL.createObjectURL(blob);
        const audio = new Audio(audioUrl);
        audio.playbackRate = speechRate;
        audioRef.current = audio;
        
        audio.onended = () => {
          setIsSpeaking(false);
          setSpeakingIndex(null);
          URL.revokeObjectURL(audioUrl);
        };

        audio.onerror = (e) => {
          console.error("Audio element error:", e);
          setIsSpeaking(false);
          setSpeakingIndex(null);
          URL.revokeObjectURL(audioUrl);
          handleBrowserSpeak(text, index);
        };

        await audio.play();
      } else {
        handleBrowserSpeak(text, index);
      }
    } catch (error) {
      console.error("TTS Error:", error);
      handleBrowserSpeak(text, index);
    }
  };

  const handleBrowserSpeak = (text: string, index: number) => {
    if (!window.speechSynthesis) return;
    
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = speechRate;
    utterance.lang = sttLang;
    
    // Try to find a pleasant female voice
    const voices = window.speechSynthesis.getVoices();
    const femaleVoice = voices.find(v => v.name.includes('Female') || v.name.includes('Google') || v.name.includes('Russian') || v.name.includes('Uzbek'));
    if (femaleVoice) utterance.voice = femaleVoice;

    utterance.onend = () => {
      setIsSpeaking(false);
      setSpeakingIndex(null);
    };

    setIsSpeaking(true);
    setSpeakingIndex(index);
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setSpeakingIndex(null);
  };

  const pauseSpeaking = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.pause();
    }
    setIsSpeaking(false);
  };

  const resumeSpeaking = () => {
    if (audioRef.current) {
      audioRef.current.play();
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.resume();
    }
    setIsSpeaking(true);
  };

  const renderConsultant = () => (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-1 flex flex-col max-w-4xl mx-auto w-full h-[calc(100dvh-12rem)] md:h-[calc(100dvh-14rem)]"
    >
      <div className="flex items-center justify-between mb-4 px-2">
        <button 
          onClick={() => setCurrentView('home')}
          className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> {t.online}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 md:px-4 space-y-6 md:space-y-8 no-scrollbar pb-10 overscroll-contain">
        {chatHistory.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-6 opacity-40 py-10">
            <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-3xl flex items-center justify-center shadow-sm">
              <Scale className="text-uz-blue w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-bold dark:text-white">{t.femidaConsultant}</h3>
              <p className="text-xs max-w-xs mx-auto dark:text-slate-400 leading-relaxed">
                {t.femidaName} готова ответить на ваши вопросы по законодательству Узбекистана.
              </p>
            </div>
          </div>
        )}
        {chatHistory.map((msg, i) => (
          <div 
            key={i} 
            className={cn(
              "flex gap-3 md:gap-4 max-w-[95%] md:max-w-[90%]",
              msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
            )}
          >
            <div className={cn(
              "w-7 h-7 md:w-8 md:h-8 rounded-xl flex items-center justify-center shrink-0 shadow-sm",
              msg.role === 'user' ? "bg-uz-blue" : "bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800"
            )}>
              {msg.role === 'user' ? <User className="text-white w-3.5 h-3.5 md:w-4 md:h-4" /> : <Scale className="text-uz-blue w-3.5 h-3.5 md:w-4 md:h-4" />}
            </div>
            <div className={cn(
              "p-4 md:p-5 rounded-2xl text-sm leading-relaxed shadow-sm relative group/msg",
              msg.role === 'user' ? "bg-uz-blue text-white" : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-800"
            )}>
              {msg.image && (
                <div className="mb-3 rounded-xl overflow-hidden border border-white/20 shadow-md max-w-sm">
                  <img src={msg.image} alt="User upload" className="w-full h-auto" />
                </div>
              )}
              <div className="markdown-body text-xs md:text-sm">
                <Markdown
                  components={{
                    strong: ({ children }) => {
                      const content = React.Children.toArray(children).join('');
                      if (content.includes('[КРАСНЫМ]')) {
                        return <strong className="text-red-600 font-bold">{children}</strong>;
                      }
                      return <strong className="font-bold">{children}</strong>;
                    },
                    a: ({ node, ...props }) => (
                      <a 
                        {...props} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="text-uz-blue hover:underline font-medium"
                      />
                    )
                  }}
                >
                  {msg.content}
                </Markdown>
              </div>
              
              {msg.role === 'ai' && (
                <div className="absolute -bottom-8 left-0 flex items-center gap-2 opacity-100 md:opacity-0 md:group-hover/msg:opacity-100 transition-opacity z-10">
                  <button 
                    onClick={() => handleSpeak(msg.content, i)}
                    className={cn(
                      "p-2 rounded-xl border transition-all flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider shadow-sm",
                      speakingIndex === i 
                        ? "bg-uz-blue text-white border-uz-blue" 
                        : "bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-800 text-slate-400 hover:text-uz-blue"
                    )}
                  >
                    {speakingIndex === i && isSpeaking ? (
                      <>
                        <Pause className="w-3.5 h-3.5" /> {t.pause}
                        <div className="flex items-end gap-0.5 h-3 ml-1">
                          {[1, 2, 3, 4].map(j => (
                            <motion.div 
                              key={j}
                              className="w-0.5 bg-white rounded-full"
                              animate={{ height: ["20%", "100%", "20%"] }}
                              transition={{ repeat: Infinity, duration: 0.6, delay: j * 0.1 }}
                            />
                          ))}
                        </div>
                      </>
                    ) : speakingIndex === i && !isSpeaking ? (
                      <>
                        <Play className="w-3.5 h-3.5" /> {t.resume}
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" /> {t.speak}
                      </>
                    )}
                  </button>
                  {speakingIndex === i && (
                    <button 
                      onClick={stopSpeaking}
                      className="p-2 rounded-xl border bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-800 text-slate-400 hover:text-red-500 transition-all shadow-sm"
                    >
                      <Square className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-3 md:gap-4">
            <div className="w-7 h-7 md:w-8 md:h-8 rounded-xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-800 flex items-center justify-center shrink-0 shadow-sm">
              <Loader2 className="text-uz-blue w-3.5 h-3.5 md:w-4 md:h-4 animate-spin" />
            </div>
            <div className="bg-white dark:bg-slate-900 p-4 md:p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
              <div className="flex gap-1.5">
                <div className="w-1 h-1 bg-slate-300 rounded-full animate-bounce" />
                <div className="w-1 h-1 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1 h-1 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <div className="mt-auto p-3 md:p-4 bg-white dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800 space-y-3 md:space-y-4">
        {attachedFile && (
          <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="w-8 h-8 bg-white dark:bg-slate-800 rounded-lg flex items-center justify-center shrink-0 shadow-sm">
                <FileText className="w-4 h-4 text-uz-blue" />
              </div>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400 truncate">{attachedFile.metadata.name}</span>
            </div>
            <button 
              onClick={() => setAttachedFile(null)}
              className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors group"
            >
              <Trash2 className="w-4 h-4 text-slate-400 group-hover:text-red-500" />
            </button>
          </div>
        )}

        {attachedImage && (
          <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-2 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="relative w-16 h-16 bg-white dark:bg-slate-800 rounded-lg overflow-hidden shrink-0 shadow-sm border border-slate-100 dark:border-slate-700">
                <img src={attachedImage.preview} alt="Preview" className="w-full h-full object-cover" />
              </div>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400 truncate">{t.imageReady}</span>
            </div>
            <button 
              onClick={() => setAttachedImage(null)}
              className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors group"
            >
              <Trash2 className="w-4 h-4 text-slate-400 group-hover:text-red-500" />
            </button>
          </div>
        )}
        
        {attachedFile && !chatInput.trim() && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center mb-4"
          >
            <button 
              onClick={handleSendMessage}
              className="flex items-center gap-2 px-6 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-emerald-500/20 transition-all hover:scale-105"
            >
              <FileText className="w-3.5 h-3.5" />
              Профессиональный анализ документа
            </button>
          </motion.div>
        )}
        
        <div className="flex items-center gap-3">
          <div className="flex-1 relative flex items-center">
            <input 
              type="text"
              placeholder={t.askQuestion}
              className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-5 py-4 pr-12 outline-none focus:ring-2 focus:ring-uz-blue/10 focus:border-uz-blue transition-all dark:text-white text-sm"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <button 
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessingFile}
              className="absolute right-4 p-1.5 text-slate-400 hover:text-uz-blue transition-colors disabled:opacity-50"
              title={t.uploadFile}
            >
              {isProcessingFile ? <Loader2 className="w-5 h-5 animate-spin" /> : <Paperclip className="w-5 h-5" />}
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button 
              onClick={toggleSpeechRecognition}
              className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-sm",
                isRecording 
                  ? "bg-red-500 text-white animate-pulse" 
                  : "bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-400 hover:text-uz-blue"
              )}
              title={t.voiceInput}
            >
              {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>
            <button 
              onClick={handleSendMessage}
              disabled={(!chatInput.trim() && !attachedFile) || isTyping}
              className="w-12 h-12 bg-uz-blue text-white rounded-2xl flex items-center justify-center transition-all shadow-lg shadow-uz-blue/20 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-center gap-4">
          <div className="flex items-center gap-2 mr-4">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{t.speechRate}</span>
            <select 
              value={speechRate} 
              onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
              className="text-[10px] font-bold bg-transparent border-none outline-none text-uz-blue cursor-pointer"
            >
              <option value="0.9">0.9x</option>
              <option value="1.0">1.0x</option>
              <option value="1.1">1.1x</option>
            </select>
          </div>
          {[
            { code: 'uz-UZ', label: 'UZ' },
            { code: 'ru-RU', label: 'RU' },
            { code: 'en-US', label: 'EN' }
          ].map((l) => (
            <button
              key={l.code}
              onClick={() => setSttLang(l.code)}
              className={cn(
                "text-[10px] font-bold tracking-widest transition-all px-2 py-1 rounded-md",
                sttLang === l.code 
                  ? "text-uz-blue bg-uz-blue/5" 
                  : "text-slate-400 hover:text-slate-600"
              )}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>

      <input 
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept=".pdf,.docx,image/*"
        onChange={handleFileUpload}
      />
    </motion.div>
  );

  const renderSearch = () => {
    const filteredResults: { category: RightCategory; article: RightArticle }[] = [];
    
    if (searchQuery.trim()) {
      RIGHTS_DATA.forEach(category => {
        category.articles.forEach(article => {
          const title = getLangText(article.title, language).toLowerCase();
          const content = getLangText(article.content, language).toLowerCase();
          const query = searchQuery.toLowerCase();
          
          if (title.includes(query) || content.includes(query)) {
            filteredResults.push({ category, article });
          }
        });
      });
    }

    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
        <div className="flex items-center gap-4">
          <button onClick={() => setCurrentView('home')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"><ArrowLeft className="w-5 h-5 dark:text-white" /></button>
          <h2 className="text-3xl font-serif font-bold text-slate-900 dark:text-white">{t.searchResults}</h2>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input 
            type="text"
            placeholder={t.searchPlaceholder}
            className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm focus:ring-2 focus:ring-uz-blue/20 focus:border-uz-blue outline-none transition-all dark:text-white text-base"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {filteredResults.length > 0 ? (
          <div className="grid gap-4">
            {filteredResults.map(({ category, article }, index) => (
              <button
                key={`${article.id}-${index}`}
                onClick={() => {
                  setSelectedCategory(category);
                  setSelectedArticle(article);
                  setCurrentView('article');
                }}
                className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-left transition-all hover:border-uz-blue hover:shadow-md group"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-uz-blue transition-colors">
                    {getLangText(article.title, language)}
                  </h3>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded">
                    {getLangText(category.title, language)}
                  </span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {getLangText(article.content, language)}
                </p>
              </button>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 opacity-40">
            <Search className="w-12 h-12 mx-auto mb-4" />
            <p className="text-lg font-medium">{t.noResults}</p>
          </div>
        )}
      </motion.div>
    );
  };

  const renderLawyers = () => (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
      <div className="flex items-center gap-4">
        <button onClick={() => setCurrentView('home')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"><ArrowLeft className="w-5 h-5 dark:text-white" /></button>
        <h2 className="text-3xl font-serif font-bold text-slate-900 dark:text-white">{t.lawyersSection}</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="bg-white dark:bg-uz-blue/10 border-slate-200 dark:border-uz-blue/20 shadow-sm">
          <CardContent className="p-8 space-y-4">
            <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm">
              <Users className="text-uz-blue w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold dark:text-white">Обмен опытом</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">Платформа для профессионального обсуждения сложных кейсов и судебной практики.</p>
            <button onClick={() => setCurrentView('forum')} className="bg-uz-blue text-white px-6 py-2 rounded-xl font-bold text-sm">Перейти к обсуждениям</button>
          </CardContent>
        </Card>
        
        <Card className="bg-white dark:bg-uz-green/10 border-slate-200 dark:border-uz-green/20 shadow-sm">
          <CardContent className="p-8 space-y-4">
            <div className="w-12 h-12 bg-white dark:bg-slate-800 rounded-xl flex items-center justify-center shadow-sm">
              <GraduationCap className="text-uz-green w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold dark:text-white">Повышение квалификации</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">Доступ к вебинарам, курсам и аналитическим материалам для юристов.</p>
            <button className="bg-uz-green text-white px-6 py-2 rounded-xl font-bold text-sm">Просмотр курсов</button>
          </CardContent>
        </Card>
      </div>

      <section className="space-y-4">
        <h3 className="text-xl font-bold dark:text-white">Последние новости права</h3>
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <Card key={i}>
              <CardContent className="p-6 flex gap-4">
                <div className="shrink-0 w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center">
                  <BookOpen className="text-slate-400 w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold dark:text-white">Изменения в Гражданском кодексе: что нужно знать практикующему юристу</h4>
                  <p className="text-xs text-slate-500">28 февраля 2024 • 5 мин чтения</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </motion.div>
  );

  const handleReadBook = (url: string) => {
    window.open(url, '_blank');
  };

  const renderLiterature = () => {
    const filteredLit = LITERATURE_DATA.filter(book => litFilter === 'all' || book.category === litFilter);

    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
        <div className="flex items-center gap-4">
          <button onClick={() => setCurrentView('home')} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"><ArrowLeft className="w-5 h-5 dark:text-white" /></button>
          <h2 className="text-3xl font-serif font-bold text-slate-900 dark:text-white">{t.legalLiterature}</h2>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          <button 
            onClick={() => setLitFilter('all')}
            className={cn("px-4 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap", litFilter === 'all' ? "bg-uz-blue text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400")}
          >
            Все
          </button>
          <button 
            onClick={() => setLitFilter('uzbekistan')}
            className={cn("px-4 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap", litFilter === 'uzbekistan' ? "bg-uz-blue text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400")}
          >
            {t.uzbLiterature}
          </button>
          <button 
            onClick={() => setLitFilter('international')}
            className={cn("px-4 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap", litFilter === 'international' ? "bg-uz-blue text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400")}
          >
            {t.intlLiterature}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredLit.map((book) => (
            <Card key={book.id} className="group bg-white dark:bg-slate-900 shadow-sm">
              <CardContent className="p-8 space-y-4">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 bg-white dark:bg-slate-700 rounded-xl flex items-center justify-center group-hover:bg-uz-blue/10 transition-colors shadow-sm">
                    <Library className="text-uz-blue w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded">
                    {book.year}
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{getLangText(book.title, language)}</h3>
                  <p className="text-xs font-bold text-uz-blue uppercase tracking-wider">{getLangText(book.author, language)}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-3">{getLangText(book.description, language)}</p>
                </div>
                <button 
                  onClick={() => handleReadBook(book.url)}
                  className="w-full mt-4 border border-slate-200 dark:border-slate-700 py-2 rounded-xl text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all dark:text-white flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Читать / Скачать
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </motion.div>
    );
  };

  const renderAbout = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-2xl mx-auto space-y-8 py-8"
    >
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-serif font-bold text-slate-900 dark:text-white">{t.about}</h2>
        <p className="text-slate-600 dark:text-slate-400">
          {t.mission}
        </p>
        <div className="mt-6 p-4 bg-uz-blue/5 border border-uz-blue/20 rounded-2xl text-sm">
          <p className="font-bold text-uz-blue mb-2">{t.howToInstall}</p>
          <ul className="list-disc list-inside text-slate-600 dark:text-slate-400 space-y-1">
            <li><strong>{t.androidInstall.split(':')[0]}:</strong>{t.androidInstall.split(':')[1]}</li>
            <li><strong>{t.iosInstall.split(':')[0]}:</strong>{t.iosInstall.split(':')[1]}</li>
          </ul>
        </div>
      </div>
      
      <Card>
        <CardContent className="p-8 space-y-6">
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 dark:text-white">Источники данных</h4>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Мы используем официальные тексты Конституции РУз, кодексов и законов, опубликованных на портале Lex.uz, а также международные документы ООН.
            </p>
          </div>
          <div className="pt-4 border-t border-slate-100 dark:border-slate-700 text-center">
            <p className="text-xs text-slate-400">
              Внимание: Данное приложение носит информационный характер и не заменяет профессиональную юридическую консультацию.
            </p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );

  return (
    <div className="min-h-screen flex flex-col transition-colors">
      {renderHeaderNav()}
      
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8 md:py-12">
        <AnimatePresence mode="wait">
          {currentView === 'home' && renderHome()}
          {currentView === 'categories' && renderCategories()}
          {currentView === 'article' && renderArticle()}
          {currentView === 'consultant' && renderConsultant()}
          {currentView === 'about' && renderAbout()}
          {currentView === 'scenarios' && renderScenarios()}
          {currentView === 'forum' && renderForum()}
          {currentView === 'quizzes' && renderQuizzes()}
          {currentView === 'social_economic' && renderSocialEconomic()}
          {currentView === 'lawyers' && renderLawyers()}
          {currentView === 'literature' && renderLiterature()}
          {currentView === 'search' && renderSearch()}
        </AnimatePresence>
      </main>

      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 px-4 transition-colors">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm">
            © 2024 {t.appName}. {t.allRightsReserved}
          </p>
          <div className="flex gap-6">
            <button onClick={() => setCurrentView('about')} className="text-slate-400 hover:text-uz-blue text-sm transition-colors">{t.about}</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
