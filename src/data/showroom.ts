export interface ShowroomVehicle {
  id: string;
  order: number;
  name: string;
  category: string;
  modelPath: string;
  bayAngleDeg: number;
  /** Optional default yaw correction (radians) if a model faces an axis other than +Z / -Z */
  modelRotationY?: number;
}

/**
 * Approved five-vehicle showroom lineup mapped to local public GLB assets.
 * Order matches the final approved specification exactly.
 */
export const SHOWROOM_VEHICLES: ShowroomVehicle[] = [
  {
    id: "1940s-convertible-coupe",
    order: 1,
    name: "1940s Convertible Coupe",
    category: "Vintage Classic",
    modelPath: "/models/cars/1940s-convertible-coupe.glb",
    bayAngleDeg: 0,
  },
  {
    id: "rolls-royce-boat-tail",
    order: 2,
    name: "Rolls-Royce Boat Tail",
    category: "Ultra Luxury",
    modelPath: "/models/cars/rolls_royce_boat_tail.glb",
    bayAngleDeg: 72,
  },
  {
    id: "bmw-m4-g82",
    order: 3,
    name: "BMW M4 G82",
    category: "Modern Performance",
    modelPath: "/models/cars/bmw_m4_g82.glb",
    bayAngleDeg: 144,
  },
  {
    id: "pagani-huayra-r",
    order: 4,
    name: "Pagani Huayra R",
    category: "Exotic Hypercar",
    modelPath: "/models/cars/pagani_huayra_r.glb",
    bayAngleDeg: 216,
  },
  {
    id: "ferrari-roma",
    order: 5,
    name: "Ferrari Roma",
    category: "Grand Tourer",
    modelPath: "/models/cars/2020_ferrari_roma.glb",
    bayAngleDeg: 288,
  },
];
