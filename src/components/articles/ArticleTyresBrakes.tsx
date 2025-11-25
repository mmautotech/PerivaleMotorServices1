import React from "react";
import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import BrakesImg from '../../../public/assets/Blog/Brakes.jpg';

interface ArticleTyresBrakesProps {
    onBack: () => void;
    onArticleClick: (slug: string) => void;
}

export function ArticleTyresBrakes({ onBack, onArticleClick }: ArticleTyresBrakesProps) {
    const content = (
        <div className="space-y-6">
            <p>
                Your tyres and brakes are crucial for safety and control. At <strong>Perivale Motor Services</strong>, we provide expert <strong>tyre replacement, brake pad, and disc fitting</strong> services using high-quality components to ensure your car performs safely in all conditions.
            </p>

            <h2>Signs You Need New Tyres or Brakes</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Reduced braking performance or squealing noises</li>
                <li>Vibration or pulling while braking</li>
                <li>Visible cracks, bulges, or worn tread on tyres</li>
                <li>ABS or brake wear warning lights</li>
                <li>Longer stopping distance or spongy brake pedal</li>
            </ul>

            <h2>Tyre Replacement & Fitting Services</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Premium, mid-range, and budget tyres</li>
                <li>Tyre fitting, balancing, and wheel alignment</li>
                <li>Run-flat and performance tyre specialists</li>
                <li>Puncture repair and TPMS checks</li>
            </ul>

            <h2>Brake Pad & Disc Replacement</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>OEM-quality brake pads and discs</li>
                <li>Brake fluid change and system bleeding</li>
                <li>ABS system checks and sensor testing</li>
                <li>Handbrake and caliper adjustment</li>
            </ul>

            <h2>Why Tyre & Brake Maintenance Matters</h2>
            <p>
                Worn tyres and brakes increase stopping distances and reduce vehicle stability. Regular inspections and timely replacements ensure safe performance in emergencies and adverse weather.
            </p>

            <h2>Our Commitment to Safety & Quality</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Fitted by trained technicians</li>
                <li>Parts meet or exceed manufacturer specifications</li>
                <li>Torque-checked wheel bolts and safety-tested brakes</li>
                <li>Transparent pricing with competitive quotes</li>
            </ul>

            <h2>Why Choose Perivale Motor Services</h2>
            <p>
                Trusted across Perivale and Greenford, we provide quality workmanship, honest advice, and reliable service. From a full brake overhaul to a quick tyre replacement, we’ll get you back on the road safely and efficiently.
            </p>
        </div>
    );

    const relatedArticles = [
        { title: 'Major Car Service', slug: 'major-service', excerpt: 'Comprehensive major car servicing for all makes.' },
        { title: 'MOT Testing', slug: 'mot-testing', excerpt: 'Fast, affordable MOT testing with free retests.' },
        { title: 'Turbo Replacement', slug: 'turbo-replacement', excerpt: 'Professional turbo replacement and repair services.' },
    ];

    return (
        <ArticleLayout
            title="Tyres & Brakes Replacement in Perivale & Greenford"
            date="October 28, 2025"
            category="Brake & Tyre Services"
            readTime="5 min read"
            image={BrakesImg}
            content={content}
            relatedArticles={relatedArticles}
            onBack={onBack}
            onArticleClick={onArticleClick}
        />
    );
}
