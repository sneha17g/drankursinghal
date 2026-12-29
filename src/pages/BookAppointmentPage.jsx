import { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import PageHero from '../components/ui/PageHero';
import DoctorInfoCard from '../components/ui/DoctorInfoCard';
import { DOCTOR_INFO, TREATMENTS } from '../data/doctorData';

const TIME_SLOTS = [
  'Morning (10:00 AM – 12:30 PM)',
  'Afternoon (12:30 PM – 3:00 PM)',
  'Evening (3:00 PM – 5:30 PM)',
];

export default function BookAppointmentPage() {
  const [form, setForm] = useState({
    patientName: '',
    phone: '',
    email: '',
    treatment: 'Knee Replacement',
    date: '',
    slot: TIME_SLOTS[0],
    visitType: 'In-Person Consultation',
    notes: '',
  });
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setConfirmed(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      <PageHero
        breadcrumbs={[{ label: 'Book Appointment' }]}
        eyebrow="OPD Scheduling"
        title="Book an"
        highlight="Appointment"
        subtitle={`Request an OPD consultation with ${DOCTOR_INFO.name} at ${DOCTOR_INFO.contact.hospital}, Raipur. For urgent or same-day confirmation, call ${DOCTOR_INFO.contact.phone}.`}
        stats={[
          { value: 'Mon – Sat', label: 'OPD Schedule' },
          { value: 'Raipur', label: 'Ramkrishna CARE Hospitals' },
        ]}
      />

      <section className="py-11 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Booking Form */}
            <div className="lg:col-span-8">
              {confirmed ? (
                <div className="card-elevated rounded-3xl p-8 sm:p-12">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-50 text-teal-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="mt-6 text-2xl font-bold text-navy-900 sm:text-3xl">
                    Appointment Request Prepared
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Thank you, <strong>{form.patientName}</strong>. Below is a summary of
                    your preferred consultation details. To finalize your confirmed OPD
                    token directly with {DOCTOR_INFO.contact.hospital}, please call{' '}
                    <a
                      href={`tel:${DOCTOR_INFO.contact.phoneDial}`}
                      className="font-semibold text-teal-700 underline"
                    >
                      {DOCTOR_INFO.contact.phone}
                    </a>
                    .
                  </p>

                  <div className="mt-7 grid gap-4 rounded-2xl border border-slate-100 bg-slate-50 p-6 text-sm sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Consultation For
                      </p>
                      <p className="mt-1 font-bold text-navy-900">{form.treatment}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Visit Type
                      </p>
                      <p className="mt-1 font-bold text-navy-900">{form.visitType}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Preferred Date
                      </p>
                      <p className="mt-1 font-bold text-navy-900">
                        {form.date || 'Next Available Slot'}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Preferred Window
                      </p>
                      <p className="mt-1 font-bold text-navy-900">{form.slot}</p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap gap-4">
                    <a
                      href={`tel:${DOCTOR_INFO.contact.phoneDial}`}
                      className="btn-sheen btn-roll inline-flex items-center gap-2 rounded-full bg-teal-600 px-6 py-3 text-sm font-semibold text-white hover:bg-teal-700"
                    >
                      <Phone className="h-4 w-4" />
                      <span className="btn-roll-window">
                        <span className="btn-roll-track">
                          <span className="btn-roll-text">Call Hospital Desk</span>
                          <span className="btn-roll-text" aria-hidden="true">Call Hospital Desk</span>
                        </span>
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setConfirmed(false)}
                      className="rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-navy-900 hover:bg-slate-50 cursor-pointer"
                    >
                      Modify Details
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="card-elevated space-y-6 rounded-3xl p-7 sm:p-10"
                >
                  <div>
                    <h2 className="text-2xl font-bold text-navy-900">
                      Patient &amp; Consultation Details
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Fill in your preferred consultation window and treatment area.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                        Patient Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.patientName}
                        onChange={(e) =>
                          setForm({ ...form, patientName: e.target.value })
                        }
                        placeholder="Enter patient name"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                        Mobile Number *
                      </label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                        Treatment / Concern
                      </label>
                      <select
                        value={form.treatment}
                        onChange={(e) =>
                          setForm({ ...form, treatment: e.target.value })
                        }
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                      >
                        {TREATMENTS.map((t) => (
                          <option key={t.slug} value={t.title}>
                            {t.title}
                          </option>
                        ))}
                        <option value="General Orthopaedic Consultation">
                          General Orthopaedic Consultation
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                        Preferred Date *
                      </label>
                      <input
                        required
                        type="date"
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                        Preferred Time Window
                      </label>
                      <select
                        value={form.slot}
                        onChange={(e) => setForm({ ...form, slot: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-navy-900">
                      Visit Type
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {['In-Person Consultation', 'Second Opinion', 'Follow-Up Visit'].map(
                        (type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setForm({ ...form, visitType: type })}
                            className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                              form.visitType === type
                                ? 'bg-navy-900 text-white'
                                : 'border border-slate-200 bg-white text-slate-600 hover:border-teal-600'
                            }`}
                          >
                            {type}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-navy-900">
                      Symptoms or Brief Notes
                    </label>
                    <textarea
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="e.g., Right knee pain for 2 years, bringing standing X-rays..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-sheen btn-roll inline-flex w-full items-center justify-center gap-2 rounded-full bg-teal-600 px-8 py-4 text-[15px] font-semibold text-white shadow-[0_12px_28px_-10px_rgba(13,138,134,0.55)] hover:bg-teal-700 sm:w-auto cursor-pointer"
                  >
                    <Calendar className="h-4.5 w-4.5" />
                    <span className="btn-roll-window">
                      <span className="btn-roll-track">
                        <span className="btn-roll-text">Request Appointment Slot</span>
                        <span className="btn-roll-text" aria-hidden="true">Request Appointment Slot</span>
                      </span>
                    </span>
                  </button>
                </form>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6 lg:col-span-4">
              <DoctorInfoCard compact />

              <div className="rounded-3xl border border-slate-200/80 bg-slate-50 p-6 space-y-4 text-sm text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-teal-600" />
                  <div>
                    <p className="font-bold text-navy-900">
                      {DOCTOR_INFO.contact.hospital}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed">
                      {DOCTOR_INFO.contact.address}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4.5 w-4.5 shrink-0 text-teal-600" />
                  <div>
                    <p className="font-bold text-navy-900">
                      {DOCTOR_INFO.contact.phone}
                    </p>
                    <p className="text-xs">Direct Hospital Appointment Desk</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4.5 w-4.5 shrink-0 text-teal-600" />
                  <div>
                    <p className="font-bold text-navy-900">
                      {DOCTOR_INFO.contact.opdDays}
                    </p>
                    <p className="text-xs">{DOCTOR_INFO.contact.opdNote}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-teal-100 bg-teal-50/60 p-5 text-xs leading-relaxed text-teal-900">
                <ShieldCheck className="mb-2 h-5 w-5 text-teal-700" />
                Online requests prepare your visit summary. Please carry previous X-rays,
                MRI scans, and current medication lists to your appointment.
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
