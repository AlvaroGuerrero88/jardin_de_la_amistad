import { Baby, BookOpen, Clock, Heart, Sun } from "lucide-react";

export const PROGRAMS = [
    { name: "Cuna", age: "1 a 2 años", text: "Cuidado cercano y exploración.", href: "/cuna", icon: Heart, iconBg: "bg-pink-200 text-pink-700", card: "bg-pink-50 border-pink-100 hover:bg-pink-100", ageColor: "text-pink-700" },
    { name: "Nido", age: "3 a 5 años", text: "Aprendizaje activo a través del juego.", href: "/nido", icon: BookOpen, iconBg: "bg-blue-200 text-blue-700", card: "bg-blue-50 border-blue-100 hover:bg-blue-100", ageColor: "text-blue-700" },
    { name: "After School", age: "1:00 a 4:30 p. m.", text: "Una tarde acompañada y creativa.", href: "/after-school", icon: Clock, iconBg: "bg-green-200 text-green-800", card: "bg-green-50 border-green-100 hover:bg-green-100", ageColor: "text-green-800" },
    { name: "Estimulación Temprana", age: "5 a 36 meses", text: "Desarrollo sensorial, motriz y cognitivo.", href: "https://centrodeestimulaciontemprana.jardindelaamistad.edu.pe/", icon: Baby, iconBg: "bg-yellow-200 text-yellow-800", card: "bg-yellow-50 border-yellow-100 hover:bg-yellow-100", ageColor: "text-yellow-800" },
    { name: "Talleres de Verano", age: "1 a 6 años · Enero y febrero", text: "Arte, agua y naturaleza.", href: "/talleres-verano", icon: Sun, iconBg: "bg-orange-200 text-orange-800", card: "bg-orange-50 border-orange-100 hover:bg-orange-100", ageColor: "text-orange-800" },
] as const;
