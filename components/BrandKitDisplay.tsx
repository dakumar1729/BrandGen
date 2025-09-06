import React from 'react';
import type { BrandKit } from '../types';
import ColorPalette from './ColorPalette';
import LogoDisplay from './LogoDisplay';
import SloganDisplay from './SloganDisplay';
import SocialAdDisplay from './SocialAdDisplay';

interface BrandKitDisplayProps {
  brandKit: BrandKit;
}

const BrandKitDisplay: React.FC<BrandKitDisplayProps> = ({ brandKit }) => {
  return (
    <div className="space-y-10">
        <SloganDisplay slogans={brandKit.marketingSlogans} />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-10">
                <ColorPalette colors={brandKit.colorPalette} />
                <LogoDisplay concept={brandKit.logoConcept} imageUrl={brandKit.logoImageUrl} />
            </div>
            <SocialAdDisplay imageUrl={brandKit.socialAdImageUrl} />
        </div>
    </div>
  );
};

export default BrandKitDisplay;
