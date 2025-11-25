import React from "react";
import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import TimingChainImg from '../../../public/assets/Blog/Timing-chain.jpg';

interface ArticleTimingChainProps {
    onBack: () => void;
    onArticleClick: (slug: string) => void;
}

export function ArticleTimingChain({ onBack, onArticleClick }: ArticleTimingChainProps) {
    const content = (
        <div className="space-y-6">
            <p>
                The <strong>timing chain</strong> is a critical engine component, ensuring valves open and close in perfect synchronisation with the pistons.
                Over time, wear or stretch can cause serious performance issues or engine damage. At <strong>Perivale Motor Services</strong>, we provide professional timing chain inspection and replacement to keep your engine running smoothly and safely.
            </p>

            <h2>What Does the Timing Chain Do?</h2>
            <p>
                The timing chain connects the crankshaft to the camshaft, ensuring precise valve timing for each combustion cycle. Proper function is essential for engine power, efficiency, and reliability.
            </p>

            <h2>Signs You Need a Timing Chain Replacement</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Rattling or ticking noises from the engine</li>
                <li>Check Engine Light illuminated</li>
                <li>Engine misfires or rough idling</li>
                <li>Poor performance and fuel efficiency</li>
                <li>Difficulty starting the engine</li>
            </ul>

            <h2>What’s Included in Our Timing Chain Service</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Full timing chain inspection and replacement</li>
                <li>Tensioner, guides, and sprocket replacement if necessary</li>
                <li>Oil and filter change</li>
                <li>Comprehensive engine timing check and adjustment</li>
                <li>OEM-quality components with warranty</li>
            </ul>

            <h2>Why Replace a Worn Timing Chain Early?</h2>
            <p>
                Ignoring a worn timing chain can lead to severe engine damage. Proactive replacement prevents costly repairs, improves fuel economy, and ensures smoother engine performance.
            </p>

            <h2>Why Choose Perivale Motor Services?</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Experienced technicians with specialist timing expertise</li>
                <li>State-of-the-art diagnostic and repair equipment</li>
                <li>Genuine parts and manufacturer-approved methods</li>
                <li>Transparent pricing and detailed inspection reports</li>
            </ul>

            <h2>Book Your Timing Chain Replacement</h2>
            <p>
                If you suspect timing chain wear or hear unusual engine noises, book an inspection today. Our team at <strong>Perivale Motor Services</strong> will ensure your engine runs safely and efficiently.
            </p>
        </div>
    );

    const relatedArticles = [
        { title: 'Major Service', slug: 'major-service', excerpt: 'Comprehensive major car servicing for all makes.' },
        { title: 'Interim Service', slug: 'interim-service', excerpt: 'Keep your car reliable between major services.' },
        { title: 'MOT Testing', slug: 'mot-testing', excerpt: 'Fast, affordable MOT testing with free retests.' },
    ];

    return (
        <ArticleLayout
            title="Timing Chain Replacement in Perivale & Greenford"
            date="October 28, 2025"
            category="Engine Services"
            readTime="5 min read"
            image="/assets/Blog/Timing-chain.jpg"
            content={content}
            relatedArticles={relatedArticles}
            onBack={onBack}
            onArticleClick={onArticleClick}
        />
    );
}
