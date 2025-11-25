import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import MajorServiceImg from '../../../public/assets/Blog/3.jpg';

interface ArticleMajorServiceProps {
    onBack: () => void;
    onArticleClick: (slug: string) => void;
}

export function ArticleMajorService({ onBack, onArticleClick }: ArticleMajorServiceProps) {
    const content = (
        <div className="space-y-6">
            <p>
                A <strong>Major Car Service</strong> is the most comprehensive form of vehicle maintenance,
                designed to keep your car in peak condition. At <strong>Perivale Motor Services</strong>,
                our expert technicians carry out a full inspection and replacement of essential components,
                ensuring your vehicle’s performance, safety, and reliability for the long term.
            </p>

            <h2>What Is a Major Service?</h2>
            <p>
                Typically recommended every <strong>12 months or 12,000 miles</strong>, depending on your
                vehicle’s usage. It includes all the checks from an Interim and Full Service, plus additional
                replacements and system checks to maintain your car’s long-term health.
            </p>

            <h2>What’s Included in a Major Service?</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Oil and oil filter change</li>
                <li>Air, pollen, and fuel filter replacement</li>
                <li>Brake fluid, coolant, and transmission fluid replacement</li>
                <li>Comprehensive engine and system diagnostics</li>
                <li>Inspection of belts, hoses, and engine components</li>
                <li>Tyre condition, pressure, and alignment check</li>
                <li>Steering, suspension, and exhaust system inspection</li>
                <li>Battery, charging, and electrical system test</li>
            </ul>

            <h2>Benefits of a Major Car Service</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Enhances performance and fuel efficiency</li>
                <li>Prevents costly breakdowns and engine damage</li>
                <li>Extends vehicle lifespan and reliability</li>
                <li>Keeps your service history up to date for resale value</li>
            </ul>

            <h2>When Should You Book a Major Service?</h2>
            <p>
                If your vehicle hasn’t been serviced in the past year or has covered more than 12,000 miles,
                it’s time for a Major Service. Ideal for long trips or newly purchased used vehicles as well.
            </p>

            <h2>Why Choose Perivale Motor Services?</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Experienced technicians and advanced diagnostic tools</li>
                <li>Manufacturer-approved parts and premium oils</li>
                <li>Transparent pricing with no hidden charges</li>
                <li>Local and trusted garage serving Perivale & Greenford</li>
            </ul>

            <h2>Book Your Major Car Service Today</h2>
            <p>
                Ensure your car stays reliable, efficient, and safe with our complete Major Service. Our expert
                team at Perivale Motor Services is ready to give your car the care it deserves.
            </p>
        </div>
    );

    const relatedArticles = [
        { title: 'Interim Service', slug: 'interim-service', excerpt: 'Keep your car reliable between major services.' },
        { title: 'Full Service', slug: 'full-service', excerpt: 'Comprehensive full car servicing for all makes.' },
    ];

    return (
        <ArticleLayout
            title="Major Car Service in Perivale & Greenford"
            date="October 28, 2025"
            category="Car Services"
            readTime="6 min read"
            image={MajorServiceImg}
            content={content}
            relatedArticles={relatedArticles}
            onBack={onBack}
            onArticleClick={onArticleClick}
        />
    );
}
