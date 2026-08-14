import Marquee from "../shared/Marquee";

const brandValues = [
  "Cotton Sarees",
  "Dress Materials",
  "Ethnic Fabrics",
  "Mumbai, India",
  "Retail & Wholesale",
  "Everyday Elegance",
];

export default function BrandStrip() {
  return <Marquee items={brandValues} speed={30} />;
}