import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Settings, RefreshCw, ArrowRight, X } from "lucide-react";
import { AutoRotating3D } from "../components/AutoRotating3D";
import { ThreeDCard } from "../components/ThreeDCard";

const products = [
  {
    id: 1,
    name: "Precision Bearing Cups",
    shortDesc: "Ultra-precise ground cups for high-load bearing assemblies.",
    fullDesc: "Our bearing cups are manufactured to exact specifications, ensuring perfect concentricity and durability. These critical components are designed for high-stress applications in automotive and heavy industrial machinery.",
    specifications: [
      "Material: SAE 52100 Steel",
      "Hardness: 58-62 HRC",
      "Tolerance: ±0.01mm",
      "Surface Finish: Ra 0.8μm",
      "Applications: Automotive, Heavy Machinery"
    ],
    features: [
      "Precision ground surfaces",
      "Heat treated for durability",
      "Anti-corrosion coating available",
      "Custom sizes available"
    ],
    applications: [
      "Automotive wheel bearings",
      "Heavy machinery pivot points",
      "Industrial conveyor systems",
      "Agricultural equipment"
    ],
    certifications: ["ISO 9001:2015", "IATF 16949"],
    image: "https://images.unsplash.com/photo-1758873263428-f4b2edb45fe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lZCUyMG1ldGFsJTIwcGFydHMlMjBwcmVjaXNpb258ZW58MXx8fHwxNzc3Mzc2MTk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 2,
    name: "Universal Joint Cross",
    shortDesc: "High-strength cross components for drivetrain systems.",
    fullDesc: "Engineered from premium alloy steels, our U-Joint Crosses undergo strict heat-treating processes for maximum torque handling and wear resistance in continuous operation.",
    specifications: [
      "Material: 4140 Alloy Steel",
      "Hardness: 45-50 HRC",
      "Torque Capacity: Up to 10,000 Nm",
      "Operating Angle: ±45°",
      "Weight: 0.5-5.0 kg"
    ],
    features: [
      "Precision machined bearing seats",
      "Case hardened for wear resistance",
      "Lubrication grooves",
      "Multiple size options"
    ],
    applications: [
      "Automotive drivetrains",
      "Industrial power transmission",
      "Agricultural machinery",
      "Construction equipment"
    ],
    certifications: ["ISO 9001:2015", "API Spec Q1"],
    image: "https://images.unsplash.com/photo-1752692778846-44ce22202d5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZXRhbCUyMGdlYXJzfGVufDF8fHx8MTc3NzM3NDU2Mnww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 3,
    name: "Alloy Center Bushings",
    shortDesc: "Accurate bushings with tight concentricity control.",
    fullDesc: "These bushings provide a precise fit and smooth rotation. We maintain microscopic tolerances to ensure completely vibration-free performance for automotive and robotics applications.",
    specifications: [
      "Material: Bronze/Steel Alloys",
      "Inner Diameter: 10-200mm",
      "Length: 20-500mm",
      "Concentricity: <0.005mm",
      "Surface Finish: Ra 0.4μm"
    ],
    features: [
      "Self-lubricating options",
      "High load capacity",
      "Corrosion resistant",
      "Custom bore sizes"
    ],
    applications: [
      "Automotive suspension systems",
      "Industrial robotics",
      "Precision machinery",
      "Hydraulic equipment"
    ],
    certifications: ["ISO 9001:2015", "ASTM Standards"],
    image: "https://images.unsplash.com/photo-1729854808531-b3cf8c341993?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVlbCUyMGN5bGluZGVyJTIwZW5naW5lZXJpbmd8ZW58MXx8fHwxNzc3Mzc2MjcxfDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 4,
    name: "Crank Bush Inserts",
    shortDesc: "Durable inserts engineered for consistent wear performance.",
    fullDesc: "Crafted for longevity, our crank bush inserts handle high rpm environments with ease, providing crucial structural integrity and reducing friction in vital engine components.",
    specifications: [
      "Material: Cast Iron/Bronze",
      "Operating Speed: Up to 5000 RPM",
      "Temperature Range: -40°C to 200°C",
      "Oil Clearance: 0.02-0.05mm",
      "Hardness: 180-220 HB"
    ],
    features: [
      "Oil groove patterns",
      "Anti-seizure properties",
      "High temperature resistance",
      "Precision machining"
    ],
    applications: [
      "Automotive engines",
      "Industrial compressors",
      "Marine propulsion systems",
      "Power generation equipment"
    ],
    certifications: ["ISO 9001:2015", "SAE Standards"],
    image: "https://images.unsplash.com/photo-1758440519640-7234ba375d2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGRhcmslMjBtZXRhbCUyMHRleHR1cmV8ZW58MXx8fHwxNzc3Mzc2MTk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 5,
    name: "Valve Control Parts",
    shortDesc: "Critical sub-components for high-pressure fluid systems.",
    fullDesc: "We machine intricate valve child parts essential for fluid control systems. Our zero-defect approach ensures leak-proof reliability in high-pressure oil & gas systems.",
    specifications: [
      "Material: Stainless Steel 316",
      "Pressure Rating: Up to 10,000 PSI",
      "Temperature: -29°C to 427°C",
      "Thread Type: NPT/BSPT",
      "Certification: API 6A compliant"
    ],
    features: [
      "High pressure resistance",
      "Corrosion resistant materials",
      "Precision threading",
      "Leak-proof design"
    ],
    applications: [
      "Oil & gas pipelines",
      "Chemical processing",
      "Power plant systems",
      "Marine applications"
    ],
    certifications: ["API 6A", "ISO 9001:2015", "NACE MR0175"],
    image: "https://images.unsplash.com/photo-1758873263428-f4b2edb45fe1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lZCUyMG1ldGFsJTIwcGFydHMlMjBwcmVjaXNpb258ZW58MXx8fHwxNzc3Mzc2MTk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 6,
    name: "Hammer Union Fittings",
    shortDesc: "Heavy-duty fittings for secure, fast industrial connections.",
    fullDesc: "Precision turned hammer union components designed for quick make-up and break-out in oilfield piping. Manufactured to withstand extreme pressure and harsh environments.",
    specifications: [
      "Size Range: 1\" to 12\"",
      "Pressure Rating: 2,000-15,000 PSI",
      "Material: Forged Steel",
      "Connection Type: Hammer Lug",
      "Standards: API 6A, ASME B31.3"
    ],
    features: [
      "Quick connect/disconnect",
      "High pressure capability",
      "Durable hammer lugs",
      "Multiple size configurations"
    ],
    applications: [
      "Oilfield drilling operations",
      "Wellhead equipment",
      "Flowline connections",
      "Temporary piping systems"
    ],
    certifications: ["API 6A", "API Spec 16C", "ISO 9001:2015"],
    image: "https://images.unsplash.com/photo-1729854808531-b3cf8c341993?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdGVlbCUyMGN5bGluZGVyJTIwZW5naW5lZXJpbmd8ZW58MXx8fHwxNzc3Mzc2MjcxfDA&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

const machines = [
  {
    id: 1,
    name: "CNC Lathe Machine",
    type: "Turning Center",
    capacity: "Ø400mm × 1000mm",
    description: "High-precision CNC lathe for complex turning operations with live tooling capabilities.",
    specifications: [
      "Swing Over Bed: 400mm",
      "Distance Between Centers: 1000mm",
      "Spindle Speed: 50-4000 RPM",
      "Number of Tools: 12 stations",
      "Controller: Fanuc 0i-TF"
    ],
    image: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbmMlMjBsYXRoZSUyMG1hY2hpbmV8ZW58MXx8fHwxNzc3Mzc2MTk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 2,
    name: "CNC Milling Machine",
    type: "Vertical Machining Center",
    capacity: "800mm × 500mm × 600mm",
    description: "Advanced vertical machining center for 3-axis milling operations with high-speed spindle.",
    specifications: [
      "Table Size: 1000mm × 500mm",
      "X/Y/Z Travel: 800/500/600mm",
      "Spindle Speed: 100-8000 RPM",
      "Tool Magazine: 24 tools",
      "Controller: Siemens 828D"
    ],
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbmMlMjBtaWxsaW5nJTIwbWFjaGluZXxlbnwxfHx8fDE3NzczNzYxOTd8MA&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 3,
    name: "Surface Grinding Machine",
    type: "Precision Grinder",
    capacity: "600mm × 300mm",
    description: "High-precision surface grinding machine for achieving mirror-like surface finishes.",
    specifications: [
      "Table Size: 600mm × 300mm",
      "Maximum Grinding Length: 600mm",
      "Maximum Grinding Width: 300mm",
      "Grinding Wheel Speed: 1450 RPM",
      "Accuracy: ±0.005mm"
    ],
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnZ3JpbmRpbmclMjBtYWNoaW5lfGVufDF8fHx8MTc3NzM3NjE5N3ww&ixlib=rb-4.1.0&q=80&w=1080"
  },
  {
    id: 4,
    name: "CNC Drilling Machine",
    type: "Radial Drill",
    capacity: "Ø50mm drilling capacity",
    description: "Heavy-duty radial drilling machine for precise hole making in large workpieces.",
    specifications: [
      "Drilling Capacity: Ø50mm",
      "Spindle Travel: 300mm",
      "Distance Spindle to Column: 350-1250mm",
      "Spindle Speed: 25-2000 RPM",
      "Motor Power: 3HP"
    ],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZmlsbGluZyUyMG1hY2hpbmV8ZW58MXx8fHwxNzc3Mzc2MTk3fDA&ixlib=rb-4.1.0&q=80&w=1080"
  }
];

export function Products() {
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [selectedMachine, setSelectedMachine] = useState<number | null>(null);

  return (
    <div className="bg-brand-950 min-h-screen py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
              Our <span className="text-brand-400">Products</span>
            </h1>
            <p className="text-brand-300 text-lg">
              We specialize in manufacturing high-precision components for Automotive, Oil & Gas, Defence, and Industrial sectors.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <ThreeDCard className="h-full flex flex-col group overflow-hidden bg-brand-900 border-brand-800 hover:border-brand-500">
                <div className="relative h-56 overflow-hidden bg-brand-950 flex justify-center items-center">
                  <div className="absolute inset-0 bg-brand-500/20 mix-blend-multiply group-hover:bg-transparent transition-all z-10" />
                  
                  <AutoRotating3D duration={30} className="w-[85%] h-[85%] rounded-xl shadow-lg border-2 border-brand-800 p-1">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-700 grayscale group-hover:grayscale-0 rounded-lg"
                    />
                  </AutoRotating3D>
                  
                  <div className="absolute top-4 right-4 z-20 bg-brand-950/80 backdrop-blur text-brand-400 p-2 rounded-full border border-brand-800">
                    <RefreshCw className="w-5 h-5 animate-spin" />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
                  <p className="text-brand-300 text-sm mb-6 flex-1">
                    {product.shortDesc}
                  </p>
                  <button
                    onClick={() => setSelectedProduct(product.id)}
                    className="inline-flex items-center text-sm font-semibold text-brand-400 hover:text-brand-300 transition-colors group-hover:underline mt-auto"
                  >
                    Read More
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </ThreeDCard>
            </motion.div>
          ))}
        </div>

        {/* Machines Section */}
        <div className="mt-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
                Our <span className="text-brand-400">Machinery</span>
              </h2>
              <p className="text-brand-300 text-lg">
                State-of-the-art CNC machines and equipment for precision manufacturing.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {machines.map((machine, index) => (
              <motion.div
                key={machine.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <ThreeDCard className="h-full bg-brand-900 border-brand-800 hover:border-brand-500 overflow-hidden cursor-pointer" onClick={() => setSelectedMachine(machine.id)}>
                  <div className="relative h-64 overflow-hidden bg-brand-950 flex justify-center items-center">
                    <AutoRotating3D duration={25} className="w-[90%] h-[90%] rounded-xl shadow-lg border-2 border-brand-800 p-2">
                      <img
                        src={machine.image}
                        alt={machine.name}
                        className="h-full w-full object-cover rounded-lg opacity-90"
                      />
                    </AutoRotating3D>
                    <div className="absolute top-4 left-4 bg-brand-950/80 backdrop-blur text-brand-400 px-3 py-1 rounded-full text-sm font-medium">
                      {machine.type}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{machine.name}</h3>
                    <p className="text-brand-400 font-medium mb-2">{machine.capacity}</p>
                    <p className="text-brand-300 text-sm mb-4">{machine.description}</p>
                    <div className="space-y-1">
                      {machine.specifications.slice(0, 3).map((spec, idx) => (
                        <div key={idx} className="text-brand-200 text-xs flex items-center">
                          <span className="w-1 h-1 bg-brand-500 rounded-full mr-2"></span>
                          {spec}
                        </div>
                      ))}
                    </div>
                  </div>
                </ThreeDCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {selectedProduct !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-950/80 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-brand-900 border border-brand-700 rounded-2xl p-6 max-w-lg w-full shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 bg-brand-800 text-brand-300 hover:text-white rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              {products.filter(p => p.id === selectedProduct).map(product => (
                <div key={product.id}>
                  <div className="h-64 rounded-xl overflow-hidden mb-6 relative group bg-brand-950 flex flex-col items-center justify-center">
                    <AutoRotating3D duration={15} className="w-full h-full p-4">
                      <div className="w-full h-full bg-brand-800 rounded-2xl shadow-2xl overflow-hidden border-2 border-brand-700">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover opacity-80 mix-blend-screen"
                        />
                      </div>
                    </AutoRotating3D>
                    <div className="absolute bottom-2 bg-brand-950/80 backdrop-blur-md px-3 py-1 rounded-full text-xs text-brand-400 flex items-center gap-2">
                      <RefreshCw className="w-3 h-3 animate-spin" />
                      360° View
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {product.name}
                  </h3>
                  <div className="h-px w-full bg-brand-800 my-4" />
                  <p className="text-brand-200 leading-relaxed text-sm md:text-base mb-6">
                    {product.fullDesc}
                  </p>

                  {/* Specifications */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-brand-300 mb-3">Technical Specifications</h4>
                    <ul className="space-y-2">
                      {product.specifications.map((spec, index) => (
                        <li key={index} className="text-brand-200 text-sm flex items-start">
                          <span className="text-brand-500 mr-2">•</span>
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-brand-300 mb-3">Key Features</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {product.features.map((feature, index) => (
                        <div key={index} className="flex items-center text-brand-200 text-sm">
                          <Settings className="w-4 h-4 text-brand-500 mr-2 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8">
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="w-full bg-brand-700 hover:bg-brand-600 text-white py-3 rounded-lg font-medium transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Machine Modal */}
      <AnimatePresence>
        {selectedMachine !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-brand-950/80 backdrop-blur-sm"
            onClick={() => setSelectedMachine(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-brand-900 border border-brand-700 rounded-2xl p-6 max-w-lg w-full shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedMachine(null)}
                className="absolute top-4 right-4 p-2 bg-brand-800 text-brand-300 hover:text-white rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {machines.filter(m => m.id === selectedMachine).map(machine => (
                <div key={machine.id}>
                  <div className="h-64 rounded-xl overflow-hidden mb-6 relative group bg-brand-950 flex flex-col items-center justify-center">
                    <AutoRotating3D duration={20} className="w-full h-full p-4">
                      <div className="w-full h-full bg-brand-800 rounded-2xl shadow-2xl overflow-hidden border-2 border-brand-700">
                        <img
                          src={machine.image}
                          alt={machine.name}
                          className="w-full h-full object-cover opacity-80"
                        />
                      </div>
                    </AutoRotating3D>
                    <div className="absolute bottom-2 bg-brand-950/80 backdrop-blur-md px-3 py-1 rounded-full text-xs text-brand-400 flex items-center gap-2">
                      <RefreshCw className="w-3 h-3 animate-spin" />
                      360° View
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {machine.name}
                  </h3>
                  <p className="text-brand-400 font-medium mb-4">{machine.capacity}</p>
                  <div className="h-px w-full bg-brand-800 my-4" />
                  <p className="text-brand-200 leading-relaxed text-sm md:text-base mb-6">
                    {machine.description}
                  </p>

                  {/* Machine Specifications */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-brand-300 mb-3">Technical Specifications</h4>
                    <ul className="space-y-2">
                      {machine.specifications.map((spec, index) => (
                        <li key={index} className="text-brand-200 text-sm flex items-start">
                          <span className="text-brand-500 mr-2">•</span>
                          {spec}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <button
                      onClick={() => setSelectedMachine(null)}
                      className="w-full bg-brand-700 hover:bg-brand-600 text-white py-3 rounded-lg font-medium transition-colors"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
