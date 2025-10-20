
import React from 'react';
import { Trophy } from 'lucide-react';

interface LevelUpNotificationProps {
    newLevel: number | null;
    rankTitle: string;
    rankBadge: string;
}

const LevelUpNotification: React.FC<LevelUpNotificationProps> = ({ newLevel, rankTitle, rankBadge }) => {
    if (!newLevel) return null;

    return (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 p-6 rounded-3xl shadow-2xl bg-gradient-to-r from-yellow-300 to-amber-500 text-white transform transition-all duration-300 animate-rewardPop">
            <style>{`
                @keyframes rewardPop {
                    0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5) rotate(-5deg); }
                    20% { opacity: 1; transform: translate(-50%, -50%) scale(1.2) rotate(3deg); }
                    30% { transform: translate(-50%, -50%) scale(1.1) rotate(-3deg); }
                    40% { transform: translate(-50%, -50%) scale(1.15) rotate(1deg); }
                    90% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
                    100% { opacity: 0; transform: translate(-50%, -50%) scale(0.9); }
                }
                .animate-rewardPop {
                    animation: rewardPop 4s cubic-bezier(0.68, -0.55, 0.27, 1.55) forwards;
                }
                .text-shadow-lg {
                    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.4);
                }
            `}</style>
            <div className="flex flex-col items-center gap-2">
                <Trophy className="w-16 h-16 text-white drop-shadow-lg" fill="white" />
                <p className="text-3xl font-extrabold text-shadow-lg">
                    تهانينا يا بطل! {rankBadge}
                </p>
                <p className="text-2xl font-bold text-center">
                    لقد ارتقيت إلى المستوى <strong className="text-4xl mx-2 drop-shadow-xl">{newLevel}</strong> 
                    <br/>
                    <span className='text-lg mt-1 font-medium'>وحصلت على لقب: "{rankTitle}"</span>
                </p>
            </div>
        </div>
    );
};

export default LevelUpNotification;
