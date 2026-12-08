import { Fragment } from 'react';
import { Phone, MessageSquare } from 'lucide-react';

const PHONE = '+919944271322';
const DISPLAY_PHONE = '+91 99442 71322';
const WHATSAPP = 'https://wa.me/919944271322';

const hourlyPackages = [
  {
    particulars: '1 HOUR',
    kms: '10KM',
    nonAc: { hatchback: '400', sedan: '450', extraKm: '11' },
    ac: { hatchback: '450', sedan: '500', extraKm: '12' },
  },
  {
    particulars: '2 HOURS',
    kms: '20KM',
    nonAc: { hatchback: '600', sedan: '650', extraKm: '11' },
    ac: { hatchback: '650', sedan: '700', extraKm: '12' },
  },
  {
    particulars: '4 HOURS',
    kms: '40KM',
    nonAc: { hatchback: '1000', sedan: '1100', extraKm: '11' },
    ac: { hatchback: '1100', sedan: '1200', extraKm: '12' },
  },
  {
    particulars: '5 HOURS',
    kms: '60KM',
    nonAc: { hatchback: '1300', sedan: '1400', extraKm: '11' },
    ac: { hatchback: '1400', sedan: '1500', extraKm: '12' },
  },
  {
    particulars: '8 HOURS',
    kms: '100KM',
    nonAc: { hatchback: '1600', sedan: '1800', extraKm: '11' },
    ac: { hatchback: '1800', sedan: '2000', extraKm: '12' },
  },
];

export default function TariffTable({ variant = 'full' }) {
  const isOutstationOnly = variant === 'outstation';

  return (
    <section id="tariff" className="py-14 md:py-20 bg-[#070a11] border-b border-white/5">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-8">
          <span className="text-xs font-black uppercase tracking-widest text-brand-yellow">
            Official Rate Card
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-brand-white mt-1">
            {isOutstationOnly ? (
              <>
                One-Way &amp; Outstation <span className="text-brand-yellow">Tariff Chart</span>
              </>
            ) : (
              <>
                Yuva Call Taxi <span className="text-brand-yellow">Tariff Chart</span>
              </>
            )}
          </h2>
          <p className="text-xs sm:text-sm text-brand-silver mt-2">
            {isOutstationOnly
              ? 'One-Way Drop (Minimum 300 KM) & Outstation Rates (Non-AC & AC)'
              : 'Transparent Local, Hourly Rental, Bangalore Airport & Outstation Rates (Non-AC & AC)'}
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/15 bg-brand-charcoal/40 shadow-2xl">
          {isOutstationOnly ? (
            <table className="w-full text-center border-collapse text-xs sm:text-sm min-w-[520px]">
              <thead>
                <tr className="bg-brand-yellow text-brand-black font-black uppercase tracking-wider text-[11px] sm:text-xs">
                  <th className="py-3 px-4 border-b border-r border-black/15">PARTICULARS</th>
                  <th className="py-3 px-3 border-b border-r border-black/15">MINIMUM</th>
                  <th className="py-3 px-4 border-b border-r border-black/15">SEDAN</th>
                  <th className="py-3 px-4 border-b border-r border-black/15">SUV</th>
                  <th className="py-3 px-4 border-b border-black/15">TRIP TYPE</th>
                </tr>
              </thead>
              <tbody className="text-brand-white">
                <tr className="bg-brand-yellow/10 font-bold">
                  <td className="py-4 px-4 border-b-2 border-r border-white/15 font-black text-brand-yellow">
                    ONE-WAY
                  </td>
                  <td className="py-4 px-3 border-b-2 border-r border-white/15 font-black">300 KM</td>
                  <td className="py-4 px-4 border-b-2 border-r border-white/15 font-black text-brand-yellow">
                    ₹15 / km <span className="block text-[10px] font-semibold text-brand-silver">Starts From</span>
                  </td>
                  <td className="py-4 px-4 border-b-2 border-r border-white/15 font-black text-brand-yellow">
                    ₹21 / km <span className="block text-[10px] font-semibold text-brand-silver">Starts From</span>
                  </td>
                  <td className="py-4 px-4 border-b-2 border-white/15 font-extrabold text-emerald-400 text-xs uppercase">
                    One-Way Drop
                  </td>
                </tr>

                <tr className="bg-white/10 text-brand-yellow font-black uppercase tracking-wider text-[11px] sm:text-xs">
                  <th className="py-3 px-4 border-b border-r border-white/10">PARTICULARS</th>
                  <th className="py-3 px-3 border-b border-r border-white/10">CLASS</th>
                  <th className="py-3 px-4 border-b border-r border-white/10">HATCH BACK</th>
                  <th className="py-3 px-4 border-b border-r border-white/10">SEDAN</th>
                  <th className="py-3 px-4 border-b border-white/10">NOTE</th>
                </tr>

                <tr className="hover:bg-white/[0.03] transition-colors">
                  <td className="py-3 px-4 border-b border-r border-white/10 font-black text-brand-white">
                    OUTSTATION
                  </td>
                  <td className="py-3 px-3 border-b border-r border-white/10 font-bold text-brand-silver">
                    Non-AC
                  </td>
                  <td className="py-3 px-4 border-b border-r border-white/10 font-bold">₹10 / km</td>
                  <td className="py-3 px-4 border-b border-r border-white/10 font-bold">₹11 / km</td>
                  <td className="py-3 px-4 border-b border-white/10 text-brand-silver text-xs">Per KM</td>
                </tr>
                <tr className="bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                  <td className="py-2.5 px-4 border-b-2 border-r border-white/15 font-extrabold text-brand-yellow">
                    AC
                  </td>
                  <td className="py-2.5 px-3 border-b-2 border-r border-white/15 font-bold text-brand-yellow">
                    A/C
                  </td>
                  <td className="py-2.5 px-4 border-b-2 border-r border-white/15 font-black text-brand-yellow">
                    ₹11 / km
                  </td>
                  <td className="py-2.5 px-4 border-b-2 border-r border-white/15 font-black text-brand-yellow">
                    ₹12 / km
                  </td>
                  <td className="py-2.5 px-4 border-b-2 border-white/15 text-brand-silver text-xs">Per KM</td>
                </tr>
                <tr className="bg-white/[0.04] font-bold">
                  <td className="py-3.5 px-4 border-r border-white/10 font-black text-brand-yellow">
                    BATA
                  </td>
                  <td className="py-3.5 px-3 border-r border-white/10 text-brand-silver">Driver</td>
                  <td className="py-3.5 px-4 border-r border-white/10 font-black">₹400</td>
                  <td className="py-3.5 px-4 border-r border-white/10 font-black">₹500</td>
                  <td className="py-3.5 px-4 text-brand-silver text-xs">Driver Bata</td>
                </tr>
              </tbody>
            </table>
          ) : (
            <table className="w-full text-center border-collapse text-xs sm:text-sm min-w-[560px]">
            {/* Local Header */}
            <thead>
              <tr className="bg-brand-yellow text-brand-black font-black uppercase tracking-wider text-[11px] sm:text-xs">
                <th className="py-3 px-4 border-b border-r border-black/15">PARTICULARS</th>
                <th className="py-3 px-3 border-b border-r border-black/15">KMS</th>
                <th className="py-3 px-4 border-b border-r border-black/15">PRICE</th>
                <th className="py-3 px-4 border-b border-r border-black/15">EXTRA KM PRICE</th>
                <th className="py-3 px-4 border-b border-black/15">NIGHT</th>
              </tr>
            </thead>

            <tbody className="text-brand-white">
              {/* Local Row */}
              <tr className="bg-white/[0.04] font-bold">
                <td className="py-3.5 px-4 border-b border-r border-white/10 font-black text-brand-yellow">
                  LOCAL
                </td>
                <td className="py-3.5 px-3 border-b border-r border-white/10 font-bold">3KM</td>
                <td className="py-3.5 px-4 border-b border-r border-white/10 font-black">₹150</td>
                <td className="py-3.5 px-4 border-b border-r border-white/10 font-black">₹20</td>
                <td className="py-3.5 px-4 border-b border-white/10 font-black">₹200</td>
              </tr>

              {/* Package Sub-Header */}
              <tr className="bg-white/10 text-brand-yellow font-black uppercase tracking-wider text-[11px] sm:text-xs">
                <th className="py-3 px-4 border-b border-r border-white/10"></th>
                <th className="py-3 px-3 border-b border-r border-white/10"></th>
                <th className="py-3 px-4 border-b border-r border-white/10">HATCH BACK</th>
                <th className="py-3 px-4 border-b border-r border-white/10">SEDAN</th>
                <th className="py-3 px-4 border-b border-white/10">EXTRA KM</th>
              </tr>

              {/* Hourly Packages */}
              {hourlyPackages.map((pkg) => (
                <Fragment key={pkg.particulars}>
                  <tr className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3 px-4 border-b border-r border-white/10 font-black text-brand-white">
                      {pkg.particulars}
                    </td>
                    <td className="py-3 px-3 border-b border-r border-white/10 font-bold text-brand-silver">
                      {pkg.kms}
                    </td>
                    <td className="py-3 px-4 border-b border-r border-white/10 font-bold">
                      ₹{pkg.nonAc.hatchback}
                    </td>
                    <td className="py-3 px-4 border-b border-r border-white/10 font-bold">
                      ₹{pkg.nonAc.sedan}
                    </td>
                    <td className="py-3 px-4 border-b border-white/10 font-bold text-brand-silver">
                      ₹{pkg.nonAc.extraKm}
                    </td>
                  </tr>
                  <tr className="bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                    <td className="py-2.5 px-4 border-b-2 border-r border-white/15 font-extrabold text-brand-yellow">
                      AC
                    </td>
                    <td className="py-2.5 px-3 border-b-2 border-r border-white/15"></td>
                    <td className="py-2.5 px-4 border-b-2 border-r border-white/15 font-black text-brand-yellow">
                      ₹{pkg.ac.hatchback}
                    </td>
                    <td className="py-2.5 px-4 border-b-2 border-r border-white/15 font-black text-brand-yellow">
                      ₹{pkg.ac.sedan}
                    </td>
                    <td className="py-2.5 px-4 border-b-2 border-white/15 font-bold text-brand-yellow">
                      ₹{pkg.ac.extraKm}
                    </td>
                  </tr>
                </Fragment>
              ))}

              {/* Bangalore Airport */}
              <tr className="hover:bg-white/[0.03] transition-colors">
                <td className="py-3 px-4 border-b border-r border-white/10 font-black text-brand-white">
                  BANGALORE AIRPORT
                </td>
                <td className="py-3 px-3 border-b border-r border-white/10"></td>
                <td className="py-3 px-4 border-b border-r border-white/10 font-bold">₹2000</td>
                <td className="py-3 px-4 border-b border-r border-white/10 font-bold">₹2200</td>
                <td
                  rowSpan={2}
                  className="py-3 px-4 border-b-2 border-white/15 font-black text-emerald-400 uppercase tracking-wide align-middle leading-snug"
                >
                  INCLUDING<br />TOLL
                </td>
              </tr>
              <tr className="bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                <td className="py-2.5 px-4 border-b-2 border-r border-white/15 font-extrabold text-brand-yellow">
                  AC
                </td>
                <td className="py-2.5 px-3 border-b-2 border-r border-white/15"></td>
                <td className="py-2.5 px-4 border-b-2 border-r border-white/15 font-black text-brand-yellow">
                  ₹2200
                </td>
                <td className="py-2.5 px-4 border-b-2 border-r border-white/15 font-black text-brand-yellow">
                  ₹2400
                </td>
              </tr>

              {/* Outstation */}
              <tr className="hover:bg-white/[0.03] transition-colors">
                <td className="py-3 px-4 border-b border-r border-white/10 font-black text-brand-white">
                  OUTSTATION
                </td>
                <td className="py-3 px-3 border-b border-r border-white/10"></td>
                <td className="py-3 px-4 border-b border-r border-white/10 font-bold">₹10 / km</td>
                <td className="py-3 px-4 border-b border-r border-white/10 font-bold">₹11 / km</td>
                <td className="py-3 px-4 border-b border-white/10"></td>
              </tr>
              <tr className="bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                <td className="py-2.5 px-4 border-b-2 border-r border-white/15 font-extrabold text-brand-yellow">
                  AC
                </td>
                <td className="py-2.5 px-3 border-b-2 border-r border-white/15"></td>
                <td className="py-2.5 px-4 border-b-2 border-r border-white/15 font-black text-brand-yellow">
                  ₹11 / km
                </td>
                <td className="py-2.5 px-4 border-b-2 border-r border-white/15 font-black text-brand-yellow">
                  ₹12 / km
                </td>
                <td className="py-2.5 px-4 border-b-2 border-white/15"></td>
              </tr>

              {/* Bata */}
              <tr className="bg-white/[0.04] font-bold">
                <td className="py-3.5 px-4 border-b-2 border-r border-white/15 font-black text-brand-yellow">
                  BATA
                </td>
                <td className="py-3.5 px-3 border-b-2 border-r border-white/15"></td>
                <td className="py-3.5 px-4 border-b-2 border-r border-white/15 font-black">₹400</td>
                <td className="py-3.5 px-4 border-b-2 border-r border-white/15 font-black">₹500</td>
                <td className="py-3.5 px-4 border-b-2 border-white/15"></td>
              </tr>

              {/* One-Way Drop Sub-Header */}
              <tr className="bg-white/10 text-brand-yellow font-black uppercase tracking-wider text-[11px] sm:text-xs">
                <th className="py-3 px-4 border-b border-r border-white/10">PARTICULARS</th>
                <th className="py-3 px-3 border-b border-r border-white/10">MINIMUM</th>
                <th className="py-3 px-4 border-b border-r border-white/10">SEDAN</th>
                <th className="py-3 px-4 border-b border-r border-white/10">SUV</th>
                <th className="py-3 px-4 border-b border-white/10">TRIP TYPE</th>
              </tr>

              {/* One-Way Drop Row */}
              <tr className="bg-brand-yellow/10 font-bold">
                <td className="py-3.5 px-4 border-r border-white/10 font-black text-brand-yellow">
                  ONE-WAY
                </td>
                <td className="py-3.5 px-3 border-r border-white/10 font-black">300 KM</td>
                <td className="py-3.5 px-4 border-r border-white/10 font-black text-brand-yellow">
                  ₹15 / km <span className="block text-[10px] font-semibold text-brand-silver">Starts From</span>
                </td>
                <td className="py-3.5 px-4 border-r border-white/10 font-black text-brand-yellow">
                  ₹21 / km <span className="block text-[10px] font-semibold text-brand-silver">Starts From</span>
                </td>
                <td className="py-3.5 px-4 font-extrabold text-emerald-400 text-xs uppercase">
                  One-Way Drop
                </td>
              </tr>
            </tbody>
          </table>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-8">
          <a
            href={`tel:${PHONE}`}
            className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brand-yellow to-brand-gold text-brand-black font-black text-sm hover:brightness-105 active:scale-95 transition-all"
          >
            <Phone className="w-4 h-4 fill-brand-black" />
            <span>Book Now — {DISPLAY_PHONE}</span>
          </a>
          <a
            href={`${WHATSAPP}?text=${encodeURIComponent('Hello Yuva Call Taxi! I want to book a cab based on your tariff chart.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center space-x-2 px-6 py-3.5 rounded-2xl bg-[#25D366] text-white font-black text-sm hover:brightness-110 active:scale-95 transition-all"
          >
            <MessageSquare className="w-4 h-4 fill-white" />
            <span>Book on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
