export interface FacilityItem {
  index: string;
  title: string;
  category: 'Training' | 'Coaching' | 'Recovery';
  description: string;
  imageSrc: string;
  imageAlt: string;
}

export const FACILITIES: readonly FacilityItem[] = [
  {
    index: '01',
    title: 'Strength & Weight Training',
    category: 'Training',
    description:
      'Free weights, squat racks, plate-loaded machines, and dedicated progressive overload zones.',
    imageSrc: '/images/facility-strength.webp',
    imageAlt:
      'Illustrative strength and weight training floor with racks, barbells, and free weights in low-key lighting',
  },
  {
    index: '02',
    title: 'Cardio',
    category: 'Training',
    description:
      'Dedicated endurance conditioning floor built for stamina, heart health, and metabolic work.',
    imageSrc: '/images/facility-cardio.webp',
    imageAlt:
      'Illustrative cardio conditioning zone with treadmills and endurance equipment',
  },
  {
    index: '03',
    title: 'CrossFit & Functional Training',
    category: 'Training',
    description:
      'Open turf and functional rigs engineered for athletic movement, agility, and conditioning.',
    imageSrc: '/images/facility-crossfit.webp',
    imageAlt:
      'Illustrative CrossFit and functional training turf zone with rig and conditioning equipment',
  },
  {
    index: '04',
    title: 'Personal Training',
    category: 'Coaching',
    description:
      'Structured one-on-one coaching focused on technique, consistency, and measurable progression.',
    imageSrc: '/images/facility-personal-training.webp',
    imageAlt:
      'Illustrative one-on-one personal training session focusing on lifting technique',
  },
  {
    index: '05',
    title: 'Weight Loss Programs',
    category: 'Coaching',
    description:
      'Guided fat-loss programming combining structured training volume and sustainable daily habits.',
    imageSrc: '/images/facility-weight-loss.webp',
    imageAlt:
      'Illustrative metabolic conditioning and weight-loss training floor setup',
  },
  {
    index: '06',
    title: 'Diet & Nutrition Guidance',
    category: 'Coaching',
    description:
      'Practical, everyday nutrition frameworks tailored to your training schedule and goals.',
    imageSrc: '/images/facility-nutrition.webp',
    imageAlt:
      'Illustrative nutrition planning and dietary guidance setup',
  },
  {
    index: '07',
    title: 'Steam & Sauna',
    category: 'Recovery',
    description:
      'Dedicated post-training heat recovery to unwind, restore circulation, and reset.',
    imageSrc: '/images/facility-steam-sauna.webp',
    imageAlt:
      'Illustrative warm timber steam and sauna recovery room',
  },
] as const;
