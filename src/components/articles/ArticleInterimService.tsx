import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import InterimServiceImg from '../../../public/assets/Blog/3.jpg'; // Replace with a proper interim service image

interface ArticleInterimServiceProps {
    onBack: () => void;
    onArticleClick: (slug: string) => void;
}

export function ArticleInterimService({ onBack, onArticleClick }: ArticleInterimServiceProps) {
    const content = (
        <div className="space-y-6">
            <p>
                An <strong>Interim Car Service</strong> is designed to keep your vehicle performing at its best
                between annual major services. At <strong>Perivale Motor Services</strong>, we provide a
                thorough inspection and essential maintenance to help prevent costly repairs and maintain
                reliability all year round.
            </p>

            <h2>What Is an Interim Service?</h2>
            <p>
                Typically carried out every <strong>6 months or 6,000 miles</strong>, whichever comes first,
                interim services focus on essential checks and replacements that keep your car safe and efficient.
            </p>

            <h2>What’s Included in an Interim Car Service?</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Oil and filter change with high-quality engine oil</li>
                <li>Fluid top-ups (coolant, brake, power steering, screen wash)</li>
                <li>Visual brake and tyre inspection</li>
                <li>Battery, alternator, and charging system check</li>
                <li>Steering and suspension component inspection</li>
                <li>Lights, indicators, and wipers checked for function</li>
                <li>Exhaust system and underbody inspection</li>
            </ul>

            <h2>Benefits of Regular Interim Servicing</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Prolongs engine life and performance</li>
                <li>Identifies issues before they become costly problems</li>
                <li>Improves fuel efficiency and reliability</li>
                <li>Maintains your service history and car value</li>
            </ul>

            <h2>When Should You Book an Interim Service?</h2>
            <p>
                If you frequently drive long distances, use your car daily, or your last full service was over six
                months ago, it’s recommended to book an interim service. Regular short trips can also increase wear
                on vital components.
            </p>

            <h2>Why Choose Perivale Motor Services?</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Trusted local garage in Perivale and Greenford</li>
                <li>Experienced technicians and transparent pricing</li>
                <li>Manufacturer-approved parts and fluids</li>
                <li>Quick turnaround with same-day service available</li>
            </ul>

            <h2>Book Your Interim Service Today</h2>
            <p>Our interim servicing ensures consistent performance, safety, and efficiency all year round.</p>
        </div>
    );

    const relatedArticles = [
        { title: 'Full Service', slug: 'full-service', excerpt: 'Comprehensive full car servicing for all makes.' },
        { title: 'Cambelt & Water Pump', slug: 'cambelt-water-pump', excerpt: 'Prevent engine damage with expert cambelt and water pump replacement.' },
    ];

    return (
        <ArticleLayout
            title="Interim Car Service in Perivale & Greenford"
            date="October 28, 2025"
            category="Car Services"
            readTime="5 min read"
            image={InterimServiceImg}
            content={content}
            relatedArticles={relatedArticles}
            onBack={onBack}
            onArticleClick={onArticleClick}
        />
    );
}
