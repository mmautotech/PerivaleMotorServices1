import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import Gearbox from '../../../public/assets/Blog/Gearbox.jpg';

interface ArticleGearboxProps {
    onBack: () => void;
    onArticleClick: (slug: string) => void;
}

export function ArticleGearboxTransmission({
    onBack,
    onArticleClick,
}: ArticleGearboxProps) {
    const content = (
        <div className="space-y-6">
            <p>
                The gearbox and transmission are vital to your vehicle’s performance and smooth
                driving experience. At <strong>Perivale Motor Services</strong>, we offer
                professional <strong>gearbox repair, maintenance, and replacement</strong>
                services for both manual and automatic transmissions — ensuring your vehicle
                delivers power efficiently and reliably.
            </p>

            <h2>Common Gearbox & Transmission Issues</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Difficulty changing gears or gear slippage</li>
                <li>Grinding noises during gear shifts</li>
                <li>Delayed or harsh automatic gear changes</li>
                <li>Leaking transmission fluid</li>
                <li>Warning lights related to gearbox or transmission</li>
            </ul>

            <h2>Our Gearbox & Transmission Services</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>
                    <strong>Transmission Fluid Replacement:</strong> Regular oil changes to ensure smooth shifting and cooling.
                </li>
                <li>
                    <strong>Clutch & Gear Inspection:</strong> Detailed checks for wear, alignment, and hydraulic performance.
                </li>
                <li>
                    <strong>Gearbox Reconditioning:</strong> Repair and rebuild of manual or automatic transmissions using OEM components.
                </li>
                <li>
                    <strong>Transmission Servicing:</strong> Complete diagnostics and maintenance to prevent costly future repairs.
                </li>
            </ul>

            <h2>Manual vs Automatic Transmission Care</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>
                    <strong>Manual Gearboxes:</strong> Clutch system adjustments, synchro repairs, and oil seal replacements.
                </li>
                <li>
                    <strong>Automatic Gearboxes:</strong> Fluid flushing, solenoid testing, torque converter repairs, and valve body servicing.
                </li>
            </ul>

            <h2>Why Regular Transmission Servicing Matters</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Improve fuel economy</li>
                <li>Prevent overheating and slippage</li>
                <li>Reduce repair costs over time</li>
                <li>Extend the life of your gearbox</li>
            </ul>

            <h2>Why Choose Perivale Motor Services</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Specialists in manual and automatic gearboxes</li>
                <li>OEM and reconditioned parts available</li>
                <li>Transparent pricing with full diagnostics</li>
                <li>Same-day service on most repairs</li>
            </ul>

            <h2>Book Your Gearbox & Transmission Service</h2>
            <p>
                Ensure smooth performance and extend the life of your transmission by booking
                a service with our expert technicians.
            </p>
        </div>
    );

    const relatedArticles = [
        {
            title: 'Clutch Replacement',
            excerpt: 'Smooth gear changes with professional clutch replacement services.',
            slug: 'clutch-replacement',
        },
        {
            title: 'Engine Replacement',
            excerpt: 'Expert engine replacements with OEM components and warranty.',
            slug: 'engine-replacement',
        },
    ];

    return (
        <ArticleLayout
            title="Gearbox & Transmission Repair in Perivale & Greenford"
            date="October 28, 2025"
            category="Transmission Services"
            readTime="6 min read"
            image={Gearbox}
            content={content}
            relatedArticles={relatedArticles}
            onBack={onBack}
            onArticleClick={onArticleClick}
        />
    );
}
