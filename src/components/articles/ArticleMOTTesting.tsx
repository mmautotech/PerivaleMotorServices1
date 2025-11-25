import React from "react";
import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import MOTImg from '../../../public/assets/Blog/MOT.jpg';

interface ArticleMOTTestingProps {
    onBack: () => void;
    onArticleClick: (slug: string) => void;
}

export function ArticleMOTTesting({ onBack, onArticleClick }: ArticleMOTTestingProps) {
    const content = (
        <div className="space-y-6">
            <p>
                At <strong>Perivale Motor Services</strong>, we provide comprehensive <strong>DVSA-approved MOT testing</strong>
                for Class 4, 5, and 7 vehicles. Our experienced mechanics ensure your car meets all safety, roadworthiness, and emissions standards.
                With same-day appointments, competitive pricing, and free retests, keeping your vehicle compliant has never been easier.
            </p>

            <h2>Why MOT Testing is Essential</h2>
            <p>
                MOT testing is more than just a legal requirement; it's crucial for your safety and the safety of others on the road.
                A thorough MOT ensures brakes, tyres, suspension, lights, and other vital components are functioning correctly.
                Ignoring MOT testing can lead to unexpected breakdowns, fines, or accidents.
            </p>

            <p>
                Regular MOT checks also prevent minor issues from escalating into major problems. Worn brake pads, cracked windscreens, or failing exhaust systems
                can be identified early, saving money and stress in the long run.
            </p>

            <h2>What’s Included in an MOT Test?</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Brakes, tyres, and suspension inspection</li>
                <li>Lights, indicators, mirrors, and wipers check</li>
                <li>Exhaust emissions and fuel system assessment</li>
                <li>Seatbelt condition and functionality</li>
                <li>Vehicle identification, VIN, and registration verification</li>
            </ul>

            <h2>Signs Your Vehicle May Fail an MOT</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Warning lights illuminated on the dashboard</li>
                <li>Worn or bald tyres</li>
                <li>Cracked or chipped windscreen</li>
                <li>Uneven braking or noisy suspension</li>
                <li>Excessive smoke from the exhaust</li>
            </ul>

            <h2>Preparing for Your MOT Test</h2>
            <p>
                Preparation is key to a successful MOT. Check all lights, tyres, and brakes before your appointment.
                Ensure windscreen wipers work and your car is clean, including registration plates.
            </p>

            <p>
                Keeping a maintenance log and regular servicing improves the chances of passing.
                At <strong>Perivale Motor Services</strong>, our technicians can perform a pre-MOT inspection to identify issues early.
            </p>

            <h2>Book Your MOT Today</h2>
            <p>
                Conveniently located for drivers in <strong>Perivale, Greenford, Wembley, and surrounding areas</strong>,
                our MOT centre offers efficient and friendly service. Schedule your MOT with confidence.
            </p>
        </div>
    );

    const relatedArticles = [
        { title: 'Major Service', slug: 'major-service', excerpt: 'Comprehensive major car servicing for all makes.' },
        { title: 'Interim Service', slug: 'interim-service', excerpt: 'Keep your car reliable between major services.' },
    ];

    return (
        <ArticleLayout
            title="MOT Testing in Perivale & Greenford"
            date="October 28, 2025"
            category="Car Services"
            readTime="5 min read"
            image={MOTImg}
            content={content}
            relatedArticles={relatedArticles}
            onBack={onBack}
            onArticleClick={onArticleClick}
        />
    );
}
