import { o as __toESM } from "../_runtime.mjs";
import { B as require_react, _ as Link, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as Bike, C as CircleUserRound, D as ChevronDown, E as ChevronLeft, M as Activity, O as Car, T as ChevronRight, _ as Maximize, a as Truck, b as Gauge, c as Square, d as RotateCcw, f as RefreshCw, g as Menu, h as Minimize2, i as Video, j as ArrowLeft, k as Bus, m as Minimize, n as ZoomOut, p as Plus, r as X, s as Trash2, t as ZoomIn, u as Search, v as Maximize2, w as CircleStop, x as Folder, y as Grid2x2 } from "../_libs/lucide-react.mjs";
import { a as useAppAccess, i as TrialChip, n as AccountPanel, t as AccessGate } from "./access-gate-CApu6A51.mjs";
import { a as CartesianGrid, c as Cell, i as XAxis, l as ResponsiveContainer, n as BarChart, o as Bar, r as YAxis, s as Pie, t as PieChart, u as Tooltip } from "../_libs/recharts+[...].mjs";
import { t as create } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DAgP598Y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** CCTV publik Dishub / Kominfo di luar katalog Banten-Depok. */
var NATIONAL_CAMERAS = [
	{
		id: 6e3,
		name: "SP SAMSAT",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Samsat/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6001,
		name: "SP BUAHBATU",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Buahbatu/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6002,
		name: "SP BATUNUNGGAL",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Batununggal/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6003,
		name: "SP MOCH TOHA",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/MochToha/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6004,
		name: "SP INHOPTANK",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Inhoptank/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6005,
		name: "SP CIBADUYUT",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Cibaduyut/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6006,
		name: "SP KOPO",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Kopo/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6007,
		name: "SP PASAR CARINGIN",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/PasarCaringin/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6008,
		name: "SP PASIR KOJA",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/PasirKoja/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6009,
		name: "SP CIBEUREUM",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Cibeureum/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6010,
		name: "SP JAMIKA",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Jamika/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6011,
		name: "SP GARDUJATI",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Gardujati/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6012,
		name: "SP OTISTA",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Otista/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6013,
		name: "SP TAMBLONG",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Tamblong/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6014,
		name: "SP LIMA",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/SimpangLima/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6015,
		name: "SP GUDANG UTARA",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/GudangUtara/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6016,
		name: "SP A YANI LASWI",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/YaniRiau/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6017,
		name: "SP A YANI SUPRATMAN",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/YaniSupratman/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6018,
		name: "SP TOL PASTEUR",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Pasteur/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6019,
		name: "SP PASIR KALIKI BARU ( IP CAM )",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/PaskalPTZ2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6020,
		name: "SP CIPAGANTI",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Cipaganti/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6021,
		name: "SP CIHAMPELAS PTZ",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/CihampelasPtz/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6022,
		name: "SP CIHAMPELAS Barat",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/CihampelasBar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6023,
		name: "SP CIHAMPELAS UTARA",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/CihampelasUt/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6024,
		name: "SP CIHAMPELAS TIMUR",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/CihampelasTim/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6025,
		name: "SP TAMANSARI",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Tamansari/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6026,
		name: "SP CIKAPAYANG PTZ",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Cikapayang/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6027,
		name: "SP SULANJANA",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Sulanjana/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6028,
		name: "SP MERDEKA IR JUANDA",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/MerdekaRiau/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6029,
		name: "SP MERDEKA ACEH",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/MerdekaAceh/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6030,
		name: "SP TELKOM",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Telkom/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6031,
		name: "SP PAHLAWAN",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Pahlawan/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6032,
		name: "SP TRUNOJOYO",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Trunojoyo/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6033,
		name: "SP BANDA",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Banda/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6034,
		name: "SP LOMBOK",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Lombok/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6035,
		name: "SP CIHAPIT",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Cihapit/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6036,
		name: "SP ACEH",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/AcehPramuka/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6037,
		name: "SP ANGGREK",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Anggrek/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6038,
		name: "SP CIKUTRA",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Cikutra/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6039,
		name: "SP CIMUNCANG",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Cimuncang/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6040,
		name: "SP PADASUKA",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Padasuka/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6041,
		name: "SP CICAHEUM",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Cicaheum/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6042,
		name: "SP LINGKAR BUAHBATU",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/BubatLingkar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6043,
		name: "SP MALABAR",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/MalabarLingkar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6044,
		name: "SP GATSU LINGKAR",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/GatsuLingkar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6045,
		name: "SP TALAGA BODAS",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/TalagaLingkar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6046,
		name: "SP SRIWIJAYA",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/SriwijayaLingkar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6047,
		name: "SP M. RAMDAN",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/RamdanLingkar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6048,
		name: "SP PT. INTI",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/TohaLingkar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6049,
		name: "SP MARTANEGARA",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Marling/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6050,
		name: "SP TEGALEGA",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Tegalega/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6051,
		name: "CCTV",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/SupratmanKatam/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6052,
		name: "SP Sunda - Veteran",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/SundaVet/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6053,
		name: "SP Sunda - Jawa",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/SundaJaw/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6054,
		name: "SP Sumatera - Lembong",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/SumLembong/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6055,
		name: "SP Jawa - Sumatera",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/SumJawa/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6056,
		name: "SP Pajajaran - PasirKaliki",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/PajajaranCok/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6057,
		name: "SP Bengawan - Cendana",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/BengawanCen/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6058,
		name: "Parkir Trunojoyo Riau PTZ (Limijati)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Ruasriaulimijati/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6059,
		name: "Parkir Lombok Riau 1 (Tarbak)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Ruasriautarbak/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6060,
		name: "Parkir Lombok Riau 2 (BRI)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Ruasriaubri/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6061,
		name: "Parkir Cihapit Riau (Pengadilan)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Ruasriaupengadilan/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6062,
		name: "Parkir Aceh Pramuka Riau (BJB)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Ruasriaubjb/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6063,
		name: "Parkir Anggrek Riau (Disbudpar)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Ruasriaudisparbud/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6064,
		name: "Parkir Riau (D'Crown)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Ruas1/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6065,
		name: "Parkir Riau (Gourmet)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Ruas2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6066,
		name: "Parkir Otista Sudirman",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/RuasOtSudirman/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6067,
		name: "Parkir Gardujati Sudirman",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/RuasGarSudirman/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6068,
		name: "VID GEDEBAGE (Dari Arah Barat)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/GedeBar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6069,
		name: "VID GEDEBAGE (Dari Arah Selatan)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/GedeSel/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6070,
		name: "VID SAMSAT (Dari Arah Barat)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/SamsatBar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6071,
		name: "VID SAMSAT (Dari Arah Selatan)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/SamsatSel/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6072,
		name: "VID SAMSAT (Dari Arah Utara)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/SamsatUt/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6073,
		name: "VID BUAH BATU (Dari Arah Timur)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/BubatTim/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6074,
		name: "VID BUAH BATU (Dari Arah Selatan)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/BubatSel/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6075,
		name: "VID BUAH BATU (Dari Arah Barat)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/BubatBar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6076,
		name: "VID BUAH BATU (Dari Arah Utara)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/BubatUt/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6077,
		name: "VID BATUNUNGGAL (Dari Arah Timur)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/BatuTim/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6078,
		name: "VID BATUNUNGGAL (Dari Arah Barat)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/BatuBar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6079,
		name: "VID MOH TOHA (Dari Arah Barat )",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/TohaBar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6080,
		name: "VID MOH TOHA (Dari Arah Selatan)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/TohaSel/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6081,
		name: "VID MOH TOHA (Dari Arah Utara)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/TohaUt/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6082,
		name: "VID MOH TOHA (Dari Arah Timur)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/TohaTim/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6083,
		name: "VID PASTEUR (Dari Arah Timur)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/PasteurTim/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6084,
		name: "VID PASTEUR (Dari Arah Barat)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/PasteurBar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6085,
		name: "VID UJUNG BERUNG (Dari Arah Barat)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/UberBar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6086,
		name: "VID UJUNG BERUNG (Dari Arah Utara)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/UberUt/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6087,
		name: "VID PASKAL - RSHS (Dari Arah Barat)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/PaskalBar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6088,
		name: "VID PASKAL - RSHS (Dari Arah Utara)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/PaskalUt/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6089,
		name: "VID PASKAL - RSHS (Dari Arah Timur)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/PaskalTim/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6090,
		name: "VID ARCAMANIK ENDAH (Dari Arah Selatan)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/ArcamanikSel/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6091,
		name: "VID ARCAMANIK ENDAH (Dari Arah Utara)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/ArcamanikUt/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6092,
		name: "VID CINAMBO (Dari Arah Selatan)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/CinamboSel/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6093,
		name: "VID CINAMBO (Dari Arah Barat)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/CinamboBar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6094,
		name: "VID PATRAKOMALA-GANDAPURA (Dari Arah Barat)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/PatraBar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6095,
		name: "VID PATRAKOMALA-GANDAPURA (Dari Arah Utara)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/PatraUt/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6096,
		name: "VID PATRAKOMALA-GANDAPURA (Dari Arah Timur)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/PatraTim/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6097,
		name: "VID PATRAKOMALA-GANDAPURA (Dari Arah Selatan)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/PatraSel/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6098,
		name: "VID LOMBOK - BELITUNG (Dari Arah Barat)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/BelitungBar/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6099,
		name: "VID LOMBOK - BELITUNG (Dari Arah Timur)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/BelitungTim/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6100,
		name: "VID LOMBOK - BELITUNG (Dari Arah Selatan)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/BelitungSel/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6101,
		name: "VID LOMBOK - BELITUNG (Dari Arah Utara)",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/BelitungUt/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6102,
		name: "Loc 1. Cihampelas - Ciumbuleuit : Timur - Siliwangi",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Loc1Timur/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6103,
		name: "Loc 2. Djuanda - Dipatiukur : Timur - Djuanda",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Loc2Timur/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6104,
		name: "Loc 7. Astana anyar Cibadak : Utara - Astana anyar",
		location: "Dishub Kota Bandung",
		streamUrl: "https://atcs-dishub.bandung.go.id:1990/Loc7Utara/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bandung"
	},
	{
		id: 6105,
		name: "Stasiun Bekasi 1",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_1301_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6106,
		name: "Stasiun Bekasi 2",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_1401_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6107,
		name: "Halte Transpatriot 010 Kranji",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_7301_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6108,
		name: "Simpang Pramuka (Kranji -> Kantor Walikota)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_7601_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6109,
		name: "Pintu Air Juanda 2 (Kantor Walikota)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_1001_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6110,
		name: "Pintu Pemkot Juanda 1 (Kantor Walikota)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_1501_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6111,
		name: "Pintu Pemkot Juanda 2 (Kantor Walikota)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_7701_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6112,
		name: "Rawa Tembaga 1 (Depan Stadion, Menjelang Naik Flyover Summarecon)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_1701_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6113,
		name: "View Stadion Patriot Chandrabhaga",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Samping_RS_Mitra_Keluarga.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6114,
		name: "Depan Stadion",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_201_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6115,
		name: "Putaran RS Mitra Barat",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_601_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6116,
		name: "Islamic Center Bekasi 1",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_3201_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6117,
		name: "Simpang BCP 1",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_3501_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6118,
		name: "Jalan Kalimalang",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Perempatan_Caman.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6119,
		name: "Jalan Kalimalang",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Samping_RS_Primaya_Bekasi.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6120,
		name: "Dekat Terminal Bekasi",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Depan_SMP_Strada_Budi_luhur.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6121,
		name: "Pintu Masuk Terminal Bekasi (arah kamera : dalam terminal)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_1801_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6122,
		name: "Pintu Masuk Terminal Bekasi (arah kamera : luar terminal)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_1901_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6123,
		name: "Dalam Terminal Bekasi",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_2101_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6124,
		name: "Pintu Keluar Terminal Bekasi",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/KFC_DEKAT_TAMAN_CUT_MUTIA.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6125,
		name: "Bulak Kapal 2",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_2601_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6126,
		name: "Bulak Kapal 1 (view ke arah underpass)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_2701_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6127,
		name: "Simpang Poncol 1",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_4101_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6128,
		name: "Simpang Poncol 2",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_4201_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6129,
		name: "Universitas Bani Saleh",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Universitas_Bani_Saleh.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6130,
		name: "Depan Kantor BPN 2 (Kalimalang)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_2901_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6131,
		name: "Pertigaan Dewi Sartika 1 (Tepi kalimalang)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_4601_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6132,
		name: "Pertigaan Dewi Sartika (view Pertigaan)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_4701_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6133,
		name: "Halte Transpatriot 015 Margahayu (Jalan Cut Mutia)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_5601_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6134,
		name: "Halte Margahayu (Jalan Cut Mutia)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_6301_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6135,
		name: "Halte Transpatriot 005 Margahayu (Jalan Cut Mutia)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_6501_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6136,
		name: "Halte Bus 009 Margahayu (Jalan Cut Mutia, menjelang terminal bekasi)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_6601_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6137,
		name: "Halte Bus 015 Margahayu (Jalan Cut Mutia, menjelang terminal bekasi)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_7101_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6138,
		name: "(Jalan Cut Mutia)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Perempatan_Rawa_Semut.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6139,
		name: "Bambu Kuning (Jalan Raya Narogong, belok ke arah Narogong/Rawalumbu)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_5201_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6140,
		name: "Kemang Pratama 2 (Jalan Raya Narogong, view ke arah jalan)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_5301_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6141,
		name: "Kemang Pratama 1 (Jalan Raya Narogong, view ke arah Kemang)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_5401_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6142,
		name: "(Jalan Raya Narogong)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Seberang_Yonif_202.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6143,
		name: "(Jalan Raya Narogong)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/PT_Fajar_Mas_Murni.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6144,
		name: "(Jalan Raya Narogong)",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Flyover_Cipendawa.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6145,
		name: "Depan Anugrah Motor",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Depan_Anugrah_Motor.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6146,
		name: "Depan FTL Fitness",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Depan_FTL_Fitness.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6147,
		name: "Depan NGOPIBAH",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Depan_NGOPIBAH.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6148,
		name: "Taman Kelurahan Jakasampura",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Taman_Kelurahan_Jakasampura.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6149,
		name: "2001",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_2001_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6150,
		name: "2801",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_2801_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6151,
		name: "301",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Dishub_301_.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6152,
		name: "Putaran sumber Arta",
		location: "Dishub Kota Bekasi",
		streamUrl: "https://eofficev2.bekasikota.go.id/backupcctv/m3/Putaran_sumber_Arta.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Bekasi"
	},
	{
		id: 6153,
		name: "#INFO",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://dl.dropboxusercontent.com/scl/fi/kfhn1rdcgeb4cdu9ccvxr/lv_0_20250616200820.mp4?rlkey=b9ile2myatmd420mvwjrk7zpj&st=556756nz",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6154,
		name: "DEPAN AT-TAQWA (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/depan-ataqwa/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6155,
		name: "SATPOL PP (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/satpol-pp/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6156,
		name: "SUDARSONO (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/sudarsono/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6157,
		name: "FLYOVER PEGAMBIRAN (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/flyover-pegambiran/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6158,
		name: "KASEPUHAN (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/lemah-wungkuk/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6159,
		name: "PEMUDA (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/jalan-pemuda/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6160,
		name: "SAMSAT BYPASS (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/atcs-simpang-samsat/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6161,
		name: "TERMINAL (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/atcs-simpang-terminal/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6162,
		name: "KANGGRAKSAN (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/atcs-simpang-kanggraksan/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6163,
		name: "PERUMNAS (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/atcs-simpang-perumnas/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6164,
		name: "GUNUNGSARI (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/atcs-simpang-gunung-sari/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6165,
		name: "DIKLATPRI PEMUDA (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/atcs-simpang-diklatpri/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6166,
		name: "SILIWANGI (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/atcs-simpang-siliwangi/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6167,
		name: "KRUCUK (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/atcs-simpang-krucuk/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6168,
		name: "DEPAN KANTOR PD (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/atcs-depan-kantor-pd/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6169,
		name: "WINAON (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/atcs-simpang-winaon/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6170,
		name: "ASIA (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/atcs-simpang-asia/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6171,
		name: "JABANG BAYI (Kota)",
		location: "Dishub Kota Cirebon",
		streamUrl: "https://cctv.cirebonkota.go.id/hls/atcs-simpang-jabang-bayi/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Cirebon"
	},
	{
		id: 6172,
		name: "PERTIGAAN GUNUNGJATI",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/3aa30f9f-06c8-41c7-9571-04fc18c7fc7a.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6173,
		name: "EXIT TOL CIPERNA 1",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/f9beb377-9c08-4af5-8add-f788d3d8bd6e.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6174,
		name: "EXIT TOL CIPERNA 2",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/ca5778b0-1057-40fa-9eae-f55e83944046.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6175,
		name: "BUNDARAN KEDAWUNG 1",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/15ce2502-ec36-49d0-9eef-8243f90f582d.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6176,
		name: "BUNDARAN KEDAWUNG 2",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/a71f2a04-c4c0-4280-9d71-d572d01fe1e6.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6177,
		name: "SIMPANG PLERED 1",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/2ecc2c51-a97d-456c-82b3-584b7b786873.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6178,
		name: "SIMPANG PLERED 2",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/107ac669-3457-4d2b-80c6-9ab7639f47cd.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6179,
		name: "SIMPANG PLERED 3",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/bcf098d1-1af4-459e-8d4a-8b94a8aed0e4.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6180,
		name: "EXIT TOL PLUMBON 1",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/88f8003a-9c18-4f0a-b4fa-f5b2c4f62143.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6181,
		name: "EXIT TOL PLUMBON 2",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/41e2b9e2-166c-41da-a2a1-c769421a2d3b.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6182,
		name: "SIMPANG CEMPAKA 1",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/addee2ff-3ca4-4f4e-91e0-0b3ea9468393.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6183,
		name: "SIMPANG CEMPAKA 2",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/d28bfca9-6986-40e5-ae83-cbaf2ab54ad3.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6184,
		name: "JLN GRONGGONG",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/23f73b3b-8d2a-47af-ae63-88e52e50ae75.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6185,
		name: "EXIT TOL ASTANAJAPURA 1",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/9b4e3bec-18b3-4604-bfb3-62f0cff4750d.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6186,
		name: "EXIT TOL ASTANAJAPURA 2",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/30338f79-90e2-4684-ac21-f338c264ad86.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6187,
		name: "PERTIGAAN PASAR GEBANG",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/1f5811df-8482-4a55-b00e-f4010c78bbee.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6188,
		name: "SIMPANG PASAR PABUARAN",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/26d5ad8b-8f22-4002-b31f-387e1cd2cbee.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6189,
		name: "SIMPANG TERMINAL LOSARI 1",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/a87b98b8-be04-4415-a0ad-8d5d582c17e4.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6190,
		name: "SIMPANG TERMINAL LOSARI 2",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/a33ab3f4-2d64-42f4-8f8b-733ba260fcc4.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6191,
		name: "SIMPANG PASAR SUMBER 1",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/9e5cb528-a433-468d-9570-be0ec1316120.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6192,
		name: "SIMPANG BABAKAN SUMBER",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/d53579b1-67a7-4577-931e-dd491f332d4b.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6193,
		name: "SIMPANG TAMAN PKK",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/0d3f6af6-b408-4739-914c-4fe42da1489a.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6194,
		name: "ALUN-ALUN PATARAKSA",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/4c99a769-bce9-47f4-86ea-683aab391d25.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6195,
		name: "JALAN KANTOR BUPATI",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/880e7686-641a-4517-ad40-e7c6729e6cc8.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6196,
		name: "SIMPANG KENANGA",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/f7b1c4fe-8bee-4624-8e91-7765d5640ee8.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6197,
		name: "JALAN KANTOR DPRD",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/02201aa3-ae20-41d8-9a8e-bf2f13cad662.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6198,
		name: "PASAR KRAMAT 1",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/355c15b8-7e6d-4d35-8c43-bded61d6290d.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6199,
		name: "PASAR KRAMAT 2",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/40ea0ae3-26cf-4fa5-8802-48198d143f14.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6200,
		name: "CIWARINGIN",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/7dbb977f-10ba-44be-8f19-2a9fb8979f66.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6201,
		name: "PASAR JUNGJANG 1",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/cf248ee9-19ca-4ce7-bb31-af91322e647b.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6202,
		name: "PASAR JUNGJANG 2",
		location: "Dishub Kab. Cirebon",
		streamUrl: "https://cctv-backend.cirebonkab.go.id:6969/memfs/6cb72e32-4f64-4550-8557-a83b9c8e891a.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Cirebon"
	},
	{
		id: 6203,
		name: "Batas Kota Arah Bandung",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/bataskotaarahbandung.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6204,
		name: "Simpang Wasita Kusuma Arah Bandung",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/wasitakusumaarahbandung.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6205,
		name: "Simpang Wasita Kusuma Arah Bojong Jengkol",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/wasitakusumaarahbojongjengkol.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6206,
		name: "Simpang Wasita Kusuma Arah Letnan Harun",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/wasitakusumaarahletnanharun.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6207,
		name: "Simpang Bojong Jengkol Arah Wasita Kusuma",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/bojongjengkolarahwasita.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6208,
		name: "Simpang Bojong Jengkol Arah Leuwidahu",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/bojongjengkolarahleuwidahu.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6209,
		name: "Simpang Leuwidahu Arah Bojong Jengkol",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/leuwidahuarahjati.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6210,
		name: "Simpang Leuwidahu Arah Jati",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/leuwidahuarahbojongjengkol.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6211,
		name: "Simpang Jati",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/jati.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6212,
		name: "Simpang Rancabango Arah Simpang Bantar",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/rancabangoptz.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6213,
		name: "Simpang Rancabango Arah Jati",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/rancabangoarahjati.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6214,
		name: "Simpang Rancabango Arah Letnan Harun",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/rancabangoarahletnanharun.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6215,
		name: "Simpang Bantar",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/bantar.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6216,
		name: "Simpang Mitra Batik",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/mitrabatik.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6217,
		name: "Simpang Lima",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/simpanglima.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6218,
		name: "Ruas M. Hatta",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/mhatta.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6219,
		name: "Simpang Cimulu",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/cimulu.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6220,
		name: "Simpang Dewi Sartika Arah Cimulu",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/dewisartikaarahcimulu.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6221,
		name: "Simpang Dewi Sartika Arah Masjid Agung",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/dewisartikaarahmasjidagung.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6222,
		name: "Simpang Masjid Agung",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/masjidagungptz.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6223,
		name: "Simpang Masjid Agung Arah Gedung Dakwah",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/masjidagungarahgedungdakwah.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6224,
		name: "Taman Kota (Batu Andesit) Arah HZ Mustofa",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/tamankota.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6225,
		name: "Simpang Cihideung",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/cihideung.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6226,
		name: "Simpang Nagarawangi",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/nagarawangi.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6227,
		name: "Taman Alun Alun",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/alunalunptz.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6228,
		name: "Simpang Alun-alun Arah Otista",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/alunalunarahotista.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6229,
		name: "Simpang Alun-alun Arah Tentara Pelajar",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/alunalunarahtentarapelajar.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6230,
		name: "Simpang Alun-alun Arah Sutisna Senjaya",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/alunalunarahsutsen.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6231,
		name: "Simpang Sutisna Senjaya",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/sutisnasenjaya.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6232,
		name: "Simpang Cibogor Arah Sutisna Senjaya",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/cibogorarahsutsen.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6233,
		name: "Simpang Cibogor Arah M. Hatta",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/cibogorarahmhatta.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6234,
		name: "Simpang Cibogor Arah Ciamis",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/cibogorarahciamis.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6235,
		name: "Karang Resik",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/bataskotaciamis.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6236,
		name: "Simpang Gunung Sabeulah",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/gunungsabeulah.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6237,
		name: "Simpang Pataruman PTZ",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/patarumanptz.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6238,
		name: "Simpang Pataruman FIX",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/patarumanarahnagarawangi.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6239,
		name: "Simpang Panyerutan PTZ",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/panyerutanptz.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6240,
		name: "Simpang Panyerutan FIX",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/panyerutanarahnagarawangi.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6241,
		name: "Simpang Paseh",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/pasehptz.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6242,
		name: "Simpang Padayungan",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/padayunganarahkawalu.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6243,
		name: "Simpang Rumah Sakit",
		location: "Dishub Kota Tasikmalaya",
		streamUrl: "https://atcs.tasikmalayakota.go.id/camera/rumahsakit.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Tasikmalaya"
	},
	{
		id: 6244,
		name: "UPTD Pasar Alai",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/HaA7Kyfr-kD8H-8Das-L8Xi-KAbCnhJOIj4r/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6245,
		name: "UPTD Pasar Alai",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/gbDCn1H5-5O1X-nGiw-oFbk-hoi8iccOfAyf/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6246,
		name: "UPTD Pasar Alai",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/tswPljNS-izXr-70K4-T0AB-wBcTsNuePkQy/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6247,
		name: "Puskesmas Pemancungan",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/CN9uygIX-8h5q-rAIw-x5zR-3NT6P4MPduuO/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6248,
		name: "UPTD Pasar Nanggalo",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/ITYquU2X-L23y-4CWs-JhhL-A69xcNtwkG1T/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6249,
		name: "UPTD Pasar Nanggalo",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/OjEAGH6L-kVMK-j6q8-UEde-Cmub6yVqBEio/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6250,
		name: "UPTD Pasar Nanggalo",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/YaGqI6yZ-shWQ-dcj4-Knxf-gpqNhH5664XL/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6251,
		name: "MPP Plaza Andalas",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/VRRT6WdZ-hPxA-cOE3-xnWd-0Ly6xYi3ImYX/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6252,
		name: "UPTD Pasar Belimbing",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/S1SEA7I7-HIw2-WwG5-9qKn-fLAfNk9ni7qI/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6253,
		name: "UPTD Pasar Belimbing",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/bk53IoWu-Ehxi-N4ZP-RzQ7-xbivBJ1fbCLb/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6254,
		name: "UPTD Pasar Bandar Buat",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/U5nRqozZ-ptJE-zMsg-jlcm-wIoEs1ZgQ9fT/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6255,
		name: "UPTD Pasar Bandar Buat",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/l90euajC-qLnI-87fg-W9H7-XYS1vogJI34H/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6256,
		name: "UPTD Pasar Bandar Buat",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/yoG5OeMU-oR9h-fIt4-vtyS-C3rtrmAIGn5s/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6257,
		name: "Puskesmas Ulak Karang",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/uRkmNtLk-CUZz-nxUY-bFeS-C6FtmRZSKBMf/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6258,
		name: "Balaikota - Belakang Pos Masuk",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/rFcDZXdD-eg40-9TI8-ch2t-T7XDYGwi5bje/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6259,
		name: "Balaikota - Bundaran",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/eapqWwwq-Zrt5-RZjS-ou4E-aEZRybsjb1MN/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6260,
		name: "Balaikota - Gerbang Masuk",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/rnl0x2Ip-TMJz-nAud-ZdCX-ILoj6TqkISWP/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6261,
		name: "Balaikota - Lapangan Apeksi",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/YPINFGp4-kY32-VwVF-VcFl-ZCiK0Gqe1Iud/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6262,
		name: "Balaikota - Lapangan Apel",
		location: "Kominfo Kota Padang",
		streamUrl: "https://streamcctv.padang.go.id:3000/stream/oenBR9SL-2hAp-HFPP-30KG-sjLChXQ9pyDj/channel/0/hlsll/live/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang"
	},
	{
		id: 6263,
		name: "Batu Aji SP",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/batuaji/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6264,
		name: "Alun Alun Engku Putri",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/atap/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6265,
		name: "Engku Putri - Selatan",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/gerselatan/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6266,
		name: "Engku Putri - Utara",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/gerutara/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6267,
		name: "Madani arah Ocarina",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/madani1/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6268,
		name: "Simpang Kuda",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/simpkuda2/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6269,
		name: "Pelabuhan Sekupang",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/sekupang/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6270,
		name: "Telkom Pelita",
		location: "Kominfo Kota Batam",
		streamUrl: "http://103.248.199.102/camera/TELKOM_PELITA.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6271,
		name: "Masjid Raya PTZ",
		location: "Kominfo Kota Batam",
		streamUrl: "http://103.248.199.102/camera/MASJID_RAYA_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6272,
		name: "BANK INDONESIA",
		location: "Kominfo Kota Batam",
		streamUrl: "http://103.248.199.102/camera/BI.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6273,
		name: "COLLECTA",
		location: "Kominfo Kota Batam",
		streamUrl: "http://103.248.199.102/camera/COLLECTA_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6274,
		name: "Simpang Jam 2",
		location: "Kominfo Kota Batam",
		streamUrl: "http://103.248.199.102/camera/JAM_2.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6275,
		name: "LIPPO",
		location: "Kominfo Kota Batam",
		streamUrl: "http://103.248.199.102/camera/LIPPO_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6276,
		name: "HARMONI",
		location: "Kominfo Kota Batam",
		streamUrl: "http://103.248.199.102/camera/APTHARMONI_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6277,
		name: "ROSE DALE",
		location: "Kominfo Kota Batam",
		streamUrl: "http://103.248.199.102/camera/ROSEDELL_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6278,
		name: "BALOI",
		location: "Kominfo Kota Batam",
		streamUrl: "http://103.248.199.102/camera/BALOI_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6279,
		name: "PURI GARDEN",
		location: "Kominfo Kota Batam",
		streamUrl: "http://103.248.199.102/camera/PURIGARDEN_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6280,
		name: "INDOMOBIL",
		location: "Kominfo Kota Batam",
		streamUrl: "http://103.248.199.102/camera/INDOMOBIL_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6281,
		name: "Seraya Atas",
		location: "Kominfo Kota Batam",
		streamUrl: "http://103.248.199.102/camera/SERAYA_ATAS_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6282,
		name: "Dang Anom 1",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/danganom1/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6283,
		name: "Dang Anom 2",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/danganom2/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6284,
		name: "Pura Sei Ladi 1",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/pura1/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6285,
		name: "Pura Sei Ladi 2",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/pura2/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6286,
		name: "Sei Ladi 1",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/seiladi1/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6287,
		name: "Sei Ladi 2",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/seiladi2/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6288,
		name: "Sei Ladi 3",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/seiladi3/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6289,
		name: "Tanjakan Souhtlink 1",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/southlink1/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6290,
		name: "Tanjakan Souhtlink 2",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/southlink2/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6291,
		name: "Pasar Jodoh",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/pasarjodoh1/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6292,
		name: "Mata Kucing 1",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/matakucing1/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6293,
		name: "Mata Kucing 2",
		location: "Kominfo Kota Batam",
		streamUrl: "https://matanya.batam.go.id/cctv/matakucing2/stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "kepri",
		city: "Kota Batam"
	},
	{
		id: 6295,
		name: "VIEW SIMPANG TUGU",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/atcs/ATCS_Simpang_Tugu.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6296,
		name: "VIEW SELATAN TUGU",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/margo-utomo/Toko-Cat-Wahyu.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6297,
		name: "UTARA JL. GOWONGAN LOR",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/margo-utomo/Gowongan-Lor.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6298,
		name: "WIJAYA BARU TRAVEL",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/margo-utomo/Wijaya-Baru-Travel.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6299,
		name: "SELATAN OLIVE",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/margo-utomo/Selatan-Olive.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6300,
		name: "OPTIC TUGU",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/margo-utomo/Optic-Tugu.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6301,
		name: "UTARA TETEG",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/margo-utomo/Wisma-Ratih.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6302,
		name: "MALIOBORO SELATAN TETEG",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_1_Selatan_Teteg.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6303,
		name: "MALIOBORO UTARA INNA",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_21_Utara_Inna_Malioboro.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6304,
		name: "MALIOBORO DEPAN TOKO SUBUR",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_2_Depan_Toko_Subur.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6305,
		name: "MALIOBORO DEPAN DPRD",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_4_Depan_DPRD.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6306,
		name: "MALIOBORO UTARA MALL",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_25_Utara_Mall.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6307,
		name: "MALIOBORO PERWAKILAN",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_5_Perwakilan.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6308,
		name: "MALIOBORO MALL UTARA",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_6_Mall_Utara.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6309,
		name: "MALIOBORO MUTIARA LAMA",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_8_Mutiara_Lama.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6310,
		name: "DEPAN DISPAR",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_3_Depan_Dispar.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6311,
		name: "MALIOBORO MUTIARA BARU",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_9_Mutiara_Baru.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6312,
		name: "MALIOBORO DEPAN BPD KEPATIHAN",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_23_Depan_BPD_Kepatihan.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6313,
		name: "MALIOBORO MALL SELATAN",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_7_Mall_Selatan.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6314,
		name: "MALIOBORO TERANG BULAN",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_11_Terang_Bulan.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6315,
		name: "MALIOBORO SIMPANG PAJEKSAN SURYATMAJAN",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_22_Simpang_Pajeksan_Suryatmajan.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6316,
		name: "MALIOBORO GUNUNGMAS",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_13_Gunungmas.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6317,
		name: "MALIOBORO PASAR BERINGHARJO",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_30_Pasar_Beringharjo.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6318,
		name: "MALIOBORO SIMPANG REKSOBAYAN",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/Malioboro_24_Simpang_Reksobayan.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6319,
		name: "NOL KM. - GD. AGUNG",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/NolKm_GdAgung.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6320,
		name: "NOL KM",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/atcs/ATCS_kmnol.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6321,
		name: "NOL KM UTARA",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/NolKm_Utara.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6322,
		name: "NOL KM TIMUR",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/malioboro/NolKm_Timur.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6323,
		name: "PASAR GADING 1 (TIMUR)",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/atcs/ATCS_Lampu_Merah_PasarGading1.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6324,
		name: "PASAR GADING 2 (BARAT)",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/atcs/ATCS_Lampu_Merah_PasarGading2.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6325,
		name: "SUNGAI NGENTAK",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/bpbd/BPBD_ngentak.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6326,
		name: "RTHP BUMEN",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/rthp/rthp_bumen.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6327,
		name: "SIMPANG TEGALGENDU V. SELATAN",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/atcs/ATCS_Simpang_Tegalgendu.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6328,
		name: "SIMPANG BASEN",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/atcs/ATCS_Simpang_Basen.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6329,
		name: "RTHP GAJAH WONG EDU PARK 1",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/rthp/rthp_gajahwong_edupark_1.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6330,
		name: "RTHP GAJAH WONG EDU PARK 2",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/rthp/rthp_gajahwong_edupark_2.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6331,
		name: "RTHP GAJAH WONG EDU PARK 3",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/rthp/rthp_gajahwong_edupark_3.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6332,
		name: "SIMPANG GAMBIRAN VIEW BARAT",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/atcs/ATCS_Simpang_Gambiran_View_Barat.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6333,
		name: "SIMPANG GAMBIRAN VIEW TIMUR",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/atcs/ATCS_Simpang_Gambiran_View_Timur.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6334,
		name: "SIMPANG GAMBIRAN 2 - JL.VETERAN",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/atcs/ATCS_Lampu_Merah_Gambiran2.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6335,
		name: "SIMPANG REJOWINANGUN VIEW TIMUR",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/atcs/ATCS_Simpang_Rejowinangun_View_Timur.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6336,
		name: "KEMMJ-PENDOPO KEMANTREN",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/kecamatan/KemMJ-PendopoKemantren.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6337,
		name: "PASAR DEMANGAN VIEW SELATAN",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/atcs/ATCS_Pasar_Demangan_View_Selatan.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6338,
		name: "PASAR DEMANGAN VIEW UTARA",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "https://cctvjss.jogjakota.go.id/atcs/ATCS_Simpang_Demangan_View_Utara.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6339,
		name: "MALIOBORO WIJAYA BARU TRAVEL",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/atcs-kota/MargoUtomo_WijayaBaruTravel.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6340,
		name: "SIMPANG BALAIKOTA",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/atcs-kota/SimpangBalaikota.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6341,
		name: "PANTAI SADENG",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewSadeng.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6342,
		name: "VIEW NGLANGGERAN",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewNglanggeran.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6343,
		name: "VIEW ALUN-ALUN KIDUL JOGJA",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewAlunAlunKidul.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6344,
		name: "VIEW CANDI PRAMBANAN JOGJA",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewCandiPrambanan.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6345,
		name: "MANGUNAN",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewMangunan.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6346,
		name: "DEPAN GARUDA",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewDepanGaruda.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6347,
		name: "BUKIT KLANGON",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewBukitKlangon.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6348,
		name: "CANDI IJO",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewCandiIjo.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6349,
		name: "DEPAN PLAZA MALIOBORO",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewDepanMall.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6350,
		name: "TEBING BREKSI",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewBreksi.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6351,
		name: "CANDI BOKO",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewCandiBoko.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6354,
		name: "GUNUNG MERAPI",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewGunungMerapi.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6355,
		name: "Pantai Baron",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/630843dd-4488-4360-8f86-b23f3e67980d/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6356,
		name: "Pantai Kukup",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/53fa897a-dc59-435b-841b-ce544d559a20/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6357,
		name: "Kalurahan Getas",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/097ef287-a064-4730-8b65-0fdfad75f327/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6358,
		name: "Pertigaan Bunder",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/cdb69448-349b-460e-ac6c-545199e93599/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6359,
		name: "Kalurahan Planjan - Fix",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/5858ca16-f730-49d1-a494-9d20a82b9b55/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6360,
		name: "SMP 1 Playen",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/c43d6c28-d03d-4aab-a589-7410b655908d/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6361,
		name: "SD Karangrejek 2",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/97561df3-c774-495a-b4d6-e5654108ac43/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6362,
		name: "Perempatan Patuk",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/d237c46b-f15b-490c-869c-b5375df3a020/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6363,
		name: "SMP 3 Wonosari",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/f156c1d9-9381-45f5-a20f-cd323fb3a639/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6364,
		name: "Ngingrong Mulo",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/bbc05db8-09ae-44d1-a049-3d22bd18962b/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6365,
		name: "Pertigaan Pasar Playen",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/3cdd4d3d-123f-4fdd-9600-5afce882d8e5/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6366,
		name: "Alun-alun Wonosari Fix",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/c066fe94-69d3-487b-990a-f0bdb24fa9e9/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6367,
		name: "Bunderan Siyono Fix",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/447f180a-3aa6-41af-a905-4f5567b84f1b/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6368,
		name: "Tugu Selamat Datang Patuk",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/472ac01d-84a3-40bd-b8a4-d7de2262f65b/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6369,
		name: "Puskesmas Ngawen II",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/8193c0b3-0d34-43a1-9185-a534f6ffa303/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6370,
		name: "Embung Batara Sriten",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/f15832eb-7d45-4800-b740-ade96dc7d94e/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6371,
		name: "Pertigaan SD Nanas",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/68e924c4-c94a-42e7-93ca-12b685c6513b/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6372,
		name: "SD Baran 2",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/18dd12e5-6f91-4ba9-8bec-3f25ddd5f68d/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6373,
		name: "Bunderan PLN",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/ef7bc11d-8e05-4414-8e25-edeb78929cf0/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6374,
		name: "Puskesmas Gedangsari II",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/7796317a-7669-4f52-b560-e1706a1825c9/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6375,
		name: "SMP 2 Paliyan",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/a7891cb1-d941-4974-94cd-de33ac5d84b0/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6376,
		name: "Kelurahan Rejosari",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/a8b41e1f-51ae-4f3c-b61f-3d3485714fee/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6377,
		name: "Puskeswan Putat",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/cec79cf1-852c-412a-b206-906b5daddbcc/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6378,
		name: "Kalurahan Sambirejo",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/a4bed595-2ed8-46f5-a802-fc450bdf67e9/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6379,
		name: "SD Logantung 2 Semin",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/17d519d4-ba98-446e-bfe7-369372ac834b/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6380,
		name: "BPP Playen",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/40c44e72-0ef8-42b5-9410-8c88ad2d062d/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6381,
		name: "SD Trowono 1",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/076df88c-ce65-47f4-8d4e-4872c430eee8/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6382,
		name: "Terminal Semin",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/f4e65d43-ff9a-4603-b035-b2bb778fc9d1/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6383,
		name: "SD Pucung",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/407a2a57-0202-4303-8314-114e635549c2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6384,
		name: "Pertigaan Kemadang",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/72f5464f-8741-4449-9727-c75db9a1169f/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6385,
		name: "SMP 1 Tanjungsari",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/d15446f5-d59f-47f0-b6d6-5828c28dfc6b/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6386,
		name: "Pancuran FIX",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/e875884e-745b-4870-a9d6-bc8783dd43a5/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6387,
		name: "Puskesmas Patuk II",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/565f31f5-ca89-4db2-937b-dd33f9fb5102/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6388,
		name: "Gor Siyono",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/186ad348-fa92-4011-a296-4dfeae227a13/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6389,
		name: "TPR Pantai Baron",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/f6314dd1-a8ea-40a9-8a97-e0f2f8dc4bdd/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6390,
		name: "Tugu Selamat Datang Patuk 2",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/58328653-bae9-4e69-82d0-b83d500040b1/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6391,
		name: "Bunderan Siyono Barat",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/99b61615-0e73-4b44-b7d9-775301c11b94/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6392,
		name: "Bunderan Siyono Timur",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/365d3972-8e24-4b8e-a9bd-2db5cbcbfee8/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6393,
		name: "Pemda Gunungkidul",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/d41813e2-fafb-42a4-a7b9-5e713c0e9606/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6394,
		name: "Kapanewon Nglipar Timur",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/5bb010f8-71fd-449c-99b2-294d35af77fd/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6395,
		name: "Kapanewon Nglipar Barat",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/31de9dc7-dfaa-4274-b353-49d350e5b8d8/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6396,
		name: "Simpang 4 RSUD FIX",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/2b304ee7-49a4-4283-a64d-538de7fb6ad1/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6397,
		name: "SD Trowono 3",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/0416e020-1e28-4066-aa3f-5083cdb4cdc2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6398,
		name: "Simpang 3 Amigo",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/bf8e74bf-ab2e-4eda-8a59-f06a31f028e5/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6399,
		name: "S4 Tegalsari Barat",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/be5bc47a-f583-4873-9e51-4a9b49ad5cf6/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6400,
		name: "S4 Tegalsari Timur",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/438a6f5a-3713-40bb-ab87-29ad9f88a9fc/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6401,
		name: "S4 Baleharjo Barat",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/f6878b5b-8100-449d-b4b5-ca48601a6256/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6402,
		name: "S4 Baleharjo Timur",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/b7c060ba-33c8-4609-8713-4f6e5ff35ba8/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6403,
		name: "S3 Ngawen Utara",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/c410af7a-2790-4b8a-be66-d57e6a656e3c/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6404,
		name: "S3 Ngawen Timur",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/336476f5-2964-4c45-82d2-061b7fe984aa/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6405,
		name: "Kapanewon Semin Utara",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/25a25318-0831-41ca-a84e-cb725af7a912/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6406,
		name: "Kapanewon Semin Selatan",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/b788631e-790a-4034-a021-d70223e93e56/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6407,
		name: "S4 Karangmojo Barat",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/1a72b20b-83a2-44e3-b2cb-34754ec25d7d/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6408,
		name: "S4 Karangmojo Utara",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/80040ab9-0b70-4d40-991d-33e3850d4115/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6409,
		name: "S4 Selang Barat",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/6e214a3b-bc51-47c2-be71-3079b4155595/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6410,
		name: "S4 Selang Timur",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/35d50759-f2c6-4f2b-a11e-7a94a6bcaa7c/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6411,
		name: "BPP Semanu Barat",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/27c0b2c4-a1bf-4ed9-95ca-9d88f046c754/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6412,
		name: "BPP Semanu Timur",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/bc790186-e5cc-4552-80e2-b715305ee997/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6413,
		name: "S4 Ngalang Timur",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/6d0d6159-4ddc-4ef6-a430-ee4ac9731e83/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6414,
		name: "S4 Ngalang Barat",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/ae3ead60-bed5-4f71-8613-bd4161d51aaf/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6415,
		name: "S4 Munggi Barat",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/95e43424-6406-45d5-9ea8-6c137e40e9fa/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6416,
		name: "S4 Munggi Timur",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/d1f423b6-2276-4dcf-ae65-f966a870a9e4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6417,
		name: "Pantai Wediombo",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/3f008260-e48f-4dc2-bec4-93d7ec42dcb9/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6418,
		name: "Lapangan Pemda Barat",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/618a774c-186e-4ab2-9d9c-e4f59d09ab66/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6419,
		name: "Pantai Wediombo Jalan",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/bf8bcf05-6d72-4109-b965-148422128c93/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6420,
		name: "S4 Budegan Dome",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/0c5c5b2f-da35-49ca-ad54-037ad5339915/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6421,
		name: "S4 Budegan Timur",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/cc4a5a29-8266-4164-a764-e11d5de1004b/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6422,
		name: "S4 Budegan Barat",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/d2bfd3f8-2969-47c1-a246-d5467a8e1efe/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6423,
		name: "S3 Gading Selatan",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/c5bea4c6-a2e4-4c9d-b731-ea5a1b5bd39c/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6424,
		name: "S3 Gading Utara",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/c7bd7e2c-9bc0-405d-955e-930b836ff93e/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6425,
		name: "S4 Gading Dome",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/af4d2a14-e0b3-43f4-ade8-d73465ef2258/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6426,
		name: "S4 Gading Selatan",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/1f8dbee5-c3d8-40a6-a377-6c8b547cb90a/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6427,
		name: "S4 Gading Timur",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/44fc679b-735d-44bc-a1f7-7db53ca30fac/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6428,
		name: "S4 Gading Utara",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/ee587917-0cca-403d-855f-d8cee27721da/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6429,
		name: "Pintu Masuk Baron Barat 1",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/cb67a758-08c4-43b8-b5cc-23bc4b83829a/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6430,
		name: "Pintu Masuk Baron Barat 2",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/c82d5519-9752-4281-8de3-451abab0dd86/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6431,
		name: "Kapanewon Rongkop Timur",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/5bc413f9-0eae-4334-9b7b-e13bf155c8dd/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6432,
		name: "TPR Pantai Baron 1",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/9582f7dc-118c-4e4d-a676-65f8f145d13e/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6433,
		name: "TPR Pantai Baron 2",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/9cca7e74-e0b0-49b1-9d62-effbb8589555/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6434,
		name: "Kapanewon Rongkop Barat",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/b344fc06-e8e9-40b2-ad80-d996918ec595/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6435,
		name: "Bunderan Kodim",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/e91760d5-95b8-4907-a49d-f46885390291/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6436,
		name: "Kodim Gunungkidul",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/33edb24d-088c-4f49-ac90-f90a73a995ab/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6437,
		name: "Lapangan Kesatrian",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/1c2623b9-0382-4f33-b748-3941f4a96549/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6438,
		name: "Pasar Wotgalih",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/d7bca391-48f3-48d5-9744-ddf548c21ca4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6439,
		name: "Penghitungan Kendaraan",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/bdf1ba90-6e30-4d59-b36d-468dda946658/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6440,
		name: "S3 Petoyan 1",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/d7c5ae4e-2c50-4fc3-a57d-84950313fe6f/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6441,
		name: "S3 Petoyan 2",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/9d1b9282-2953-4ef5-9d56-5593dc910093/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6442,
		name: "Kapanewon Saptosari 1",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/3fb627dc-e19a-4bc7-9e79-687487c840db/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6443,
		name: "Kapanewon Saptosari 2",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/41eefc1f-8388-47b2-9dc9-59d5e65b10d7/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6444,
		name: "Taman Kota",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/93b13543-ed56-48dc-a6b2-b73c3fc8f29a/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6445,
		name: "Alun-Alun Wonosari PTZ",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/cd59b3ca-9f14-4660-96a6-2e65442c52a2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6446,
		name: "S3 DPRD",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/a4c43c14-cd50-4621-8f85-94086283e461/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6447,
		name: "Kalurahan Jetis",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/6d5acbc9-33cf-4d3a-8671-a26933f1868d/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6448,
		name: "Kalurahan Jetis - PTZ",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/61947637-427d-48ad-a59e-916edc063354/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6449,
		name: "Kalurahan Planjan - PTZ",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/d4ead1b7-f1ec-49be-8946-ee73987411d7/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6450,
		name: "Pantai Sepanjang Fix",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/f443272b-2eee-4df1-a2bc-14474a336e29/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6451,
		name: "Pantai Sepanjang PTZ",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/194accd6-6fc8-4938-81c1-78206b1a0200/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6452,
		name: "Parkiran Embung Nglanggeran",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/0386d0d8-c1a6-429a-9996-def5e2079644/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6453,
		name: "Embung Nglanggeran PTZ",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/1bea2c47-343d-408e-adf5-ad5eaf6faeec/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6454,
		name: "Simpang 4 RSUD PTZ",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/00817fc1-25e9-469f-a5c5-c371bdd55f07/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6455,
		name: "Bunderan Siyono PTZ",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/c02bf2b6-834c-4c9b-9be6-f2980d859bb8/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6456,
		name: "Pantai Kukup PTZ",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/dfdcfa82-c168-4265-abc8-f786bb7f0313/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6457,
		name: "Pertigaan Pasar Playen PTZ",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/14d99ef0-eb77-4450-9fc9-eb7545a9ac16/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6458,
		name: "Simpang 4 Pancuran PTZ",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/d0e1549c-170b-499e-8dee-4ec2fef57f4d/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6459,
		name: "Bunderan PLN PTZ",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/de774241-aaec-4937-a43a-ab59b7525dd0/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6460,
		name: "SMP 2 Patuk Barat",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/32588258-06cb-4628-987e-1f0748e6604e/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6461,
		name: "SMP 2 Patuk Timur",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/e903344a-4303-4dbb-954c-1ba2eac82c10/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6462,
		name: "SIMPANG 4 GADING",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/e08a568b-111c-43ce-88bc-503f4a3cc348/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6463,
		name: "Pantai Drini",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/10aee277-d00f-45ee-b72d-c3c4962bc269/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6464,
		name: "Kalurahan Nglanggeran 1",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/dab5e1b1-dc22-4162-8523-ada6a19585d9/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6465,
		name: "Kalurahan Nglanggeran 2",
		location: "Kominfo Kab. Gunungkidul",
		streamUrl: "https://stream.gunungkidulkab.go.id:8888/a6091cbe-fbfc-401b-994b-258ba03b0387/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Gunungkidul"
	},
	{
		id: 6466,
		name: "Simpang Tugu Jogja",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewSimpangTugu.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6467,
		name: "0 KM View",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewNolKilo.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6468,
		name: "0 KM BNI Jogja",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "http://cctvjss.jogjakota.go.id/malioboro/NolKm_BNI.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6469,
		name: "0 KM Gedung Agung Jogja",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "http://cctvjss.jogjakota.go.id/malioboro/NolKm_GdAgung.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6470,
		name: "0 KM Malioboro",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "http://cctvjss.jogjakota.go.id/malioboro/NolKm_Utara.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6471,
		name: "Malioboro",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewMalioboro.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6472,
		name: "Ngabean",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/atcs-kota/ParkiranNgabean.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6473,
		name: "Jokteng Kulon",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/atcs-kota/JoktengKulon.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6474,
		name: "Jokteng Wetan",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "http://cctvjss.jogjakota.go.id/atcs/ATCS_joktengwetan.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6475,
		name: "Gondomanan",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/atcs-kota/Gondomanan.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6476,
		name: "RejoWinangun Jogja",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "http://cctvjss.jogjakota.go.id/atcs/ATCS_Simpang_Rejowinangun_View_Timur.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6477,
		name: "Tungkak",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/atcs-kota/Tungkak.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6478,
		name: "Perempatan JJ",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/atcs-kota/SimpangBorobudurPlaza.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6479,
		name: "Gramedia",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/atcs-kota/SimpangGaleriaTImurSelatan.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6480,
		name: "Kyai Mojo",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/atcs-kota/KyaiMojo1.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6482,
		name: "Simpang SGM",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/atcs-kota/SimpangSGM.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6483,
		name: "Serangan",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/atcs-kota/Serangan.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6484,
		name: "Mirota Kampus",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/atcs-kota/MirotaKampus.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6486,
		name: "Beringharjo DIY",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewDepanBeringharjo.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6488,
		name: "Alun² Utara DIY",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-kp/AlunAlunUtara1.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6489,
		name: "Alun² Selatan DIY",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-kp/AlunAlunSelatan3.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6490,
		name: "Stasiun Tugu DIY",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewStasiunTugu.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6491,
		name: "Parangtritis DIY",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewPantaiParangTritis.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6497,
		name: "Depan BPK",
		location: "Kominfo DIY",
		streamUrl: "https://mam.jogjaprov.go.id:1937/atcs-kota/BPK.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Pemprov DIY"
	},
	{
		id: 6498,
		name: "Wirobrajan",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "http://cctvjss.jogjakota.go.id/atcs/ATCS_wirobrajan.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6499,
		name: "Sugeng Jeroni",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "http://cctvjss.jogjakota.go.id/atcs/ATCS_Lampu_Merah_SugengJeroni2.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6500,
		name: "Mentri Supeno",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "http://cctvjss.jogjakota.go.id/atcs/ATCS_Lampu_Merah_JlMentriSupeno.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6501,
		name: "Warung Boto",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "http://cctvjss.jogjakota.go.id/atcs/ATCS_Lampu_Merah_Gambiran2.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6502,
		name: "Jogokaryan",
		location: "Dishub Kota Yogyakarta",
		streamUrl: "http://cctvjss.jogjakota.go.id/atcs/ATCS_jogokaryan.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kota Yogyakarta"
	},
	{
		id: 6503,
		name: "Bantul Paseban",
		location: "Dishub Kab. Bantul",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-bantul/PerempatanPaseban.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Bantul"
	},
	{
		id: 6504,
		name: "Bantul Paseban Korpri",
		location: "Dishub Kab. Bantul",
		streamUrl: "https://stream.bantulkab.go.id/020fe1af-c12c-4a1b-8d81-a15114bc7b26_output_0.m3u8?session=NDXag93bFHTgBtvp7KmKCQ",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Bantul"
	},
	{
		id: 6505,
		name: "Bantul Perempatan Pelemsewu",
		location: "Dishub Kab. Bantul",
		streamUrl: "https://stream.bantulkab.go.id/92aa1e04-13c9-4ad5-b8b6-40448b4c072e_output_0.m3u8?session=8dncGe8C4LEGGoEPN4MAwK",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Bantul"
	},
	{
		id: 6506,
		name: "Bantul Perempatan Druwo",
		location: "Dishub Kab. Bantul",
		streamUrl: "https://stream.bantulkab.go.id/592b4d35-1632-4ef3-83ca-ac1f976297c6_output_0.m3u8?session=nJgQJrLCVN932RvZNXknQK",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Bantul"
	},
	{
		id: 6507,
		name: "Bantul TPR Parangtritis",
		location: "Dishub Kab. Bantul",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-bantul/TPRParangtritis.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Bantul"
	},
	{
		id: 6508,
		name: "Bantul Parangtritis",
		location: "Dishub Kab. Bantul",
		streamUrl: "https://mam.jogjaprov.go.id:1937/cctv-public/ViewParangtritis.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Bantul"
	},
	{
		id: 6509,
		name: "Sleman Pos Polisi Denggung",
		location: "Dishub Kab. Sleman",
		streamUrl: "http://103.71.191.168/8880/hls/live.stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Sleman"
	},
	{
		id: 6510,
		name: "Sleman Amplas",
		location: "Dishub Kab. Sleman",
		streamUrl: "http://103.71.191.168/8912/hls/live.stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Sleman"
	},
	{
		id: 6511,
		name: "Sleman Pasar Tempel",
		location: "Dishub Kab. Sleman",
		streamUrl: "http://103.71.191.168/8887/hls/live.stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Sleman"
	},
	{
		id: 6512,
		name: "Sleman RSUD Morangan",
		location: "Dishub Kab. Sleman",
		streamUrl: "http://103.71.191.168/8889/hls/live.stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Sleman"
	},
	{
		id: 6513,
		name: "Sleman Merapi via Bronggang",
		location: "Dishub Kab. Sleman",
		streamUrl: "http://103.71.191.168/8910/hls/live.stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Sleman"
	},
	{
		id: 6514,
		name: "Sleman Kali Krasak",
		location: "Dishub Kab. Sleman",
		streamUrl: "http://103.71.191.168/8893/hls/live.stream.m3u8",
		kind: "hls",
		builtin: true,
		region: "diy",
		city: "Kab. Sleman"
	},
	{
		id: 6515,
		name: "SUDIRMAN - GAJAH MADA 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.49.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6516,
		name: "SUDIRMAN - GAJAH MADA 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.49.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6517,
		name: "SUDIRMAN - GAJAH MADA 3",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.49.4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6518,
		name: "DIPO - GAJAH MADA 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.50.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6519,
		name: "DIPO - GAJAH MADA 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.50.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6520,
		name: "DIPO - GAJAH MADA 3",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.50.4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6521,
		name: "DEPAN MPP 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.43.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6522,
		name: "DEPAN MPP 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.43.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6523,
		name: "SEBERANG MPP 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.43.4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6524,
		name: "SEBERANG MPP 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.43.5/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6525,
		name: "SUDIRMAN - TUANKU TAMBUSAI 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.51.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6526,
		name: "SUDIRMAN - TUANKU TAMBUSAI 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.51.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6527,
		name: "SUDIRMAN - TUANKU TAMBUSAI 3",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.51.4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6528,
		name: "SUDIRMAN SEBERANG HOTEL GRAND CENTRAL",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.48.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6529,
		name: "SUDIRMAN - HARAPAN RAYA",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.2.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6530,
		name: "SUDIRMAN - HARAPAN RAYA 1 (RS SYAFIRA)",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.2.5/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6531,
		name: "SUDIRMAN - HARAPAN RAYA (Announcer)",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.2.6/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6532,
		name: "SUDIRMAN - HARAPAN RAYA 2 (HOTEL TJOKRO)",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.2.4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6533,
		name: "JPO - MTQ 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.24.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6534,
		name: "JPO - MTQ 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.24.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6535,
		name: "SIMPANG BANDARA",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.23.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6536,
		name: "SUDIRMAN - TENGKU BEY 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.19.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6537,
		name: "SUDIRMAN - TENGKU BEY 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.19.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6538,
		name: "SUDIRMAN - TENGKU BEY 3",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.19.4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6539,
		name: "SUDIRMAN - DEPAN BANK MANDIRI",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.17.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6540,
		name: "TUANKU TAMBUSAI - PAUS 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.52.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6541,
		name: "TUANKU TAMBUSAI - PAUS 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.52.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6542,
		name: "DEPAN LW",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.53.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6543,
		name: "RIAU - KAYU MANIS",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.55.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6544,
		name: "SOEKARNO HATTA - ARIFIN AHMAD 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.16.5/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6545,
		name: "SOEKARNO HATTA - ARIFIN AHMAD 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.16.4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6546,
		name: "PASAR PAGI",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.25.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6547,
		name: "SIMPANG BATERAI A 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.7.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6548,
		name: "SIMPANG BATERAI A 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.7.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6549,
		name: "SIMPANG TABEK GADANG 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.57.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6550,
		name: "SIMPANG TABEK GADANG 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.57.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6551,
		name: "SIMPANG TABEK GADANG 3",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.57.4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6552,
		name: "SIMPANG GARUDA SAKTI 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.15.4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6553,
		name: "SIMPANG GARUDA SAKTI 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.15.5/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6554,
		name: "SIMPANG GARUDA SAKTI 3",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.15.6/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6555,
		name: "SIMPANG AIR HITAM A",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.58.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6556,
		name: "SIMPANG AIR HITAM B",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.58.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6557,
		name: "SIMPANG STADION UTAMA",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.59.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6558,
		name: "LOBAK - DELIMA",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.14.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6559,
		name: "PASAR BAWAH",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.4.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6560,
		name: "RTH TUNJUK AJAR (ARAH RUMAH DINAS)",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.60.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6561,
		name: "HANGTUAH - DR SUTOMO",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.47.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6562,
		name: "HANGTUAH - HARAPAN RAYA",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.62.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6563,
		name: "SIMPANG BADAK",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.21.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6564,
		name: "STADION RUMBAI 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.45.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6565,
		name: "STADION RUMBAI 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.45.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6566,
		name: "STADION RUMBAI 3",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.45.4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6567,
		name: "STADION RUMBAI 4",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.45.5/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6568,
		name: "SEMBILANG - SEKOLAH 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.46.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6569,
		name: "SEMBILANG - SEKOLAH 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.46.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6570,
		name: "SEMBILANG - SEKOLAH 3",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.46.4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6571,
		name: "TAMAN LABUAI 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.41.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6572,
		name: "TAMAN LABUAI 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.41.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6573,
		name: "TAMAN LABUAI 3",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.41.4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6574,
		name: "TAMAN LABUAI 4",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.41.5/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6575,
		name: "TAMAN LABUAI 5",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.41.6/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6576,
		name: "RUMAH SINGGAH TUAN KADI 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.42.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6577,
		name: "RUMAH SINGGAH TUAN KADI 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.42.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6578,
		name: "RUMAH SINGGAH TUAN KADI 3",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.42.4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6579,
		name: "RUMAH SINGGAH TUAN KADI 4",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.42.5/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6580,
		name: "RUMAH SINGGAH TUAN KADI 5",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.42.6/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6581,
		name: "DEPAN SKA",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.53.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6582,
		name: "Flyover Sudirman - Nangka",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.51.6/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6583,
		name: "Simpang Sudirman- Nangka (Announcer)",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.51.7/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6584,
		name: "SOEKARNO HATTA - ARIFIN AHMAD 3",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.16.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6585,
		name: "SOEKARNO HATTA - ARIFIN AHMAD 4",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.16.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6586,
		name: "DEPAN BATERAI P",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.56.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6587,
		name: "SIMPANG GARUDA SAKTI 4",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.15.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6588,
		name: "Flyover Sudirman - Nangka",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.51.5/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6589,
		name: "PELABUHAN SUNGAI DUKU",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.31.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6590,
		name: "PTZ DIPO - GAJAH MADA",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.49.6/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6591,
		name: "SIMPANG PARIT INDAH",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.8.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6592,
		name: "KH AHMAD DAHLAN - DURIAN",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.13.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6593,
		name: "SIMPANG KELAPA SAWIT 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.3.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6594,
		name: "SIMPANG BUKIT BARISAN 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.1.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6595,
		name: "SIMPANG BUKIT BARISAN 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.1.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6596,
		name: "SIMPANG PASIR PUTIH 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.6.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6597,
		name: "SIMPANG PASIR PUTIH 2",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.6.3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6598,
		name: "RTH KACANG MAYANG",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-172.19.1.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6599,
		name: "SIMPANG BADAK 1",
		location: "Dishub Kota Pekanbaru",
		streamUrl: "https://cctv.pekanbaru.go.id/hls/cam-10.200.21.2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "riau",
		city: "Kota Pekanbaru"
	},
	{
		id: 6600,
		name: "Simpang PDAM Kamera 1",
		location: "Kominfo Kota Padang Panjang",
		streamUrl: "https://mtx.padangpanjang.go.id:3443/cam11/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang Panjang"
	},
	{
		id: 6601,
		name: "Simpang Pasar Kamera 1",
		location: "Kominfo Kota Padang Panjang",
		streamUrl: "https://mtx.padangpanjang.go.id:3443/cam15/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang Panjang"
	},
	{
		id: 6602,
		name: "Simpang 8 Kamera 1",
		location: "Kominfo Kota Padang Panjang",
		streamUrl: "https://mtx.padangpanjang.go.id:3443/cam13/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang Panjang"
	},
	{
		id: 6603,
		name: "Simpang 8 Kamera 2",
		location: "Kominfo Kota Padang Panjang",
		streamUrl: "https://mtx.padangpanjang.go.id:3443/cam14/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang Panjang"
	},
	{
		id: 6604,
		name: "Simpang SMPN 5 Kamera 1",
		location: "Kominfo Kota Padang Panjang",
		streamUrl: "https://mtx.padangpanjang.go.id:3443/cam12/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang Panjang"
	},
	{
		id: 6605,
		name: "Simpang M.Syafe'i Kamera 1",
		location: "Kominfo Kota Padang Panjang",
		streamUrl: "https://mtx.padangpanjang.go.id:3443/cam2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang Panjang"
	},
	{
		id: 6606,
		name: "Simpang AB Mart Kamera 1",
		location: "Kominfo Kota Padang Panjang",
		streamUrl: "https://mtx.padangpanjang.go.id:3443/cam8/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang Panjang"
	},
	{
		id: 6607,
		name: "Simpang AB Mart Kamera 2",
		location: "Kominfo Kota Padang Panjang",
		streamUrl: "https://mtx.padangpanjang.go.id:3443/cam9/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang Panjang"
	},
	{
		id: 6608,
		name: "Simpang Kacang Kayu Kamera 1",
		location: "Kominfo Kota Padang Panjang",
		streamUrl: "https://mtx.padangpanjang.go.id:3443/cam6/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang Panjang"
	},
	{
		id: 6609,
		name: "Simpang Kacang Kayu Kamera 2",
		location: "Kominfo Kota Padang Panjang",
		streamUrl: "https://mtx.padangpanjang.go.id:3443/cam7/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang Panjang"
	},
	{
		id: 6610,
		name: "Simpang Ekor Lubuk Kamera 1",
		location: "Kominfo Kota Padang Panjang",
		streamUrl: "https://mtx.padangpanjang.go.id:3443/cam3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang Panjang"
	},
	{
		id: 6611,
		name: "Simpang MTSN Ganting Kamera 1",
		location: "Kominfo Kota Padang Panjang",
		streamUrl: "https://mtx.padangpanjang.go.id:3443/cam4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang Panjang"
	},
	{
		id: 6612,
		name: "Simpang MTSN Ganting Kamera 2",
		location: "Kominfo Kota Padang Panjang",
		streamUrl: "https://mtx.padangpanjang.go.id:3443/cam5/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang Panjang"
	},
	{
		id: 6613,
		name: "Simpang PDAM Kamera 2",
		location: "Kominfo Kota Padang Panjang",
		streamUrl: "https://mtx.padangpanjang.go.id:3443/cam10/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang Panjang"
	},
	{
		id: 6614,
		name: "Simpang Serambi Kamera 1",
		location: "Kominfo Kota Padang Panjang",
		streamUrl: "https://mtx.padangpanjang.go.id:3443/cam1/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Padang Panjang"
	},
	{
		id: 6615,
		name: "Simpang Pasar Banto [D1]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d1/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6616,
		name: "Simpang BNI [D2]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d2/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6617,
		name: "Batas Kota Birugo [D4]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d4/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6618,
		name: "Batas Kota Birugo [D45]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls2/1JsXXZ1uXKOKRw26u67F4mrsN3bTYI/hls/5uGBKQdmwh/cam1d45/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6619,
		name: "Simpang Aur [D5]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d5/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6620,
		name: "Lapangan Kantin [D6]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d6/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6621,
		name: "Lapangan Kantin [D7]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d7/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6622,
		name: "Lapangan Kantin [D8]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d8/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6623,
		name: "Lapangan Kantin [D43]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls2/1JsXXZ1uXKOKRw26u67F4mrsN3bTYI/hls/5uGBKQdmwh/cam1d43/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6624,
		name: "Lapangan Kantin [D44]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls2/1JsXXZ1uXKOKRw26u67F4mrsN3bTYI/hls/5uGBKQdmwh/cam1d44/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6625,
		name: "Simpang Surau Gadang [D9]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d9/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6626,
		name: "Simpang Surau Gadang [D25]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d25/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6627,
		name: "Simpang Kangkuang [D10]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d10/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6628,
		name: "Simpang Kangkuang [D16]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls2/1JsXXZ1uXKOKRw26u67F4mrsN3bTYI/hls/5uGBKQdmwh/cam2d16/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6629,
		name: "Simpang Depan DPRD [D11]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d11/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6630,
		name: "Panorama [D12]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d12/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6631,
		name: "Panorama [D41]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls2/1JsXXZ1uXKOKRw26u67F4mrsN3bTYI/hls/5uGBKQdmwh/cam1d41/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6632,
		name: "Simpang Gaduik [D13]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d13/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6633,
		name: "Simpang Tembok [D14]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d14/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6634,
		name: "Simpang Tembok [D15]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d15/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6635,
		name: "Simpang Tembok [D16]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d16/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6636,
		name: "Jam Gadang [D17]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d17/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6637,
		name: "Jam Gadang [D18]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d18/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6638,
		name: "Simpang Garegeh [D19]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d19/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6639,
		name: "Simpang Garegeh [D20]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d20/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6640,
		name: "Simpang Manggis [D22]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d22/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6641,
		name: "Simpang Manggis [D23]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d23/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6642,
		name: "Simpang Manggis [D24]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d24/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6643,
		name: "Simpang Yarsi [D27]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d27/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6644,
		name: "Simpang Yarsi [D36]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls2/1JsXXZ1uXKOKRw26u67F4mrsN3bTYI/hls/5uGBKQdmwh/cam1d36/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6645,
		name: "Simpang Mandiangin [D28]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d28/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6646,
		name: "Simpang Mandiangin [D30]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d30/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6647,
		name: "Simpang Mandiangin [D31]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls2/1JsXXZ1uXKOKRw26u67F4mrsN3bTYI/hls/5uGBKQdmwh/cam1d31/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6648,
		name: "Simpang Tarok [D26]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls1/S8CLldgSvMnakXwcqcfUXXHsV1V3D4/hls/vaGEV01I5C/cam1d26/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6649,
		name: "Simpang Tarok [D32]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls2/1JsXXZ1uXKOKRw26u67F4mrsN3bTYI/hls/5uGBKQdmwh/cam1d32/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6650,
		name: "Simpang Tarok [D33]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls2/1JsXXZ1uXKOKRw26u67F4mrsN3bTYI/hls/5uGBKQdmwh/cam1d33/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6651,
		name: "Simpang Jirek [D37]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls2/1JsXXZ1uXKOKRw26u67F4mrsN3bTYI/hls/5uGBKQdmwh/cam1d37/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6652,
		name: "Simpang Jirek [D38]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls2/1JsXXZ1uXKOKRw26u67F4mrsN3bTYI/hls/5uGBKQdmwh/cam1d38/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6653,
		name: "Simpang Jirek [D39]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls2/1JsXXZ1uXKOKRw26u67F4mrsN3bTYI/hls/5uGBKQdmwh/cam1d39/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6654,
		name: "Simpang Jirek [D40]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls2/1JsXXZ1uXKOKRw26u67F4mrsN3bTYI/hls/5uGBKQdmwh/cam1d40/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6655,
		name: "Simpang Parak Kopi Bawah [D1]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls3/wlRJXDnLF0nDarpukpIkiPcPiJquQU/hls/5uGBKQdmwh/cam2d1/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6656,
		name: "Simpang Parak Kopi Bawah [D3]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls3/wlRJXDnLF0nDarpukpIkiPcPiJquQU/hls/5uGBKQdmwh/cam2d3/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6657,
		name: "Bantola [D13]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls3/wlRJXDnLF0nDarpukpIkiPcPiJquQU/hls/5uGBKQdmwh/cam2d13/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6658,
		name: "Simpang Parak Kopi Dalam [D14]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls3/wlRJXDnLF0nDarpukpIkiPcPiJquQU/hls/5uGBKQdmwh/cam2d14/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6659,
		name: "Banto Laweh [D5]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls3/wlRJXDnLF0nDarpukpIkiPcPiJquQU/hls/5uGBKQdmwh/cam2d5/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6660,
		name: "Banto Laweh [D8]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls3/wlRJXDnLF0nDarpukpIkiPcPiJquQU/hls/5uGBKQdmwh/cam2d8/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6661,
		name: "Banto Laweh [D9]",
		location: "Kominfo Kota Bukittinggi",
		streamUrl: "https://hls.bukittinggikota.go.id/hls3/wlRJXDnLF0nDarpukpIkiPcPiJquQU/hls/5uGBKQdmwh/cam2d9/s.m3u8",
		kind: "hls",
		builtin: true,
		region: "sumbar",
		city: "Kota Bukittinggi"
	},
	{
		id: 6662,
		name: "Bustanussalatin 4",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/18d891c1-16e0-423d-a23d-1ea51c1b548f.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6663,
		name: "Bustanussalatin 7",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/5031c4f6-655d-4610-9adf-85a0f5f3b52e.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6664,
		name: "Bustanussalatin 1",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/915ad1fb-eb2b-4189-bf36-30f70439b7a0.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6665,
		name: "Bustanussalatin 2",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/021969d5-9423-48e7-8da3-1fb9a60d90dd.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6666,
		name: "Bustanussalatin 6",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/b01a5c35-e3b0-4a61-a09d-62778b65ffee.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6667,
		name: "Bustanussalatin 5",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/5f988854-a6b6-4a9e-8c50-8a5aad4978df.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6668,
		name: "Bustanussalatin 11",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/4dbf5062-1dd6-4a90-aaab-18137a273364.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6669,
		name: "Bustanussalatin 12",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/97db225f-777e-40b7-8813-55fc3fadfae0.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6670,
		name: "Bustanussalatin 13",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/a54c79fc-4e10-4c83-9a79-9a71d70573ee.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6671,
		name: "Bustanussalatin 15",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/d3fb9a70-ce0b-4b26-89ee-1057d0d388f3.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6672,
		name: "Bustanussalatin 16",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/8f86dfa2-14a3-4b07-ac4a-b7eda275a0d2.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6673,
		name: "Bustanussalatin 17",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/cfe4e601-c201-4d65-9b06-e647f60334f9.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6674,
		name: "Ulee Lheue 1.1",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/6d69d062-c646-4769-836b-726c0aac4c61.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6675,
		name: "Ulee Lheue 2.1",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/d42ba716-0f1d-4cee-bc52-5996486e9670.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6676,
		name: "Ulee Lheue 2.2",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/7eec00d1-9025-4c1c-9007-7a742cac3dd8.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6677,
		name: "Ulee Lheue 3.1",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/f6af3542-9a27-4984-b1d8-55d714ad83fc.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6678,
		name: "Ulee Lheue 3.2",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/4c184ff0-38f1-4b5c-b2d8-6ffd5ecb81f1.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6679,
		name: "Ulee Lheue 4.1",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/61304885-5ebf-4ee2-b06e-c178e58ff9c8.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6680,
		name: "Ulee Lheue 4.2",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/9b605784-8ee6-47f0-a96c-f5133b000888.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6681,
		name: "Ulee Lheue 5.1",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/8372de41-940c-4cad-a72c-2a05ecb8b9f4.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6682,
		name: "Ulee Lheue 5.2",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/dbadf9aa-96e3-43e7-95c0-04e95ef2a145.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6683,
		name: "Ulee Lheue 6.1",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/2c86b1ff-d015-4fcd-b850-4e85aaa69a95.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6684,
		name: "Ulee Lheue 6.2",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/8f2c060c-f252-4356-a47c-e5817244ec67.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6685,
		name: "Ulee Lheue 7.1",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/d6077432-f579-475b-aec1-9c5c91a70b0f.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6686,
		name: "Ulee Lheue 7.2",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/82b5342a-6359-4624-86f5-6e18feee1043.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6687,
		name: "Ulee Lheue 8.1",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/50dbc15a-978f-4028-8733-377a96d424b1.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6688,
		name: "Ulee Lheue 8.2",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/e8e589b7-1e9a-4854-98ad-18330d8121e1.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6689,
		name: "Ulee Lheue 9.1",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/9e38b13c-4a59-42de-8be6-47edf4412990.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6690,
		name: "Ulee Lheue 9.2",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/2ce959d1-f8b1-4b11-8644-ad3e10188f62.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6691,
		name: "Ulee Lheue 10.1",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/58e5d7c0-8a48-4ef7-95e3-d9f7d3128468.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6692,
		name: "Ulee Lheue 10.2",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/606b3d87-3c52-4cfc-bfe9-12eb5f6e5192.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6693,
		name: "Bustanussalatin 4",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/c7afe47d-fc16-4080-9c41-5b042078febf.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6694,
		name: "Bustanussalatin 9",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/b3ee1b6a-b3ec-496a-a816-baf90977d0bb.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6695,
		name: "Ulee Lheue 1.2",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/65e65676-73b9-450b-9548-d1b4b5f7d95c.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6696,
		name: "Diponegoro 1",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/563a15fa-e447-4ae1-a779-165693035eed.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6697,
		name: "Diponegoro 2",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/14d01de2-7b3b-45aa-b915-68f7aa92edac.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6698,
		name: "Diponegoro 3",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/dee20d21-a2d1-46b0-885f-f52461e1bc28.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6699,
		name: "Diponegoro 4",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/a67393b6-b543-48ae-9eb9-67c6aae29f3a.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6700,
		name: "Diponegoro 5",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/f69d3a9d-1e15-43ac-9d7f-45f37bf9e2b8.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6701,
		name: "Diponegoro 190 View",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/4b901db2-a552-4e8f-a8c4-eddda4664fcc.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6702,
		name: "Diponegoro SP Ranup",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/ed26510d-a708-4529-aa8e-63c9cc34761f.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6703,
		name: "Kartini 190 View",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/9835c704-ac25-4433-8c9b-fa1b2854dfcc.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6704,
		name: "Kartini 2",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/54cc9a46-6e66-4a61-b65c-fd148871ba3f.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6705,
		name: "Kartini 1",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/bf50d9cf-9cb4-4dfa-a202-f034e34ba349.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6706,
		name: "Lhong Raya 1",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/a9cbcff3-4231-4d7b-b35a-b9d127342bd7.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6707,
		name: "Lhong Raya 2",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/6168e513-4cae-4846-8f1d-cc21361e9cd8.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6708,
		name: "Lhong Raya 3",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/3bd4149b-a158-4918-be5d-6bcf179a5e45.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6709,
		name: "Lhong Raya 4",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/34bd32ae-f5e0-4b9a-bc3f-da60da6f3a40.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6710,
		name: "Lhong Raya 5",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/13ff40bd-9ac8-403f-a548-aef70fe66ec7.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6711,
		name: "Lhong Raya Dome",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/8a37e1c4-2798-4112-8fa4-3de04e656d29.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6712,
		name: "B Salatin 10 HD",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/3a08429d-e0d8-4fcf-9ea4-f436ba595617.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6713,
		name: "B Salatin 10 PTZ",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/3d7f7adc-6d17-4e32-ada4-8715e3d8f4ac.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6714,
		name: "PTZ Pintu Masuk Pelabuhan",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/695d63b8-7d00-492e-98be-b07049d50dfb.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6715,
		name: "PTZ Bundaran Pelabuhan 2",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/79579919-e536-4e8e-9fb8-e573af3bdd7a.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6716,
		name: "PTZ Bundaran Pelabuhan",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/d48d74c5-ae9a-4693-81d9-8218fc3c50d9.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6717,
		name: "B Salatin 8 PTZ",
		location: "DISKOMINFOTIK Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/fc8168e4-868c-4492-8468-4998ffd4f8f3.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6718,
		name: "Pantau Ketinggian Air - Putroe Phang",
		location: "BPBD Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/23f96d6f-6abf-4300-b1f9-a0a3486fe0fe.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6719,
		name: "Pantau Ketinggian Air - Kampung Baru",
		location: "BPBD Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/74dadb96-1e06-466e-bb67-3c9a45ac6d28.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6720,
		name: "Pantau Ketinggian Air - KM 0",
		location: "BPBD Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/f80e3d05-1bfa-456c-8da3-0c25bdb44241.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6721,
		name: "Pantau Ketinggian Air - Geuceu Meunara",
		location: "BPBD Kota Banda Aceh",
		streamUrl: "https://api.bandaacehkota.go.id/cctv/memfs/3f3b9dba-fbd5-4a5e-8217-1cc41393dcd7.m3u8",
		kind: "hls",
		builtin: true,
		region: "aceh",
		city: "Kota Banda Aceh"
	},
	{
		id: 6722,
		name: "Simpang Tonjong Arah Tyara",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/JxZImmEqsMsGIkvl11101292506546.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6723,
		name: "SP. Lokasana",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/087972640406421621987862.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6724,
		name: "Simpang Cirahong Arah Nagrak",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/2lXC4ckpEIMOOeu812101585077277.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6725,
		name: "Simpang Tonjong Arah Alun Alun",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/X05ielUCi3yg0qGw11383012047454.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6726,
		name: "Simpang Pahlawan Arah Tasik",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/ZWkyJ1Y0nbyfPDX6115497951775580.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6727,
		name: "Simpang Cirahong Arah Pahlawan",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/qICgFGuVziCYmcpL29436246801255.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6728,
		name: "Simpang Rumah Sakit",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/9eeihg8mCPjdSPZA11438123584949.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6729,
		name: "Simpang Ramona Arah Stasiun",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/Gil7iBjt6ifeZweD11492401663749.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6730,
		name: "Simpang Pasar Ciamis Arah Graha",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/b9oVcRmb6mygovh711323506940850.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6731,
		name: "Simpang Ramona Arah Pusaka",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/hh6qhYgQ4PQFkmEy11620099659764.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6732,
		name: "Simpang Graha Arah Kodim",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/jfBkbIf4VOZN1pqr12222132016316.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6733,
		name: "Simpang Pahlawan Arah Benteng",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/mlyBgXYmbs62oPK1115697332827732.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6734,
		name: "Simpang Graha Arah Pusaka",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/pSKFpYiCGcyKWWb812166747317920.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6735,
		name: "Simpang Kodim Arah Islamic Center",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/2qLLaZwZ84dVBWiI11686757500847.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6736,
		name: "Simpang Ramona Arah Alun alun",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/T1RDCka4hOT8XaYA12331511488363.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6737,
		name: "Simpang Pahlawan Arah Ciamis",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/gLLoY1uqLSTTHKHN11918887577126.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6738,
		name: "Simpang Kodim",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/llKMI6Md87NqN3AA11768312384889.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6739,
		name: "Simpang Kodim Arah Banjar",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/lwIqNcCk4X9zcERz12099901714808.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6740,
		name: "Simpang Pusaka Arah Ramona",
		location: "Dishub Kab. Ciamis",
		streamUrl: "https://ams.ciamiskab.go.id:5443/LiveApp/streams/6iDzPLcO3yq4pBzp11977624022919.m3u8",
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kab. Ciamis"
	},
	{
		id: 6741,
		name: "Krapyak",
		location: "Dishub Kota Semarang",
		streamUrl: "http://www.lalinsemarang.info:1935/live/krapyak.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Semarang"
	},
	{
		id: 6742,
		name: "Kalibanteng 1",
		location: "Dishub Kota Semarang",
		streamUrl: "http://www.lalinsemarang.info:1935/live/kalibanteng.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Semarang"
	},
	{
		id: 6743,
		name: "Kalibanteng 2",
		location: "Dishub Kota Semarang",
		streamUrl: "http://www.lalinsemarang.info:1935/live/kalibanteng2.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Semarang"
	},
	{
		id: 6744,
		name: "Kaligarang",
		location: "Dishub Kota Semarang",
		streamUrl: "http://www.lalinsemarang.info:1935/live/kaligarang.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Semarang"
	},
	{
		id: 6745,
		name: "Mangkang",
		location: "Dishub Kota Semarang",
		streamUrl: "http://www.lalinsemarang.info:1935/live/mangkang.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Semarang"
	},
	{
		id: 6746,
		name: "Terboyo",
		location: "Dishub Kota Semarang",
		streamUrl: "http://www.lalinsemarang.info:1935/live/terboyo.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Semarang"
	},
	{
		id: 6747,
		name: "Kyai Saleh - Pandanaran",
		location: "Dishub Kota Semarang",
		streamUrl: "http://www.lalinsemarang.info:1935/live/kyaisaleh.stream/playlist.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Semarang"
	},
	{
		id: 6748,
		name: "Terminal Timur",
		location: "Dishub Kota Pekalongan",
		streamUrl: "http://103.31.227.214:80/camera/TERMINAL_CH1.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Pekalongan"
	},
	{
		id: 6749,
		name: "Posis Timur",
		location: "Dishub Kota Pekalongan",
		streamUrl: "http://103.31.227.214/camera/POSIS_CH1.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Pekalongan"
	},
	{
		id: 6750,
		name: "Grogolan",
		location: "Dishub Kota Pekalongan",
		streamUrl: "http://103.31.227.214/camera/GROGOLAN_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Pekalongan"
	},
	{
		id: 6751,
		name: "Dharma Bakti Timur",
		location: "Dishub Kota Pekalongan",
		streamUrl: "http://103.31.227.214:80/camera/DHARMA_BAKTI_CH1.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Pekalongan"
	},
	{
		id: 6752,
		name: "Ponolawen",
		location: "Dishub Kota Pekalongan",
		streamUrl: "http://103.31.227.214:80/camera/PONOLAWEN_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Pekalongan"
	},
	{
		id: 6753,
		name: "Muhammadiyah Timur",
		location: "Dishub Kota Pekalongan",
		streamUrl: "http://103.31.227.214:80/camera/MUHAMMADIYAH_FIX1.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Pekalongan"
	},
	{
		id: 6754,
		name: "Stasiun",
		location: "Dishub Kota Pekalongan",
		streamUrl: "http://103.31.227.214:80/camera/STASIUN_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Pekalongan"
	},
	{
		id: 6755,
		name: "Pusri Timur",
		location: "Dishub Kota Pekalongan",
		streamUrl: "http://103.31.227.214:80/camera/PUSRI_FIX1.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Pekalongan"
	},
	{
		id: 6756,
		name: "Tirto",
		location: "Dishub Kota Pekalongan",
		streamUrl: "http://103.31.227.214:80/camera/TIRTO_FIX1.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Pekalongan"
	},
	{
		id: 6757,
		name: "Gambaran",
		location: "Dishub Kota Pekalongan",
		streamUrl: "http://103.31.227.214:80/camera/GAMBARAN_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Pekalongan"
	},
	{
		id: 6758,
		name: "Polsek Timur",
		location: "Dishub Kota Pekalongan",
		streamUrl: "http://103.31.227.214:80/camera/POLSEKTIMUR_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Pekalongan"
	},
	{
		id: 6759,
		name: "Alun Alun",
		location: "Dishub Kota Pekalongan",
		streamUrl: "http://103.31.227.214:80/camera/ALUNALUN_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Pekalongan"
	},
	{
		id: 6760,
		name: "Matahari",
		location: "Dishub Kota Pekalongan",
		streamUrl: "http://103.31.227.214:80/camera/MATAHARI_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Pekalongan"
	},
	{
		id: 6761,
		name: "Dr Cipto",
		location: "Dishub Kota Pekalongan",
		streamUrl: "http://103.31.227.214:80/camera/DRCIPTO_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Pekalongan"
	},
	{
		id: 6762,
		name: "THR",
		location: "Dishub Kota Pekalongan",
		streamUrl: "http://103.31.227.214:80/camera/THR_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Pekalongan"
	},
	{
		id: 6763,
		name: "A Yani",
		location: "Dishub Kota Pekalongan",
		streamUrl: "http://103.31.227.214:80/camera/AYANI_PTZ.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Pekalongan"
	},
	{
		id: 6764,
		name: "Pos Dieng",
		location: "Dishub Provinsi Jawa Tengah",
		streamUrl: "https://cctv.perhubunganjateng.online/Dieng/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Posko Provinsi Jateng"
	},
	{
		id: 6765,
		name: "Pos Bayeman",
		location: "Dishub Provinsi Jawa Tengah",
		streamUrl: "https://cctv.perhubunganjateng.online/Bayeman/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Posko Provinsi Jateng"
	},
	{
		id: 6766,
		name: "Pos Gombong",
		location: "Dishub Provinsi Jawa Tengah",
		streamUrl: "https://cctv.perhubunganjateng.online/Gombong/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Posko Provinsi Jateng"
	},
	{
		id: 6767,
		name: "Pos Buntu",
		location: "Dishub Provinsi Jawa Tengah",
		streamUrl: "https://cctv.perhubunganjateng.online/Buntu/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Posko Provinsi Jateng"
	},
	{
		id: 6768,
		name: "Pos Wangon",
		location: "Dishub Provinsi Jawa Tengah",
		streamUrl: "https://cctv.perhubunganjateng.online/Wangon/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Posko Provinsi Jateng"
	},
	{
		id: 6769,
		name: "Pos Bumiayu",
		location: "Dishub Provinsi Jawa Tengah",
		streamUrl: "https://cctv.perhubunganjateng.online/Bumiayu/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Posko Provinsi Jateng"
	},
	{
		id: 6770,
		name: "Pos Brebes",
		location: "Dishub Provinsi Jawa Tengah",
		streamUrl: "https://cctv.perhubunganjateng.online/Brebes/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Posko Provinsi Jateng"
	},
	{
		id: 6771,
		name: "Pos Klaten",
		location: "Dishub Provinsi Jawa Tengah",
		streamUrl: "https://cctv.perhubunganjateng.online/Klaten/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Posko Provinsi Jateng"
	},
	{
		id: 6772,
		name: "Pos Bandungan",
		location: "Dishub Provinsi Jawa Tengah",
		streamUrl: "https://cctv.perhubunganjateng.online/Bandungan/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Posko Provinsi Jateng"
	},
	{
		id: 6773,
		name: "Pos Bawen",
		location: "Dishub Provinsi Jawa Tengah",
		streamUrl: "https://cctv.perhubunganjateng.online/Bawen/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Posko Provinsi Jateng"
	},
	{
		id: 6774,
		name: "Gerbang Masuk",
		location: "Kominfo Kota Salatiga · Kompleks Sukowati",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/157deca9-af1d-4ac2-84da-421faafdb1d1.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6775,
		name: "Parkiran DPRD",
		location: "Kominfo Kota Salatiga · Kompleks Sukowati",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/4cbc8623-6f48-47f7-a0fd-6c59e2e54f86.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6776,
		name: "Simpang Kecandran Selatan",
		location: "Kominfo Kota Salatiga · Kecandran",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/34f5cb55-5bf8-4a73-bd36-8993df16aee2.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6777,
		name: "Parkiran Pendopo Bung Karno",
		location: "Kominfo Kota Salatiga · Kompleks Sukowati",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/28102e8e-325e-49bb-a769-ae9a2098f4ee.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6778,
		name: "Simpang Cebongan Utara",
		location: "Kominfo Kota Salatiga · Cebongan",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/0597120c-9a17-43eb-9748-e9436973c958.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6779,
		name: "Lapangan Tengah",
		location: "Kominfo Kota Salatiga · Kompleks Sukowati",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/e1bef167-6cf8-40af-8c1a-c3481e484445.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6780,
		name: "Simpang Cebongan Selatan",
		location: "Kominfo Kota Salatiga · Cebongan",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/edcfccff-7407-4f5a-9666-a3e263d8c6d2.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6781,
		name: "Lapangan Barat",
		location: "Kominfo Kota Salatiga · Kompleks Sukowati",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/58c8cc68-59f9-41e9-9fcf-3ead63b4cc0a.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6782,
		name: "Lapangan Timur",
		location: "Kominfo Kota Salatiga · Kompleks Sukowati",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/1ba44fd3-f269-4b1e-aa5d-90256ec360a3.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6783,
		name: "Simpang Pulutan Utara",
		location: "Kominfo Kota Salatiga · Pulutan",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/6257f313-5db4-4b88-8f22-0ddc9427808e.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6784,
		name: "Simpang 4 Pasar Sapi",
		location: "Kominfo Kota Salatiga · Pasar Sapi",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/290488df-9871-4a19-8752-565bee426e3f.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6785,
		name: "Simpang 3 Pasar Sapi",
		location: "Kominfo Kota Salatiga · Pasar Sapi",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/eddbd084-36ea-4571-807e-415f3d38122e.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6786,
		name: "Simpang Jetis",
		location: "Kominfo Kota Salatiga · Jetis",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/93e5efe0-cf8e-4e21-a3f5-2a4fe51db504.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6787,
		name: "Simpang ABC (dari Solo)",
		location: "Kominfo Kota Salatiga · ABC",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/c7b21a16-6740-4576-b8d2-7438988895e7.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6788,
		name: "Simpang ABC (Jl. Argoyuwono)",
		location: "Kominfo Kota Salatiga · ABC",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/cd4244c9-d881-48cd-b348-65b8eb5375b9.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6789,
		name: "Simpang ABC (dari Kota)",
		location: "Kominfo Kota Salatiga · ABC",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/ee1e0d76-96b9-43ce-a1bb-d647245a35c0.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6790,
		name: "Simpang ABC (Jl. Argotunggal)",
		location: "Kominfo Kota Salatiga · ABC",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/476d6a15-b1a4-494c-9112-205456799aa8.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6791,
		name: "Simpang ABC (Dome)",
		location: "Kominfo Kota Salatiga · ABC",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/9ca726bb-429c-40af-9b42-6f798d53ea50.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6792,
		name: "Bundaran Ramayana",
		location: "Kominfo Kota Salatiga · Jalan Diponegoro Salatiga",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/43ce7803-4199-44ae-a886-00b0aa15325e.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6793,
		name: "BTN",
		location: "Kominfo Kota Salatiga · Jalan Diponegoro Salatiga",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/f87ee50e-6d86-461e-b142-f084223a789e.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6794,
		name: "Pertigaan Depan BRI",
		location: "Kominfo Kota Salatiga · Jalan Diponegoro Salatiga",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/6e8f97b5-221f-4541-838f-eb9dd8b8cd6f.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6795,
		name: "BRI",
		location: "Kominfo Kota Salatiga · Jalan Diponegoro Salatiga",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/f9d1c332-b429-4f91-997c-19cc29f291fe.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6796,
		name: "Pertigaan BRI",
		location: "Kominfo Kota Salatiga · Jalan Diponegoro Salatiga",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/d0477be8-96cf-4af3-8f0c-68b8c48363d5.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6797,
		name: "Gereja Paulus Miki",
		location: "Kominfo Kota Salatiga · Jalan Diponegoro Salatiga",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/3dc9728f-0684-4f81-9e72-1c147c13a5fe.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6798,
		name: "Disbudpar Timur",
		location: "Kominfo Kota Salatiga · Jalan Diponegoro Salatiga",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/63769f3e-4ce8-4401-9041-57a79fcfc2bd.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6799,
		name: "Perempatan Rutan",
		location: "Kominfo Kota Salatiga · Jalan Diponegoro Salatiga",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/2f341b77-3173-4377-94fc-9f1afdf1db17.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6800,
		name: "Depan Stella Barat",
		location: "Kominfo Kota Salatiga · Jalan Diponegoro Salatiga",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/ca603c6e-a978-47e1-991a-03b1f67411a5.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6801,
		name: "Perempatan Rutan Barat",
		location: "Kominfo Kota Salatiga · Jalan Diponegoro Salatiga",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/6ebe5a11-cd74-44f3-b244-2567a5b817a1.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6802,
		name: "GKJ",
		location: "Kominfo Kota Salatiga · Jalan Diponegoro Salatiga",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/17b95469-b1ef-450a-bce7-9555f3f5fa6c.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6803,
		name: "Gerbang UKSW Barat",
		location: "Kominfo Kota Salatiga · Jalan Diponegoro Salatiga",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/a06ffe1d-1490-4b46-9189-c2b951c7c946.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6804,
		name: "Gerbang UKSW Timur",
		location: "Kominfo Kota Salatiga · Jalan Diponegoro Salatiga",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/47c4b307-e909-4c79-bd94-f667f6676427.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6805,
		name: "Depan Pizza Hut",
		location: "Kominfo Kota Salatiga · Jalan Diponegoro Salatiga",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/7f390c90-9305-40ac-af63-621bab2f212f.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6806,
		name: "Simpang Tingkir (DOME)",
		location: "Kominfo Kota Salatiga · SIMPANG TINGKIR",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/142aad5b-6baf-494c-be5a-0bbdafab3ab4.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6807,
		name: "Simpang Tingkir (Jl. Soekarno Hatta)",
		location: "Kominfo Kota Salatiga · SIMPANG TINGKIR",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/fd95302c-0895-429e-bb77-2b0b1d5e491f.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6808,
		name: "Simpang Tingkir (Jl. Tingkir Raya)",
		location: "Kominfo Kota Salatiga · Simpang Tingkir",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/8a141a15-6083-4001-b157-94bbfc87204b.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6809,
		name: "Simpang Tingkir (Jl. Cebongan Raya)",
		location: "Kominfo Kota Salatiga · SIMPANG TINGKIR",
		streamUrl: "https://restreamer.salatiga.go.id/memfs/b094c5d7-4ec5-40e9-afdd-60b5ab030454.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kota Salatiga"
	},
	{
		id: 6810,
		name: "Soetta",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam1/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6811,
		name: "Soetta 2",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam2/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6812,
		name: "Simpang 4 (SMP N 5 Kebumen)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam3/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6813,
		name: "Merdeka (Timur 1)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam4/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6814,
		name: "Merdeka (Timur 2)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam5/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6815,
		name: "Alun-Alun (Parkiran Timur)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam6/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6816,
		name: "Alun-Alun (Parkiran Selatan & Fitnes)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam7/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6817,
		name: "Alun-Alun (Pos Keamanan)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam8/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6818,
		name: "Alun-Alun (Selatan-Barat)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam9/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6819,
		name: "Alun-Alun (Selatan-Timur)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam10/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6820,
		name: "Alun-Alun (Fitnes)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam11/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6821,
		name: "Alun-Alun (Pintu Masuk Timur)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam12/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6822,
		name: "Alun-Alun (Pintu Keluar Timur)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam13/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6823,
		name: "Alun-Alun (Toilet Utara-Timur)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam14/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6824,
		name: "Alun-Alun (Lapangan Utara-Timur)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam18/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6825,
		name: "Alun-Alun (Air Mancur Timur)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam19/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6826,
		name: "Alun-Alun (Air Mancur Barat)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam15/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6827,
		name: "Alun-Alun (Teater)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam16/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6828,
		name: "Alun-Alun (Pintu Keluar Barat)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam17/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6829,
		name: "Alun-Alun (Pintu Masuk Barat)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam22/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6830,
		name: "Alun-Alun (Parkiran Barat)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam20/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6831,
		name: "Alun-Alun (Lapangan Utara Barat)",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam21/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6832,
		name: "Pendopo",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam23/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	},
	{
		id: 6833,
		name: "DPRD",
		location: "Dishub Kab. Kebumen",
		streamUrl: "https://stream.kebumenkab.go.id/cam24/index.m3u8",
		kind: "hls",
		builtin: true,
		region: "jateng",
		city: "Kab. Kebumen"
	}
];
var CLASS_IDS = [
	"motor",
	"mobil_pribadi",
	"bus",
	"truk",
	"sepeda",
	"orang"
];
var CLASS_META = {
	motor: {
		label: "MC · Motor",
		short: "MC",
		coco: ["motorcycle"],
		token: "var(--color-cls-motor)"
	},
	mobil_pribadi: {
		label: "LV · Mobil",
		short: "LV",
		coco: ["car"],
		token: "var(--color-cls-mobil)"
	},
	bus: {
		label: "BUS · Bus",
		short: "BUS",
		coco: ["bus"],
		token: "var(--color-cls-bus)"
	},
	truk: {
		label: "HV · Truk",
		short: "HV",
		coco: ["truck"],
		token: "var(--color-cls-truk)"
	},
	sepeda: {
		label: "BCY · Sepeda",
		short: "BCY",
		coco: ["bicycle"],
		token: "var(--color-cls-sepeda)"
	},
	orang: {
		label: "Orang",
		short: "ORANG",
		coco: ["person"],
		token: "var(--color-cls-orang)"
	}
};
var COCO_TO_CLASS = Object.fromEntries(CLASS_IDS.flatMap((id) => CLASS_META[id].coco.map((c) => [c, id])));
function emptyCounts() {
	return {
		motor: 0,
		mobil_pribadi: 0,
		bus: 0,
		truk: 0,
		sepeda: 0,
		orang: 0
	};
}
function defaultSettings() {
	return {
		linePercent: 62,
		lineX1: 10,
		lineY1: 62,
		lineX2: 90,
		lineY2: 62,
		lineXM: 50,
		lineYM: 62,
		countClasses: [...CLASS_IDS],
		aiEnabled: true,
		useCountingLine: false,
		confidence: .38,
		sceneMode: "traffic",
		viewProfile: "mixed",
		calibrationMeters: 10,
		calibrationPixels: 250
	};
}
var SERANG_CCTV = [
	[
		1,
		"Ciceri 1",
		"Jl. Jend. Sudirman, Sumurpecung, Kota Serang",
		"ciceri1"
	],
	[
		2,
		"Ciceri 2",
		"Jl. Jend. Sudirman, Sumurpecung, Kota Serang",
		"ciceri2"
	],
	[
		3,
		"Ciracas Sepang",
		"Jl. Ciracas, Serang",
		"sepang"
	],
	[
		4,
		"Gerbang Tol Serang Timur",
		"Jl. Akses Tol Serang Timur, Panancangan",
		"serangtimur"
	],
	[
		5,
		"Jembatan Bogeg 1",
		"Jl. Syekh Moh. Nawawi Albantani, Banjaragung",
		"Jembatanbogeg1"
	],
	[
		6,
		"Jembatan Bogeg 2",
		"Jl. Syekh Moh. Nawawi Albantani, Banjaragung",
		"Jembatanbogeg2"
	],
	[
		7,
		"Kaligandu",
		"Perempatan Lampu Merah Kaligandu",
		"kaligandu"
	],
	[
		8,
		"P3 Royal Baroe 01",
		"Jl. Sultan Agung Tirtayasa, Cimuncang",
		"p3royalbaroe01"
	],
	[
		9,
		"P3 Royal Baroe 02",
		"Jl. Juhdi, Cimuncang",
		"p3royalbaroe02"
	],
	[
		10,
		"P3 Royal Baroe 03",
		"Jl. Sultan Agung Tirtayasa, Cimuncang",
		"p3royalbaroe03"
	],
	[
		11,
		"P3 Taman Sari",
		"Jl. Kitapa, Cimuncang",
		"p3tamansari"
	],
	[
		12,
		"P4 Taman Sari",
		"Jl. Sultan Agung Tirtayasa, Cimuncang",
		"p4tamansari"
	],
	[
		13,
		"Pocis 01",
		"Simpang Empat Pocis - Royal Baroe",
		"pocis01"
	],
	[
		14,
		"Pocis 02",
		"Simpang Empat Pocis - Royal Baroe",
		"pocis02"
	],
	[
		15,
		"Royal Baroe 01",
		"Jl. Sultan Agung Tirtayasa, Cimuncang",
		"royal01"
	],
	[
		16,
		"Royal Baroe 02",
		"Jl. Sultan Agung Tirtayasa, Cimuncang",
		"royalbaroe02"
	],
	[
		17,
		"Royal Baroe 03",
		"Jl. Sultan Agung Tirtayasa, Cimuncang",
		"royalbaroe03"
	],
	[
		18,
		"Royal Baroe 04",
		"Jl. Sultan Agung Tirtayasa, Cimuncang",
		"royalbaroe04"
	],
	[
		19,
		"Royal Baroe 05",
		"Jl. Sultan Agung Tirtayasa, Cimuncang",
		"royalbaroe05"
	],
	[
		20,
		"Stasiun Kota Serang",
		"Jalan Ki Tapa No. 2, Cimuncang",
		"stasiunkotser"
	],
	[
		21,
		"Taman Sari 01",
		"Taman Sari Kota Serang",
		"tamansari01"
	],
	[
		22,
		"Taman Sari 02",
		"Taman Sari Kota Serang",
		"tamansari02"
	],
	[
		23,
		"Terminal Banten Lama",
		"Terminal Banten Lama Kota Serang",
		"terminalbantenlama"
	]
];
var TANGERANG_CCTV = [
	[
		"01jsnyfnzn18d0ca1m7p4ctvx1",
		"Jayanti 1 Arah Serang",
		"Jayanti"
	],
	[
		"01jsnyfnzqgp8ey0jpz4hec4xa",
		"Jayanti 2 Arah Gembong",
		"Jayanti"
	],
	[
		"01jsnyfnzs6e5818bdsed2jppp",
		"Cikupa Kedaton 1",
		"Cikupa"
	],
	[
		"01jsnyfnzt5nxdn9t5fzt0265r",
		"Cikupa Mas",
		"Cikupa"
	],
	[
		"01jsnyfnzv75f3w6m701qt8rn5",
		"Cisauk 1",
		"Cisauk"
	],
	[
		"01jsnyfnzwk8thm9m03a4prrfh",
		"Cisauk 2",
		"Cisauk"
	],
	[
		"01jsr079n4btzjemf6r9br473w",
		"Simpang Rajeg Kukun 1",
		"Rajeg"
	],
	[
		"01jsr0j5nwjcbthcb6aypa6dcr",
		"Simpang Rajeg Kukun 2",
		"Rajeg"
	],
	[
		"01jsr0t8vyed4mcezqccqfngha",
		"Simpang Pasar Kemis 1",
		"Pasar Kemis"
	],
	[
		"01jsr3dmjxav35pvcja8j4c6ac",
		"Simpang Pasar Kemis 2",
		"Pasar Kemis"
	],
	[
		"01jsr485tfw1cwwa1v6c3jpgfd",
		"Simpang Sepatan 1",
		"Sepatan"
	],
	[
		"01jsr4h8jwz9f0akrk9bd48qt7",
		"Simpang Sepatan 2",
		"Sepatan"
	],
	[
		"01jsrc5g3cz9wsb0305zte4h04",
		"Simpang Islamic 1",
		"Kelapa Dua"
	],
	[
		"01jsrcb5aqka89ned967d8gz1k",
		"Simpang Islamic 2",
		"Kelapa Dua"
	],
	[
		"01jsrcpqn62mej02bc0h565epz",
		"Simpang Dadap 1",
		"Kosambi"
	],
	[
		"01jsrctg4pc3xdf5vkjjg4pcfd",
		"Jembatan Dadap",
		"Kosambi"
	],
	[
		"01jsrdvkp3ssgqrtemf8kn8gv6",
		"Simpang Legok 1",
		"Legok"
	],
	[
		"01jsre3pj905zcym25730bhw5q",
		"Simpang Legok 2",
		"Legok"
	],
	[
		"01jsrefb2z1e8y217vqdn6q60f",
		"Simpang Adiyasa 1",
		"Cisoka"
	],
	[
		"01jsrepbfdrenxw1k42nxw94c5",
		"Simpang Adiyasa 2",
		"Cisoka"
	],
	[
		"01jsrev0qphd8m3v37rqf1xf9y",
		"Pemda Tigaraksa",
		"Tigaraksa"
	],
	[
		"01jv64k58jgtdzt54ywvxyr134",
		"Simpang Alun Alun Tigaraksa",
		"Tigaraksa"
	],
	[
		"01jzvpeyhgex8qb9j5h2dct3a7",
		"Jl. Pemda Tigaraksa",
		"Tigaraksa"
	],
	[
		"01jzvpwyqcs2g5kk9rc1s37e4y",
		"Jl. Pemda Tigaraksa 2",
		"Tigaraksa"
	],
	[
		"01jzvqax0cms7wh04jqhw61t3r",
		"Kecamatan Mauk",
		"Mauk"
	],
	[
		"01jzvqg6wswbn9vc37nyyf0qg1",
		"Tugu Mauk",
		"Mauk"
	],
	[
		"01jzvqtpxmrvd9pcbbsh2jq61q",
		"Jl. Pantura Bitung 1",
		"Curug"
	],
	[
		"01jzvr0hphd8c104283f8g1d9n",
		"Jl. Pantura Bitung 2",
		"Curug"
	],
	[
		"01k4mapmw669p23ks3dkpkb066",
		"Simpang Bugel Tigaraksa",
		"Tigaraksa"
	],
	[
		"01k4p20xkjzafpgg5bayy3kj8q",
		"Simpang Bugel Arah Puspem",
		"Tigaraksa"
	]
];
var TOL_TAMER_CCTV = [
	["Cikupa Entrance", "https://cctv.mms-corp.id/cikupa-entrance/index.m3u8"],
	["KM 96+500 B", "https://cctv.mms-corp.id/km96-ambon/index.m3u8"],
	["Balaraja Barat Entrance", "https://cctv.mms-corp.id/balbar-entrance/index.m3u8"],
	["KM 94+800 B", "https://cctv.mms-corp.id/km94-bandung/index.m3u8"],
	["KM 94+800 A", "https://cctv.mms-corp.id/km94-ambon/index.m3u8"],
	["Balaraja Timur Entrance", "https://cctv.mms-corp.id/baltim-entrance/index.m3u8"],
	["Balaraja Barat Exit", "https://cctv.mms-corp.id/balbar-exit/index.m3u8"],
	["Cikupa Exit", "https://cctv.mms-corp.id/cikupa-exit/index.m3u8"],
	["Serang Timur Entrance", "https://cctv.mms-corp.id/sertim-entrance/index.m3u8"],
	["Serang Timur Exit", "https://cctv.mms-corp.id/sertim-exit/index.m3u8"],
	["Cilegon Timur Entrance", "https://cctv.mms-corp.id/ciltim-entrance/index.m3u8"],
	["Cilegon Timur Exit", "https://cctv.mms-corp.id/ciltim-exit/index.m3u8"],
	["Merak Exit", "https://cctv.mms-corp.id/merak-exit/index.m3u8"],
	["Merak Entrance", "https://cctv.mms-corp.id/merak-entrance/index.m3u8"],
	["Balaraja Timur Exit", "https://cctv.mms-corp.id/baltim-exit/index.m3u8"],
	["KM 29+700 B", "https://cctv.mms-corp.id/km29-bandung/index.m3u8"]
];
var TOL_SERANG_PANIMBANG_SP1_CCTV = [
	["Kamera 01", "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/1/index.m3u8"],
	["Kamera 15", "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/15/index.m3u8"],
	["Kamera 17", "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/17/index.m3u8"],
	["Kamera 23", "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/23/index.m3u8"],
	["Kamera 03", "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/3/index.m3u8"],
	["Kamera 05", "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/5/index.m3u8"],
	["Kamera 06", "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/6/index.m3u8"],
	["Kamera 07", "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/7/index.m3u8"],
	["Kamera 13", "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/13/index.m3u8"],
	["Kamera 14", "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/14/index.m3u8"],
	["Kamera 02", "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/2/index.m3u8"],
	["Kamera 04", "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/4/index.m3u8"],
	["Kamera 08", "https://cctv.wikaserangpanimbang.com/camera/bearer/tiod/1/8/index.m3u8"]
];
var DEPOK_CCTV = [
	["PASAR PUCUNG 1", "2022802"],
	["SP Sektor Melati 2", "2022805"],
	["SP PASAR PUCUNG", "2022803"],
	["SP SEKTOR MELATI", "2022804"],
	["SP BBM A", "2022808"],
	["SP BBM", "2022809"],
	["SP PEKAPURAN 1", "20228012"],
	["SP JEMBATAN STINK 1", "20228016"],
	["SP 4 GANDUL 1", "20228020"],
	["SP 4 GANDUL 2", "20228021"],
	["SP KSU TOLE ISKANDAR 2", "20228025"],
	["SP KSU TOLE ISKANDAR", "20228024"],
	["SP HEX CIPAYUNG", "20228030"],
	["UI UBSI Arah Jakarta", "10109058"],
	["UI UBSI Arah Margonda", "10109059"],
	["Simpang GDC 1", "10109034"],
	["Simpang GDC 2", "10109035"],
	["Ir. Juanda Adikarya 1", "10109042"],
	["Ir. Juanda Arah Saminten", "10109066"],
	["JPO Detos–Margo City 1", "1010902"],
	["JPO Detos–Margo City 2", "1010903"],
	["Jembatan Panus", "10109018"],
	["Dermaga Komunitas Ciliwung Depok", "103023131"],
	["Pospol Turjagwali", "1030273"],
	["Taman Elok Duren Seribu", "10301860"],
	["SP GANG NANGKA 1", "20228010"],
	["SP GANG NANGKA 2", "20228011"],
	["SP POLSEK SUKMAJAYA", "20228051"],
	["SP RADEN SALEH", "20228052"],
	["SP AL HUDA 1", "20228053"],
	["SP AL HUDA 2", "20228054"],
	["SP MARGO", "20228060"],
	["SP MARGO 2", "20228061"],
	["Terowongan Dewi Sartika", "20228064"],
	["Terowongan Dewi Sartika 2", "20228065"],
	["SP JATIJAJAR", "20228067"],
	["SP JATIJAJAR 2", "20228068"],
	["UI UBSI Margonda", "10109060"],
	["Lingkar UI Arah Jakarta", "10109050"],
	["JPO Ramayana 1", "10109011"],
	["Ir. Juanda Adikarya 2", "10109043"],
	["JPO Ramayana 2", "10109010"],
	["Taman Pondok Sukmajaya", "10301869"],
	["Taman Jawa Beji", "10301829"],
	["Taman Tapos 1", "10301876"],
	["Taman Tapos 2", "10301877"],
	["Taman Beji Timur", "10301844"],
	["SP AKSES UI 1", "20228014"],
	["SP AKSES UI 2", "20228015"],
	["SP Parung Bingung", "20228069"],
	["SP PEKAPURAN 2", "20228013"],
	["SP JEMBATAN STINK 2", "20228017"],
	["SP WATES", "20228022"],
	["SP WATES 2", "20228023"],
	["SP KODIM", "20228062"],
	["SP Tugu Batu", "20228026"],
	["SP TUGU BATU 2", "20228027"],
	["SP PLN GDC", "2022806"],
	["SP PLN GDC 2", "2022807"],
	["SP PARUNG BINGUNG 2", "20228070"],
	["Pesona Khayangan", "20228028"],
	["Pesona Khayangan 2", "20228029"],
	["PJU BALAI KOTA", "20228063"],
	["Lajur Kartini", "20228056"],
	["SP GDC", "20228057"],
	["Pospol Turjagwali 2", "1030274"]
];
var BANTENPROV_CCTV = [
	[
		"65be9f99-c9ce-4045-a722-a51ad11aafd4",
		"ATCS BANTEN PAL LIMA TIMUR",
		"ATCS"
	],
	[
		"db52373d-894f-4279-9c2f-c9d50d3bc2b1",
		"ATCS BANTEN PAL LIMA BARAT",
		"ATCS"
	],
	[
		"a8a5eed6-d340-4002-89b8-89cd445c9210",
		"ATCS BANTEN KEBUN JAHE TIMUR",
		"ATCS"
	],
	[
		"f4901c8e-e3b2-4356-969d-ca5762d1f699",
		"ATCS BANTEN KEBUN JAHE SELATAN",
		"ATCS"
	],
	[
		"70dd78e7-741b-4fb9-a0a1-7ceb6ba2f80d",
		"ATCS BANTEN SAYABULU UTARA",
		"ATCS"
	],
	[
		"3b069c46-4e41-4903-ad22-22f17f0624e0",
		"ATCS BANTEN SAYABULU TIMUR",
		"ATCS"
	],
	[
		"99cc7673-dc89-4220-a0c2-e62964e1e27c",
		"ATCS BANTEN SAYABULU SELATAN",
		"ATCS"
	],
	[
		"d9b5c4af-23f4-411c-b0af-b2c263a65e1f",
		"ATCS BANTEN BATOK BALI TIMUR",
		"ATCS"
	],
	[
		"f4dcd999-d5f1-43f3-84b1-244332ebc7ca",
		"ATCS BANTEN BATOK BALI SELATAN",
		"ATCS"
	],
	[
		"fcf9d25c-12f4-49d5-9ff5-48336e5dbad7",
		"ATCS BANTEN BRIMOB UTARA",
		"ATCS"
	],
	[
		"5301c3c5-f007-4ce2-88a1-220ccfd20a7c",
		"ATCS BANTEN BRIMOB TIMUR",
		"ATCS"
	],
	[
		"9d20643b-6988-492f-b6af-49fb4eba0c98",
		"ATCS BANTEN BATOK BALI BARAT",
		"ATCS"
	],
	[
		"16cd60dc-c7ad-425e-bd7d-6b96ed5e1a5b",
		"ATCS BANTEN BRIMOB BARAT",
		"ATCS"
	],
	[
		"190604dd-4a61-427f-8b2b-c8c3e918f351",
		"ATCS BANTEN KEPANDEAN SELATAN",
		"ATCS"
	],
	[
		"ffc44a84-39c5-4c94-92d7-c4121a4426db",
		"ATCS BANTEN PISANG MAS UTARA",
		"ATCS"
	],
	[
		"7b5a6593-ad43-491c-ae85-192f7744d4c3",
		"ATCS BANTEN PISANG MAS TIMUR",
		"ATCS"
	],
	[
		"785bb760-4398-43c9-a08f-b054d9bd651d",
		"ATCS BANTEN PISANG MAS SELATAN",
		"ATCS"
	],
	[
		"89e2c32e-6782-499e-a7f2-877ec8100a19",
		"ATCS BANTEN PISANG MAS BARAT",
		"ATCS"
	],
	[
		"6707cf59-2bd0-4849-90d6-24e7ef0e4b96",
		"ATCS BANTEN CICERI UTARA",
		"ATCS"
	],
	[
		"2c118679-fefa-4f8b-9c72-a48a9fe5c4c4",
		"ATCS BANTEN PAL LIMA SELATAN",
		"ATCS"
	],
	[
		"ebbfacb6-525d-423a-a1dc-239cc01fcf8f",
		"ATCS BANTEN CICERI SELATAN",
		"ATCS"
	],
	[
		"f7a5eca7-f07f-4726-8550-9c9aea4c66b5",
		"ATCS BANTEN SEMPU SELATAN",
		"ATCS"
	],
	[
		"e179c444-7b37-497c-93e6-7878e0243a5d",
		"ATCS BANTEN BORU UTARA",
		"ATCS"
	],
	[
		"ba85b7cc-eb88-40c1-b490-925d804476b9",
		"ATCS BANTEN BORU TIMUR",
		"ATCS"
	],
	[
		"a942d95b-e9be-422b-87df-431ba4fa1b8b",
		"ATCS BANTEN BORU SELATAN",
		"ATCS"
	],
	[
		"baefe319-b8ce-443e-94ab-980ab2205d3f",
		"ATCS BANTEN SUMUR PECUNG TIMUR",
		"ATCS"
	],
	[
		"79d696b2-7ac6-4a0b-b6f7-efc5e76e642e",
		"ATCS BANTEN SUMUR PECUNG BARAT",
		"ATCS"
	],
	[
		"39506f95-da19-4b31-ba0f-d0b248ece8bc",
		"ATCS BANTEN SUMUR PECUNG UTARA",
		"ATCS"
	],
	[
		"86112b09-8c77-4483-b607-8fee161d8ad9",
		"Lt-1 Ruang Pendaftaran IGD",
		"RSUD BANTEN"
	],
	[
		"7e48e9e9-4161-4d76-bfcd-028d4865749e",
		"PARKIRAN",
		"BAPENDA"
	],
	[
		"3f0e8fb8-7271-4c78-bf9d-8d766b4962a5",
		"LANTAI 1",
		"BAPENDA"
	],
	[
		"e4019c7f-7960-435d-960c-cacdf4afe157",
		"LANTAI 2",
		"BAPENDA"
	],
	[
		"9ccff807-bbfe-44a2-b27a-80450fd8471b",
		"GERBANG 1",
		"KP3B"
	],
	[
		"30b2ec26-b449-44ef-a5c0-c2a1ee7f953b",
		"POS GERBANG 1",
		"KP3B"
	],
	[
		"83856d86-2982-44c9-b529-6665ccadea12",
		"GERBANG 2 DPRD",
		"KP3B"
	],
	[
		"d5999b43-3161-4c7d-b87b-7ad417149d30",
		"ATCS BANTEN KEBUN JAHE BARAT",
		"ATCS"
	],
	[
		"e2e72734-e1b0-412e-8dd1-7eecfea6f778",
		"ATCS BANTEN KEPANDEAN TIMUR",
		"ATCS"
	],
	[
		"87ccf2f1-d66f-4e77-a6c8-8a2d9471bbeb",
		"ATCS BANTEN CICERI TIMUR",
		"ATCS"
	],
	[
		"1915d942-112c-4c5c-b76c-034fc5ca7c58",
		"ATCS BANTEN BORU BARAT",
		"ATCS"
	],
	[
		"4cc041a1-3505-4f45-ae10-adf8bc000a8a",
		"ATCS BANTEN SUMUR PECUNG SELATAN",
		"ATCS"
	],
	[
		"535b49b5-2098-4f5b-9e48-81c698d1be8d",
		"ATCS BANTEN PAL LIMA UTARA",
		"ATCS"
	],
	[
		"eb5e795a-dfe2-4de6-b610-cef2a1e2f34c",
		"ATCS BANTEN KEPANDEAN BARAT",
		"ATCS"
	],
	[
		"b3b978b9-ec21-497e-a92d-0c03b1b83ee4",
		"ATCS BANTEN BATOK BALI UTARA",
		"ATCS"
	],
	[
		"b9d75234-7f45-44ae-b2d8-6d185e84dff8",
		"ATCS BANTEN KEBUN JAHE UTARA",
		"ATCS"
	],
	[
		"7c91385c-ed15-499b-8c07-e5f25b3d8228",
		"ATCS BANTEN BRIMOB SELATAN",
		"ATCS"
	],
	[
		"c625ea26-8cbd-410b-b52f-e5697cb56bed",
		"DEPAN GEDUNG NEGARA",
		"RUMDIN GUBERNUR"
	],
	[
		"b8b8c502-2679-4068-8f02-b549fefb303f",
		"ALUN-ALUN KOTA SERANG",
		"ALUN-ALUN"
	]
];
var DEFAULT_CAMERAS = [
	{
		id: 101,
		name: "Simulasi Persimpangan",
		location: "Studio AI · Mode latih",
		streamUrl: "sim://intersection",
		kind: "sim",
		builtin: true,
		region: "lokal",
		city: "Lokal & Simulasi"
	},
	{
		id: 100,
		name: "Kamera Perangkat",
		location: "Webcam lokal",
		streamUrl: "webcam://local",
		kind: "webcam",
		builtin: true,
		region: "lokal",
		city: "Lokal & Simulasi"
	},
	...SERANG_CCTV.map(([id, name, location, streamName]) => ({
		id,
		name,
		location,
		streamUrl: `https://stream.serangkota.go.id/LiveApp/streams/${streamName}.m3u8`,
		kind: "hls",
		builtin: true,
		region: "banten",
		city: "Kota Serang"
	})),
	...TANGERANG_CCTV.map(([streamId, name, location], index) => ({
		id: 1e3 + index,
		name,
		location: `${location}, Kabupaten Tangerang`,
		streamUrl: `https://cctv-dishub.tangerangkab.go.id/storage/video/${streamId}/${streamId}.m3u8`,
		kind: "hls",
		builtin: true,
		region: "banten",
		city: "Kab. Tangerang"
	})),
	...TOL_TAMER_CCTV.map(([name, streamUrl], index) => ({
		id: 2e3 + index,
		name,
		location: "Tol Tangerang–Merak",
		streamUrl,
		kind: "hls",
		builtin: true,
		region: "banten",
		city: "Tol Tangerang–Merak"
	})),
	...TOL_SERANG_PANIMBANG_SP1_CCTV.map(([name, streamUrl], index) => ({
		id: 5e3 + index,
		name,
		location: "Tol Serang–Panimbang Seksi 1 · Serang–Rangkasbitung",
		streamUrl,
		kind: "hls",
		builtin: true,
		region: "banten",
		city: "Tol Serang–Panimbang"
	})),
	...DEPOK_CCTV.map(([name, streamId], index) => ({
		id: 3e3 + index,
		name,
		location: "Kota Depok · Dishub",
		streamUrl: `https://dishub.depok.go.id/vi/${streamId}.m3u8`,
		kind: "hls",
		builtin: true,
		region: "jabar",
		city: "Kota Depok"
	})),
	...BANTENPROV_CCTV.map(([streamId, name, area], index) => ({
		id: 4e3 + index,
		name,
		location: `${area}, Provinsi Banten`,
		streamUrl: `https://cctv.bantenprov.go.id/service/stream-cctv/${streamId}/index.m3u8`,
		kind: "hls",
		builtin: true,
		region: "banten",
		city: "ATCS Provinsi Banten"
	})),
	...NATIONAL_CAMERAS
];
var STORAGE_KEY = "diky-vision-v21";
var SESSION_KEY = "diky-vision-session";
var detectorWorker = null;
var readyPromise = null;
var nextRequest = 1;
var pending = /* @__PURE__ */ new Map();
function retryDetector() {
	detectorWorker?.terminate();
	detectorWorker = null;
	readyPromise = null;
	for (const request of pending.values()) request.reject(/* @__PURE__ */ new Error("Worker AI dimulai ulang"));
	pending.clear();
	return getDetector();
}
async function spawnWorker() {
	return new (await (import("./detector.worker-BMw25q5O.mjs"))).default();
}
/** Load the model off the UI thread so video and controls never wait for AI. */
function getDetector() {
	if (typeof window === "undefined" || typeof Worker === "undefined") return Promise.resolve(false);
	if (readyPromise) return readyPromise;
	readyPromise = new Promise((resolve) => {
		(async () => {
			try {
				detectorWorker = await spawnWorker();
				let settled = false;
				const finishReady = (value) => {
					if (settled) return;
					settled = true;
					resolve(value);
				};
				const timeout = window.setTimeout(() => {
					finishReady(false);
				}, 9e4);
				detectorWorker.onmessage = (event) => {
					const message = event.data;
					if (message.type === "ready") {
						window.clearTimeout(timeout);
						finishReady(true);
					} else if (message.type === "state") {} else if (message.type === "result") {
						const request = pending.get(message.id);
						pending.delete(message.id);
						request?.resolve(message.predictions);
					} else if (message.id != null) {
						const request = pending.get(message.id);
						pending.delete(message.id);
						request?.reject(new Error(message.message));
					} else {
						message.message;
						window.clearTimeout(timeout);
						finishReady(false);
					}
				};
				detectorWorker.onerror = () => {
					window.clearTimeout(timeout);
					finishReady(false);
					for (const request of pending.values()) request.reject(/* @__PURE__ */ new Error("Worker AI berhenti"));
					pending.clear();
				};
			} catch {
				resolve(false);
			}
		})();
	});
	return readyPromise;
}
async function infer(source) {
	if (!await getDetector() || !detectorWorker) return [];
	const canvas = source instanceof HTMLCanvasElement ? source : document.createElement("canvas");
	if (!(source instanceof HTMLCanvasElement)) {
		canvas.width = source.videoWidth;
		canvas.height = source.videoHeight;
		canvas.getContext("2d", { alpha: false })?.drawImage(source, 0, 0);
	}
	const context = canvas.getContext("2d", { alpha: false });
	if (!context || !canvas.width || !canvas.height) return [];
	const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
	const id = nextRequest++;
	const result = new Promise((resolve, reject) => pending.set(id, {
		resolve,
		reject
	}));
	detectorWorker.postMessage({
		type: "detect",
		id,
		width: canvas.width,
		height: canvas.height,
		buffer: pixels.data.buffer
	}, [pixels.data.buffer]);
	return result;
}
async function detectFrame(source, opts) {
	const raw = await infer(source);
	const candidates = [];
	for (const prediction of raw) {
		const label = COCO_TO_CLASS[prediction.class];
		if (!label) continue;
		const profile = opts.viewProfile ?? "mixed";
		const profileFactor = profile === "top" && label === "motor" ? .72 : profile === "front" || profile === "rear" ? .86 : 1;
		const floor = label === "motor" ? Math.max(.08, opts.confidence * .28 * profileFactor) : label === "orang" ? Math.max(.12, opts.confidence * .4 * (profile === "top" ? .9 : 1)) : Math.max(.16, opts.confidence * .5);
		if (prediction.score < floor) continue;
		const [x, y, w, h] = prediction.bbox;
		if (w < 4 || h < 4) continue;
		candidates.push({
			label,
			x,
			y,
			w,
			h,
			score: prediction.score,
			cx: x + w / 2,
			cy: y + h * .9
		});
	}
	const nms = [];
	for (const candidate of [...candidates].sort((a, b) => b.score - a.score)) if (!nms.some((kept) => kept.label === candidate.label && boxIoU(kept, candidate) > .68)) nms.push(candidate);
	const motors = nms.filter((item) => item.label === "motor");
	const people = nms.filter((item) => item.label === "orang");
	const riders = /* @__PURE__ */ new Set();
	for (const motor of motors) {
		let rider;
		let best = Infinity;
		for (const person of people) {
			const gap = Math.abs(person.cx - motor.cx);
			const foot = person.y + person.h;
			const verticalGap = Math.max(motor.y - (person.y + person.h), person.y - (motor.y + motor.h), 0);
			const closeHorizontally = gap <= Math.max(motor.w * 1.15, person.w * 1.2, 18);
			const closeVertically = verticalGap <= Math.max(motor.h * .7, person.h * .45, 16);
			const footNearVehicle = foot >= motor.y - motor.h * .35 && foot <= motor.y + motor.h * 1.4;
			const overlap = boxIoU(person, motor);
			if (closeHorizontally && closeVertically && footNearVehicle && (overlap > .01 || gap < Math.max(24, motor.w * .8)) && gap < best) {
				rider = person;
				best = gap;
			}
		}
		if (!rider) continue;
		riders.add(rider);
		motor.score = Math.max(motor.score, rider.score);
		const x1 = Math.min(motor.x, rider.x), y1 = Math.min(motor.y, rider.y);
		const x2 = Math.max(motor.x + motor.w, rider.x + rider.w), y2 = Math.max(motor.y + motor.h, rider.y + rider.h);
		motor.x = x1;
		motor.y = y1;
		motor.w = x2 - x1;
		motor.h = y2 - y1;
		motor.cx = x1 + motor.w / 2;
		motor.cy = y1 + motor.h * .9;
	}
	return nms.filter((item) => {
		if (item.label !== "orang") return opts.enabled.has(item.label);
		if (riders.has(item) || !opts.enabled.has("orang")) return false;
		return !motors.some((vehicle) => {
			const bottomX = item.cx, bottomY = item.y + item.h;
			const marginX = vehicle.w * .8, marginY = vehicle.h * .8;
			return bottomX >= vehicle.x - marginX && bottomX <= vehicle.x + vehicle.w + marginX && bottomY >= vehicle.y - marginY && bottomY <= vehicle.y + vehicle.h + marginY;
		});
	});
}
function boxIoU(a, b) {
	const x1 = Math.max(a.x, b.x);
	const y1 = Math.max(a.y, b.y);
	const x2 = Math.min(a.x + a.w, b.x + b.w);
	const y2 = Math.min(a.y + a.h, b.y + b.h);
	const inter = Math.max(0, x2 - x1) * Math.max(0, y2 - y1);
	const union = a.w * a.h + b.w * b.h - inter;
	return union > 0 ? inter / union : 0;
}
function summarizeTraffic(events) {
	const incoming = emptyCounts();
	const outgoing = emptyCounts();
	let speedTotal = 0;
	let speedSamples = 0;
	for (const event of events) {
		const bucket = event.direction === "opposite" ? outgoing : incoming;
		bucket[event.label] += 1;
		if (event.label !== "orang" && (event.speedKmh ?? 0) > 0) {
			speedTotal += event.speedKmh ?? 0;
			speedSamples += 1;
		}
	}
	const sum = (counts) => CLASS_IDS.reduce((total, id) => total + counts[id], 0);
	return {
		incoming,
		outgoing,
		incomingTotal: sum(incoming),
		outgoingTotal: sum(outgoing),
		total: events.length,
		pedestrians: events.filter((event) => event.label === "orang").length,
		averageSpeedKmh: speedSamples ? speedTotal / speedSamples : 0
	};
}
/** Source-pixel to overlay coordinates for CSS object-fit: contain. */
function containRect(containerWidth, containerHeight, sourceWidth, sourceHeight) {
	const sourceRatio = sourceWidth / Math.max(1, sourceHeight);
	if (containerWidth / Math.max(1, containerHeight) > sourceRatio) {
		const height = containerHeight;
		const width = height * sourceRatio;
		return {
			x: (containerWidth - width) / 2,
			y: 0,
			width,
			height
		};
	}
	const width = containerWidth;
	const height = width / sourceRatio;
	return {
		x: 0,
		y: (containerHeight - height) / 2,
		width,
		height
	};
}
function detectionsToDisplay(detections, sampleWidth, sampleHeight, display) {
	const sx = display.width / Math.max(1, sampleWidth);
	const sy = display.height / Math.max(1, sampleHeight);
	return detections.map((item) => ({
		...item,
		x: display.x + item.x * sx,
		y: display.y + item.y * sy,
		w: item.w * sx,
		h: item.h * sy,
		cx: display.x + item.cx * sx,
		cy: display.y + item.cy * sy
	}));
}
/**
* Schedules AI independently from video playback. It never permits two
* inferences at once, so slow devices drop AI samples instead of video frames.
*/
var FrameSampler = class {
	targetFps;
	intervalMs;
	lastStart = -Infinity;
	running = false;
	samples = [];
	latency = 0;
	skipped = 0;
	constructor(targetFps = 8) {
		this.targetFps = targetFps;
		this.intervalMs = 1e3 / Math.max(1, Math.min(10, targetFps));
	}
	canStart(now) {
		if (this.running) {
			this.skipped += 1;
			return false;
		}
		return now - this.lastStart >= this.intervalMs;
	}
	start(now) {
		if (this.running) return false;
		this.running = true;
		this.lastStart = now;
		return true;
	}
	finish(startedAt, finishedAt = performance.now()) {
		this.running = false;
		const cost = Math.max(0, finishedAt - startedAt);
		this.latency = this.latency ? this.latency * .7 + cost * .3 : cost;
		this.samples.push(finishedAt);
		this.trim(finishedAt);
	}
	reset() {
		this.lastStart = -Infinity;
		this.running = false;
		this.samples = [];
		this.latency = 0;
		this.skipped = 0;
	}
	snapshot(now = performance.now()) {
		this.trim(now);
		return {
			targetFps: this.targetFps,
			aiFps: this.samples.length / 2,
			latencyMs: this.latency,
			busy: this.running,
			skipped: this.skipped
		};
	}
	trim(now) {
		this.samples = this.samples.filter((at) => now - at <= 2e3);
	}
};
var FpsMeter = class {
	frames = [];
	tick(now = performance.now()) {
		this.frames.push(now);
		this.frames = this.frames.filter((at) => now - at <= 2e3);
	}
	value(now = performance.now()) {
		this.frames = this.frames.filter((at) => now - at <= 2e3);
		return this.frames.length / 2;
	}
	reset() {
		this.frames = [];
	}
};
/** Counting owns count state; the tracker only supplies stable IDs/positions. */
var TrackCounter = class {
	counted = /* @__PURE__ */ new Set();
	positions = /* @__PURE__ */ new Map();
	reset() {
		this.counted.clear();
		this.positions.clear();
	}
	wasCounted(id) {
		return this.counted.has(id);
	}
	consume(detections, input) {
		const now = input.now ?? performance.now();
		const hits = [];
		const lineSegments = this.lineSegments(input.line, input.width, input.height);
		for (const item of detections) {
			const previous = this.positions.get(item.id);
			const state = previous ? {
				...previous,
				x: item.cx,
				y: item.cy,
				lastSeen: now,
				observations: previous.observations + 1
			} : {
				x: item.cx,
				y: item.cy,
				originX: item.cx,
				originY: item.cy,
				lastSeen: now,
				observations: 1
			};
			this.positions.set(item.id, state);
			if (!previous || this.counted.has(item.id) || !input.enabled.has(item.label)) continue;
			let direction = null;
			if (input.useLine) {
				for (const segment of lineSegments) {
					direction = this.strictCrossing(previous.x, previous.y, item.cx, item.cy, ...segment);
					if (direction) break;
				}
				if (!direction && this.touchesSegment(item.cx, item.cy, lineSegments)) this.positions.set(item.id, {
					...state,
					x: previous.x,
					y: previous.y
				});
			} else {
				const moved = Math.hypot(item.cx - state.originX, item.cy - state.originY);
				const threshold = Math.max(12, Math.min(42, Math.min(item.w, item.h) * .38));
				if (state.observations >= 3 && moved >= threshold) {
					const dx = item.cx - state.originX;
					const dy = item.cy - state.originY;
					direction = Math.abs(dx) >= Math.abs(dy) ? dx >= 0 ? "normal" : "opposite" : dy >= 0 ? "normal" : "opposite";
				}
			}
			if (!direction) continue;
			this.counted.add(item.id);
			hits.push({
				label: item.label,
				direction,
				id: item.id,
				speedKmh: item.speedKmh ?? 0,
				score: item.score
			});
		}
		for (const [id, value] of this.positions) if (now - value.lastSeen > 4500) this.positions.delete(id);
		return hits;
	}
	lineSegments(line, width, height) {
		const p = (x, y) => [x * width / 100, y * height / 100];
		const a = p(line.x1, line.y1);
		const m = p(line.xm, line.ym);
		const b = p(line.x2, line.y2);
		return [[
			a[0],
			a[1],
			m[0],
			m[1]
		], [
			m[0],
			m[1],
			b[0],
			b[1]
		]];
	}
	/** Requires a strict side change and an intersection inside the segment. */
	strictCrossing(px, py, cx, cy, x1, y1, x2, y2) {
		const lx = x2 - x1;
		const ly = y2 - y1;
		const lengthSq = lx * lx + ly * ly;
		if (lengthSq < 25 || Math.hypot(cx - px, cy - py) < 1.5) return null;
		const before = lx * (py - y1) - ly * (px - x1);
		const after = lx * (cy - y1) - ly * (cx - x1);
		if (before === 0 || after === 0 || before * after >= 0) return null;
		const t = before / (before - after);
		if (t <= 0 || t >= 1) return null;
		const ix = px + (cx - px) * t;
		const iy = py + (cy - py) * t;
		const projection = ((ix - x1) * lx + (iy - y1) * ly) / lengthSq;
		if (projection < 0 || projection > 1) return null;
		return after > before ? "normal" : "opposite";
	}
	touchesSegment(x, y, segments) {
		return segments.some(([x1, y1, x2, y2]) => {
			const lx = x2 - x1;
			const ly = y2 - y1;
			const lengthSq = lx * lx + ly * ly;
			if (lengthSq < 25) return false;
			const side = lx * (y - y1) - ly * (x - x1);
			const projection = ((x - x1) * lx + (y - y1) * ly) / lengthSq;
			return Math.abs(side) < .001 && projection >= 0 && projection <= 1;
		});
	}
};
/** Adds pedestrian activity labels without changing detection or track IDs. */
var ActivityDetector = class {
	states = /* @__PURE__ */ new Map();
	reset() {
		this.states.clear();
	}
	enrich(tracks, now = performance.now()) {
		const result = tracks.map((track) => {
			if (track.label !== "orang") return track;
			const current = this.states.get(track.id) ?? {
				stationarySince: now,
				horizontalSince: null,
				horizontalFrames: 0,
				uprightSeen: false,
				lastSeen: now,
				behavior: "MEMANTAU"
			};
			const motion = track.motion ?? 0;
			const aspect = track.w / Math.max(1, track.h);
			const upright = track.h >= track.w * .82;
			const horizontal = aspect >= 1.42;
			if (upright) current.uprightSeen = true;
			if (horizontal && current.uprightSeen && motion >= .22) {
				current.horizontalFrames = Math.min(12, current.horizontalFrames + 1);
				current.horizontalSince ??= now;
			} else {
				current.horizontalFrames = Math.max(0, current.horizontalFrames - 1);
				if (current.horizontalFrames === 0) current.horizontalSince = null;
			}
			let behavior = "MEMANTAU";
			if (current.horizontalFrames >= 8 && !!current.horizontalSince && now - current.horizontalSince >= 1200) behavior = "INDIKASI TERJATUH";
			else if (motion >= 1.35) {
				behavior = "BERLARI";
				current.stationarySince = now;
			} else if (motion >= .18) {
				behavior = "BERJALAN";
				current.stationarySince = now;
			} else if (track.w / Math.max(1, track.h) > .68 && track.w < track.h * 1.15) behavior = "DUDUK";
			else if (now - current.stationarySince >= 5e3) behavior = "DIAM LAMA";
			current.lastSeen = now;
			current.behavior = behavior;
			this.states.set(track.id, current);
			return {
				...track,
				behavior
			};
		});
		for (const [id, state] of this.states) if (now - state.lastSeen > 4500) this.states.delete(id);
		return result;
	}
	decorate(tracks) {
		return tracks.map((track) => ({
			...track,
			behavior: track.label === "orang" ? this.states.get(track.id)?.behavior ?? "MEMANTAU" : void 0
		}));
	}
};
/**
* Independent screen-space speed estimator. Results are indicative until a
* camera-specific real-world distance calibration is supplied.
*/
var SpeedEngine = class {
	states = /* @__PURE__ */ new Map();
	reset() {
		this.states.clear();
	}
	enrich(tracks, now = performance.now(), calibration = {
		meters: 10,
		pixels: 250
	}) {
		const active = /* @__PURE__ */ new Set();
		const output = tracks.map((track) => {
			active.add(track.id);
			const previous = this.states.get(track.id);
			let kmh = previous?.kmh ?? 0;
			if (previous) {
				const seconds = Math.max(.04, Math.min(1, (now - previous.at) / 1e3));
				const pixelsPerSecond = Math.hypot(track.cx - previous.x, track.cy - previous.y) / seconds;
				const calibrated = pixelsPerSecond * (calibration.meters / Math.max(20, calibration.pixels)) * 3.6;
				const perspectiveFallback = pixelsPerSecond / Math.max(18, track.h) * 28;
				const estimate = Math.min(140, calibrated > .2 ? calibrated : perspectiveFallback);
				kmh = kmh * .72 + estimate * .28;
				if (kmh < 1.5) kmh = 0;
			}
			this.states.set(track.id, {
				x: track.cx,
				y: track.cy,
				at: now,
				kmh
			});
			return {
				...track,
				speedKmh: kmh
			};
		});
		for (const [id, state] of this.states) if (!active.has(id) && now - state.at > 4500) this.states.delete(id);
		return output;
	}
	decorate(tracks) {
		return tracks.map((track) => ({
			...track,
			speedKmh: this.states.get(track.id)?.kmh ?? 0
		}));
	}
};
var TTL_MS = 3600;
var VEHICLES = /* @__PURE__ */ new Set([
	"motor",
	"mobil_pribadi",
	"bus",
	"truk",
	"sepeda"
]);
function effectiveLabel(t) {
	return t.lockedMotor || t.inferredMotor ? "motor" : t.label;
}
function compatible(a, b) {
	return a === b || VEHICLES.has(a) && VEHICLES.has(b) || a === "motor" && b === "orang" || a === "orang" && b === "motor";
}
function iou(a, b) {
	const ax2 = a.x + a.w;
	const ay2 = a.y + a.h;
	const bx2 = b.x + b.w;
	const by2 = b.y + b.h;
	const inter = Math.max(0, Math.min(ax2, bx2) - Math.max(a.x, b.x)) * Math.max(0, Math.min(ay2, by2) - Math.max(a.y, b.y));
	const union = a.w * a.h + b.w * b.h - inter;
	return union <= 0 ? 0 : inter / union;
}
var ByteLikeTracker = class {
	tracks = /* @__PURE__ */ new Map();
	nextId = 1;
	reset() {
		this.tracks.clear();
		this.nextId = 1;
	}
	update(dets, now = performance.now(), options = {}) {
		const trafficMode = (options.sceneMode ?? "traffic") === "traffic";
		const used = /* @__PURE__ */ new Set();
		const unmatched = [];
		for (const d of dets) {
			let bestId = null;
			let best = -Infinity;
			for (const [id, t] of this.tracks) {
				if (used.has(id)) continue;
				const ahead = Math.min(.35, Math.max(0, (now - t.lastSeen) / 1e3));
				const predicted = {
					x: t.x + t.vx * ahead,
					y: t.y + t.vy * ahead,
					w: Math.max(4, t.w + t.vw * ahead),
					h: Math.max(4, t.h + t.vh * ahead)
				};
				const overlap = iou(predicted, d);
				const predictedCx = predicted.x + predicted.w / 2;
				const predictedCy = predicted.y + predicted.h * .9;
				const distance = Math.hypot(predictedCx - d.cx, predictedCy - d.cy);
				const reach = Math.max(110, Math.hypot(t.w, t.h) * (t.lockedMotor ? 2.8 : 2.4));
				if (!compatible(t.label, d.label)) continue;
				if (overlap < .08 && distance > reach) continue;
				const riderTransition = effectiveLabel(t) === "motor" && d.label === "orang" || t.label === "orang" && d.label === "motor";
				const s = overlap * 2 - distance / reach - (riderTransition ? .08 : 0);
				if (s > best) {
					best = s;
					bestId = id;
				}
			}
			if (bestId == null) {
				unmatched.push(d);
				continue;
			}
			used.add(bestId);
			const t = this.tracks.get(bestId);
			const elapsed = Math.max(.04, Math.min(.8, (now - t.lastSeen) / 1e3));
			const blend = .65;
			const limit = (value, max) => Math.max(-max, Math.min(max, value));
			t.vx = limit(t.vx * .35 + (d.x - t.x) / elapsed * blend, 900);
			t.vy = limit(t.vy * .35 + (d.y - t.y) / elapsed * blend, 900);
			t.vw = limit(t.vw * .35 + (d.w - t.w) / elapsed * blend, 420);
			t.vh = limit(t.vh * .35 + (d.h - t.h) / elapsed * blend, 420);
			t.hits += 1;
			t.maxDisplacement = Math.max(t.maxDisplacement, Math.hypot(d.cx - t.originCx, d.cy - t.originCy));
			t.everVehicle ||= VEHICLES.has(d.label);
			t.lockedMotor ||= d.label === "motor";
			t.prevCx = t.cx;
			t.prevCy = t.cy;
			const alpha = t.hits < 3 ? .72 : .52;
			t.x += (d.x - t.x) * alpha;
			t.y += (d.y - t.y) * alpha;
			t.w += (d.w - t.w) * alpha;
			t.h += (d.h - t.h) * alpha;
			t.cx = t.x + t.w / 2;
			t.cy = t.y + t.h * .9;
			t.score = d.score;
			t.lastSeen = now;
			if (!(t.label === "motor" && d.label === "orang")) t.labelVotes[d.label] = (t.labelVotes[d.label] ?? 0) + Math.max(.25, d.score);
			if (d.label === "motor" && t.label === "orang") t.labelVotes.motor = (t.labelVotes.motor ?? 0) + 1.5;
			t.label = Object.entries(t.labelVotes).sort((a, b) => b[1] - a[1])[0]?.[0] ?? d.label;
			const speed = Math.hypot(t.vx, t.vy);
			t.fastPersonFrames = trafficMode && d.label === "orang" && speed > Math.max(40, t.h * .6) && d.w / Math.max(1, d.h) > .23 && d.w >= 7 && d.h >= 10 ? Math.min(8, t.fastPersonFrames + 1) : Math.max(0, t.fastPersonFrames - 1);
			if (t.label === "orang" && t.fastPersonFrames >= 3 && t.maxDisplacement > Math.max(12, t.h * .22)) {
				t.inferredMotor = true;
				t.everVehicle = true;
			}
			if (t.lockedMotor) t.label = "motor";
		}
		for (const d of unmatched) {
			if (d.score < (d.label === "motor" ? .18 : .28)) continue;
			const id = this.nextId++;
			this.tracks.set(id, {
				id,
				label: d.label,
				x: d.x,
				y: d.y,
				w: d.w,
				h: d.h,
				cx: d.cx,
				cy: d.cy,
				prevCx: d.cx,
				prevCy: d.cy,
				score: d.score,
				lastSeen: now,
				firstSeen: now,
				labelVotes: { [d.label]: Math.max(.25, d.score) },
				vx: 0,
				vy: 0,
				vw: 0,
				vh: 0,
				hits: 1,
				everVehicle: VEHICLES.has(d.label),
				originCx: d.cx,
				originCy: d.cy,
				maxDisplacement: 0,
				fastPersonFrames: 0,
				inferredMotor: false,
				lockedMotor: d.label === "motor"
			});
		}
		for (const [id, t] of this.tracks) if (now - t.lastSeen > TTL_MS) this.tracks.delete(id);
		return [...this.tracks.values()].filter((t) => t.hits >= 1).map((t) => ({
			id: t.id,
			label: effectiveLabel(t),
			x: t.x,
			y: t.y,
			w: t.w,
			h: t.h,
			cx: t.cx,
			cy: t.cy,
			score: t.score,
			vx: t.vx,
			vy: t.vy,
			motion: Math.hypot(t.vx, t.vy) / Math.max(24, t.h),
			dwellSeconds: Math.max(0, (now - t.firstSeen) / 1e3)
		}));
	}
	/** Keep boxes moving between AI results instead of visibly freezing. */
	projected(now = performance.now()) {
		return [...this.tracks.values()].filter((t) => {
			const holdMs = t.lockedMotor ? 2100 : 900;
			return t.hits >= 1 && now - t.lastSeen < holdMs;
		}).map((t) => {
			const predictionWindow = t.lockedMotor ? .55 : .28;
			const ahead = Math.min(predictionWindow, Math.max(0, (now - t.lastSeen) / 1e3));
			const x = t.x + t.vx * ahead;
			const y = t.y + t.vy * ahead;
			const w = Math.max(4, t.w + t.vw * ahead);
			const h = Math.max(4, t.h + t.vh * ahead);
			return {
				id: t.id,
				label: effectiveLabel(t),
				x,
				y,
				w,
				h,
				cx: x + w / 2,
				cy: y + h * .9,
				score: t.score,
				vx: t.vx,
				vy: t.vy,
				motion: Math.hypot(t.vx, t.vy) / Math.max(24, t.h),
				dwellSeconds: Math.max(0, (now - t.firstSeen) / 1e3)
			};
		});
	}
};
/** Thin coordinator; detector, tracker, counter and scheduler remain isolated. */
var VisionPipeline = class {
	sampler;
	tracker = new ByteLikeTracker();
	counter = new TrackCounter();
	speed = new SpeedEngine();
	activity = new ActivityDetector();
	constructor(targetFps = 10) {
		this.sampler = new FrameSampler(targetFps);
	}
	reset() {
		this.sampler.reset();
		this.tracker.reset();
		this.counter.reset();
		this.speed.reset();
		this.activity.reset();
	}
	acceptDetections(raw, config, now = performance.now()) {
		const tracks = this.activity.enrich(this.speed.enrich(this.tracker.update(raw, now, { sceneMode: config.sceneMode }), now, config.calibration), now);
		const hits = this.counter.consume(tracks, {
			...config,
			now
		});
		return {
			tracks: tracks.map((track) => ({
				...track,
				counted: this.counter.wasCounted(track.id)
			})),
			hits
		};
	}
	projected(now = performance.now()) {
		return this.activity.decorate(this.speed.decorate(this.tracker.projected(now))).map((track) => ({
			...track,
			counted: this.counter.wasCounted(track.id)
		}));
	}
};
var LANE_COUNT = 4;
var PALETTE = {
	motor: 22,
	mobil_pribadi: 150,
	bus: 210,
	truk: 32,
	sepeda: 55,
	orang: 200
};
function rand(a, b) {
	return a + Math.random() * (b - a);
}
function pickLabel() {
	const r = Math.random();
	if (r < .38) return "motor";
	if (r < .72) return "mobil_pribadi";
	if (r < .82) return "bus";
	if (r < .92) return "truk";
	return "orang";
}
var TrafficSim = class {
	objects = [];
	next = 1;
	spawnAcc = 0;
	time = 0;
	tick(dt) {
		this.time += dt;
		this.spawnAcc += dt;
		const rate = .9;
		while (this.spawnAcc > rate) {
			this.spawnAcc -= rate;
			this.spawn();
		}
		const keep = [];
		for (const o of this.objects) {
			o.t += o.speed * dt * o.dir;
			if (o.t > -.12 && o.t < 1.12) keep.push(o);
		}
		this.objects = keep;
	}
	spawn() {
		const label = pickLabel();
		const sidewalk = label === "orang";
		const dir = Math.random() < .55 ? 1 : -1;
		const lane = sidewalk ? Math.random() < .5 ? -1 : LANE_COUNT : Math.floor(Math.random() * LANE_COUNT);
		const size = label === "motor" ? {
			w: 18,
			h: 32
		} : label === "orang" ? {
			w: 12,
			h: 28
		} : label === "bus" ? {
			w: 36,
			h: 70
		} : label === "truk" ? {
			w: 34,
			h: 64
		} : {
			w: 28,
			h: 48
		};
		this.objects.push({
			sid: this.next++,
			label,
			lane,
			t: dir === 1 ? -.08 : 1.08,
			speed: rand(.07, .16) * (label === "orang" ? .45 : 1),
			w: size.w,
			h: size.h,
			hue: PALETTE[label] + rand(-8, 8),
			dir
		});
	}
	layout(w, h) {
		const horizon = h * .28;
		return {
			horizon,
			roadTop: horizon + 8,
			roadBot: h,
			w,
			h
		};
	}
	project(o, w, h) {
		const { horizon, roadBot } = this.layout(w, h);
		const t = o.t;
		const y = horizon + (roadBot - horizon) * t * t;
		const scale = .22 + t * .9;
		const roadW = w * (.34 + t * .62);
		const cx = w / 2;
		const laneWidth = roadW / 4.4;
		const x = cx + (o.lane - 3 / 2) * laneWidth * (.55 + t * .45);
		const bw = o.w * scale * (w / 640);
		const bh = o.h * scale * (w / 640);
		return {
			x: x - bw / 2,
			y: y - bh,
			w: bw,
			h: bh,
			scale
		};
	}
	detections(w, h) {
		const out = [];
		for (const o of this.objects) {
			const p = this.project(o, w, h);
			if (p.y + p.h < 0 || p.y > h || p.x + p.w < 0 || p.x > w) continue;
			out.push({
				label: o.label,
				x: p.x,
				y: p.y,
				w: p.w,
				h: p.h,
				score: .82 + Math.random() * .12,
				cx: p.x + p.w / 2,
				cy: p.y + p.h * .9
			});
		}
		return out;
	}
	draw(ctx, w, h) {
		const { horizon, roadTop } = this.layout(w, h);
		ctx.clearRect(0, 0, w, h);
		const sky = ctx.createLinearGradient(0, 0, 0, horizon);
		sky.addColorStop(0, "#d5d8d1");
		sky.addColorStop(1, "#c3c8bf");
		ctx.fillStyle = sky;
		ctx.fillRect(0, 0, w, horizon);
		ctx.fillStyle = "#9aa394";
		ctx.fillRect(0, horizon - 2, w, h - horizon + 2);
		this.drawSkyline(ctx, w, horizon);
		const cx = w / 2;
		ctx.fillStyle = "#3c3d3a";
		ctx.beginPath();
		ctx.moveTo(cx - w * .16, roadTop);
		ctx.lineTo(cx + w * .16, roadTop);
		ctx.lineTo(w * .98, h);
		ctx.lineTo(w * .02, h);
		ctx.closePath();
		ctx.fill();
		ctx.fillStyle = "#2f302d";
		ctx.beginPath();
		ctx.moveTo(cx - w * .168, roadTop);
		ctx.lineTo(cx - w * .15, roadTop);
		ctx.lineTo(w * .08, h);
		ctx.lineTo(w * .02, h);
		ctx.closePath();
		ctx.fill();
		ctx.beginPath();
		ctx.moveTo(cx + w * .15, roadTop);
		ctx.lineTo(cx + w * .168, roadTop);
		ctx.lineTo(w * .98, h);
		ctx.lineTo(w * .92, h);
		ctx.closePath();
		ctx.fill();
		ctx.save();
		ctx.strokeStyle = "rgba(250,246,236,0.55)";
		ctx.setLineDash([h * .04, h * .035]);
		ctx.lineWidth = 2;
		ctx.beginPath();
		ctx.moveTo(cx, roadTop + 6);
		ctx.lineTo(cx, h);
		ctx.stroke();
		ctx.restore();
		ctx.fillStyle = "#6f7568";
		ctx.fillRect(0, horizon, w, 10);
		const sorted = [...this.objects].sort((a, b) => a.t - b.t);
		for (const o of sorted) this.drawObj(ctx, o, w, h);
		ctx.fillStyle = "rgba(28,25,19,0.45)";
		ctx.font = "11px IBM Plex Mono, monospace";
		ctx.fillText("SIMULASI · PERSIMPANGAN SERANG", 14, 22);
	}
	drawSkyline(ctx, w, horizon) {
		for (const b of [
			{
				x: .04,
				bw: .08,
				bh: .12
			},
			{
				x: .14,
				bw: .11,
				bh: .18
			},
			{
				x: .27,
				bw: .07,
				bh: .1
			},
			{
				x: .62,
				bw: .1,
				bh: .16
			},
			{
				x: .74,
				bw: .12,
				bh: .22
			},
			{
				x: .88,
				bw: .09,
				bh: .14
			}
		]) {
			ctx.fillStyle = "#5b645c";
			const x = w * b.x;
			const bw = w * b.bw;
			const bh = horizon * b.bh * 3.2;
			ctx.fillRect(x, horizon - bh, bw, bh);
			ctx.fillStyle = "rgba(250,246,236,0.18)";
			for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) ctx.fillRect(x + 6 + c * 10, horizon - bh + 8 + r * 12, 5, 6);
		}
		ctx.fillStyle = "#3e4a40";
		ctx.beginPath();
		ctx.ellipse(w * .48, horizon - 6, 18, 22, 0, 0, Math.PI * 2);
		ctx.fill();
		ctx.beginPath();
		ctx.ellipse(w * .52, horizon - 4, 14, 16, 0, 0, Math.PI * 2);
		ctx.fill();
	}
	drawObj(ctx, o, w, h) {
		const p = this.project(o, w, h);
		if (p.w < 2) return;
		ctx.save();
		ctx.translate(p.x, p.y);
		if (o.label === "orang") {
			ctx.fillStyle = `hsl(${o.hue} 18% 28%)`;
			ctx.fillRect(p.w * .28, p.h * .32, p.w * .44, p.h * .68);
			ctx.beginPath();
			ctx.arc(p.w / 2, p.h * .2, p.w * .28, 0, Math.PI * 2);
			ctx.fill();
		} else {
			ctx.fillStyle = "rgba(12,12,10,0.28)";
			ctx.fillRect(2, p.h - 4, p.w, 5);
			ctx.fillStyle = `hsl(${o.hue} 32% 28%)`;
			roundRect(ctx, 0, p.h * .18, p.w, p.h * .7, 3);
			ctx.fill();
			ctx.fillStyle = "rgba(210,220,214,0.55)";
			roundRect(ctx, p.w * .12, p.h * .28, p.w * .76, p.h * .22, 2);
			ctx.fill();
			ctx.fillStyle = "rgba(250,246,236,0.7)";
			ctx.fillRect(p.w * .12, p.h * .78, p.w * .18, p.h * .06);
			ctx.fillRect(p.w * .7, p.h * .78, p.w * .18, p.h * .06);
		}
		ctx.restore();
	}
};
function roundRect(ctx, x, y, w, h, r) {
	const rr = Math.min(r, w / 2, h / 2);
	ctx.beginPath();
	ctx.moveTo(x + rr, y);
	ctx.arcTo(x + w, y, x + w, y + h, rr);
	ctx.arcTo(x + w, y + h, x, y + h, rr);
	ctx.arcTo(x, y + h, x, y, rr);
	ctx.arcTo(x, y, x + w, y, rr);
	ctx.closePath();
}
function validStreamUrl(url) {
	try {
		const u = new URL(url);
		return [
			"http:",
			"https:",
			"rtsp:",
			"rtmp:"
		].includes(u.protocol);
	} catch {
		return false;
	}
}
function loadPersist() {
	const fallback = {
		cameras: DEFAULT_CAMERAS,
		activeCameraId: 101,
		counts: {},
		settings: {},
		events: []
	};
	if (typeof window === "undefined") return fallback;
	try {
		const catalogKey = "dvision-serang-cctv-23-v1";
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) {
			localStorage.setItem(catalogKey, "done");
			return fallback;
		}
		const p = JSON.parse(raw);
		if (localStorage.getItem(catalogKey) !== "done") {
			localStorage.setItem(catalogKey, "done");
			return fallback;
		}
		const cameras = Array.isArray(p.cameras) && p.cameras.length > 0 ? mergeBuiltin(p.cameras) : DEFAULT_CAMERAS;
		const migrationKey = "dvision-auto-id-v1";
		const needsAutoIdMigration = localStorage.getItem(migrationKey) !== "done";
		const settings = p.settings ?? {};
		if (needsAutoIdMigration) {
			for (const value of Object.values(settings)) value.useCountingLine = false;
			localStorage.setItem(migrationKey, "done");
		}
		return {
			cameras,
			activeCameraId: Number(p.activeCameraId) || 101,
			counts: p.counts ?? {},
			settings,
			events: Array.isArray(p.events) ? p.events.slice(0, 5e3) : []
		};
	} catch {
		return fallback;
	}
}
function mergeBuiltin(saved) {
	const byId = new Map(saved.map((c) => [c.id, c]));
	for (const b of DEFAULT_CAMERAS) if (!byId.has(b.id)) byId.set(b.id, b);
	else {
		const cur = byId.get(b.id);
		if (b.builtin) byId.set(b.id, {
			...cur,
			...b,
			name: cur.name || b.name
		});
	}
	return [...byId.values()].sort((a, b) => {
		const rank = (c) => c.kind === "sim" ? 0 : c.kind === "webcam" ? 1 : 2;
		const r = rank(a) - rank(b);
		return r !== 0 ? r : a.id - b.id;
	});
}
function persist(s) {
	if (typeof window === "undefined") return;
	localStorage.setItem(STORAGE_KEY, JSON.stringify({
		cameras: s.cameras,
		activeCameraId: s.activeCameraId,
		counts: s.counts,
		settings: s.settings,
		events: s.events.slice(0, 5e3)
	}));
}
var useVision = create((set, get) => ({
	cameras: DEFAULT_CAMERAS,
	activeCameraId: 101,
	counts: {},
	settings: {},
	events: [],
	hydrated: false,
	session: null,
	users: [],
	hydrate: () => {
		const data = loadPersist();
		let session = null;
		try {
			const raw = localStorage.getItem(SESSION_KEY);
			if (raw) session = JSON.parse(raw);
		} catch {
			session = null;
		}
		const users = JSON.parse(localStorage.getItem("dvision-users") || "[]");
		if (!users.some((u) => u.username === "diqwae")) users.unshift({
			username: "diqwae",
			password: "231197",
			status: "active",
			demoUntil: null,
			licenseUntil: null,
			createdAt: Date.now()
		});
		if (!users.some((u) => u.username === "demo")) users.push({
			username: "demo",
			password: "demo",
			status: "active",
			demoUntil: null,
			licenseUntil: null,
			createdAt: Date.now()
		});
		if (session && session.user !== "diqwae") {
			const su = users.find((u) => u.username === session.user);
			if (su && !su.licenseUntil && su.demoUntil && su.demoUntil <= Date.now()) {
				session = null;
				localStorage.removeItem(SESSION_KEY);
			}
		}
		set({
			...data,
			users,
			session,
			hydrated: true
		});
	},
	login: (username, password) => {
		const u = get().users.find((x) => x.username === username.trim() && x.password === password);
		if (!u) return "Username atau kata sandi salah.";
		const demoActive = u.username !== "diqwae" && u.status === "pending" && !!u.demoUntil && u.demoUntil > Date.now();
		if (u.status !== "active" && !demoActive) return "Akun belum divalidasi developer.";
		if (u.username !== "diqwae" && u.licenseUntil && u.licenseUntil < Date.now()) return "Lisensi akun sudah habis. Hubungi WhatsApp 087809128841.";
		if (u.username !== "diqwae" && !u.licenseUntil && u.demoUntil && u.demoUntil <= Date.now()) return "Trial selesai. Hubungi WhatsApp 087809128841 untuk validasi lisensi.";
		const session = { user: username.trim() };
		localStorage.setItem(SESSION_KEY, JSON.stringify(session));
		set({ session });
		return null;
	},
	loginGoogle: (email) => {
		const e = email.trim().toLowerCase();
		if (!/^\S+@\S+\.\S+$/.test(e)) return "Email Google tidak valid.";
		const users = get().users;
		let u = users.find((x) => x.username === e);
		if (!u) {
			u = {
				username: e,
				password: "google-oauth",
				status: "active",
				demoUntil: Date.now() + 18e5,
				licenseUntil: null,
				createdAt: Date.now()
			};
			const next = [...users, u];
			localStorage.setItem("dvision-users", JSON.stringify(next));
			set({ users: next });
		}
		if (u.licenseUntil && u.licenseUntil < Date.now()) return "Lisensi akun sudah habis. Hubungi WhatsApp 087809128841.";
		if (!u.licenseUntil && u.demoUntil && u.demoUntil <= Date.now()) return "Trial selesai. Hubungi WhatsApp 087809128841 untuk validasi lisensi.";
		const session = { user: e };
		localStorage.setItem(SESSION_KEY, JSON.stringify(session));
		set({ session });
		return null;
	},
	loginDemo: () => {
		const users = get().users;
		if (!users.some((u) => u.username === "demo")) {
			const demo = {
				username: "demo",
				password: "demo",
				status: "active",
				demoUntil: null,
				licenseUntil: null,
				createdAt: Date.now()
			};
			const next = [...users, demo];
			localStorage.setItem("dvision-users", JSON.stringify(next));
			set({ users: next });
		}
		const session = { user: "demo" };
		localStorage.setItem(SESSION_KEY, JSON.stringify(session));
		set({ session });
	},
	registerUser: (username, password) => {
		const n = username.trim();
		if (n.length < 3 || password.length < 4) return "Username/password terlalu pendek.";
		if (get().users.some((u) => u.username === n)) return "Username sudah digunakan.";
		const u = {
			username: n,
			password,
			status: "pending",
			demoUntil: Date.now() + 18e5,
			licenseUntil: null,
			createdAt: Date.now()
		};
		const users = [...get().users, u];
		localStorage.setItem("dvision-users", JSON.stringify(users));
		set({ users });
		return null;
	},
	approveUser: (username, days) => {
		const users = get().users.map((u) => u.username === username ? {
			...u,
			status: "active",
			licenseUntil: Date.now() + days * 864e5
		} : u);
		localStorage.setItem("dvision-users", JSON.stringify(users));
		set({ users });
	},
	rejectUser: (username) => {
		const users = get().users.map((u) => u.username === username ? {
			...u,
			status: "rejected"
		} : u);
		localStorage.setItem("dvision-users", JSON.stringify(users));
		set({ users });
	},
	logout: () => {
		localStorage.removeItem(SESSION_KEY);
		set({ session: null });
	},
	setActive: (id) => {
		if (!get().cameras.find((c) => c.id === id)) return;
		set((s) => {
			persist({
				...s,
				activeCameraId: id
			});
			return { activeCameraId: id };
		});
	},
	addCamera: ({ name, location, streamUrl }) => {
		const n = name.trim();
		const url = streamUrl.trim();
		const loc = location.trim() || "—";
		if (!n) return {
			ok: false,
			message: "Nama kamera wajib diisi."
		};
		if (!validStreamUrl(url)) return {
			ok: false,
			message: "URL stream tidak valid. Gunakan http, https, atau rtsp."
		};
		const cams = get().cameras;
		const camera = {
			id: Math.max(0, ...cams.map((c) => c.id)) + 1,
			name: n,
			location: loc,
			streamUrl: url,
			kind: url.includes(".m3u8") || url.startsWith("http") ? "hls" : "hls",
			region: "lokal",
			city: "Kamera sendiri"
		};
		set((s) => {
			const next = {
				...s,
				cameras: [...s.cameras, camera]
			};
			persist(next);
			return { cameras: next.cameras };
		});
		return {
			ok: true,
			camera
		};
	},
	deleteCamera: (id) => {
		const cam = get().cameras.find((c) => c.id === id);
		if (!cam) return "Kamera tidak ditemukan.";
		if (cam.builtin) return "Kamera bawaan tidak bisa dihapus.";
		if (get().activeCameraId === id) return "Tidak bisa menghapus kamera yang sedang aktif.";
		set((s) => {
			const next = {
				...s,
				cameras: s.cameras.filter((c) => c.id !== id)
			};
			persist(next);
			return { cameras: next.cameras };
		});
		return null;
	},
	updateSettings: (id, patch) => {
		set((s) => {
			const cur = {
				...defaultSettings(),
				...s.settings[String(id)] ?? {}
			};
			if (patch.linePercent !== void 0) cur.linePercent = Math.max(5, Math.min(95, patch.linePercent));
			for (const key of [
				"lineX1",
				"lineY1",
				"lineX2",
				"lineY2",
				"lineXM",
				"lineYM"
			]) if (patch[key] !== void 0) cur[key] = Math.max(2, Math.min(98, patch[key]));
			if (patch.countClasses) cur.countClasses = patch.countClasses.filter((x) => CLASS_IDS.includes(x));
			if (patch.aiEnabled !== void 0) cur.aiEnabled = patch.aiEnabled;
			if (patch.useCountingLine !== void 0) cur.useCountingLine = patch.useCountingLine;
			if (patch.sceneMode !== void 0) cur.sceneMode = patch.sceneMode;
			if (patch.viewProfile !== void 0) cur.viewProfile = patch.viewProfile;
			if (patch.confidence !== void 0) cur.confidence = Math.max(.3, Math.min(.9, patch.confidence));
			if (patch.calibrationMeters !== void 0) cur.calibrationMeters = Math.max(1, Math.min(100, patch.calibrationMeters));
			if (patch.calibrationPixels !== void 0) cur.calibrationPixels = Math.max(20, Math.min(3e3, patch.calibrationPixels));
			const settings = {
				...s.settings,
				[String(id)]: cur
			};
			persist({
				...s,
				settings
			});
			return { settings };
		});
	},
	settingsFor: (id) => {
		const s = get().settings[String(id)];
		return {
			...defaultSettings(),
			...s ?? {}
		};
	},
	countsFor: (id) => {
		return {
			...emptyCounts(),
			...get().counts[String(id)] ?? {}
		};
	},
	bumpCount: (id, label, cameraName, direction = "normal", meta = {}) => {
		set((s) => {
			const key = String(id);
			const cur = {
				...emptyCounts(),
				...s.counts[key] ?? {}
			};
			cur[label] = (cur[label] ?? 0) + 1;
			const ev = {
				id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
				cameraId: id,
				cameraName,
				label,
				at: Date.now(),
				direction,
				vehicleId: meta.vehicleId,
				speedKmh: meta.speedKmh,
				confidence: meta.confidence
			};
			const counts = {
				...s.counts,
				[key]: cur
			};
			const events = [ev, ...s.events].slice(0, 5e3);
			persist({
				...s,
				counts,
				events
			});
			return {
				counts,
				events
			};
		});
	},
	resetCounts: (id) => {
		set((s) => {
			const counts = {
				...s.counts,
				[String(id)]: emptyCounts()
			};
			const events = s.events.filter((e) => e.cameraId !== id);
			persist({
				...s,
				counts,
				events
			});
			return {
				counts,
				events
			};
		});
	},
	totalCounts: () => {
		const t = emptyCounts();
		for (const c of Object.values(get().counts)) for (const k of CLASS_IDS) t[k] += c[k] ?? 0;
		return t;
	}
}));
var KEY = "dvision-wall-ui-v1";
var LAYOUTS$1 = /* @__PURE__ */ new Set([
	1,
	4,
	9,
	16,
	25
]);
var MAX_WALL$1 = 32;
var EMPTY = {
	view: "dashboard",
	placed: [],
	wallCount: 16,
	page: 0
};
function asView(value) {
	return value === "camera" || value === "wall" || value === "dashboard" ? value : "dashboard";
}
function asCount(value) {
	const n = Number(value);
	return LAYOUTS$1.has(n) ? n : 16;
}
function asPlaced(value) {
	if (!Array.isArray(value)) return [];
	return value.slice(0, MAX_WALL$1).map((item) => {
		const n = Number(item);
		return Number.isFinite(n) && n > 0 ? n : null;
	});
}
function asPage(value) {
	const n = Math.floor(Number(value));
	return Number.isFinite(n) && n >= 0 ? n : 0;
}
function readWallUi() {
	if (typeof window === "undefined") return EMPTY;
	try {
		const raw = localStorage.getItem(KEY);
		if (!raw) return { ...EMPTY };
		const parsed = JSON.parse(raw);
		return {
			view: asView(parsed.view),
			placed: asPlaced(parsed.placed),
			wallCount: asCount(parsed.wallCount),
			page: asPage(parsed.page)
		};
	} catch {
		return { ...EMPTY };
	}
}
function writeWallUi(patch) {
	if (typeof window === "undefined") return;
	const next = {
		...readWallUi(),
		...patch
	};
	if (patch.placed !== void 0) next.placed = asPlaced(patch.placed);
	localStorage.setItem(KEY, JSON.stringify(next));
}
var PROVINCES = [
	{
		id: "aceh",
		label: "Aceh"
	},
	{
		id: "sumut",
		label: "Sumatera Utara"
	},
	{
		id: "sumbar",
		label: "Sumatera Barat"
	},
	{
		id: "riau",
		label: "Riau"
	},
	{
		id: "kepri",
		label: "Kepulauan Riau"
	},
	{
		id: "jambi",
		label: "Jambi"
	},
	{
		id: "sumsel",
		label: "Sumatera Selatan"
	},
	{
		id: "bengkulu",
		label: "Bengkulu"
	},
	{
		id: "lampung",
		label: "Lampung"
	},
	{
		id: "babel",
		label: "Kep. Bangka Belitung"
	},
	{
		id: "dki",
		label: "DKI Jakarta"
	},
	{
		id: "jabar",
		label: "Jawa Barat"
	},
	{
		id: "banten",
		label: "Banten"
	},
	{
		id: "jateng",
		label: "Jawa Tengah"
	},
	{
		id: "diy",
		label: "DI Yogyakarta"
	},
	{
		id: "jatim",
		label: "Jawa Timur"
	},
	{
		id: "bali",
		label: "Bali"
	},
	{
		id: "ntb",
		label: "Nusa Tenggara Barat"
	},
	{
		id: "ntt",
		label: "Nusa Tenggara Timur"
	},
	{
		id: "kalbar",
		label: "Kalimantan Barat"
	},
	{
		id: "kalteng",
		label: "Kalimantan Tengah"
	},
	{
		id: "kalsel",
		label: "Kalimantan Selatan"
	},
	{
		id: "kaltim",
		label: "Kalimantan Timur"
	},
	{
		id: "kaltara",
		label: "Kalimantan Utara"
	},
	{
		id: "sulut",
		label: "Sulawesi Utara"
	},
	{
		id: "sulteng",
		label: "Sulawesi Tengah"
	},
	{
		id: "sulsel",
		label: "Sulawesi Selatan"
	},
	{
		id: "sultra",
		label: "Sulawesi Tenggara"
	},
	{
		id: "gorontalo",
		label: "Gorontalo"
	},
	{
		id: "sulbar",
		label: "Sulawesi Barat"
	},
	{
		id: "maluku",
		label: "Maluku"
	},
	{
		id: "malut",
		label: "Maluku Utara"
	},
	{
		id: "papua",
		label: "Papua"
	},
	{
		id: "papbar",
		label: "Papua Barat"
	},
	{
		id: "papsel",
		label: "Papua Selatan"
	},
	{
		id: "papteng",
		label: "Papua Tengah"
	},
	{
		id: "pappeg",
		label: "Papua Pegunungan"
	},
	{
		id: "papsb",
		label: "Papua Barat Daya"
	},
	{
		id: "lokal",
		label: "Lokal & Simulasi"
	}
];
var LEGACY_REGION = {
	serang: {
		province: "banten",
		city: "Kota Serang"
	},
	tangerang: {
		province: "banten",
		city: "Kab. Tangerang"
	},
	tamer: {
		province: "banten",
		city: "Tol Tangerang–Merak"
	},
	sp1: {
		province: "banten",
		city: "Tol Serang–Panimbang"
	},
	banten: {
		province: "banten",
		city: "ATCS Provinsi Banten"
	},
	depok: {
		province: "jabar",
		city: "Kota Depok"
	},
	lokal: {
		province: "lokal",
		city: "Lokal & Simulasi"
	}
};
var PROVINCE_IDS = new Set(PROVINCES.map((p) => p.id));
function provinceOf(camera) {
	const raw = camera.region ?? "lokal";
	if (PROVINCE_IDS.has(raw)) return raw;
	return LEGACY_REGION[raw]?.province ?? "lokal";
}
function cityOf(camera) {
	if (camera.city) return camera.city;
	return LEGACY_REGION[camera.region ?? "lokal"]?.city ?? camera.location ?? "Lainnya";
}
function provinceLabel(id) {
	return PROVINCES.find((p) => p.id === id)?.label ?? String(id);
}
function cameraSearchText(camera) {
	const province = provinceOf(camera);
	return [
		camera.name,
		camera.location,
		camera.city,
		camera.region,
		province,
		provinceLabel(province)
	].filter(Boolean).join(" ").toLowerCase();
}
function cameraMatchesQuery(camera, query) {
	const q = query.trim().toLowerCase();
	if (!q) return true;
	const hay = cameraSearchText(camera);
	return q.split(/\s+/).every((token) => hay.includes(token));
}
function groupCamerasByProvince(cameras) {
	const byProv = /* @__PURE__ */ new Map();
	for (const camera of cameras) {
		const province = provinceOf(camera);
		const city = cityOf(camera);
		let cities = byProv.get(province);
		if (!cities) {
			cities = /* @__PURE__ */ new Map();
			byProv.set(province, cities);
		}
		const list = cities.get(city) ?? [];
		list.push(camera);
		cities.set(city, list);
	}
	return PROVINCES.flatMap((province) => {
		const cities = byProv.get(province.id);
		if (!cities) return [];
		const cityGroups = [...cities.entries()].map(([label, items]) => ({
			id: `${province.id}::${label}`,
			label,
			items
		}));
		return [{
			id: province.id,
			label: province.label,
			items: cityGroups.flatMap((city) => city.items),
			cities: cityGroups
		}];
	});
}
var initialHealth = () => ({
	phase: "boot",
	code: "connecting",
	detail: "Menghubungkan stream",
	viaProxy: false,
	reconnects: 0,
	segmentLatencyMs: null
});
function classifyHlsError(data) {
	const code = data.response?.code;
	const details = String(data.details ?? "").toLowerCase();
	const message = String(data.error?.message ?? "").toLowerCase();
	if (code === 401 || code === 403) return {
		code: "token-expired",
		detail: `Token/akses stream ditolak (HTTP ${code})`
	};
	if (code && code >= 400) return {
		code: "http-error",
		detail: `Sumber stream merespons HTTP ${code}`
	};
	if (details.includes("timeout")) return {
		code: "segment-timeout",
		detail: "Segmen video melewati batas waktu"
	};
	if (details.includes("manifest")) return {
		code: "manifest-error",
		detail: "Playlist m3u8 gagal dimuat"
	};
	if (message.includes("cors") || details.includes("network")) return {
		code: "cors",
		detail: "Akses langsung/CORS gagal"
	};
	return {
		code: "offline",
		detail: "Stream terputus atau tidak tersedia"
	};
}
/** Owns only stream acquisition/playback; no AI work is performed here. */
function connectVideoPlayer(video, camera, { onHealth }) {
	let hls = null;
	let mediaStream = null;
	let stopped = false;
	let timer = 0;
	let reconnects = 0;
	let viaProxy = false;
	let segmentStarted = 0;
	let segmentLatencyMs = null;
	let lastHealth = initialHealth();
	let lastProgressAt = performance.now();
	let lastVideoTime = -1;
	let watchdog = 0;
	let recoveryTimer = 0;
	let recoveryInFlight = false;
	let recover = null;
	const emit = (change) => {
		lastHealth = {
			...lastHealth,
			...change,
			viaProxy,
			reconnects,
			segmentLatencyMs
		};
		onHealth(lastHealth);
	};
	const cleanupMedia = () => {
		window.clearTimeout(timer);
		window.clearTimeout(recoveryTimer);
		window.clearInterval(watchdog);
		hls?.destroy();
		hls = null;
		mediaStream?.getTracks().forEach((track) => track.stop());
		mediaStream = null;
		video.pause();
		video.removeAttribute("src");
		video.srcObject = null;
	};
	const start = async () => {
		emit(initialHealth());
		if (camera.kind === "sim") {
			emit({
				phase: "live",
				code: "online",
				detail: "Mesin simulasi aktif"
			});
			return;
		}
		if (camera.kind === "webcam") {
			try {
				mediaStream = await navigator.mediaDevices.getUserMedia({
					video: {
						facingMode: "environment",
						width: { ideal: 1280 }
					},
					audio: false
				});
				if (stopped) return cleanupMedia();
				video.srcObject = mediaStream;
				await video.play();
				emit({
					phase: "live",
					code: "online",
					detail: "Kamera perangkat aktif"
				});
			} catch {
				emit({
					phase: "error",
					code: "permission",
					detail: "Izin kamera ditolak atau perangkat tidak tersedia"
				});
			}
			return;
		}
		const direct = camera.streamUrl;
		const proxy = `/api/hls?u=${encodeURIComponent(camera.streamUrl)}`;
		const cacheBust = (source) => {
			return `${source}${source.includes("?") ? "&" : "?"}_dv=${Date.now()}`;
		};
		const deadline = () => {
			window.clearTimeout(timer);
			timer = window.setTimeout(() => {
				if (!viaProxy) switchToProxy("Playlist tidak mulai dalam 15 detik");
				else {
					emit({
						phase: "error",
						code: "segment-timeout",
						detail: "Stream berhenti: segmen tidak diterima"
					});
					reconnectProxy("Segmen stream tidak diterima");
				}
			}, viaProxy ? 2e4 : 15e3);
		};
		const loadManifest = (source) => {
			const freshSource = cacheBust(source);
			if (hls) {
				hls.stopLoad();
				hls.loadSource(freshSource);
				hls.startLoad(-1);
			} else {
				video.src = freshSource;
				video.play().catch(() => void 0);
			}
			lastProgressAt = performance.now();
			lastVideoTime = video.currentTime || -1;
		};
		const switchToProxy = (reason) => {
			if (stopped || viaProxy) return;
			viaProxy = true;
			reconnects += 1;
			emit({
				phase: "reconnecting",
				code: "reconnecting",
				detail: `${reason} · mencoba relay aman`
			});
			loadManifest(proxy);
			deadline();
		};
		const reconnectProxy = (reason) => {
			if (stopped) return;
			if (recoveryInFlight) return;
			if (reconnects >= 8) {
				emit({
					phase: "error",
					code: "offline",
					detail: `${reason} · menunggu koneksi kamera`
				});
				recoveryInFlight = true;
				recoveryTimer = window.setTimeout(() => {
					recoveryInFlight = false;
					reconnects = 0;
					reconnectProxy("Mencoba kembali setelah jeda");
				}, 3e4);
				return;
			}
			recoveryInFlight = true;
			reconnects += 1;
			emit({
				phase: "reconnecting",
				code: "reconnecting",
				detail: `${reason} · menyambungkan ulang (${reconnects})`
			});
			window.clearTimeout(timer);
			const delay = Math.min(12e3, 1200 + Math.max(0, reconnects - 1) * 900);
			recoveryTimer = window.setTimeout(() => {
				if (stopped) return;
				recoveryInFlight = false;
				loadManifest(proxy);
				deadline();
			}, delay);
		};
		recover = reconnectProxy;
		const playing = () => {
			window.clearTimeout(timer);
			lastProgressAt = performance.now();
			lastVideoTime = video.currentTime || -1;
			recoveryInFlight = false;
			emit({
				phase: "live",
				code: "online",
				detail: viaProxy ? "Online melalui relay" : "Online langsung"
			});
		};
		const timeupdate = () => {
			if (video.currentTime !== lastVideoTime) {
				lastVideoTime = video.currentTime;
				lastProgressAt = performance.now();
			}
		};
		const waiting = () => {
			if (performance.now() - lastProgressAt > 12e3) reconnectProxy("Video menunggu segmen baru");
		};
		const nativeError = () => {
			if (!viaProxy) switchToProxy("Pemutaran langsung gagal");
			else reconnectProxy("Media stream tidak dapat diputar");
		};
		video.addEventListener("playing", playing);
		video.addEventListener("error", nativeError);
		video.addEventListener("timeupdate", timeupdate);
		video.addEventListener("waiting", waiting);
		video.addEventListener("stalled", waiting);
		const { default: Hls, Events } = await import("../_libs/hls.js.mjs").then((n) => n.t);
		if (Hls.isSupported()) {
			const player = new Hls({
				enableWorker: true,
				lowLatencyMode: false,
				maxBufferLength: 8,
				maxMaxBufferLength: 14,
				backBufferLength: 10,
				manifestLoadingTimeOut: 15e3,
				levelLoadingTimeOut: 15e3,
				fragLoadingTimeOut: 2e4
			});
			hls = player;
			player.attachMedia(video);
			player.loadSource(direct);
			player.on(Events.FRAG_LOADING, () => {
				segmentStarted = performance.now();
			});
			player.on(Events.FRAG_LOADED, () => {
				segmentLatencyMs = segmentStarted ? performance.now() - segmentStarted : null;
				lastProgressAt = performance.now();
				emit({});
			});
			player.on(Events.ERROR, (_event, data) => {
				if (!data.fatal) return;
				const failure = classifyHlsError(data);
				if (!viaProxy) switchToProxy(failure.detail);
				else reconnectProxy(failure.detail);
			});
			deadline();
		} else if (video.canPlayType("application/vnd.apple.mpegurl")) {
			video.src = direct;
			video.play().catch(() => switchToProxy("Pemutaran HLS langsung gagal"));
			deadline();
		} else emit({
			phase: "error",
			code: "unsupported",
			detail: "Peramban tidak mendukung HLS"
		});
		return () => {
			video.removeEventListener("playing", playing);
			video.removeEventListener("error", nativeError);
			video.removeEventListener("timeupdate", timeupdate);
			video.removeEventListener("waiting", waiting);
			video.removeEventListener("stalled", waiting);
		};
	};
	let removeListeners;
	start().then((cleanup) => {
		removeListeners = cleanup;
		if (stopped || camera.kind !== "hls") return;
		watchdog = window.setInterval(() => {
			if (stopped || recoveryInFlight || document.hidden) return;
			if (performance.now() - lastProgressAt < 2e4) return;
			if (lastHealth.phase === "live" || lastHealth.phase === "reconnecting") recover?.("Stream kamera tidak bergerak");
		}, 8e3);
	});
	return () => {
		stopped = true;
		removeListeners?.();
		cleanupMedia();
	};
}
var LAYOUTS = [
	1,
	4,
	9,
	16,
	25
];
var MAX_WALL = 32;
var MAX_AI = 4;
function gridCols(count) {
	if (count <= 1) return 1;
	if (count <= 4) return 2;
	if (count <= 9) return 3;
	if (count <= 16) return 4;
	return 5;
}
function padTo(list, len) {
	if (list.length >= len) return [...list];
	return [...list, ...Array.from({ length: len - list.length }, () => null)];
}
function LayoutGlyph({ n }) {
	const cols = gridCols(n);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "ivms-glyph",
		style: { gridTemplateColumns: `repeat(${cols}, 1fr)` },
		"aria-hidden": true,
		children: Array.from({ length: n }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}, i))
	});
}
function Clock() {
	const [now, setNow] = (0, import_react.useState)(() => /* @__PURE__ */ new Date());
	(0, import_react.useEffect)(() => {
		const id = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
		return () => window.clearInterval(id);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
		className: "ivms-clock",
		dateTime: now.toISOString(),
		children: now.toLocaleTimeString("id-ID", { hour12: false })
	});
}
function WallCell({ camera, index, focused, ai, aiBusy, aiStage, onSelect, onOpen, onAssign, onClose, onToggleAi }) {
	const videoRef = (0, import_react.useRef)(null);
	const [status, setStatus] = (0, import_react.useState)("loading");
	(0, import_react.useEffect)(() => {
		const video = videoRef.current;
		if (!video || !camera || camera.kind !== "hls" || ai) return;
		setStatus("loading");
		return connectVideoPlayer(video, camera, { onHealth: (health) => setStatus(health.phase === "live" ? "live" : health.phase === "error" ? "error" : "loading") });
	}, [
		camera,
		camera?.id,
		camera?.kind,
		camera?.streamUrl,
		ai
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: `ivms-cell ${focused ? "is-selected" : ""} ${ai ? "is-ai" : ""} ${camera ? "" : "is-empty"}`,
		onClick: onSelect,
		onDoubleClick: () => camera && onOpen(),
		onDragOver: (event) => {
			event.preventDefault();
			event.dataTransfer.dropEffect = "copy";
		},
		onDrop: (event) => {
			event.preventDefault();
			const id = Number(event.dataTransfer.getData("application/x-dvision-camera"));
			if (Number.isFinite(id) && id > 0) onAssign(id);
		},
		children: [
			camera && ai ? aiStage(camera) : camera ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				ref: videoRef,
				muted: true,
				playsInline: true,
				autoPlay: true
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "ivms-win",
				children: index + 1
			}),
			camera && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: `ivms-osd ${status}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: camera.name }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: camera.location })
				]
			}),
			camera && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "ivms-cell-actions",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: ai ? "is-on" : "",
					"data-testid": "wall-ai-toggle",
					title: ai ? "Matikan AI" : aiBusy ? "Maksimal 4 layar AI bersamaan" : "Nyalakan AI",
					"aria-pressed": ai,
					onClick: (event) => {
						event.stopPropagation();
						onToggleAi();
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 11 }), "AI"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "ivms-close",
					"data-testid": "wall-close",
					title: "Tutup kamera",
					"aria-label": `Tutup ${camera.name}`,
					onClick: (event) => {
						event.stopPropagation();
						onClose();
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 12 })
				})]
			})
		]
	});
}
function VideoWall({ cameras, activeId, onFocusCamera, onOpenCamera, onBack, aiStage }) {
	const updateSettings = useVision((s) => s.updateSettings);
	const rootRef = (0, import_react.useRef)(null);
	const nativeFs = (0, import_react.useRef)(false);
	const aiIdsRef = (0, import_react.useRef)([]);
	const hintTimer = (0, import_react.useRef)(0);
	const [wallCount, setWallCount] = (0, import_react.useState)(() => readWallUi().wallCount);
	const [page, setPage] = (0, import_react.useState)(() => readWallUi().page);
	const [placed, setPlaced] = (0, import_react.useState)(() => readWallUi().placed);
	const [query, setQuery] = (0, import_react.useState)("");
	const [selectedSlot, setSelectedSlot] = (0, import_react.useState)(0);
	const [openGroups, setOpenGroups] = (0, import_react.useState)({
		jabar: true,
		banten: true
	});
	const [fullscreen, setFullscreen] = (0, import_react.useState)(false);
	const [menuOpen, setMenuOpen] = (0, import_react.useState)(false);
	const [aiIds, setAiIds] = (0, import_react.useState)([]);
	const [aiLimitHint, setAiLimitHint] = (0, import_react.useState)(false);
	aiIdsRef.current = aiIds;
	const ids = placed;
	const byId = (0, import_react.useMemo)(() => new Map(cameras.map((camera) => [camera.id, camera])), [cameras]);
	const shownIds = (0, import_react.useMemo)(() => new Set(ids.filter((id) => id != null)), [ids]);
	const lastIndex = ids.reduce((max, id, i) => id != null ? i : max, -1);
	const pageCount = Math.max(1, Math.ceil(Math.max(lastIndex + 1, 1) / wallCount));
	const safePage = Math.min(page, pageCount - 1);
	const pageIds = Array.from({ length: wallCount }, (_, i) => ids[safePage * wallCount + i] ?? null);
	const liveIds = new Set(pageIds.filter((id) => id != null));
	const grouped = groupCamerasByProvince(cameras.filter((camera) => cameraMatchesQuery(camera, query)));
	const searching = query.trim().length > 0;
	function flashAiLimit() {
		setAiLimitHint(true);
		window.clearTimeout(hintTimer.current);
		hintTimer.current = window.setTimeout(() => setAiLimitHint(false), 2400);
	}
	function turnOffAi(cameraId) {
		if (!aiIdsRef.current.includes(cameraId)) return;
		updateSettings(cameraId, { aiEnabled: false });
		const next = aiIdsRef.current.filter((id) => id !== cameraId);
		aiIdsRef.current = next;
		setAiIds(next);
	}
	function toggleAi(cameraId) {
		if (aiIdsRef.current.includes(cameraId)) {
			turnOffAi(cameraId);
			return;
		}
		if (aiIdsRef.current.length >= MAX_AI) {
			flashAiLimit();
			return;
		}
		updateSettings(cameraId, { aiEnabled: true });
		const next = [...aiIdsRef.current, cameraId];
		aiIdsRef.current = next;
		setAiIds(next);
	}
	function setLayout(count) {
		setWallCount(count);
		setPage(0);
		setSelectedSlot(0);
	}
	function assign(slotIndex, cameraId) {
		const at = safePage * wallCount + slotIndex;
		let next = padTo(ids, at + 1);
		const prev = next[at];
		next = next.map((id, i) => id === cameraId && i !== at ? null : id);
		next[at] = cameraId;
		if (typeof prev === "number" && prev !== cameraId && !next.includes(prev)) turnOffAi(prev);
		setPlaced(next.slice(0, MAX_WALL));
		setSelectedSlot(slotIndex);
		onFocusCamera(cameraId);
	}
	function closeSlot(slotIndex) {
		const at = safePage * wallCount + slotIndex;
		const next = padTo(ids, at + 1);
		const closed = next[at];
		next[at] = null;
		setPlaced(next);
		if (typeof closed === "number") turnOffAi(closed);
	}
	function setCameraVisible(cameraId, visible) {
		if (visible) {
			if (ids.includes(cameraId)) return;
			const next = padTo(ids, wallCount);
			const hole = next.findIndex((id) => id == null);
			if (hole >= 0) {
				next[hole] = cameraId;
				setPage(Math.floor(hole / wallCount));
				setSelectedSlot(hole % wallCount);
			} else if (next.length < MAX_WALL) {
				next.push(cameraId);
				const idx = next.length - 1;
				setPage(Math.floor(idx / wallCount));
				setSelectedSlot(idx % wallCount);
			} else {
				assign(selectedSlot, cameraId);
				return;
			}
			setPlaced(next.slice(0, MAX_WALL));
			onFocusCamera(cameraId);
		} else {
			setPlaced(ids.map((id) => id === cameraId ? null : id));
			turnOffAi(cameraId);
		}
	}
	function toggleGroup(groupId) {
		const items = grouped.flatMap((province) => province.id === groupId ? province.items : province.cities.find((city) => city.id === groupId)?.items ?? []);
		if (!items.length) return;
		if (items.every((camera) => shownIds.has(camera.id))) {
			const remove = new Set(items.map((camera) => camera.id));
			setPlaced(ids.map((id) => id != null && remove.has(id) ? null : id));
			for (const camera of items) turnOffAi(camera.id);
			return;
		}
		const next = padTo(ids, wallCount);
		for (const camera of items) {
			if (next.includes(camera.id)) continue;
			const hole = next.findIndex((id) => id == null);
			if (hole >= 0) next[hole] = camera.id;
			else if (next.length < MAX_WALL) next.push(camera.id);
			else break;
		}
		setPlaced(next.slice(0, MAX_WALL));
	}
	function fillGroup(groupId) {
		const group = grouped.find((province) => province.id === groupId)?.items ?? grouped.flatMap((province) => province.cities.find((city) => city.id === groupId)?.items ?? []);
		if (!group.length) return;
		const next = group.slice(0, MAX_WALL).map((camera) => camera.id);
		const keep = new Set(next);
		for (const id of aiIdsRef.current) if (!keep.has(id)) turnOffAi(id);
		setPlaced(next);
		setPage(0);
		setSelectedSlot(0);
	}
	function focusCamera(cameraId) {
		const idx = ids.indexOf(cameraId);
		if (idx >= 0) {
			setPage(Math.floor(idx / wallCount));
			setSelectedSlot(idx % wallCount);
			onFocusCamera(cameraId);
			return;
		}
		setCameraVisible(cameraId, true);
	}
	function stopAll() {
		for (const id of aiIdsRef.current) updateSettings(id, { aiEnabled: false });
		aiIdsRef.current = [];
		setAiIds([]);
		setPlaced([]);
	}
	async function toggleFullscreen() {
		if (fullscreen) {
			try {
				if (document.fullscreenElement) await document.exitFullscreen();
			} catch {}
			nativeFs.current = false;
			setFullscreen(false);
			setMenuOpen(false);
			return;
		}
		setFullscreen(true);
		setMenuOpen(false);
		const node = rootRef.current;
		try {
			if (node?.requestFullscreen && !document.fullscreenElement) {
				await node.requestFullscreen();
				nativeFs.current = document.fullscreenElement === node;
			}
		} catch {
			nativeFs.current = false;
		}
	}
	(0, import_react.useEffect)(() => {
		const onChange = () => {
			if (document.fullscreenElement === rootRef.current) {
				nativeFs.current = true;
				setFullscreen(true);
				return;
			}
			if (nativeFs.current) {
				nativeFs.current = false;
				setFullscreen(false);
				setMenuOpen(false);
			}
		};
		document.addEventListener("fullscreenchange", onChange);
		return () => {
			document.removeEventListener("fullscreenchange", onChange);
			window.clearTimeout(hintTimer.current);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const onKey = (event) => {
			if (event.key !== "Escape") return;
			if (menuOpen) {
				setMenuOpen(false);
				event.preventDefault();
				return;
			}
			if (fullscreen && !nativeFs.current) setFullscreen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [fullscreen, menuOpen]);
	(0, import_react.useEffect)(() => {
		writeWallUi({
			placed,
			wallCount,
			page
		});
	}, [
		placed,
		wallCount,
		page
	]);
	const cols = gridCols(wallCount);
	const rows = Math.max(1, Math.ceil(wallCount / cols));
	const selectedId = pageIds[selectedSlot];
	const aiBusy = aiIds.length >= MAX_AI;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `ivms-root ${fullscreen ? "is-fs" : ""} ${fullscreen && menuOpen ? "is-menu" : ""}`,
		ref: rootRef,
		"data-testid": "video-wall",
		children: [
			fullscreen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "ivms-fs-menu",
				"data-testid": "wall-fs-menu",
				"aria-label": menuOpen ? "Tutup menu" : "Buka menu",
				"aria-expanded": menuOpen,
				onClick: () => setMenuOpen((open) => !open),
				children: menuOpen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { size: 16 })
			}),
			fullscreen && menuOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "ivms-fs-scrim",
				"aria-label": "Tutup menu",
				onClick: () => setMenuOpen(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "ivms-titlebar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "ivms-brand",
						onClick: onBack,
						type: "button",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ivms-mark" }), "D'VISION"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						className: "ivms-tabs",
						"aria-label": "Mode tampilan",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "is-active",
							children: "Main View"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onBack,
							children: "Dashboard"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "ivms-icon-btn",
						type: "button",
						onClick: onBack,
						"aria-label": "Kembali ke dashboard",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 15 })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "ivms-body",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "ivms-side",
					"aria-hidden": fullscreen && !menuOpen,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "ivms-search",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: query,
								onChange: (event) => setQuery(event.target.value),
								placeholder: "Cari kamera, kota, atau provinsi",
								"aria-label": "Cari kamera"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "ivms-tree-block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "View" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "ivms-view-list",
								children: LAYOUTS.map((count) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: wallCount === count ? "is-active" : "",
									onClick: () => setLayout(count),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGlyph, { n: count }),
										count,
										"-Screen"
									]
								}, count))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "ivms-tree-block ivms-cam-block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: ["Camera", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
								shownIds.size,
								"/",
								cameras.length
							] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ivms-tree",
								children: [grouped.map((group) => {
									const open = searching || Boolean(openGroups[group.id]);
									const checkedCount = group.items.filter((camera) => shownIds.has(camera.id)).length;
									const allOn = checkedCount === group.items.length && group.items.length > 0;
									const someOn = checkedCount > 0 && !allOn;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "ivms-group",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "ivms-group-head",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "ivms-twist",
													"aria-expanded": open,
													"aria-label": open ? "Tutup grup" : "Buka grup",
													onClick: () => setOpenGroups((prev) => ({
														...prev,
														[group.id]: !open
													})),
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
														size: 13,
														className: open ? "" : "is-closed"
													})
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													type: "checkbox",
													className: "ivms-check",
													checked: allOn,
													ref: (el) => {
														if (el) el.indeterminate = someOn;
													},
													onChange: () => toggleGroup(group.id),
													"aria-label": `Tampilkan semua ${group.label}`
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													className: "ivms-group-label",
													onClick: () => setOpenGroups((prev) => ({
														...prev,
														[group.id]: !open
													})),
													onDoubleClick: () => fillGroup(group.id),
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { size: 13 }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: group.label }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("em", { children: [
															checkedCount,
															"/",
															group.items.length
														] })
													]
												})
											]
										}), open && group.cities.map((city) => {
											const cityOpen = searching || group.cities.length === 1 || Boolean(openGroups[city.id]);
											const cityChecked = city.items.filter((camera) => shownIds.has(camera.id)).length;
											const cityAll = cityChecked === city.items.length && city.items.length > 0;
											const citySome = cityChecked > 0 && !cityAll;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "ivms-city",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "ivms-group-head ivms-city-head",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
															type: "button",
															className: "ivms-twist",
															"aria-expanded": cityOpen,
															onClick: () => setOpenGroups((prev) => ({
																...prev,
																[city.id]: !cityOpen
															})),
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
																size: 12,
																className: cityOpen ? "" : "is-closed"
															})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
															type: "checkbox",
															className: "ivms-check",
															checked: cityAll,
															ref: (el) => {
																if (el) el.indeterminate = citySome;
															},
															onChange: () => toggleGroup(city.id),
															"aria-label": `Tampilkan semua ${city.label}`
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
															type: "button",
															className: "ivms-group-label",
															onClick: () => setOpenGroups((prev) => ({
																...prev,
																[city.id]: !cityOpen
															})),
															onDoubleClick: () => fillGroup(city.id),
															children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: city.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("em", { children: [
																cityChecked,
																"/",
																city.items.length
															] })]
														})
													]
												}), cityOpen && city.items.map((camera) => {
													const onWall = shownIds.has(camera.id);
													const live = liveIds.has(camera.id);
													const aiOn = aiIds.includes(camera.id);
													return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
														className: `ivms-cam ${onWall ? "is-on" : ""} ${live ? "is-live" : ""} ${aiOn ? "is-ai" : ""} ${camera.id === activeId ? "is-playing" : ""}`,
														draggable: true,
														onDragStart: (event) => {
															event.dataTransfer.setData("application/x-dvision-camera", String(camera.id));
															event.dataTransfer.effectAllowed = "copy";
														},
														children: [
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
																type: "checkbox",
																className: "ivms-check",
																"data-testid": `cam-check-${camera.id}`,
																checked: onWall,
																onChange: (event) => setCameraVisible(camera.id, event.target.checked),
																"aria-label": `Tampilkan ${camera.name}`
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
																type: "button",
																className: "ivms-cam-name",
																onClick: () => focusCamera(camera.id),
																children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { size: 12 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: camera.name })]
															}),
															/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: aiOn ? "ai" : live ? "live" : onWall ? "queued" : "" })
														]
													}, camera.id);
												})]
											}, city.id);
										})]
									}, group.id);
								}), grouped.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "ivms-empty-tree",
									children: "Kamera tidak ditemukan."
								})]
							})]
						}),
						fullscreen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "ivms-side-exit",
							"data-testid": "wall-fs-exit",
							onClick: () => void toggleFullscreen(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { size: 15 }), "Keluar fullscreen"]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ivms-stage",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "ivms-grid",
						style: {
							gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
							gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`
						},
						children: pageIds.map((id, index) => {
							const camera = id != null ? byId.get(id) ?? null : null;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WallCell, {
								camera,
								index,
								focused: index === selectedSlot,
								ai: Boolean(camera && aiIds.includes(camera.id)),
								aiBusy,
								aiStage,
								onSelect: () => {
									setSelectedSlot(index);
									if (camera) onFocusCamera(camera.id);
								},
								onOpen: () => camera && onOpenCamera(camera.id),
								onAssign: (cameraId) => assign(index, cameraId),
								onClose: () => closeSlot(index),
								onToggleAi: () => camera && toggleAi(camera.id)
							}, `${safePage}-${index}-${id ?? "empty"}`);
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
						className: "ivms-toolbar",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: stopAll,
								title: "Hentikan semua",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleStop, { size: 15 }), "Stop"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ivms-sep" }),
							LAYOUTS.map((count) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: `ivms-layout-btn ${wallCount === count ? "is-active" : ""}`,
								title: `${count} layar`,
								onClick: () => setLayout(count),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutGlyph, { n: count })
							}, count)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ivms-sep" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: safePage === 0,
								onClick: () => setPage((p) => Math.max(0, p - 1)),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { size: 15 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "ivms-page",
								children: [
									safePage + 1,
									"/",
									pageCount
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: safePage >= pageCount - 1,
								onClick: () => setPage((p) => Math.min(pageCount - 1, p + 1)),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { size: 15 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ivms-sep" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: `ivms-ai-count ${aiBusy ? "is-max" : ""}`,
								"data-testid": "wall-ai-count",
								children: [
									"AI ",
									aiIds.length,
									"/",
									MAX_AI
								]
							}),
							aiLimitHint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ivms-hint is-warn",
								children: "Maksimal 4 layar AI bersamaan"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ivms-hint",
								children: "Centang kamera untuk ditampilkan · Tutup / AI di setiap layar"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ivms-spacer" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: selectedId == null,
								onClick: () => selectedId != null && onOpenCamera(selectedId),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { size: 14 }), "Buka"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								"data-testid": "wall-fullscreen",
								onClick: () => void toggleFullscreen(),
								children: [fullscreen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize2, { size: 15 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize2, { size: 15 }), fullscreen ? "Keluar" : "Fullscreen"]
							})
						]
					})]
				})]
			})
		]
	});
}
var ICONS = {
	motor: Gauge,
	mobil_pribadi: Car,
	bus: Bus,
	truk: Truck,
	sepeda: Bike,
	orang: CircleUserRound
};
var COLORS = {
	motor: "#f59e0b",
	mobil_pribadi: "#22c55e",
	bus: "#38bdf8",
	truk: "#fb7185",
	sepeda: "#facc15",
	orang: "#a78bfa"
};
function CountCards({ counts }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "count-grid",
		children: CLASS_IDS.map((id) => {
			const Icon = ICONS[id];
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "count-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "count-icon",
					style: { color: COLORS[id] },
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 18 })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: CLASS_META[id].label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: counts[id] })] })]
			}, id);
		})
	});
}
function DashboardHome({ cameras, activeId, countsMap, totals, events, onOpen, onWall, onAdd, onDelete }) {
	const [query, setQuery] = (0, import_react.useState)("");
	const [openGroups, setOpenGroups] = (0, import_react.useState)({
		jabar: true,
		banten: true
	});
	const filtered = cameras.filter((camera) => cameraMatchesQuery(camera, query));
	const grouped = groupCamerasByProvince(filtered);
	const searching = query.trim().length > 0;
	const cameraTotal = (camera) => Object.values(countsMap[String(camera.id)] ?? {}).reduce((sum, n) => sum + (n ?? 0), 0);
	const totalObjects = Object.values(totals).reduce((sum, n) => sum + n, 0);
	const mix = CLASS_IDS.map((id) => ({
		id,
		value: totals[id],
		pct: totalObjects ? Math.round(totals[id] / totalObjects * 100) : 0
	}));
	const donut = mix.reduce((acc, item) => {
		if (!item.value) return acc;
		const start = acc.pos;
		const end = acc.pos + item.value / Math.max(totalObjects, 1) * 100;
		acc.stops.push(`${COLORS[item.id]} ${start}% ${end}%`);
		acc.pos = end;
		return acc;
	}, {
		pos: 0,
		stops: []
	});
	const startOfDay = (0, import_react.useMemo)(() => {
		const d = /* @__PURE__ */ new Date();
		d.setHours(0, 0, 0, 0);
		return d.getTime();
	}, []);
	const daily = events.filter((event) => event.at >= startOfDay);
	const flow = summarizeTraffic(daily);
	const hourly = Array.from({ length: 24 }, (_, hour) => daily.filter((event) => new Date(event.at).getHours() === hour).length);
	const maxHour = Math.max(1, ...hourly);
	const nowHour = (/* @__PURE__ */ new Date()).getHours();
	const topCameras = [...cameras].map((camera) => ({
		camera,
		count: cameraTotal(camera)
	})).sort((a, b) => b.count - a.count || a.camera.name.localeCompare(b.camera.name)).slice(0, 6);
	const recent = events.slice(0, 12);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "page dash-page",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "dash-head",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "eyebrow",
				children: "MONITOR NASIONAL"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Dashboard" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "dash-actions",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "dash-action",
					type: "button",
					onClick: onWall,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Grid2x2, { size: 14 }), "Video Wall"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "dash-action is-accent",
					type: "button",
					onClick: onAdd,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 14 }), "Tambah CCTV"]
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "dash-split",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "dash-explorer",
				"data-testid": "dash-explorer",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "dash-search",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 13 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: query,
							onChange: (event) => setQuery(event.target.value),
							placeholder: "Cari kamera, kota, atau provinsi",
							"aria-label": "Cari kamera"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dash-tree-label",
						children: ["Explorer provinsi", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
							filtered.length,
							"/",
							cameras.length
						] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dash-tree",
						children: [grouped.map((group) => {
							const open = searching || Boolean(openGroups[group.id]);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dash-group",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "dash-group-head",
									"aria-expanded": open,
									onClick: () => setOpenGroups((prev) => ({
										...prev,
										[group.id]: !open
									})),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
											size: 12,
											className: open ? "" : "is-closed"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Folder, { size: 13 }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: group.label }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: group.items.length })
									]
								}), open && group.cities.map((city) => {
									const cityOpen = searching || group.cities.length === 1 || Boolean(openGroups[city.id]);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "dash-city",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: "dash-city-head",
											"aria-expanded": cityOpen,
											onClick: () => setOpenGroups((prev) => ({
												...prev,
												[city.id]: !cityOpen
											})),
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
													size: 11,
													className: cityOpen ? "" : "is-closed"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: city.label }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: city.items.length })
											]
										}), cityOpen && city.items.map((camera) => {
											const count = cameraTotal(camera);
											const live = camera.id === activeId;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: `dash-cam ${live ? "is-live" : ""}`,
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													className: "dash-cam-name",
													onClick: () => onOpen(camera.id),
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: live ? "live" : count ? "queued" : "" }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: camera.name }),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: count })
													]
												}), !camera.builtin && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													className: "dash-cam-del",
													"aria-label": `Hapus ${camera.name}`,
													onClick: () => onDelete(camera.id),
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 12 })
												})]
											}, camera.id);
										})]
									}, city.id);
								})]
							}, group.id);
						}), grouped.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "dash-empty",
							children: "Kamera tidak ditemukan."
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "dash-stats",
				"data-testid": "dash-stats",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dash-kpis",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Kamera" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: cameras.length }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [grouped.length, " provinsi"] })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Objek" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: totalObjects.toLocaleString("id-ID") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Kumulatif" })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Masuk" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: flow.incomingTotal.toLocaleString("id-ID") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hari ini" })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Keluar" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: flow.outgoingTotal.toLocaleString("id-ID") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hari ini" })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Kecepatan" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: flow.averageSpeedKmh ? Math.round(flow.averageSpeedKmh) : "—" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: flow.averageSpeedKmh ? "km/j rata-rata" : "Belum ada data" })
							] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dash-board",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dash-panel dash-mix",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "dash-panel-head",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Komposisi lalu lintas" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Proporsi kelas di seluruh kamera" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "dash-donut",
										style: { background: donut.stops.length ? `conic-gradient(${donut.stops.join(", ")})` : "conic-gradient(#1a333c 0 100%)" },
										"aria-hidden": true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [totalObjects.toLocaleString("id-ID"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "total" })] })
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "dash-mix-bar",
									"aria-hidden": true,
									children: mix.map((item) => item.value ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: {
										width: `${Math.max(item.pct, 1.5)}%`,
										background: COLORS[item.id]
									} }, item.id) : null)
								}),
								mix.map((item) => {
									const Icon = ICONS[item.id];
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "dash-mix-row",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												style: { color: COLORS[item.id] },
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 13 })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: CLASS_META[item.id].short }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "dash-mix-track",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: {
													width: `${item.pct}%`,
													background: COLORS[item.id]
												} })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: item.value.toLocaleString("id-ID") }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("em", { children: [item.pct, "%"] })
										]
									}, item.id);
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dash-panel dash-pulse",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "dash-panel-head",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Aktivitas 24 jam" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Deteksi per jam, hari ini" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "dash-chip",
										children: [daily.length, " event"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "dash-hours",
									"aria-hidden": true,
									children: hourly.map((value, hour) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: hour === nowHour ? "is-now" : "",
										title: `${String(hour).padStart(2, "0")}:00 · ${value}`,
										style: { height: `${Math.max(6, Math.round(value / maxHour * 64))}px` }
									}, hour))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "dash-hours-axis",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "00" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "06" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "12" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "18" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "23" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "dash-top-label",
									children: "Kamera teratas"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "dash-top",
									children: topCameras.map(({ camera, count }, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => onOpen(camera.id),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: index + 1 }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: camera.name }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: count.toLocaleString("id-ID") })
										]
									}) }, camera.id))
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dash-panel dash-feed",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dash-feed-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Deteksi terbaru" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 15 })]
						}), recent.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: recent.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "event-dot",
								style: { background: COLORS[event.label] }
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: CLASS_META[event.label].short }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [event.vehicleId ? `ID-${String(event.vehicleId).padStart(3, "0")}` : event.cameraName, event.speedKmh !== void 0 && event.label !== "orang" ? ` · ${Math.round(event.speedKmh)} km/j` : ""] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", { children: new Date(event.at).toLocaleTimeString("id-ID") })
						] }, event.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "dash-empty",
							children: "Belum ada deteksi. Buka kamera dari explorer untuk mulai menghitung."
						})]
					})
				]
			})]
		})]
	});
}
function LiveDensityGraph({ history, trackCount, enabled, level }) {
	const samples = history.length ? history : [0];
	const max = Math.max(1, ...samples);
	const points = samples.map((value, index) => {
		const x = samples.length === 1 ? 110 : index / (samples.length - 1) * 220;
		const y = 52 - value / max * 44;
		return `${x.toFixed(1)},${y.toFixed(1)}`;
	}).join(" ");
	const displayLevel = level === "lancar" ? "RAMAI LANCAR" : level.toUpperCase();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "live-density",
		"data-testid": "live-density-graph",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "live-density-head",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "KEPADATAN LALU LINTAS · LIVE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: displayLevel })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [trackCount, " objek aktif"] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 220 56",
				role: "img",
				"aria-label": `Grafik kepadatan lalu lintas ${displayLevel}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M0 52H220M0 30H220M0 8H220",
						className: "density-grid"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", {
						points,
						className: `density-line ${level}`
					}),
					samples.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: samples.length === 1 ? 110 : 220,
						cy: 52 - samples.at(-1) / max * 44,
						r: "2.8",
						className: `density-dot ${level}`
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "live-density-foot",
				children: [enabled.slice(0, 4).map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { background: COLORS[id] } }), CLASS_META[id].short] }, id)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "2 detik terakhir" })]
			})
		]
	});
}
function TrafficAnalytics({ events, totals }) {
	const today = /* @__PURE__ */ new Date();
	today.setHours(0, 0, 0, 0);
	const daily = events.filter((event) => event.at >= today.getTime());
	const summary = summarizeTraffic(daily);
	const confidenceSamples = daily.filter((e) => typeof e.confidence === "number");
	const avgConfidence = confidenceSamples.length ? confidenceSamples.reduce((s, e) => s + (e.confidence ?? 0), 0) / confidenceSamples.length : 0;
	const classified = CLASS_IDS.map((id) => ({
		name: CLASS_META[id].label,
		normal: daily.filter((e) => e.label === id && (e.direction ?? "normal") === "normal").length,
		opposite: daily.filter((e) => e.label === id && e.direction === "opposite").length
	}));
	const hourly = Array.from({ length: 24 }, (_, hour) => {
		const row = { hour: `${String(hour).padStart(2, "0")}-${String((hour + 1) % 24).padStart(2, "0")}` };
		CLASS_IDS.forEach((id) => {
			row[id] = daily.filter((e) => e.label === id && new Date(e.at).getHours() === hour).length;
		});
		return row;
	});
	const total = Object.values(totals).reduce((sum, value) => sum + value, 0);
	const latest = events[0]?.at ? new Date(events[0].at).toLocaleTimeString("id-ID", {
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit"
	}) : "Belum ada data";
	const donut = CLASS_IDS.map((id) => ({
		name: CLASS_META[id].label,
		value: totals[id],
		color: COLORS[id]
	})).filter((x) => x.value > 0);
	const tooltipStyle = {
		background: "#0a1b21",
		border: "1px solid #1c3b45",
		borderRadius: 10,
		fontSize: 12
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "traffic-analytics",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "analytics-head",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow",
						children: "DATA OTOMATIS"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Statistik lalu lintas" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Setiap objek bergerak dihitung satu kali berdasarkan ID tracking." })
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "updated",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "PEMBARUAN TERAKHIR" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: latest })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "analytics-summary",
				"aria-label": "Ringkasan analitik lalu lintas",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "ARAH MASUK" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: summary.incomingTotal })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "ARAH KELUAR" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: summary.outgoingTotal })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "PEJALAN KAKI" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: summary.pedestrians })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "KECEPATAN RATA-RATA" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: summary.averageSpeedKmh ? `${Math.round(summary.averageSpeedKmh)} km/j` : "—" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "ESTIMASI ERROR" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: avgConfidence ? `${Math.round((1 - avgConfidence) * 100)}%` : "—" })] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "print-report",
				onClick: () => window.print(),
				children: "CETAK GRAFIK & RINCIAN"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "analytics-top",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "chart-panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "chart-title",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Klasifikasi arus hari ini" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Normal dan berlawanan arah" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "legend",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "normal" }),
								"Masuk ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "opposite" }),
								"Keluar"
							]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: 260,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
							data: classified,
							margin: {
								top: 14,
								right: 8,
								left: -22,
								bottom: 12
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									stroke: "#17313a",
									vertical: false
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "name",
									tick: {
										fill: "#78949d",
										fontSize: 10
									},
									axisLine: false,
									tickLine: false
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									allowDecimals: false,
									tick: {
										fill: "#607d87",
										fontSize: 10
									},
									axisLine: false,
									tickLine: false
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: tooltipStyle }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "normal",
									name: "Masuk",
									fill: "#17cdb3",
									radius: [
										4,
										4,
										0,
										0
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "opposite",
									name: "Keluar",
									fill: "#38a7ff",
									radius: [
										4,
										4,
										0,
										0
									]
								})
							]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "total-panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Jumlah total" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Semua kamera" })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "donut-wrap",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
								width: "100%",
								height: 210,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
									data: donut.length ? donut : [{
										name: "Kosong",
										value: 1,
										color: "#172b31"
									}],
									dataKey: "value",
									nameKey: "name",
									innerRadius: 66,
									outerRadius: 88,
									paddingAngle: 2,
									stroke: "none",
									children: (donut.length ? donut : [{ color: "#172b31" }]).map((entry, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: entry.color }, index))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: tooltipStyle })] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: total })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "total-caption",
							children: "kendaraan/orang terhitung"
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flow-kpis",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flow-group",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Masuk" }), classified.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "round-kpi",
						style: { "--ring": COLORS[CLASS_IDS[i]] },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.normal }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: item.name })]
					}, `n-${item.name}`))]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flow-group opposite",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Keluar" }), classified.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "round-kpi",
						style: { "--ring": COLORS[CLASS_IDS[i]] },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.opposite }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: item.name })]
					}, `o-${item.name}`))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "chart-panel hourly",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "chart-title",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Volume lalu lintas per jam" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [daily.length, " objek tercatat hari ini"] })] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
					width: "100%",
					height: 330,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
						data: hourly,
						margin: {
							top: 16,
							right: 8,
							left: -16,
							bottom: 8
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
								stroke: "#17313a",
								vertical: false
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
								dataKey: "hour",
								interval: 1,
								tick: {
									fill: "#68848e",
									fontSize: 9
								},
								axisLine: false,
								tickLine: false
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
								allowDecimals: false,
								tick: {
									fill: "#607d87",
									fontSize: 10
								},
								axisLine: false,
								tickLine: false
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { contentStyle: tooltipStyle }),
							CLASS_IDS.map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
								dataKey: id,
								name: CLASS_META[id].label,
								stackId: "volume",
								fill: COLORS[id]
							}, id))
						]
					})
				})]
			})
		]
	});
}
function paintBoxes(ctx, dets, sceneMode) {
	ctx.save();
	for (const d of dets) {
		const overspeed = d.label !== "orang" && (d.speedKmh ?? 0) > 60;
		const color = overspeed || d.behavior === "DIAM LAMA" || d.behavior === "INDIKASI TERJATUH" ? "#ff526d" : COLORS[d.label];
		const pulse = .88 + Math.sin(performance.now() / 190 + d.id) * .12;
		ctx.globalAlpha = .16;
		ctx.fillStyle = color;
		ctx.fillRect(d.x, d.y, d.w, d.h);
		ctx.globalAlpha = .34;
		ctx.strokeStyle = color;
		ctx.lineWidth = 1;
		ctx.strokeRect(d.x + .5, d.y + .5, Math.max(1, d.w - 1), Math.max(1, d.h - 1));
		ctx.globalAlpha = pulse * .82;
		ctx.strokeStyle = color;
		ctx.lineWidth = 1.35;
		ctx.lineCap = "round";
		ctx.shadowColor = color;
		ctx.shadowBlur = 5;
		ctx.beginPath();
		ctx.roundRect(d.x + 1, d.y + 1, Math.max(1, d.w - 2), Math.max(1, d.h - 2), Math.min(8, Math.max(2, Math.min(d.w, d.h) * .12)));
		ctx.setLineDash([9, 6]);
		ctx.lineDashOffset = -(performance.now() / 45 + d.id * 3);
		ctx.stroke();
		ctx.setLineDash([]);
		ctx.shadowBlur = 0;
		const scanY = d.y + (performance.now() / 6 + d.id * 19) % Math.max(1, d.h);
		ctx.globalAlpha = .72;
		ctx.fillStyle = color;
		ctx.fillRect(d.x, scanY, d.w, 2);
		ctx.globalAlpha = .95;
		ctx.lineWidth = 2;
		ctx.strokeStyle = color;
		ctx.beginPath();
		ctx.arc(d.cx, d.cy, 5.5, 0, Math.PI * 2);
		ctx.moveTo(d.cx - 12, d.cy);
		ctx.lineTo(d.cx + 12, d.cy);
		ctx.moveTo(d.cx, d.cy - 12);
		ctx.lineTo(d.cx, d.cy + 12);
		ctx.stroke();
		ctx.globalAlpha = .82;
		ctx.fillStyle = color;
		ctx.beginPath();
		ctx.arc(d.cx, d.cy, 2.5, 0, Math.PI * 2);
		ctx.fill();
		if (d.vx !== void 0 && d.vy !== void 0) {
			const mag = Math.hypot(d.vx, d.vy) || 1;
			const trail = Math.min(46, Math.max(16, mag * .16));
			const tx = d.cx + d.vx / mag * trail, ty = d.cy + d.vy / mag * trail;
			ctx.globalAlpha = .85;
			ctx.lineWidth = 2;
			ctx.setLineDash([5, 3]);
			ctx.beginPath();
			ctx.moveTo(d.cx, d.cy);
			ctx.lineTo(tx, ty);
			ctx.stroke();
			ctx.setLineDash([]);
			ctx.beginPath();
			ctx.arc(tx, ty, 3, 0, Math.PI * 2);
			ctx.fill();
		}
		if (d.label !== "orang" && d.speedKmh !== void 0) {
			const speed = `${overspeed ? "⚠ " : ""}${Math.round(d.speedKmh)} KM/J`;
			ctx.font = "800 10px ui-monospace,monospace";
			const tw = ctx.measureText(speed).width + 12;
			const tx = Math.max(2, Math.min(ctx.canvas.width - tw - 2, d.x));
			const ty = Math.max(18, d.y - 5);
			ctx.globalAlpha = .9;
			ctx.fillStyle = "#031013";
			ctx.fillRect(tx, ty - 16, tw, 16);
			ctx.globalAlpha = 1;
			ctx.fillStyle = color;
			ctx.fillText(speed, tx + 6, ty - 5);
		}
		const dwell = Math.max(0, Math.floor(d.dwellSeconds ?? 0));
		const dwellText = `${String(Math.floor(dwell / 60)).padStart(2, "0")}:${String(dwell % 60).padStart(2, "0")}`;
		const idText = sceneMode !== "traffic" && d.label === "orang" ? `PSN-${String(d.id).padStart(3, "0")}  ${d.behavior ?? "MEMANTAU"}  ${dwellText}` : `ID-${String(d.id).padStart(3, "0")}${d.counted ? "  ✓ TEREKAM" : "  MEMANTAU"}`;
		ctx.font = "900 11px ui-monospace,monospace";
		const idW = ctx.measureText(idText).width + 14;
		const idX = Math.max(2, Math.min(ctx.canvas.width - idW - 2, d.x));
		const idY = Math.max(20, d.y - 24);
		ctx.globalAlpha = .94;
		ctx.fillStyle = "#031013";
		ctx.fillRect(idX, idY - 18, idW, 18);
		ctx.globalAlpha = 1;
		ctx.fillStyle = color;
		ctx.fillText(idText, idX + 7, idY - 5);
	}
	ctx.restore();
}
function paintStationaryFace(ctx, video, items, w, h) {
	const person = items.find((d) => d.label === "orang" && d.behavior === "DIAM LAMA");
	if (!person || !video.videoWidth || !video.videoHeight) return;
	const size = Math.max(70, Math.min(104, w * .115)), panelW = size + 104, x = w - panelW - 14, y = 58;
	const display = containRect(w, h, video.videoWidth, video.videoHeight);
	const sx = Math.max(0, (person.x - display.x) / display.width * video.videoWidth), sy = Math.max(0, (person.y - display.y) / display.height * video.videoHeight);
	const sw = Math.min(video.videoWidth - sx, person.w / display.width * video.videoWidth), sh = Math.min(video.videoHeight - sy, person.h * .42 / display.height * video.videoHeight);
	ctx.save();
	ctx.globalAlpha = .94;
	ctx.fillStyle = "#041015";
	ctx.strokeStyle = "#ff526d";
	ctx.lineWidth = 2;
	ctx.fillRect(x, y, panelW, size);
	ctx.strokeRect(x, y, panelW, size);
	ctx.beginPath();
	ctx.rect(x, y, size, size);
	ctx.clip();
	ctx.drawImage(video, sx, sy, sw, sh, x, y, size, size);
	ctx.restore();
	ctx.save();
	ctx.fillStyle = "#ff526d";
	ctx.font = "800 10px ui-monospace,monospace";
	ctx.fillText("AKTIVITAS DIAM", x + size + 10, 82);
	ctx.fillStyle = "#b7cbd0";
	ctx.font = "700 9px ui-monospace,monospace";
	ctx.fillText("WAJAH TERPANTAU", x + size + 10, 101);
	ctx.fillStyle = "#ff526d";
	ctx.fillRect(x + size + 10, 113, 42, 2);
	ctx.restore();
}
function CameraStage({ camera, onStatus, compact = false }) {
	const raw = useVision((s) => s.settings[String(camera.id)]);
	const settings = {
		...defaultSettings(),
		...raw ?? {},
		confidence: Math.max(.3, raw?.confidence ?? defaultSettings().confidence)
	};
	const updateSettings = useVision((s) => s.updateSettings);
	const bumpCount = useVision((s) => s.bumpCount);
	const cameraCounts = useVision((s) => s.counts[String(camera.id)]);
	const counts = {
		...emptyCounts(),
		...cameraCounts ?? {}
	};
	const stageRef = (0, import_react.useRef)(null);
	const videoRef = (0, import_react.useRef)(null);
	const simRef = (0, import_react.useRef)(null);
	const overlayRef = (0, import_react.useRef)(null);
	const pipeline = (0, import_react.useRef)(new VisionPipeline(compact ? 5 : 10));
	const videoFps = (0, import_react.useRef)(new FpsMeter());
	const simEngine = (0, import_react.useRef)(new TrafficSim());
	const detections = (0, import_react.useRef)([]);
	const config = (0, import_react.useRef)(settings);
	const lastTick = (0, import_react.useRef)(0);
	const inferenceCanvas = (0, import_react.useRef)(null);
	const analysisWidth = (0, import_react.useRef)(compact ? 320 : 384);
	const statusCallback = (0, import_react.useRef)(onStatus);
	const [line, setLine] = (0, import_react.useState)({
		x1: settings.lineX1,
		y1: settings.lineY1,
		xm: settings.lineXM,
		ym: settings.lineYM,
		x2: settings.lineX2,
		y2: settings.lineY2
	});
	const lineLive = (0, import_react.useRef)(line);
	lineLive.current = line;
	const [stageSize, setStageSize] = (0, import_react.useState)({
		width: 0,
		height: 0
	});
	const drag = (0, import_react.useRef)(null);
	const [modelReady, setModelReady] = (0, import_react.useState)(false);
	const [modelFailed, setModelFailed] = (0, import_react.useState)(false);
	config.current = settings;
	statusCallback.current = onStatus;
	const [isFullscreen, setIsFullscreen] = (0, import_react.useState)(false);
	const [digitalZoom, setDigitalZoom] = (0, import_react.useState)(1);
	const [digitalPan, setDigitalPan] = (0, import_react.useState)({
		x: 0,
		y: 0
	});
	const zoomValue = (0, import_react.useRef)(1);
	const panValue = (0, import_react.useRef)({
		x: 0,
		y: 0
	});
	const panDrag = (0, import_react.useRef)(null);
	const pinchDrag = (0, import_react.useRef)(null);
	const audioContext = (0, import_react.useRef)(null);
	const lastAlarm = (0, import_react.useRef)(0);
	const trafficLevel = (0, import_react.useRef)("lancar");
	const [network, setNetwork] = (0, import_react.useState)({
		online: true,
		downlink: null,
		rtt: null
	});
	const [streamHealth, setStreamHealth] = (0, import_react.useState)({
		phase: "boot",
		code: "connecting",
		detail: "Menghubungkan stream",
		viaProxy: false,
		reconnects: 0,
		segmentLatencyMs: null
	});
	const [telemetry, setTelemetry] = (0, import_react.useState)({
		targetFps: compact ? 5 : 10,
		aiFps: 0,
		latencyMs: 0,
		busy: false,
		skipped: 0,
		videoFps: 0,
		trackCount: 0
	});
	const [densityHistory, setDensityHistory] = (0, import_react.useState)([
		0,
		0,
		0,
		0
	]);
	const [densityLevel, setDensityLevel] = (0, import_react.useState)("lancar");
	(0, import_react.useEffect)(() => {
		lastTick.current = performance.now();
		let cancelled = false;
		let timer = 0;
		const boot = (attempt = 0) => void getDetector().then((ready) => {
			if (cancelled) return;
			setModelReady(ready);
			setModelFailed(!ready);
			if (!ready && attempt < 6) timer = window.setTimeout(() => void retryDetector().then((next) => {
				if (!cancelled) {
					setModelReady(next);
					setModelFailed(!next);
					if (!next) boot(attempt + 1);
				}
			}), 2500);
		});
		boot();
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		pipeline.current.reset();
		detections.current = [];
		setDensityHistory([
			0,
			0,
			0,
			0
		]);
	}, [
		camera.id,
		settings.aiEnabled,
		settings.useCountingLine,
		settings.sceneMode
	]);
	(0, import_react.useEffect)(() => {
		zoomValue.current = 1;
		panValue.current = {
			x: 0,
			y: 0
		};
		setDigitalZoom(1);
		setDigitalPan({
			x: 0,
			y: 0
		});
	}, [camera.id]);
	(0, import_react.useEffect)(() => {
		const sync = () => setIsFullscreen(document.fullscreenElement === stageRef.current);
		document.addEventListener("fullscreenchange", sync);
		return () => document.removeEventListener("fullscreenchange", sync);
	}, []);
	(0, import_react.useEffect)(() => {
		const unlock = () => {
			const AudioCtor = window.AudioContext || window.webkitAudioContext;
			if (AudioCtor && !audioContext.current) audioContext.current = new AudioCtor();
			audioContext.current?.resume();
		};
		document.addEventListener("pointerdown", unlock, { once: true });
		return () => document.removeEventListener("pointerdown", unlock);
	}, []);
	(0, import_react.useEffect)(() => {
		const timer = window.setInterval(() => monitorAlerts(detections.current, performance.now()), 250);
		return () => window.clearInterval(timer);
	}, []);
	(0, import_react.useEffect)(() => {
		const stage = stageRef.current;
		if (!stage) return;
		const observer = new ResizeObserver(([entry]) => setStageSize({
			width: entry.contentRect.width,
			height: entry.contentRect.height
		}));
		observer.observe(stage);
		return () => observer.disconnect();
	}, []);
	function monitorAlerts(items, now) {
		const vehicles = items.filter((d) => d.label !== "orang");
		const slow = vehicles.filter((d) => (d.motion ?? 1) < .22).length;
		trafficLevel.current = vehicles.length >= 9 && slow / Math.max(1, vehicles.length) >= .55 ? "padat" : vehicles.length >= 6 ? "ramai" : "lancar";
		const danger = items.some((d) => d.behavior === "DIAM LAMA" || d.behavior === "INDIKASI TERJATUH");
		const interval = danger ? 650 : trafficLevel.current === "padat" ? 480 : trafficLevel.current === "ramai" ? 1200 : Infinity;
		if (now - lastAlarm.current < interval) return;
		const ac = audioContext.current;
		if (!ac || ac.state !== "running") return;
		lastAlarm.current = now;
		const osc = ac.createOscillator(), gain = ac.createGain();
		osc.type = "square";
		osc.frequency.value = danger ? 920 : trafficLevel.current === "padat" ? 760 : 610;
		gain.gain.setValueAtTime(1e-4, ac.currentTime);
		gain.gain.exponentialRampToValueAtTime(danger ? .075 : trafficLevel.current === "padat" ? .055 : .03, ac.currentTime + .012);
		gain.gain.exponentialRampToValueAtTime(1e-4, ac.currentTime + .11);
		osc.connect(gain).connect(ac.destination);
		osc.start();
		osc.stop(ac.currentTime + .12);
	}
	(0, import_react.useEffect)(() => {
		const connection = navigator.connection;
		const read = () => setNetwork({
			online: navigator.onLine,
			downlink: typeof connection?.downlink === "number" ? connection.downlink : null,
			rtt: typeof connection?.rtt === "number" ? connection.rtt : null
		});
		read();
		window.addEventListener("online", read);
		window.addEventListener("offline", read);
		connection?.addEventListener("change", read);
		return () => {
			window.removeEventListener("online", read);
			window.removeEventListener("offline", read);
			connection?.removeEventListener("change", read);
		};
	}, []);
	(0, import_react.useEffect)(() => {
		const video = videoRef.current;
		if (!video) return;
		pipeline.current.reset();
		videoFps.current.reset();
		detections.current = [];
		return connectVideoPlayer(video, camera, { onHealth: (health) => {
			setStreamHealth(health);
			const status = health.phase === "live" ? "live" : health.phase === "error" ? "error" : "boot";
			statusCallback.current(status, health.detail);
		} });
	}, [
		camera.id,
		camera.kind,
		camera.streamUrl
	]);
	(0, import_react.useEffect)(() => {
		const video = videoRef.current;
		if (!video || camera.kind === "sim" || !video.requestVideoFrameCallback) return;
		let request = 0;
		const frame = (now) => {
			videoFps.current.tick(now);
			request = video.requestVideoFrameCallback(frame);
		};
		request = video.requestVideoFrameCallback(frame);
		return () => video.cancelVideoFrameCallback?.(request);
	}, [camera.id, camera.kind]);
	(0, import_react.useEffect)(() => {
		const timer = window.setInterval(() => {
			const activeTracks = config.current.aiEnabled ? detections.current.length : 0;
			setTelemetry({
				...pipeline.current.sampler.snapshot(),
				videoFps: videoFps.current.value(),
				trackCount: activeTracks
			});
			setDensityHistory((current) => [...current.slice(-23), activeTracks]);
			setDensityLevel(trafficLevel.current);
		}, 500);
		return () => window.clearInterval(timer);
	}, [camera.id]);
	(0, import_react.useEffect)(() => {
		let raf = 0;
		let running = true;
		const loop = (now) => {
			if (!running) return;
			const dt = Math.min(.25, (now - lastTick.current) / 1e3);
			lastTick.current = now;
			const cfg = config.current;
			const enabled = new Set(cfg.countClasses);
			const sim = simRef.current;
			const overlay = overlayRef.current;
			const video = videoRef.current;
			const stage = stageRef.current;
			const accept = (raw, width, height, acceptedAt) => {
				const result = pipeline.current.acceptDetections(raw, {
					width,
					height,
					enabled,
					useLine: cfg.useCountingLine,
					sceneMode: cfg.sceneMode,
					calibration: {
						meters: cfg.calibrationMeters,
						pixels: cfg.calibrationPixels
					},
					line: {
						x1: cfg.lineX1,
						y1: cfg.lineY1,
						xm: cfg.lineXM,
						ym: cfg.lineYM,
						x2: cfg.lineX2,
						y2: cfg.lineY2
					}
				}, acceptedAt);
				detections.current = result.tracks;
				for (const hit of result.hits) bumpCount(camera.id, hit.label, camera.name, hit.direction, {
					vehicleId: hit.id,
					speedKmh: hit.speedKmh,
					confidence: hit.score
				});
			};
			if (camera.kind === "sim" && sim) {
				const w = Math.max(1, Math.round(sim.clientWidth)), h = Math.max(1, Math.round(sim.clientHeight));
				if (sim.width !== w) sim.width = w;
				if (sim.height !== h) sim.height = h;
				videoFps.current.tick(now);
				simEngine.current.tick(dt);
				const ctx = sim.getContext("2d");
				if (ctx) {
					simEngine.current.draw(ctx, w, h);
					if (cfg.aiEnabled && pipeline.current.sampler.canStart(now) && pipeline.current.sampler.start(now)) {
						accept(simEngine.current.detections(w, h).filter((d) => enabled.has(d.label)), w, h, now);
						pipeline.current.sampler.finish(now);
					}
					if (cfg.aiEnabled) paintBoxes(ctx, pipeline.current.projected(now), cfg.sceneMode);
				}
			} else if (overlay && video && stage) {
				const w = Math.max(1, Math.round(video.clientWidth || stage.clientWidth)), h = Math.max(1, Math.round(video.clientHeight || stage.clientHeight));
				if (overlay.width !== w) overlay.width = w;
				if (overlay.height !== h) overlay.height = h;
				if (cfg.aiEnabled && modelReady && !document.hidden && pipeline.current.sampler.canStart(now) && video.readyState >= 2 && video.videoWidth && pipeline.current.sampler.start(now)) {
					const inferenceStarted = performance.now();
					const sample = inferenceCanvas.current ?? document.createElement("canvas");
					inferenceCanvas.current = sample;
					const lowPower = Boolean(navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
					const sampleWidth = compact || lowPower ? Math.min(320, analysisWidth.current) : analysisWidth.current;
					const sampleHeight = Math.max(128, Math.round(sampleWidth * video.videoHeight / video.videoWidth));
					if (sample.width !== sampleWidth) sample.width = sampleWidth;
					if (sample.height !== sampleHeight) sample.height = sampleHeight;
					sample.getContext("2d", { alpha: false })?.drawImage(video, 0, 0, sampleWidth, sampleHeight);
					detectFrame(sample, {
						confidence: cfg.confidence,
						enabled,
						viewProfile: cfg.viewProfile
					}).then((dets) => {
						if (!running || !config.current.aiEnabled) return;
						const display = containRect(w, h, video.videoWidth, video.videoHeight);
						const scaled = detectionsToDisplay(dets, sampleWidth, sampleHeight, display);
						accept(scaled, w, h, performance.now());
					}).catch(() => {}).finally(() => {
						const cost = performance.now() - inferenceStarted;
						if (cost > 700) analysisWidth.current = 320;
						else if (cost > 260) analysisWidth.current = 352;
						else if (cost < 90 && !lowPower) analysisWidth.current = 416;
						pipeline.current.sampler.finish(inferenceStarted);
					});
				}
				const ctx = overlay.getContext("2d");
				if (ctx) {
					ctx.clearRect(0, 0, w, h);
					if (cfg.aiEnabled) {
						detections.current = pipeline.current.projected(now);
						paintBoxes(ctx, detections.current, cfg.sceneMode);
						if (cfg.sceneMode !== "traffic") paintStationaryFace(ctx, video, detections.current, w, h);
					}
				}
			}
			raf = requestAnimationFrame(loop);
		};
		raf = requestAnimationFrame(loop);
		return () => {
			running = false;
			cancelAnimationFrame(raf);
		};
	}, [
		bumpCount,
		camera.id,
		camera.kind,
		camera.name,
		modelReady
	]);
	function beginDrag(mode, clientX, clientY) {
		drag.current = {
			mode,
			x: clientX,
			y: clientY,
			origin: line
		};
	}
	function moveLine(clientX, clientY) {
		const active = drag.current, rect = stageRef.current?.getBoundingClientRect();
		if (!active || !rect) return;
		const clamp = (v) => Math.max(2, Math.min(98, v));
		const sourceX = (clientX - rect.left - rect.width / 2 - panValue.current.x) / zoomValue.current + rect.width / 2, sourceY = (clientY - rect.top - rect.height / 2 - panValue.current.y) / zoomValue.current + rect.height / 2, px = clamp(sourceX / rect.width * 100), py = clamp(sourceY / rect.height * 100);
		let next = active.origin;
		if (active.mode === "start") next = {
			...active.origin,
			x1: px,
			y1: py
		};
		else if (active.mode === "middle") next = {
			...active.origin,
			xm: px,
			ym: py
		};
		else if (active.mode === "end") next = {
			...active.origin,
			x2: px,
			y2: py
		};
		else {
			const dx = (clientX - active.x) / (rect.width * zoomValue.current) * 100, dy = (clientY - active.y) / (rect.height * zoomValue.current) * 100;
			const minX = Math.min(active.origin.x1, active.origin.xm, active.origin.x2), maxX = Math.max(active.origin.x1, active.origin.xm, active.origin.x2), minY = Math.min(active.origin.y1, active.origin.ym, active.origin.y2), maxY = Math.max(active.origin.y1, active.origin.ym, active.origin.y2);
			const safeDx = Math.max(2 - minX, Math.min(98 - maxX, dx)), safeDy = Math.max(2 - minY, Math.min(98 - maxY, dy));
			next = {
				x1: active.origin.x1 + safeDx,
				y1: active.origin.y1 + safeDy,
				xm: active.origin.xm + safeDx,
				ym: active.origin.ym + safeDy,
				x2: active.origin.x2 + safeDx,
				y2: active.origin.y2 + safeDy
			};
		}
		lineLive.current = next;
		setLine(next);
	}
	function finishDrag() {
		const next = lineLive.current;
		drag.current = null;
		updateSettings(camera.id, {
			lineX1: next.x1,
			lineY1: next.y1,
			lineXM: next.xm,
			lineYM: next.ym,
			lineX2: next.x2,
			lineY2: next.y2,
			linePercent: (next.y1 + next.ym + next.y2) / 3
		});
	}
	const x1 = line.x1 * stageSize.width / 100, y1 = line.y1 * stageSize.height / 100, xm = line.xm * stageSize.width / 100, ym = line.ym * stageSize.height / 100, x2 = line.x2 * stageSize.width / 100, y2 = line.y2 * stageSize.height / 100;
	const segmentStyle = (ax, ay, bx, by) => ({
		left: ax,
		top: ay,
		width: Math.hypot(bx - ax, by - ay),
		transform: `rotate(${Math.atan2(by - ay, bx - ax) * 180 / Math.PI}deg)`
	});
	const dragProps = (mode) => ({
		onPointerDown: (e) => {
			e.stopPropagation();
			e.currentTarget.setPointerCapture(e.pointerId);
			beginDrag(mode, e.clientX, e.clientY);
		},
		onPointerMove: (e) => e.currentTarget.hasPointerCapture(e.pointerId) && moveLine(e.clientX, e.clientY),
		onPointerUp: (e) => {
			e.currentTarget.releasePointerCapture(e.pointerId);
			finishDrag();
		}
	});
	const netLevel = !network.online ? "offline" : network.downlink == null ? "unknown" : network.downlink >= 5 && (network.rtt ?? 0) <= 250 ? "good" : network.downlink >= 1.5 && (network.rtt ?? 0) <= 600 ? "fair" : "poor";
	const netLabel = {
		good: "Bagus",
		fair: "Cukup",
		poor: "Lemah",
		offline: "Offline",
		unknown: "Mengukur"
	}[netLevel];
	const toggleFullscreen = async () => {
		const stage = stageRef.current;
		if (!stage) return;
		if (isFullscreen) {
			if (document.fullscreenElement) await document.exitFullscreen();
			else setIsFullscreen(false);
			return;
		}
		try {
			if (stage.requestFullscreen) await stage.requestFullscreen();
			else if (stage.webkitRequestFullscreen) await stage.webkitRequestFullscreen();
			else setIsFullscreen(true);
		} catch {
			setIsFullscreen(true);
		}
	};
	const clampPan = (x, y, zoom = zoomValue.current) => {
		const stage = stageRef.current;
		if (!stage || zoom <= 1) return {
			x: 0,
			y: 0
		};
		const maxX = stage.clientWidth * (zoom - 1) / 2;
		const maxY = stage.clientHeight * (zoom - 1) / 2;
		return {
			x: Math.max(-maxX, Math.min(maxX, x)),
			y: Math.max(-maxY, Math.min(maxY, y))
		};
	};
	const changeZoom = (next) => {
		const zoom = Math.max(1, Math.min(4, Math.round(next * 4) / 4));
		zoomValue.current = zoom;
		setDigitalZoom(zoom);
		const pan = clampPan(panValue.current.x, panValue.current.y, zoom);
		panValue.current = pan;
		setDigitalPan(pan);
	};
	const resetZoom = () => {
		zoomValue.current = 1;
		panValue.current = {
			x: 0,
			y: 0
		};
		setDigitalZoom(1);
		setDigitalPan({
			x: 0,
			y: 0
		});
	};
	const mediaTransform = {
		transform: `translate(${digitalPan.x}px, ${digitalPan.y}px) scale(${digitalZoom})`,
		transformOrigin: "center center"
	};
	const countedTotal = CLASS_IDS.reduce((sum, id) => sum + (counts[id] ?? 0), 0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `camera-stage ${compact ? "compact-stage" : ""} ${digitalZoom > 1 ? "is-zoomed" : ""} ${isFullscreen ? "fullscreen-active" : ""}`,
		ref: stageRef,
		"data-zoom": digitalZoom,
		onWheel: (event) => {
			event.preventDefault();
			changeZoom(zoomValue.current + (event.deltaY < 0 ? .25 : -.25));
		},
		onPointerDown: (event) => {
			if (event.pointerType === "touch" || digitalZoom <= 1 || event.target.closest("button, .line-editor")) return;
			event.currentTarget.setPointerCapture(event.pointerId);
			panDrag.current = {
				x: event.clientX,
				y: event.clientY,
				originX: panValue.current.x,
				originY: panValue.current.y
			};
		},
		onPointerMove: (event) => {
			if (event.pointerType === "touch" || !panDrag.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
			const pan = clampPan(panDrag.current.originX + event.clientX - panDrag.current.x, panDrag.current.originY + event.clientY - panDrag.current.y);
			panValue.current = pan;
			setDigitalPan(pan);
		},
		onPointerUp: (event) => {
			if (event.pointerType === "touch") return;
			if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
			panDrag.current = null;
		},
		onTouchStart: (event) => {
			if (event.target.closest("button, .line-editor")) return;
			if (event.touches.length === 2) {
				const [a, b] = [event.touches[0], event.touches[1]];
				pinchDrag.current = {
					distance: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
					zoom: zoomValue.current
				};
				panDrag.current = null;
			} else if (event.touches.length === 1 && zoomValue.current > 1) {
				const touch = event.touches[0];
				panDrag.current = {
					x: touch.clientX,
					y: touch.clientY,
					originX: panValue.current.x,
					originY: panValue.current.y
				};
			}
		},
		onTouchMove: (event) => {
			if (event.touches.length === 2 && pinchDrag.current) {
				event.preventDefault();
				const [a, b] = [event.touches[0], event.touches[1]];
				const distance = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
				changeZoom(pinchDrag.current.zoom * (distance / Math.max(1, pinchDrag.current.distance)));
			} else if (event.touches.length === 1 && panDrag.current && zoomValue.current > 1) {
				event.preventDefault();
				const touch = event.touches[0];
				const pan = clampPan(panDrag.current.originX + touch.clientX - panDrag.current.x, panDrag.current.originY + touch.clientY - panDrag.current.y);
				panValue.current = pan;
				setDigitalPan(pan);
			}
		},
		onTouchEnd: () => {
			pinchDrag.current = null;
			panDrag.current = null;
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "vision-transform-layer",
				style: mediaTransform,
				"data-testid": "vision-transform-layer",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						ref: videoRef,
						className: camera.kind === "sim" ? "hidden" : "camera-media",
						muted: true,
						playsInline: true,
						autoPlay: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
						ref: simRef,
						className: camera.kind === "sim" ? "camera-media" : "hidden"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
						ref: overlayRef,
						className: camera.kind === "sim" ? "hidden" : "overlay"
					}),
					stageSize.width > 0 && settings.useCountingLine && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "line-editor",
						"data-testid": "counting-line",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "count-segment",
								style: segmentStyle(x1, y1, xm, ym),
								...dragProps("whole")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "count-segment",
								style: segmentStyle(xm, ym, x2, y2),
								...dragProps("whole")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "line-label",
								style: {
									left: xm,
									top: ym
								},
								children: "TEKUK GARIS"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "line-handle point",
								style: {
									left: x1,
									top: y1
								},
								"aria-label": "Geser ujung awal garis",
								...dragProps("start")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "line-handle point middle",
								style: {
									left: xm,
									top: ym
								},
								"aria-label": "Tekuk garis dari titik tengah",
								...dragProps("middle")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "line-handle point",
								style: {
									left: x2,
									top: y2
								},
								"aria-label": "Geser ujung akhir garis",
								...dragProps("end")
							})
						]
					})
				]
			}),
			!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "stage-count-hud",
				"data-testid": "screen-counts",
				"aria-label": "Hasil hitungan langsung",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "stage-count-total",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "HASIL HITUNGAN · LIVE" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: countedTotal }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: settings.useCountingLine ? "TRACK ID · GARIS" : "TRACK ID · OTOMATIS" })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "stage-count-items",
					children: CLASS_IDS.filter((id) => settings.countClasses.includes(id)).map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: { "--count-color": COLORS[id] },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: CLASS_META[id].short }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: counts[id] ?? 0 })
						]
					}, id))
				})]
			}),
			!compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveDensityGraph, {
				history: densityHistory,
				trackCount: telemetry.trackCount,
				enabled: settings.countClasses,
				level: densityLevel
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "fullscreen-btn",
				onClick: toggleFullscreen,
				"aria-label": isFullscreen ? "Keluar dari layar penuh" : "Tampilkan video layar penuh",
				children: [isFullscreen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minimize, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize, { size: 18 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: isFullscreen ? "KELUAR" : "FULLSCREEN" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "zoom-controls",
				"aria-label": "Kontrol zoom digital",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => changeZoom(digitalZoom - .25),
						disabled: digitalZoom <= 1,
						"aria-label": "Perkecil zoom digital",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomOut, { size: 17 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "zoom-value",
						onClick: resetZoom,
						"aria-label": "Reset zoom digital ke satu kali",
						children: [digitalZoom.toFixed(digitalZoom % 1 ? 2 : 0), "×"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => changeZoom(digitalZoom + .25),
						disabled: digitalZoom >= 4,
						"aria-label": "Perbesar zoom digital",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { size: 17 })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "stage-telemetry",
				"data-testid": "runtime-telemetry",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: `health ${streamHealth.phase}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), streamHealth.code.replaceAll("-", " ")]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["VIDEO ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [telemetry.videoFps.toFixed(0), " FPS"] })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["AI ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [settings.aiEnabled ? telemetry.aiFps.toFixed(1) : "OFF", settings.aiEnabled ? " FPS" : ""] })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["LAT ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: settings.aiEnabled && telemetry.latencyMs ? `${Math.round(telemetry.latencyMs)} ms` : "—" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["TRACKS ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: settings.aiEnabled ? telemetry.trackCount : 0 })] })
				]
			}),
			isFullscreen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "fullscreen-counts",
				children: CLASS_IDS.filter((id) => settings.countClasses.includes(id)).map((id) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: { "--count-color": COLORS[id] },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: CLASS_META[id].short }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: counts[id] ?? 0 })]
				}, id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "stage-badge",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 14 }), settings.aiEnabled ? modelReady || camera.kind === "sim" ? settings.sceneMode === "traffic" ? settings.useCountingLine ? "AI · LALU LINTAS · GARIS" : "AI · LALU LINTAS · AUTO ID" : settings.sceneMode === "public" ? "AI · RUANG PUBLIK" : "AI · INDOOR" : modelFailed ? "AI TIDAK TERSEDIA" : "MEMUAT AI" : "AI MATI"]
			})
		]
	}), !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `connection-meter ${streamHealth.phase === "error" ? "offline" : netLevel}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "signal-bars",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: ["STREAM HEALTH · ", streamHealth.code.replaceAll("-", " ")] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: streamHealth.phase === "live" ? netLabel : streamHealth.detail })] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
				network.downlink == null ? "Kecepatan belum tersedia" : `${network.downlink.toFixed(1)} Mbps`,
				network.rtt == null ? "" : ` · ${network.rtt} ms`,
				streamHealth.segmentLatencyMs == null ? "" : ` · segmen ${Math.round(streamHealth.segmentLatencyMs)} ms`
			] })
		]
	})] });
}
function AddCamera({ close }) {
	const addCamera = useVision((s) => s.addCamera);
	const [name, setName] = (0, import_react.useState)("");
	const [location, setLocation] = (0, import_react.useState)("");
	const [url, setUrl] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "modal-backdrop",
		onMouseDown: (e) => e.target === e.currentTarget && close(),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "modal",
			onSubmit: (e) => {
				e.preventDefault();
				const result = addCamera({
					name,
					location,
					streamUrl: url
				});
				if (!result.ok) setError(result.message);
				else close();
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "modal-close",
					type: "button",
					onClick: close,
					"aria-label": "Tutup",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "eyebrow",
					children: "SUMBER CCTV BARU"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Tambah kamera" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Nama kamera", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: name,
					onChange: (e) => setName(e.target.value),
					placeholder: "Contoh: Simpang Palima",
					autoFocus: true
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Lokasi", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: location,
					onChange: (e) => setLocation(e.target.value),
					placeholder: "Kota Serang"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Link stream HLS", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: url,
					onChange: (e) => setUrl(e.target.value),
					placeholder: "https://.../stream.m3u8"
				})] }),
				error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "form-error",
					children: error
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "primary wide",
					type: "submit",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 17 }), "Simpan kamera"]
				})
			]
		})
	});
}
var ACCURACY_SAMPLE = `Kelas,Hitungan_Manual,Hitungan_AI,Waktu,Cuaca,Kepadatan,Lokasi
MC,120,115,Siang,Cerah,Lancar,Ciceri 1
LV,45,44,Siang,Cerah,Lancar,Ciceri 1
HV,8,6,Siang,Cerah,Lancar,Ciceri 1
BUS,3,3,Siang,Cerah,Lancar,Ciceri 1
ORANG,20,18,Siang,Cerah,Ramai,Ciceri 1`;
function AccuracyEvaluation() {
	const [text, setText] = (0, import_react.useState)(ACCURACY_SAMPLE);
	const rows = (0, import_react.useMemo)(() => text.split(/\r?\n/).slice(1).map((line) => line.trim()).filter(Boolean).map((line) => {
		const p = line.split(/[;,]/).map((x) => x.trim());
		return {
			cls: (p[0] || "").toUpperCase(),
			manual: Number(p[1]) || 0,
			ai: Number(p[2]) || 0,
			time: p[3] || "—",
			weather: p[4] || "—",
			density: p[5] || "—",
			location: p[6] || "—"
		};
	}).filter((r) => r.cls), [text]);
	const metrics = (0, import_react.useMemo)(() => [
		"MC",
		"LV",
		"HV",
		"BUS",
		"BCY",
		"ORANG"
	].map((cls) => {
		const rs = rows.filter((r) => r.cls === cls || {
			MC: "MOTOR",
			LV: "MOBIL_PRIBADI",
			HV: "TRUK",
			BCY: "SEPEDA"
		}[cls] === r.cls);
		const manual = rs.reduce((s, r) => s + r.manual, 0), ai = rs.reduce((s, r) => s + r.ai, 0), tp = Math.min(manual, ai), fp = Math.max(0, ai - manual), fn = Math.max(0, manual - ai), precision = tp / (tp + fp || 1), recall = tp / (tp + fn || 1);
		return {
			cls,
			manual,
			ai,
			tp,
			fp,
			fn,
			precision,
			recall,
			f1: 2 * precision * recall / (precision + recall || 1),
			error: manual ? Math.abs(ai - manual) / manual * 100 : 0
		};
	}), [rows]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "accuracy-tool",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "accuracy-input",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Tempel CSV: Kelas, Hitungan_Manual, Hitungan_AI, Waktu, Cuaca, Kepadatan, Lokasi" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: text,
						onChange: (e) => setText(e.target.value),
						spellCheck: false
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "TP/FP/FN berbasis hitungan adalah estimasi. IoU/mAP memerlukan pasangan bounding box dan confidence." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "accuracy-table-wrap",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "accuracy-table",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Kelas" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Manual" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "AI" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "TP" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "FP" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "FN" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Precision" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Recall" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "F1" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Error" })
					] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: metrics.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: m.cls }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: m.manual }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: m.ai }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: m.tp }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: m.fp }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: m.fn }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [(m.precision * 100).toFixed(1), "%"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [(m.recall * 100).toFixed(1), "%"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [(m.f1 * 100).toFixed(1), "%"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [m.error.toFixed(1), "%"] })
					] }, m.cls)) })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "accuracy-facts",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Baris ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rows.length })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Total manual ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rows.reduce((s, r) => s + r.manual, 0) })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Total AI ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: rows.reduce((s, r) => s + r.ai, 0) })] })
				]
			})
		]
	});
}
function VisionApp() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccessGate, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisionShell, {}) });
}
function VisionShell() {
	const hydrate = useVision((s) => s.hydrate), cameras = useVision((s) => s.cameras), activeId = useVision((s) => s.activeCameraId), countsMap = useVision((s) => s.counts), events = useVision((s) => s.events), settingsMap = useVision((s) => s.settings);
	const setActive = useVision((s) => s.setActive), deleteCamera = useVision((s) => s.deleteCamera), updateSettings = useVision((s) => s.updateSettings), resetCounts = useVision((s) => s.resetCounts);
	const [view, setViewRaw] = (0, import_react.useState)("dashboard"), [addOpen, setAddOpen] = (0, import_react.useState)(false), [status, setStatus] = (0, import_react.useState)("idle"), [statusDetail, setStatusDetail] = (0, import_react.useState)(""), [reload, setReload] = (0, import_react.useState)(0), [accountOpen, setAccountOpen] = (0, import_react.useState)(false), [calibrationOpen, setCalibrationOpen] = (0, import_react.useState)(false), [accuracyOpen, setAccuracyOpen] = (0, import_react.useState)(false);
	const { user } = useAppAccess();
	const setView = (next) => {
		setViewRaw(next);
		writeWallUi({ view: next });
	};
	(0, import_react.useLayoutEffect)(() => {
		hydrate();
		setViewRaw(readWallUi().view);
	}, [hydrate]);
	const active = cameras.find((c) => c.id === activeId) ?? cameras[0];
	const wallPool = (0, import_react.useMemo)(() => cameras.filter((camera) => camera.kind === "hls"), [cameras]);
	const totals = (0, import_react.useMemo)(() => {
		const t = emptyCounts();
		for (const camera of cameras) {
			const c = countsMap[String(camera.id)];
			if (c) CLASS_IDS.forEach((id) => t[id] += c[id] ?? 0);
		}
		return t;
	}, [countsMap, cameras]);
	const activeCounts = {
		...emptyCounts(),
		...countsMap[String(active?.id)] ?? {}
	};
	const savedSettings = active ? settingsMap[String(active.id)] : void 0;
	const settings = {
		...defaultSettings(),
		...savedSettings ?? {},
		confidence: Math.max(.3, savedSettings?.confidence ?? defaultSettings().confidence)
	};
	const openCamera = (id) => {
		setActive(id);
		setStatus("boot");
		setView("camera");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: `app-shell ${view === "wall" ? "wall-mode" : ""}`,
		children: [
			view !== "wall" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "topbar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "brand",
						onClick: () => setView("dashboard"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "logo",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { size: 20 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "D'VISION" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "AI TRAFFIC COUNTER" })] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "top-state",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pulse" }), "Sistem siap"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "topbar-actions",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrialChip, {}),
							user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "secondary account-trigger",
								onClick: () => setAccountOpen(true),
								children: "Pengaturan akun"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/login",
								className: "secondary account-trigger account-login-link",
								children: "Masuk"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "secondary account-trigger",
								onClick: () => setAccuracyOpen(true),
								children: "Evaluasi akurasi"
							})
						]
					})
				]
			}),
			view === "dashboard" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardHome, {
				cameras,
				activeId,
				countsMap,
				totals,
				events,
				onOpen: openCamera,
				onWall: () => setView("wall"),
				onAdd: () => setAddOpen(true),
				onDelete: (id) => {
					const msg = deleteCamera(id);
					if (msg) alert(msg);
				}
			}) : view === "wall" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoWall, {
				cameras: wallPool,
				activeId,
				onFocusCamera: setActive,
				onOpenCamera: openCamera,
				onBack: () => setView("dashboard"),
				aiStage: (camera) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraStage, {
					camera,
					compact: true,
					onStatus: () => {}
				})
			}) : active && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "page camera-page",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "back",
						onClick: () => setView("dashboard"),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 17 }), "Dashboard"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "camera-title",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "eyebrow",
								children: "SATU KAMERA AKTIF"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: active.name }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: active.location })
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: `live-pill ${status}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), status === "live" ? "ONLINE" : status === "error" ? "GAGAL" : "MEMUAT"]
						})]
					}),
					status === "error" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "alert",
						children: [statusDetail, " Coba Simulasi Persimpangan untuk menguji AI."]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "workspace",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "camera-main",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CameraStage, {
									camera: active,
									onStatus: (s, d) => {
										setStatus(s);
										setStatusDetail(d ?? "");
									}
								}, `${active.id}-${reload}`),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "toolbar",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											onClick: () => setReload((x) => x + 1),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, { size: 16 }), "Muat ulang"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											className: settings.aiEnabled ? "selected" : "",
											onClick: () => updateSettings(active.id, { aiEnabled: !settings.aiEnabled }),
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { size: 16 }),
												"AI ",
												settings.aiEnabled ? "menyala" : "mati"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											onClick: () => setCalibrationOpen(true),
											children: "Kalibrasi kamera"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											className: "danger",
											onClick: () => confirm("Reset hitungan kamera ini?") && resetCounts(active.id),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { size: 16 }), "Reset"]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "active-counts",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "section-head",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Hitungan kumulatif" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Kamera ", active.name] })] })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountCards, { counts: activeCounts })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrafficAnalytics, {
									events: events.filter((event) => event.cameraId === active.id),
									totals: activeCounts
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "panel scene-panel",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Konteks kamera" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Sesuaikan pembacaan AI dengan lokasi kamera." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "scene-options",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												className: settings.sceneMode === "traffic" ? "active" : "",
												onClick: () => updateSettings(active.id, {
													sceneMode: "traffic",
													countClasses: [...CLASS_IDS]
												}),
												children: ["Lalu lintas", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Kendaraan + kecepatan" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												className: settings.sceneMode === "public" ? "active" : "",
												onClick: () => updateSettings(active.id, {
													sceneMode: "public",
													useCountingLine: false,
													countClasses: ["orang"]
												}),
												children: ["Ruang publik", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Taman, halte, trotoar" })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												className: settings.sceneMode === "indoor" ? "active" : "",
												onClick: () => updateSettings(active.id, {
													sceneMode: "indoor",
													useCountingLine: false,
													countClasses: ["orang"]
												}),
												children: ["Indoor", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Lobi, ruang tunggu, mal" })]
											})
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "panel mode-panel",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Mode penghitungan" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Mode ID otomatis aktif sebagai pilihan utama." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mode-options",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											className: !settings.useCountingLine ? "active" : "",
											onClick: () => updateSettings(active.id, { useCountingLine: false }),
											children: ["ID otomatis", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "1 ID dihitung 1 kali" })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											className: settings.useCountingLine ? "active" : "",
											onClick: () => updateSettings(active.id, { useCountingLine: true }),
											children: ["Pakai garis", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Mode manual opsional" })]
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "panel",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Objek yang dihitung" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Matikan kategori yang tidak diperlukan." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "class-list",
										children: CLASS_IDS.map((id) => {
											const on = settings.countClasses.includes(id);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												className: on ? "on" : "",
												onClick: () => updateSettings(active.id, { countClasses: on ? settings.countClasses.filter((x) => x !== id) : [...settings.countClasses, id] }),
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { background: on ? COLORS[id] : "#304452" } }),
													CLASS_META[id].label,
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: on ? "✓" : "" })
												]
											}, id);
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "panel",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "range-head",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Ambang keyakinan" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [Math.round(settings.confidence * 100), "%"] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: "30",
										max: "90",
										value: settings.confidence * 100,
										onChange: (e) => updateSettings(active.id, { confidence: Number(e.target.value) / 100 })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Minimal 30% agar kotak palsu tidak memenuhi layar." })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "panel calibration-panel",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "range-head",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Kalibrasi kamera" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "PER KAMERA" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "AI membaca bentuk objek. Pilih sudut kamera agar ambang motor/orang disesuaikan." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "calibration-field",
										children: ["Profil sudut pandang", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
											value: settings.viewProfile,
											onChange: (e) => updateSettings(active.id, { viewProfile: e.target.value }),
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "mixed",
													children: "Campuran"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "front",
													children: "Dari depan"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "rear",
													children: "Dari belakang"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "side",
													children: "Dari samping"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "top",
													children: "Dari atas"
												})
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "calibration-field",
										children: ["Jarak nyata (meter)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: "1",
											max: "100",
											step: "0.5",
											value: settings.calibrationMeters,
											onChange: (e) => updateSettings(active.id, { calibrationMeters: Number(e.target.value) || 1 })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "calibration-field",
										children: ["Panjang referensi di video (pixel)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "number",
											min: "20",
											max: "3000",
											step: "5",
											value: settings.calibrationPixels,
											onChange: (e) => updateSettings(active.id, { calibrationPixels: Number(e.target.value) || 20 })
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
										className: "calibration-note",
										children: "Meter/pixel hanya memengaruhi estimasi kecepatan, bukan jenis objek."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										className: "secondary wide",
										onClick: () => updateSettings(active.id, {
											calibrationMeters: 10,
											calibrationPixels: 250
										}),
										children: "Reset kalibrasi kamera"
									})
								]
							})
						] })]
					})
				]
			}),
			view !== "wall" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", { children: "D'VISION · Pemantauan cerdas lalu lintas" }),
			addOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddCamera, { close: () => setAddOpen(false) }),
			calibrationOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal-backdrop",
				onMouseDown: (e) => e.target === e.currentTarget && setCalibrationOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "modal calibration-modal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "modal-close",
							onClick: () => setCalibrationOpen(false),
							"aria-label": "Tutup kalibrasi",
							children: "×"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "eyebrow",
							children: [
								"KAMERA ",
								active.id,
								" · KALIBRASI"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Profil sudut kamera" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "AI mengenali bentuk objek. Profil ini menyesuaikan pembacaan untuk sudut berbeda." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Profil sudut pandang", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
							value: settings.viewProfile,
							onChange: (e) => updateSettings(active.id, { viewProfile: e.target.value }),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "mixed",
									children: "Campuran"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "front",
									children: "Dari depan"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "rear",
									children: "Dari belakang"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "side",
									children: "Dari samping"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: "top",
									children: "Dari atas"
								})
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Jarak nyata untuk kecepatan (meter)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: "1",
							max: "100",
							step: "0.5",
							value: settings.calibrationMeters,
							onChange: (e) => updateSettings(active.id, { calibrationMeters: Number(e.target.value) || 1 })
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Panjang referensi di video (pixel)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: "20",
							max: "3000",
							step: "5",
							value: settings.calibrationPixels,
							onChange: (e) => updateSettings(active.id, { calibrationPixels: Number(e.target.value) || 20 })
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Meter/pixel hanya memengaruhi estimasi kecepatan." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "modal-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "secondary",
								onClick: () => updateSettings(active.id, {
									viewProfile: "mixed",
									calibrationMeters: 10,
									calibrationPixels: 250
								}),
								children: "Reset"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								className: "primary",
								onClick: () => setCalibrationOpen(false),
								children: "Selesai"
							})]
						})
					]
				})
			}),
			accuracyOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal-backdrop",
				onMouseDown: (e) => e.target === e.currentTarget && setAccuracyOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "modal accuracy-modal",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "modal-close",
							onClick: () => setAccuracyOpen(false),
							"aria-label": "Tutup evaluasi",
							children: "×"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eyebrow",
							children: "D’VISION · EVALUASI"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Evaluasi akurasi AI" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Bandingkan sampling manual dengan hasil AI per kelas dan kondisi kamera." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccuracyEvaluation, {})
					]
				})
			}),
			accountOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "modal-backdrop",
				onMouseDown: (e) => e.target === e.currentTarget && setAccountOpen(false),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "account-modal",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "modal-close",
						onClick: () => setAccountOpen(false),
						"aria-label": "Tutup akun",
						children: "×"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccountPanel, {})]
				})
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisionApp, {});
}
//#endregion
export { Home as component };
