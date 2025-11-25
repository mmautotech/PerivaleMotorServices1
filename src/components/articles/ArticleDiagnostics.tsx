import { ArticleLayout } from './ArticleLayout';
import "../../declarations.d.ts";
import Diagnotics from '../../../public/assets/Blog/Diagnostics.jpg';

interface ArticleDiagnosticsProps {
    onBack: () => void;
    onArticleClick: (slug: string) => void;
}

export function ArticleDiagnostics({ onBack, onArticleClick }: ArticleDiagnosticsProps) {
    const content = (
        <div className="space-y-6">
            <p>
                Modern vehicles are packed with advanced electronics and sensors that continuously monitor
                performance. When something goes wrong, these systems generate diagnostic trouble codes (DTCs)
                that our technicians can interpret to identify the root cause of any issue.
            </p>

            <h2>What Is a Car Diagnostic Test?</h2>
            <p>
                A diagnostic test involves connecting specialized equipment to your vehicle’s onboard computer.
                This allows our experts to read fault codes, check live data, and pinpoint problems affecting
                your engine, transmission, brakes, and more.
            </p>

            <h2>Common Issues Detected During Diagnostics</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Engine misfires or performance issues</li>
                <li>Fuel system and emission control problems</li>
                <li>ABS and traction control faults</li>
                <li>Electrical or sensor malfunctions</li>
                <li>Transmission and gearbox errors</li>
            </ul>

            <h2>Benefits of Regular Diagnostics</h2>
            <p>
                Regular diagnostic checks can save you money and time by identifying issues early.
                They improve fuel economy, enhance performance, and reduce the risk of costly breakdowns.
            </p>

            <h2>Our Advanced Equipment</h2>
            <p>
                At Perivale Motor Services, we use industry-leading diagnostic tools compatible with all major
                vehicle manufacturers. This allows us to perform quick, accurate, and reliable fault detection.
            </p>

            <h2>When Should You Get a Diagnostic Test?</h2>
            <p>
                If you notice a warning light on your dashboard, unusual noises, or changes in performance,
                it’s time to schedule a diagnostic check. It’s also a good idea to run a full scan as part of
                your annual maintenance.
            </p>

            <h2>Conclusion</h2>
            <p>
                Accurate diagnostics are the foundation of effective vehicle repair.
                Book your diagnostic test today with Perivale Motor Services to keep your car in perfect running order.
            </p>
        </div>
    );

    const relatedArticles = [
        {
            title: '10 Signs Your Car Needs Immediate Attention',
            excerpt: 'Learn the early warning signs of vehicle trouble before it’s too late.',
            slug: 'car-warning-signs',
        },
        {
            title: 'Full Car Service: Keep Your Vehicle in Top Condition',
            excerpt: 'Discover what’s included in a full service and why it’s essential for long-term performance.',
            slug: 'full-service',
        },
    ];

    return (
        <ArticleLayout
            title="Car Diagnostics: How We Find and Fix Vehicle Faults"
            date="October 22, 2025"
            category="Diagnostics"
            readTime="6 min read"
            image={Diagnotics}
            content={content}
            relatedArticles={relatedArticles}
            onBack={onBack}
            onArticleClick={onArticleClick}
        />
    );
}
