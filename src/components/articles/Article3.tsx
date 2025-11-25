import { ArticleLayout } from './ArticleLayout';
import '../../declarations.d.ts';
import Image3 from '../../../public/assets/Blog/3.jpg';

interface Article3Props {
  onBack: () => void;
  onArticleClick: (slug: string) => void;
}

export function Article3({ onBack, onArticleClick }: Article3Props) {
  const content = (
    <div className="space-y-6">
      <p>
        Winter presents unique challenges for vehicle owners. Cold temperatures, wet conditions,
        and reduced daylight hours can all affect your car's performance and safety. Proper
        winter preparation can prevent breakdowns and ensure you stay safe on the roads during
        the colder months.
      </p>

      <h2>Battery Care and Testing</h2>
      <p>
        Cold weather is particularly hard on car batteries. At 0°C, a battery loses about 35%
        of its strength, and at -18°C, it can lose up to 60%. Have your battery tested before
        winter arrives, especially if it's more than three years old. Clean any corrosion from
        terminals and ensure connections are tight.
      </p>
      <p>
        If your car struggles to start on cold mornings, or if you notice dimming lights or
        slow power windows, it's time for a battery check. Our technicians can test your
        battery's health and replace it if necessary before you're left stranded.
      </p>

      <h2>Antifreeze and Coolant</h2>
      <p>
        Your engine's cooling system needs proper protection against freezing temperatures.
        Antifreeze (coolant) should be mixed in a 50/50 ratio with water to protect your
        engine down to approximately -37°C. Have your coolant concentration tested and
        topped up as needed.
      </p>
      <p>
        Also check for leaks in hoses, the radiator, and the water pump. A coolant leak in
        winter can lead to a frozen engine, which can cause catastrophic and expensive damage.
      </p>

      <h2>Tyre Condition and Pressure</h2>
      <p>
        Tyres are your only contact with the road, making them crucial for winter safety.
        Check tread depth - while the legal minimum is 1.6mm, we recommend at least 3mm for
        winter driving. Consider winter tyres if you regularly drive in severe conditions or
        live in a rural area.
      </p>
      <p>
        Cold weather causes tyre pressure to drop, so check and adjust pressures more
        frequently in winter. Under-inflated tyres reduce grip and increase fuel consumption,
        while over-inflated tyres provide less traction on slippery surfaces.
      </p>

      <h2>Lighting and Visibility</h2>
      <p>
        With shorter days and longer nights, all your lights must work correctly. Check
        headlights, tail lights, brake lights, indicators, and fog lights. Replace any bulbs
        that have failed, and consider upgrading to brighter bulbs for improved visibility.
      </p>
      <p>
        Ensure your windscreen wipers are in good condition and replace them if they're leaving
        streaks or missing patches. Fill your washer fluid reservoir with a winter mix that
        won't freeze and will help clear road salt and grime.
      </p>

      <h2>Oil and Fluids</h2>
      <p>
        Engine oil thickens in cold weather, making it harder for the engine to turn over.
        If your oil is due for a change, consider doing it before winter. Some manufacturers
        recommend a different viscosity oil for winter use - check your handbook or consult
        our technicians.
      </p>
      <p>
        Also check and top up brake fluid, power steering fluid, and transmission fluid.
        Water in brake fluid can freeze and cause brake failure, so have it tested if it
        hasn't been changed recently.
      </p>

      <h2>Brakes Inspection</h2>
      <p>
        Winter weather demands peak brake performance. Have your brakes inspected for wear
        on pads, discs, and drums. Ensure brake fluid is clean and at the correct level.
        Any squealing, grinding, or reduced braking efficiency should be addressed immediately.
      </p>

      <h2>Heating and Ventilation</h2>
      <p>
        Your heating system isn't just for comfort - it's essential for keeping windows clear
        and preventing dangerous condensation. If your heating isn't working properly or takes
        too long to warm up, have it checked. A faulty thermostat or heater core can usually
        be fixed before it becomes a major problem.
      </p>
      <p>
        Ensure your air conditioning system is working too - it's crucial for demisting windows
        quickly. Regular use keeps seals lubricated and the system in good condition.
      </p>

      <h2>Body and Undercarriage Protection</h2>
      <p>
        Road salt used in winter can cause corrosion. Wash your car regularly, including the
        underside, to remove salt deposits. Check for any paint chips or scratches and repair
        them to prevent rust from forming. Consider having underseal applied for extra protection.
      </p>

      <h2>Winter Emergency Kit</h2>
      <p>
        Keep an emergency kit in your car including: an ice scraper and de-icer, jump leads,
        a torch with spare batteries, warm clothing and blankets, water and snacks, a first
        aid kit, and a fully charged mobile phone. It's also wise to carry a small shovel and
        some old carpet or cat litter for traction if you get stuck.
      </p>

      <h2>Fuel System Care</h2>
      <p>
        Keep your fuel tank at least half full in winter. This prevents condensation forming
        in the tank, which can freeze in fuel lines. It also ensures you have enough fuel if
        you get stuck in traffic or weather conditions.
      </p>
      <p>
        For diesel vehicles, consider using winter-grade diesel or fuel additives to prevent
        waxing, which can clog fuel filters in very cold temperatures.
      </p>

      <h2>Book Your Winter Check</h2>
      <p>
        Don't wait for problems to develop. Book a comprehensive winter check at Perivale
        Motor Services. Our experienced technicians will inspect all critical systems and
        components, ensuring your vehicle is ready for whatever winter brings. We offer
        competitive pricing on winter preparation packages that can save you money and stress
        in the long run.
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
      title: 'Understanding MOT Requirements in the UK',
      excerpt: 'A comprehensive guide to MOT testing and what inspectors check.',
      slug: 'mot-requirements',
    },
  ];

  return (
    <ArticleLayout
      title="Winter Car Care: Essential Maintenance Tips"
      date="October 5, 2025"
      category="Seasonal Care"
      readTime="6 min read"
      image={Image3}
      content={content}
      relatedArticles={relatedArticles}
      onBack={onBack}
      onArticleClick={onArticleClick}
    />
  );
}
