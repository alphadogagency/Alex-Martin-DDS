export const phoneHref = 'tel:+14808601993';
export const phoneLabel = '(480) 860-1993';
// Jordan's Tag Manager container for this practice (supplied November 5).
export const gtmId = 'GTM-KK6KLQBT';
// Google Ads landing page line. Used on /ppc-general only.
export const adsPhoneHref = 'tel:+14806319914';
export const adsPhoneLabel = '(480) 631-9914';
export const mapHref = 'https://maps.app.goo.gl/4dEZFjFteSzqmmHG7';
// Outbound profile links and videos carried over from the current site.
export const socialLinks = [
  { label: 'Facebook', href: 'https://www.facebook.com/AlexMartinDDS/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@AlexMartinDDS-cm6td/videos' },
  { label: 'Yelp', href: 'https://www.yelp.com/biz/alex-martin-dds-scottsdale' },
  { label: 'Google Reviews', href: 'https://www.google.com/search?q=Alex+Martin+DDS+10752+N+89th+Pl+%23107%2C+Scottsdale%2C+AZ+85260&rlz=1C1YTUH_enUS989US989&oq=Alex+Martin+DDS+10752+N+89th+Pl+%23107%2C+Scottsdale%2C+AZ+85260&gs_lcrp=EgZjaHJvbWUyBggAEEUYOTIHCAEQIRirAjIHCAIQIRiPAjIHCAMQIRiPAtIBCDYyNDNqMGo3qAIAsAIA&sourceid=chrome&ie=UTF-8#lrd=0x872b753d8ece4da9:0x8a73df81f4950493,1,,,,' },
];
export const videos = [
  { title: 'Welcome To Alex Martin, DDS', href: 'https://www.youtube.com/watch?v=Z46f65jguxQ' },
  { title: 'Meet Dr. Alex Martin', href: 'https://www.youtube.com/watch?v=9aSrkJiwG1M' },
  { title: 'Ginny N. Talks About The Work She Has Had Done', href: 'https://www.youtube.com/watch?v=VN9sf2ZoEX8' },
  { title: 'Michael P. Talks About The Quality Of Care', href: 'https://www.youtube.com/watch?v=WZ50sGP1P9U' },
];
export const formsHref = 'https://forms.mydentistlink.com/ab6c17b3-c040-4c51-bcda-da314d24eb76';
export const intakePdfHref = '/forms/alex-martin-dds-new-patient-form.pdf';
export const addressLines = ['10752 N 89th Pl #107', 'Scottsdale, AZ 85260'];
export const hours = [
  { day: 'Monday', time: '8:00 AM – 5:00 PM' },
  { day: 'Tuesday', time: '7:30 AM – 4:00 PM' },
  { day: 'Wednesday', time: '8:00 AM – 5:00 PM' },
  { day: 'Thursday', time: '7:30 AM – 4:00 PM' },
  { day: 'Friday', time: 'Closed' },
];

export interface NavLink { label: string; href: string; external?: boolean; children?: NavLink[] }

// Service tree mirrors the current alexmartindds.com URL structure so existing links keep working.
export const services: NavLink[] = [
  { label: 'Family & Children’s Dentistry', href: '/our-services/family-childrens-dentistry/' },
  { label: 'Preventive Dentistry', href: '/our-services/preventive-dentistry/' },
  { label: 'Restorative Dentistry', href: '/our-services/restorative-dentistry/', children: [
    { label: 'Dental Crowns', href: '/our-services/restorative-dentistry/dental-crowns/' },
    { label: 'Dental Implants', href: '/our-services/restorative-dentistry/dental-implants/', children: [
      { label: 'All-on-4 Implants', href: '/our-services/restorative-dentistry/dental-implants/all-on-4-implants/' },
    ] },
  ] },
  { label: 'Cosmetic Dentistry', href: '/our-services/cosmetic-dentistry/', children: [
    { label: 'Dental Veneers', href: '/our-services/cosmetic-dentistry/dental-veneers/' },
    { label: 'Teeth Whitening', href: '/our-services/cosmetic-dentistry/teeth-whitening/' },
  ] },
  { label: 'Clear Aligners', href: '/our-services/invisalign/' },
  { label: 'Periodontal Treatment', href: '/our-services/periodontal-treatment/' },
  { label: 'Oral Surgery', href: '/our-services/oral-surgery/' },
  { label: 'Sedation Dentistry', href: '/our-services/sedation-dentistry/' },
  { label: 'TMJ Therapy', href: '/our-services/tmj-therapy/' },
  { label: 'Sleep Apnea', href: '/our-services/sleep-apnea/' },
  { label: 'Emergency Dentistry', href: '/our-services/emergency-dentistry/' },
];

export function flatten(links: NavLink[]): NavLink[] {
  return links.flatMap((l) => [l, ...flatten(l.children ?? [])]);
}

export const mainNav: NavLink[] = [
  { label: 'About Us', href: '/about-us/', children: [
    { label: 'About Our Practice', href: '/about-us/' },
    { label: 'Meet Our Team', href: '/about-us/meet-our-team/' },
    { label: 'Smile Gallery', href: '/about-us/smile-gallery/' },
    { label: 'Blog', href: '/blog/' },
  ] },
  { label: 'Our Services', href: '/our-services/', children: [
    { label: 'All Dental Services', href: '/our-services/' },
    ...flatten(services),
  ] },
  { label: 'New Patients', href: '/new-patients/', children: [
    { label: 'Your First Visit', href: '/new-patients/' },
    { label: 'Request An Appointment', href: '/request-appointment/' },
    { label: 'New Patient Form (PDF)', href: intakePdfHref },
    { label: 'Online Patient Forms', href: formsHref, external: true },
    { label: 'Insurance & Financing', href: '/new-patients/dental-insurance-financing/' },
  ] },
  { label: 'Contact Us', href: '/contact-us/' },
];

export const footerNav: NavLink[] = [
  { label: 'About Us', href: '/about-us/' },
  { label: 'Our Services', href: '/our-services/' },
  { label: 'New Patients', href: '/new-patients/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Request An Appointment', href: '/request-appointment/' },
  { label: 'Contact Us', href: '/contact-us/' },
  { label: 'Privacy Policy', href: '/privacy-policy/' },
  { label: 'Terms & Conditions', href: '/terms-conditions/' },
  { label: 'Accessibility', href: '/accessibility-commitment/' },
];

// Short labels for breadcrumbs and related links.
export const labels: Record<string, string> = Object.fromEntries([
  ['/about-us/', 'About Us'], ['/about-us/meet-our-team/', 'Meet Our Team'], ['/about-us/smile-gallery/', 'Smile Gallery'], ['/blog/', 'Blog'],
  ['/our-services/', 'Our Services'], ['/new-patients/', 'New Patients'],
  ['/new-patients/dental-insurance-financing/', 'Insurance & Financing'],
  ['/contact-us/', 'Contact Us'], ['/privacy-policy/', 'Privacy Policy'],
  ['/terms-conditions/', 'Terms & Conditions'], ['/accessibility-commitment/', 'Accessibility Commitment'],
  ...flatten(services).map((s) => [s.href, s.label]),
]);

export const team: { name: string; role: string; src: string; width: number; height: number; bio?: string[] }[] = [
  { name: 'Samantha', role: 'Office Manager', src: '/images/team/samantha.webp', width: 400, height: 560 },
  { name: 'Cheryl', role: 'Front Office', src: '/images/team/cheryl.webp', width: 400, height: 560 },
  { name: 'Dominique', role: 'Dental Assistant', src: '/images/team/dominique.webp', width: 400, height: 560 },
  { name: 'Lauren', role: 'Front/Back Office Staff', src: '/images/team/lauren.webp', width: 400, height: 510 },
  { name: 'Christina', role: 'Dental Hygienist', src: '/images/team/christina.webp', width: 800, height: 1000 },
  { name: 'Vera', role: 'Dental Hygienist', src: '/images/team/vera.webp', width: 800, height: 1000, bio: [
    'Vera has been practicing dental hygiene since 2016. She earned her Bachelor of Science in Dental Hygiene from Loma Linda University in California.',
    'Vera’s approach to patient care centers around making every patient feel comfortable, cared for, and at ease while providing thorough, high-quality dental hygiene care. She takes pride in building relationships with her patients and creating a positive experience during every visit.',
    'Outside of the office, Vera loves spending time with her 16-month-old son, Liam. She enjoys traveling to visit family in other states, making memories with friends, and exploring new restaurants.',
  ] },
];

export const formatDate = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

export function breadcrumbs(path: string) {
  const parts = path.split('/').filter(Boolean);
  return parts.map((_, i) => {
    const href = '/' + parts.slice(0, i + 1).join('/') + '/';
    return { href, label: labels[href] ?? parts[i] };
  });
}
