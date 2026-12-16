import gandhiImg from '../assets/freedom-fighters/gandhi.jpg';
import boseImg from '../assets/freedom-fighters/bose.jpg';
import bhagatSinghImg from '../assets/freedom-fighters/bhagat-singh.jpg';
import lakshmibaiImg from '../assets/freedom-fighters/lakshmibai.jpg';
import patelImg from '../assets/freedom-fighters/patel.jpg';
import azadImg from '../assets/freedom-fighters/azad.jpg';
import ambedkarImg from '../assets/freedom-fighters/ambedkar.jpg';
import sarojiniNaiduImg from '../assets/freedom-fighters/sarojini-naidu.jpg';

/**
 * Editable carousel dataset of Indian Freedom Fighters & National Icons.
 * Quotes and translations are curated from verified historical records and speeches.
 */
export const FREEDOM_FIGHTER_QUOTES = [
  {
    id: 'mahatma-gandhi',
    name: 'Mahatma Gandhi',
    hindiName: 'महात्मा गांधी',
    designation: 'Father of the Nation • Harijan (July 31, 1937)',
    image: gandhiImg,
    imageAlt: 'Historical portrait of Mahatma Gandhi (1931)',
    hindiQuote:
      'शिक्षा से मेरा अभिप्राय बालक और मनुष्य के शरीर, मन और आत्मा में निहित सर्वोत्तम गुणों के सर्वांगीण विकास से है।',
    englishQuote:
      'By education I mean an all-round drawing out of the best in child and man—body, mind and spirit.',
  },
  {
    id: 'subhas-chandra-bose',
    name: 'Netaji Subhas Chandra Bose',
    hindiName: 'नेताजी सुभाष चंद्र बोस',
    designation: 'Supreme Commander, Azad Hind Fauj • Burma Address (July 4, 1944)',
    image: boseImg,
    imageAlt: 'Historical portrait of Netaji Subhas Chandra Bose',
    hindiQuote: 'तुम मुझे खून दो, मैं तुम्हें आज़ादी दूँगा!',
    englishQuote: 'Give me blood, and I shall give you freedom!',
  },
  {
    id: 'bhagat-singh',
    name: 'Shaheed Bhagat Singh',
    hindiName: 'शहीद भगत सिंह',
    designation: 'Freedom Fighter • Assembly Bomb Case Court Statement (1929)',
    image: bhagatSinghImg,
    imageAlt: 'Historical portrait of Shaheed Bhagat Singh',
    hindiQuote:
      'बम और पिस्तौल इंक़िलाब नहीं लाते। इंक़िलाब की तलवार विचारों की सान पर तेज़ होती है।',
    englishQuote:
      'Bombs and pistols do not make revolution. The sword of revolution is sharpened on the whetting-stone of ideas.',
  },
  {
    id: 'rani-lakshmibai',
    name: 'Rani Lakshmibai',
    hindiName: 'रानी लक्ष्मीबाई',
    designation: 'Queen of Jhansi • Documented in Wanderings in India (1854 / 1859)',
    image: lakshmibaiImg,
    imageAlt: 'Historical painted portrait of Rani Lakshmibai of Jhansi',
    hindiQuote: 'मेरा झाँसी नहीं दूँगी।',
    englishQuote: 'I will not give up my Jhansi.',
  },
  {
    id: 'vallabhbhai-patel',
    name: 'Sardar Vallabhbhai Patel',
    hindiName: 'सरदार वल्लभभाई पटेल',
    designation: 'Iron Man of India • On National Unity & Civic Duty',
    image: patelImg,
    imageAlt: 'Historical portrait of Sardar Vallabhbhai Patel',
    hindiQuote:
      'प्रत्येक भारतीय को याद रखना चाहिए कि वह पहले भारतीय है, और देश में उसके प्रत्येक अधिकार के साथ कर्तव्य भी जुड़े हैं।',
    englishQuote:
      'Every citizen of India must remember that he is an Indian and he has every right in this country but with certain duties.',
  },
  {
    id: 'chandrashekhar-azad',
    name: 'Chandrashekhar Azad',
    hindiName: 'चंद्रशेखर आज़ाद',
    designation: 'Revolutionary Leader • Banaras Magistrate Statement (1921)',
    image: azadImg,
    imageAlt: 'Historical portrait of Chandrashekhar Azad',
    hindiQuote:
      "मेरा नाम 'आज़ाद' है, मेरे पिता का नाम 'स्वतंत्रता' और मेरा घर 'जेल' है।",
    englishQuote:
      "My name is 'Azad' (Free), my father's name is 'Swatantra' (Independence), and my residence is 'Jail'.",
  },
  {
    id: 'br-ambedkar',
    name: 'Dr. B. R. Ambedkar',
    hindiName: 'डॉ. भीमराव आंबेडकर',
    designation: 'Architect of the Indian Constitution • Nagpur Address (July 1942)',
    image: ambedkarImg,
    imageAlt: 'Historical portrait of Dr. B. R. Ambedkar',
    hindiQuote: 'शिक्षित बनो, संगठित रहो और संघर्ष करो।',
    englishQuote: 'Educate, Agitate and Organize.',
  },
  {
    id: 'sarojini-naidu',
    name: 'Sarojini Naidu',
    hindiName: 'सरोजिनी नायडू',
    designation: 'Nightingale of India • Indian Social Conference, Calcutta (1906)',
    image: sarojiniNaiduImg,
    imageAlt: 'Historical portrait of Sarojini Naidu (1928)',
    hindiQuote:
      'राष्ट्रीय आदर्श की एकता के इस महान क्षण में, सच्चे राष्ट्र-निर्माता आप नहीं बल्कि हम (नारियाँ) हैं।',
    englishQuote:
      'At this great moment of stress and striving, when the Indian races are seeking for the ultimate unity of a common national ideal, it is not you but we who are the true nation-builders.',
  },
];
