export interface ProfileLink {
  label: string;
  href: string;
  kind: 'github' | 'linkedin' | 'leetcode' | 'email';
}

export interface ProfileConfig {
  name: string;
  shortName: string;
  monogram: string;
  focusAreas: readonly string[];
  education: {
    degree: string;
    institution: string;
    cgpa: string;
  };
  email: string;
  links: {
    github: string;
    linkedin: string;
    leetcode: string;
    email: string;
  };
  socialLinks: readonly ProfileLink[];
  avatar: {
    /**
     * Swap this path (e.g. '/images/himanshu.jpg') once your real photo is placed in public/images/.
     */
    src: string;
    alt: string;
    objectPosition: string;
    isPlaceholder: boolean;
  };
}

export const profileConfig: ProfileConfig = {
  name: 'Himanshu Pandey',
  shortName: 'Himanshu',
  monogram: 'HP',
  focusAreas: [
    'Full-stack development',
    'Backend engineering',
    'AI engineering',
  ],
  education: {
    degree: 'BCA',
    institution: 'BTKIT Dwarahat',
    cgpa: '8.75',
  },
  email: 'hp1981388@gmail.com',
  links: {
    github: 'https://github.com/Himanshu-pandey369',
    linkedin: 'https://www.linkedin.com/in/himanshu-pandey-62b052377/',
    leetcode: 'https://leetcode.com/u/Himanshu__369/',
    email: 'https://mail.google.com/mail/?view=cm&fs=1&to=hp1981388@gmail.com',
  },
  socialLinks: [
    {
      label: 'GitHub',
      href: 'https://github.com/Himanshu-pandey369',
      kind: 'github',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/himanshu-pandey-62b052377/',
      kind: 'linkedin',
    },
    {
      label: 'LeetCode',
      href: 'https://leetcode.com/u/Himanshu__369/',
      kind: 'leetcode',
    },
    {
      label: 'Email',
      href: 'https://mail.google.com/mail/?view=cm&fs=1&to=hp1981388@gmail.com',
      kind: 'email',
    },
  ],
  avatar: {
    src: '/images/himanshu-avatar.png',
    alt: 'Himanshu Pandey — 3D illustrated character sitting cross-legged in a yellow and white hoodie',
    objectPosition: 'center',
    isPlaceholder: false,
  },
};
