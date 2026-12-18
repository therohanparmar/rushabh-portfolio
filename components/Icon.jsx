import {
  SiJavascript, SiNextdotjs, SiAngular, SiHtml5, SiCss, SiSass, SiTypo3, SiWordpress,
  SiNodedotjs, SiPostman, SiGit, SiGitlab, SiCursor, SiFigma,
} from "react-icons/si";
import {
  FaUniversalAccess, FaGaugeHigh, FaWandMagicSparkles, FaRobot, FaCode, FaEye, FaLayerGroup,
  FaServer, FaPenRuler, FaLinkedin, FaGithub, FaXTwitter, FaEnvelope, FaPhone, FaLocationDot,
  FaTrophy, FaGraduationCap, FaArrowUpRightFromSquare,
} from "react-icons/fa6";

// JSON refers to icons by these names. Add a line here to make a new one available.
const ICONS = {
  javascript: SiJavascript,
  nextjs: SiNextdotjs,
  angular: SiAngular,
  html: SiHtml5,
  css: SiCss,
  sass: SiSass,
  typo3: SiTypo3,
  wordpress: SiWordpress,
  nodejs: SiNodedotjs,
  postman: SiPostman,
  git: SiGit,
  gitlab: SiGitlab,
  cursor: SiCursor,
  figma: SiFigma,
  accessibility: FaUniversalAccess,
  speed: FaGaugeHigh,
  ai: FaWandMagicSparkles,
  robot: FaRobot,
  code: FaCode,
  eye: FaEye,
  layers: FaLayerGroup,
  server: FaServer,
  pen: FaPenRuler,
  linkedin: FaLinkedin,
  github: FaGithub,
  x: FaXTwitter,
  email: FaEnvelope,
  phone: FaPhone,
  location: FaLocationDot,
  trophy: FaTrophy,
  education: FaGraduationCap,
  live: FaArrowUpRightFromSquare,
};

// Decorative by default (aria-hidden); pass a label to make it meaningful.
export default function Icon({ name, label, className = "", style }) {
  const Cmp = ICONS[name] || FaCode;
  return label ? (
    <Cmp role="img" aria-label={label} className={className} style={style} />
  ) : (
    <Cmp aria-hidden="true" focusable="false" className={className} style={style} />
  );
}
