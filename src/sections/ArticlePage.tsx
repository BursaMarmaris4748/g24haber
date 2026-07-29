import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Share2, Facebook, Twitter, Volume2, Pause, Square, Home, Tag, AlertCircle } from 'lucide-react';
import { useNews } from '@/context/NewsContext';
import type { NewsItem } from '@/types/news';

import { formatDate, timeSince } from '@/utils/dateUtils';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

// --- Duygu Tepkileri (Reaction Bar) ---
const reactions = [
    { key: 'like', emoji: '👍', label: 'Beğendim' },
    { key: 'dislike', emoji: '👎', label: 'Beğenmedim' },
    { key: 'angry', emoji: '😡', label: 'Kızgınım' },
    { key: 'sad', emoji: '😢', label: 'Üzgünüm' },
    { key: 'surprised', emoji: '😮', label: 'Şaşırdım' },
];

function ReactionBar({ slug }: { slug: string }) {
    const storageKey = `g24-reaction-${slug}`;

    const [counts, setCounts] = useState<Record<string, number>>(() => {
        try {
            const saved = localStorage.getItem(storageKey + '-counts');
            return saved ? JSON.parse(saved) : { like: 24, dislike: 3, angry: 7, sad: 11, surprised: 15 };
        } catch { return { like: 24, dislike: 3, angry: 7, sad: 11, surprised: 15 }; }
    });

    const [selected, setSelected] = useState<string | null>(() => {
        return localStorage.getItem(storageKey + '-selected') || null;
    });

    const [showFeedback, setShowFeedback] = useState(false);

    const handleReact = (key: string) => {
        if (selected === key) return;

        const newCounts = { ...counts };
        // Remove old selection
        if (selected) {
            newCounts[selected] = Math.max(0, newCounts[selected] - 1);
        }
        newCounts[key] = (newCounts[key] || 0) + 1;

        setCounts(newCounts);
        setSelected(key);
        localStorage.setItem(storageKey + '-counts', JSON.stringify(newCounts));
        localStorage.setItem(storageKey + '-selected', key);

        setShowFeedback(true);
        setTimeout(() => setShowFeedback(false), 2000);
    };

    return (
        <div className="mt-8 pt-6 border-t border-border">
            <p className="text-sm font-medium text-muted-foreground mb-4">Bu haber hakkında ne düşünüyorsunuz?</p>
            <div className="flex items-center gap-2 sm:gap-3">
                {reactions.map((r) => {
                    const isActive = selected === r.key;
                    return (
                        <button
                            key={r.key}
                            onClick={() => handleReact(r.key)}
                            title={r.label}
                            className={`group flex flex-col items-center gap-1.5 px-3 py-2.5 sm:px-4 sm:py-3 rounded-xl transition-all duration-300 border ${isActive
                                ? 'bg-red-50 dark:bg-red-900/20 shadow-md scale-105 border-red-200 dark:border-red-800'
                                : 'bg-muted/40 hover:bg-muted hover:shadow-sm hover:-translate-y-0.5 border-transparent'
                                }`}
                        >
                            <span
                                className={`text-xl sm:text-2xl transition-transform duration-300 ${isActive ? 'scale-125' : 'group-hover:scale-110'
                                    }`}
                            >
                                {r.emoji}
                            </span>
                            <span
                                className={`text-[10px] sm:text-xs font-semibold transition-colors duration-200 ${isActive
                                    ? 'text-red-600 dark:text-red-400'
                                    : 'text-muted-foreground'
                                    }`}
                            >
                                {counts[r.key] || 0}
                            </span>
                        </button>
                    );
                })}
            </div>
            {/* Feedback */}
            <div className={`mt-3 overflow-hidden transition-all duration-300 ${showFeedback ? 'max-h-8 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="text-xs font-medium text-green-600 dark:text-green-400 flex items-center gap-1">
                    ✓ Tepkiniz alındı
                </p>
            </div>
        </div>
    );
}

export default function ArticlePage() {
    const { slug } = useParams<{ slug: string }>();
    const { getBySlug, publishedNews } = useNews();
    const article = slug ? getBySlug(slug) : undefined;

    // --- Sesli Okuma (Text-to-Speech) State ---
    const [isPlaying, setIsPlaying] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    // Dışarı tıklama, sayfa değiştirme vs. durumlarında sesi durdurmak için
    useEffect(() => {
        return () => {
            window.speechSynthesis.cancel();
        };
    }, []);

    if (!article) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-background px-4">
                <Card className="max-w-md w-full text-center border-destructive/20 shadow-lg animate-fade-in">
                    <CardHeader className="space-y-2">
                        <div className="mx-auto w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center">
                            <AlertCircle className="w-8 h-8 text-destructive" />
                        </div>
                        <CardTitle className="text-3xl font-black text-destructive">404</CardTitle>
                        <CardDescription className="text-lg font-semibold text-foreground">
                            Haber Bulunamadı
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <p className="text-muted-foreground">
                            Aradığınız haber mevcut değil veya kaldırılmış olabilir.
                        </p>
                        <Button asChild size="lg" className="w-full">
                            <Link to="/">
                                <ArrowLeft size={18} />
                                Ana Sayfaya Dön
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    // Related news: same category, excluding current
    const relatedNews = publishedNews
        .filter((n: NewsItem) => n.category === article.category && n.slug !== article.slug)
        .slice(0, 4);

    const defaultContent = `${article.summary || article.title}\n\nBu haber G24 Haber editörleri tarafından hazırlanmıştır. Detaylı bilgi için takipte kalın.\n\nHaberin devamı için G24 Haber'i takip etmeye devam edin. Güncel gelişmeleri anlık olarak sizlere aktarmaya devam ediyoruz.`;

    const bodyContent = article.content || defaultContent;

    // --- Text-to-Speech Logic ---
    const handleToggleAudio = () => {
        const synth = window.speechSynthesis;

        if (isPlaying) {
            if (isPaused) {
                synth.resume();
                setIsPaused(false);
            } else {
                synth.pause();
                setIsPaused(true);
            }
        } else {
            // Başlat
            synth.cancel(); // Öncekileri temizle

            // Okunacak metni hazırla
            const textToRead = `${article.title}. ${article.summary ? article.summary + '.' : ''} \n\n ${bodyContent.replace(/<[^>]*>?/gm, '')}`; // Temel html temizliği

            const utterance = new SpeechSynthesisUtterance(textToRead);
            utterance.lang = 'tr-TR';
            utterance.rate = 0.95; // Biraz daha doğal bir hız

            // Türkçe ses bulmaya çalış
            const voices = synth.getVoices();
            const turkishVoice = voices.find(voice => voice.lang.includes('tr'));
            if (turkishVoice) utterance.voice = turkishVoice;

            utterance.onend = () => {
                setIsPlaying(false);
                setIsPaused(false);
            };

            utterance.onerror = () => {
                setIsPlaying(false);
                setIsPaused(false);
            };

            synth.speak(utterance);
            setIsPlaying(true);
            setIsPaused(false);
        }
    };

    const handleStopAudio = () => {
        window.speechSynthesis.cancel();
        setIsPlaying(false);
        setIsPaused(false);
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Back Button - Fixed */}
            <div className="fixed top-4 left-4 z-50">
                <Button asChild variant="secondary" size="sm" className="rounded-full shadow-lg backdrop-blur-md bg-black/60 hover:bg-black/80 text-white border-0">
                    <Link to="/">
                        <ArrowLeft size={16} />
                        Ana Sayfa
                    </Link>
                </Button>
            </div>

            {/* Hero Image */}
            <div className="relative w-full h-[35vh] md:h-[40vh] lg:h-[45vh]">
                <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
            </div>

            {/* Title Card - overlapping the image */}
            <div className="relative -mt-20 md:-mt-24 z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 animate-fade-in-up">
                <Card className="shadow-xl border-border">
                    <CardContent className="p-6 md:p-8 space-y-4">
                        <div className="flex items-center gap-3 flex-wrap">
                            {article.isLive && <Badge variant="destructive" className="animate-pulse">CANLI</Badge>}
                            <Badge variant="secondary">{article.category}</Badge>
                            {article.readTime && (
                                <Badge variant="outline" className="gap-1">
                                    <Clock size={12} />
                                    {article.readTime} okuma
                                </Badge>
                            )}
                        </div>
                        <h1 className="text-xl md:text-3xl lg:text-4xl font-black text-foreground leading-tight text-balance">
                            {article.title}
                        </h1>
                        {article.summary && (
                            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                                {article.summary}
                            </p>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Article Body */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                    {/* Main Content */}
                    <article className="lg:col-span-8">
                        {/* Meta Bar */}
                        <div className="flex flex-wrap items-center gap-4 pb-6 mb-8 border-b border-border">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Avatar className="w-8 h-8">
                                    <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">
                                        {(article.author || 'G24')[0]}
                                    </AvatarFallback>
                                </Avatar>
                                <span className="font-semibold text-foreground">{article.author || 'G24 Haber'}</span>
                            </div>
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1.5" title={formatDate(article.publishedAt)}>
                                    <Clock size={14} />
                                    Eklenme: {timeSince(article.publishedAt)}
                                </span>
                            </div>
                            <div className="ml-auto flex items-center gap-2">
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button variant="ghost" size="icon" className="rounded-full hover:bg-blue-600 hover:text-white" title="Facebook">
                                                <Facebook size={16} />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>Facebook'ta paylaş</TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button variant="ghost" size="icon" className="rounded-full hover:bg-sky-500 hover:text-white" title="Twitter">
                                                <Twitter size={16} />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>Twitter'da paylaş</TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button variant="ghost" size="icon" className="rounded-full hover:bg-green-600 hover:text-white" title="Paylaş">
                                                <Share2 size={16} />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>Linki kopyala</TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                            </div>

                            {/* Sesli Okuma Kontrolleri */}
                            <div className="w-full sm:w-auto mt-4 sm:mt-0 flex items-center gap-2 lg:ml-4 border-t sm:border-t-0 sm:border-l border-border pt-4 sm:pt-0 sm:pl-4">
                                <Button
                                    onClick={handleToggleAudio}
                                    variant={isPlaying && !isPaused ? 'destructive' : 'default'}
                                    size="sm"
                                    className="gap-2 font-bold"
                                >
                                    {isPlaying && !isPaused ? <Pause size={16} className="animate-pulse" /> : <Volume2 size={16} />}
                                    {isPlaying && !isPaused ? 'Duraklat' : isPaused ? 'Devam Et' : 'Sesli Dinle'}
                                </Button>

                                {isPlaying && (
                                    <Button
                                        onClick={handleStopAudio}
                                        variant="outline"
                                        size="icon"
                                        title="Durdur"
                                    >
                                        <Square size={16} />
                                    </Button>
                                )}
                            </div>
                        </div>

                        {/* Content */}
                        <div className="prose prose-lg dark:prose-invert max-w-none">
                            {/<[a-z][\s\S]*>/i.test(bodyContent) ? (
                                <div
                                    className="article-html-content text-muted-foreground text-base md:text-lg leading-relaxed"
                                    dangerouslySetInnerHTML={{ __html: bodyContent }}
                                />
                            ) : (
                                bodyContent.split('\n\n').map((paragraph, i) => (
                                    <p
                                        key={i}
                                        className="text-muted-foreground text-base md:text-lg leading-relaxed mb-6"
                                        style={{ opacity: 0, animation: `fadeInUp 0.5s ease-out ${0.1 + i * 0.08}s forwards` }}
                                    >
                                        {paragraph}
                                    </p>
                                ))
                            )}
                        </div>

                        {/* Tags */}
                        <div className="mt-10 pt-6 border-t border-border">
                            <div className="flex flex-wrap gap-2 items-center">
                                <span className="text-sm font-semibold text-muted-foreground flex items-center gap-1.5 mr-2">
                                    <Tag size={14} />
                                    Etiketler:
                                </span>
                                {[article.category, 'Türkiye', 'Güncel'].map((tag) => (
                                    <Badge
                                        key={tag}
                                        variant="outline"
                                        className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                                    >
                                        #{tag}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        {/* Duygu Tepkileri */}
                        <ReactionBar slug={article.slug} />
                    </article>

                    {/* Sidebar */}
                    <aside className="lg:col-span-4">
                        <div className="sticky top-24 space-y-6">
                            <div className="flex items-center gap-2">
                                <h3 className="text-lg font-bold text-foreground">İlgili Haberler</h3>
                                <Separator className="flex-1" />
                            </div>
                            <div className="flex flex-col gap-4">
                                {relatedNews.map((news: NewsItem, index: number) => (
                                    <Link
                                        to={`/haber/${news.slug}`}
                                        key={news.id}
                                        className="group"
                                        style={{ opacity: 0, animation: `fadeInUp 0.4s ease-out ${0.3 + index * 0.1}s forwards` }}
                                    >
                                        <Card className="overflow-hidden hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 border-border">
                                            <CardContent className="p-3 flex gap-4">
                                                <div className="flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden">
                                                    <img
                                                        src={news.image}
                                                        alt={news.title}
                                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                                    />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <Badge variant="secondary" className="text-xs mb-1">{news.category}</Badge>
                                                    <h4 className="text-sm font-bold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
                                                        {news.title}
                                                    </h4>
                                                    {news.publishedAt && (
                                                        <span className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                                                            <Clock size={10} />
                                                            {timeSince(news.publishedAt)}
                                                        </span>
                                                    )}
                                                </div>
                                            </CardContent>
                                        </Card>
                                    </Link>
                                ))}
                            </div>

                            {/* Back to Home */}
                            <Button asChild variant="outline" className="w-full h-12 gap-2 hover:bg-primary hover:text-primary-foreground">
                                <Link to="/">
                                    <Home size={16} />
                                    Ana Sayfaya Dön
                                </Link>
                            </Button>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
