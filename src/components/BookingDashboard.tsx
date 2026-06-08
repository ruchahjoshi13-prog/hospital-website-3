import React, { useState } from 'react';
import { Appointment } from '../types';
import * as Icons from 'lucide-react';

interface BookingDashboardProps {
  appointments: Appointment[];
  onCancel: (id: string) => void;
  onReschedule: (id: string, newDateTime: string) => void;
  onNewBookingClick: () => void;
}

export default function BookingDashboard({
  appointments,
  onCancel,
  onReschedule,
  onNewBookingClick,
}: BookingDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [reschedulingId, setReschedulingId] = useState<string | null>(null);
  const [newDate, setNewDate] = useState('');
  const [selectedSlip, setSelectedSlip] = useState<Appointment | null>(null);

  const filteredAppointments = appointments.filter((app) => {
    const matchesSearch = app.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          app.departmentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          app.doctorName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' ? true : app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleOpenReschedule = (app: Appointment) => {
    setReschedulingId(app.id);
    setNewDate(app.dateTime);
  };

  const handleSaveReschedule = () => {
    if (reschedulingId && newDate) {
      onReschedule(reschedulingId, newDate);
      setReschedulingId(null);
    }
  };

  return (
    <div id="booking-dashboard-component" className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 sm:p-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 pb-6 border-b border-slate-100">
        <div>
          <h3 className="text-2xl font-bold text-primary font-display flex items-center gap-2">
            <Icons.Calendar className="w-6 h-6 text-accent" />
            Your Booked Appointments
          </h3>
          <p className="text-slate-500 text-sm mt-1">Manage, reschedule, or generate slips for your online clinical visits.</p>
        </div>
        <button
          onClick={onNewBookingClick}
          className="self-start md:self-auto bg-accent hover:bg-accent-dark text-white font-medium py-2 px-4 rounded-xl flex items-center gap-2 transition duration-200 shadow-md cursor-pointer"
        >
          <Icons.Plus className="w-4 h-4" />
          Book New Clinic Visit
        </button>
      </div>

      {/* Control Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {/* Search */}
        <div className="relative">
          <Icons.Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search by patient, doctor, department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-accent focus:bg-white transition"
          />
        </div>

        {/* Status filter */}
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-transparent border-none text-slate-700 text-sm focus:outline-none cursor-pointer font-medium w-full"
          >
            <option value="All">All Schedules</option>
            <option value="Scheduled">Scheduled</option>
            <option value="Completed">Completed</option>
            <option value="Canceled">Canceled</option>
          </select>
        </div>
      </div>

      {/* List / Grid */}
      {filteredAppointments.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-xl border-2 border-dashed border-slate-200">
          <Icons.Inbox className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h4 className="font-semibold text-slate-700 text-lg">No appointments found</h4>
          <p className="text-slate-400 text-sm max-w-sm mx-auto mt-1">
            {searchTerm || statusFilter !== 'All' 
              ? "We couldn't find any matches for your current search criteria."
              : "You haven't scheduled any clinical appointments yet."}
          </p>
          {!searchTerm && statusFilter === 'All' && (
            <button
              onClick={onNewBookingClick}
              className="mt-4 text-accent hover:text-accent-dark font-medium underline inline-flex items-center gap-1 text-sm cursor-pointer"
            >
              Configure your first checkup now <Icons.ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-3 px-4">Patient & Contact</th>
                <th className="py-3 px-4">Department & Doctor</th>
                <th className="py-3 px-4">Scheduled Date & Time</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredAppointments.map((app) => (
                <tr key={app.id} className="hover:bg-slate-50/50 transition">
                  {/* Patient Info */}
                  <td className="py-4 px-4">
                    <div className="font-semibold text-slate-900">{app.patientName}</div>
                    <div className="text-xs text-slate-500 flex flex-col mt-0.5">
                      <span className="flex items-center gap-1"><Icons.Phone className="w-3 h-3" /> {app.phone}</span>
                      <span className="flex items-center gap-1 mt-0.5"><Icons.Mail className="w-3 h-3" /> {app.email}</span>
                    </div>
                  </td>

                  {/* Dept / Doc */}
                  <td className="py-4 px-4">
                    <span className="inline-block bg-slate-100 text-slate-800 text-xs px-2.5 py-0.5 rounded-full font-medium">
                      {app.departmentName}
                    </span>
                    <div className="text-sm font-semibold text-slate-700 mt-1 flex items-center gap-1.5">
                      <Icons.User className="w-3.5 h-3.5 text-accent" /> {app.doctorName}
                    </div>
                  </td>

                  {/* Date & Time */}
                  <td className="py-4 px-4">
                    <div className="text-sm font-medium text-slate-800 flex items-center gap-1.5">
                      <Icons.Clock className="w-4 h-4 text-slate-400" />
                      {new Date(app.dateTime).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {new Date(app.dateTime).toLocaleTimeString('en-IN', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="py-4 px-4">
                    {app.status === 'Scheduled' && (
                      <span className="inline-flex items-center gap-1 bg-green-50 text-green-700 text-xs px-2.5 py-1 rounded-full font-semibold border border-green-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                        Scheduled
                      </span>
                    )}
                    {app.status === 'Completed' && (
                      <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-xs px-2.5 py-1 rounded-full font-semibold border border-blue-100">
                        <Icons.CheckCircle className="w-3.5 h-3.5 text-blue-500" />
                        Completed
                      </span>
                    )}
                    {app.status === 'Canceled' && (
                      <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-700 text-xs px-2.5 py-1 rounded-full font-semibold border border-rose-100">
                        <Icons.X className="w-3.5 h-3.5 text-rose-500" />
                        Canceled
                      </span>
                    )}
                  </td>

                  {/* Actions column */}
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => setSelectedSlip(app)}
                        title="View Slip Slip"
                        className="p-1.5 text-slate-500 hover:text-accent hover:bg-slate-100 rounded-lg transition cursor-pointer"
                      >
                        <Icons.FileText className="w-4 h-4" />
                      </button>

                      {app.status === 'Scheduled' && (
                        <>
                          <button
                            onClick={() => handleOpenReschedule(app)}
                            title="Reschedule Appointment"
                            className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                          >
                            <Icons.CalendarDays className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onCancel(app.id)}
                            title="Cancel Appointment"
                            className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-slate-100 rounded-lg transition cursor-pointer"
                          >
                            <Icons.Trash2 className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Reschedule microform overlay modal */}
      {reschedulingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100">
            <h4 className="text-lg font-bold text-slate-800 font-display mb-4">Reschedule Clinical Appointment</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-1.5">New Date & Time</label>
                <input
                  type="datetime-local"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:border-accent text-sm"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 mt-6">
              <button
                onClick={() => setReschedulingId(null)}
                className="px-4 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg text-sm font-medium transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveReschedule}
                className="px-4 py-1.5 bg-accent hover:bg-accent-dark text-white rounded-lg text-sm font-medium transition shadow-md cursor-pointer"
              >
                Save Schedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Appointment Slip Overlay Modal */}
      {selectedSlip && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">CC</div>
                <div>
                  <h4 className="text-md font-bold text-primary font-display">City Care Hospital</h4>
                  <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Official Care Records</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedSlip(null)}
                className="p-1 bg-slate-100 hover:bg-slate-200 text-slate-400 hover:text-slate-600 rounded-full transition cursor-pointer"
              >
                <Icons.X className="w-4 h-4" />
              </button>
            </div>

            {/* Slip Core */}
            <div id="appointment-slip-print" className="py-6 space-y-4">
              <div className="bg-emerald-50 text-emerald-800 p-3 rounded-xl text-center font-bold text-sm tracking-wide border border-emerald-100 flex items-center justify-center gap-2">
                <Icons.CheckCircle className="w-5 h-5 text-emerald-600 animate-bounce" />
                Confirmed Clinical Appointment Slip
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs pt-2">
                <div>
                  <span className="text-slate-400 font-medium block uppercase tracking-wider text-[10px]">Reference Code</span>
                  <span className="font-mono text-sm font-bold text-slate-800">{selectedSlip.id}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-medium block uppercase tracking-wider text-[10px]">Booking Date</span>
                  <span className="text-slate-800">{new Date(selectedSlip.createdAt).toLocaleDateString('en-IN')}</span>
                </div>
                <div className="col-span-2 border-t border-slate-50 pt-2">
                  <span className="text-slate-400 font-medium block uppercase tracking-wider text-[10px]">Patient Fullname</span>
                  <span className="text-slate-850 font-bold text-sm">{selectedSlip.patientName}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-medium block uppercase tracking-wider text-[10px]">Primary Contact</span>
                  <span className="text-slate-800">{selectedSlip.phone}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-medium block uppercase tracking-wider text-[10px]">Email Address</span>
                  <span className="text-slate-800">{selectedSlip.email}</span>
                </div>

                <div className="col-span-2 border-t border-slate-50 pt-3">
                  <span className="text-slate-400 font-medium block uppercase tracking-wider text-[10px]">Assigned department</span>
                  <span className="text-slate-800 font-semibold text-sm">{selectedSlip.departmentName}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-400 font-medium block uppercase tracking-wider text-[10px]">Preferred health Specialist</span>
                  <span className="text-primary font-bold text-sm">{selectedSlip.doctorName}</span>
                </div>

                <div className="col-span-2 border-t border-slate-100 pt-3 bg-slate-50 p-3 rounded-xl flex items-center justify-between">
                  <div>
                    <span className="text-slate-400 font-medium block uppercase tracking-wider text-[9px]">Checkin Schedule</span>
                    <span className="text-slate-800 font-bold text-sm">
                      {new Date(selectedSlip.dateTime).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-400 font-medium block uppercase tracking-wider text-[9px]">Session Timings</span>
                    <span className="text-accent font-bold text-sm">
                      {new Date(selectedSlip.dateTime).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>

                {selectedSlip.message && (
                  <div className="col-span-2">
                    <span className="text-slate-400 font-medium block uppercase tracking-wider text-[10px]">Notes / Symptoms</span>
                    <p className="text-slate-600 bg-slate-50 p-2.5 rounded-lg border border-slate-100 italic">
                      "{selectedSlip.message}"
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-sm font-medium transition flex items-center gap-1.5 cursor-pointer"
              >
                <Icons.Printer className="w-4 h-4" /> Print Receipt
              </button>
              <button
                onClick={() => setSelectedSlip(null)}
                className="px-4 py-2 bg-primary hover:bg-primary-dark text-white rounded-xl text-sm font-medium transition shadow-md cursor-pointer"
              >
                Dismiss Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
