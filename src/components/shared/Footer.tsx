import { Instagram, Facebook, Phone, MapPin, Clock, ArrowRight } from "lucide-react";

const serviceLinks = [
  { label: "Threading & Waxing", href: "/services" },
  { label: "Bridal Packages", href: "/bridal" },
  { label: "Mehndi", href: "/services" },
  { label: "Massage & Spa", href: "/services" },
  { label: "Facials", href: "/services" },
  { label: "Add-Ons", href: "/services" },
];

const branches = [
  { name: "Johar", address: "R-6, Block-1, near Continental Bakery, Gulistan-e-Johar", phone: "0213 4613 005" },
  { name: "Gulshan", address: "Plot 217, Shop 2, KDA Market Block-3, Gulshan-e-Iqbal", phone: "0213 4833 323" },
  { name: "North Nazimabad", address: "Showroom 5, Plot 100, Block H, Near 5 Star Food Street", phone: "0213 3384 218" },
];

export function Footer() {
  return (
    <footer className= "bg-charcoal border-t-2 border-gold" >
    <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8" >
      <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4" >
        <div>
        <div className="mb-4" >
          <span className="font-display text-2xl font-semibold tracking-[0.3em] text-gold" > FLOURISH </span>
            <p className="text-[10px] tracking-widest text-cream/60 mt-0.5" > SALON BY AQSA DANISH </p>
              </div>
              <p className="text-cream/50 text-sm leading-relaxed mb-6" > Karachi Premier Women Salon Since 2018. Where beauty meets luxury across three stunning locations.</p>
                < div className="flex items-center gap-4" >
                  <a href="https://www.instagram.com/flourishsalon" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-10 h-10 rounded-full border border-cream/20 text-cream/50 hover:text-gold hover:border-gold transition-all duration-300" aria-label="Instagram" > <Instagram size={ 18 } /></a >
                    <a href="https://www.facebook.com/flourishsalon" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-10 h-10 rounded-full border border-cream/20 text-cream/50 hover:text-gold hover:border-gold transition-all duration-300" aria-label="Facebook" > <Facebook size={ 18 } /></a >
                      </div>
                      </div>
                      < div >
                      <h3 className="font-display text-lg text-gold tracking-wide mb-6" > Our Services </h3>
                        < ul className="space-y-3" >
                        {
                          serviceLinks.map((link) => (
                            <li key= { link.label } >
                            <a href={ link.href } className="text-cream/50 text-sm hover:text-cream hover:pl-1 transition-all duration-300" > { link.label } </a>
                            </li>
                          ))
                        }
                          </ul>
                          </div>
                          < div >
                          <h3 className="font-display text-lg text-gold tracking-wide mb-6" > Our Branches </h3>
                            < div className="space-y-5" >
                            {
                              branches.map((branch) => (
                                <div key= { branch.name } >
                                <h4 className="text-cream text-sm font-medium mb-1" > { branch.name } </h4>
                              <p className="text-cream/40 text-xs leading-relaxed flex items-start gap-1.5" >
                              <MapPin size={ 12} className="mt-0.5 shrink-0 text-gold/60" />
                              { branch.address }
                              </p>
                              < a href = {`tel:${branch.phone.replace(/\s/g, "")}`} className="text-cream/40 text-xs flex items-center gap-1.5 mt-1 hover:text-gold transition-colors" >
                                <Phone size={ 12 } className="text-gold/60" />
                                  { branch.phone }
                                  </a>
                                  </div>
              ))
}
</div>
  </div>
  < div >
  <h3 className="font-display text-lg text-gold tracking-wide mb-6" > Opening Hours </h3>
    < div className="space-y-3 mb-8" >
      <div className="flex items-center gap-2 text-cream/50 text-sm" >
        <Clock size={ 14 } className="text-gold/60" />
          <span>Mon - Sat: 10:00 AM - 9:00 PM </span>
            </div>
            < div className="flex items-center gap-2 text-cream/50 text-sm" >
              <Clock size={ 14 } className="text-gold/60" />
                <span>Sunday: 12:00 PM - 8:00 PM </span>
                  </div>
                  </div>
                  < a href = "#booking" className="inline-flex items-center gap-2 bg-gold text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gold-light hover:text-charcoal transition-all duration-300 hover:scale-105" >
                    Book Now
                      < ArrowRight size = { 16} />
                        </a>
                        </div>
                        </div>
                        </div>
                        < div className="border-t border-cream/10" >
                          <div className="mx-auto max-w-7xl px-6 py-5 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4" >
                            <p className="text-cream/30 text-xs" >Â© 2026 Developed by Daniyal Ahmed.All rights reserved.</p>
                              < div className="flex items-center gap-4" >
                                <a href="https://www.instagram.com/flourishsalon" target="_blank" rel="noopener noreferrer" className="text-cream/30 hover:text-gold text-xs transition-colors" > Instagram </a>
                                  < span className="text-cream/20" >| </span>
                                    < a href = "https://www.facebook.com/flourishsalon" target="_blank" rel="noopener noreferrer" className="text-cream/30 hover:text-gold text-xs transition-colors" > Facebook </a>
                                      </div>
                                      </div>
                                      </div>
                                      </footer>
  );
}


