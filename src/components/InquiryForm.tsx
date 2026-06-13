import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, User, Calendar, CheckCircle, Clock } from 'lucide-react';
import { CarColor, RimStyle, CarModel } from '../types';

interface InquiryFormProps {
  selectedModel: CarModel;
  selectedColor: CarColor;
  selectedRim: RimStyle;
}

export default function InquiryForm({
  selectedModel,
  selectedColor,
  selectedRim,
}: InquiryFormProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    date: '',
    sessionType: 'physical-drive', // physical-drive, structural-review, remote-telemetry-demo
    newsletter: true
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate luxury API booking response
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <section id="dealer-consultation-form" className="py-24 px-6 md:px-12 bg-white rounded-3xl mt-12 border border-neutral-150">
      <div className="max-w-4xl mx-auto">
        
        {/* Headings */}
        <div className="text-center mb-12">
          <span className="text-[12px] font-mono uppercase tracking-widest text-blue-600 font-bold bg-blue-50 px-3 py-1 rounded-full">
            Inquire & Schedule
          </span>
          <h2 className="text-4xl md:text-5xl font-sans font-bold tracking-tight text-neutral-900 mt-4">
            Begin Your Personal Voyage
          </h2>
          <p className="text-neutral-500 font-sans text-sm md:text-base mt-2 max-w-xl mx-auto leading-relaxed">
            Submit your tailored layout preferences below. A certified Neo concierge member will construct your localized delivery schedule.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.form
              key="form-inquiry"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Layout summary card */}
              <div className="p-5 bg-neutral-50 rounded-2xl border border-neutral-150 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono text-neutral-500">
                <div>
                  <span className="text-[10px] uppercase text-neutral-400 block mb-0.5">SELECTED GRADE:</span>
                  <strong className="text-neutral-800 text-sm font-sans">{selectedModel.name}</strong>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-neutral-400 block mb-0.5">PAINT SPECIFICATION:</span>
                  <strong className="text-neutral-800 text-sm font-sans">{selectedColor.name}</strong>
                </div>
                <div>
                  <span className="text-[10px] uppercase text-neutral-400 block mb-0.5">ALLOY DESIGN:</span>
                  <strong className="text-neutral-800 text-sm font-sans">{selectedRim.name}</strong>
                </div>
              </div>

              {/* Personal details split */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5Packed">
                  <label htmlFor="firstName" className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-bold block">First Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
                    <input
                      id="firstName"
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="e.g., Alistair"
                      className="w-full pl-11 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none text-sm transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="lastName" className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-bold block">Last Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
                    <input
                      id="lastName"
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="e.g., Sterling"
                      className="w-full pl-11 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none text-sm transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Contact details split */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-bold block">Electronic Mail Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
                    <input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="alistair@sterlingcorp.com"
                      className="w-full pl-11 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none text-sm transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-bold block">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+44 7700 900077"
                      className="w-full pl-11 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none text-sm transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Scheduling Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label htmlFor="sessionType" className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-bold block">Consultation Format</label>
                  <select
                    id="sessionType"
                    value={formData.sessionType}
                    onChange={(e) => setFormData({ ...formData, sessionType: e.target.value })}
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none text-sm transition-all"
                  >
                    <option value="physical-drive">Physical Pilot Testing (Track / Roadway)</option>
                    <option value="structural-review">Engineering Structural Showcase</option>
                    <option value="remote-telemetry-demo">Remote Live Telemetry Broadcast</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="bookingDate" className="text-[11px] font-mono tracking-widest text-neutral-400 uppercase font-bold block">Proposed Consultation Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4" />
                    <input
                      id="bookingDate"
                      type="date"
                      required
                      value={formData.date}
                      onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      className="w-full pl-11 pr-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-none text-sm transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Newsletter option */}
              <div className="flex items-start gap-3 pt-2">
                <input
                  id="newsletter"
                  type="checkbox"
                  checked={formData.newsletter}
                  onChange={(e) => setFormData({ ...formData, newsletter: e.target.checked })}
                  className="mt-1 rounded border-neutral-300 text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                <label htmlFor="newsletter" className="text-xs text-neutral-500 leading-relaxed">
                  I give permission to receive bespoke updates regarding localized track limits, limited edition body panels, and priority reservation allocations.
                </label>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-neutral-900 text-white font-mono font-bold text-xs uppercase tracking-widest rounded-full hover:bg-neutral-800 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Clock className="w-4 h-4 animate-spin" /> ESTABLISHING PRIORITY GATEWAY...
                  </>
                ) : (
                  'TRANSMIT SPECIFICATIONS TO CONCIERGE'
                )}
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="form-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center p-8 bg-emerald-50 rounded-2xl border border-emerald-150 max-w-lg mx-auto"
            >
              <CheckCircle className="w-16 h-16 text-emerald-600 mx-auto" />
              <h3 className="text-2xl font-sans font-bold text-emerald-900 mt-4">
                Transmission Connected
              </h3>
              <p className="text-emerald-700 text-sm mt-3 leading-relaxed">
                Thank you, <strong>{formData.firstName}</strong>. Your customized configuration layout package has been encrypted and submitted directly to our primary concierge registry queue.
              </p>
              <div className="p-4 bg-white/70 rounded-xl mt-6 border border-emerald-200/50 text-left text-xs text-emerald-800 space-y-1 leading-relaxed">
                <div className="font-bold uppercase tracking-wider text-[10px] text-emerald-900 mb-1">Assigned Booking Metadata:</div>
                <div>• Grade: {selectedModel.name}</div>
                <div>• Color Hub: {selectedColor.name}</div>
                <div>• Format: {formData.sessionType === 'physical-drive' ? 'Physical Road Pilot Testing' : 'Engineering Workshop'}</div>
                <div>• Target Phase: {formData.date}</div>
              </div>
              <button
                onClick={() => {
                  setIsSuccess(false);
                  setFormData({
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                    date: '',
                    sessionType: 'physical-drive',
                    newsletter: true
                  });
                }}
                className="mt-8 px-6 py-2.5 bg-emerald-800 text-white font-mono text-xs hover:bg-emerald-950 font-bold rounded-full transition-colors uppercase tracking-widest"
              >
                Inquire Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        
      </div>
    </section>
  );
}
