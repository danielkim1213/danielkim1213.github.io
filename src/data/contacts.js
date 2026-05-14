/**
 * Contact links — add or remove entries; the UI renders them as chips + list.
 */
export const contacts = {
  profiles: [
    {
      label: 'GitHub',
      href: 'https://github.com/danielkim1213',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/kim-yewan-9046a7218/',
    },
  ],
  emails: [
    {
      label: 'Personal',
      address: 'kyw4091@gmail.com',
      href: 'mailto:kyw4091@gmail.com',
    },
    {
      label: 'School',
      address: 'kim506@mcmaster.ca',
      href: 'mailto:kim506@mcmaster.ca',
    },
  ],
  /** Omit or leave empty to hide the phone row */
  phone: {
    display: '(519) 500-7943',
    href: 'tel:+15195007943',
  },
};
