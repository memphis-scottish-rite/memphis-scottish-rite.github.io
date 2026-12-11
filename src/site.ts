// Edit the menu here — this is the only place navigation lives.
export const nav = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us/', children: [
    { label: 'Officers', href: '/officers/' },
    { label: 'Rite Care Clinics', href: '/rite-care-clinics/' } ] },
  { label: 'Calendar', href: '/calendar/', children: [
    { label: 'Reunion', href: '/reunion/' },
    { label: 'Reunion Pics', href: '/reunion-pics/' } ] },
  { label: 'Staff', href: '/staff/', children: [{ label: 'SGIG', href: '/sgig/' }] },
  { label: 'Honors', children: [
    { label: '32° KCCH', href: '/kcch/' },
    { label: '33° IGH', href: '/inspectors-general/' },
    { label: 'Honor Wall', href: '/honor-wall/' } ] },
  { label: 'Degrees', href: '/degrees/' },
  { label: 'Resources', children: [
    { label: 'FAQ', href: '/faq/' },
    { label: 'Forms', href: '/forms/' },
    { label: 'Fundraisers', href: '/fundraisers/' },
    { label: 'Photos', href: '/photos/' },
    { label: 'Videos', href: '/videos/' } ] },
  { label: 'Contact', href: '/contact-us/' },
  { label: 'Store', href: 'https://msrfstore.mybigcommerce.com/', external: true },
];
export const address = '825 Union Ave. Memphis, TN 38103';
export const mapUrl = 'https://www.google.com/maps/place/825+Union+Ave,+Memphis,+TN+38103';
export const social = {
  facebook: 'https://www.facebook.com/Memphis-Scottish-Rite-Bodies-120884727923064/',
  instagram: 'https://www.instagram.com/explore/locations/26495760/memphis-scottish-rite-bodies/',
};
