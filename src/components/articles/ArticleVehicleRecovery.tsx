import React from "react";
import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import Vehicle_Recovery from '../../../public/assets/Blog/Vehicle_Recovery.jpg';

interface VehicleRecoveryProps {
    onBack: () => void; // back callback from App.tsx
    onArticleClick: (slug: string) => void; // optional for related articles
}

export function ArticleVehicleRecovery({ onBack, onArticleClick }: VehicleRecoveryProps) {
    const content = (
        <div className="space-y-6">
            <p>
                Stranded with a broken-down vehicle? At <strong>Perivale Motor Services</strong>, we offer quick and dependable <strong>vehicle recovery and roadside assistance</strong> throughout Perivale, Greenford, and nearby areas — ensuring your car gets to a safe location or our workshop without delay.
            </p>

            <h2>Fast & Reliable Breakdown Recovery</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>24/7 local and regional recovery service</li>
                <li>Assistance for cars, vans, and light commercial vehicles</li>
                <li>Flatbed recovery for non-running or damaged vehicles</li>
                <li>Roadside towing to our Perivale workshop</li>
                <li>Safe transport to your chosen destination</li>
            </ul>

            <h2>Emergency Recovery When You Need It Most</h2>
            <p>
                Vehicle issues can happen at any time. We prioritise fast response times and professional care to get you back on track as quickly as possible.
            </p>

            <h2>What We Can Help With</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Engine or gearbox failure</li>
                <li>Accident damage and non-starting vehicles</li>
                <li>Battery, tyre, or clutch-related breakdowns</li>
                <li>Flood or off-road recovery</li>
                <li>Transport to MOT or service appointments</li>
            </ul>

            <h2>Safe, Insured & Professional</h2>
            <p>
                Your vehicle is handled with complete care by fully insured professionals. We use high-quality recovery equipment to ensure safe loading and transport, even for low-clearance or high-value cars.
            </p>

            <h2>Why Choose Perivale Motor Services</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Local recovery experts with rapid response times</li>
                <li>Affordable and transparent pricing — no hidden charges</li>
                <li>Direct transport to our garage for immediate inspection</li>
                <li>Friendly and experienced team ready to assist anytime</li>
            </ul>

            <h2>Stay Safe — We’ll Handle the Rest</h2>
            <p>
                If your vehicle breaks down, move to a safe location if possible and call us immediately. Our recovery team will guide you through the process and arrive promptly to assist.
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
            title="Vehicle Recovery & Breakdown Assistance in Perivale & Greenford"
            date="October 28, 2025"
            category="Recovery"
            readTime="3 min read"
            image={Vehicle_Recovery}
            content={content}
            relatedArticles={relatedArticles}
            onBack={onBack}
            onArticleClick={onArticleClick}
        />
    );
}
