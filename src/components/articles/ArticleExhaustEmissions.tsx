import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import Exhaust from '../../../public/assets/Blog/Exhaust.jpg';

interface ArticleExhaustProps {
    onBack: () => void;
    onArticleClick: (slug: string) => void;
}

export function ArticleExhaustEmissions({
    onBack,
    onArticleClick,
}: ArticleExhaustProps) {
    const content = (
        <div className="space-y-6">
            <p>
                A properly functioning exhaust system is essential for vehicle performance,
                fuel efficiency, and environmental safety. At <strong>Perivale Motor Services</strong>,
                we offer expert <strong>exhaust and emissions services</strong> for all makes and
                models, ensuring your car meets MOT emission standards and runs smoothly.
            </p>

            <h2>Why Exhaust & Emission Health Matters</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Increased fuel consumption</li>
                <li>Excessive smoke or emissions</li>
                <li>Loud or rattling exhaust noises</li>
                <li>Failed MOT emissions test</li>
                <li>Dangerous carbon monoxide leaks</li>
            </ul>

            <h2>Our Exhaust & Emission Services</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>
                    <strong>Exhaust Replacement:</strong> Installation of new or stainless-steel
                    exhaust systems to factory standards.
                </li>
                <li>
                    <strong>Emission Testing:</strong> MOT-level emissions testing to ensure
                    compliance with UK regulations.
                </li>
                <li>
                    <strong>Leak Repairs:</strong> Identifying and fixing cracks, loose joints,
                    and worn gaskets.
                </li>
                <li>
                    <strong>Oxygen Sensor & Catalytic Converter Checks:</strong> Ensuring optimal
                    engine control and pollution reduction.
                </li>
            </ul>

            <h2>Signs You Need Exhaust Repair or Replacement</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Rattling noises or vibrations beneath the vehicle</li>
                <li>Strong exhaust smell inside the cabin</li>
                <li>Visible rust or hanging exhaust components</li>
                <li>Reduced power or acceleration</li>
                <li>Failed emissions or MOT test</li>
            </ul>

            <h2>Catalytic Converter & DPF Services</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>DPF cleaning and regeneration</li>
                <li>Replacement catalytic converters</li>
                <li>Sensor and temperature probe diagnostics</li>
                <li>Emission system software resets</li>
            </ul>

            <h2>Why Choose Perivale Motor Services</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Experienced exhaust specialists</li>
                <li>OEM and stainless-steel components available</li>
                <li>Full emissions testing and certification</li>
                <li>Same-day repairs on most vehicles</li>
            </ul>

            <h2>Book Your Exhaust & Emissions Service</h2>
            <p>
                Ensure your vehicle runs efficiently and passes MOT emissions tests by booking
                your service with our expert technicians.
            </p>
        </div>
    );

    const relatedArticles = [
        {
            title: 'Engine Replacement',
            excerpt: 'Professional engine replacement services with OEM components.',
            slug: 'engine-replacement',
        },
        {
            title: 'Cambelt & Water Pump Replacement',
            excerpt: 'Prevent engine damage with expert cambelt and water pump replacement.',
            slug: 'cambelt-water-pump',
        },
    ];

    return (
        <ArticleLayout
            title="Exhaust & Emissions Services in Perivale & Greenford"
            date="October 28, 2025"
            category="Exhaust Services"
            readTime="6 min read"
            image={Exhaust}
            content={content}
            relatedArticles={relatedArticles}
            onBack={onBack}
            onArticleClick={onArticleClick}
        />
    );
}
