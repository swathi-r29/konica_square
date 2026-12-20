import {
  Fish, Box, Wind, Lightbulb, Leaf, Bird, PawPrint, Wheat, Droplets, Bone,
  Wrench, FlaskConical, Truck,
} from 'lucide-react'

const icons = { Fish, Box, Wind, Lightbulb, Leaf, Bird, PawPrint, Wheat, Droplets, Bone, Wrench, FlaskConical, Truck }

export default function Icon({ name, ...props }) {
  const Cmp = icons[name] || Fish
  return <Cmp {...props} />
}

export const productIcons = ['Fish', 'Box', 'Wind', 'Lightbulb', 'Leaf', 'Bird', 'PawPrint', 'Wheat', 'Droplets', 'Bone']
