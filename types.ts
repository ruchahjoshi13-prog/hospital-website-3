export interface Doctor {
  id: string;
  name: string;
  departmentId: string;
  departmentName: string;
  qualification: string;
  experience: number;
  bio: string;
  image: string;
  workingHours: string;
  availableDays: string[];
}

export interface Department {
  id: string;
  name: string;
  iconName: string; // Lucide icon identifier
  description: string;
  subSpecialties: string[];
  workingHours: string;
  extension: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  phone: string;
  email: string;
  departmentId: string;
  departmentName: string;
  doctorId: string;
  doctorName: string;
  dateTime: string;
  message: string;
  status: 'Scheduled' | 'Completed' | 'Canceled';
  createdAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  date: string;
}
