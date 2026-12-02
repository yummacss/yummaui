import {
	IconArrowBackUp,
	IconRefresh,
	IconArrowUpRight,
	IconBook,
	IconBrandGithub,
	IconBrandX,
	IconCheck,
	IconChevronDown,
	IconChevronLeft,
	IconChevronRight,
	IconChevronUp,
	IconCodeCircle,
	IconCopy,
	IconCornerDownLeft,
	IconCube,
	IconDeviceDesktop,
	IconDiamond,
	IconFile,
	IconFolder,
	IconLetterT,
	IconLogout,
	IconMarkdown,
	IconMoon,
	IconPalette,
	IconPlus,
	IconPointFilled,
	IconSearch,
	IconSettings,
	IconSettings2,
	IconSparkles,
	IconSun,
	IconTerminal2,
	IconWorld,
	IconX,
	type Icon,
	type IconProps,
} from "@tabler/icons-react";

// a 1.5 stroke: Tabler's 2 reads heavy at 16px. See the notes, "Icons at 16px".
const line = (Glyph: Icon) => {
	const Line = (props: IconProps) => <Glyph stroke={1.5} {...props} />;
	return Line;
};

export const ArrowUpRight = line(IconArrowUpRight);
export const Check = line(IconCheck);
export const Close = line(IconX);
export const Code = line(IconCodeCircle);
export const ComponentSolid = line(IconCube);
export const Copy = line(IconCopy);
export const Desktop = line(IconDeviceDesktop);
export const Diamond = line(IconDiamond);
export const FileMd = line(IconMarkdown);
export const Folder = line(IconFolder);
export const Gear = line(IconSettings);
export const Globe = line(IconWorld);
export const GitHub = line(IconBrandGithub);
export const LogOut = line(IconLogout);
export const Moon = line(IconMoon);
export const LongArrowDownLeftSolid = line(IconCornerDownLeft);
export const NavArrowDown = line(IconChevronDown);
export const NavArrowLeft = line(IconChevronLeft);
export const NavArrowRight = line(IconChevronRight);
export const NavArrowUp = line(IconChevronUp);
export const OpenBook = line(IconBook);
export const Page = line(IconFile);
export const Palette = line(IconPalette);
export const Plus = line(IconPlus);
export const Point = line(IconPointFilled);
export const Search = line(IconSearch);
export const Settings2 = line(IconSettings2);
export const Sparkles = line(IconSparkles);
export const Sun = line(IconSun);
export const Terminal = line(IconTerminal2);
export const TextLayer = line(IconLetterT);
export const Twitter = line(IconBrandX);
export const Undo = line(IconArrowBackUp);
export const Refresh = line(IconRefresh);
