"use client"

import { useEffect, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Environment, PerspectiveCamera, PointerLockControls, Text, Html, Sky, ContactShadows } from "@react-three/drei"
import { Suspense } from "react"
import { motion } from "framer-motion"
import * as THREE from "three"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChevronLeft, ChevronRight, Info, Navigation, MapIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Progress } from "@/components/ui/progress"
import { DetailedFurniture } from "./DetailedFurniture"

interface PropertyWalkthroughProps {
  propertyId: string
}

export function PropertyWalkthrough({ propertyId }: PropertyWalkthroughProps) {
  const [started, setStarted] = useState(false)
  const [showMeasurements, setShowMeasurements] = useState(true)
  const [currentRoom, setCurrentRoom] = useState("Entrance")
  const [showTutorial, setShowTutorial] = useState(true)
  const [timeOfDay, setTimeOfDay] = useState("day")
  const [soundEnabled, setSoundEnabled] = useState(false)
  const [showHotspots, setShowHotspots] = useState(true)
  const [viewQuality, setViewQuality] = useState("high")
  const [walkSpeed, setWalkSpeed] = useState(1)
  const [viewMode, setViewMode] = useState("first-person")
  const [showMinimap, setShowMinimap] = useState(true)
  const [showWaypoints, setShowWaypoints] = useState(true)
  const [explorationProgress, setExplorationProgress] = useState(0)

  const rooms = ["Entrance", "Living Room", "Kitchen", "Master Bedroom", "Bathroom", "Hallway", "Garden"]
  const [visitedRooms, setVisitedRooms] = useState<Set<string>>(new Set())

  useEffect(() => {
    const newVisited = new Set(visitedRooms)
    newVisited.add(currentRoom)
    setVisitedRooms(newVisited)
    setExplorationProgress((newVisited.size / rooms.length) * 100)
  }, [currentRoom])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Navigation className="h-5 w-5 text-[#3c2415]" />
          <span className="font-medium text-[#3c2415]">Current Location: {currentRoom}</span>
          <Badge variant="outline" className="ml-2">
            {visitedRooms.size}/{rooms.length} Rooms Explored
          </Badge>
        </div>
        <div className="flex flex-wrap gap-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button variant="outline" size="sm" onClick={() => setShowMeasurements(!showMeasurements)}>
                  <MapIcon className="mr-2 h-4 w-4" />
                  <span className="hidden sm:inline">{showMeasurements ? "Hide" : "Show"} Measurements</span>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Toggle room measurements and information</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {!started && (
            <Button
              size="sm"
              onClick={() => setStarted(true)}
              className="bg-[#3c2415] text-[#ddd9ce] hover:bg-[#3c2415]/90"
            >
              Start Walkthrough
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#3c2415] font-medium">Exploration Progress</span>
          <span className="text-[#3c2415]/60">{Math.round(explorationProgress)}%</span>
        </div>
        <Progress value={explorationProgress} className="h-2" />
      </div>

      <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-[#3c2415]/20">
        {!started ? (
          <div className="flex h-full flex-col items-center justify-center bg-[#ddd9ce]/50 p-8 text-center">
            <Navigation className="h-16 w-16 text-[#3c2415] mb-4" />
            <h3 className="mb-2 text-xl font-bold text-[#3c2415]">Interactive Walkthrough</h3>
            <p className="mb-6 max-w-md text-[#3c2415]/80">
              Experience this property in immersive first-person view. Use WASD keys to move and mouse to look around.
              Explore at your own pace with enhanced navigation aids.
            </p>
            <Button
              size="lg"
              onClick={() => setStarted(true)}
              className="bg-[#3c2415] text-[#ddd9ce] hover:bg-[#3c2415]/90"
            >
              Start Walkthrough
            </Button>
          </div>
        ) : (
          <Canvas shadows dpr={[1, 1.5]} performance={{ min: 0.5 }} gl={{ antialias: true, alpha: false }}>
            <Suspense fallback={null}>
              <WalkthroughScene
                showMeasurements={showMeasurements}
                onRoomChange={setCurrentRoom}
                timeOfDay={timeOfDay}
                walkSpeed={walkSpeed}
                viewMode={viewMode}
                showHotspots={showHotspots}
                showWaypoints={showWaypoints}
              />
              <Environment preset={timeOfDay === "day" ? "apartment" : "night"} />
              {timeOfDay === "day" && <Sky sunPosition={[100, 10, 100]} turbidity={8} rayleigh={2} />}
            </Suspense>
          </Canvas>
        )}

        {started && showTutorial && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-20">
            <div className="max-w-md rounded-lg bg-[#ddd9ce] p-6 text-center border-2 border-[#3c2415]">
              <h3 className="mb-4 text-xl font-bold text-[#3c2415]">How to Navigate</h3>
              <div className="mb-6 grid grid-cols-2 gap-4 text-left">
                <div className="bg-white/50 p-3 rounded-lg">
                  <Badge variant="outline" className="mb-2 bg-[#3c2415] text-[#ddd9ce]">
                    Movement
                  </Badge>
                  <p className="text-sm text-[#3c2415]/80">
                    Use <strong className="text-[#3c2415]">W, A, S, D</strong> keys to move
                  </p>
                </div>
                <div className="bg-white/50 p-3 rounded-lg">
                  <Badge variant="outline" className="mb-2 bg-[#3c2415] text-[#ddd9ce]">
                    Look Around
                  </Badge>
                  <p className="text-sm text-[#3c2415]/80">
                    <strong className="text-[#3c2415]">Click screen</strong> then move mouse
                  </p>
                </div>
                <div className="bg-white/50 p-3 rounded-lg">
                  <Badge variant="outline" className="mb-2 bg-[#3c2415] text-[#ddd9ce]">
                    Run
                  </Badge>
                  <p className="text-sm text-[#3c2415]/80">
                    Hold <strong className="text-[#3c2415]">Shift</strong> key to run faster
                  </p>
                </div>
                <div className="bg-white/50 p-3 rounded-lg">
                  <Badge variant="outline" className="mb-2 bg-[#3c2415] text-[#ddd9ce]">
                    Exit
                  </Badge>
                  <p className="text-sm text-[#3c2415]/80">
                    Press <strong className="text-[#3c2415]">ESC</strong> to unlock mouse
                  </p>
                </div>
              </div>
              <Button
                onClick={() => setShowTutorial(false)}
                className="bg-[#3c2415] text-[#ddd9ce] hover:bg-[#3c2415]/90"
              >
                Got it! Let's Explore
              </Button>
            </div>
          </div>
        )}

        {started && !showTutorial && (
          <div className="absolute top-4 left-0 right-0 flex justify-center z-10 pointer-events-none">
            <motion.div
              className="bg-[#3c2415]/90 text-[#ddd9ce] px-6 py-3 rounded-full backdrop-blur-sm text-sm border border-[#ddd9ce]/20"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-4">
                <Info className="h-5 w-5 text-[#ddd9ce]" />
                <span className="font-medium">Click to lock mouse • WASD to move • Shift to run • ESC to exit</span>
              </div>
            </motion.div>
          </div>
        )}

        {started && showMinimap && (
          <div className="absolute top-4 right-4 z-10">
            <motion.div
              className="bg-[#3c2415]/90 backdrop-blur-sm p-3 rounded-lg border border-[#ddd9ce]/20"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="flex items-center gap-2 mb-2">
                <MapIcon className="h-4 w-4 text-[#ddd9ce]" />
                <span className="text-xs font-medium text-[#ddd9ce]">Property Map</span>
              </div>
              <div className="w-32 h-32 bg-[#ddd9ce]/20 rounded relative">
                {/* Simple map representation */}
                <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-0.5 p-1">
                  {rooms.slice(0, 6).map((room, i) => (
                    <div
                      key={i}
                      className={`rounded-sm ${
                        currentRoom === room
                          ? "bg-[#d4af37]"
                          : visitedRooms.has(room)
                            ? "bg-[#ddd9ce]/60"
                            : "bg-[#ddd9ce]/20"
                      }`}
                      title={room}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {started && (
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center gap-4 rounded-md bg-[#3c2415]/90 p-3 backdrop-blur-sm border border-[#ddd9ce]/20">
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTimeOfDay(timeOfDay === "day" ? "night" : "day")}
                className="h-7 w-7 rounded-full bg-[#ddd9ce]/10 hover:bg-[#ddd9ce]/20 text-[#ddd9ce]"
              >
                {timeOfDay === "day" ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="h-7 w-7 rounded-full bg-[#ddd9ce]/10 hover:bg-[#ddd9ce]/20 text-[#ddd9ce]"
              >
                {soundEnabled ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowMinimap(!showMinimap)}
                className="h-7 w-7 rounded-full bg-[#ddd9ce]/10 hover:bg-[#ddd9ce]/20 text-[#ddd9ce]"
              >
                <MapIcon className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-[#ddd9ce]">Speed:</span>
              <Slider
                min={0.5}
                max={2}
                step={0.1}
                value={[walkSpeed]}
                onValueChange={(value) => setWalkSpeed(value[0])}
                className="w-24"
              />
            </div>

            <div className="ml-auto flex flex-wrap gap-2">
              <Button
                variant="secondary"
                size="sm"
                className="h-7 text-xs bg-[#ddd9ce]/10 text-[#ddd9ce] hover:bg-[#ddd9ce]/20"
                onClick={() => setViewMode(viewMode === "first-person" ? "third-person" : "first-person")}
              >
                {viewMode === "first-person" ? "3rd Person" : "1st Person"}
              </Button>

              <Button
                variant="secondary"
                size="sm"
                className="h-7 text-xs bg-[#ddd9ce]/10 text-[#ddd9ce] hover:bg-[#ddd9ce]/20"
              >
                <MapIcon className="h-3 w-3 mr-1" />
                <span className="hidden sm:inline">Screenshot</span>
              </Button>
            </div>
          </div>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="p-4">
            <h3 className="mb-2 font-medium text-[#3c2415]">Controls</h3>
            <ul className="space-y-1 text-sm text-[#3c2415]/80">
              <li>
                <strong className="text-[#3c2415]">W, A, S, D</strong> - Move forward, left, backward, right
              </li>
              <li>
                <strong className="text-[#3c2415]">Mouse</strong> - Look around (click to lock)
              </li>
              <li>
                <strong className="text-[#3c2415]">Shift</strong> - Run faster
              </li>
              <li>
                <strong className="text-[#3c2415]">ESC</strong> - Release mouse lock
              </li>
              <li>
                <strong className="text-[#3c2415]">Tab</strong> - Toggle minimap
              </li>
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <h3 className="mb-2 font-medium text-[#3c2415]">Room Information</h3>
            <div className="space-y-1 text-sm">
              <p>
                <span className="text-[#3c2415]/60">Name:</span> <span className="text-[#3c2415]">{currentRoom}</span>
              </p>
              <p>
                <span className="text-[#3c2415]/60">Dimensions:</span>{" "}
                <span className="text-[#3c2415]">
                  {currentRoom === "Living Room"
                    ? "20' x 16'"
                    : currentRoom === "Kitchen"
                      ? "15' x 12'"
                      : currentRoom === "Master Bedroom"
                        ? "18' x 14'"
                        : currentRoom === "Bathroom"
                          ? "10' x 8'"
                          : "Varies"}
                </span>
              </p>
              <p>
                <span className="text-[#3c2415]/60">Ceiling Height:</span> <span className="text-[#3c2415]">10'</span>
              </p>
              <p>
                <span className="text-[#3c2415]/60">Flooring:</span>{" "}
                <span className="text-[#3c2415]">
                  {currentRoom === "Living Room"
                    ? "Hardwood"
                    : currentRoom === "Kitchen"
                      ? "Tile"
                      : currentRoom === "Master Bedroom"
                        ? "Carpet"
                        : currentRoom === "Bathroom"
                          ? "Heated Tile"
                          : "Varies"}
                </span>
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <h3 className="mb-2 font-medium text-[#3c2415]">Visualization Options</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="quality">Render Quality</Label>
                <Select value={viewQuality} onValueChange={setViewQuality}>
                  <SelectTrigger className="w-[120px]" id="quality">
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
                <Label htmlFor="waypoints">Show Waypoints</Label>
                <Switch id="waypoints" checked={showWaypoints} onCheckedChange={setShowWaypoints} />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="hotspots">Show Hotspots</Label>
                <Switch id="hotspots" checked={showHotspots} onCheckedChange={setShowHotspots} />
              </div>

              <div className="pt-2">
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  <MapIcon className="mr-2 h-4 w-4" />
                  Download Tour Map
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function WalkthroughScene({
  showMeasurements,
  onRoomChange,
  timeOfDay,
  walkSpeed,
  viewMode,
  showHotspots,
  showWaypoints,
}: {
  showMeasurements: boolean
  onRoomChange: (room: string) => void
  timeOfDay: string
  walkSpeed: number
  viewMode: string
  showHotspots: boolean
  showWaypoints: boolean
}) {
  const controlsRef = useRef<any>(null)
  const [position, setPosition] = useState({ x: 0, z: 0 })

  useEffect(() => {
    const x = position.x
    const z = position.z

    // Check which room the player is in based on position
    if (x < -5 && z > 5) {
      onRoomChange("Living Room")
    } else if (x > 5 && z > 5) {
      onRoomChange("Kitchen")
    } else if (x < -5 && z < -5) {
      onRoomChange("Master Bedroom")
    } else if (x > 5 && z < -5) {
      onRoomChange("Bathroom")
    } else if (Math.abs(x) < 5 && Math.abs(z) < 5) {
      onRoomChange("Hallway")
    } else {
      onRoomChange("Entrance")
    }
  }, [position, onRoomChange])

  const roomColors = {
    "Living Room": { walls: "#e8dcc8", floor: "#8b7355", ceiling: "#faf8f3" },
    Kitchen: { walls: "#f5f5f0", floor: "#78716c", ceiling: "#ffffff" },
    "Master Bedroom": { walls: "#d4c4b0", floor: "#6b5b4f", ceiling: "#f8f6f1" },
    Bathroom: { walls: "#e0f2f1", floor: "#b0bec5", ceiling: "#ffffff" },
    Hallway: { walls: "#f5f1ea", floor: "#8b7355", ceiling: "#fafafa" },
  }

  return (
    <>
      <PerspectiveCamera
        makeDefault
        position={[0, viewMode === "first-person" ? 1.7 : 5, viewMode === "first-person" ? 0 : 10]}
        fov={75}
      />
      <FirstPersonControls />
      <Player onPositionChange={setPosition} walkSpeed={walkSpeed} />

      <ambientLight intensity={timeOfDay === "day" ? 0.5 : 0.1} />
      <hemisphereLight intensity={timeOfDay === "day" ? 0.7 : 0.15} color="#ffffff" groundColor="#444444" />
      <directionalLight
        position={[10, 10, 5]}
        intensity={timeOfDay === "day" ? 1.8 : 0.3}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
      />
      {timeOfDay === "night" && (
        <>
          <pointLight position={[0, 3, 0]} intensity={2.5} color="#fff9e0" distance={12} decay={2} castShadow />
          <pointLight position={[-7.5, 2.5, 7.5]} intensity={1.8} color="#fff9e0" distance={10} decay={2} />
          <pointLight position={[7.5, 2.5, 7.5]} intensity={1.8} color="#fff9e0" distance={10} decay={2} />
          <pointLight position={[-7.5, 2.5, -7.5]} intensity={1.8} color="#fff9e0" distance={10} decay={2} />
          <pointLight position={[7.5, 2.5, -7.5]} intensity={1.8} color="#fff9e0" distance={10} decay={2} />
          <spotLight position={[0, 5, 0]} angle={0.6} penumbra={0.5} intensity={1.2} castShadow />
        </>
      )}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#8b7355" roughness={0.65} metalness={0.02} envMapIntensity={0.6} />
      </mesh>

      {[
        { pos: [-7.5, 0.01, -7.5], color: "#d4c4b0", size: [7, 7] }, // Living room
        { pos: [7.5, 0.01, -7.5], color: "#c7b8a3", size: [7, 7] }, // Bedroom
        { pos: [-7.5, 0.01, 7.5], color: "#94a3b8", size: [7, 7] }, // Kitchen - ceramic tiles
        { pos: [7.5, 0.01, 7.5], color: "#e0e0e0", size: [7, 7] }, // Bathroom - white tiles
      ].map((floor, i) => (
        <mesh
          key={`floor-${i}`}
          rotation={[-Math.PI / 2, 0, 0]}
          position={floor.pos as [number, number, number]}
          receiveShadow
        >
          <planeGeometry args={floor.size as [number, number]} />
          <meshStandardMaterial
            color={floor.color}
            roughness={i === 2 || i === 3 ? 0.15 : 0.6}
            metalness={i === 2 || i === 3 ? 0.35 : 0.02}
          />
        </mesh>
      ))}

      {[
        { pos: [-7.5, 0.015, 7.5], room: "kitchen" },
        { pos: [7.5, 0.015, 7.5], room: "bathroom" },
      ].map((area, idx) => (
        <group key={`tiles-${idx}`}>
          {Array.from({ length: 8 }).map((_, i) => (
            <group key={`row-${i}`}>
              {/* Vertical grid lines */}
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[area.pos[0] - 3.5 + i, area.pos[1], area.pos[2]]}>
                <planeGeometry args={[0.02, 7]} />
                <meshStandardMaterial color="#999999" roughness={0.5} opacity={0.3} transparent />
              </mesh>
              {/* Horizontal grid lines */}
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[area.pos[0], area.pos[1], area.pos[2] - 3.5 + i]}>
                <planeGeometry args={[7, 0.02]} />
                <meshStandardMaterial color="#999999" roughness={0.5} opacity={0.3} transparent />
              </mesh>
            </group>
          ))}
        </group>
      ))}

      <ContactShadows position={[0, 0.005, 0]} opacity={0.4} scale={30} blur={2} far={10} />

      {[
        { pos: [-15, 5, 0], args: [0.25, 10, 30], color: "#f5f1ea" }, // West wall - warm beige
        { pos: [15, 5, 0], args: [0.25, 10, 30], color: "#f8f6f0" }, // East wall - light cream
        { pos: [0, 5, -15], args: [30, 10, 0.25], color: "#e8dcc8" }, // North wall - tan
        { pos: [0, 5, 15], args: [30, 10, 0.25], color: "#f2ebe0" }, // South wall - cream
      ].map((wall, i) => (
        <mesh key={`outer-wall-${i}`} position={wall.pos as [number, number, number]} castShadow receiveShadow>
          <boxGeometry args={wall.args as [number, number, number]} />
          <meshStandardMaterial color={wall.color} roughness={0.9} metalness={0.01} />
        </mesh>
      ))}

      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 10, 0]} receiveShadow>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#fdfbf7" roughness={0.95} metalness={0.0} />
      </mesh>

      <mesh position={[0, 5, 7.5]} castShadow receiveShadow>
        <boxGeometry args={[0.2, 10, 7]} />
        <meshStandardMaterial color="#f5f1ea" roughness={0.88} />
      </mesh>

      {/* Interior dividing walls with doorways */}
      {/* Vertical divider at x=0 */}
      <mesh position={[0, 5, 7.5]} castShadow receiveShadow>
        <boxGeometry args={[0.25, 10, 7]} />
        <meshStandardMaterial color="#f5f1ea" roughness={0.85} />
      </mesh>
      <mesh position={[0, 5, -7.5]} castShadow receiveShadow>
        <boxGeometry args={[0.25, 10, 7]} />
        <meshStandardMaterial color="#f5f1ea" roughness={0.85} />
      </mesh>
      <mesh position={[0, 8, 0]} castShadow receiveShadow>
        <boxGeometry args={[4, 4, 0.25]} />
        <meshStandardMaterial color="#f5f1ea" roughness={0.85} />
      </mesh>

      {/* Horizontal divider at z=0 */}
      <mesh position={[7.5, 5, 0]} castShadow receiveShadow>
        <boxGeometry args={[7, 10, 0.25]} />
        <meshStandardMaterial color="#f5f1ea" roughness={0.85} />
      </mesh>
      <mesh position={[-7.5, 5, 0]} castShadow receiveShadow>
        <boxGeometry args={[7, 10, 0.25]} />
        <meshStandardMaterial color="#f5f1ea" roughness={0.85} />
      </mesh>
      <mesh position={[0, 8, 0]} castShadow receiveShadow>
        <boxGeometry args={[4, 4, 0.25]} />
        <meshStandardMaterial color="#f5f1ea" roughness={0.85} />
      </mesh>

      {/* Door frames */}
      {[
        { pos: [0, 0, 2], rot: [0, 0, 0] },
        { pos: [0, 0, -2], rot: [0, 0, 0] },
        { pos: [2, 0, 0], rot: [0, Math.PI / 2, 0] },
        { pos: [-2, 0, 0], rot: [0, Math.PI / 2, 0] },
      ].map((door, i) => (
        <group
          key={`door-${i}`}
          position={door.pos as [number, number, number]}
          rotation={door.rot as [number, number, number]}
        >
          <mesh position={[-0.9, 2.5, 0]} castShadow>
            <boxGeometry args={[0.2, 5, 0.15]} />
            <meshStandardMaterial color="#8b6f47" roughness={0.5} metalness={0.2} />
          </mesh>
          <mesh position={[0.9, 2.5, 0]} castShadow>
            <boxGeometry args={[0.2, 5, 0.15]} />
            <meshStandardMaterial color="#8b6f47" roughness={0.5} metalness={0.2} />
          </mesh>
          <mesh position={[0, 5.1, 0]} castShadow>
            <boxGeometry args={[1.8, 0.2, 0.15]} />
            <meshStandardMaterial color="#8b6f47" roughness={0.5} metalness={0.2} />
          </mesh>
        </group>
      ))}

      {timeOfDay === "day" && (
        <>
          <group position={[-14.85, 3, 7.5]}>
            <mesh rotation={[0, Math.PI / 2, 0]}>
              <boxGeometry args={[4, 3.5, 0.15]} />
              <meshStandardMaterial color="#8b6f47" roughness={0.4} metalness={0.3} />
            </mesh>
            <mesh position={[0, 0, 0.08]} rotation={[0, Math.PI / 2, 0]}>
              <planeGeometry args={[3.7, 3.2]} />
              <meshPhysicalMaterial
                color="#88ccff"
                opacity={0.25}
                transparent
                roughness={0.05}
                metalness={0.1}
                transmission={0.9}
                thickness={0.5}
              />
            </mesh>
          </group>

          <group position={[14.85, 3, -7.5]}>
            <mesh rotation={[0, -Math.PI / 2, 0]}>
              <boxGeometry args={[4, 3.5, 0.15]} />
              <meshStandardMaterial color="#8b6f47" roughness={0.4} metalness={0.3} />
            </mesh>
            <mesh position={[0, 0, 0.08]} rotation={[0, -Math.PI / 2, 0]}>
              <planeGeometry args={[3.7, 3.2]} />
              <meshPhysicalMaterial
                color="#88ccff"
                opacity={0.25}
                transparent
                roughness={0.05}
                metalness={0.1}
                transmission={0.9}
                thickness={0.5}
              />
            </mesh>
          </group>
        </>
      )}

      {showWaypoints && (
        <>
          <Waypoint position={[-7.5, 1, 7.5]} label="Living Room" color="#3c2415" />
          <Waypoint position={[7.5, 1, 7.5]} label="Kitchen" color="#3c2415" />
          <Waypoint position={[-7.5, 1, -7.5]} label="Master Bedroom" color="#3c2415" />
          <Waypoint position={[7.5, 1, -7.5]} label="Bathroom" color="#3c2415" />
        </>
      )}

      {/* Living Room */}
      <DetailedFurniture type="sofa" style="luxury" position={[-7.5, 0, 9]} />
      <DetailedFurniture type="coffee-table" style="luxury" position={[-7.5, 0, 6.5]} />
      <DetailedFurniture type="tv-stand" style="luxury" position={[-7.5, 0, 3.5]} />
      <DetailedFurniture type="lamp" style="luxury" position={[-10, 0, 8]} />
      <DetailedFurniture type="lamp" style="luxury" position={[-5, 0, 8]} />
      <DetailedFurniture type="plant" style="luxury" position={[-12, 0, 10]} />
      <DetailedFurniture type="rug" style="luxury" position={[-7.5, 0, 7]} />
      <DetailedFurniture type="artwork" style="luxury" position={[-14.7, 3, 7.5]} />

      {/* Kitchen */}
      <DetailedFurniture type="plant" style="modern" position={[12, 0, 10]} />
      {/* Kitchen cabinets */}
      <mesh position={[7.5, 1, 3]} castShadow receiveShadow>
        <boxGeometry args={[6, 2, 0.8]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[7.5, 2.05, 3]} castShadow receiveShadow>
        <boxGeometry args={[6.2, 0.12, 0.9]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.2} metalness={0.7} />
      </mesh>
      {/* Overhead cabinets */}
      <mesh position={[7.5, 5, 3]} castShadow receiveShadow>
        <boxGeometry args={[6, 2, 0.6]} />
        <meshStandardMaterial color="#cbd5e0" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Master Bedroom */}
      <mesh position={[-7.5, 0.5, -7.5]} castShadow receiveShadow>
        <boxGeometry args={[3.5, 1, 4.5]} />
        <meshStandardMaterial color="#a67c52" roughness={0.8} />
      </mesh>
      {/* Headboard */}
      <mesh position={[-7.5, 1.5, -9.5]} castShadow receiveShadow>
        <boxGeometry args={[3.7, 2, 0.25]} />
        <meshStandardMaterial color="#8b6f47" roughness={0.6} metalness={0.2} />
      </mesh>
      <DetailedFurniture type="lamp" style="luxury" position={[-10, 0.7, -7.5]} />
      <DetailedFurniture type="lamp" style="luxury" position={[-5, 0.7, -7.5]} />
      <DetailedFurniture type="plant" style="luxury" position={[-12, 0, -5]} />
      <DetailedFurniture type="rug" style="luxury" position={[-7.5, 0, -6]} />
      <DetailedFurniture type="artwork" style="luxury" position={[-7.5, 3, -14.7]} />

      {/* Bathroom */}
      {/* Vanity */}
      <mesh position={[7.5, 0.5, -10]} castShadow receiveShadow>
        <boxGeometry args={[4, 1, 0.7]} />
        <meshStandardMaterial color="#80cbc4" roughness={0.3} metalness={0.3} />
      </mesh>
      <mesh position={[7.5, 1.02, -10]} castShadow receiveShadow>
        <boxGeometry args={[4.2, 0.1, 0.8]} />
        <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.8} />
      </mesh>
      {/* Mirror */}
      <mesh position={[7.5, 3, -10.4]}>
        <boxGeometry args={[3.5, 2.5, 0.05]} />
        <meshStandardMaterial color="#ffffff" roughness={0.05} metalness={0.95} />
      </mesh>
      {/* Bathtub */}
      <mesh position={[10, 0.4, -7.5]} castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.8, 4]} />
        <meshStandardMaterial color="#ffffff" roughness={0.15} metalness={0.8} />
      </mesh>
      <DetailedFurniture type="plant" style="modern" position={[5, 0, -12]} />

      {showMeasurements && (
        <>
          <MeasurementLabel position={[-7.5, 2.5, 7.5]} label="Living Room\n20' × 16'" />
          <MeasurementLabel position={[7.5, 2.5, 7.5]} label="Kitchen\n15' × 12'" />
          <MeasurementLabel position={[-7.5, 2.5, -7.5]} label="Master Bedroom\n18' × 14'" />
          <MeasurementLabel position={[7.5, 2.5, -7.5]} label="Bathroom\n10' × 8'" />
          <MeasurementLabel position={[0, 2.5, 0]} label="Hallway" />
        </>
      )}
    </>
  )
}

function FirstPersonControls() {
  const { camera, gl } = useThree()
  const controlsRef = useRef<any>()
  const [isLocked, setIsLocked] = useState(false)

  useEffect(() => {
    const canvas = gl.domElement

    const handleLock = () => {
      setIsLocked(true)
    }

    const handleUnlock = () => {
      setIsLocked(false)
    }

    const handleClick = () => {
      if (!isLocked && canvas && document.body.contains(canvas)) {
        // Check if element is still in DOM before requesting pointer lock
        try {
          canvas.requestPointerLock()
        } catch (error) {
          console.log("[v0] Pointer lock request failed:", error)
        }
      }
    }

    document.addEventListener("pointerlockchange", handleLock)
    document.addEventListener("pointerlockerror", handleUnlock)
    canvas.addEventListener("click", handleClick)

    return () => {
      document.removeEventListener("pointerlockchange", handleLock)
      document.removeEventListener("pointerlockerror", handleUnlock)
      canvas.removeEventListener("click", handleClick)
      // Exit pointer lock on cleanup if still locked
      if (document.pointerLockElement === canvas) {
        document.exitPointerLock()
      }
    }
  }, [gl, isLocked])

  return <PointerLockControls ref={controlsRef} />
}

function Waypoint({
  position,
  label,
  color,
}: {
  position: [number, number, number]
  label: string
  color: string
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.25
      meshRef.current.rotation.y = state.clock.elapsedTime * 1.5
    }
    if (ringRef.current) {
      ringRef.current.scale.x = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.2
      ringRef.current.scale.y = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.2
    }
  })

  return (
    <group position={position}>
      <mesh ref={meshRef} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)} castShadow>
        <coneGeometry args={[0.35, 0.7, 6]} />
        <meshStandardMaterial
          color={hovered ? "#d4af37" : color}
          emissive={hovered ? "#d4af37" : color}
          emissiveIntensity={hovered ? 0.8 : 0.5}
          transparent
          opacity={0.9}
        />
      </mesh>
      {/* Glowing ring at base */}
      <mesh ref={ringRef} position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.35, 0.5, 32]} />
        <meshBasicMaterial color="#ddd9ce" transparent opacity={0.7} />
      </mesh>
      {/* Vertical light beam */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.7, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.4} />
      </mesh>
      {hovered && (
        <Html center distanceFactor={8}>
          <div className="bg-[#3c2415] text-[#ddd9ce] px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap border-2 border-[#ddd9ce]/30 shadow-lg">
            {label}
          </div>
        </Html>
      )}
    </group>
  )
}

function MeasurementLabel({ position, label }: { position: [number, number, number]; label: string }) {
  return (
    <Text
      position={position}
      fontSize={0.35}
      color="#3c2415"
      anchorX="center"
      anchorY="middle"
      outlineWidth={0.02}
      outlineColor="#ddd9ce"
    >
      {label}
    </Text>
  )
}

function Player({
  onPositionChange,
  walkSpeed,
}: {
  onPositionChange: (pos: { x: number; z: number }) => void
  walkSpeed: number
}) {
  const { camera } = useThree()
  const velocity = useRef({ x: 0, y: 0, z: 0 })
  const keys = useRef({ w: false, a: false, s: false, d: false, shift: false })

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase()
      if (key === "w") keys.current.w = true
      if (key === "a") keys.current.a = true
      if (key === "s") keys.current.s = true
      if (key === "d") keys.current.d = true
      if (key === "shift") keys.current.shift = true
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase()
      if (key === "w") keys.current.w = false
      if (key === "a") keys.current.a = false
      if (key === "s") keys.current.s = false
      if (key === "d") keys.current.d = false
      if (key === "shift") keys.current.shift = false
    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
    }
  }, [])

  useFrame((state, delta) => {
    const speed = walkSpeed * (keys.current.shift ? 0.15 : 0.08)
    const direction = new THREE.Vector3()

    camera.getWorldDirection(direction)
    direction.y = 0
    direction.normalize()

    const right = new THREE.Vector3()
    right.crossVectors(camera.up, direction).normalize()

    // Smooth movement
    if (keys.current.w) {
      velocity.current.x += direction.x * speed
      velocity.current.z += direction.z * speed
    }
    if (keys.current.s) {
      velocity.current.x -= direction.x * speed
      velocity.current.z -= direction.z * speed
    }
    if (keys.current.a) {
      velocity.current.x += right.x * speed
      velocity.current.z += right.z * speed
    }
    if (keys.current.d) {
      velocity.current.x -= right.x * speed
      velocity.current.z -= right.z * speed
    }

    // Apply friction for smooth stopping
    velocity.current.x *= 0.85
    velocity.current.z *= 0.85

    // Boundary limits
    const newX = camera.position.x + velocity.current.x
    const newZ = camera.position.z + velocity.current.z

    if (Math.abs(newX) < 9.5) {
      camera.position.x = newX
    } else {
      velocity.current.x = 0
    }

    if (Math.abs(newZ) < 9.5) {
      camera.position.z = newZ
    } else {
      velocity.current.z = 0
    }

    onPositionChange({ x: camera.position.x, z: camera.position.z })
  })

  return null
}
