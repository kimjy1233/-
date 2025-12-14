import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Play, Pause, Volume2, VolumeX, Info } from 'lucide-react';

const Index = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [artworkInfo, setArtworkInfo] = useState('');
  const [curatorNarration, setCuratorNarration] = useState('');
  const [backgroundAudio, setBackgroundAudio] = useState<HTMLAudioElement | null>(null);
  const [narrationAudio, setNarrationAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    // 작품 정보 로드
    fetch('/artwork_info.txt')
      .then(response => response.text())
      .then(text => setArtworkInfo(text))
      .catch(err => console.log('작품 정보를 불러올 수 없습니다.'));

    // 큐레이터 나레이션 로드
    fetch('/curator_narration.txt')
      .then(response => response.text())
      .then(text => setCuratorNarration(text))
      .catch(err => console.log('나레이션을 불러올 수 없습니다.'));

    // 오디오 초기화
    const bgAudio = new Audio('/background.mp3');
    const narAudio = new Audio('/Explain.mp3');
    
    bgAudio.loop = true;
    bgAudio.volume = 0.3;
    narAudio.volume = 0.7;
    
    setBackgroundAudio(bgAudio);
    setNarrationAudio(narAudio);

    return () => {
      bgAudio.pause();
      narAudio.pause();
    };
  }, []);

  const togglePlay = () => {
    if (backgroundAudio) {
      if (isPlaying) {
        backgroundAudio.pause();
      } else {
        backgroundAudio.play().catch(err => console.log('오디오 재생 실패'));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (backgroundAudio) {
      backgroundAudio.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const playNarration = () => {
    if (narrationAudio) {
      narrationAudio.currentTime = 0;
      narrationAudio.play().catch(err => console.log('나레이션 재생 실패'));
    }
  };

  return (
    <div className="min-h-screen gallery-container relative overflow-hidden">
      {/* 메인 작품 전시 영역 */}
      <div className="absolute inset-0 flex items-center justify-center p-8">
        <div className="w-full h-full max-w-6xl max-h-4xl artwork-frame rounded-2xl overflow-hidden bg-white/5">
          <iframe 
            src="/art1.html" 
            className="w-full h-full border-0"
            title="Flowing Waves - Digital Art"
            allowFullScreen
          />
        </div>
      </div>

      {/* 컨트롤 패널 */}
      <div className="absolute top-6 right-6 flex flex-col gap-4 z-10">
        {/* 오디오 컨트롤 */}
        <Card className="glass-effect p-4 flex flex-col gap-2">
          <Button 
            onClick={togglePlay}
            variant="ghost" 
            size="sm"
            className="text-white hover:bg-white/20"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span className="ml-2 text-sm">배경음악</span>
          </Button>
          
          <Button 
            onClick={toggleMute}
            variant="ghost" 
            size="sm"
            className="text-white hover:bg-white/20"
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span className="ml-2 text-sm">음소거</span>
          </Button>

          <Button 
            onClick={playNarration}
            variant="ghost" 
            size="sm"
            className="text-white hover:bg-white/20"
          >
            <Volume2 className="w-4 h-4" />
            <span className="ml-2 text-sm">큐레이터 설명</span>
          </Button>
        </Card>

        {/* 정보 토글 */}
        <Button 
          onClick={() => setShowInfo(!showInfo)}
          variant="ghost"
          size="sm"
          className="glass-effect text-white hover:bg-white/20 p-3"
        >
          <Info className="w-5 h-5" />
        </Button>
      </div>

      {/* 작품 정보 패널 */}
      {showInfo && (
        <div className="absolute top-6 left-6 max-w-md z-10">
          <Card className="glass-effect p-6 text-white">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-gradient mb-4">작품 정보</h2>
              <div className="text-sm leading-relaxed whitespace-pre-line">
                {artworkInfo}
              </div>
              
              {curatorNarration && (
                <div className="mt-6 pt-4 border-t border-white/20">
                  <h3 className="text-lg font-semibold mb-2">큐레이터 설명</h3>
                  <div className="text-sm leading-relaxed whitespace-pre-line opacity-90">
                    {curatorNarration}
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>
      )}

      {/* 하단 타이틀 */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10">
        <Card className="glass-effect px-8 py-4">
          <h1 className="text-2xl font-bold text-white text-center">
            흐르는 파도 <span className="text-lg font-normal opacity-80">/ Flowing Waves</span>
          </h1>
          <p className="text-center text-white/80 text-sm mt-1">
            김디지털 작가 개인전 · 2024
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Index;
