import React, { useEffect } from 'react';

interface AdSlotProps {
    className?: string;
    style?: React.CSSProperties;
    adClient?: string;
    adSlot?: string;
    adFormat?: string;
    fullWidthResponsive?: boolean;
}

export default function AdSlot({
    className = "my-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
    style = { display: 'block' },
    adClient = "ca-pub-XXXXXXXXXXXXXXXX", // Placeholder for actual AdSense client ID
    adSlot = "XXXXXXXXXX",           // Placeholder for actual AdSense slot ID
    adFormat = "auto",
    fullWidthResponsive = true
}: AdSlotProps) {

    useEffect(() => {
        try {
            // Attempt to push the ad configuration if the AdSense script is loaded
            // Type definition to appease TypeScript for the global window object
            const win = window as any;
            if (win.adsbygoogle) {
                win.adsbygoogle.push({});
            }
        } catch (error) {
            console.error('AdSense error:', error);
        }
    }, []);

    // For development/preview, we can show a placeholder if we want to visualize the slot
    // In production, this div will be populated by Google.
    // We add a default min-height so it doesn't collapse before loading.
    const isDev = import.meta.env.DEV;

    return (
        <div className={className}>
            <div className="relative overflow-hidden rounded-2xl border border-gray-100 dark:border-slate-800 bg-gray-50 dark:bg-slate-800/50 flex items-center justify-center min-h-[90px] w-full max-w-[970px] mx-auto">

                {/* Visual Placeholder for Development Environment */}
                {isDev && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400 dark:text-gray-500 opacity-50 z-0">
                        <span className="text-xs font-bold uppercase tracking-widest bg-gray-200 dark:bg-slate-700 px-3 py-1 rounded-full mb-1">Reklam Alanı</span>
                        <span className="text-[10px]">Google AdSense</span>
                    </div>
                )}

                {/* Actual AdSense Tag */}
                <ins className="adsbygoogle relative z-10 w-full text-center"
                    style={style}
                    data-ad-client={adClient}
                    data-ad-slot={adSlot}
                    data-ad-format={adFormat}
                    data-full-width-responsive={fullWidthResponsive ? "true" : "false"}
                ></ins>
            </div>
        </div>
    );
}
