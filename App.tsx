import React, { useState, useCallback, useEffect, useRef } from 'react';
import { LESSONS_DATA, LEVEL_RANKS } from './constants';
import type { SubmittedQuizzes } from './types';
import NavigationTabs from './components/NavigationTabs';
import LevelUpNotification from './components/LevelUpNotification';
import LessonCard from './components/LessonCard';
import { generateTtsAudio } from './services/geminiService';
import { decode, decodeAudioData } from './services/audioUtils';
import { determineLevel } from './utils';

const App: React.FC = () => {
  const totalQuizzes = LESSONS_DATA.reduce(
    (sum, lesson) => sum + lesson.rules.reduce((rSum, rule) => rSum + rule.quizzes.length, 0),
    0
  ); 

  const [submittedQuizzes, setSubmittedQuizzes] = useState<SubmittedQuizzes>({});
  const [points, setPoints] = useState(0);
  const [level, setLevel] = useState(determineLevel(0)); 
  const [showLevelUp, setShowLevelUp] = useState<number | null>(null); 
  const [activeSection, setActiveSection] = useState<string>(LESSONS_DATA[0].id); 
  const activeData = LESSONS_DATA.find(d => d.id === activeSection);
  
  const audioRefs = useRef<{ [key: string]: HTMLAudioElement }>({});

  const AUDIO_URLS = {
    correct: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/3/success.mp3',
    wrong: 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/3/error.mp3',
  };

  useEffect(() => {
    audioRefs.current.correct = new Audio(AUDIO_URLS.correct);
    audioRefs.current.wrong = new Audio(AUDIO_URLS.wrong);
    
    if (audioRefs.current.correct) audioRefs.current.correct.volume = 0.5; 
    if (audioRefs.current.wrong) audioRefs.current.wrong.volume = 0.5; 
  }, []);

  const playLevelUpSound = useCallback(async (newLevel: number) => {
    const rank = LEVEL_RANKS[newLevel]?.title || 'مستوى جديد';
    const prompt = `Say cheerfully: أحسنت! تهانينا يا بطل! لقد ارتقيت إلى مستوى جديد. ووصلت إلى لقب ${rank}.`;
    
    const base64Audio = await generateTtsAudio(prompt);
    if (!base64Audio) return;

    try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        const decodedBytes = decode(base64Audio);
        const audioBuffer = await decodeAudioData(decodedBytes, audioContext, 24000, 1);
        
        const source = audioContext.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioContext.destination);
        source.start();
    } catch (e) {
        console.error("Failed to decode or play TTS audio", e);
    }
  }, []);

  const handleQuizSubmit = useCallback((quizId: number, isCorrect: boolean) => {
    const sound = isCorrect ? audioRefs.current.correct : audioRefs.current.wrong;
    if (sound) {
        sound.currentTime = 0; 
        sound.play().catch(e => console.log("Failed to play sound effect.", e));
    }
    
    setSubmittedQuizzes(prev => {
        if (prev[quizId]?.isAnswered) return prev; 

        const newSubmitted = { ...prev, [quizId]: { isCorrect, isAnswered: true } };

        if (isCorrect) {
            setPoints(p => {
                const newPoints = p + 10;
                
                const currentLvl = determineLevel(p);
                const nextLvl = determineLevel(newPoints);

                if (nextLvl > currentLvl) {
                    setLevel(nextLvl);
                    setShowLevelUp(nextLvl);
                    playLevelUpSound(nextLvl);
                    setTimeout(() => setShowLevelUp(null), 4000); 
                }

                return newPoints;
            });
        }
        return newSubmitted;
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playLevelUpSound]);

  const completedQuizzesCount = Object.keys(submittedQuizzes).length;
  const progressPercentage = Math.round((completedQuizzesCount / totalQuizzes) * 100) || 0;
  const currentRank = LEVEL_RANKS[level] || LEVEL_RANKS[1];

  if (!activeData) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <LevelUpNotification 
        newLevel={showLevelUp} 
        rankTitle={currentRank.title}
        rankBadge={currentRank.badge}
      />
      
      <NavigationTabs activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main className="container mx-auto p-4 max-w-3xl pt-8">
        <h1 className="text-4xl font-extrabold text-center mb-8 text-indigo-700">
          🎓 منصة التعلّم الممتع للأطفال
        </h1>
        
        <div className="mb-8 p-4 bg-white rounded-xl shadow-lg border border-gray-200">
          <div className="flex justify-between text-sm font-semibold mb-2 flex-wrap">
            <span className='text-gray-700'>
                تقدمك: <span className='text-indigo-600 text-lg font-bold'>{progressPercentage}%</span>
            </span>
             <span className='text-gray-700'>
                المستوى: <span className='text-blue-600 text-xl font-bold'>{currentRank.badge} {level}</span>
            </span>
            <span className='text-gray-700'>
                نقاطك: <span className='text-yellow-600 text-xl font-bold'>⭐ {points}</span>
            </span>
          </div>
          <p className='text-center text-md font-bold text-gray-800 mb-3'>
            اللقب الحالي: <span className='text-blue-700'>{currentRank.title}</span>
          </p>
          <div className="w-full bg-gray-200 rounded-full h-4 relative overflow-hidden">
            <div
              className="bg-green-500 h-full rounded-full transition-all duration-500 flex items-center justify-end"
              style={{ width: `${progressPercentage}%` }}
            >
              {progressPercentage > 5 && (
                 <span className='text-xs font-bold text-white pr-2'>{progressPercentage}%</span>
              )}
            </div>
          </div>
        </div>
        
        <section>
            <div className={`p-4 rounded-xl shadow-inner ${activeData.color.split(' ')[0].replace('100', '50')} mb-6 border-l-4 border-r-4 ${activeData.color.split(' ')[1]}`}>
                <h2 className={`text-3xl font-bold text-center flex items-center justify-center gap-3 ${activeData.color.split(' ')[2]}`}>
                    <activeData.icon className="w-7 h-7" />
                    {activeData.title}
                </h2>
                <p className="text-center mt-2 text-gray-600">
                    اضغط على كل قاعدة لتكشف الشرح والمثال و20 سؤال للإختبار.
                </p>
            </div>

            <div className="space-y-6">
                {activeData.rules.map((rule) => (
                    <LessonCard 
                        key={rule.id} 
                        rule={rule} 
                        sectionColor={activeData.color.split(' ')[0]} 
                        submittedQuizzes={submittedQuizzes} 
                        onQuizSubmit={handleQuizSubmit} 
                    />
                ))}
            </div>
        </section>
        
        <footer className="mt-12 p-6 text-center border-t-2 border-dashed border-gray-300">
           <p className="text-gray-500 text-lg">نتمنى لكم تجربة تعليمية ممتعة!</p>
        </footer>
      </main>
      
    </div>
  );
};

export default App;