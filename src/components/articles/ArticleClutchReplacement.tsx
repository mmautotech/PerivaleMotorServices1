import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import Clutch from '../../../public/assets/Blog/Clutch.jpg';

interface ArticleClutchReplacementProps {
    onBack: () => void;
    onArticleClick: (slug: string) => void;
}

export function ArticleClutchReplacement({
    onBack,
    onArticleClick,
}: ArticleClutchReplacementProps) {
    const content = (
        <div className="space-y-6">
            <p>
                Experiencing difficulty shifting gears or noticing a burning smell? It may be
                time for a professional <strong>clutch replacement</strong>. At{" "}
                <strong>Perivale Motor Services</strong>, we provide reliable and efficient
                clutch repair and replacement for all makes and models, ensuring smooth
                performance and safe driving.
            </p>

            <h2>Signs You Need a Clutch Replacement</h2>
            <p>
                A failing clutch can affect drivability and fuel efficiency. Watch out for:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Difficulty engaging or shifting gears</li>
                <li>High clutch pedal bite point</li>
                <li>Slipping clutch during acceleration</li>
                <li>Grinding or rattling noises when changing gears</li>
                <li>Burning smell after driving</li>
            </ul>

            <h2>Our Clutch Replacement Process</h2>
            <p>
                We follow a detailed process for reliable results:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Diagnostic inspection of clutch and transmission system</li>
                <li>Removal of worn clutch components</li>
                <li>Installation of new OEM or equivalent clutch kit</li>
                <li>Hydraulic system and gearbox alignment checks</li>
                <li>Test drive to verify smooth operation</li>
            </ul>

            <h2>Benefits of Professional Clutch Replacement</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Improved gear shifting and control</li>
                <li>Reduced wear on transmission components</li>
                <li>Enhanced driving safety and efficiency</li>
                <li>Manufacturer warranty on all parts fitted</li>
            </ul>

            <h2>Why Choose Perivale Motor Services?</h2>
            <p>
                Our experienced technicians handle all clutch systems using state-of-the-art
                tools. We deliver transparent, customer-first service every time.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Expert mechanics with years of experience</li>
                <li>OEM-quality clutch kits used for replacements</li>
                <li>Transparent pricing and detailed estimates</li>
                <li>Fast turnaround and guaranteed workmanship</li>
            </ul>

            <h2>When Should You Replace the Clutch?</h2>
            <p>
                Typically, clutches last between <strong>50,000 and 100,000 miles</strong>,
                depending on driving style and conditions. City driving or towing may
                require earlier replacement. Our team can inspect your clutch and advise
                the optimal time for replacement.
            </p>

            <h2>Book Your Clutch Replacement Today</h2>
            <p>
                Ensure safe and smooth driving by scheduling your clutch service with our
                expert technicians.
            </p>
        </div>
    );

    const relatedArticles = [
        {
            title: 'Cambelt & Water Pump Replacement',
            excerpt: 'Prevent engine damage with expert cambelt and water pump replacement services.',
            slug: 'cambelt-water-pump',
        },
        {
            title: 'Car Air Conditioning Service',
            excerpt: 'Keep your vehicle cool and fresh with professional aircon maintenance.',
            slug: 'car-air-conditioning',
        },
    ];

    return (
        <ArticleLayout
            title="Clutch Replacement in Perivale & Greenford"
            date="October 25, 2025"
            category="Vehicle Maintenance"
            readTime="6 min read"
            image={Clutch}
            content={content}
            relatedArticles={relatedArticles}
            onBack={onBack}
            onArticleClick={onArticleClick}
        />
    );
}
