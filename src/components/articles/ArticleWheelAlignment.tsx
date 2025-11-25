import React from "react";
import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import WheelImg from '../../../public/assets/Blog/Wheel.jpg';

interface ArticleWheelAlignmentProps {
    onBack: () => void;
    onArticleClick: (slug: string) => void;
}

export function ArticleWheelAlignment({ onBack, onArticleClick }: ArticleWheelAlignmentProps) {
    const content = (
        <div className="space-y-6">
            <p>
                Proper <strong>wheel alignment</strong> is essential for vehicle performance, tyre life, and overall safety. At <strong>Perivale Motor Services</strong>, we use advanced alignment systems to ensure your wheels are perfectly adjusted for smooth and stable driving.
            </p>

            <h2>What Is Wheel Alignment?</h2>
            <p>
                Wheel alignment, or tracking, involves adjusting the angles of your wheels to manufacturer specifications. Proper alignment ensures even tyre wear, improved handling, and better fuel efficiency.
            </p>

            <h2>Signs Your Car Needs an Alignment</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Vehicle pulling to one side</li>
                <li>Uneven or rapid tyre wear</li>
                <li>Steering wheel off-centre when driving straight</li>
                <li>Vibrations or poor handling</li>
                <li>Reduced fuel economy</li>
            </ul>

            <h2>Our Wheel Alignment Process</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Check camber, caster, and toe angles</li>
                <li>Adjust to manufacturer specifications</li>
                <li>Road test for stability and comfort</li>
                <li>Provide detailed alignment report</li>
            </ul>

            <h2>Benefits of Regular Wheel Alignment</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Improved steering response and safety</li>
                <li>Longer tyre lifespan with even wear</li>
                <li>Enhanced fuel efficiency</li>
                <li>Smoother and more comfortable driving</li>
            </ul>

            <h2>How Often Should You Check Wheel Alignment?</h2>
            <p>
                We recommend checking alignment at least once a year or after hitting potholes, curbs, or replacing suspension components. Regular checks prevent costly tyre replacements and maintain driving precision.
            </p>

            <h2>Why Choose Perivale Motor Services?</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Latest 4-wheel alignment technology</li>
                <li>Highly trained technicians with years of experience</li>
                <li>Accurate adjustments for all makes and models</li>
                <li>Transparent pricing and friendly service</li>
            </ul>
        </div>
    );

    const relatedArticles = [
        { title: 'Tyres & Brakes Replacement', slug: 'tyres-brakes', excerpt: 'Expert tyre and brake replacement services.' },
        { title: 'MOT Testing', slug: 'mot-testing', excerpt: 'Comprehensive MOT testing with free retests.' },
        { title: 'Major Car Service', slug: 'major-service', excerpt: 'Full-service maintenance to keep your car running smoothly.' },
    ];

    return (
        <ArticleLayout
            title="Wheel Alignment & Tracking in Perivale & Greenford"
            date="October 28, 2025"
            category="Wheel & Tyre Services"
            readTime="5 min read"
            image={WheelImg}
            content={content}
            relatedArticles={relatedArticles}
            onBack={onBack}
            onArticleClick={onArticleClick}
        />
    );
}
