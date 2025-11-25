import React from "react";
import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import TurboImg from '../../../public/assets/Blog/Turbo.jpg';

interface ArticleTurboProps {
    onBack: () => void;
    onArticleClick: (slug: string) => void;
}

export function ArticleTurboReplacement({ onBack, onArticleClick }: ArticleTurboProps) {
    const content = (
        <div className="space-y-6">
            <p>
                A failing turbocharger can lead to loss of power, poor fuel economy, and costly engine wear.
                At <strong>Perivale Motor Services</strong>, we provide professional <strong>turbo replacement and repair</strong> services using new or reconditioned units, precise fitting, and thorough boost and oil-system checks to restore your car to peak performance.
            </p>

            <h2>Common Signs of Turbo Problems</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Loss of engine power or slow acceleration</li>
                <li>Black or blue smoke from the exhaust</li>
                <li>Whining or grinding noises from the turbo</li>
                <li>Excessive oil consumption or leaks</li>
                <li>Check Engine light related to boost or pressure sensors</li>
            </ul>

            <h2>Diagnostics We Perform</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Boost pressure test and leak detection</li>
                <li>Turbo shaft play and bearing inspection</li>
                <li>Oil feed and return line inspection</li>
                <li>Intercooler and intake system inspection</li>
                <li>ECU fault code reading for turbo operation</li>
            </ul>

            <h2>Turbo Replacement & Repair Services</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Supply and fit of new or reconditioned turbos with warranty</li>
                <li>Turbo reconditioning and balancing to OEM tolerances</li>
                <li>Oil system cleaning and filter replacement</li>
                <li>Boost system repairs including hoses, intercooler pipes, and wastegate checks</li>
                <li>Post-fit testing, road testing, and diagnostics</li>
            </ul>

            <h2>New vs Reconditioned Turbo — Which to Choose?</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li><strong>New Turbo:</strong> Maximum reliability and lifespan, ideal for high-mileage or performance cars</li>
                <li><strong>Reconditioned Turbo:</strong> Cost-effective, thoroughly tested and balanced, with warranty</li>
            </ul>

            <h2>Preventive Care & Tips to Protect Your Turbo</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Use manufacturer-recommended oils and change regularly</li>
                <li>Avoid hard acceleration immediately after cold starts</li>
                <li>Fix oil leaks and low oil pressure promptly</li>
                <li>Maintain intake and intercooler system to prevent debris</li>
            </ul>

            <h2>Why Choose Perivale Motor Services</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Experienced turbo specialists</li>
                <li>New and reconditioned turbo options with warranty</li>
                <li>Full oil-system checks and post-fit testing</li>
                <li>Transparent quotes with no hidden charges</li>
            </ul>
        </div>
    );

    const relatedArticles = [
        { title: 'Timing Chain Replacement', slug: 'timing-chain', excerpt: 'Keep your engine running smoothly with expert timing chain service.' },
        { title: 'Major Service', slug: 'major-service', excerpt: 'Comprehensive major car servicing for all makes.' },
        { title: 'MOT Testing', slug: 'mot-testing', excerpt: 'Fast, affordable MOT testing with free retests.' },
    ];

    return (
        <ArticleLayout
            title="Turbo Replacement & Repair in Perivale & Greenford"
            date="October 28, 2025"
            category="Engine Services"
            readTime="6 min read"
            image={TurboImg}
            content={content}
            relatedArticles={relatedArticles}
            onBack={onBack}
            onArticleClick={onArticleClick}
        />
    );
}
