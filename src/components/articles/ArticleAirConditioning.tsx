import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import AC from '../../../public/assets/Blog/AC.jpg';

interface ArticleAirConditioningProps {
    onBack: () => void;
    onArticleClick: (slug: string) => void;
}

export function ArticleAirConditioning({
    onBack,
    onArticleClick,
}: ArticleAirConditioningProps) {
    const content = (
        <div className="space-y-6">
            <p>
                Winter or summer, a properly working air conditioning system is essential for comfort
                and safety. At <strong>Perivale Motor Services</strong>, we ensure your car’s AC is
                performing at its best, delivering cool, fresh air while preventing odours and system issues.
            </p>

            <h2>Why Air Conditioning Servicing Matters</h2>
            <p>
                Servicing your car's AC improves cooling performance, prevents bacterial growth that
                causes bad smells, extends the system lifespan, improves fuel efficiency, and keeps
                the cabin air fresh and healthy.
            </p>

            <h2>Our Air Conditioning Services Include</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Air conditioning re-gas (R134a & R1234yf gas types)</li>
                <li>Full system pressure and leak testing</li>
                <li>Cabin filter replacement</li>
                <li>Evaporator and condenser cleaning</li>
                <li>Aircon repairs and diagnostics</li>
            </ul>

            <h2>Signs Your Air Conditioning Needs Attention</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Warm air blowing instead of cold</li>
                <li>Unpleasant or musty smells</li>
                <li>Excessive noise when AC is running</li>
                <li>Poor demisting or foggy windows</li>
            </ul>

            <h2>Book Your Air Conditioning Service Today</h2>
            <p>
                Our expert technicians in <strong>Perivale, Greenford, Wembley, and surrounding areas</strong>
                can check, repair, and maintain your air conditioning system to keep it running like new.
                Schedule your service today for a fast, professional, and affordable solution.
            </p>
        </div>
    );

    const relatedArticles = [
        {
            title: 'MOT Testing in Perivale & Greenford',
            excerpt: 'Ensure your vehicle meets DVSA safety and emissions standards with a full MOT test.',
            slug: 'mot-testing',
        },
        {
            title: 'Winter Car Care: Essential Maintenance Tips',
            excerpt: 'Prepare your vehicle for colder months with our expert maintenance advice.',
            slug: 'winter-care',
        },
    ];

    return (
        <ArticleLayout
            title="Car Air Conditioning Service in Perivale & Greenford"
            date="October 20, 2025"
            category="Vehicle Maintenance"
            readTime="5 min read"
            image={AC}
            content={content}
            relatedArticles={relatedArticles}
            onBack={onBack}
            onArticleClick={onArticleClick}
        />
    );
}
