// All page copy in English and Khmer. Khmer strings reuse the marketplace's wording
// (src/lib/i18n/km.ts there) wherever the same phrase already exists.

export const copy = {
  taglineA: { en: "Premium content.", km: "មាតិកាគុណភាពខ្ពស់" },
  taglineB: { en: "Governed creators.", km: "Creator មានស្តង់ដារច្បាស់លាស់" },

  marketTitle: { en: "Creator Marketplace", km: "ទីផ្សារ Creator" },
  marketSub: { en: "Find & book vetted creators", km: "ស្វែងរក និងកក់ Creator ដែលបានត្រួតពិនិត្យ" },

  follow: { en: "Follow us", km: "តាមដានយើង" },
  facebook: { en: "News, campaigns & creator stories", km: "ព័ត៌មាន Campaign និងរឿងរ៉ាវ Creator" },
  telegram: { en: "Join our channel for updates", km: "ចូលរួមឆានែលរបស់យើង ដើម្បីទទួលព័ត៌មានថ្មីៗ" },
  linkedin: { en: "Company news & opportunities", km: "ព័ត៌មានក្រុមហ៊ុន និងឱកាសការងារ" },

  ribbon1: { en: "Premium content", km: "មាតិកាគុណភាពខ្ពស់" },
  ribbon2: { en: "Governed creators", km: "Creator មានស្តង់ដារច្បាស់លាស់" },
  ribbon3: { en: "Nano to Diamond", km: "ពីកម្រិត Nano ដល់ Diamond" },
  ribbon4: { en: "Phnom Penh · Cambodia", km: "ភ្នំពេញ · កម្ពុជា" },

  toDark: { en: "Switch to dark mode", km: "ប្តូរទៅផ្ទៃងងឹត" },
  toLight: { en: "Switch to light mode", km: "ប្តូរទៅផ្ទៃភ្លឺ" },
} as const;

export type CopyKey = keyof typeof copy;
