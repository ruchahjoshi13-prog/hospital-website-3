import { Department, Doctor, Testimonial } from './types';

export const DEPARTMENTS: Department[] = [
  {
    id: 'cardiology',
    name: 'Cardiology',
    iconName: 'Heart',
    description: 'Advanced cardiovascular care specializing in heart failure treatment, interventional medicine, and comprehensive cardiac rehabilitation.',
    subSpecialties: ['Angioplasty & Stenting', 'Echocardiography (ECG/2D)', 'Coronary Artery Bypass Graft (CABG)', 'Heart Failure Management'],
    workingHours: '09:00 AM - 06:00 PM',
    extension: 'Ext. 101'
  },
  {
    id: 'neurology',
    name: 'Neurology',
    iconName: 'Brain',
    description: 'Expert diagnostic and therapeutic services for brain, spinal cord, and peripheral nerve disorders with state-of-the-art neuro-critical care.',
    subSpecialties: ['Stroke Management', 'Epilepsy & Seizures Care', 'Parkinson\'s & Dementia Clinic', 'Electromyography (EMG)'],
    workingHours: '09:00 AM - 05:00 PM',
    extension: 'Ext. 102'
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics',
    iconName: 'Bone',
    description: 'Dedicated bone and joint care specializing in complex joint replacements, robotic spine surgeries, and advanced sports injury rehabilitation.',
    subSpecialties: ['Total Knee & Hip Replacement', 'Arthroscopy & Sports Medicine', 'Pediatric Orthopedics', 'Spike & Spine Surgeries'],
    workingHours: '08:00 AM - 08:00 PM',
    extension: 'Ext. 103'
  },
  {
    id: 'oncology',
    name: 'Oncology',
    iconName: 'Shield',
    description: 'Comprehensive cancer care covering medical, surgical, and radiation oncology under one collaborative multidisciplinary team.',
    subSpecialties: ['Targeted Chemotherapy', 'Surgical Tumor Resection', 'Immunotherapy & Hormonal Care', 'Palliative & Supportive Oncology'],
    workingHours: '09:00 AM - 05:00 PM',
    extension: 'Ext. 104'
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics',
    iconName: 'Baby',
    description: 'Nurturing healthcare for infants, children, and adolescents. Specializing in growth monitoring, immunizations, and pediatric surgery.',
    subSpecialties: ['Advanced Newborn Intensive Care (NICU)', 'Growth & Nutrition Clinic', 'Pediatric Asthma & Allergies', 'Developmental Assessments'],
    workingHours: '08:00 AM - 06:00 PM',
    extension: 'Ext. 105'
  },
  {
    id: 'gynecology',
    name: 'Gynecology & Obstetrics',
    iconName: 'Accessibility',
    description: 'Comprehensive healthcare for every stage of a woman\'s life, from pregnancy care & delivery to laparoscopic surgeries and menopause support.',
    subSpecialties: ['High-Risk Pregnancy Care', 'Laparoscopic Gynae Surgeries', 'Infertility Counseling & IVF Clinic', 'PCOS & Menopause Care'],
    workingHours: '09:00 AM - 07:00 PM',
    extension: 'Ext. 106'
  },
  {
    id: 'dermatology',
    name: 'Dermatology',
    iconName: 'Sparkles',
    description: 'Advanced medical treatments and aesthetic procedures for a wide range of skin, hair, and nail disorders.',
    subSpecialties: ['Acne & Scar Management', 'Psoriasis & Vitiligo Clinic', 'Laser Hair Removal & Skin Resurfacing', 'Hair Loss & PRP Therapy'],
    workingHours: '10:00 AM - 06:00 PM',
    extension: 'Ext. 107'
  },
  {
    id: 'ophthalmology',
    name: 'Ophthalmology',
    iconName: 'Eye',
    description: 'Precision clinical eye care and micro-surgical options, helping patients preserve and restore vision with the latest medical machinery.',
    subSpecialties: ['Robotic Cataract Surgery', 'LASIK/Refractive Eye Surgery', 'Glaucoma Detection & Therapy', 'Retina & Diabetic Eye Care'],
    workingHours: '09:30 AM - 05:30 PM',
    extension: 'Ext. 108'
  },
  {
    id: 'ent',
    name: 'ENT (Ear, Nose & Throat)',
    iconName: 'Activity',
    description: 'Expert medical and surgical management of diverse conditions affecting ears, sinuses, throat, vocal cords, and neck structures.',
    subSpecialties: ['Sinusitis & Septoplasty', 'Micro Ear Surgery & Hearing Aids', 'Tonsillectomy & Adenoidectomy', 'Voice & Swallowing Disorders'],
    workingHours: '09:00 AM - 06:00 PM',
    extension: 'Ext. 109'
  },
  {
    id: 'gastroenterology',
    name: 'Gastroenterology',
    iconName: 'Dna',
    description: 'Specialized healthcare for digestive system ailments, liver wellness, and biliary tract and pancreatic conditions with high-end scopes.',
    subSpecialties: ['Endoscopy & Colonoscopy', 'GERD & Acidity Management', 'Fatty Liver & Hepatitis Care', 'Inflammatory Bowel Disease (IBD)'],
    workingHours: '09:00 AM - 05:00 PM',
    extension: 'Ext. 110'
  },
  {
    id: 'urology',
    name: 'Urology',
    iconName: 'Droplet',
    description: 'Modern, minimally invasive therapies for adult and pediatric urinary tracts, as well as male reproductive health.',
    subSpecialties: ['Laser Kidney Stone Removal (RIRS)', 'Prostate Hyperplasia (URSL/TURP)', 'Uro-Oncology Care', 'Incontinence Therapy'],
    workingHours: '10:00 AM - 06:00 PM',
    extension: 'Ext. 111'
  },
  {
    id: 'nephrology',
    name: 'Nephrology',
    iconName: 'Activity',
    description: 'Holistic care for chronic kidney disease, severe hypertension, automated hemodialysis, and pre- and post-transplant health tracking.',
    subSpecialties: ['24/7 Hemodialysis Unit', 'Glomerulonephritis Clinic', 'Renal Biopsy Diagnostics', 'Hypertension & Kidney Stone Prevention'],
    workingHours: '09:00 AM - 06:00 PM',
    extension: 'Ext. 112'
  },
  {
    id: 'pulmonology',
    name: 'Pulmonology & Respiratory Medicine',
    iconName: 'Wind',
    description: 'Advanced pulmonary and respiratory disease diagnostic tools and treatment paradigms, addressing lungs and sleep-related issues.',
    subSpecialties: ['Asthma, COPD & Allergy Care', 'Sleep Apnea & Sleep Studies', 'Interventional Pulmonology', 'Tuberculosis clinic'],
    workingHours: '09:00 AM - 06:00 PM',
    extension: 'Ext. 113'
  },
  {
    id: 'endocrinology',
    name: 'Endocrinology & Diabetes',
    iconName: 'Thermometer',
    description: 'Personalized programs targeting comprehensive diabetes control, endocrine gland tumors, thyroid anomalies, and obesity management.',
    subSpecialties: ['Type 1 & 2 Diabetes Management', 'Thyroid Disorder Therapeutics', 'PCOS & Hormone Regulation', 'Growth Hormone Therapy'],
    workingHours: '10:00 AM - 05:00 PM',
    extension: 'Ext. 114'
  },
  {
    id: 'psychiatry',
    name: 'Psychiatry & Mental Health',
    iconName: 'Activity',
    description: 'Empathic, evidence-based mental health counseling, specialized psychiatric consultations, and advanced cognitive behavior therapy programs.',
    subSpecialties: ['Anxiety & Depression Therapy', 'Child & Adolescent Counseling', 'Stress & Obsessive Compulsive Clinic', 'De-Addiction Support'],
    workingHours: '10:00 AM - 06:00 PM',
    extension: 'Ext. 115'
  },
  {
    id: 'emergency',
    name: 'Emergency & Trauma Care',
    iconName: 'Siren',
    description: 'Round-the-clock intensive critical unit for acute physical injuries, poisonings, respiratory blockades, and cardiovascular emergencies.',
    subSpecialties: ['24/7 Level-1 Trauma Response', 'Cardiac Emergency Lifesaving', 'Ambulance Triage Management', 'Burn & Wound Specialization'],
    workingHours: '24 Hours Open',
    extension: 'Ext. 100 / 116'
  },
  {
    id: 'radiology',
    name: 'Radiology & Imaging',
    iconName: 'Scan',
    description: 'Precise diagnostic scan interpretations via ultra-modern equipment with minimal radiation footprints and fast report generations.',
    subSpecialties: ['128-Slice High-Speed CT Scans', '3.0 Tesla Advanced MRI Scans', 'Color Doppler & 4D Ultrasound', 'Mammography & Digital X-Rays'],
    workingHours: '24 Hours Open',
    extension: 'Ext. 117'
  },
  {
    id: 'pathology',
    name: 'Pathology & Lab Services',
    iconName: 'Beaker',
    description: 'Fully automated medical pathology laboratory generating pristine, high-fidelity micro-analysis results across dynamic fields.',
    subSpecialties: ['Molecular Microbiology', 'Clinical Pathology & Biopsies', 'Advanced Medical Hematology', 'Immunology Panel Testing'],
    workingHours: '24 Hours Open',
    extension: 'Ext. 118'
  },
  {
    id: 'physiotherapy',
    name: 'Physiotherapy & Rehabilitation',
    iconName: 'Activity',
    description: 'Strategic muscle training, motion restoration clinics, and neurological recovery pathways matching your goals with supportive therapists.',
    subSpecialties: ['Post-Surgical Bone Rehab', 'Neuro-Stroke Training Clinics', 'Sports injury & Spine recovery', 'Geriatric Balance & Muscle Tone'],
    workingHours: '08:00 AM - 07:00 PM',
    extension: 'Ext. 119'
  },
  {
    id: 'dental',
    name: 'Dental & Oral Surgery',
    iconName: 'Smile',
    description: 'State-of-the-art dental care covering advanced endodontic therapy, complex facial skeletal trauma restoration, and smile enhancements.',
    subSpecialties: ['Painless Root Canal Treatments', 'Permanent Dental Implants', 'Orthodontic Braces & Aligners', 'Maxillofacial Reconstructive Surgery'],
    workingHours: '09:00 AM - 08:00 PM',
    extension: 'Ext. 120'
  }
];

export const DOCTORS: Doctor[] = [
  // 1. Cardiology
  {
    id: 'cardio1',
    name: 'Dr. Rajesh Nair',
    departmentId: 'cardiology',
    departmentName: 'Cardiology',
    qualification: 'MBBS, MD, DM (Cardiology), FRCP',
    experience: 18,
    bio: 'Renowned interventional cardiologist with over 5,000 successful angioplasty surgeries performed.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '09:00 AM - 01:00 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  },
  {
    id: 'cardio2',
    name: 'Dr. Shruti Deshmukh',
    departmentId: 'cardiology',
    departmentName: 'Cardiology',
    qualification: 'MBBS, DNB (General Medicine), DNB (Cardiology)',
    experience: 12,
    bio: 'Specialist in non-invasive cardiac imaging, heart failure management, and preventive cardiology programs.',
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '02:00 PM - 06:00 PM',
    availableDays: ['Mon', 'Wed', 'Fri', 'Sat']
  },

  // 2. Neurology
  {
    id: 'neuro1',
    name: 'Dr. Kavin Ravindra',
    departmentId: 'neurology',
    departmentName: 'Neurology',
    qualification: 'MBBS, MD (Internal Medicine), DM (Neurology)',
    experience: 15,
    bio: 'Expert in stroke intervention, epilepsy therapeutics, and complex neuromuscular headache disorders.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '10:00 AM - 02:00 PM',
    availableDays: ['Tue', 'Thu', 'Fri']
  },
  {
    id: 'neuro2',
    name: 'Dr. Sneha Pillai',
    departmentId: 'neurology',
    departmentName: 'Neurology',
    qualification: 'MBBS, DNB (Neurology), Fellowship in Stroke & Epilepsy',
    experience: 11,
    bio: 'Dedicated to neuro-critical care, multiple sclerosis diagnostics, and cognitive memory clinic programs.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '01:00 PM - 05:00 PM',
    availableDays: ['Mon', 'Wed', 'Thu', 'Sat']
  },

  // 3. Orthopedics
  {
    id: 'ortho1',
    name: 'Dr. Amit Singhania',
    departmentId: 'orthopedics',
    departmentName: 'Orthopedics',
    qualification: 'MBBS, MS (Orthopedics), MCh (Ortho), FRCS',
    experience: 20,
    bio: 'Top orthopedic surgeon specializing in robotic total knee and hip replacements and revision arthroplasty.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '09:00 AM - 01:00 PM',
    availableDays: ['Mon', 'Tue', 'Thu', 'Fri']
  },
  {
    id: 'ortho2',
    name: 'Dr. Vikram Mehra',
    departmentId: 'orthopedics',
    departmentName: 'Orthopedics',
    qualification: 'MBBS, MS (Orthopedics), Fellowship in Sports Medicine & Arthroscopy',
    experience: 13,
    bio: 'Sports medicine specialist offering advanced arthroscopic correction, ligament repairs, and joint saving procedures.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '04:00 PM - 08:00 PM',
    availableDays: ['Wed', 'Thu', 'Fri', 'Sat']
  },

  // 4. Oncology
  {
    id: 'onco1',
    name: 'Dr. Aditya Kapoor',
    departmentId: 'oncology',
    departmentName: 'Oncology',
    qualification: 'MBBS, MD (Radiotherapy), DM (Medical Oncology)',
    experience: 16,
    bio: 'Specialist in chemotherapy, targeted therapies, immunotherapy, and customized molecular cancer cure plans.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '09:00 AM - 01:00 PM',
    availableDays: ['Mon', 'Wed', 'Fri']
  },
  {
    id: 'onco2',
    name: 'Dr. Meera Swaminathan',
    departmentId: 'oncology',
    departmentName: 'Oncology',
    qualification: 'MBBS, MS (General Surgery), MCh (Surgical Oncology)',
    experience: 14,
    bio: 'Expert surgical oncologist focusing on breast-conserving surgeries, gynae-oncology, and robotic organ resections.',
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '01:00 PM - 05:00 PM',
    availableDays: ['Tue', 'Thu', 'Sat']
  },

  // 5. Pediatrics
  {
    id: 'pedia1',
    name: 'Dr. Surbhi Verma',
    departmentId: 'pediatrics',
    departmentName: 'Pediatrics',
    qualification: 'MBBS, MD (Pediatrics), Fellowship in Neonatology',
    experience: 14,
    bio: 'Compassionate pediatrician focusing on neonatology management, growth disorders, and pediatric emergency protocols.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '08:00 AM - 12:00 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  },
  {
    id: 'pedia2',
    name: 'Dr. Manoj Bajpayee',
    departmentId: 'pediatrics',
    departmentName: 'Pediatrics',
    qualification: 'MBBS, DCH (Pedatrics), DNB (Pediatrics)',
    experience: 19,
    bio: 'Senior child wellness physician offering diagnostic mastery in childhood asthma, obesity, and behavioral growth metrics.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '02:00 PM - 06:00 PM',
    availableDays: ['Mon', 'Wed', 'Fri', 'Sat']
  },

  // 6. Gynecology & Obstetrics
  {
    id: 'gyn1',
    name: 'Dr. Priya Raghavan',
    departmentId: 'gynecology',
    departmentName: 'Gynecology & Obstetrics',
    qualification: 'MBBS, MD (Obstetrics & Gynecology), DNB, FRCOG (UK)',
    experience: 17,
    bio: 'Prominent expert in high-risk pregnancy control, pre-eclampsia stabilization, and keyhole gynecological surgeries.',
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '09:00 AM - 01:00 PM',
    availableDays: ['Mon', 'Tue', 'Thu', 'Fri']
  },
  {
    id: 'gyn2',
    name: 'Dr. Neeta Ganguly',
    departmentId: 'gynecology',
    departmentName: 'Gynecology & Obstetrics',
    qualification: 'MBBS, MS (Obstetrics & Gynecology), Fellowship in Reproductive Medicine',
    experience: 11,
    bio: 'Specialist in PCOS, infertility diagnostic assessments, and modern minimal invasive vaginal hysterectomies.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '03:00 PM - 07:00 PM',
    availableDays: ['Wed', 'Thu', 'Fri', 'Sat']
  },

  // 7. Dermatology
  {
    id: 'derm1',
    name: 'Dr. Varun Malhotra',
    departmentId: 'dermatology',
    departmentName: 'Dermatology',
    qualification: 'MBBS, MD (Dermatology, Venereology & Leprosy)',
    experience: 10,
    bio: 'Experienced dermatologist with specialty training in facial scar revisions, chronic psoriasis, and anti-aging remedies.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '10:00 AM - 02:00 PM',
    availableDays: ['Mon', 'Wed', 'Fri']
  },
  {
    id: 'derm2',
    name: 'Dr. Kavita Seth',
    departmentId: 'dermatology',
    departmentName: 'Dermatology',
    qualification: 'MBBS, DDVL (Dermatology), DNB',
    experience: 9,
    bio: 'Cosmetic dermatologist addressing stubborn clinical acne, laser therapies, chemical peels, and hair restoration protocols.',
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '02:00 PM - 06:00 PM',
    availableDays: ['Tue', 'Thu', 'Sat']
  },

  // 8. Ophthalmology
  {
    id: 'vision1',
    name: 'Dr. Vivek Saxena',
    departmentId: 'ophthalmology',
    departmentName: 'Ophthalmology',
    qualification: 'MBBS, MS (Ophthalmology), Fellowship in Cornea & Refractive Surgery',
    experience: 16,
    bio: 'Corneal transplant veteran focusing on modern refractive LASIK corrections and microscopic vitreoretinal repair surgeries.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '09:30 AM - 01:30 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Fri']
  },
  {
    id: 'vision2',
    name: 'Dr. Anjali Grewal',
    departmentId: 'ophthalmology',
    departmentName: 'Ophthalmology',
    qualification: 'MBBS, DOMS, FCPS (Ophthalmology)',
    experience: 12,
    bio: 'Expert pediatric ophthalmologist correcting childhood squints, retinal issues, and automating painless laser cataract removal.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '01:30 PM - 05:30 PM',
    availableDays: ['Tue', 'Thu', 'Sat']
  },

  // 9. ENT
  {
    id: 'ent1',
    name: 'Dr. Deepak Joshi',
    departmentId: 'ent',
    departmentName: 'ENT',
    qualification: 'MBBS, MS (Otolaryngology - ENT)',
    experience: 14,
    bio: 'Ear surgeon specialized in vertigo diagnostics, functional endoscopic sinus surgeries (FESS), and auditory cochlear implants.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '09:00 AM - 01:00 PM',
    availableDays: ['Mon', 'Wed', 'Thu', 'Fri']
  },
  {
    id: 'ent2',
    name: 'Dr. Ritu Bhondle',
    departmentId: 'ent',
    departmentName: 'ENT',
    qualification: 'MBBS, DLO (ENT), DNB (Otolaryngology)',
    experience: 11,
    bio: 'Audiologist and thyroid tumor excision expert handling diagnostic vocal dysfunctions and pediatric hearing disorders.',
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '02:00 PM - 06:00 PM',
    availableDays: ['Tue', 'Thu', 'Sat']
  },

  // 10. Gastroenterology
  {
    id: 'gastro1',
    name: 'Dr. Sandeep Sengupta',
    departmentId: 'gastroenterology',
    departmentName: 'Gastroenterology',
    qualification: 'MBBS, MD (Medicine), DM (Gastroenterology)',
    experience: 17,
    bio: 'Highly requested gastroenterologist treating complex active ulcers, bile duct stones via ERCP, and digestive health.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '09:00 AM - 01:00 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Fri']
  },
  {
    id: 'gastro2',
    name: 'Dr. Rashmi Chawla',
    departmentId: 'gastroenterology',
    departmentName: 'Gastroenterology',
    qualification: 'MBBS, DNB (General Medicine), DNB (Gastroenterology)',
    experience: 12,
    bio: 'Specialist in therapeutic lower and upper bowel scoping, liver cirrhosis support, and inflammatory bowel diseases (IBD).',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '01:00 PM - 05:00 PM',
    availableDays: ['Tue', 'Thu', 'Sat']
  },

  // 11. Urology
  {
    id: 'uro1',
    name: 'Dr. Pramod Reddy',
    departmentId: 'urology',
    departmentName: 'Urology',
    qualification: 'MBBS, MS (General Surgery), MCh (Urology)',
    experience: 15,
    bio: 'Minimally invasive urology expert operating renal laser pathways for lithotripsy, strictures, and prostate hypertrophies.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '10:00 AM - 02:00 PM',
    availableDays: ['Mon', 'Wed', 'Fri']
  },
  {
    id: 'uro2',
    name: 'Dr. Nikhil Kulkarni',
    departmentId: 'urology',
    departmentName: 'Urology',
    qualification: 'MBBS, MS, DNB (Urology), Fellowship in Uro-Oncology',
    experience: 13,
    bio: 'Reconstructive urosurgeon and male health specialist with robust focus on urinary tract cancer resections.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '02:00 PM - 06:00 PM',
    availableDays: ['Tue', 'Thu', 'Sat']
  },

  // 12. Nephrology
  {
    id: 'nephro1',
    name: 'Dr. Harish Vyas',
    departmentId: 'nephrology',
    departmentName: 'Nephrology',
    qualification: 'MBBS, MD (General Medicine), DM (Nephrology)',
    experience: 18,
    bio: 'Senior nephrologist directing automated hemodialysis units, acute chronic glomerulonephritis care, and kidney transplants.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '09:00 AM - 01:00 PM',
    availableDays: ['Mon', 'Tue', 'Thu', 'Fri']
  },
  {
    id: 'nephro2',
    name: 'Dr. Shalini Shrivastava',
    departmentId: 'nephrology',
    departmentName: 'Nephrology',
    qualification: 'MBBS, DNB (Nephrology), Fellow of the Indian Society of Nephrology',
    experience: 10,
    bio: 'Clinical specialist focusing on diabetic kidney diseases, hypertension anomalies, and pediatric kidney care protocols.',
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '02:00 PM - 06:00 PM',
    availableDays: ['Mon', 'Wed', 'Fri', 'Sat']
  },

  // 13. Pulmonology
  {
    id: 'pulmo1',
    name: 'Dr. Rajiv Anand',
    departmentId: 'pulmonology',
    departmentName: 'Pulmonology',
    qualification: 'MBBS, MD (Pulmonary Medicine), FCCP (USA)',
    experience: 16,
    bio: 'Expert pulmonologist focused on chronic asthma monitoring, COPD stabilization, and diagnostic bronchoscopy procedures.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '09:00 AM - 01:00 PM',
    availableDays: ['Mon', 'Wed', 'Thu', 'Fri']
  },
  {
    id: 'pulmo2',
    name: 'Dr. Pooja Malhotra',
    departmentId: 'pulmonology',
    departmentName: 'Pulmonology',
    qualification: 'MBBS, DTCD, DNB (Respiratory Diseases)',
    experience: 11,
    bio: 'Sleep disorders therapist evaluating obstructive sleep apnea through modern sleep studies and pulmonary rehabilitation.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '02:00 PM - 06:00 PM',
    availableDays: ['Tue', 'Thu', 'Sat']
  },

  // 14. Endocrinology
  {
    id: 'endo1',
    name: 'Dr. Manish Gupta',
    departmentId: 'endocrinology',
    departmentName: 'Endocrinology & Diabetes',
    qualification: 'MBBS, MD (Medicine), DM (Endocrinology)',
    experience: 15,
    bio: 'Dedicated endocrinologist focusing on complex insulin resistance, thyroid growth treatments, and metabolic syndromes.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '10:00 AM - 01:00 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu']
  },
  {
    id: 'endo2',
    name: 'Dr. Kiran Juneja',
    departmentId: 'endocrinology',
    departmentName: 'Endocrinology & Diabetes',
    qualification: 'MBBS, DNB (Endocrinology), Member of Endocrine Society of India',
    experience: 11,
    bio: 'Pediatric endocrine investigator specializing in childhood bone deficiencies, pituitary abnormalities, and gestational diabetes.',
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '01:00 PM - 05:00 PM',
    availableDays: ['Tue', 'Thu', 'Fri', 'Sat']
  },

  // 15. Psychiatry
  {
    id: 'psych1',
    name: 'Dr. Vikramaditya Sen',
    departmentId: 'psychiatry',
    departmentName: 'Psychiatry & Mental Health',
    qualification: 'MBBS, MD (Psychiatry), DPM',
    experience: 17,
    bio: 'Compassionate care specializing in severe panic stabilization, cognitive evaluations, and clinical de-addiction routines.',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '10:00 AM - 02:00 PM',
    availableDays: ['Tue', 'Wed', 'Thu', 'Fri']
  },
  {
    id: 'psych2',
    name: 'Dr. Garima Thapar',
    departmentId: 'psychiatry',
    departmentName: 'Psychiatry & Mental Health',
    qualification: 'MBBS, DNB (Psychiatry), Certified Cognitive Behavioral Therapist',
    experience: 12,
    bio: 'Therapeutic mental health provider conducting active family counseling, adolescent crisis support, and depression clinics.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '02:00 PM - 06:00 PM',
    availableDays: ['Mon', 'Wed', 'Fri', 'Sat']
  },

  // 16. Emergency
  {
    id: 'emerg1',
    name: 'Dr. Sudheer Chaudhary',
    departmentId: 'emergency',
    departmentName: 'Emergency & Trauma Care',
    qualification: 'MBBS, FEM (Fellowship in Emergency Medicine), MEM',
    experience: 14,
    bio: 'Dynamic first-responder and trauma lead coordinating rapid triage, cardiac codes, and acute toxic exposure remedies.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '08:00 AM - 04:00 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  },
  {
    id: 'emerg2',
    name: 'Dr. Nitin Rawat',
    departmentId: 'emergency',
    departmentName: 'Emergency & Trauma Care',
    qualification: 'MBBS, DNB (Emergency Medicine)',
    experience: 10,
    bio: 'Acute care and surgical trauma specialist with over a decade of high-speed ICU resuscitation credentials.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '04:00 PM - 12:00 AM',
    availableDays: ['Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  },

  // 17. Radiology
  {
    id: 'radio1',
    name: 'Dr. Sanyogita Rathore',
    departmentId: 'radiology',
    departmentName: 'Radiology & Imaging',
    qualification: 'MBBS, MD (Radio Diagnosis), DNB',
    experience: 15,
    bio: 'Lead diagnostician in musculoskeletal 3.0T MRI scans, volumetric cardiac CT, and pre-natal anomaly detection.',
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '09:00 AM - 01:00 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  },
  {
    id: 'radio2',
    name: 'Dr. Abhishek Roy',
    departmentId: 'radiology',
    departmentName: 'Radiology & Imaging',
    qualification: 'MBBS, DMRD, DNB (Radiology)',
    experience: 12,
    bio: 'Vascular radiologist executing color-dopplers, targeted tumor imaging, and non-invasive scanning diagnostics.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '02:00 PM - 06:00 PM',
    availableDays: ['Mon', 'Wed', 'Fri', 'Sat']
  },

  // 18. Pathology
  {
    id: 'path1',
    name: 'Dr. Devendra Yadav',
    departmentId: 'pathology',
    departmentName: 'Pathology & Lab Services',
    qualification: 'MBBS, MD (Pathology), DCP',
    experience: 16,
    bio: 'Senior laboratory pathologist driving medical biochemistry divisions and conducting high-accuracy tumor biopsies.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '08:00 AM - 04:00 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  },
  {
    id: 'path2',
    name: 'Dr. Mukta Joshi',
    departmentId: 'pathology',
    departmentName: 'Pathology & Lab Services',
    qualification: 'MBBS, DNB (Pathology), Fellowship in Oncopathology',
    experience: 11,
    bio: 'Specialist in molecular microbiology, infectious panels, and clinical cell smear blood screenings.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '09:00 AM - 05:00 PM',
    availableDays: ['Tue', 'Thu', 'Fri', 'Sat']
  },

  // 19. Physiotherapy
  {
    id: 'physio1',
    name: 'Dr. Rohan Mathur (PT)',
    departmentId: 'physiotherapy',
    departmentName: 'Physiotherapy & Rehabilitation',
    qualification: 'BPT, MPT (Orthopedic Physiotherapy)',
    experience: 13,
    bio: 'Veteran therapist restoring mobility post-joint replacement surgery and leading custom sports-injury athletic recoveries.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '08:00 AM - 12:00 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']
  },
  {
    id: 'physio2',
    name: 'Dr. Pallavi Sareen (PT)',
    departmentId: 'physiotherapy',
    departmentName: 'Physiotherapy & Rehabilitation',
    qualification: 'BPT, MPT (Neuro-Physiotherapy), MIAP',
    experience: 10,
    bio: 'Advanced clinical neurological rehabilitation specialist focused on post-stroke mobility rebuild and posture care.',
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '02:00 PM - 07:00 PM',
    availableDays: ['Mon', 'Wed', 'Fri', 'Sat']
  },

  // 20. Dental
  {
    id: 'dent1',
    name: 'Dr. Sameer Alvi',
    departmentId: 'dental',
    departmentName: 'Dental & Oral Surgery',
    qualification: 'BDS, MDS (Oral & Maxillofacial Surgery)',
    experience: 15,
    bio: 'Expert jaw reconstructive surgeon specialized in surgical dental implants and correcting skeletal dental alignments.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '09:00 AM - 01:00 PM',
    availableDays: ['Mon', 'Tue', 'Thu', 'Fri']
  },
  {
    id: 'dent2',
    name: 'Dr. Tanya Oberoi',
    departmentId: 'dental',
    departmentName: 'Dental & Oral Surgery',
    qualification: 'BDS, MDS (Endodontics & Conservative Dentistry)',
    experience: 11,
    bio: 'Root canal specialist utilizing microscopic dental scanners to perform painless structural tooth restorations.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=200&h=200',
    workingHours: '03:00 PM - 08:00 PM',
    availableDays: ['Mon', 'Wed', 'Fri', 'Sat']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Aravind Swamy',
    role: 'Cardiology Patient',
    rating: 5,
    text: 'Dr. Rajesh Nair and the wonderful ICU nursing team did a phenomenal job during my emergency angioplasty. They kept me calm, performed flawlessly, and followed up regularly. City Care Hospital truly puts patients first!',
    date: '2026-05-12'
  },
  {
    id: 't2',
    name: 'Kshitija Patil',
    role: 'Maternity & Childbirth Care',
    rating: 5,
    text: 'Delivering my firstborn at City Care Hospital was an exceptional experience. Dr. Priya Raghavan is incredible, and the level of attentiveness of the maternity staff was comforting. Clean rooms and warm attitude.',
    date: '2026-04-20'
  },
  {
    id: 't3',
    name: 'Gaurav Chand',
    role: 'Orthopedics Patient',
    rating: 5,
    text: 'I underwent a robotic total knee replacement surgery under Dr. Amit Singhania and was guided through post-op therapy by Dr. Rohan. I am walking completely pain-free today. Immense gratitude to the team!',
    date: '2026-03-15'
  },
  {
    id: 't4',
    name: 'Zeenat Banu',
    role: 'Dermatology Patient',
    rating: 5,
    text: 'Highly pleased with Dr. Kavita Seth\'s guidance regarding my severe acne scars. Her laser therapy recommendations did wonders, and the pricing was clear. The booking dashboard made setting up appointments simple.',
    date: '2026-02-28'
  },
  {
    id: 't5',
    name: 'Manoj Kumar',
    role: 'Urgent Care Patient',
    rating: 5,
    text: 'Brought my father here at midnight with high breathing distress. The 24/7 emergency response was rapid Dr. Sudheer Chaudhary took charge instantly. The professionalism in our healthcare is commendable!',
    date: '2026-05-01'
  }
];
