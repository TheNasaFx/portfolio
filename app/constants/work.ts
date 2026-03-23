import * as THREE from "three";
import { WorkTimelinePoint } from "../types";

export const WORK_TIMELINE: WorkTimelinePoint[] = [
  {
    point: new THREE.Vector3(0, 0, 0),
    year: '2025',
    title: 'Mind Symbol LLX',
    subtitle: 'Fullstack Developer',
    position: 'right',
  },
  {
    point: new THREE.Vector3(-4, -4, -3),
    year: '2026',
    title: 'Mongolian Tax Authority',
    subtitle: 'Software Engineer (Cooperation)',
    position: 'left',
  },
  {
    point: new THREE.Vector3(-3, -1, -6),
    year: new Date().toLocaleDateString('default', { year: 'numeric' }),
    title: '?',
    subtitle: '???',
    position: 'right',
  }
]