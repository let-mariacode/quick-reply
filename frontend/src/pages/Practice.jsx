import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Zap, Target, RefreshCw, ArrowLeft, Clock } from 'lucide-react';
import { templateService } from '../services/templateService';
import { userService } from '../services/userService';

const Practice = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [template, setTemplate] = useState(null);
  const [userInput, setUserInput] = useState("");
  const [startTime, setStartTime] = useState(null);
  const [isFinished, setIsFinished] = useState(false);

  const [stats, setStats] = useState({ wpm: 0, accuracy: 100 });
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [errorCount, setErrorCount] = useState(0);
  const [seconds, setSeconds] = useState(0);

  const inputRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    const fetchTemplate = async () => {
      if (id === 'custom') {
        if (location.state?.customText) {
          setTemplate({
            id: 'custom',
            title: 'Custom Practice',
            content: location.state.customText,
          });
        } else {
          navigate('/custom-setup');
        }
        return;
      }

      try {
        const allTemplates = await templateService.getTemplates();
        const found = allTemplates.find(t => t.id === parseInt(id));
        if (found) {
          setTemplate(found);
        } else {
          navigate('/templates');
        }
      } catch (err) {
        console.error("Error loading template", err);
        navigate('/templates');
      }
    };
    fetchTemplate();
  }, [id, location.state, navigate]);

  useEffect(() => {
    if (startTime && !isFinished) {
      timerRef.current = setInterval(() => {
        setSeconds(Math.floor((Date.now() - startTime) / 1000));
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [startTime, isFinished]);

  const formatTime = (s) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const updateStats = useCallback((correctChars, currentErrors, currentTotalKeys, start) => {
    if (!start || !template) return;

    const timeInMinutes = (Date.now() - start) / 60000;
    const words = correctChars / 5;
    const currentWpm = timeInMinutes > 0 ? Math.round(words / timeInMinutes) : 0;

    const currentAccuracy = currentTotalKeys > 0
      ? Math.round(((currentTotalKeys - currentErrors) / currentTotalKeys) * 100)
      : 100;

    setStats({ wpm: currentWpm, accuracy: Math.max(0, currentAccuracy) });
  }, [template]);

  const handleInput = (e) => {
    if (isFinished || !template) return;

    const value = e.target.value;
    let currentStart = startTime;

    if (!startTime) {
      currentStart = Date.now();
      setStartTime(currentStart);
    }

    if (value.length < userInput.length) {
      setUserInput(value);
      return;
    }

    const hasExistingError = userInput.length > 0 && userInput[userInput.length - 1] !== template.content[userInput.length - 1];

    if (hasExistingError) {
      setTotalKeystrokes(prev => prev + 1);
      setErrorCount(prev => prev + 1);
      updateStats(userInput.length - 1, errorCount + 1, totalKeystrokes + 1, currentStart);
      return;
    }

    const typedChar = value[value.length - 1];
    const expectedChar = template.content[userInput.length];

    setTotalKeystrokes(prev => prev + 1);
    const newTotalKeys = totalKeystrokes + 1;

    if (typedChar === expectedChar) {
      setUserInput(value);
      updateStats(value.length, errorCount, newTotalKeys, currentStart);

      if (value === template.content) {
        finishPractice();
      }
    } else {
      setErrorCount(prev => prev + 1);
      setUserInput(value);
      updateStats(userInput.length, errorCount + 1, newTotalKeys, currentStart);
    }
  };

  const finishPractice = async () => {
    setIsFinished(true);
    clearInterval(timerRef.current);
    if (id !== 'custom') {
      try {
        await userService.submitResult(stats.wpm, stats.accuracy);
      } catch (err) {
        console.error("Failed to save result", err);
      }
    }
    setTimeout(() => navigate('/profile'), 3000);
  };

  if (!template) return null;

  return (
    <div className="min-h-screen bg-[#f7f5f2] py-12 px-6">
      <div className="max-w-4xl mx-auto">

        {/* Header Stats */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-slate-400 hover:text-[#1e1e2d] transition-colors text-xs font-bold uppercase tracking-widest"
          >
            <ArrowLeft size={16} /> Exit Practice
          </button>

          <div className="flex gap-8 bg-white px-8 py-5 border border-slate-100 shadow-sm transition-all">
            {/* Timer */}
            <div className="flex items-center gap-3">
              <Clock className="text-slate-300" size={18} />
              <div>
                <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">Time</p>
                <p className="text-xl font-serif font-medium text-[#1e1e2d] w-12">{formatTime(seconds)}</p>
              </div>
            </div>

            {/* Speed */}
            <div className="flex items-center gap-3 border-l border-slate-50 pl-8">
              <Zap className="text-amber-500" size={18} strokeWidth={2} />
              <div>
                <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">Speed</p>
                <p className="text-xl font-serif font-medium text-[#1e1e2d]">{stats.wpm} <span className="text-[10px] text-slate-400">WPM</span></p>
              </div>
            </div>

            {/* Accuracy */}
            <div className="flex items-center gap-3 border-l border-slate-50 pl-8">
              <Target className="text-[#1e1e2d]" size={18} strokeWidth={2} />
              <div>
                <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">Accuracy</p>
                <p className="text-xl font-serif font-medium text-[#1e1e2d]">{stats.accuracy}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Typing Area */}
        <div
          className={`relative text-2xl leading-relaxed font-mono tracking-wide p-12 bg-white border ${isFinished ? 'border-green-200 shadow-lg shadow-green-50/50' : 'border-slate-100 shadow-inner'} min-h-[400px] cursor-text transition-all duration-500`}
          onClick={() => inputRef.current?.focus()}
        >
          {/* Background Template Text */}
          <div className="absolute inset-12 text-slate-100 select-none whitespace-pre-wrap">
            {template.content}
          </div>

          {/* User Input Layer */}
          <div className="absolute inset-12 z-10 break-words whitespace-pre-wrap">
            {template.content.split('').map((char, i) => {
              let color = "text-transparent";
              let underline = "border-transparent";

              if (i < userInput.length) {
                const isCorrect = userInput[i] === char;
                color = isCorrect ? "text-slate-700" : "text-white bg-red-500";
              }

              if (i === userInput.length && !isFinished) {
                const hasError = userInput.length > 0 && userInput[userInput.length - 1] !== template.content[userInput.length - 1];
                if (!hasError) underline = "border-[#1e1e2d] animate-pulse";
              }

              return (
                <span key={i} className={`${color} border-b-2 ${underline} transition-colors duration-75`}>
                  {char}
                </span>
              );
            })}
          </div>

          <textarea
            ref={inputRef}
            autoFocus
            value={userInput}
            onChange={handleInput}
            disabled={isFinished}
            className="absolute inset-0 opacity-0 cursor-default resize-none overflow-hidden"
            spellCheck="false"
            autoComplete="off"
          />
        </div>

        {/* Footer Info */}
        <div className="mt-8 flex justify-between items-center text-slate-400 text-sm">
          <p className="font-serif italic text-base">
            {isFinished ? "Session complete. Saving your progress..." :
             userInput.length > 0 && userInput[userInput.length-1] !== template.content[userInput.length-1] ?
             "Correction required. Press Backspace to continue." :
             "The clock starts with your first keystroke."}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="flex items-center gap-2 hover:text-[#1e1e2d] transition-all font-bold uppercase tracking-widest text-[10px]"
          >
            <RefreshCw size={14} /> Restart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Practice;