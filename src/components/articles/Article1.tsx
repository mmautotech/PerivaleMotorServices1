import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import Image1 from '../../assets/Blog/1.jpg';

interface Article1Props {
  onBack: () => void;
  onArticleClick: (slug: string) => void;
}

export function Article1({ onBack, onArticleClick }: Article1Props) {
  const content = (
    <div className="space-y-6">
      <p>
        Your car communicates with you constantly, and knowing how to interpret these signals
        can save you from costly repairs and potentially dangerous situations. Here are 10
        critical warning signs that indicate your vehicle needs immediate professional attention.
      </p>

      <h2>1. Dashboard Warning Lights</h2>
      <p>
        Modern vehicles are equipped with sophisticated monitoring systems that alert you to
        potential problems. Never ignore warning lights, especially the check engine light,
        oil pressure warning, or brake system alert. These lights indicate that your vehicle's
        computer has detected an issue that requires immediate investigation.
      </p>

      <h2>2. Unusual Noises</h2>
      <p>
        Strange sounds are often the first sign of mechanical problems. Grinding noises when
        braking could indicate worn brake pads, while knocking sounds from the engine might
        suggest serious internal issues. Squealing belts, rattling exhausts, or clunking from
        the suspension all warrant immediate inspection.
      </p>

      <h2>3. Fluid Leaks</h2>
      <p>
        If you notice puddles under your parked car, you have a leak that needs addressing.
        Different colored fluids indicate different systems: red or brown could be transmission
        fluid, green or orange is typically coolant, and dark brown or black usually means oil.
        Any leak can lead to system failure if left unattended.
      </p>

      <h2>4. Excessive Smoke from Exhaust</h2>
      <p>
        While some condensation is normal on cold mornings, excessive or colored smoke is a
        red flag. Blue smoke indicates burning oil, white smoke could mean coolant is entering
        the combustion chamber, and black smoke suggests the engine is burning too much fuel.
      </p>

      <h2>5. Steering Problems</h2>
      <p>
        Your steering should feel responsive and smooth. If you experience difficulty turning,
        vibrations in the steering wheel, or the vehicle pulling to one side, there could be
        issues with your power steering system, alignment, or suspension components.
      </p>

      <h2>6. Brake Performance Issues</h2>
      <p>
        Your brakes are your most important safety feature. Soft or spongy brake pedals,
        increased stopping distances, vibrations when braking, or the brake pedal going to
        the floor all indicate serious problems that require immediate attention.
      </p>

      <h2>7. Engine Performance Changes</h2>
      <p>
        Notice if your engine is running rough, misfiring, hesitating during acceleration, or
        losing power. These symptoms could indicate fuel system issues, ignition problems, or
        more serious engine damage. Early diagnosis can prevent minor issues from becoming major repairs.
      </p>

      <h2>8. Overheating</h2>
      <p>
        If your temperature gauge rises into the red zone or you see steam from under the hood,
        stop driving immediately. Overheating can cause severe engine damage. Common causes include
        coolant leaks, thermostat failure, or radiator problems.
      </p>

      <h2>9. Unusual Vibrations</h2>
      <p>
        While some vibration is normal, excessive shaking or vibrations at certain speeds could
        indicate problems with your tires, wheels, or suspension. It might be as simple as wheel
        balancing or as serious as worn suspension components.
      </p>

      <h2>10. Strange Smells</h2>
      <p>
        Unusual odors can indicate various problems. A burning smell might mean overheating brakes
        or a slipping clutch. Sweet smells could indicate a coolant leak, while a rotten egg odor
        suggests catalytic converter issues. Fuel smells indicate dangerous leaks that need immediate attention.
      </p>

      <h2>Conclusion</h2>
      <p>
        Don't wait for small problems to become major repairs. If you notice any of these warning
        signs, contact Perivale Motor Services immediately. Our experienced technicians can
        diagnose and repair issues before they become expensive or dangerous. Regular maintenance
        and prompt attention to warning signs will keep your vehicle running safely and efficiently
        for years to come.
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
      title: 'Winter Car Care: Essential Maintenance Tips',
      excerpt: 'Prepare your vehicle for winter with our expert advice.',
      slug: 'winter-care',
    },
  ];

  return (
    <ArticleLayout
      title="10 Signs Your Car Needs Immediate Attention"
      date="October 18, 2025"
      category="Maintenance Tips"
      readTime="5 min read"
      image={Image1}
      content={content}
      relatedArticles={relatedArticles}
      onBack={onBack}
      onArticleClick={onArticleClick}
    />
  );
}
