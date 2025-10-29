import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import Image2 from '../../assets/Blog/2.jpg';

interface Article2Props {
  onBack: () => void;
  onArticleClick: (slug: string) => void;
}

export function Article2({ onBack, onArticleClick }: Article2Props) {
  const content = (
    <div className="space-y-6">
      <p>
        The MOT test is a legal requirement for most vehicles over three years old in the UK.
        Understanding what's involved can help you prepare your vehicle and avoid unnecessary
        failures. Here's everything you need to know about MOT testing.
      </p>

      <h2>What is an MOT Test?</h2>
      <p>
        MOT stands for Ministry of Transport, and the test is an annual inspection to ensure
        your vehicle meets minimum safety and environmental standards. It checks various
        components and systems to verify that your car is safe to drive on public roads.
      </p>

      <h2>When Do You Need an MOT?</h2>
      <p>
        Most vehicles need their first MOT test three years after initial registration, and
        then annually thereafter. You can have your MOT done up to one month before it expires
        without losing any time - the new certificate will be valid for 12 months from the
        expiry date of your current one.
      </p>

      <h2>Key Areas Inspected During an MOT</h2>

      <h3>Lights and Signals</h3>
      <p>
        All lights must work correctly, including headlights, indicators, brake lights, fog
        lights, and number plate lights. The headlight aim is also checked to ensure you're
        not dazzling other drivers.
      </p>

      <h3>Brakes</h3>
      <p>
        Brake performance is critical for safety. Inspectors check the condition of brake
        pads, discs, and drums, as well as the efficiency of the braking system. Brake fluid
        condition and the handbrake effectiveness are also tested.
      </p>

      <h3>Steering and Suspension</h3>
      <p>
        The steering system must be secure and responsive without excessive play. Suspension
        components, including shock absorbers, springs, and bushes, are inspected for wear,
        damage, or leaks.
      </p>

      <h3>Tyres and Wheels</h3>
      <p>
        Tyres must have a minimum tread depth of 1.6mm across the central three-quarters of
        the tread width. They're also checked for damage, proper inflation, and correct size.
        Wheel bearings are tested for excessive wear.
      </p>

      <h3>Exhaust and Emissions</h3>
      <p>
        The exhaust system is checked for security, damage, and excessive noise. Emissions
        testing ensures your vehicle meets environmental standards for its age and fuel type.
        This includes testing for excessive smoke and measuring emission levels.
      </p>

      <h3>Body and Structure</h3>
      <p>
        The vehicle's body and chassis are inspected for corrosion, damage, or sharp edges
        that could pose a safety risk. Doors must open and close properly, and seats must be
        secure.
      </p>

      <h3>Windscreen and Wipers</h3>
      <p>
        The windscreen must be free from damage that could impair the driver's view. Cracks
        or chips larger than 10mm in the driver's line of sight will result in a failure.
        Wipers and washers must work effectively.
      </p>

      <h2>MOT Pass Rates and Common Failures</h2>
      <p>
        The most common reasons for MOT failures include lighting and signaling issues,
        suspension problems, brake defects, and tyre issues. Many of these can be easily
        avoided with regular maintenance and pre-MOT checks.
      </p>

      <h2>What Happens if Your Car Fails?</h2>
      <p>
        If your vehicle fails its MOT, you'll receive a detailed report listing all defects.
        You can have the issues repaired and return for a free retest within 10 working days
        at most test centers. At Perivale Motor Services, we offer same-day repairs and free
        retests to get you back on the road quickly.
      </p>

      <h2>Preparing for Your MOT</h2>
      <p>
        Before your MOT, check that all lights work, tyres are properly inflated with adequate
        tread, windscreen is clean and chip-free, and all fluid levels are correct. Make sure
        your number plates are clean and legible, and remove any items from the boot that might
        interfere with the inspection.
      </p>

      <h2>MOT vs Service: What's the Difference?</h2>
      <p>
        An MOT is a legal requirement that checks minimum safety standards, while a service
        is recommended maintenance that keeps your car running efficiently and can prevent
        problems. We always recommend combining your MOT with a service to ensure your vehicle
        is both legally compliant and in optimal condition.
      </p>

      <h2>Book Your MOT at Perivale Motor Services</h2>
      <p>
        At Perivale Motor Services, we offer comprehensive MOT testing with competitive pricing
        and while-you-wait service. Our experienced technicians can identify and repair any
        issues on the spot, minimizing inconvenience. We also provide a free courtesy check
        with every MOT to help you maintain your vehicle between tests.
      </p>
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
      title="Understanding MOT Requirements in the UK"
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
