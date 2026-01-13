"use client";

export const CloudBackground = () => {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-[#e0f2fe] dark:bg-neutral-950">
      {/* Light Mode: Soft Sky Blue Gradient */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-[#7dd3fc] to-[#e0f2fe] dark:hidden"
      />

      {/* Dark Mode: Azure Depths (User Requested) */}
      <div
        className="absolute inset-0 z-0 hidden dark:block"
        style={{
          background: "radial-gradient(125% 125% at 50% 100%, #0a0a0a 40%, #010147ff 100%)",
        }}
      />
      
      {/* Cloud Texture */}
      {/* <div className="absolute inset-0 opacity-50 mix-blend-overlay dark:opacity-10 dark:mix-blend-screen">
        <svg className="w-full h-full">
          <filter id="subtle-cloud-filter">
            <feTurbulence 
              type="fractalNoise" 
              baseFrequency="0.009" 
              numOctaves="4" 
              seed="2"
            />
            <feGaussianBlur stdDeviation="15" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
                <feFuncA type="linear" slope="0.8" />
            </feComponentTransfer>
          </filter>
          <rect width="100%" height="100%" filter="url(#subtle-cloud-filter)" fill="white" />
        </svg>
      </div> */}

      {/* Atmospheric overlay for depth */}
      <div 
        className="absolute inset-0 opacity-40 dark:opacity-0"
        style={{
           background: 'radial-gradient(circle at 50% 30%, rgba(255,255,255,0.9) 0%, transparent 60%)'
        }}
      />
    </div>
  );
};
