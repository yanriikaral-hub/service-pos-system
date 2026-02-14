import { useState, useRef, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, User, Send, AlertTriangle, Info } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
};

export default function AIChat() {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: t('ai.systemPrompt'),
      timestamp: new Date(),
    }
  ]);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsThinking(true);

    // Simulate AI Response (Mock)
    setTimeout(() => {
      let responseContent = '';
      const lowerInput = userMessage.content.toLowerCase();

      if (lowerInput.includes('harga') || lowerInput.includes('price')) {
        responseContent = "Harga LCD iPhone 11 Pro Original adalah Rp 1.850.000 (Stok: 3 unit).";
      } else if (lowerInput.includes('stok') || lowerInput.includes('stock')) {
        responseContent = "Stok Baterai Samsung S21 saat ini tersedia 5 unit di Gudang Pusat.";
      } else if (lowerInput.includes('rusak') || lowerInput.includes('fix') || lowerInput.includes('bantu')) {
        responseContent = "Untuk masalah tersebut, coba cek konektor fleksibel terlebih dahulu. Jika masih bermasalah, kemungkinan IC Power perlu diganti.";
      } else if (lowerInput.includes('ubah') || lowerInput.includes('hapus') || lowerInput.includes('delete')) {
        responseContent = "Maaf, saya tidak memiliki akses untuk mengubah data atau menghapus sistem. Saya hanya dapat memberikan informasi.";
      } else {
        responseContent = "Maaf, saya hanya dapat membantu informasi harga, stok, dan bantuan teknisi.";
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseContent,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsThinking(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-8 h-[calc(100vh-64px)] flex flex-col">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-card-foreground text-h1 font-semibold mb-2 flex items-center gap-2">
            <Bot className="w-8 h-8 text-primary" />
            {t('ai.title')}
          </h1>
          <p className="text-muted-foreground text-body font-normal">
            {t('ai.subtitle')}
          </p>
        </div>
        <div className="bg-warning/10 border border-warning/30 px-4 py-2 rounded-md flex items-center gap-2 text-warning text-sm">
          <AlertTriangle className="w-4 h-4" />
          <span>{t('ai.disclaimer')}</span>
        </div>
      </div>

      {/* Chat Container */}
      <Card className="flex-1 flex flex-col bg-card border-border overflow-hidden shadow-lg">
        {/* System Banner */}
        <div className="bg-muted/50 p-3 border-b border-border flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <Info className="w-3 h-3" />
          <span>System: Connected to Toko A API (Read-Only Mode)</span>
        </div>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.role === 'assistant' 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-secondary text-secondary-foreground'
                  }`}
                >
                  {msg.role === 'assistant' ? <Bot className="w-6 h-6" /> : <User className="w-6 h-6" />}
                </div>
                
                <div className={`flex flex-col max-w-[80%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`p-4 rounded-2xl text-body font-normal ${
                      msg.role === 'assistant'
                        ? 'bg-muted text-foreground rounded-tl-none'
                        : 'bg-primary text-primary-foreground rounded-tr-none'
                    }`}
                  >
                    {msg.content}
                  </div>
                  <span className="text-xs text-muted-foreground mt-1 px-1">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            
            {isThinking && (
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center flex-shrink-0">
                  <Bot className="w-6 h-6" />
                </div>
                <div className="bg-muted text-foreground p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
                  <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 border-t border-border bg-card">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t('ai.placeholder')}
              className="flex-1 bg-background border-input"
              disabled={isThinking}
            />
            <Button 
              onClick={handleSend} 
              disabled={!input.trim() || isThinking}
              className="bg-primary text-primary-foreground hover:bg-primary-hover"
            >
              <Send className="w-4 h-4 mr-2" />
              {t('ai.send')}
            </Button>
          </div>
          <p className="text-[10px] text-muted-foreground text-center mt-2">
            AI may produce inaccurate information about people, places, or facts. Always verify important information.
          </p>
        </div>
      </Card>
    </div>
  );
}
