import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { VEHICLE_TARIFFS, buildWhatsAppBookingUrl } from '../types/booking';

const urbaniaPackages = [
  {
    category: 'Airport Transfer (NAG)',
    duration: 'Airport Pickup or Drop',
    price: '4,000',
    note: 'Direct Nagpur Airport (NAG) transfer',
    pkgLabel: 'Airport Pickup / Drop — ₹4,000',
  },
  {
    category: 'Local Rental',
    duration: 'Local 300 km Package',
    price: '9,000',
    note: 'Includes ice box, water, chargers & sofa-cum-bed',
    pkgLabel: 'Local 300 km — ₹9,000',
  },
  {
    category: 'Outstation Rental',
    duration: 'Outstation Standard Rate',
    price: VEHICLE_TARIFFS.urbania.outstation.replace('₹', '').replace('/km', ' / km'),
    note: 'Intercity travel from Nagpur • Tolls & parking extra',
    pkgLabel: `Outstation — ${VEHICLE_TARIFFS.urbania.outstation}`,
  },
];

export function UrbaniaPrices() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-primary text-textMain font-sans">
      <Navbar />
      <div className="min-h-screen pt-32 md:pt-36 pb-16 px-4 md:px-8">
        <div className="container mx-auto max-w-7xl">
          <button
            onClick={() => {
              navigate('/');
              setTimeout(() => {
                document.getElementById('fleet')?.scrollIntoView({ behavior: 'smooth' });
              }, 300);
            }}
            className="inline-flex items-center space-x-2 text-textSecondary hover:text-accent transition-colors duration-300 mb-6 cursor-pointer"
          >
            <ArrowLeft size={24} />
            <span className="uppercase tracking-widest text-base font-bold">Back</span>
          </button>

          <div className="text-center mb-12">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-accent text-base tracking-[0.4em] font-medium uppercase mb-6 block"
            >
              16+1 Luxury Minibus
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-heading text-white mb-8"
            >
              Force Urbania <span className="text-gradient">Pricing</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-textSecondary text-xl md:text-2xl max-w-3xl mx-auto font-light leading-relaxed"
            >
              Transparent airport, local, and outstation rates for luxury group travel from Nagpur.
            </motion.p>
          </div>

          {/* Core Tariff Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {urbaniaPackages.map((pkg) => (
                <div
                  key={pkg.category}
                  className="bg-[#0a0a0a] border border-white/10 p-8 rounded-3xl hover:border-accent/40 hover:-translate-y-2 transition-all duration-500 shadow-2xl group flex flex-col"
                >
                  <span className="text-xs uppercase tracking-widest text-accent font-semibold mb-3">
                    {pkg.category}
                  </span>
                  <h3 className="text-2xl text-white font-sans font-medium tracking-wide mb-6">
                    {pkg.duration}
                  </h3>
                  <div className="mt-auto">
                    <span className="text-4xl md:text-5xl text-accent font-sans font-bold block mb-2 tracking-tight">
                      ₹ {pkg.price}
                    </span>
                    <div className="pt-5 border-t border-white/10 group-hover:border-accent/20 transition-colors mt-5">
                      <p className="text-sm text-textSecondary font-sans font-light flex items-center mb-6">
                        <Info size={18} className="text-accent mr-2.5 shrink-0" />
                        {pkg.note}
                      </p>
                      <a
                        href={buildWhatsAppBookingUrl({
                          vehicle: VEHICLE_TARIFFS.urbania.whatsappName,
                          packageInfo: pkg.pkgLabel,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3.5 bg-accent text-primary hover:bg-white hover:text-primary border border-accent hover:border-white uppercase tracking-widest text-sm font-bold transition-all duration-300 rounded-lg shadow-lg cursor-pointer flex items-center justify-center"
                      >
                        Book Now
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Special Features & Extra Charges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 bg-[#0a0a0a] border border-white/10 p-8 md:p-12 rounded-3xl"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-white font-heading text-2xl md:text-3xl mb-8 flex items-center">
                  <span className="w-2 h-8 bg-accent mr-4 rounded-full"></span>
                  Special Features
                </h3>
                <ul className="space-y-5">
                  {[
                    'Ice box with clean drinking water',
                    'Charging point on every seat',
                    'Luxury reclining seats',
                    'Last-row sofa-cum-bed',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start text-base md:text-lg text-textSecondary font-light"
                    >
                      <CheckCircle2 size={22} className="text-accent mr-4 shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-white font-heading text-2xl md:text-3xl mb-8 flex items-center">
                  <span className="w-2 h-8 bg-red-500 mr-4 rounded-full"></span>
                  Extra Charges
                </h3>
                <ul className="space-y-5">
                  {[
                    'Tolls & parking (extra, at actuals)',
                    'Hill rate (if applicable)',
                    'Driver night halt charges (₹300 / night)',
                    'State permit (applicable for interstate travel)',
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start text-base md:text-lg text-textSecondary font-light"
                    >
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500 mr-5 shrink-0 mt-2.5"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
