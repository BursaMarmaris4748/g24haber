import { useState } from 'react';
import { Share2, Facebook, Twitter, Linkedin, Link2, Check, MessageCircle } from 'lucide-react';

interface ShareButtonsProps {
  title?: string;
  url?: string;
}

export default function ShareButtons({ title = 'G24 Haber', url = window.location.href }: ShareButtonsProps) {
  const [showButtons, setShowButtons] = useState(false);
  const [copied, setCopied] = useState(false);

  const shareLinks = [
    { name: 'Facebook', icon: Facebook, color: 'bg-blue-600', url: `https://facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
    { name: 'Twitter', icon: Twitter, color: 'bg-sky-500', url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}` },
    { name: 'LinkedIn', icon: Linkedin, color: 'bg-blue-700', url: `https://linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { name: 'WhatsApp', icon: MessageCircle, color: 'bg-green-500', url: `https://wa.me/?text=${encodeURIComponent(title + ' ' + url)}` },
  ];

  const copyLink = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-2">
      {/* Main Button */}
      <button
        onClick={() => setShowButtons(!showButtons)}
        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
          showButtons ? 'bg-[#E31E24] text-white' : 'bg-white text-gray-600 shadow-md hover:bg-gray-100'
        }`}
        title="Paylaş"
      >
        <Share2 size={18} />
      </button>

      {/* Share Buttons */}
      <div className={`flex flex-col gap-2 transition-all duration-300 ${showButtons ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4 pointer-events-none'}`}>
        {shareLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-10 h-10 ${link.color} text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-md`}
            title={link.name}
          >
            <link.icon size={18} />
          </a>
        ))}
        <button
          onClick={copyLink}
          className="w-10 h-10 bg-gray-600 text-white rounded-full flex items-center justify-center hover:scale-110 transition-transform shadow-md"
          title="Linki kopyala"
        >
          {copied ? <Check size={18} /> : <Link2 size={18} />}
        </button>
      </div>
    </div>
  );
}
