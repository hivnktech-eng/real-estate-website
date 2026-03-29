"use client"

import { useRef, useState, useEffect } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Environment, OrbitControls, PerspectiveCamera, Text, Html, Sky, ContactShadows } from "@react-three/drei"
import { Suspense } from "react"
import { motion } from "framer-motion"
import type * as THREE from "three"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Bath,
  BedDouble,
  ChevronRight,
  Maximize2,
  Info,
  Camera,
  Compass,
  Sun,
  Moon,
  Download,
  Share2,
  Lightbulb,
  Play,
  Pause,
  SkipForward,
} from "lucide-react"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DetailedFurniture } from "@/components/DetailedFurniture" // Import DetailedFurniture

interface PropertyVirtualTourProps {
  propertyId: string
}

export function PropertyVirtualTour({ propertyId }: PropertyVirtualTourProps) {
  const [activeRoom, setActiveRoom] = useState("living-room")
  const [showMeasurements, setShowMeasurements] = useState(true)
  const [cameraPosition, setCameraPosition] = useState([0, 1.5, 5])
  const [zoom, setZoom] = useState(1)
  const [viewMode, setViewMode] = useState("3d") // "3d" or "floorplan"
  const [showTutorial, setShowTutorial] = useState(true)
  const [timeOfDay, setTimeOfDay] = useState("day") // "day" or "night"
  const [lightsOn, setLightsOn] = useState(true)
  const [furnitureStyle, setFurnitureStyle] = useState("luxury")
  const [showAnnotations, setShowAnnotations] = useState(true)
  const [showHotspots, setShowHotspots] = useState(true)
  const [isGuidedTour, setIsGuidedTour] = useState(false)
  const [tourStep, setTourStep] = useState(0)
  const [materialQuality, setMaterialQuality] = useState("high")

  const tourWaypoints = [
    { room: "living-room", position: [0, 1.5, 5], label: "Welcome to the Living Room" },
    { room: "kitchen", position: [5, 1.5, 0], label: "Explore the Modern Kitchen" },
    { room: "master-bedroom", position: [0, 1.5, -5], label: "Master Bedroom with En-suite" },
    { room: "bathroom", position: [-5, 1.5, 0], label: "Luxurious Bathroom" },
    { room: "terrace", position: [0, 3, 5], label: "Private Terrace with Views" },
  ]

  useEffect(() => {
    // Hide tutorial after 10 seconds
    const timer = setTimeout(() => {
      setShowTutorial(false)
    }, 10000)

    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (isGuidedTour && tourStep < tourWaypoints.length) {
      const waypoint = tourWaypoints[tourStep]
      setActiveRoom(waypoint.room)
      setCameraPosition(waypoint.position)
    }
  }, [isGuidedTour, tourStep])

  const startGuidedTour = () => {
    setIsGuidedTour(true)
    setTourStep(0)
  }

  const nextTourStep = () => {
    if (tourStep < tourWaypoints.length - 1) {
      setTourStep(tourStep + 1)
    } else {
      setIsGuidedTour(false)
      setTourStep(0)
    }
  }

  // In a real app, we would load different models based on propertyId
  return (
    <motion.div
      className="space-y-4"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Tabs value={activeRoom} onValueChange={setActiveRoom} className="overflow-x-auto">
          <TabsList className="h-auto p-1">
            <TabsTrigger value="living-room" className="text-xs sm:text-sm px-2 py-1.5 h-auto">
              Living Room
            </TabsTrigger>
            <TabsTrigger value="kitchen" className="text-xs sm:text-sm px-2 py-1.5 h-auto">
              Kitchen
            </TabsTrigger>
            <TabsTrigger value="master-bedroom" className="text-xs sm:text-sm px-2 py-1.5 h-auto">
              Master Bedroom
            </TabsTrigger>
            <TabsTrigger value="bathroom" className="text-xs sm:text-sm px-2 py-1.5 h-auto">
              Bathroom
            </TabsTrigger>
            <TabsTrigger value="garden" className="text-xs sm:text-sm px-2 py-1.5 h-auto">
              Garden
            </TabsTrigger>
            <TabsTrigger value="terrace" className="text-xs sm:text-sm px-2 py-1.5 h-auto">
              Terrace
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <div className="flex flex-wrap gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setViewMode(viewMode === "3d" ? "floorplan" : "3d")}
                >
                  {viewMode === "3d" ? <Compass className="h-4 w-4" /> : <Camera className="h-4 w-4" />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Toggle {viewMode === "3d" ? "Floor Plan" : "3D View"}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          <Button variant="outline" size="sm" onClick={() => setShowMeasurements(!showMeasurements)} className="h-9">
            <Maximize2 className="mr-2 h-4 w-4" />
            <span className="hidden sm:inline">{showMeasurements ? "Hide" : "Show"} Measurements</span>
          </Button>

          <Button
            variant={isGuidedTour ? "default" : "outline"}
            size="sm"
            onClick={isGuidedTour ? () => setIsGuidedTour(false) : startGuidedTour}
            className="h-9"
          >
            {isGuidedTour ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
            <span className="hidden sm:inline">{isGuidedTour ? "Stop" : "Guided"} Tour</span>
          </Button>
        </div>
      </div>

      <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
        {viewMode === "3d" ? (
          <Canvas shadows dpr={[1, 1.25]} performance={{ min: 0.5 }} gl={{ antialias: true }}>
            <Suspense fallback={null}>
              <PerspectiveCamera makeDefault position={cameraPosition} fov={50} zoom={zoom} />
              <ambientLight intensity={timeOfDay === "day" ? 0.6 : 0.1} />
              <hemisphereLight intensity={timeOfDay === "day" ? 0.6 : 0.15} color="#ffffff" groundColor="#666666" />
              {lightsOn && timeOfDay === "night" && (
                <>
                  <pointLight
                    position={[0, 3, 0]}
                    intensity={2}
                    color="#fff9e0"
                    distance={10}
                    decay={2}
                    castShadow
                    shadow-mapSize-width={512}
                    shadow-mapSize-height={512}
                  />
                  <pointLight position={[-3, 2, -3]} intensity={1.2} color="#fff9e0" distance={8} decay={2} />
                  <pointLight position={[3, 2, 3]} intensity={1.2} color="#fff9e0" distance={8} decay={2} />
                </>
              )}
              <directionalLight
                position={[10, 10, 5]}
                intensity={timeOfDay === "day" ? 1.5 : 0.25}
                castShadow
                shadow-mapSize-width={1024}
                shadow-mapSize-height={1024}
                shadow-camera-far={50}
                shadow-camera-left={-10}
                shadow-camera-right={10}
                shadow-camera-top={10}
                shadow-camera-bottom={-10}
                shadow-bias={-0.0001}
              />
              {timeOfDay === "day" && <Sky sunPosition={[100, 10, 100]} turbidity={8} rayleigh={2} />}
              <Room
                room={activeRoom}
                position={[0, 0, 0]}
                timeOfDay={timeOfDay}
                lightsOn={lightsOn}
                furnitureStyle={furnitureStyle}
                materialQuality={materialQuality}
              />
              <ContactShadows position={[0, 0, 0]} opacity={0.25} scale={20} blur={1.2} far={10} />
              <OrbitControls
                target={[0, 1, 0]}
                maxPolarAngle={Math.PI / 2}
                minDistance={2}
                maxDistance={15}
                enableDamping
                dampingFactor={0.05}
              />
              <Environment preset={timeOfDay === "day" ? "apartment" : "night"} />
            </Suspense>
          </Canvas>
        ) : (
          <div className="relative h-full w-full bg-white">
            <Image3D
              room={activeRoom}
              showMeasurements={showMeasurements}
              showAnnotations={showAnnotations}
              showHotspots={showHotspots}
            />
          </div>
        )}

        {showTutorial && (
          <div className="absolute top-4 left-0 right-0 flex justify-center z-10">
            <motion.div
              className="bg-[#3c2415]/90 text-[#ddd9ce] px-6 py-3 rounded-full backdrop-blur-sm text-sm border border-[#ddd9ce]/20"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="flex items-center gap-3">
                <Info className="h-5 w-5 text-[#ddd9ce]" />
                <span className="font-medium">Drag to rotate • Scroll to zoom • Click hotspots to explore</span>
              </div>
            </motion.div>
          </div>
        )}

        {isGuidedTour && (
          <div className="absolute top-4 left-4 z-10">
            <motion.div
              className="bg-[#3c2415]/90 text-[#ddd9ce] px-4 py-2 rounded-lg backdrop-blur-sm border border-[#ddd9ce]/20"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="flex items-center gap-2 mb-1">
                <Play className="h-4 w-4" />
                <span className="text-sm font-medium">Guided Tour</span>
              </div>
              <p className="text-xs">{tourWaypoints[tourStep]?.label}</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 bg-[#ddd9ce]/20 rounded-full h-1">
                  <div
                    className="bg-[#ddd9ce] h-1 rounded-full transition-all duration-500"
                    style={{ width: `${((tourStep + 1) / tourWaypoints.length) * 100}%` }}
                  />
                </div>
                <span className="text-xs">
                  {tourStep + 1}/{tourWaypoints.length}
                </span>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={nextTourStep}
                className="w-full mt-2 text-[#ddd9ce] hover:bg-[#ddd9ce]/10"
              >
                <SkipForward className="h-3 w-3 mr-1" />
                Next Stop
              </Button>
            </motion.div>
          </div>
        )}

        <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-4 rounded-md bg-[#3c2415]/80 p-3 backdrop-blur-sm border border-[#ddd9ce]/20">
          <span className="text-xs font-medium text-[#ddd9ce]">Zoom:</span>
          <Slider
            min={0.5}
            max={2}
            step={0.1}
            value={[zoom]}
            onValueChange={(value) => setZoom(value[0])}
            className="w-24 sm:w-32"
          />

          {viewMode === "3d" && (
            <div className="flex items-center gap-2 ml-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTimeOfDay(timeOfDay === "day" ? "night" : "day")}
                className="h-7 w-7 rounded-full bg-[#ddd9ce]/10 hover:bg-[#ddd9ce]/20 text-[#ddd9ce]"
              >
                {timeOfDay === "day" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>

              {timeOfDay === "night" && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setLightsOn(!lightsOn)}
                  className={`h-7 w-7 rounded-full ${lightsOn ? "bg-yellow-500/30 text-yellow-100" : "bg-[#ddd9ce]/10 text-[#ddd9ce]"} hover:bg-[#ddd9ce]/20`}
                >
                  <Lightbulb className="h-4 w-4" />
                </Button>
              )}
            </div>
          )}

          <div className="ml-auto flex flex-wrap gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setCameraPosition([0, 1.5, 5])}
              className="h-7 text-xs bg-[#ddd9ce]/10 text-[#ddd9ce] hover:bg-[#ddd9ce]/20"
            >
              Reset View
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                // Take screenshot functionality would go here
                alert("Screenshot saved!")
              }}
              className="h-7 text-xs bg-[#ddd9ce]/10 text-[#ddd9ce] hover:bg-[#ddd9ce]/20"
            >
              <Camera className="h-3 w-3 mr-1" />
              <span className="hidden sm:inline">Screenshot</span>
            </Button>

            <Button
              variant="secondary"
              size="sm"
              className="h-7 text-xs bg-[#ddd9ce]/10 text-[#ddd9ce] hover:bg-[#ddd9ce]/20"
            >
              <Share2 className="h-3 w-3 mr-1" />
              <span className="hidden sm:inline">Share</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <BedDouble className="h-5 w-5 text-primary" />
              <h3 className="font-medium">Room Dimensions</h3>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-muted-foreground">Width:</span> 20 ft
              </div>
              <div>
                <span className="text-muted-foreground">Length:</span> 16 ft
              </div>
              <div>
                <span className="text-muted-foreground">Height:</span> 10 ft
              </div>
              <div>
                <span className="text-muted-foreground">Area:</span> 320 sq ft
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
              {["North", "East", "South", "West"].map((direction) => (
                <Button
                  key={direction}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    switch (direction) {
                      case "North":
                        setCameraPosition([0, 1.5, -5])
                        break
                      case "East":
                        setCameraPosition([5, 1.5, 0])
                        break
                      case "South":
                        setCameraPosition([0, 1.5, 5])
                        break
                      case "West":
                        setCameraPosition([-5, 1.5, 0])
                        break
                    }
                  }}
                  className="text-xs"
                >
                  {direction}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Bath className="h-5 w-5 text-primary" />
              <h3 className="font-medium">Room Features</h3>
            </div>
            <ul className="mt-2 space-y-1 text-sm">
              <li className="flex items-center gap-1">
                <ChevronRight className="h-3 w-3 text-primary" />
                {activeRoom === "living-room" && "Large windows with ocean view"}
                {activeRoom === "kitchen" && "Premium stainless steel appliances"}
                {activeRoom === "master-bedroom" && "Walk-in closet with custom shelving"}
                {activeRoom === "bathroom" && "Heated floors and towel racks"}
                {activeRoom === "garden" && "Landscaped garden with irrigation system"}
                {activeRoom === "terrace" && "Panoramic city views with lounge area"}
              </li>
              <li className="flex items-center gap-1">
                <ChevronRight className="h-3 w-3 text-primary" />
                {activeRoom === "living-room" && "Engineered hardwood flooring"}
                {activeRoom === "kitchen" && "Quartz countertops and island"}
                {activeRoom === "master-bedroom" && "Recessed lighting with dimmer controls"}
                {activeRoom === "bathroom" && "Double vanity with marble countertop"}
                {activeRoom === "garden" && "Outdoor kitchen and dining area"}
                {activeRoom === "terrace" && "Built-in planters and privacy screens"}
              </li>
              <li className="flex items-center gap-1">
                <ChevronRight className="h-3 w-3 text-primary" />
                {activeRoom === "living-room" && "Built-in entertainment center"}
                {activeRoom === "kitchen" && "Custom cabinetry with soft-close drawers"}
                {activeRoom === "master-bedroom" && "En-suite bathroom with soaking tub"}
                {activeRoom === "bathroom" && "Walk-in glass shower with rainfall head"}
                {activeRoom === "garden" && "Fire pit with seating area"}
                {activeRoom === "terrace" && "Weather-resistant furniture and decking"}
              </li>
            </ul>

            <div className="mt-4">
              <Badge variant="outline" className="mr-2 mb-2">
                Italian Marble
              </Badge>
              <Badge variant="outline" className="mr-2 mb-2">
                Smart Lighting
              </Badge>
              <Badge variant="outline" className="mr-2 mb-2">
                Sound System
              </Badge>
              <Badge variant="outline" className="mr-2 mb-2">
                Air Purifier
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <h3 className="font-medium mb-3">Visualization Options</h3>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="furniture-style">Furniture Style</Label>
                <Select value={furnitureStyle} onValueChange={setFurnitureStyle}>
                  <SelectTrigger className="w-[140px]" id="furniture-style">
                    <SelectValue placeholder="Select style" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="modern">Modern</SelectItem>
                    <SelectItem value="traditional">Traditional</SelectItem>
                    <SelectItem value="minimalist">Minimalist</SelectItem>
                    <SelectItem value="luxury">Luxury</SelectItem>
                    <SelectItem value="empty">Empty Space</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="material-quality">Render Quality</Label>
                <Select value={materialQuality} onValueChange={setMaterialQuality}>
                  <SelectTrigger className="w-[140px]" id="material-quality">
                    <SelectValue placeholder="Select quality" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High (HD)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="annotations">Show Annotations</Label>
                <Switch id="annotations" checked={showAnnotations} onCheckedChange={setShowAnnotations} />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="hotspots">Show Hotspots</Label>
                <Switch id="hotspots" checked={showHotspots} onCheckedChange={setShowHotspots} />
              </div>

              <div className="pt-2">
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  <Download className="mr-2 h-4 w-4" />
                  Download Floor Plan
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}

function MeasurementLabel({
  position,
  label,
  rotation = [0, 0, 0],
}: { position: [number, number, number]; label: string; rotation?: [number, number, number] }) {
  const { camera } = useThree()
  const textRef = useRef<THREE.Group>(null)

  useFrame(() => {
    if (textRef.current) {
      textRef.current.quaternion.copy(camera.quaternion)
    }
  })

  return (
    <group position={position} ref={textRef}>
      <mesh position={[0, 0, 0]}>
        <planeGeometry args={[1, 0.3]} />
        <meshBasicMaterial color="#ef4444" opacity={0.8} transparent />
      </mesh>
      <Text position={[0, 0, 0.01]} fontSize={0.15} color="#ffffff" anchorX="center" anchorY="middle">
        {label}
      </Text>
    </group>
  )
}

function Room({
  room,
  position,
  timeOfDay,
  lightsOn,
  furnitureStyle,
  materialQuality,
}: {
  room: string
  position: [number, number, number]
  timeOfDay: string
  lightsOn: boolean
  furnitureStyle: string
  materialQuality: string
}) {
  const groupRef = useRef<THREE.Group>(null)

  const roomColors = {
    "living-room": {
      walls: "#e8dcc8",
      floor: "#8b7355",
      ceiling: "#faf8f3",
      trim: "#f5f1ea",
      accent: "#c19a6b",
    },
    kitchen: {
      walls: "#f5f5f0",
      floor: "#78716c",
      ceiling: "#ffffff",
      trim: "#e5e5e0",
      accent: "#9ca3af",
    },
    "master-bedroom": {
      walls: "#d4c4b0",
      floor: "#6b5b4f",
      ceiling: "#f8f6f1",
      trim: "#e8dcc8",
      accent: "#a68a64",
    },
    bathroom: {
      walls: "#e0f2f1",
      floor: "#b0bec5",
      ceiling: "#ffffff",
      trim: "#cfd8dc",
      accent: "#90a4ae",
    },
    garden: {
      walls: "#e8f5e9",
      floor: "#4caf50",
      ceiling: "#e1f5fe",
      trim: "#c8e6c9",
      accent: "#66bb6a",
    },
    terrace: {
      walls: "#fff3e0",
      floor: "#8d6e63",
      ceiling: "#e3f2fd",
      trim: "#ffe0b2",
      accent: "#a1887f",
    },
  }

  const colors = roomColors[room as keyof typeof roomColors] || roomColors["living-room"]

  return (
    <group ref={groupRef} position={position}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial
          color={colors.floor}
          roughness={room === "bathroom" || room === "kitchen" ? 0.15 : 0.65}
          metalness={room === "bathroom" || room === "kitchen" ? 0.35 : 0.05}
          envMapIntensity={1.2}
        />
      </mesh>

      {(room === "bathroom" || room === "kitchen") && (
        <>
          {Array.from({ length: 10 }).map((_, i) => (
            <mesh key={`grid-h-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -10 + i * 2]} receiveShadow>
              <planeGeometry args={[20, 0.02]} />
              <meshStandardMaterial color="#333333" roughness={0.2} metalness={0.8} />
            </mesh>
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <mesh key={`grid-v-${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[-10 + i * 2, 0.005, 0]} receiveShadow>
              <planeGeometry args={[0.02, 20]} />
              <meshStandardMaterial color="#333333" roughness={0.2} metalness={0.8} />
            </mesh>
          ))}
        </>
      )}

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 5, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial color={colors.ceiling} roughness={0.85} metalness={0.02} />
      </mesh>

      {[
        { pos: [0, 2.5, -10], rot: [0, 0, 0], size: [20, 5, 0.2] },
        { pos: [0, 2.5, 10], rot: [0, Math.PI, 0], size: [20, 5, 0.2] },
        { pos: [-10, 2.5, 0], rot: [0, Math.PI / 2, 0], size: [20, 5, 0.2] },
        { pos: [10, 2.5, 0], rot: [0, -Math.PI / 2, 0], size: [20, 5, 0.2] },
      ].map((wall, i) => (
        <group key={`wall-${i}`}>
          <mesh position={wall.pos} rotation={wall.rot} castShadow receiveShadow>
            <boxGeometry args={wall.size} />
            <meshStandardMaterial color={colors.walls} roughness={0.75} metalness={0.02} />
          </mesh>
          {/* Baseboard */}
          <mesh position={[wall.pos[0], 0.15, wall.pos[2]]} rotation={wall.rot}>
            <boxGeometry args={[wall.size[0], 0.3, 0.1]} />
            <meshStandardMaterial color={colors.trim} roughness={0.4} metalness={0.15} />
          </mesh>
          {/* Crown molding */}
          <mesh position={[wall.pos[0], 4.85, wall.pos[2]]} rotation={wall.rot}>
            <boxGeometry args={[wall.size[0], 0.25, 0.12]} />
            <meshStandardMaterial color={colors.trim} roughness={0.35} metalness={0.18} />
          </mesh>
        </group>
      ))}

      {room === "living-room" && (
        <>
          <DetailedFurniture type="sofa" style={furnitureStyle} position={[0, 0, -5]} />
          <DetailedFurniture type="coffee-table" style={furnitureStyle} position={[0, 0, -2.5]} />
          <DetailedFurniture type="tv-stand" style={furnitureStyle} position={[0, 0, 5]} />
          <DetailedFurniture type="lamp" style={furnitureStyle} position={[-3, 0, -5.5]} />
          <DetailedFurniture type="lamp" style={furnitureStyle} position={[3, 0, -5.5]} />
          <DetailedFurniture type="plant" style={furnitureStyle} position={[-6, 0, -6]} />
          <DetailedFurniture type="plant" style={furnitureStyle} position={[6, 0, -6]} />
          <DetailedFurniture type="rug" style={furnitureStyle} position={[0, 0, -3]} />
          <DetailedFurniture type="artwork" style={furnitureStyle} position={[0, 3, -9.8]} />
          <DetailedFurniture type="chair" style={furnitureStyle} position={[-4, 0, -2]} />
          <DetailedFurniture type="chair" style={furnitureStyle} position={[4, 0, -2]} />
          <DetailedFurniture type="curtain" style={furnitureStyle} position={[-9, 2.5, 5]} />
          <DetailedFurniture type="curtain" style={furnitureStyle} position={[9, 2.5, 5]} />
        </>
      )}

      {room === "kitchen" && (
        <>
          {/* Kitchen cabinets with realistic finish */}
          <mesh position={[-7, 1.5, -8]} castShadow receiveShadow>
            <boxGeometry args={[5, 3, 1]} />
            <meshStandardMaterial color="#4a2f1a" roughness={0.25} metalness={0.3} envMapIntensity={1.2} />
          </mesh>
          {/* Countertop with marble/granite */}
          <mesh position={[-7, 3.05, -8]} castShadow receiveShadow>
            <boxGeometry args={[5.2, 0.1, 1.2]} />
            <meshStandardMaterial color="#e8dcc8" roughness={0.15} metalness={0.45} envMapIntensity={1.5} />
          </mesh>
          {/* Kitchen island */}
          <mesh position={[0, 1.5, 0]} castShadow receiveShadow>
            <boxGeometry args={[3, 3, 2]} />
            <meshStandardMaterial color="#5a3a1a" roughness={0.3} metalness={0.25} />
          </mesh>
          <mesh position={[0, 3.05, 0]} castShadow>
            <boxGeometry args={[3.2, 0.1, 2.2]} />
            <meshStandardMaterial color="#d4c4b0" roughness={0.12} metalness={0.5} />
          </mesh>
          {/* Stainless steel appliances */}
          <mesh position={[7, 2, -8]} castShadow>
            <boxGeometry args={[1.5, 4, 1]} />
            <meshStandardMaterial color="#9e9e9e" roughness={0.2} metalness={0.9} envMapIntensity={2} />
          </mesh>
          <DetailedFurniture type="lamp" style={furnitureStyle} position={[0, 3, 0]} />
          <DetailedFurniture type="plant" style={furnitureStyle} position={[6, 0, 6]} />
          <DetailedFurniture type="chair" style={furnitureStyle} position={[-1.5, 0, 1]} />
          <DetailedFurniture type="chair" style={furnitureStyle} position={[1.5, 0, 1]} />
        </>
      )}

      {room === "master-bedroom" && (
        <>
          {/* King-size bed with realistic materials */}
          <mesh position={[0, 0.7, -6]} castShadow receiveShadow>
            <boxGeometry args={[4, 1.4, 5]} />
            <meshStandardMaterial color="#6b4423" roughness={0.82} metalness={0.02} />
          </mesh>
          {/* Mattress and bedding */}
          <mesh position={[0, 1.5, -6]} castShadow>
            <boxGeometry args={[3.8, 0.3, 4.8]} />
            <meshStandardMaterial color="#f5f1ea" roughness={0.88} metalness={0.01} />
          </mesh>
          {/* Pillows */}
          {[-1, 0, 1].map((x, i) => (
            <mesh key={`pillow-${i}`} position={[x, 1.75, -7.5]} castShadow>
              <boxGeometry args={[0.6, 0.2, 0.4]} />
              <meshStandardMaterial color="#e8dcc8" roughness={0.85} />
            </mesh>
          ))}
          <DetailedFurniture type="lamp" style={furnitureStyle} position={[-2.5, 0.8, -6]} />
          <DetailedFurniture type="lamp" style={furnitureStyle} position={[2.5, 0.8, -6]} />
          <DetailedFurniture type="plant" style={furnitureStyle} position={[-6, 0, -6]} />
          <DetailedFurniture type="plant" style={furnitureStyle} position={[6, 0, 6]} />
          <DetailedFurniture type="rug" style={furnitureStyle} position={[0, 0, -2]} />
          <DetailedFurniture type="artwork" style={furnitureStyle} position={[0, 3, -9.8]} />
          <DetailedFurniture type="chair" style={furnitureStyle} position={[-5, 0, 3]} />
          <DetailedFurniture type="curtain" style={furnitureStyle} position={[-9, 2.5, 5]} />
          <DetailedFurniture type="curtain" style={furnitureStyle} position={[9, 2.5, 5]} />
        </>
      )}

      {room === "bathroom" && (
        <>
          {/* Bathtub with ceramic finish */}
          <mesh position={[-6, 0.5, -6]} castShadow receiveShadow>
            <boxGeometry args={[3, 1, 1.5]} />
            <meshStandardMaterial color="#f5f5f5" roughness={0.1} metalness={0.6} envMapIntensity={2} />
          </mesh>
          {/* Sink vanity */}
          <mesh position={[6, 1, -6]} castShadow receiveShadow>
            <boxGeometry args={[2, 2, 0.8]} />
            <meshStandardMaterial color="#4a2f1a" roughness={0.28} metalness={0.3} />
          </mesh>
          {/* Marble countertop */}
          <mesh position={[6, 2.05, -6]} castShadow>
            <boxGeometry args={[2.1, 0.1, 0.9]} />
            <meshStandardMaterial color="#f5f5dc" roughness={0.08} metalness={0.55} envMapIntensity={1.8} />
          </mesh>
          {/* Sink bowl */}
          <mesh position={[6, 2.2, -6]} castShadow>
            <cylinderGeometry args={[0.25, 0.22, 0.15, 32]} />
            <meshStandardMaterial color="#ffffff" roughness={0.05} metalness={0.75} />
          </mesh>
          {/* Mirror with realistic reflection */}
          <mesh position={[6, 3.5, -7.9]} receiveShadow>
            <planeGeometry args={[1.5, 2]} />
            <meshStandardMaterial color="#ffffff" roughness={0.01} metalness={0.99} envMapIntensity={3} />
          </mesh>
          {/* Shower enclosure */}
          <mesh position={[-6, 2.5, 6]} castShadow>
            <boxGeometry args={[2, 5, 2]} />
            <meshPhysicalMaterial
              color="#f0f0f0"
              transparent
              opacity={0.3}
              roughness={0.05}
              metalness={0.1}
              transmission={0.8}
              thickness={0.5}
            />
          </mesh>
          <DetailedFurniture type="plant" style={furnitureStyle} position={[8, 2, -5]} />
          <DetailedFurniture type="lamp" style={furnitureStyle} position={[6, 2, -4]} />
        </>
      )}

      {lightsOn && (
        <>
          <pointLight position={[0, 4.5, 0]} intensity={0.8} distance={15} color="#fff9e0" decay={2} />
          <spotLight
            position={[0, 4.8, 0]}
            angle={Math.PI / 3}
            penumbra={0.5}
            intensity={0.6}
            color="#fff9e0"
            castShadow
            shadow-mapSize-width={512}
            shadow-mapSize-height={512}
          />
        </>
      )}
    </group>
  )
}

function Image3D({
  room,
  showMeasurements,
  showAnnotations,
  showHotspots,
}: {
  room: string
  showMeasurements: boolean
  showAnnotations: boolean
  showHotspots: boolean
}) {
  return (
    <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#ddd9ce] to-[#3c2415]/10 p-4">
      <div className="text-center">
        <Compass className="mx-auto h-12 w-12 text-[#3c2415]/40 mb-3" />
        <p className="text-[#3c2415]/60">Floor plan view - Coming soon</p>
      </div>
    </div>
  )
}

function Hotspot({
  position,
  label,
  room,
  activeRoom,
}: {
  position: [number, number, number]
  label: string
  room: string
  activeRoom: string
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current && room === activeRoom) {
      meshRef.current.rotation.y = state.clock.elapsedTime
    }
  })

  if (room !== activeRoom) return null

  return (
    <group position={position}>
      <mesh ref={meshRef} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial
          color={hovered ? "#d4af37" : "#3c2415"}
          emissive={hovered ? "#d4af37" : "#3c2415"}
          emissiveIntensity={0.5}
          transparent
          opacity={0.8}
        />
      </mesh>
      {hovered && (
        <Html center>
          <div className="bg-[#3c2415] text-[#ddd9ce] px-3 py-1.5 rounded-md text-sm whitespace-nowrap border border-[#ddd9ce]/20">
            {label}
          </div>
        </Html>
      )}
    </group>
  )
}
