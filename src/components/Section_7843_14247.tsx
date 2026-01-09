import img1 from '../assets/Frame_1000002815/a-boy-smiling-and-playing-in-bed-2025-01-09-05-12-45-utc.jpg';
import img2 from '../assets/Frame_1000002815/a-happy-indian-family-2025-02-10-00-07-47-utc.jpg';
import img3 from '../assets/Frame_1000002815/a-young-boy-lies-on-a-picnic-blanket-in-a-park-cu-2025-09-03-18-44-17-utc.jpg';
import img4 from '../assets/Frame_1000002815/diverse-pre-school-girl-and-mother-at-home-having-2024-11-01-02-33-14-utc.jpg';
import img5 from '../assets/Frame_1000002815/happy-family-with-two-small-daughters-standing-out-2024-10-18-17-34-43-utc.jpg';
import img6 from '../assets/Frame_1000002815/horizontal-shot-of-the-pretty-multiracial-female-c-2024-10-20-09-11-20-utc.jpg';
import img7 from '../assets/Frame_1000002815/little-happy-girl-in-pajama-brush-teeth-in-light-w-2025-01-08-20-36-10-utc.jpg';
import img8 from '../assets/Frame_1000002815/two-brothers-play-parking-with-cars-at-home-2024-12-06-07-15-37-utc.jpg';
import img9 from '../assets/Frame_1000002815/with-toy-in-hands-african-american-kid-have-fun-i-2025-03-18-20-25-30-utc.jpg';
import vectorBg1 from '../assets/Frame_1000002815/7f94dd35-fe6f-4842-a5cd-3b6ea124c568.jpg';
import vectorBg2 from '../assets/Frame_1000002815/rainbow_gradient_mesh_with_chakras.jpg';

interface PhotoCard {
  image: string;
  width: number;
  height: number;
  rotation: number;
  ml: number;
  mt: number;
  zIndex?: number;
}

const photoCards: PhotoCard[] = [
  {
    image: img1,
    width: 253,
    height: 170,
    rotation: 5.702,
    ml: 0,
    mt: 163,
    zIndex: 1,
  },
  {
    image: img2,
    width: 253,
    height: 170,
    rotation: 350.665,
    ml: 329.3,
    mt: 0,
    zIndex: 2,
  },
  {
    image: img3,
    width: 253,
    height: 170,
    rotation: 11.217,
    ml: 630.67,
    mt: 266,
    zIndex: 3,
  },
  {
    image: img4,
    width: 253,
    height: 170,
    rotation: 352.25,
    ml: 607.3,
    mt: 80,
    zIndex: 4,
  },
  {
    image: img5,
    width: 265.266,
    height: 178.007,
    rotation: 344.659,
    ml: 134,
    mt: 18,
    zIndex: 5,
  },
  {
    image: img6,
    width: 304,
    height: 204,
    rotation: 9.797,
    ml: 377.3,
    mt: 324,
    zIndex: 6,
  },
  {
    image: img7,
    width: 304,
    height: 204,
    rotation: 13.057,
    ml: 434.7,
    mt: 129.5,
    zIndex: 7,
  },
  {
    image: img8,
    width: 304,
    height: 204,
    rotation: 352.53,
    ml: 70.3,
    mt: 307,
    zIndex: 8,
  },
  {
    image: img9,
    width: 303,
    height: 204,
    rotation: 0,
    ml: 241.68,
    mt: 192.5,
    zIndex: 9,
  },
];

export function Section_7843_14247() {
  return (
    <section className="relative w-full px-[60px] py-[120px] bg-[#0B0C26] overflow-hidden">
      <div className="relative z-10 w-full max-w-[1320px] mx-auto h-[576.75px]">
        {/* Rectangle 588 - Large blur/dim panel covering collage behind heading */}
        <div
          className="absolute bg-[#0B0C26] opacity-90"
          style={{
            left: '107px',
            top: '-27.08px',
            width: '1107px',
            height: '638px',
            zIndex: 20,
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
          }}
        />

        {/* Blur Background 1 */}
        <div
          className="absolute blur-[92px] opacity-[0.15] overflow-hidden pointer-events-none"
          style={{
            left: '588px',
            top: '223.25px',
            width: '525px',
            height: '352px',
          }}
        >
          <img
            src={vectorBg1}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>

        {/* Blur Background 2 */}
        <div
          className="absolute blur-[92px] opacity-[0.15] overflow-hidden pointer-events-none"
          style={{
            left: '158px',
            top: '-77.75px',
            width: '598.616px',
            height: '621.011px',
          }}
        >
          <div style={{ transform: 'rotate(331.909deg)' }}>
            <img
              src={vectorBg2}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Photo Collage */}
        <div className="absolute" style={{ left: '204.045px', top: '0', width: '911.91px', height: '576.75px', zIndex: 10 }}>
          {photoCards.map((card, index) => (
            <div
              key={index}
              className="absolute flex items-center justify-center"
              style={{
                width: `${card.width}px`,
                height: `${card.height}px`,
                left: `${card.ml}px`,
                top: `${card.mt}px`,
                zIndex: card.zIndex || index + 1,
                transform: `rotate(${card.rotation}deg)`,
              }}
            >
              <div
                className="relative w-full h-full rounded-[6px] border-[6px] border-white overflow-hidden"
                style={{
                  boxShadow: 'var(--shadow-photo-card)',
                }}
              >
                <img
                  src={card.image}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Heading Text */}
        <p
          className="absolute text-white font-bold leading-[1.2] tracking-[-0.92px] text-center"
          style={{
            fontSize: '46px',
            fontFamily: 'var(--font-h2-family)',
            fontWeight: 'var(--font-h2-weight)',
            lineHeight: 'var(--font-h2-line-height)',
            letterSpacing: 'var(--font-h2-letter-spacing)',
            left: '660px',
            top: '184.92px',
            transform: 'translateX(-50%)',
            width: '998px',
            whiteSpace: 'pre-wrap',
            zIndex: 30,
          }}
        >
          <span>But behind your family's favorite moments, the </span>
          <span className="text-[#6366f1]">air can change in ways you can't see</span>
          <span>, often long before symptoms appear.</span>
        </p>
      </div>
    </section>
  );
}

