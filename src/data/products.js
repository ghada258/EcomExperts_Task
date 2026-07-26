import Cam from "../assets/images/cam.svg";

export const products = [
  {
  id: 1,
  name: "Wyze Cam v4",
  description: "The clearest Wyze Cam ever made.",
  image: Cam,
  badge: "Save 22%",
  price: 27.98,
  oldPrice: 35.98,

  variants: [
    {
      color: "White",
      quantity: 0,
    },
    {
      color: "Grey",
      quantity: 0,
    },
    {
      color: "Black",
      quantity: 0,
    },
  ]
}
,
  {
    id: 2,
    name: "Wyze Cam Floodlight",
    description: "Smart outdoor security.",
    image: Cam,

    badge: null,

    colors: [],

    price: 69.99,
    oldPrice: null,

    quantity: 0,
  },

  {
    id: 3,
    name: "Video Doorbell Pro",
    description: "Wireless doorbell.",
    image: Cam,

    badge: "Save 10%",

    colors: [],

    price: 89.99,
    oldPrice: 99.99,

    quantity: 0,
  },
];