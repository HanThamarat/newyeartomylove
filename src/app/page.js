"use client"

import React, { useState, useEffect, useRef } from 'react';
import { Heart, Sparkles } from 'lucide-react';

export default function NewYearSite() {
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState('');
  const canvasRef = useRef(null);

  const correctPassword = ['05052025', '05/05/2025', '050525']; // Change this to your special date

  const handleSubmit = (e) => {
    if (password === correctPassword[0] || password === correctPassword[1] || password === correctPassword[2]) {
      setIsUnlocked(true);
      setError('');
    } else {
      setError('Wrong date! Try again 💝');
      setPassword('');
    }
  };

  useEffect(() => {
    if (!isUnlocked || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    let animationId;

    class Particle {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.velocity = {
          x: (Math.random() - 0.5) * 8,
          y: (Math.random() - 0.5) * 8
        };
        this.alpha = 1;
        this.decay = Math.random() * 0.015 + 0.015;
        this.radius = Math.random() * 3 + 2;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.restore();
      }

      update() {
        this.velocity.y += 0.1;
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.alpha -= this.decay;
      }
    }

    function createFirework(x, y) {
      const colors = [
        '#ff0000', '#00ff00', '#0000ff', '#ffff00', 
        '#ff00ff', '#00ffff', '#ffa500', '#ff1493',
        '#7fff00', '#ff69b4'
      ];
      const particleCount = 50 + Math.random() * 50;

      for (let i = 0; i < particleCount; i++) {
        const color = colors[Math.floor(Math.random() * colors.length)];
        particles.push(new Particle(x, y, color));
      }
    }

    function animate() {
      ctx.fillStyle = 'rgba(10, 10, 40, 0.2)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles = particles.filter(particle => particle.alpha > 0);

      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      animationId = requestAnimationFrame(animate);
    }

    animate();

    const fireworkInterval = setInterval(() => {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height * 0.6;
      createFirework(x, y);
    }, 600);

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      clearInterval(fireworkInterval);
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isUnlocked]);

  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-red-900 flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full shadow-2xl border border-white/20">
          <div className="text-center mb-8">
            <Heart className="w-16 h-16 text-pink-300 mx-auto mb-4 animate-pulse" />
            <h1 className="text-4xl font-bold text-white mb-2">Happy New Year!</h1>
            <p className="text-pink-200">Enter our special date to continue</p>
          </div>
          
          <div className="space-y-4">
            <div>
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit(e)}
                placeholder="Enter the special date ex.(00/00/2025)"
                className="w-full px-4 py-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400 text-center text-lg"
              />
            </div>
            
            {error && (
              <p className="text-red-300 text-center text-sm">{error}</p>
            )}
            
            <button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-pink-500 to-red-500 text-white py-3 rounded-xl font-semibold hover:from-pink-600 hover:to-red-600 transition-all transform hover:scale-105 shadow-lg"
            >
              Unlock Magic ✨
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ background: 'linear-gradient(to bottom right, #1e1b4b, #4c1d95, #831843)' }}
      />
      
      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="text-center max-w-3xl">
          <Sparkles className="w-20 h-20 text-yellow-300 mx-auto mb-6 animate-pulse" />
          
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 animate-bounce">
            🎉 2026 🎉
          </h1>
          
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-pink-200 mb-4">
              Happy New Year, My Love! 💖
            </h2>
            <p className="text-xl text-white leading-relaxed mb-4">
              You've been so important to me this past year. I'm so happy to be with you, Vika. I've never been this happy before. When you talk, when you laugh, and even when you're angry with me, you still make me smile, and that makes me so happy. In this year i want to hold ur hands, hug u and sleep w u this year na ka teerak I love you so much, Vika.
            </p>
            <p className="text-2xl text-yellow-300 font-semibold">
              Here's to another year of love, laughter, and unforgettable memories! 🥂
            </p>
          </div>
          
          <div className="flex justify-center gap-4 text-4xl animate-pulse">
            ❤️ 💕 ✨ 🎆 💫
          </div>
        </div>
      </div>
    </div>
  );
}