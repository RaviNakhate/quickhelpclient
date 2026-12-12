export const STATES = [
  'Andaman and Nicobar Islands','Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chandigarh','Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu','Delhi','Goa','Gujarat','Haryana','Himachal Pradesh','Jammu and Kashmir',
  'Jharkhand','Karnataka','Kerala','Ladakh','Lakshadweep','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram',
  'Nagaland','Odisha','Puducherry','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh',
  'Uttarakhand','West Bengal',
];

// Popular cities per state. Users can type any other city manually.
// Cities shown in the city dropdown. Add more here if a city is missing.
export const CITIES = {
  'Andaman and Nicobar Islands': ['Port Blair'],
  'Andhra Pradesh': ['Visakhapatnam','Vijayawada','Guntur','Tirupati','Nellore'],
  'Arunachal Pradesh': ['Itanagar'],
  Assam: ['Guwahati','Silchar','Dibrugarh'],
  Bihar: ['Patna','Gaya','Bhagalpur','Muzaffarpur'],
  Chandigarh: ['Chandigarh'],
  Chhattisgarh: ['Raipur','Bilaspur','Bhilai'],
  'Dadra and Nagar Haveli and Daman and Diu': ['Daman','Silvassa','Diu'],
  Delhi: ['New Delhi','Dwarka','Rohini'],
  Goa: ['Panaji','Margao','Vasco da Gama'],
  Gujarat: ['Ahmedabad','Surat','Vadodara','Rajkot','Gandhinagar','Bhavnagar'],
  Haryana: ['Gurugram','Faridabad','Panipat','Ambala','Hisar'],
  'Himachal Pradesh': ['Shimla','Manali','Dharamshala'],
  'Jammu and Kashmir': ['Srinagar','Jammu'],
  Jharkhand: ['Ranchi','Jamshedpur','Dhanbad'],
  Karnataka: ['Bengaluru','Mysuru','Hubballi','Mangaluru','Belagavi'],
  Kerala: ['Kochi','Thiruvananthapuram','Kozhikode','Thrissur'],
  Ladakh: ['Leh','Kargil'],
  Lakshadweep: ['Kavaratti'],
  'Madhya Pradesh': ['Bhopal','Indore','Jabalpur','Gwalior','Ujjain'],
  Maharashtra: ['Mumbai','Pune','Nagpur','Nashik','Thane','Aurangabad','Kolhapur','Solapur','Sangli','Satara','Ahmednagar','Jalgaon','Dhule','Latur','Nanded','Parbhani','Beed','Jalna','Akola','Amravati','Buldana','Washim','Yavatmal','Wardha','Bhandara','Gondia','Chandrapur','Gadchiroli'],
  Manipur: ['Imphal'],
  Meghalaya: ['Shillong'],
  Mizoram: ['Aizawl'],
  Nagaland: ['Kohima','Dimapur'],
  Odisha: ['Bhubaneswar','Cuttack','Rourkela','Puri'],
  Puducherry: ['Puducherry'],
  Punjab: ['Ludhiana','Amritsar','Jalandhar','Patiala'],
  Rajasthan: ['Jaipur','Jodhpur','Udaipur','Kota','Ajmer','Bikaner'],
  Sikkim: ['Gangtok'],
  'Tamil Nadu': ['Chennai','Coimbatore','Madurai','Salem','Tiruchirappalli'],
  Telangana: ['Hyderabad','Warangal','Nizamabad'],
  Tripura: ['Agartala'],
  'Uttar Pradesh': ['Lucknow','Kanpur','Varanasi','Noida','Ghaziabad','Agra','Prayagraj','Meerut'],
  Uttarakhand: ['Dehradun','Haridwar','Haldwani'],
  'West Bengal': ['Kolkata','Howrah','Siliguri','Durgapur'],
};

export const matchState = (name) => {
  if (!name) return null;
  const found = STATES.find((s) => s.toLowerCase() === name.trim().toLowerCase());
  return found || name.trim();
};
