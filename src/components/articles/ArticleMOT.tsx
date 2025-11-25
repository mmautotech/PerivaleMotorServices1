import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import Image2 from '../../../public/assets/Blog/2.jpg';

interface Article2Props {
  onBack: () => void;
  onArticleClick: (slug: string) => void;
}

export function Article2({ onBack, onArticleClick }: Article2Props) {
  const content = (
    <div className="space-y-6">
      {/* H1 - Main Title */}
      <h1 className="text-4xl font-bold">Complete Guide to MOT Checks in the UK</h1>

      <p>
        At <strong>Perivale Motor Services</strong>, we provide reliable <strong>MOT check</strong> and
        <strong> car MOT check</strong> services to help drivers stay safe and road-legal across the UK.
        If you're searching for <strong> MOT check UK</strong> options, wondering <strong> when is my MOT due</strong>,
        or need to <strong>check the MOT history of a vehicle</strong>, this guide explains everything about
        <strong> MOT testing UK</strong> and <strong>vehicle MOT status</strong>, including online <strong> MOT history check</strong> tools.
      </p>

      {/* H2 */}
      <h2>What is an MOT Test?</h2>
      <p>
        An <strong> MOT certificate check</strong> is an annual inspection for most vehicles over three years old.
        The test ensures your vehicle meets legal safety and emissions standards. Drivers often perform an
        <strong> MOT expiry check</strong> or verify <strong> MOT history</strong> to stay compliant.
        Our team at Perivale Motor Services provides thorough <strong> MOT testing UK</strong> to keep your car safe.
      </p>

      {/* H2 */}
      <h2>When Do You Need an MOT?</h2>
      <ul className="list-disc ml-6 mt-2">
        <li>First MOT by the third anniversary of registration</li>
        <li>Annual MOTs thereafter</li>
        <li>Use GOV UK MOT Checker or <strong> carcheck.co.uk</strong> to check MOT status online</li>
        <li>Verify your vehicle’s <strong> MOT history check</strong> and <strong>MOT certificate check</strong></li>
      </ul>

      {/* H2 */}
      <h2>Checking the MOT History of a Vehicle</h2>
      <ul className="list-disc ml-6 mt-2">
        <li>View past MOT results: pass/fail status and mileage recorded</li>
        <li>Check any minor issues or parts that failed at previous tests</li>
        <li>Download previous MOT certificates</li>
        <li>Check if your vehicle or model has been recalled</li>
      </ul>

      {/* H2 */}
      <h2>Key Areas Inspected During an MOT</h2>
      <p>Our <strong>MOT testing UK</strong> covers all critical safety aspects of your vehicle, including:</p>

      {/* H3 */}
      <h3>Lights and Signals</h3>
      <ul className="list-disc ml-6 mt-2">
        <li>Indicators, brake lights, fog lights, number plate lights</li>
        <li>Headlight aim checked to prevent dazzling other drivers</li>
      </ul>

      {/* H3 */}
      <h3>Brakes</h3>
      <ul className="list-disc ml-6 mt-2">
        <li>Brake pads, discs, drums</li>
        <li>Handbrake and brake fluid</li>
      </ul>

      {/* H3 */}
      <h3>Steering and Suspension</h3>
      <ul className="list-disc ml-6 mt-2">
        <li>Steering system security</li>
        <li>Shocks, springs, and bushes inspected for wear or damage</li>
      </ul>

      {/* H3 */}
      <h3>Tyres and Wheels</h3>
      <ul className="list-disc ml-6 mt-2">
        <li>Minimum 1.6mm tread depth across tyre width</li>
        <li>Wheel bearings checked</li>
        <li>Overall tyre condition inspected</li>
      </ul>

      {/* H3 */}
      <h3>Exhaust and Emissions</h3>
      <ul className="list-disc ml-6 mt-2">
        <li>Check for leaks, smoke, or excessive noise</li>
        <li>Ensure compliance with UK emission standards</li>
      </ul>

      {/* H3 */}
      <h3>Body and Structure</h3>
      <ul className="list-disc ml-6 mt-2">
        <li>Chassis, bodywork, doors, and seats inspected</li>
        <li>Check for corrosion or structural damage</li>
      </ul>

      {/* H3 */}
      <h3>Windscreen and Wipers</h3>
      <ul className="list-disc ml-6 mt-2">
        <li>Cracks larger than 10mm in driver’s line of sight may cause failure</li>
        <li>Wipers must function properly and clear the screen</li>
      </ul>

      {/* H2 */}
      <h2>MOT Pass Rates and Common Failures</h2>
      <ul className="list-disc ml-6 mt-2">
        <li>Lighting faults</li>
        <li>Worn suspension components</li>
        <li>Tyre damage or wear</li>
        <li>Brake defects</li>
      </ul>

      {/* H2 */}
      <h2>What Happens if Your Car Fails?</h2>
      <ul className="list-disc ml-6 mt-2">
        <li>Receive a detailed <strong>MOT certificate check</strong> report highlighting all issues</li>
        <li>Access same-day repairs and <strong>MOT retest services</strong> at <strong>Perivale Motor Services</strong></li>
      </ul>

      {/* H2 */}
      <h2>Preparing for Your MOT</h2>
      <ul className="list-disc ml-6 mt-2">
        <li>Check tyre condition and tread depth</li>
        <li>Ensure all lights work correctly</li>
        <li>Clean windscreen and ensure plates are readable</li>
        <li>Top up essential fluids</li>
      </ul>

      {/* H2 */}
      <h2>MOT vs Service: Understanding the Difference</h2>
      <ul className="list-disc ml-6 mt-2">
        <li>MOT ensures legal compliance</li>
        <li>Service focuses on maintenance and long-term performance</li>
        <li>Combining both keeps your vehicle safe, reliable, and road-ready</li>
      </ul>

      {/* H2 */}
      <h2>How to Check Your MOT Status Online</h2>
      <ul className="list-disc ml-6 mt-2">
        <li>GOV UK MOT Checker</li>
        <li>carcheck.co.uk</li>
        <li>freecarcheck.co.uk</li>
        <li>motorscan.co.uk</li>
      </ul>
      <p>Enter your vehicle registration number to verify <strong>MOT history check</strong> and expiry.</p>

      {/* H2 */}
      <h2>Book Your MOT at Perivale Motor Services</h2>
      <ul className="list-disc ml-6 mt-2">
        <li>Professional <strong>MOT test near me</strong> services</li>
        <li>Standard <strong>car MOT check</strong> or full <strong>MOT certificate check</strong></li>
        <li><strong>MOT retest services</strong> for vehicles that fail initially</li>
        <li>Quick appointments in Perivale, Greenford, UB6, and nearby areas</li>
      </ul>
    </div>
  );

  const relatedArticles = [
    {
      title: '10 Signs Your Car Needs Immediate Attention',
      excerpt: 'Learn to recognize the warning signs that indicate your vehicle requires professional inspection.',
      slug: 'car-warning-signs',
    },
    {
      title: 'Winter Car Care: Essential Maintenance Tips',
      excerpt: 'Prepare your vehicle for winter with our expert advice.',
      slug: 'winter-care',
    },
  ];

  return (
    <ArticleLayout
      title="Complete Guide to MOT Checks in the UK"
      date="October 12, 2025"
      category="MOT Guide"
      readTime="7 min read"
      image={Image2}
      content={content}
      relatedArticles={relatedArticles}
      onBack={onBack}
      onArticleClick={onArticleClick}
    />
  );
}
