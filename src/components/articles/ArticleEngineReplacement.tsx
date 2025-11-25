import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import Engine from '../../../public/assets/Blog/Engine.jpg';

interface ArticleEngineReplacementProps {
    onBack: () => void;
    onArticleClick: (slug: string) => void;
}

export function ArticleEngineReplacement({
    onBack,
    onArticleClick,
}: ArticleEngineReplacementProps) {
    const content = (
        <div className="space-y-6">
            <p>
                If your vehicle’s engine has suffered major damage or failure,{" "}
                <strong>Perivale Motor Services</strong> offers a complete{" "}
                <strong>engine replacement service</strong> for petrol, diesel, and hybrid
                vehicles. We supply and install reconditioned and new engines using OEM
                components — restoring your vehicle to peak performance. Get a clear idea
                of <strong>new car engine cost</strong> with our upfront quotes before you commit.
            </p>

            <h2>When Should You Replace Your Engine?</h2>
            <p>Consider replacement if you notice:</p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Severe knocking or metal sounds from the engine</li>
                <li>Excessive oil consumption or low oil pressure</li>
                <li>White or blue smoke from the exhaust</li>
                <li>Overheating and coolant leaks</li>
                <li>Catastrophic engine failure or seized components</li>
            </ul>

            <h2>Our Engine Replacement Process</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Initial diagnostics and engine health inspection</li>
                <li>Removal of the faulty engine and related components</li>
                <li>Installation of new or reconditioned OEM-standard engine</li>
                <li>Fluids replacement (oil, coolant, filters, gaskets)</li>
                <li>Full system test and post-installation performance check</li>
            </ul>

            <h2>Reconditioned vs. New Engines</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>
                    <strong>Reconditioned Engines:</strong> Cost-effective, restored units with
                    new seals, pistons, and components.
                </li>
                <li>
                    <strong>New Engines:</strong> Genuine OEM replacements for maximum performance
                    and reliability. Our team can also provide an estimate for{" "}
                    <strong>new car engine cost</strong> so you know exactly what to expect.
                </li>
            </ul>

            <h2>Benefits of Choosing Us</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Qualified technicians with years of experience</li>
                <li>OEM-quality or reconditioned engines with full warranty</li>
                <li>Free diagnostics and upfront quotes, including <strong>new car engine cost</strong></li>
                <li>Fast turnaround without compromising quality</li>
            </ul>

            <h2>Common Engines We Replace</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>BMW, Mercedes, Audi, and Volkswagen</li>
                <li>Ford, Vauxhall, Toyota, and Nissan</li>
                <li>Hybrid and electric engine servicing available</li>
            </ul>

            <h2>Book Your Engine Replacement Consultation</h2>
            <p>
                Schedule your consultation with our expert technicians and get your vehicle
                running smoothly again. We will provide a full estimate, including{" "}
                <strong>new car engine cost</strong>, to help you make an informed decision.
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
            title: 'Clutch Replacement',
            excerpt: 'Smooth gear changes and reliable clutch replacement services.',
            slug: 'clutch-replacement',
        },
    ];

    return (
        <ArticleLayout
            title="Engine Replacement in Perivale & Greenford"
            date="October 28, 2025"
            category="Engine Services"
            readTime="6 min read"
            image={Engine}
            content={content}
            relatedArticles={relatedArticles}
            onBack={onBack}
            onArticleClick={onArticleClick}
        />
    );
}
