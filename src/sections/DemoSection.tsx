import SignalWavesBackground from '../components/SignalWavesBackground';
import RoiCalculator from '../components/RoiCalculator';

export default function DemoSection() {
  return (
    <section
      id="calculator"
      className="relative w-full py-24 lg:py-32 overflow-hidden"
      style={{ backgroundColor: '#040404' }}
    >
      <SignalWavesBackground />

      <div className="relative z-10 max-w-[1140px] mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <h2
            className="fade-blur-element font-heading font-bold text-white leading-tight mb-4"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}
          >
            Калькулятор окупаемости RAG-агента
          </h2>
          <p className="fade-blur-element font-mono text-warmgray/80 text-sm max-w-[700px] mx-auto">
            Сравните экономику трёх контуров — РФ-облака 152-ФЗ, аренды GPU и собственного
            On-Premise сервера — на реальных цифрах вашей поддержки.
          </p>
        </div>

        <div className="fade-blur-element">
          <RoiCalculator />
        </div>
      </div>
    </section>
  );
}
