import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import Full_Services from '../../../public/assets/Blog/Full_Services.jpg';

interface ArticleFullServiceProps {
    onBack: () => void;
    onArticleClick: (slug: string) => void;
}

export function ArticleFullService({ onBack, onArticleClick }: ArticleFullServiceProps) {
    const content = (
        <div className="space-y-6">
            <p>
                Regular servicing is the key to keeping your vehicle running efficiently, safely, and reliably.
                At Perivale Motor Services, we provide comprehensive full-service packages designed to maintain
                your car’s performance, extend its lifespan, and prevent unexpected breakdowns.
            </p>

            <h2>What’s Included in a Full Service?</h2>
            <p>
                A full service goes far beyond a basic oil change. It includes in-depth checks and replacements
                to ensure every system of your vehicle is in top condition. Here’s what you can typically expect:
            </p>
            <ul className="list-disc pl-6 space-y-2">
                <li>Oil and oil filter replacement</li>
                <li>Air filter and cabin filter inspection or replacement</li>
                <li>Brake system inspection and fluid check</li>
                <li>Steering, suspension, and wheel alignment check</li>
                <li>Battery, lights, and electrical system test</li>
                <li>Tyre tread and pressure check</li>
                <li>Fluid top-ups (coolant, power steering, windscreen washer, etc.)</li>
            </ul>

            <h2>Why Regular Servicing Matters</h2>
            <p>
                Servicing your car regularly helps identify potential issues before they become major repairs.
                It also improves fuel efficiency, ensures compliance with warranty requirements, and increases
                your car’s resale value.
            </p>

            <h2>Recommended Service Intervals</h2>
            <p>
                Most manufacturers recommend a full service every 12 months or 12,000 miles — whichever comes first.
                However, if you drive in challenging conditions, you may benefit from more frequent maintenance.
            </p>

            <h2>Trust Our Experienced Technicians</h2>
            <p>
                Our certified mechanics use manufacturer-approved parts and the latest diagnostic tools to ensure
                your car receives the highest standard of care. Whether you drive a petrol, diesel, hybrid, or electric vehicle,
                we tailor our services to meet your needs.
            </p>

            <h2>Conclusion</h2>
            <p>
                Don’t wait until problems arise — schedule your full service today and enjoy peace of mind on the road.
                Contact Perivale Motor Services to book your appointment with our trusted experts.
            </p>
        </div>
    );

    const relatedArticles = [
        {
            title: 'Understanding MOT Requirements in the UK',
            excerpt: 'A comprehensive guide to MOT testing and what inspectors check.',
            slug: 'mot-requirements',
        },
        {
            title: 'Car Diagnostics: How We Find and Fix Faults',
            excerpt: 'Learn how professional diagnostic tools help identify vehicle issues quickly and accurately.',
            slug: 'diagnostics',
        },
    ];

    return (
        <ArticleLayout
            title="Full Car Service: Keep Your Vehicle in Top Condition"
            date="October 20, 2025"
            category="Vehicle Maintenance"
            readTime="6 min read"
            image={Full_Services}
            content={content}
            relatedArticles={relatedArticles}
            onBack={onBack}
            onArticleClick={onArticleClick}
        />
    );
}
