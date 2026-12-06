export const companyName = "Nova mAb Biosciences Private Limited";
export const generalEmail = "info@novamabbio.com";
export const businessEmail = "bd@novamabbio.com";
export const scientificEmail = "mukesh.gandhari@novamabbio.com";

export const locations = [
  {
    name: "Laboratory",
    streetAddress: "Annexe II, Medical Biotechnology, AIC-CCMB, Uppal Road",
    locality: "Hyderabad",
    lines: ["Annexe II, Medical Biotechnology, AIC-CCMB", "Uppal Road, Hyderabad, Telangana, India"],
  },
  {
    name: "Registered office",
    streetAddress: "H No 10-3-32/9/23, 24 & 24A, Aikya, East Marredpally, Nehrunagar",
    locality: "Secunderabad",
    postalCode: "500026",
    mapUrl: "https://maps.app.goo.gl/7DzhF6kJuA9jJFcP8?g_st=aw",
    lines: ["H No 10-3-32/9/23, 24 & 24A, Aikya", "East Marredpally, Nehrunagar, Secunderabad", "Hyderabad 500026, Telangana, India"],
  },
];

export function directionsLink(address: string[]) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(", "))}`;
}
