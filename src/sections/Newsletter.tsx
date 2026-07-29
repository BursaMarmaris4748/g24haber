import { useState } from 'react';
import { Mail, Send, Check } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section className="py-12 lg:py-16 bg-gray-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-red-600 rounded-xl mb-6">
            <Mail className="text-white" size={28} />
          </div>
          
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            G24 Bültenine Abone Olun
          </h2>
          
          <p className="text-gray-400 mb-8">
            En önemli haberler ve gelişmeler doğrudan e-postanıza gelsin. 
            Spam yok, sadece haber.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="flex-1 relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-posta adresiniz"
                className="w-full px-4 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-500 outline-none focus:border-red-500 transition-colors"
                disabled={isSubmitted}
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitted}
              className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold transition-all duration-300 ${
                isSubmitted 
                  ? 'bg-green-600 text-white' 
                  : 'bg-red-600 text-white hover:bg-red-700 hover:scale-105'
              }`}
            >
              {isSubmitted ? (
                <>
                  <Check size={20} />
                  Abone Olundu
                </>
              ) : (
                <>
                  <Send size={18} />
                  Abone Ol
                </>
              )}
            </button>
          </form>

          <p className="text-gray-500 text-sm mt-4">
            5.000+ kişi bültenimize abone oldu
          </p>
        </div>
      </div>
    </section>
  );
}
