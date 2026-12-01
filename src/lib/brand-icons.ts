// Icons for the laptop brand pages (Lenovo / HP templates). Picked from the WordPress words only.
import AppWindow from '@lucide/astro/icons/app-window';
import Bug from '@lucide/astro/icons/bug';
import CircuitBoard from '@lucide/astro/icons/circuit-board';
import Cpu from '@lucide/astro/icons/cpu';
import DatabaseBackup from '@lucide/astro/icons/database-backup';
import Disc from '@lucide/astro/icons/disc';
import Droplets from '@lucide/astro/icons/droplets';
import Fan from '@lucide/astro/icons/fan';
import Gauge from '@lucide/astro/icons/gauge';
import HardDrive from '@lucide/astro/icons/hard-drive';
import Keyboard from '@lucide/astro/icons/keyboard';
import Laptop from '@lucide/astro/icons/laptop';
import MemoryStick from '@lucide/astro/icons/memory-stick';
import Monitor from '@lucide/astro/icons/monitor';
import MonitorX from '@lucide/astro/icons/monitor-x';
import MousePointer2 from '@lucide/astro/icons/mouse-pointer-2';
import PlugZap from '@lucide/astro/icons/plug-zap';
import Power from '@lucide/astro/icons/power';
import RefreshCw from '@lucide/astro/icons/refresh-cw';
import Thermometer from '@lucide/astro/icons/thermometer';
import Wind from '@lucide/astro/icons/wind';
import Wrench from '@lucide/astro/icons/wrench';
import Zap from '@lucide/astro/icons/zap';
import type { PartKey } from './brand';

type Icon = typeof Wrench;

const PART_ICONS: Record<PartKey, Icon> = {
  lcd: Monitor,
  inverter: Zap,
  keyboard: Keyboard,
  touchpad: MousePointer2,
  overheat: Thermometer,
  motherboard: CircuitBoard,
  dcjack: PlugZap,
};
/** Icon for a "###" part (fallback: a wrench). */
export const partIcon = (key?: PartKey): Icon => (key ? PART_ICONS[key] : Wrench);

/** Plain text of an HTML snippet. */
export const plainText = (html: string) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const ITEM_ICONS: [RegExp, Icon][] = [
  [/virus|spyware|popup/i, Bug],
  [/backup|transfer|rescue/i, DatabaseBackup],
  [/operating system/i, RefreshCw],
  [/slow/i, Gauge],
  [/blue screen|freezing/i, MonitorX],
  [/driver/i, Cpu],
  [/not turning on/i, Power],
  [/gpu|graphics/i, Cpu],
  [/motherboard|component/i, CircuitBoard],
  [/over heating|overheat/i, Fan],
  [/keyboard/i, Keyboard],
  [/power|jack/i, PlugZap],
  [/hinge|plastic|cover/i, Laptop],
  [/optical|dvd/i, Disc],
  [/memory/i, MemoryStick],
  [/liquid|spill/i, Droplets],
  [/dust|cleaning/i, Wind],
  [/hard drive/i, HardDrive],
  [/lcd|screen|display|backlight|bulb|monitor/i, Monitor],
];
/** Icon for a repair-list item (fallback: a wrench). */
export const itemIcon = (html: string): Icon => ITEM_ICONS.find(([re]) => re.test(plainText(html)))?.[1] ?? Wrench;
/** Icon for a whole repair list. */
export const listIcon = (kind: string): Icon => (kind === 'software' ? AppWindow : kind === 'hardware' ? Cpu : Wrench);
