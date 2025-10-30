import { geocodeAddress } from './geoUtils';

export const getSampleNeeds = async () => {
  const needsData = [
    {
      orgName: 'Chennai Children\'s Home',
      needType: 'blankets',
      quantity: 50,
      location: 'T Nagar, Chennai, Tamil Nadu',
      contact: 'contact@childrenshome.org',
      urgency: 'high'
    },
    {
      orgName: 'Anna Nagar Community Center',
      needType: 'food',
      quantity: 100,
      location: 'Anna Nagar, Chennai, Tamil Nadu',
      contact: '9876543210',
      urgency: 'high'
    },
    {
      orgName: 'Adyar Relief Camp',
      needType: 'medical supplies',
      quantity: 30,
      location: 'Adyar, Chennai, Tamil Nadu',
      contact: 'relief@adyar.org',
      urgency: 'medium'
    },
    {
      orgName: 'Velachery Senior Care',
      needType: 'volunteers',
      quantity: 5,
      location: 'Velachery, Chennai, Tamil Nadu',
      contact: '9123456789',
      urgency: 'low'
    },
    {
      orgName: 'Mylapore Education Trust',
      needType: 'books',
      quantity: 200,
      location: 'Mylapore, Chennai, Tamil Nadu',
      contact: 'books@mylapore.org',
      urgency: 'low'
    },
    {
      orgName: 'Tambaram Flood Relief',
      needType: 'food',
      quantity: 150,
      location: 'Tambaram, Chennai, Tamil Nadu',
      contact: '9988776655',
      urgency: 'high'
    },
    {
      orgName: 'Nungambakkam Health Clinic',
      needType: 'medical supplies',
      quantity: 20,
      location: 'Nungambakkam, Chennai, Tamil Nadu',
      contact: 'clinic@nungambakkam.org',
      urgency: 'medium'
    }
  ];

  const needs = [];
  for (const needData of needsData) {
    const coords = await geocodeAddress(needData.location);
    if (coords) {
      needs.push({
        id: Date.now() + Math.random(),
        ...needData,
        coordinates: coords,
        status: 'unmatched',
        timestamp: new Date(Date.now() - Math.random() * 86400000).toISOString(),
        matches: []
      });
      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  }
  
  return needs;
};

export const getSampleDonors = async () => {
  const donorsData = [
    {
      name: 'Rajesh Kumar',
      type: 'donor',
      resources: [
        { type: 'blankets', quantity: 100 },
        { type: 'food', quantity: 50 }
      ],
      location: 'Guindy, Chennai, Tamil Nadu',
      contact: '9876501234',
      skills: []
    },
    {
      name: 'Priya Sharma',
      type: 'volunteer',
      resources: [],
      location: 'Besant Nagar, Chennai, Tamil Nadu',
      contact: '9876502345',
      skills: ['teaching', 'healthcare']
    },
    {
      name: 'Chennai Medical Supplies Co.',
      type: 'donor',
      resources: [
        { type: 'medical supplies', quantity: 500 }
      ],
      location: 'Egmore, Chennai, Tamil Nadu',
      contact: '9876503456',
      skills: []
    },
    {
      name: 'Arun Patel',
      type: 'donor',
      resources: [
        { type: 'food', quantity: 200 },
        { type: 'blankets', quantity: 75 }
      ],
      location: 'Porur, Chennai, Tamil Nadu',
      contact: '9876504567',
      skills: []
    },
    {
      name: 'Lakshmi Venkat',
      type: 'volunteer',
      resources: [],
      location: 'Kodambakkam, Chennai, Tamil Nadu',
      contact: '9876505678',
      skills: ['elderly care', 'cooking']
    },
    {
      name: 'Book Donors Association',
      type: 'donor',
      resources: [
        { type: 'books', quantity: 1000 }
      ],
      location: 'Saidapet, Chennai, Tamil Nadu',
      contact: '9876506789',
      skills: []
    },
    {
      name: 'Suresh Reddy',
      type: 'donor',
      resources: [
        { type: 'food', quantity: 300 }
      ],
      location: 'Chromepet, Chennai, Tamil Nadu',
      contact: '9876507890',
      skills: []
    },
    {
      name: 'Meena Iyer',
      type: 'volunteer',
      resources: [],
      location: 'Alwarpet, Chennai, Tamil Nadu',
      contact: '9876508901',
      skills: ['counseling', 'teaching']
    },
    {
      name: 'Chennai Textile Donors',
      type: 'donor',
      resources: [
        { type: 'blankets', quantity: 200 },
        { type: 'clothes', quantity: 500 }
      ],
      location: 'Sowcarpet, Chennai, Tamil Nadu',
      contact: '9876509012',
      skills: []
    },
    {
      name: 'Vijay Krishnan',
      type: 'volunteer',
      resources: [],
      location: 'Ashok Nagar, Chennai, Tamil Nadu',
      contact: '9876500123',
      skills: ['logistics', 'driving']
    }
  ];

  const donors = [];
  for (const donorData of donorsData) {
    const coords = await geocodeAddress(donorData.location);
    if (coords) {
      donors.push({
        id: Date.now() + Math.random(),
        ...donorData,
        coordinates: coords,
        available: true
      });
      // Small delay to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 200));
    }
  }
  
  return donors;
};
