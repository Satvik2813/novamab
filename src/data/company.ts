export const companyName = "Nova mAb Biosciences Private Limited";
export const generalEmail = "info@novamabbio.com";
export const businessEmail = "bd@novamabbio.com";
export const scientificEmail = "mukesh.gandhari@novamabbio.com";

export const locations = [
  {
    name: "Laboratory",
    lines: ["Annexe II, Medical Biotechnology, AIC-CCMB", "Uppal Road, Hyderabad, Telangana, India"],
  },
  {
    name: "Registered office",
    lines: ["H No 10-3-32/9/23, 24 & 24A, Aikya", "East Marredpally, Nehrunagar, Secunderabad", "Hyderabad 500026, Telangana, India"],
  },
];

export function directionsLink(address: string[]) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(", "))}`;
}
