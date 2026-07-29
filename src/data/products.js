import Cam from "../assets/images/cam.svg";
import cam2 from "../assets/images/cam_2.svg";
import cam3 from "../assets/images/cam3.svg";
import cam4 from "../assets/images/cam4.svg";
import cam5 from "../assets/images/cam5.svg";
import sensor1 from "../assets/images/sensor1.svg";
import sensor2 from "../assets/images/sensor2.svg";
import wyzeLogo from "../assets/images/plan1.svg";
import accessories1 from "../assets/images/accessories1.svg";
import cam1_1 from "../assets/images/Cam1_1.svg";
import cam1_2 from "../assets/images/Cam1_2.svg";
import cam1_3 from "../assets/images/Cam1_3.svg";
import cam2_1 from "../assets/images/Cam2_1.svg";
import cam2_2 from "../assets/images/Cam2_2.svg";
import cam3_1 from "../assets/images/Cam3_1.svg";
import cam3_2 from "../assets/images/Cam3_2.svg";
import cam5_1 from "../assets/images/Cam5_1.svg";
import cam5_2 from "../assets/images/Cam5_2.svg";


export const products = { 
 cameras: [
  {
    id: 1,
    name: "Wyze Cam v4",
    description: "The clearest Wyze Cam ever made.",
    image: Cam,
    badge: "Save 22%",
    price: 27.98,
    oldPrice: 35.98,
    selectedVariant: 0,
     variants: [
      {
        color: "White",
        image: cam1_1,
        quantity: 1,
      },
      {
        color: "Grey",
        image: cam1_2,
        quantity: 0,
      },
      {
        color: "Black",
        image: cam1_3,
        quantity: 0,
      },
    ],
  },

  {
    id: 2,
    name: "Wyze Cam Pan v3",
    description: "360° pan and 180° tilt security camera.",
    image: cam2,
    badge: "Save 12%",
    price: 23.99,
    oldPrice: 28.99,
    selectedVariant: 0,
     variants: [
      {
        color: "White",
         image: cam2_1,
        quantity: 2,
      },
      {
        color: "Black",
         image: cam2_2,
        quantity: 0,
      },
    ],
  },

  {
    id: 3,
    name: "Wyze Cam Floodlight v2",
    description: "2K floodlight camera with dual 160° wide-angle view for your garage.",
    image: cam3,
    badge: "Save 22%",
    price: 69.98,
    oldPrice: 89.98,
    selectedVariant: 0,
     variants: [
      {
        color: "White",
         image: cam3_1,
        quantity: 0,
      },
      {
        color: "Black",
         image: cam3_2,
        quantity: 0,
      },
    ],
  },

  {
    id: 4,
    name: "Wyze Duo Cam Doorbell",
    description: "Two cameras. Two views. Double the porch protection.",
    image: cam4,
    badge: null,
    price: 69.98,
    oldPrice: null,
    selectedVariant: 0,
    quantity: 0,
    variants: [],
  
  },

  {
    id: 5,
    name: "Wyze Battery Cam Pro",
    description: "Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.",
    image: cam5,
    badge: null,
    price: 89.98,
    oldPrice: null,
    selectedVariant: 0,
   variants: [
      {
        color: "White",
         image: cam5_1,
        quantity: 0,
      },
      {
        color: "Black",
         image: cam5_2,
        quantity: 0,
      },
    ],
  },
],

 sensors: [
    {
    id: 101,
    name: "Wyze Sense Motion Sensor",
    description: "Detects motion instantly and triggers alerts to help protect your home.",
    image: sensor1,
    badge: null,
    price: 29.99,
    oldPrice: null,
    selectedVariant: 0,
    quantity: 2,
    variants: [],
  
  },
   {
    id: 102,
    name: "Wyze Sense Hub (Required)",
    description: "Connects and manages all Wyze Sense devices.",
    image: sensor2,
    badge: null,
    price: 0,
    oldPrice: 29.92,
    selectedVariant: 0,
    quantity: 1,
    variants: [],
  },
  ],

  accessories: [
    {
    id: 102,
    name: "Wyze MicroSD Card (256GB)",
    description: "Store more recordings with reliable local storage.",
    image: accessories1,
    badge: null,
    price: 20.98,
    oldPrice: null,
    selectedVariant: 0,
    quantity: 2,
    variants: [],
  },
  ],

 plans: [
  {
    id: 301,
    name: "Cam Unlimited",
    logo: wyzeLogo,
    price: 9.99,
    oldPrice: 12.99,
    selected: true,
  },
  {
    id: 302,
    name: "Cam Plus",
    logo: wyzeLogo,
    price: 4.99,
    oldPrice: 6.99,
    selected: false,
  },
  {
    id: 303,
    name: "Cam Lite",
    logo: wyzeLogo,
    price: 2.99,
    oldPrice: 3.99,
    selected: false,
  },
]
};