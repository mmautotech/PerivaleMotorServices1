import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import TimingBelt from '../../../public/assets/Blog/TimingBelt.jpg';

interface ArticleCambeltWaterPumpProps {
    onBack: () => void;
    onArticleClick: (slug: string) => void;
}

export function ArticleCambeltWaterPump({
    onBack,
    onArticleClick,
}: ArticleCambeltWaterPumpProps) {
    const content = (
        <div className="space-y-6">
            <p>
                At <strong>Perivale Motor Services</strong>, we offer expert{" "}
                <strong>cambelt and water pump replacement</strong> to ensure your engine
                runs smoothly and reliably. A worn or broken cambelt can cause severe
                engine damage, so timely replacement is essential to protect your vehicle’s
                performance and longevity.
            </p>

            <h2>Why Cambelt Replacement Is Crucial</h2>
            <p>
                The cambelt (or timing belt) synchronises your engine’s internal components.
                Over time, heat, friction, and age can cause it to wear or snap, resulting
                in catastrophic engine failure.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Prevents costly engine damage</li>
                <li>Maintains perfect engine timing</li>
                <li>Ensures smooth running and reliability</li>
                <li>Improves fuel efficiency and performance</li>
            </ul>

            <h2>Why Replace the Water Pump at the Same Time?</h2>
            <p>
                The water pump is often driven by the same belt as your cambelt. Replacing both
                together is cost-effective and prevents leaks or overheating issues in the future.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Minimises labour costs by combining jobs</li>
                <li>Reduces risk of coolant leaks and overheating</li>
                <li>Improves engine cooling performance</li>
                <li>Extends engine lifespan</li>
            </ul>

            <h2>Recommended Cambelt Replacement Intervals</h2>
            <p>
                Most manufacturers recommend cambelt replacement every <strong>60,000–100,000 miles</strong>
                or every <strong>5 years</strong>. Check your vehicle’s service schedule or contact
                us for advice on your specific make and model.
            </p>

            <h2>Our Cambelt & Water Pump Services Include</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Full cambelt replacement using OEM-quality parts</li>
                <li>Water pump replacement and coolant flush</li>
                <li>Tensioner and pulley inspection</li>
                <li>Comprehensive timing system check</li>
                <li>Manufacturer warranty included</li>
            </ul>

            {/* ⭐ NEW KEYWORD SECTION WITH POINTS ⭐ */}
            <h2>How Much Does Engine Belt Replacement Cost in the UK?</h2>
            <p>
                One of the most common questions drivers ask is,{" "}
                <strong>“How much does engine belt replacement cost in the UK?”</strong>
                Below is a clear cost breakdown to help you understand what to expect:
            </p>

            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>
                    <strong>Cambelt (Timing Belt) Replacement:</strong> Typically between{" "}
                    <strong>£300 – £650</strong> depending on vehicle make and model.
                </li>
                <li>
                    <strong>Cambelt + Water Pump Replacement:</strong> Usually{" "}
                    <strong>£400 – £850</strong>, which is recommended to avoid future labour costs.
                </li>
                <li>
                    <strong>What Affects the Cost:</strong> Engine size, labour time,
                    parts quality, and manufacturer requirements.
                </li>
                <li>
                    <strong>Best Value:</strong> Replacing both together saves money and prevents
                    overheating or coolant leaks.
                </li>
            </ul>

            <p>
                At Perivale Motor Services, we use only high-quality OEM or equivalent parts and
                offer transparent pricing with no hidden charges.
            </p>
            {/* ⭐ END UPDATED SECTION ⭐ */}

            <h2>Why Choose Perivale Motor Services?</h2>
            <p>
                Our highly skilled technicians use trusted brands and manufacturer-approved methods.
                Whether you drive a petrol, diesel, or hybrid vehicle, we provide reliable
                cambelt and water pump replacement for all major makes and models.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Experienced and certified mechanics</li>
                <li>Transparent pricing with no hidden fees</li>
                <li>Genuine OEM or equivalent parts</li>
                <li>Fast turnaround and professional service</li>
            </ul>

            <h2>Book Your Cambelt & Water Pump Service Today</h2>
            <p>
                Don’t risk engine failure — schedule your service with Perivale Motor Services today.
                Our experts will ensure your vehicle remains reliable and safe for years to come.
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
            title="Cambelt & Water Pump Replacement in Perivale & Greenford"
            date="October 22, 2025"
            category="Vehicle Maintenance"
            readTime="6 min read"
            image={TimingBelt}
            content={content}
            relatedArticles={relatedArticles}
            onBack={onBack}
            onArticleClick={onArticleClick}
        />
    );
}