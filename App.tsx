import React, { useState, useEffect } from 'react';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { DEPARTMENTS, DOCTORS, TESTIMONIALS } from './data';
import { Appointment, Doctor } from './types';
import BookingDashboard from './components/BookingDashboard';
import DepartmentSection from './components/DepartmentSection';
import AIChatBot from './components/AIChatBot';

export default function App() {
  // Mobile Hamburger menu toggle state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Filter state for doctors grid
  const [selectedDocDept, setSelectedDocDept] = useState<string>('All');
  const [docSearchSearchTerm, setDocSearchSearchTerm] = useState<string>('');

  // Booking details form states
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [bookingDeptId, setBookingDeptId] = useState('');
  const [bookingDocId, setBookingDocId] = useState('');
  const [bookingDateTime, setBookingDateTime] = useState('');
  const [bookingMessage, setBookingMessage] = useState('');

  // Active appointments database state
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  // Last booked appointment overlay ticket details
  const [lastBookedTicket, setLastBookedTicket] = useState<Appointment | null>(null);

  // Simple feedback message state for quick contact form
  const [contactFeedback, setContactFeedback] = useState<string | null>(null);

  // Initialize and load appointments database
  useEffect(() => {
    const saved = localStorage.getItem('city_care_appointments');
    if (saved) {
      try {
        setAppointments(JSON.parse(saved));
      } catch (err) {
        console.error('Failed to parse appointments', err);
      }
    } else {
      // Pre-seed some realistic records on first load
      const seeds: Appointment[] = [
        {
          id: 'APT-9048-26',
          patientName: 'Rohan Sharma',
          phone: '+91 91122 34455',
          email: 'rohan.sharma@example.com',
          departmentId: 'cardiology',
          departmentName: 'Cardiology',
          doctorId: 'cardio1',
          doctorName: 'Dr. Rajesh Nair',
          dateTime: '2026-06-15T11:00',
          message: 'Routine chest checkup and review angiography records.',
          status: 'Scheduled',
          createdAt: new Date().toISOString()
        },
        {
          id: 'APT-1120-26',
          patientName: 'Sunita Phadke',
          phone: '+91 98822 55443',
          email: 'sunita.p@example.com',
          departmentId: 'orthopedics',
          departmentName: 'Orthopedics',
          doctorId: 'ortho1',
          doctorName: 'Dr. Amit Singhania',
          dateTime: '2026-06-18T16:30',
          message: 'Post-op knee training progress consult.',
          status: 'Scheduled',
          createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem('city_care_appointments', JSON.stringify(seeds));
      setAppointments(seeds);
    }
  }, []);

  // Save changes to localStorage
  const saveAppointmentsToStorage = (newApps: Appointment[]) => {
    setAppointments(newApps);
    localStorage.setItem('city_care_appointments', JSON.stringify(newApps));
  };

  // Pre-seed Doctor selection when user picks/changes department in booking form
  useEffect(() => {
    if (bookingDeptId) {
      const allowedDocs = DOCTORS.filter(d => d.departmentId === bookingDeptId);
      if (allowedDocs.length > 0) {
        setBookingDocId(allowedDocs[0].id);
      } else {
        setBookingDocId('');
      }
    } else {
      setBookingDocId('');
    }
  }, [bookingDeptId]);

  // Handle appointment cancellation
  const handleCancelAppointment = (id: string) => {
    const updated = appointments.map(app => {
      if (app.id === id) {
        return { ...app, status: 'Canceled' as const };
      }
      return app;
    });
    saveAppointmentsToStorage(updated);
  };

  // Handle appointment reschedule
  const handleRescheduleAppointment = (id: string, newDateTime: string) => {
    const updated = appointments.map(app => {
      if (app.id === id) {
        return { ...app, dateTime: newDateTime, status: 'Scheduled' as const };
      }
      return app;
    });
    saveAppointmentsToStorage(updated);
  };

  // Booking interaction: Quick book from Card selects both Doctor & Department and auto scrolls to form!
  const handleQuickBook = (doctor: Doctor) => {
    setBookingDeptId(doctor.departmentId);
    setBookingDocId(doctor.id);
    // Smooth scroll directly to form container
    const element = document.getElementById('appointment-booking-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Quick department card click triggers selection
  const handleSelectDepartmentForBooking = (deptId: string) => {
    setBookingDeptId(deptId);
    const element = document.getElementById('appointment-booking-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Submit main appointment booking form
  const handleFormBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!patientName || !patientPhone || !patientEmail || !bookingDeptId || !bookingDocId || !bookingDateTime) {
      alert('Please fill out all mandatory booking parameters.');
      return;
    }

    const matchedDept = DEPARTMENTS.find(d => d.id === bookingDeptId);
    const matchedDoc = DOCTORS.find(d => d.id === bookingDocId);

    const newAppointment: Appointment = {
      id: `APT-${Math.floor(1000 + Math.random() * 9000)}-26`,
      patientName,
      phone: patientPhone,
      email: patientEmail,
      departmentId: bookingDeptId,
      departmentName: matchedDept ? matchedDept.name : 'General Clinic',
      doctorId: bookingDocId,
      doctorName: matchedDoc ? matchedDoc.name : 'Clinical Specialist',
      dateTime: bookingDateTime,
      message: bookingMessage,
      status: 'Scheduled',
      createdAt: new Date().toISOString()
    };

    const updatedList = [newAppointment, ...appointments];
    saveAppointmentsToStorage(updatedList);

    // Set last ticket to display beautiful invoice modal
    setLastBookedTicket(newAppointment);

    // Reset fields
    setPatientName('');
    setPatientPhone('');
    setPatientEmail('');
    setBookingDateTime('');
    setBookingMessage('');
  };

  // Handle general inquiry contact form submission
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactFeedback('Thank you for reaching out to us. Our clinical response coordinators will reach out to you within 2-4 hours.');
    setTimeout(() => {
      setContactFeedback(null);
    }, 8000);
    // Reset contact fields
    (e.target as any).reset();
  };

  // Doctor filtering rules
  const filteredDoctors = DOCTORS.filter(doc => {
    const matchesDept = selectedDocDept === 'All' || doc.departmentId === selectedDocDept;
    const matchesSearch = doc.name.toLowerCase().includes(docSearchSearchTerm.toLowerCase()) ||
                          doc.qualification.toLowerCase().includes(docSearchSearchTerm.toLowerCase()) ||
                          doc.departmentName.toLowerCase().includes(docSearchSearchTerm.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div className="min-h-screen flex flex-col font-sans overflow-x-hidden antialiased selection:bg-accent/20 selection:text-primary">
      
      {/* 1. NAVBAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-bold text-lg shadow-md shadow-primary/20 transition-transform group-hover:scale-105">
              <Icons.Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-primary tracking-tight font-display block leading-none">City Care</span>
              <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest block mt-0.5">MultiSpecialty Hospital</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            <a href="#home" className="text-slate-600 hover:text-accent font-medium text-sm transition">Home</a>
            <a href="#about" className="text-slate-600 hover:text-accent font-medium text-sm transition">About</a>
            <a href="#departments" className="text-slate-600 hover:text-accent font-medium text-sm transition">Departments</a>
            <a href="#doctors" className="text-slate-600 hover:text-accent font-medium text-sm transition">Doctors</a>
            <a href="#services" className="text-slate-600 hover:text-accent font-medium text-sm transition">Services</a>
            <a href="#booking-dashboard" className="text-slate-600 hover:text-accent font-medium text-sm transition">My Bookings</a>
            <a href="#contact" className="text-slate-600 hover:text-accent font-medium text-sm transition">Contact</a>
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="tel:+919881880364" 
              className="text-primary font-bold text-sm hover:text-accent transition flex items-center gap-1.5"
            >
              <Icons.Phone className="w-4 h-4 text-accent animate-bounce" />
              +91 98818 80364
            </a>
            <a
              href="#appointment-booking-section"
              className="bg-primary hover:bg-primary-dark text-white font-semibold text-xs py-2.5 px-4 rounded-xl transition duration-200 hover:shadow-lg shadow-sm cursor-pointer"
            >
              Book Appointment
            </a>
          </div>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-primary hover:bg-slate-50 rounded-xl transition cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <Icons.X className="w-6 h-6" /> : <Icons.Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white/95 px-4 py-4 space-y-3 shadow-inner">
            <a href="#home" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-700 font-semibold hover:text-accent">Home</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-700 font-semibold hover:text-accent">About</a>
            <a href="#departments" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-700 font-semibold hover:text-accent">Departments</a>
            <a href="#doctors" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-700 font-semibold hover:text-accent">Doctors</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-700 font-semibold hover:text-accent">Services</a>
            <a href="#booking-dashboard" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-700 font-semibold hover:text-accent font-medium">My Bookings</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="block py-2 text-slate-700 font-semibold hover:text-accent">Contact</a>
            
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
              <a 
                href="https://wa.me/919881880364" 
                target="_blank" 
                className="w-full bg-[#25d366] hover:bg-[#20ba59] text-white py-2 px-4 rounded-xl font-bold text-center flex items-center justify-center gap-2 text-sm shadow cursor-pointer"
                referrerPolicy="no-referrer"
              >
                <Icons.MessageSquareCode className="w-4 h-4" /> WhatsApp Support
              </a>
              <a
                href="#appointment-booking-section"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full bg-primary hover:bg-primary-dark text-white py-2 px-4 rounded-xl font-bold text-center block text-sm"
              >
                Book Offline/Online visit
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section id="home" className="relative bg-gradient-to-br from-slate-55 to-[#ebf5f7] py-16 sm:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            {/* Tagline */}
            <span className="inline-flex items-center gap-1.5 bg-accent/10 border border-accent/20 text-accent font-bold text-xs uppercase tracking-widest px-3 py-1.5 rounded-full select-none">
              <span className="w-2 h-2 rounded-full bg-accent animate-ping"></span>
              24/7 World-class Health Services
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-primary leading-tight font-display">
              City Care Hospital <br />
              <span className="text-accent">Committed to Cure,</span> Care, and Health
            </h1>

            <p className="text-slate-655 text-base sm:text-lg max-w-xl leading-relaxed">
              We leverage dynamic healthcare systems and highly qualified specialist panels to provide compassionate, high-fidelity checkups and critical operations for your physical health.
            </p>

            {/* Helpline and CTAs */}
            <div className="p-4 bg-white/85 backdrop-blur-sm border border-slate-150 rounded-2xl inline-flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center border border-rose-100 flex-shrink-0 animate-pulse">
                  <Icons.Siren className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Emergency Hotline</span>
                  <a href="tel:+919881880364" className="text-lg font-bold text-rose-600 block hover:underline">
                    +91 98818 80364
                  </a>
                </div>
              </div>

              <div className="hidden sm:block h-8 w-px bg-slate-200"></div>

              <div className="text-xs text-slate-555">
                Our trauma responder ambulances are dispatched in <span className="text-rose-600 font-bold">15 minutes</span> or less. Available 24 hours.
              </div>
            </div>

            {/* CTA Action block */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#appointment-booking-section"
                className="bg-primary hover:bg-primary-dark text-white font-bold text-sm px-6 py-3.5 rounded-xl transition shadow-lg shadow-primary/20 hover:scale-101 flex items-center gap-2 cursor-pointer"
              >
                <Icons.CalendarCheck className="w-5 h-5" />
                Book Clinic Appointment
              </a>

              <a
                href="https://wa.me/919881880364"
                target="_blank"
                className="relative group bg-[#25d366] hover:bg-[#20ba59] text-white font-extrabold text-sm px-6 py-3.5 rounded-xl transition shadow-lg shadow-emerald-500/10 hover:scale-101 flex items-center gap-2 cursor-pointer"
                referrerPolicy="no-referrer"
              >
                <Icons.MessageCircle className="w-5 h-5 fill-current" />
                WhatsApp Us
                {/* Embedded Tooltip requirement */}
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-900 text-white font-medium text-[10px] py-1 px-2.5 rounded shadow-lg opacity-0 group-hover:opacity-100 transition whitespace-nowrap">
                  Chat with us on WhatsApp
                </span>
              </a>
            </div>
          </div>

          {/* Right Hero: Highlight metrics / Vector design */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="relative mx-auto max-w-sm rounded-[2.5rem] bg-gradient-to-tr from-primary to-slate-900 p-6 shadow-2xl overflow-hidden text-white flex flex-col justify-between aspect-square">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
              
              <div className="z-10 flex items-center justify-between">
                <span className="text-xs uppercase font-extrabold tracking-widest text-accent">City Care Clinic</span>
                <Icons.HeartPulse className="w-6 h-6 text-accent animate-pulse" />
              </div>

              <div className="z-10 space-y-2 mt-8">
                <span className="text-3xl font-extrabold tracking-tight">Active Duty Specialists</span>
                <p className="text-slate-350 text-xs">Our world-class panel of clinicians and surgeons are standing by 24/7 to secure your safety.</p>
              </div>

              <div className="z-10 mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-center">
                <div>
                  <span className="block text-xl font-bold text-accent font-display">20+</span>
                  <span className="text-[9px] uppercase tracking-widest text-slate-400">Main Departments</span>
                </div>
                <div>
                  <span className="block text-xl font-bold text-accent font-display">40+</span>
                  <span className="text-[9px] uppercase tracking-widest text-slate-400">On duty Doctors</span>
                </div>
              </div>
            </div>
            {/* Background absolute elements */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/25 rounded-full blur-3xl -z-10"></div>
          </div>

        </div>
      </section>

      {/* 3. ABOUT SECTION */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Description */}
            <div className="space-y-6">
              <span className="text-xs font-bold text-accent uppercase tracking-widest block">Establishing Standards</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-display tracking-tight">
                About City Care Hospital
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Established with a foundational vision to secure advanced, high-fidelity healthcare diagnostics and therapeutic interventions, City Care Hospital stands as a hallmark of clinical accuracy. Backed by state-of-the-art diagnostic machinery and managed under a collaborative team environment, we serve millions across regions.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm">
                Our critical care ICU units, level-one emergency dispatch trauma nodes, and specialized oncology institutes keep continuous focus on restoring patient health and ensuring absolute transparency in clinical operations.
              </p>

              {/* Mission & Vision cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex gap-3.5 items-start">
                  <div className="p-2 bg-accent/15 text-accent rounded-lg flex-shrink-0 mt-0.5">
                    <Icons.Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary font-display text-sm">Our Mission</h4>
                    <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">To integrate top-tier clinical medicine and compassionate hospitality at rational costs to patients.</p>
                  </div>
                </div>

                <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex gap-3.5 items-start">
                  <div className="p-2 bg-primary/15 text-primary rounded-lg flex-shrink-0 mt-0.5">
                    <Icons.Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-primary font-display text-sm">Our Vision</h4>
                    <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">To stand as the most trusted worldwide benchmark for patient-first surgical and clinical recoveries.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Metrics block */}
            <div className="bg-gradient-to-tr from-primary to-slate-900 text-white rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-2xl">
              <div className="absolute right-0 top-0 w-48 h-48 bg-accent/5 rounded-full blur-3xl -z-10"></div>
              
              <h3 className="text-xl font-bold font-display uppercase tracking-widest text-accent mb-8">Performance Achievements</h3>
              
              <div className="grid grid-cols-2 gap-x-8 gap-y-10">
                <div className="space-y-1">
                  <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-accent font-display block">25+</span>
                  <span className="text-xs uppercase font-semibold text-slate-400 tracking-wider">Years of Clinical Experience</span>
                </div>

                <div className="space-y-1">
                  <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-accent font-display block">150+</span>
                  <span className="text-xs uppercase font-semibold text-slate-400 tracking-wider">Accredited Doctors</span>
                </div>

                <div className="space-y-1">
                  <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-accent font-display block">500k+</span>
                  <span className="text-xs uppercase font-semibold text-slate-400 tracking-wider">Patients Served and Recovered</span>
                </div>

                <div className="space-y-1">
                  <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-accent font-display block">15+</span>
                  <span className="text-xs uppercase font-semibold text-slate-400 tracking-wider">National Medical Awards</span>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10 flex items-center gap-3">
                <Icons.Award className="w-8 h-8 text-accent flex-shrink-0" />
                <span className="text-xs text-slate-400">Accredited by National Accreditation Board for Hospitals (NABH) & Joint Commission International (JCI).</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. DEPARTMENTS SECTION (Contains exactly all 20 Departments) */}
      <section id="departments" className="py-20 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-accent uppercase tracking-widest block">Comprehensive Medicine</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-display tracking-tight">
              Our 20 Healthcare Departments
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Explore specialized treatment divisions. From level-1 critical emergency triage to microstructural ocular repairs, find your specialized slot.
            </p>
          </div>

          <DepartmentSection 
            departments={DEPARTMENTS} 
            onSelectDepartmentForBooking={handleSelectDepartmentForBooking} 
          />

        </div>
      </section>

      {/* 5. DOCTORS SECTION */}
      <section id="doctors" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-slate-100">
            <div className="space-y-2">
              <span className="text-xs font-bold text-accent uppercase tracking-widest block">Accredited Clinicians</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-display tracking-tight">On-Duty Doctors & Surgeons</h2>
              <p className="text-slate-500 text-sm max-w-md">Our active panel of practitioners hold premier international degrees and over a decade of operational excellence.</p>
            </div>

            {/* In-view Department Selector and Search */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              {/* Dropdown filter */}
              <select
                value={selectedDocDept}
                onChange={(e) => setSelectedDocDept(e.target.value)}
                className="bg-slate-50 border border-slate-200 text-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent cursor-pointer font-medium"
              >
                <option value="All">All Departments</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>

              {/* Text filter */}
              <div className="relative">
                <Icons.Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search Doctor..."
                  value={docSearchSearchTerm}
                  onChange={(e) => setDocSearchSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-accent w-full"
                />
              </div>
            </div>
          </div>

          {/* Grid display */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDoctors.slice(0, 16).map((doc) => (
              <div 
                key={doc.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-md hover:shadow-xl hover:border-slate-200 transition duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Photo area */}
                  <div className="relative h-48 bg-slate-100 rounded-t-2xl overflow-hidden flex items-center justify-center">
                    <img
                      src={doc.image}
                      alt={doc.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Safe fallback layout if unsplash rate limits occur
                        (e.target as any).src = 'https://images.unsplash.com/photo-1579684389782-64d84b5e9053?auto=format&fit=crop&q=80&w=200&h=200';
                      }}
                    />
                    {/* Floating Dept badge */}
                    <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-primary font-bold text-[10px] px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                      {doc.departmentName}
                    </span>
                  </div>

                  {/* Profile content */}
                  <div className="p-5 space-y-2">
                    <div className="flex items-start justify-between">
                      <h4 className="font-extrabold text-slate-900 group-hover:text-primary transition font-display text-base">
                        {doc.name}
                      </h4>
                    </div>

                    <span className="text-xs font-semibold text-accent block leading-none">
                      {doc.qualification}
                    </span>

                    <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider font-extrabold text-slate-400">
                      <Icons.History className="w-3.5 h-3.5" />
                      {doc.experience} Years Active Care
                    </span>

                    <p className="text-slate-500 text-xs line-clamp-2 leading-relaxed pt-1">
                      {doc.bio}
                    </p>
                  </div>
                </div>

                {/* Foot buttons */}
                <div className="p-5 pt-0 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleQuickBook(doc)}
                    className="bg-primary hover:bg-primary-dark text-white font-bold py-2 px-3 rounded-lg text-xs transition duration-200 shadow-sm cursor-pointer"
                  >
                    Book Slot
                  </button>

                  <a
                    href="https://wa.me/919881880364"
                    target="_blank"
                    className="relative group bg-[#25d366] hover:bg-[#20ba59] text-white font-bold py-2 px-3 rounded-lg text-xs text-center flex items-center justify-center gap-1 transition shadow-sm cursor-pointer"
                    referrerPolicy="no-referrer"
                  >
                    <Icons.MessageSquareQuote className="w-3.5 h-3.5" />
                    WhatsApp
                    {/* Tooltip */}
                    <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-slate-900 text-white text-[9px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-20">
                      Chat with us on WhatsApp
                    </span>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-150">
              <Icons.Search className="w-10 h-10 text-slate-350 mx-auto mb-3" />
              <h4 className="font-semibold text-slate-700">No Specialists found</h4>
              <p className="text-slate-400 text-sm mt-1">Try resetting your department selection filter or change your lookup words.</p>
            </div>
          )}

        </div>
      </section>

      {/* 6. SERVICES SECTION */}
      <section id="services" className="py-20 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-accent uppercase tracking-widest block">Institutional Assets</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-display tracking-tight">
              Clinical & Diagnostic Services
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              We operate continuous supporting infrastructure designed to execute immediate tests, emergency lifetransfers, and home consults.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            
            {/* ICU & Critical Care */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300">
              <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center mb-4 border border-rose-100">
                <Icons.ShieldAlert className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-primary font-display text-lg mb-2">ICU & Critical Care</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                High-end ICU ventilation systems monitored 24/7 under rapid critical-care specialists to stabilize urgent trauma cases.
              </p>
            </div>

            {/* 24/7 Emergency */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300">
              <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center mb-4 border border-rose-100">
                <Icons.Siren className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-primary font-display text-lg mb-2">24/7 Emergency Triage</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                Immediate clinical assessment and life-recovery response systems staffed by emergency practitioners, with zero delay thresholds.
              </p>
            </div>

            {/* Ambulance Services */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300">
              <div className="w-12 h-12 bg-[#25d366]/10 text-[#25d366] rounded-xl flex items-center justify-center mb-4 border border-emerald-100">
                <Icons.Ambulance className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-primary font-display text-lg mb-2">Ambulance Services</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                Robust cardiac-equipped responder vehicles carrying emergency paramedics, dispatched directly via +91 98818 80364.
              </p>
            </div>

            {/* Pharmacy */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300">
              <div className="w-12 h-12 bg-teal-50 text-accent rounded-xl flex items-center justify-center mb-4 border border-teal-100">
                <Icons.BriefcaseMedical className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-primary font-display text-lg mb-2">24 Hours Pharmacy</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                Fully-vetted pharmacy dispensaries stocking essential medicines and critical life support drugs.
              </p>
            </div>

            {/* Blood Bank */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300">
              <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-xl flex items-center justify-center mb-4 border border-rose-100">
                <Icons.Droplet className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-primary font-display text-lg mb-2">Safe Blood Bank</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                Strict FDA-compliant blood preservation and sorting rooms keeping active plasma counts ready.
              </p>
            </div>

            {/* Diagnostic Lab */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300">
              <div className="w-12 h-12 bg-teal-50 text-accent rounded-xl flex items-center justify-center mb-4 border border-teal-100">
                <Icons.Beaker className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-primary font-display text-lg mb-2">Diagnostic Labs</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                Fully-automated pathology analyzers processing complex blood tests and clinical cytology panels within hours.
              </p>
            </div>

            {/* Health Checkup Packages */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300">
              <div className="w-12 h-12 bg-primary/5 text-primary rounded-xl flex items-center justify-center mb-4 border border-primary/10">
                <Icons.FileText className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-primary font-display text-lg mb-2">Checkup Packages</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                Custom whole-body lipid analyses, thyroid screenings, cardiac assessments, and cancer scans.
              </p>
            </div>

            {/* Telemedicine */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition duration-300">
              <div className="w-12 h-12 bg-accent/5 text-accent rounded-xl flex items-center justify-center mb-4 border border-accent/20">
                <Icons.Globe className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-primary font-display text-lg mb-2">Online Consultations</h4>
              <p className="text-slate-500 text-sm leading-relaxed">
                Advanced telehealth channels connecting remote patients with active duty specialists directly.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 7. APPOINTMENT BOOKING SECTION */}
      <section id="appointment-booking-section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Form guidelines */}
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold text-accent uppercase tracking-widest block">Setting Schedules</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-display tracking-tight">
                Online Clinic Booking Portal
              </h2>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
                Fill our certified secure clinical booking form to schedule your medical consultations instantly.
              </p>

              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-slate-100 text-primary flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">1</div>
                  <div>
                    <h5 className="font-bold text-primary text-sm">Select Department & Doctor</h5>
                    <p className="text-xs text-slate-400 mt-1">Dropdown options automatically coordinate doctors matching only that selected specialty.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-slate-100 text-primary flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">2</div>
                  <div>
                    <h5 className="font-bold text-primary text-sm">Select preferred Date & Session</h5>
                    <p className="text-xs text-slate-400 mt-1">Schedule date up to 3 months in advance. Available timings correspond to direct OPD openings.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-slate-100 text-primary flex items-center justify-center font-bold text-sm shrink-0 mt-0.5">3</div>
                  <div>
                    <h5 className="font-bold text-primary text-sm">Download your Clinic Entry Slip</h5>
                    <p className="text-xs text-slate-400 mt-1">Once submitted, check our live entries dashboard, reschedule dates, or download printable slips.</p>
                  </div>
                </div>
              </div>

              {/* Call support note */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center gap-3">
                <Icons.HelpCircle className="w-6 h-6 text-accent shrink-0" />
                <span className="text-xs text-slate-500">Need immediate booking guidelines? Talk with our receptionists directly on <a href="tel:+919881880364" className="text-primary font-bold hover:underline">+91 98818 80364</a></span>
              </div>
            </div>

            {/* Form */}
            <div id="booking-form-wrapper" className="lg:col-span-7 bg-slate-50 border border-slate-150 p-6 sm:p-8 rounded-2xl shadow-xl space-y-6">
              <h3 className="text-xl font-bold font-display text-primary pb-3 border-b border-slate-200">OPD OPD Appointment Slip</h3>
              
              <form onSubmit={handleFormBookingSubmit} className="space-y-4">
                
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Patient Full Name*</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-accent text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Phone Number*</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-accent text-sm"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Email Address*</label>
                    <input
                      type="email"
                      required
                      placeholder="name@domain.com"
                      value={patientEmail}
                      onChange={(e) => setPatientEmail(e.target.value)}
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-accent text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Department */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Primary Department*</label>
                    <select
                      required
                      value={bookingDeptId}
                      onChange={(e) => {
                        setBookingDeptId(e.target.value);
                      }}
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-accent text-sm font-medium cursor-pointer"
                    >
                      <option value="">-- Choose Specialization --</option>
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept.id} value={dept.id}>
                          {dept.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Doctor selection (Automatically filtered!) */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Preferred Specialist*</label>
                    <select
                      required
                      disabled={!bookingDeptId}
                      value={bookingDocId}
                      onChange={(e) => setBookingDocId(e.target.value)}
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-accent text-sm font-medium cursor-pointer disabled:bg-slate-100 disabled:text-slate-400"
                    >
                      <option value="">-- Choose Doctor --</option>
                      {DOCTORS.filter(d => d.departmentId === bookingDeptId).map((doc) => (
                        <option key={doc.id} value={doc.id}>
                          {doc.name} ({doc.qualification})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Date/Time */}
                  <div>
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Date & Time*</label>
                    <input
                      type="datetime-local"
                      required
                      value={bookingDateTime}
                      onChange={(e) => setBookingDateTime(e.target.value)}
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-accent text-sm"
                    />
                  </div>

                  {/* Quick timings helper info */}
                  <div className="bg-white rounded-xl p-3 border border-slate-200 flex items-center gap-2">
                    <Icons.Clock className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-[11px] text-slate-500 leading-snug">
                      Timings vary by physician. Emergency critical rooms operate 24 hours. General IPD consult hours: <span className="font-semibold text-slate-700">09:00 AM - 05:00 PM</span>.
                    </span>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">Symptom notes / Medical History</label>
                  <textarea
                    rows={3}
                    placeholder="Describe any warning indicators or existing diagnoses..."
                    value={bookingMessage}
                    onChange={(e) => setBookingMessage(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-accent text-sm resize-none"
                  ></textarea>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent-dark text-white font-bold py-3 px-6 rounded-xl transition duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-sm cursor-pointer"
                >
                  <Icons.CheckSquare className="w-5 h-5" />
                  Confirm Clinical Appointment Booking
                </button>

              </form>
            </div>

          </div>

        </div>
      </section>

      {/* Booking Dashboard Section */}
      <section id="booking-dashboard" className="py-20 bg-slate-100 border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BookingDashboard 
            appointments={appointments}
            onCancel={handleCancelAppointment}
            onReschedule={handleRescheduleAppointment}
            onNewBookingClick={() => {
              const element = document.getElementById('appointment-booking-section');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
          />
        </div>
      </section>

      {/* 8. TESTIMONIALS SECTION */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-accent uppercase tracking-widest block font-sans">Patient Recovery Stories</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-display tracking-tight">
              Testimonials from Served Patients
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              Discover real feedback letters describing procedural recoveries and clinical dedication of our specialist clinicians.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div 
                key={t.id}
                className="bg-slate-50 border border-slate-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition duration-250 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(t.rating)].map((_, idx) => (
                      <Icons.Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  {/* Testimonial Core */}
                  <p className="text-slate-600 text-xs sm:text-sm italic leading-relaxed">
                    "{t.text}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-accent text-white flex items-center justify-center font-bold text-sm">
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800 text-sm leading-none">{t.name}</h5>
                    <span className="text-[10px] text-accent font-semibold block mt-1">{t.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 9. CONTACT SECTION */}
      <section id="contact" className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Quick contact info */}
            <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
              <div className="space-y-6">
                <span className="text-xs font-bold text-accent uppercase tracking-widest block">Establishing Contact</span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-primary font-display tracking-tight">Need Guidelines? Let's Connect</h2>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Our frontdesk support coordinators are online around-the-clock to manage diagnostic registrations, consult shifts, or transport logistics.
                </p>

                <div className="space-y-4 pt-2">
                  <div className="flex gap-4 items-center">
                    <div className="w-11 h-11 bg-white border border-slate-200 text-accent rounded-xl flex items-center justify-center shadow-sm shrink-0">
                      <Icons.MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Address Precincts</span>
                      <p className="text-slate-800 text-sm font-semibold">12-A General Ring Road, MedTech Junction, Mumbai 400001, India</p>
                    </div>
                  </div>

                  <div className="flex gap-4 items-center">
                    <div className="w-11 h-11 bg-white border border-slate-200 text-accent rounded-xl flex items-center justify-center shadow-sm shrink-0">
                      <Icons.PhoneCall className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Helpline Numbers</span>
                      <a href="tel:+919881880364" className="text-slate-800 text-sm font-bold hover:underline">+91 98818 80364</a>
                    </div>
                  </div>

                  <div className="flex gap-4 items-center">
                    <div className="w-11 h-11 bg-white border border-slate-200 text-accent rounded-xl flex items-center justify-center shadow-sm shrink-0">
                      <Icons.MailOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block">Clinical Mailboxes</span>
                      <a href="mailto:ruchahjoshi13@gmail.com" className="text-slate-800 text-sm font-bold hover:underline">ruchahjoshi13@gmail.com</a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified WhatsApp floating guidance card inside Contact column */}
              <div className="bg-[#25d366]/5 border border-[#25d366]/20 p-5 rounded-2xl flex items-center gap-4 mt-6">
                <div className="w-12 h-12 rounded-full bg-[#25d366] text-white flex items-center justify-center shadow-md animate-bounce shrink-0">
                  <Icons.Smartphone className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h5 className="font-bold text-slate-850 text-sm">Interactive WhatsApp Desk</h5>
                  <p className="text-xs text-slate-500">Instant response, doctors bios, package cost lists & digital schedule cancellations.</p>
                  <a 
                    href="https://wa.me/919881880364" 
                    target="_blank" 
                    className="text-xs text-emerald-600 font-bold hover:underline block pt-0.5"
                    referrerPolicy="no-referrer"
                  >
                    Send "HELLO" on WhatsApp →
                  </a>
                </div>
              </div>
            </div>

            {/* Live map & Quick form block */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl shadow-xl border border-slate-100 flex flex-col gap-6">
              
              {/* Submission contact Form */}
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <h4 className="font-bold text-slate-800 text-lg font-display">Drop a Quick Message</h4>
                
                {contactFeedback && (
                  <div className="p-3 bg-teal-50 border border-teal-150 text-accent text-xs font-semibold rounded-xl animate-fade-in">
                    {contactFeedback}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="First & Last Name"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-accent"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-accent"
                  />
                </div>

                <textarea
                  required
                  rows={4}
                  placeholder="How can we assist you today? Please lay out your requirements..."
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-accent resize-none"
                ></textarea>

                <button
                  type="submit"
                  className="bg-primary hover:bg-primary-dark text-white font-bold py-2.5 px-6 rounded-xl text-xs transition duration-200 shadow-md cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Icons.Send className="w-3.5 h-3.5" /> Submit Inquiry
                </button>
              </form>

              {/* Map Holder */}
              <div className="relative h-60 w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
                <iframe
                  title="City Care Hospital location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15091.240321285445!2d72.8225547!3d18.9953835!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce12cca0f757%3A0x6e632bcfafb354cc!2sMumbai%20Central!5e0!3m2!1sen!2sin!4v1717800000000!5m2!1sen!2sin"
                  alt="interactive google map placeholder"
                  width="100%"
                  height="100%"
                  className="absolute inset-0"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                ></iframe>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
          
          {/* Col 1 Brand */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#home" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center text-white font-bold text-md">
                <Icons.Stethoscope className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-bold text-white tracking-tight font-display block">City Care</span>
                <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-widest block">MultiSpecialty Hospital</span>
              </div>
            </a>
            <p className="text-xs text-slate-400 leading-relaxed pt-1">
              NABH & JCI accredited online clinic records and specialized therapeutic operations facility committed to securing physical recoveries.
            </p>
            {/* Social media icons Font Awesome via CDN equivalents */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-accent text-slate-350 hover:text-white flex items-center justify-center transition">
                <Icons.Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-accent text-slate-350 hover:text-white flex items-center justify-center transition">
                <Icons.Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-accent text-slate-350 hover:text-white flex items-center justify-center transition">
                <Icons.Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-accent text-slate-350 hover:text-white flex items-center justify-center transition">
                <Icons.Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2 Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-semibold text-sm font-display tracking-widest uppercase">Quick Nav</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#home" className="hover:text-accent transition">Home</a></li>
              <li><a href="#about" className="hover:text-accent transition">About</a></li>
              <li><a href="#departments" className="hover:text-accent transition">Clinical Departments</a></li>
              <li><a href="#doctors" className="hover:text-accent transition">Specialist Clinicians</a></li>
              <li><a href="#services" className="hover:text-accent transition">Diagnostic Services</a></li>
              <li><a href="#booking-dashboard" className="hover:text-accent transition">My Booking Log</a></li>
              <li><a href="#contact" className="hover:text-accent transition">Contact Precincts</a></li>
            </ul>
          </div>

          {/* Col 3 Department links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-semibold text-sm font-display tracking-widest uppercase">Specialties</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#departments" className="hover:text-accent transition">Cardiology & Vascular</a></li>
              <li><a href="#departments" className="hover:text-accent transition">Neurology & Stroke</a></li>
              <li><a href="#departments" className="hover:text-accent transition">Orthopedics & Joint</a></li>
              <li><a href="#departments" className="hover:text-accent transition">Pediatrics child weal</a></li>
              <li><a href="#departments" className="hover:text-accent transition">Gynecology maternity care</a></li>
              <li><a href="#departments" className="hover:text-accent transition">Oncology cancer cure</a></li>
              <li><a href="#departments" className="hover:text-accent transition">Emergency level-1 Trauma</a></li>
            </ul>
          </div>

          {/* Col 4 Newsletter/Guidelines */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-semibold text-sm font-display tracking-widest uppercase">Support Center</h4>
            <p className="text-xs text-slate-400 leading-normal">Our central patient helpdesk coordinates schedule shifts. Speak with us directly at:</p>
            <div className="text-xs text-slate-300 font-semibold space-y-1 bg-slate-800 p-3 rounded-xl border border-slate-700/50">
              <p className="flex items-center gap-1.5"><Icons.PhoneCall className="w-3.5 h-3.5 text-accent" /> +91 98818 80364</p>
              <p className="flex items-center gap-1.5"><Icons.MailCheck className="w-3.5 h-3.5 text-accent" /> ruchahjoshi13@gmail.com</p>
            </div>
          </div>

        </div>

        {/* License, legal and Copyright terms */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center text-xs text-slate-500">
          <p>© 2026 City Care Hospital MultiSpecialty. All Rights Reserved. Code and clinic materials are strictly educational.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-slate-350">Privacy Code</a>
            <a href="#" className="hover:text-slate-350">General Terms</a>
            <a href="#" className="hover:text-slate-350">Sitemap Map</a>
          </div>
        </div>
      </footer>

      {/* WHATSAPP CRITICAL INTEGRATIONS */}
      {/* 11. Floating WhatsApp Button bottom right with pulse animation and tooltip hover label */}
      <a
        href="https://wa.me/919881880364"
        target="_blank"
        className="fixed bottom-6 right-6 z-55 w-14 h-14 bg-[#25d366] hover:bg-[#20ba59] text-white rounded-full flex items-center justify-center shadow-xl hover:scale-105 transition-transform duration-200 animate-pulse-whatsapp group cursor-pointer"
        aria-label="Chat with us on WhatsApp"
        referrerPolicy="no-referrer"
      >
        <Icons.MessageCircleCode className="w-7 h-7 fill-current" />
        
        {/* Tooltip hover */}
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 border border-slate-800 text-white font-semibold text-xs py-1.5 px-3 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition duration-150 whitespace-nowrap select-none pointer-events-none">
          Chat with us on WhatsApp
        </span>
      </a>

      {/* View Appointment Slip Overlay Modal on Booking Success */}
      <AnimatePresence>
        {lastBookedTicket && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-accent text-white flex items-center justify-center font-bold text-md">
                    <Icons.Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-primary font-display leading-none">Booking Confirmed!</h4>
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest block mt-1">Opd Clinic Entry Ticket</span>
                  </div>
                </div>
                <button
                  onClick={() => setLastBookedTicket(null)}
                  className="p-1.5 bg-slate-50 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded-full transition cursor-pointer"
                >
                  <Icons.X className="w-4 h-4" />
                </button>
              </div>

              {/* Success content details */}
              <div className="space-y-5">
                <div className="p-4 bg-emerald-50 text-emerald-800 rounded-2xl border border-emerald-150/50 text-xs leading-relaxed space-y-1">
                  <h5 className="font-extrabold text-sm text-emerald-950 flex items-center gap-1.5">
                    <Icons.CalendarCheck className="w-4 h-4 text-emerald-600" /> Success! Your checkup slot is secured.
                  </h5>
                  <p>Your online slip has been added to our active duties schedule dashboard below. Please present the ticket reference code below during clinical registration.</p>
                </div>

                <div className="border border-slate-150 rounded-2xl p-5 space-y-4 text-xs">
                  <div className="grid grid-cols-2 gap-y-3.5 gap-x-2">
                    <div>
                      <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Receipt ID</span>
                      <p className="font-mono text-sm font-bold text-slate-800">{lastBookedTicket.id}</p>
                    </div>

                    <div>
                      <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Check-in Date</span>
                      <p className="font-semibold text-slate-800">
                        {new Date(lastBookedTicket.dateTime).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </p>
                    </div>

                    <div className="col-span-2 border-t border-slate-100 pt-3">
                      <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Patient Name</span>
                      <p className="font-extrabold text-sm text-primary">{lastBookedTicket.patientName}</p>
                    </div>

                    <div>
                      <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Selected Specialty</span>
                      <p className="font-medium text-slate-800">{lastBookedTicket.departmentName}</p>
                    </div>

                    <div>
                      <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Allocated Specialist</span>
                      <p className="font-bold text-accent">{lastBookedTicket.doctorName}</p>
                    </div>

                    <div className="col-span-2 border-t border-slate-100 pt-3 bg-slate-50 p-3 rounded-xl flex items-center justify-between">
                      <div>
                        <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Session Timings</span>
                        <p className="text-slate-800 font-bold text-sm">
                          {new Date(lastBookedTicket.dateTime).toLocaleTimeString('en-IN', {
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>

                      <div className="text-right">
                        <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Clinic Extension</span>
                        <p className="text-accent font-mono font-bold text-xs pt-0.5">
                          {DEPARTMENTS.find(d => d.id === lastBookedTicket.departmentId)?.extension || 'Ext. 100'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 mt-6 pt-4 border-t border-slate-100">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-semibold text-xs flex items-center gap-1 cursor-pointer transition"
                >
                  <Icons.Printer className="w-3.5 h-3.5" /> Print Ticket
                </button>
                <button
                  onClick={() => setLastBookedTicket(null)}
                  className="px-5 py-2 bg-primary hover:bg-primary-dark text-white rounded-xl text-bold text-xs shadow cursor-pointer transition"
                >
                  Confirm & Dismiss
                </button>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating AI Roster Clinical Chatbot */}
      <AIChatBot appointments={appointments} />

    </div>
  );
}
