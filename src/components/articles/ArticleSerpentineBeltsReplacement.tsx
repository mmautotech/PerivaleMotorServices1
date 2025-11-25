// ArticleSerpentineBeltsReplacement.tsx
import React, { useEffect } from 'react';
import { ArticleLayout } from './ArticleLayout';
import { ArrowLeft, CheckCircle, Info, Phone } from 'lucide-react';
import '../../declarations.d.ts';
import TimingBelt from '../../../public/assets/Blog/Serpentine-belt.jpg';

interface ArticleSerpentineBeltsReplacementProps {
    onBack: () => void;
    onArticleClick: (slug: string) => void;
}

export default function ArticleSerpentineBeltsReplacement({
    onBack,
    onArticleClick,
}: ArticleSerpentineBeltsReplacementProps) {
    // --- SEO meta title + description ---
    useEffect(() => {
        const title =
            'Serpentine & Timing Belt Replacement Cost UK — Estimated Prices & Guide';
        const description =
            'Estimated serpentine belt & cambelt replacement costs in the UK. Understand car belts replacement cost, labour, parts, and when to replace. Contact Perivale Motor Services for an accurate quote.';
        document.title = title;

        let metaDesc = document.querySelector(
            'meta[name="description"]'
        ) as HTMLMetaElement | null;
        if (!metaDesc) {
            metaDesc = document.createElement('meta');
            metaDesc.name = 'description';
            document.head.appendChild(metaDesc);
        }
        metaDesc.content = description;

        let linkCanonical = document.querySelector(
            "link[rel='canonical']"
        ) as HTMLLinkElement | null;
        if (!linkCanonical) {
            linkCanonical = document.createElement('link');
            linkCanonical.rel = 'canonical';
            document.head.appendChild(linkCanonical);
        }
        linkCanonical.href = `${typeof window !== 'undefined' ? window.location.href : '/'}`;
    }, []);

    // --- JSON-LD FAQ Schema ---
    const faqJsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {
                "@type": "Question",
                "name": "How much does serpentine belt replacement cost in the UK?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Typical serpentine belt replacement cost in the UK ranges from around £80 to £250 depending on vehicle make, model and labour rates. Exact price varies — contact Perivale Motor Services for a precise quote."
                }
            },
            {
                "@type": "Question",
                "name": "What is the cost to replace a timing belt (cambelt) in the UK?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Timing belt (cambelt) replacement usually ranges from £300 to £650. If the water pump is replaced at the same time, total costs commonly fall between £400 and £850. Contact us for an accurate quote."
                }
            },
            {
                "@type": "Question",
                "name": "Are these prices estimates or guarantees?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "These are estimations based on average parts and labour. Final price depends on vehicle model, engine layout, any additional worn parts found during service, and local labour rates. Contact Perivale Motor Services for an exact quotation."
                }
            },
            {
                "@type": "Question",
                "name": "Should I replace the water pump at the same time as the timing belt?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes — replacing the water pump at the same time is recommended because it is often driven by the same belt. Doing both together typically saves labour costs and reduces future risk of a separate failure."
                }
            },
            {
                "@type": "Question",
                "name": "What affects car belts replacement cost?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Factors include vehicle make and model, whether it’s a serpentine or timing belt, required additional parts (tensioners, pulleys, water pump), and the workshop labour rate. Complexity of engine access also increases cost."
                }
            }
        ]
    };

    // --- Content ---
    const content = (
        <div className="space-y-8 text-gray-800">
            <button
                onClick={onBack}
                className="flex items-center space-x-2 text-blue-600 hover:text-blue-800"
            >
                <ArrowLeft size={16} /> <span>Back to Blog</span>
            </button>

            <p className="text-lg leading-relaxed">
                At <strong>Perivale Motor Services</strong>, we provide professional replacement for
                all types of car belts — including <strong>serpentine belts</strong>, <strong>timing/cambelts</strong>, and
                associated components like tensioners and water pumps. Below you'll find clear guidance on
                typical <em>replacement serpentine belt cost</em>, <em>car belts replacement cost</em>, and related considerations.
            </p>

            <div className="rounded-lg border p-4 bg-gray-50">
                <h3 className="text-base font-semibold flex items-center space-x-2">
                    <CheckCircle size={18} /> Quick Estimates (UK averages)
                </h3>
                <ul className="list-inside list-disc mt-2 space-y-1 text-sm">
                    <li><strong>Serpentine belt replacement:</strong> £80–£250</li>
                    <li><strong>Timing belt (cambelt) replacement:</strong> £300–£650</li>
                    <li><strong>Cambelt + water pump:</strong> £400–£850</li>
                </ul>
                <p className="mt-2 text-sm italic">
                    Note: these are estimates — contact us for a vehicle-specific quote.
                </p>
            </div>

            <h2 className="text-xl font-semibold flex items-center space-x-2">
                <Info size={18} /> What is a serpentine belt vs a timing (cambelt)?
            </h2>
            <ul className="list-disc pl-6 space-y-2">
                <li><strong>Serpentine belt:</strong> single long belt driving alternator, power steering, AC. Replacement is quicker and cheaper.</li>
                <li><strong>Timing belt / cambelt:</strong> synchronises engine valves and pistons. Failure can cause catastrophic damage.</li>
            </ul>

            <h2 className="text-xl font-semibold">Factors Affecting Replacement Cost</h2>
            <ul className="list-decimal pl-6 space-y-2">
                <li>Type of belt: serpentine vs timing/cambelt.</li>
                <li>Vehicle make & model: premium or rare vehicles cost more.</li>
                <li>Labour complexity: engines with difficult access increase hours.</li>
                <li>Related parts: tensioners, pulleys, water pump.</li>
                <li>Parts quality & warranty: OEM parts cost more but last longer.</li>
            </ul>

            <h2 className="text-xl font-semibold">What We Include at Perivale Motor Services</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Full inspection & diagnostics</li>
                <li>Belt replacement (OEM or high-quality equivalent)</li>
                <li>Tensioners & pulleys replacement/inspection</li>
                <li>Water pump replacement if needed</li>
                <li>Coolant flush if water pump replaced</li>
                <li>Post-service checks & workmanship warranty</li>
            </ul>

            <h2 className="text-xl font-semibold">When Should I Replace My Belt?</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>Timing belts: every 60,000–100,000 miles or ~5 years</li>
                <li>Serpentine belts: inspect visually for cracks, fraying</li>
                <li>Any unusual noise, overheating, or steering issues: book inspection immediately</li>
            </ul>

            <h2 className="text-xl font-semibold">Related Services & Links</h2>
            <ul className="list-disc pl-6 space-y-2">
                <li>
                    <button
                        onClick={() => onArticleClick('full-service')}
                        className="underline text-blue-600 hover:text-blue-800 p-0 m-0 bg-transparent border-0 cursor-pointer"
                    >
                        Full Service & Repairs
                    </button> — include belt checks in your service package.
                </li>
                <li>
                    <button
                        onClick={() => onArticleClick('mot-testing')}
                        className="underline text-blue-600 hover:text-blue-800 p-0 m-0 bg-transparent border-0 cursor-pointer"
                    >
                        MOT Testing
                    </button> — belts & ancillaries checked during MOT.
                </li>
                <li>
                    <button
                        onClick={() => onArticleClick('winter-care')}
                        className="underline text-blue-600 hover:text-blue-800 p-0 m-0 bg-transparent border-0 cursor-pointer"
                    >
                        Winter Car Care
                    </button> — ensure belts are healthy for colder months.
                </li>
                <li>
                    <button
                        onClick={() => onArticleClick('contact')}
                        className="underline text-blue-600 hover:text-blue-800 p-0 m-0 bg-transparent border-0 cursor-pointer"
                    >
                        Contact us
                    </button> — provide registration number for a tailored estimate.
                </li>
            </ul>

            <div className="pt-6">
                <strong>Ready for an accurate quote?</strong>
                <p>Contact Perivale Motor Services — provide your registration and we'll give a clear, written estimate.</p>
                <button
                    onClick={() => onArticleClick('contact')}
                    className="mt-3 inline-flex items-center px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
                >
                    <Phone size={16} className="mr-2" /> Contact Us
                </button>
            </div>
        </div>
    );

    return (
        <>
            {/* JSON-LD FAQ Schema */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />

            <ArticleLayout
                title="Serpentine & Timing Belt Replacement Cost (UK) — Estimates & Guide"
                date="October 22, 2025"
                category="Vehicle Maintenance"
                readTime="7 min read"
                image={TimingBelt}
                content={content}
                relatedArticles={[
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
                ]}
                onBack={onBack}
                onArticleClick={onArticleClick}
            />
        </>
    );
}
