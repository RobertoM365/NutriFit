export const bookingServices = [
  {
    id: 'manual-therapy',
    title: 'Manual Therapy',
    duration: '60 MIN',
    price: 120,
    description:
      'Advanced hands-on techniques to reduce pain and improve mobility in joints and soft tissues.',
    photoClass: 'photo-a',
  },
  {
    id: 'sports-recovery',
    title: 'Sports Recovery',
    duration: '45 MIN',
    price: 95,
    description:
      'Specialized protocols for athletes aiming to return to peak performance after injury or surgery.',
    photoClass: 'photo-b',
  },
  {
    id: 'post-op-rehab',
    title: 'Post-Op Rehab',
    duration: '90 MIN',
    price: 180,
    description:
      'Comprehensive care pathway designed to accelerate recovery following orthopedic surgical procedures.',
    photoClass: 'photo-c',
  },
]

export const bookingTherapists = [
  {
    id: 'no-preference',
    name: 'No Preference',
    description: "We'll assign the first available expert for your selected time.",
  },
  {
    id: 'marcus-chen',
    name: 'Dr. Marcus Chen',
    badge: 'SENIOR DPT',
    rating: 4.9,
    reviews: 120,
    specialty: 'Sports Expert',
    photoClass: 'photo-a',
  },
  {
    id: 'elena-rodriguez',
    name: 'Dr. Elena Rodriguez',
    badge: 'ORTHOPEDIC SPECIALIST',
    rating: 5.0,
    reviews: 88,
    specialty: 'Post-Op Specialist',
    photoClass: 'photo-c',
  },
  {
    id: 'james-wilson',
    name: 'James Wilson, PT',
    badge: 'MANUAL THERAPIST',
    rating: 4.8,
    reviews: 210,
    specialty: 'Mobility Specialist',
    photoClass: 'photo-f',
  },
]

export const timeSlots = {
  morning: ['08:30 AM', '09:15 AM', '10:00 AM', '11:00 AM'],
  afternoon: ['01:30 PM', '02:15 PM', '03:45 PM'],
  evening: ['05:00 PM', '06:30 PM'],
}

// Horarios ya reservados (deshabilitados) solo para dar realismo a la demo
export const unavailableSlots = ['10:00 AM']

export const clinicSurcharge = 10

export const clinicInfo = {
  name: 'Precision Medical Center, Suite 402',
  address: '122 High-End Medical Way, Beverly Hills, CA',
}

export const prepChecklist = [
  'Arrive 15 minutes early for intake forms.',
  'Wear loose-fitting, comfortable athletic clothing.',
  'Bring any recent X-rays or MRI reports if available.',
]
