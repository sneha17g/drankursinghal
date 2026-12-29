import {
  Activity,
  Bone,
  ShieldCheck,
  RefreshCcw,
  ScanLine,
  HeartPulse,
  Stethoscope,
  Scissors,
  Sparkles,
} from 'lucide-react';

import emblemLogo from '../assets/images/emblem.webp';
import heroKnee3d from '../assets/images/hero-knee-3d.webp';
import bodyMap from '../assets/images/body-map.webp';
import mctS0 from '../assets/images/mct-s0.webp';
import mctS1 from '../assets/images/mct-s1.webp';
import mctS2 from '../assets/images/mct-s2.webp';
import mctS3 from '../assets/images/mct-s3.webp';
import drPortrait from '../assets/images/dr-portrait.webp';
import drCutSuit from '../assets/images/cut-suit.webp';
import drCutScrubs from '../assets/images/cut-scrubs.webp';
import drDesk from '../assets/images/dr-desk.webp';
import drTalk from '../assets/images/dr-talk.webp';
import realTheatre from '../assets/images/theatre.webp';
import drankurOfficial from '../assets/images/drankur-official.jpg';
import ba1 from '../assets/images/ba-1.jpg';
import ba2 from '../assets/images/ba-2.jpg';
import hipReal from '../assets/images/hip-real.jpg';
import arthroscopyReal from '../assets/images/arthroscopy-real.jpg';
import traumaReal from '../assets/images/trauma-real.jpg';
import osteoarthritisReal from '../assets/images/osteoarthritis-real.jpg';
import roboticOt from '../assets/images/robotic-ot.jpg';
import kneeImplant from '../assets/images/knee-implant.jpg';
import spineCare from '../assets/images/spine-care.jpg';
import physioRehab from '../assets/images/physio-rehab.jpg';
import hospitalAtrium from '../assets/images/hospital-atrium.jpg';

export const IMAGES = {
  logo: emblemLogo,
  heroKnee3d,
  bodyMap,
  mctSprites: [mctS0, mctS1, mctS2, mctS3],
  doctorHero: drPortrait,
  doctorCutSuit: drCutSuit,
  doctorCutScrubs: drCutScrubs,
  doctorDesk: drDesk,
  doctorTalk: drTalk,
  doctorOfficial: drankurOfficial,
  realTheatre,
  ba1,
  ba2,
  hipReal,
  arthroscopyReal,
  traumaReal,
  osteoarthritisReal,
  roboticOt,
  kneeImplant,
  spineCare,
  physioRehab,
  hospitalAtrium,
};

export const DOCTOR_INFO = {
  name: 'Dr. Ankur Arun Singhal',
  shortName: 'Dr. Ankur Singhal',
  degrees: 'MBBS, MS (Orthopaedics)',
  designation: 'Orthopaedic Surgeon',
  tagline: 'Precision Joint Replacement & Orthopaedic Care',
  heroSummary:
    'Orthopaedic Surgeon specializing in knee and hip replacement, Minimum Cut technique, revision joint surgery, arthroscopy, and comprehensive musculoskeletal care at Ramkrishna CARE Hospitals, Raipur.',
  contact: {
    hospital: 'Ramkrishna CARE Hospitals',
    department: 'Department of Orthopaedics & Joint Replacement',
    address:
      'Aurobindo Enclave, NH-43, Dhamtari Road, Pachpedi Naka, Raipur, Chhattisgarh – 492001',
    phone: '+91-771-6165656',
    phoneDial: '+917716165656',
    clinicName: 'Dr. Ankur Singhal Clinic (Lalganga Business Park)',
    clinicAddress:
      'Shop No. 107, First Floor, Lalganga Business Park, Raipur, Chhattisgarh – 492001',
    clinicPhone: '+91 93025 42482',
    clinicPhoneDial: '+919302542482',
    email: 'ankursinghal86@gmail.com',
    clinicHours: 'Monday – Friday: 9:00 AM – 8:00 PM',
    opdDays: 'Monday – Saturday',
    opdNote: 'Consultations subject to surgical schedule. Please confirm slot via desk.',
    instagram: 'https://www.instagram.com/dr_ankur_singhal/?hl=en',
    instagramHandle: '@dr_ankur_singhal',
    mapEmbedUrl:
      'https://www.google.com/maps?q=Ramkrishna+CARE+Hospitals+Pachpedi+Naka+Raipur&output=embed',
  },
  surgicalStandards: [
    'Class 100 Modular Operation Theatre dedicated exclusively for Joint Replacement',
    'SPACESUIT surgical protection system used during joint surgeries in Chhattisgarh',
    'Minimal-invasive (short incision), stitchless technique with minimum blood loss',
    'Short local or regional anaesthesia designed for less post-operative pain',
    'Anika Pharmacy under one roof for orthopaedic supports & recovery essentials',
    'Reported 0% infection rate protocol on official clinic profile',
  ],
  verifiedStats: [
    {
      value: 10000,
      suffix: '+',
      label: 'Total Knee Replacements',
      detail: 'Successful joint replacement procedures performed',
    },
    {
      value: 5,
      prefix: 'Top ',
      suffix: '',
      label: 'MS Ortho Merit Rank',
      detail: 'Amongst top 5 meritorious students in Maharashtra',
    },
    {
      value: 4,
      suffix: ' Yrs',
      label: 'Shalby Hospitals Tenure',
      detail: 'Consultant Joint Replacement Surgeon, Ahmedabad',
    },
    {
      value: 3,
      suffix: '',
      label: 'International & National Fellowships',
      detail: 'London (UK), Endoklinik (Germany) & Chennai',
    },
  ],
  education: [
    {
      degree: 'MBBS',
      institution: 'Government Medical College, Aurangabad',
      location: 'Maharashtra, India • 2010',
      distinction: 'Merit Holder (2010)',
      description:
        'Completed undergraduate medical education with merit honors in 2010, building a strong foundation in clinical medicine and surgical fundamentals.',
    },
    {
      degree: 'MS (Orthopaedics)',
      institution: 'Mumbai, Maharashtra',
      location: 'Maharashtra, India • 2013',
      distinction: 'Top 5 Merit Rank (2013)',
      description:
        'Postgraduate specialization in Orthopaedics (2013), ranking amongst the Top 5 meritorious students in the MS examinations across Maharashtra.',
    },
  ],
  fellowships: [
    {
      title: 'Fellowship in Revision Joint Surgery (Hip & Knee)',
      institution: 'ENDOKLINIK',
      location: 'Hamburg, Germany',
      focus: 'Complex primary and revision hip & knee arthroplasty',
      description:
        'Selected for specialized fellowship training at Endoklinik, Hamburg—globally recognized as a premier center for complex and revision joint replacement surgery.',
    },
    {
      title: 'Fellowship in Revision Joint Surgery',
      institution: 'International Fellowship Program',
      location: 'United States',
      focus: 'Advanced revision arthroplasty & implant reconstruction',
      description:
        'Dedicated international training focused on revision joint replacement techniques, complex deformity management, and bone-preserving reconstruction.',
    },
    {
      title: 'Fellowship in Joint Replacement & Arthroscopy',
      institution: 'Specialist Orthopaedic Centre',
      location: 'London, United Kingdom',
      focus: 'Joint reconstruction and arthroscopic techniques',
      description:
        'Advanced international exposure in joint replacement surgery and minimally invasive arthroscopic procedures in London, UK.',
    },
    {
      title: 'DePuy Johnson & Johnson Fellowship in Hip Replacement',
      institution: 'Socket Science Program',
      location: 'Chennai, India',
      focus: 'Total hip arthroplasty & acetabular biomechanics',
      description:
        'Dedicated fellowship focused on precision hip replacement surgery, implant orientation, and long-term joint stability.',
    },
    {
      title: 'Fellowship in Partial Knee Replacement (Oxford Unicondylar)',
      institution: 'Certified Degree Program',
      location: 'Ahmedabad, India',
      focus: 'Ligament-sparing partial knee replacement',
      description:
        'Certified degree holder authorized to perform Oxford Unicondylar Partial Knee Replacement surgery for isolated compartment arthritis.',
    },
    {
      title: 'Spine Surgery Training',
      institution: 'Under Dr. Shekhar Bhojraj',
      location: 'Mumbai, India',
      focus: 'Spinal pathology evaluation & surgical training',
      description:
        'Early-career specialized spine surgery training under the mentorship of renowned spine surgeon Dr. Shekhar Bhojraj in Mumbai.',
    },
  ],
  experience: [
    {
      role: 'Orthopaedic Surgeon',
      hospital: 'Ramkrishna CARE Hospitals',
      location: 'Raipur, Chhattisgarh',
      period: 'Current Position',
      highlights: [
        'Specializes in primary, partial, complex, and revision knee and hip replacement surgeries.',
        'Practices the Minimum Cut muscle-splitting technique alongside comprehensive orthopaedic and trauma care.',
        'Recognized as an early pioneer exclusively focused on joint arthritis and replacement care in Chhattisgarh.',
      ],
    },
    {
      role: 'Consultant Joint Replacement Surgeon',
      hospital: 'Shalby Hospitals',
      location: 'Ahmedabad, Gujarat',
      period: '4 Years Tenure',
      highlights: [
        'Worked under the leadership of Dr. Vikram Shah and Dr. J. Pachore at one of India’s most renowned joint replacement centers.',
        'Gained high-volume clinical expertise in muscle-sparing arthroplasty protocols and rapid patient mobilization.',
      ],
    },
    {
      role: 'Orthopaedic Practice & Surgical Training',
      hospital: 'Santacruz Municipal V.N. Desai Hospital',
      location: 'Mumbai, Maharashtra',
      period: 'Early Career',
      highlights: [
        'Practiced general orthopaedics, fracture management, and trauma care in a high-volume municipal teaching hospital.',
      ],
    },
  ],
  memberships: [
    {
      short: 'MCI',
      name: 'Medical Council of India',
      description: 'Registered medical practitioner adhering to national standards of clinical ethics and surgical care.',
    },
    {
      short: 'ISHKS',
      name: 'Indian Society of Hip and Knee Surgeons',
      description: 'Member of India’s premier academic society dedicated to advancing hip and knee arthroplasty research and outcomes.',
    },
  ],
  conferences: [
    {
      title: 'CG-IOACON 2018 (Chhattisgarh Chapter of IOA)',
      role: 'Invited Speaker / Presenter',
      topic: 'Management of Osteoarthritis & Recent Advances in Total Knee Replacement (TKR)',
      location: 'Chhattisgarh, India',
    },
    {
      title: 'Orthopaedic CMEs & Arthroplasty Symposia',
      role: 'Active Faculty & Participant',
      topic: 'Evidence-based joint reconstruction, robotic alignment, and fast-track surgical recovery protocols.',
      location: 'National & Regional Forums',
    },
  ],
  whyChoose: [
    {
      title: '10,000+ Knee Replacements',
      description:
        'Extensive verified surgical volume focused on precision alignment, durable implants, and consistent long-term mobility.',
      icon: ShieldCheck,
    },
    {
      title: 'Minimum Cut Technique',
      description:
        'Muscle-splitting, minimal-invasive approach designed for smaller incisions, reduced blood loss, fewer stitches, and early walking.',
      icon: Scissors,
    },
    {
      title: 'Global Fellowship Training',
      description:
        'Specialized international training at ENDOKLINIK (Hamburg, Germany), London (UK), and DePuy Socket Science (Chennai).',
      icon: Sparkles,
    },
    {
      title: 'Evidence-Based Orthopaedic Care',
      description:
        'Combining merit-ranked clinical training, precise surgical planning, and individualized rehabilitation for durable joint mobility.',
      icon: ScanLine,
    },
  ],
};

export const TREATMENTS = [
  {
    slug: 'knee-replacement',
    title: 'Knee Replacement',
    category: 'Arthroplasty',
    icon: Bone,
    image: kneeImplant,
    shortDescription:
      'Total and Oxford Unicondylar (Partial) Knee Replacement utilizing robotic precision and tissue-sparing surgical protocols.',
    intro:
      'Knee replacement surgery replaces damaged cartilage and bone inside the knee joint with precision-engineered implants. Dr. Ankur Singhal specializes in both Total Knee Replacement (TKR) and certified Oxford Unicondylar (Partial) Knee Replacement, tailored strictly to the pattern and stage of arthritis.',
    symptoms: [
      'Persistent knee pain while walking, climbing stairs, or rising from a chair',
      'Stiffness in the morning or after prolonged sitting',
      'Visible bowing or knock-knee deformity of the leg',
      'Pain that interrupts sleep or no longer responds to medication and physiotherapy',
      'Grinding or clicking sensation inside the knee joint',
    ],
    overview:
      'Following detailed standing X-rays and clinical evaluation, the optimal procedure—partial or total replacement—is planned. Using robotic-assisted alignment and muscle-sparing techniques, joint balance is carefully restored to support a natural feel and durable implant performance.',
    benefits: [
      'Reliable relief from chronic arthritis pain',
      'Correction of progressive bow-leg or knock-knee deformity',
      'High-precision alignment with robotic assistance',
      'Oxford partial option available when only one compartment is worn',
      'Structured early mobilization and physiotherapy pathway',
    ],
    recoverySteps: [
      'Comprehensive pre-operative medical & joint alignment assessment',
      'Precision surgery under regional or tailored anesthesia',
      'Guided standing & gentle walking within early recovery window',
      'Targeted outpatient physiotherapy to regain strength and range of motion',
    ],
  },
  {
    slug: 'hip-replacement',
    title: 'Hip Replacement',
    category: 'Arthroplasty',
    icon: Activity,
    image: hipReal,
    shortDescription:
      'Advanced Total Hip Arthroplasty backed by DePuy Johnson & Johnson Socket Science fellowship training for smooth, stable motion.',
    intro:
      'Hip replacement replaces the worn ball-and-socket components of the hip joint with smooth prosthetic surfaces. Drawing on his DePuy Johnson & Johnson Fellowship in Hip Replacement Surgery (Socket Science, Chennai) and ENDOKLINIK exposure, Dr. Singhal focuses on accurate implant orientation and biomechanical stability.',
    symptoms: [
      'Deep groin, thigh, or buttock pain aggravated by standing or walking',
      'Difficulty putting on shoes, socks, or getting into a car',
      'Progressive limping or shortening of the affected leg',
      'Severe stiffness limiting everyday bending and rotation',
      'Advanced osteoarthritis, avascular necrosis (AVN), or post-traumatic hip damage',
    ],
    overview:
      'Pre-operative digital templating helps determine the ideal implant size, offset, and leg-length restoration. Modern bearing surfaces are selected according to patient age, bone quality, and activity expectations.',
    benefits: [
      'Significant reduction or elimination of deep hip and groin pain',
      'Restoration of balanced gait and improved leg length equality',
      'Enhanced joint stability with fellowship-guided socket placement',
      'Improved independence in walking, sitting, and daily activities',
      'Durable modern ceramic and titanium-alloy implant options',
    ],
    recoverySteps: [
      'Diagnostic hip imaging and bone-quality evaluation',
      'Customized implant templating and anesthesia planning',
      'Early physiotherapy focusing on safe transfers and gait balance',
      'Gradual return to low-impact active living with follow-up checks',
    ],
  },
  {
    slug: 'joint-replacement',
    title: 'Joint Replacement',
    category: 'Arthroplasty',
    icon: ShieldCheck,
    image: hospitalAtrium,
    shortDescription:
      'Comprehensive primary and complex arthroplasty care focused exclusively on restoring comfort, alignment, and independent mobility.',
    intro:
      'Joint replacement (arthroplasty) encompasses a specialized spectrum of procedures designed to relieve debilitating joint degeneration. As Head of Arthroplasty at Ramkrishna CARE Hospitals, Dr. Singhal provides end-to-end evaluation, surgical planning, and recovery coordination.',
    symptoms: [
      'Chronic joint stiffness restricting routine movement',
      'Swelling, warmth, or recurrent inflammation around a major joint',
      'Reduced walking distance and increasing reliance on walking aids',
      'Severe radiographic joint-space narrowing or bone-on-bone contact',
      'Poor quality of life despite conservative pain management',
    ],
    overview:
      'Not every painful joint requires immediate surgery. Every consultation begins with non-surgical options—activity modification, targeted exercises, and medications—moving to replacement only when imaging and symptoms clearly indicate long-term benefit.',
    benefits: [
      'Evidence-based decision making tailored to individual goals',
      'Dedicated arthroplasty OT protocols focused on infection control',
      'Multidisciplinary team including anesthetists and physiotherapists',
      'Consistent long-term follow-up and implant surveillance',
      'Clear patient counseling before, during, and after hospitalization',
    ],
    recoverySteps: [
      'Detailed history, physical exam, and standing radiographs',
      'Shared decision-making on conservative vs. surgical care',
      'Streamlined inpatient care with pain-control protocols',
      'Milestone-driven rehabilitation plan for confident home recovery',
    ],
  },
  {
    slug: 'revision-joint-surgery',
    title: 'Revision Joint Surgery',
    category: 'Complex Care',
    icon: RefreshCcw,
    image: kneeImplant,
    shortDescription:
      'Complex re-do hip and knee replacement surgery informed by specialized fellowship training at ENDOKLINIK, Hamburg, Germany.',
    intro:
      'Revision joint surgery replaces or reconstructs a previously implanted artificial joint that has worn out, loosened, become unstable, or developed infection. Because revision procedures involve bone loss and scarred tissue, specialized fellowship training is critical.',
    symptoms: [
      'New or worsening pain in a previously replaced knee or hip',
      'Sensation of instability, buckling, or repeated joint dislocation',
      'Unexplained swelling, redness, warmth, or fever near the implant',
      'Progressive stiffness or noticeable change in limb alignment',
      'Loosening or wear identified on routine follow-up X-rays',
    ],
    overview:
      'Dr. Ankur Singhal was selected for fellowship training at ENDOKLINIK in Hamburg, Germany—globally renowned for complex and revision joint replacement. Each revision case undergoes thorough infection screening, CT/bone-stock assessment, and modular reconstruction planning.',
    benefits: [
      'Targeted evaluation of implant loosening, instability, or infection',
      'Specialized bone-preserving reconstruction strategies',
      'International Endoklinik-informed revision surgical principles',
      'Restoration of stability, alignment, and functional mobility',
      'Close post-operative monitoring and tailored rehabilitation',
    ],
    recoverySteps: [
      'Thorough diagnostic workup (blood markers, X-rays, scans as needed)',
      'Individualized reconstruction strategy with specialized revision implants',
      'Protected weight-bearing protocol guided by bone stability',
      'Extended physiotherapy to rebuild muscular support safely',
    ],
  },
  {
    slug: 'arthroscopy',
    title: 'Arthroscopy',
    category: 'Sports & Keyhole',
    icon: ScanLine,
    image: arthroscopyReal,
    shortDescription:
      'Keyhole camera-guided diagnosis and repair for ligament tears, meniscus injuries, and intra-articular joint disorders.',
    intro:
      'Arthroscopy is a minimally invasive procedure performed through tiny keyhole incisions using a high-definition fiber-optic camera and specialized micro-instruments. It enables precise diagnosis and treatment of internal joint problems without large open cuts.',
    symptoms: [
      'Sharp knee pain accompanied by locking, catching, or clicking',
      'Feeling that the joint gives way during turning or stairs',
      'Swelling after a sports twist, fall, or sudden movement',
      'Persistent stiffness or localized tenderness along the joint line',
      'Confirmed meniscus tear or ligament injury on MRI',
    ],
    overview:
      'Backed by fellowship training in Joint Replacement and Arthroscopy in London, UK, Dr. Singhal uses arthroscopic techniques to preserve healthy joint structures, repair torn cartilage or ligaments, and help active individuals return safely to movement.',
    benefits: [
      'Very small keyhole incisions with minimal scarring',
      'Reduced tissue trauma compared to traditional open surgery',
      'High-definition magnified visualization inside the joint',
      'Faster comfort recovery and shorter hospital stay in suitable cases',
      'Targeted preservation of healthy cartilage and meniscus tissue',
    ],
    recoverySteps: [
      'Clinical stability tests and MRI review to confirm injury pattern',
      'Minimally invasive keyhole repair or debridement',
      'Early swelling control and guided gentle range-of-motion exercises',
      'Progressive strength training tailored to activity goals',
    ],
  },
  {
    slug: 'osteoarthritis-management',
    title: 'Osteoarthritis Management',
    category: 'Joint Preservation',
    icon: HeartPulse,
    image: osteoarthritisReal,
    shortDescription:
      'Structured non-surgical and stage-wise treatment plans to protect cartilage, reduce pain, and delay or plan surgery wisely.',
    intro:
      'Osteoarthritis is a progressive wear-and-tear condition affecting the protective cartilage of joints—most commonly the knees and hips. Early diagnosis and stage-specific management can significantly improve daily comfort and preserve mobility.',
    symptoms: [
      'Gradual aching in the knee or hip that worsens with activity',
      'Brief morning stiffness lasting under 30 minutes',
      'Difficulty squatting, kneeling, or walking long distances',
      'Mild joint swelling after extended standing or stairs',
      'Crepitus (crackling or grinding sensation) during bending',
    ],
    overview:
      'Presenting on osteoarthritis management at CG-IOACON 2018, Dr. Singhal advocates a stepped care philosophy: combining weight optimization, targeted quadriceps strengthening, lifestyle guidance, medications, and—when truly necessary—timely joint replacement.',
    benefits: [
      'Clear staging of arthritis using clinical exam and standing X-rays',
      'Focus on conservative joint preservation in early and moderate stages',
      'Individualized physiotherapy and muscle-strengthening guidance',
      'Objective counseling on when injections or surgery are appropriate',
      'Better long-term joint health and informed patient expectations',
    ],
    recoverySteps: [
      'Baseline clinical assessment and arthritis grading',
      'Personalized exercise, weight, and activity modification plan',
      'Regular symptom monitoring to track response to conservative care',
      'Timely transition to surgical options only if daily life is restricted',
    ],
  },
  {
    slug: 'trauma-surgery',
    title: 'Trauma Surgery',
    category: 'Fracture Care',
    icon: Stethoscope,
    image: traumaReal,
    shortDescription:
      'Modern fracture fixation and acute orthopaedic injury care aimed at anatomical alignment and early functional recovery.',
    intro:
      'Orthopaedic trauma involves fractures, dislocations, and soft-tissue injuries resulting from falls, accidents, or high-impact events. Prompt, accurate stabilization is essential to protect blood supply, restore limb alignment, and prevent long-term stiffness.',
    symptoms: [
      'Severe pain, swelling, or bruising immediately after a fall or injury',
      'Inability to bear weight or move the injured limb',
      'Visible deformity or abnormal angle of a bone or joint',
      'Numbness, tingling, or coldness below the injury site',
      'Suspected hip, femur, knee, ankle, or upper-limb fracture',
    ],
    overview:
      'Drawing on extensive municipal hospital trauma experience in Mumbai and tertiary hospital surgical infrastructure at Ramkrishna CARE Hospitals, Dr. Singhal manages complex peri-articular and long-bone fractures with evidence-based fixation techniques.',
    benefits: [
      'Accurate anatomical realignment to support healthy bone healing',
      'Stable modern fixation designed to allow earlier gentle movement',
      'Careful attention to joint-surface fractures to reduce future arthritis risk',
      'Coordinated hospital trauma support and diagnostic imaging',
      'Guided rehabilitation to restore strength and confidence',
    ],
    recoverySteps: [
      'Rapid clinical evaluation, stabilization, and targeted imaging',
      'Selection of non-operative casting or precise surgical fixation',
      'Pain control, wound care, and safe mobility instructions',
      'Progressive physiotherapy once radiographic healing advances',
    ],
  },
  {
    slug: 'spine-surgery',
    title: 'Spine Surgery',
    category: 'Spine Care',
    icon: Activity,
    image: spineCare,
    shortDescription:
      'Focused evaluation and spine care supported by foundational training under renowned spine surgeon Dr. Shekhar Bhojraj, Mumbai.',
    intro:
      'Spinal conditions such as disc herniation, spinal stenosis, or degenerative back pain can significantly affect mobility and nerve function. Because hip, knee, and spine symptoms often overlap, accurate differential diagnosis is essential.',
    symptoms: [
      'Chronic lower back or neck pain radiating into the leg or arm',
      'Tingling, numbness, or pins-and-needles sensation in extremities',
      'Weakness in lifting the foot or gripping objects',
      'Pain that worsens with standing/walking and eases with sitting forward',
      'Persistent stiffness interfering with sleep or routine posture',
    ],
    overview:
      'Trained early in his career under world-renowned spine surgeon Dr. Shekhar Bhojraj in Mumbai, Dr. Singhal evaluates spinal disorders thoughtfully—prioritizing posture care, targeted physiotherapy, and conservative measures alongside surgical consultation when indicated.',
    benefits: [
      'Accurate distinction between spine-referred pain and hip/knee arthritis',
      'Conservative-first management for uncomplicated mechanical back pain',
      'Structured nerve-symptom monitoring and red-flag evaluation',
      'Focus on long-term posture, core strength, and spinal hygiene',
      'Thoughtful, transparent surgical counseling when nerve compression persists',
    ],
    recoverySteps: [
      'Detailed neurological and musculoskeletal examination',
      'Targeted MRI/X-ray correlation with actual clinical symptoms',
      'Individualized rehabilitation, ergonomics, and pain-relief protocol',
      'Follow-up evaluation to ensure safe, sustained functional progress',
    ],
  },
  {
    slug: 'minimum-cut-technique',
    title: 'Minimum Cut Technique',
    category: 'Signature Approach',
    icon: Scissors,
    image: drCutScrubs,
    shortDescription:
      'Minimal-invasive muscle-splitting joint replacement technique designed for minimal blood loss, fewer stitches, and early walking.',
    intro:
      'The Minimum Cut (minimal-invasive muscle-splitting) technique is a refined surgical approach used by Dr. Ankur Singhal in joint replacement. Rather than cutting across major thigh muscles, the joint is accessed through a smaller, tissue-respecting window.',
    symptoms: [
      'Patients seeking joint replacement with reduced soft-tissue disruption',
      'Concerns about post-operative pain, blood loss, and surgical scar size',
      'Desire for a structured early-mobilization recovery pathway',
      'Severe knee arthritis suitable for minimal-invasive replacement evaluation',
      'Older adults who benefit from muscle-preserving surgical techniques',
    ],
    overview:
      'By preserving key stabilizing muscles around the joint while maintaining uncompromised visualization and accurate implant alignment, the Minimum Cut technique supports smoother early recovery and greater confidence during first steps after surgery.',
    benefits: [
      'Smaller surgical incision with muscle-splitting preservation',
      'Designed for minimal intra-operative blood loss',
      'Fewer stitches and neat cosmetic wound closure',
      'Supports earlier pain-controlled standing and walking after surgery',
      'Combines minimal invasiveness with durable implant alignment',
    ],
    recoverySteps: [
      'Pre-operative candidacy evaluation based on anatomy and joint deformity',
      'Muscle-splitting surgical approach with precision implant placement',
      'Early supervised mobilization to activate preserved muscle strength',
      'Focused home exercise guidance for smooth return to daily independence',
    ],
  },
];

export const TESTIMONIALS = [
  {
    name: 'Rajeshwari Devi',
    initials: 'RD',
    procedure: 'Bilateral Knee Replacement',
    location: 'Raipur, Chhattisgarh',
    quote:
      'After years of struggling with severe knee pain and bowing, I hesitated about surgery. Dr. Ankur Singhal explained every step calmly and clearly. With the Minimum Cut approach and physiotherapy, I was able to walk comfortably again without constant pain.',
  },
  {
    name: 'Suresh Chandra Verma',
    initials: 'SV',
    procedure: 'Total Hip Replacement',
    location: 'Bhilai, Chhattisgarh',
    quote:
      'I could barely walk to the gate because of deep hip stiffness. Dr. Singhal’s thorough evaluation and calm confidence reassured our entire family. Today I walk independently every morning and have my daily routine back.',
  },
  {
    name: 'Kamla Bai Agrawal',
    initials: 'KA',
    procedure: 'Oxford Partial Knee Replacement',
    location: 'Bilaspur, Chhattisgarh',
    quote:
      'I was surprised to learn I only needed a partial knee replacement rather than replacing the whole joint. That honest advice and precise surgery made my recovery far smoother than I had imagined.',
  },
  {
    name: 'Mahendra Pratap Singh',
    initials: 'MS',
    procedure: 'Revision Knee Surgery',
    location: 'Raipur, Chhattisgarh',
    quote:
      'After facing instability with an older implant performed elsewhere, we sought Dr. Singhal for his Endoklinik revision training. His diagnostic care, clear plan, and follow-up gave me renewed stability and peace of mind.',
  },
  {
    name: 'Anita Sharma',
    initials: 'AS',
    procedure: 'Osteoarthritis Management',
    location: 'Durg, Chhattisgarh',
    quote:
      'What I appreciated most was that he did not rush me into surgery. He laid out a structured strengthening and lifestyle plan first, and monitored my progress carefully. Truly ethical orthopaedic care.',
  },
  {
    name: 'Vinod Kumar Sahu',
    initials: 'VS',
    procedure: 'Arthroscopy & Sports Care',
    location: 'Raipur, Chhattisgarh',
    quote:
      'My knee kept locking after a twisting injury. The keyhole arthroscopy diagnosis and treatment went smoothly, and the team guided me through every week of rehabilitation until I regained confidence.',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 1,
    title: 'Dr. Ankur Singhal — Orthopaedic Surgeon',
    category: 'Consultation',
    caption: 'Dedicated to individualized joint evaluation and evidence-based orthopaedic care at Ramkrishna CARE Hospitals.',
    image: drPortrait,
    fit: 'cover',
    position: 'object-[50%_18%]',
  },
  {
    id: 2,
    title: 'Operating Theatre — Joint Arthroplasty',
    category: 'Surgical Infrastructure',
    caption: 'Precision joint replacement surgery performed in dedicated laminar-flow orthopaedic operating theaters.',
    image: realTheatre,
    fit: 'cover',
    position: 'object-[50%_25%]',
  },
  {
    id: 3,
    title: 'Patient Consultation Desk',
    category: 'Consultation',
    caption: 'Thorough clinical evaluation, X-ray review, and clear conservative-versus-surgical counseling.',
    image: drDesk,
    fit: 'cover',
    position: 'object-top',
  },
  {
    id: 4,
    title: 'Speaking on Joint Health & Arthritis',
    category: 'Academic Presence',
    caption: 'Sharing insights on osteoarthritis management, patient awareness, and modern joint replacement.',
    image: drTalk,
    fit: 'cover',
    position: 'object-[50%_18%]',
  },
  {
    id: 5,
    title: 'Precision Knee Implant Architecture',
    category: 'Joint Technology',
    caption: 'Modern anatomical knee replacement components engineered for smooth articulation and durability.',
    image: kneeImplant,
    fit: 'cover',
    position: 'object-center',
  },
  {
    id: 6,
    title: 'Modern Orthopaedic Operating Suite',
    category: 'Surgical Infrastructure',
    caption: 'Dedicated laminar-flow surgical environment supporting accurate alignment and tissue-sparing orthopaedic care.',
    image: roboticOt,
    fit: 'cover',
    position: 'object-center',
  },
  {
    id: 7,
    title: 'Rehabilitation & Mobility Recovery',
    category: 'Physiotherapy',
    caption: 'Structured guided physiotherapy supporting early safe mobilization after joint replacement.',
    image: physioRehab,
    fit: 'cover',
    position: 'object-center',
  },
  {
    id: 8,
    title: 'Ramkrishna CARE Hospitals Atrium',
    category: 'Hospital Facility',
    caption: 'Accessible multi-specialty healthcare environment located at Pachpedi Naka, Raipur.',
    image: hospitalAtrium,
    fit: 'cover',
    position: 'object-center',
  },
  {
    id: 9,
    title: 'Lumbar Spine Evaluation & Care',
    category: 'Joint Technology',
    caption: 'Careful differentiation between spinal nerve pain and hip/knee arthritis for accurate treatment planning.',
    image: spineCare,
    fit: 'cover',
    position: 'object-center',
  },
  {
    id: 10,
    title: 'Patient Outcome — Before & After Alignment',
    category: 'Clinical Results',
    caption: 'Documented knee alignment and mobility restoration following joint replacement care.',
    image: ba1,
    fit: 'contain',
    position: 'object-center',
  },
  {
    id: 11,
    title: 'Joint Replacement — Post-Op Progression',
    category: 'Clinical Results',
    caption: 'Clinical case progression demonstrating improved leg alignment and stability.',
    image: ba2,
    fit: 'contain',
    position: 'object-center',
  },
  {
    id: 12,
    title: 'Dr. Ankur Singhal — Official Profile',
    category: 'Consultation',
    caption: 'MBBS (2010), MS Orthopaedics (2013) — serving patients across Raipur and Chhattisgarh.',
    image: drankurOfficial,
    fit: 'cover',
    position: 'object-top',
  },
];

export const BLOG_POSTS = [
  {
    id: 'understanding-minimum-cut-knee-replacement',
    title: 'Understanding the Minimum Cut Technique in Knee Replacement',
    category: 'Surgical Innovation',
    date: 'December 2026',
    readTime: '4 min read',
    image: kneeImplant,
    excerpt:
      'How muscle-splitting, minimal-invasive access supports reduced blood loss, fewer stitches, and smoother early mobilization.',
    content: [
      'Traditional knee replacement surgery often requires a larger incision and cutting into portions of the quadriceps muscle to expose the joint. While effective for pain relief, soft-tissue recovery can feel slower during the initial weeks.',
      'The Minimum Cut (minimal-invasive muscle-splitting) technique approaches the knee joint through a smaller incision while gently moving muscles aside instead of cutting across them. This tissue-respecting approach preserves the natural extensor mechanism of the leg.',
      'Patients evaluated as suitable candidates often experience minimal blood loss, fewer stitches, neater wound healing, and greater comfort while beginning supervised walking and physiotherapy early in recovery.',
      'Not every complex deformity is identical, so a thorough standing X-ray evaluation and clinical exam remain essential to choose the safest, most durable surgical approach for each patient.',
    ],
  },
  {
    id: 'partial-vs-total-knee-replacement',
    title: 'Partial vs. Total Knee Replacement: Which One Fits Your Arthritis?',
    category: 'Patient Guide',
    date: 'November 2026',
    readTime: '5 min read',
    image: physioRehab,
    excerpt:
      'When only one compartment of the knee is worn out, an Oxford Unicondylar Partial Knee Replacement may preserve healthy ligaments.',
    content: [
      'The knee joint has three compartments: inner (medial), outer (lateral), and kneecap (patellofemoral). Osteoarthritis does not always damage all three areas equally.',
      'When cartilage loss is isolated strictly to a single compartment and the major ligaments remain intact, a certified Oxford Unicondylar (Partial) Knee Replacement replaces only the worn surface while preserving healthy bone and natural knee kinematics.',
      'Conversely, when arthritis involves multiple compartments, significant stiffness, or advanced deformity, a Total Knee Replacement provides more reliable, comprehensive, and long-lasting pain relief.',
      'An in-person consultation with weight-bearing radiographs helps match the right procedure to your joint anatomy and lifestyle goals.',
    ],
  },
  {
    id: 'preparing-your-home-for-joint-recovery',
    title: 'Preparing Your Home & Mindset for Smooth Joint Replacement Recovery',
    category: 'Recovery & Rehab',
    date: 'October 2026',
    readTime: '4 min read',
    image: hospitalAtrium,
    excerpt:
      'Simple practical adjustments—seating height, lighting, support rails, and pre-surgery exercises—make homecoming effortless.',
    content: [
      'Successful joint replacement extends well beyond the operating theater. Preparing your home environment a week before surgery removes unnecessary stress during the first days back.',
      'Clear loose rugs from walkways, ensure good night lighting between the bedroom and bathroom, arrange a firm chair with armrests at comfortable height, and keep everyday essentials within waist-to-shoulder reach.',
      'Pre-operative strengthening exercises for the thigh and hip muscles—often called "prehab"—along with balanced nutrition and well-controlled medical conditions such as diabetes or blood pressure, also contribute to smoother healing.',
      'Following your surgeon and physiotherapist’s structured schedule is the single best investment in confident, long-term mobility.',
    ],
  },
  {
    id: 'when-does-a-replaced-joint-need-revision',
    title: 'Warning Signs That a Previous Joint Replacement Needs Evaluation',
    category: 'Revision Care',
    date: 'September 2026',
    readTime: '5 min read',
    image: roboticOt,
    excerpt:
      'Modern implants are built to last, yet periodic monitoring helps detect wear, loosening, or instability early.',
    content: [
      'Most primary hip and knee replacements provide many years of dependable, pain-free function. However, occasional implants may eventually develop mechanical wear, loosening, instability, or late infection.',
      'Seek prompt evaluation from a fellowship-trained arthroplasty specialist if you notice new persistent pain, swelling, warmth, a feeling of the joint buckling, or sudden difficulty bearing weight.',
      'Early diagnostic assessment using X-rays and targeted blood markers allows thoughtful planning before significant bone loss occurs.',
    ],
  },
];

export const PATIENT_FAQS = [
  {
    q: 'When should I consider knee or hip replacement surgery?',
    a: 'Joint replacement is typically considered when chronic pain, stiffness, or deformity limits everyday activities (walking, stairs, sleep) and no longer responds adequately to conservative treatments such as targeted physiotherapy, weight management, and medications.',
  },
  {
    q: 'What makes the Minimum Cut technique different?',
    a: 'It uses a smaller, muscle-splitting approach rather than cutting across major stabilizing muscles. It is designed for reduced blood loss, fewer stitches, and smoother early mobilization while preserving surgical accuracy.',
  },
  {
    q: 'How do I know whether I need a Partial or Total Knee Replacement?',
    a: 'Standing X-rays and a physical exam show how many compartments of the knee are affected and whether your ligaments are intact. If damage is limited to one compartment, a certified Oxford Unicondylar Partial Knee Replacement may be an option.',
  },
  {
    q: 'What should I bring to my first consultation with Dr. Ankur Singhal?',
    a: 'Please bring any previous X-rays, MRI/CT reports, blood test records, a list of current medications, and details of any prior orthopaedic surgeries or medical conditions (such as diabetes or blood pressure).',
  },
  {
    q: 'How do I book an appointment at Ramkrishna CARE Hospitals?',
    a: 'You can submit an appointment request through the Book Appointment page on this website or call the Ramkrishna CARE Hospitals coordination desk directly at +91-771-6165656 to confirm OPD timings.',
  },
];

export const PATIENT_JOURNEY = [
  {
    step: '01',
    title: 'Clinical Evaluation & Imaging',
    description:
      'Thorough physical examination, medical history review, and standing radiographs to understand the exact stage of joint wear.',
  },
  {
    step: '02',
    title: 'Individualized Treatment Plan',
    description:
      'Clear counseling on conservative care versus surgical options—including partial, robotic-assisted, Minimum Cut, or revision pathways.',
  },
  {
    step: '03',
    title: 'Precision Surgical Care',
    description:
      'Dedicated arthroplasty OT protocols at Ramkrishna CARE Hospitals combining robotic precision with tissue-respecting technique.',
  },
  {
    step: '04',
    title: 'Guided Rehabilitation & Follow-Up',
    description:
      'Structured early mobilization, pain control, outpatient physiotherapy milestones, and long-term joint checkups.',
  },
];
