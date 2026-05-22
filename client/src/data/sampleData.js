export const companyInfo = {
  name: 'SRIRAM TECHNOLOGIES',
  tagline: 'Reliable WiFi. Smart Security.',
  phone: '+91 9030781120',
  whatsapp: '+91 9030781120',
  address: '3-9, Main Road, T. Arjapuram'
}

export const services = [
  { title: 'WiFi Installation', icon: 'FiWifi' },
  { title: 'Networking Solutions', icon: 'FiHardDrive' },
  { title: 'CCTV Installation', icon: 'FiCamera' },
  { title: 'Smart Security Systems', icon: 'FiShield' },
  { title: 'Home Security', icon: 'FiHome' },
  { title: 'Office Networking', icon: 'FiServer' },
  { title: 'Access Control', icon: 'FiLock' },
  { title: 'Biometric Systems', icon: 'FiUserCheck' },
  { title: 'Solar CCTV', icon: 'FiSun' },
  { title: 'Maintenance & Support', icon: 'FiTool' }
]

export const categories = [
  {
    id: 'wifi',
    title: 'WiFi Cameras',
    slug: 'wifi-cameras',
    subCategories: [
      { name: 'Robot Camera', slug: 'robot-camera', megapixels: ['2MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] },
      { name: 'Linkage Camera', slug: 'linkage-camera', megapixels: ['2MP', '2MP + 2MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] },
      { name: 'PT Camera', slug: 'pt-camera', megapixels: ['2MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] },
      { name: 'PTZ Camera', slug: 'ptz-camera', megapixels: ['2MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] },
      { name: 'Bullet Camera', slug: 'bullet-camera', megapixels: ['2MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] },
      { name: 'Dome Camera', slug: 'dome-camera', megapixels: ['2MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] },
      { name: 'Bulb Camera', slug: 'bulb-camera', megapixels: ['2MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] },
      { name: 'Spy Camera', slug: 'spy-camera', megapixels: ['2MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] }
    ]
  },
  {
    id: '4g',
    title: '4G Cameras',
    slug: '4g-cameras',
    subCategories: [
      { name: 'Linkage', slug: 'linkage', megapixels: ['3MP', '4MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] },
      { name: 'PT', slug: 'pt-4g', megapixels: ['3MP', '4MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] },
      { name: 'PTZ', slug: 'ptz-4g', megapixels: ['3MP', '4MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] },
      { name: 'Dome', slug: 'dome-4g', megapixels: ['3MP', '4MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] },
      { name: 'Bullet', slug: 'bullet-4g', megapixels: ['3MP', '4MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] }
    ]
  },
  {
    id: 'solar',
    title: 'Solar Cameras',
    slug: 'solar-cameras',
    subCategories: [
      { name: 'PT', slug: 'pt-solar', megapixels: ['3MP', '4MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] },
      { name: 'PTZ', slug: 'ptz-solar', megapixels: ['3MP', '4MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] },
      { name: 'Linkage', slug: 'linkage-solar', megapixels: ['3MP', '4MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] },
      { name: 'Bullet', slug: 'bullet-solar', megapixels: ['3MP', '4MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] }
    ]
  },
  {
    id: 'nlog',
    title: 'N-LOG HD Cameras',
    slug: 'nlog-hd-cameras',
    subCategories: [
      { name: 'Dome', slug: 'dome-nlog', megapixels: ['2.4MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision (Black & White)', 'Full Color', 'Full Color + Audio'] },
      { name: 'Bullet', slug: 'bullet-nlog', megapixels: ['2.4MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision (Black & White)', 'Full Color', 'Full Color + Audio'] },
      { name: 'PT', slug: 'pt-nlog', megapixels: ['2.4MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision (Black & White)', 'Full Color', 'Full Color + Audio'] }
    ]
  },
  {
    id: 'ip',
    title: 'IP Cameras',
    slug: 'ip-cameras',
    subCategories: [
      { name: 'Dome', slug: 'dome-ip', megapixels: ['2.4MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] },
      { name: 'Bullet', slug: 'bullet-ip', megapixels: ['2.4MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] },
      { name: 'PTZ', slug: 'ptz-ip', megapixels: ['2.4MP', '3MP', '5MP', '8MP'], modes: ['IR Night Vision', 'Full Color', 'Full Color + Audio'] }
    ]
  }
]

export const products = [
  {
    id: 'wifi-ptz-01',
    name: 'WiFi PTZ Camera',
    category: 'wifi',
    subCategory: 'PTZ Camera',
    productType: 'PTZ',
    megapixel: '5MP',
    cameraMode: 'Full Color + Audio',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80'
    ],
    features: ['IR Night Vision', 'Mobile App Support', 'Motion Detection', 'Two-way Audio'],
    specs: {
      resolution: '2560 x 1944',
      storage: 'Cloud + Local SD',
      nightVision: 'Up to 30m',
      audio: 'Two-way audio',
      motion: 'Smart motion alerts',
      power: '12V DC / PoE',
      viewingAngle: '360° PTZ',
      warranty: '2 years'
    },
    demoVideoUrl: 'https://www.youtube.com/embed/3fumBcKC6RE',
    brochureUrl: 'https://example.com/brochure-wifi-ptz.pdf',
    description: 'Premium WiFi PTZ camera for commercial and residential surveillance with intelligent tracking and remote access.'
  },
  {
    id: 'wifi-bullet-01',
    name: 'WiFi Bullet Camera',
    category: 'wifi',
    subCategory: 'Bullet Camera',
    productType: 'Bullet',
    megapixel: '8MP',
    cameraMode: 'IR Night Vision',
    image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1502561285062-018f6c9f2eb7?auto=format&fit=crop&w=900&q=80'
    ],
    features: ['Weatherproof', 'Night Vision', 'Mobile Alerts', 'Motion Detection'],
    specs: {
      resolution: '3840 x 2160',
      storage: 'Cloud + SD card',
      nightVision: '40m IR',
      audio: 'Audio input support',
      motion: 'Advanced motion detection',
      power: '12V DC / PoE',
      viewingAngle: '110° wide',
      warranty: '2 years'
    },
    demoVideoUrl: 'https://www.youtube.com/embed/3fumBcKC6RE',
    brochureUrl: 'https://example.com/brochure-wifi-bullet.pdf',
    description: 'High-definition WiFi bullet camera with reliable night vision and long-distance coverage for outdoor security.'
  },
  {
    id: '4g-linkage-01',
    name: '4G Linkage Camera',
    category: '4g',
    subCategory: 'Linkage',
    productType: 'Linkage',
    megapixel: '5MP',
    cameraMode: 'Full Color',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=80'
    ],
    features: ['4G LTE Connectivity', 'Remote Access', 'Waterproof', 'Night Vision'],
    specs: {
      resolution: '2560 x 1920',
      storage: 'Cloud + SD card',
      nightVision: '30m IR',
      audio: 'Built-in microphone',
      motion: 'Motion alert',
      power: '12V DC',
      viewingAngle: '115°',
      warranty: '1 year'
    },
    demoVideoUrl: 'https://www.youtube.com/embed/3fumBcKC6RE',
    brochureUrl: 'https://example.com/brochure-4g-linkage.pdf',
    description: 'Reliable 4G linkage camera built for remote sites with easy mobile access and weatherproof protection.'
  },
  {
    id: 'solar-ptz-01',
    name: 'Solar PTZ Camera',
    category: 'solar',
    subCategory: 'PTZ',
    productType: 'PTZ',
    megapixel: '4MP',
    cameraMode: 'Full Color + Audio',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1556228724-4a0f9d9f6bba?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80'
    ],
    features: ['Solar powered', 'PTZ control', 'Weatherproof', 'Remote monitoring'],
    specs: {
      resolution: '2688 x 1520',
      storage: 'Cloud + SD card',
      nightVision: '30m IR',
      audio: 'Two-way audio',
      motion: 'Intelligent alerts',
      power: 'Solar / Battery backup',
      viewingAngle: '360° PTZ',
      warranty: '1 year'
    },
    demoVideoUrl: 'https://www.youtube.com/embed/3fumBcKC6RE',
    brochureUrl: 'https://example.com/brochure-solar-ptz.pdf',
    description: 'Solar-powered PTZ camera for remote locations with battery backup and intelligent tracking.'
  },
  {
    id: 'nlog-dome-01',
    name: 'N-LOG Dome Camera',
    category: 'nlog',
    subCategory: 'Dome',
    productType: 'Dome',
    megapixel: '3MP',
    cameraMode: 'IR Night Vision (Black & White)',
    image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80'
    ],
    features: ['HD recording', 'Black & white night vision', 'Vandal resistant', 'Cloud storage'],
    specs: {
      resolution: '2304 x 1296',
      storage: 'Cloud + SD card',
      nightVision: '45m IR',
      audio: 'Audio supported',
      motion: 'Smart motion detection',
      power: '12V DC / PoE',
      viewingAngle: '100°',
      warranty: '2 years'
    },
    demoVideoUrl: 'https://www.youtube.com/embed/3fumBcKC6RE',
    brochureUrl: 'https://example.com/brochure-nlog-dome.pdf',
    description: 'N-LOG HD dome camera with crisp low-light imaging and secure surveillance for business environments.'
  },
  {
    id: 'ip-bullet-01',
    name: 'IP Bullet Camera',
    category: 'ip',
    subCategory: 'Bullet',
    productType: 'Bullet',
    megapixel: '8MP',
    cameraMode: 'Full Color + Audio',
    image: 'https://images.unsplash.com/photo-1512446733611-9099a758e8e9?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1512446733611-9099a758e8e9?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=900&q=80'
    ],
    features: ['IP connectivity', 'Full color imaging', 'Audio support', 'Remote access'],
    specs: {
      resolution: '3840 x 2160',
      storage: 'Cloud + SD card',
      nightVision: '40m IR',
      audio: 'Two-way audio',
      motion: 'AI motion alerts',
      power: 'Power over Ethernet',
      viewingAngle: '120°',
      warranty: '2 years'
    },
    demoVideoUrl: 'https://www.youtube.com/embed/3fumBcKC6RE',
    brochureUrl: 'https://example.com/brochure-ip-bullet.pdf',
    description: 'Enterprise-grade IP bullet camera with ultra-high resolution and smart audio surveillance features.'
  }
]

export const projects = [
  {
    id: 'project-1',
    title: 'Office Networking Upgrade',
    type: 'Office Networking',
    location: 'T. Arjapuram Office Complex',
    before: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80',
    after: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80',
    video: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    feedback: 'Network stability improved dramatically and CCTV coverage is now seamless.'
  }
]

export const videos = [
  {
    id: 'video-1',
    title: 'Solar CCTV Installation Demo',
    url: 'https://www.youtube.com/embed/3fumBcKC6RE',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    type: 'demo',
    featured: true
  }
]

export const reviews = [
  {
    id: 'review-1',
    name: 'Aarthi R.',
    role: 'Home Owner',
    rating: 5,
    message: 'Installation was fast and the support team explained every detail clearly.'
  }
]
