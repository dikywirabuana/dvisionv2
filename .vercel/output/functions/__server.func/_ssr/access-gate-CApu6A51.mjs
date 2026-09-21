import { o as __toESM } from "../_runtime.mjs";
import { B as require_react, _ as Link, b as require_jsx_runtime, v as Navigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as getServerFnById, i as TSS_SERVER_FUNCTION, r as createServerFn } from "./ssr.mjs";
import { a as formatCountdown, c as ownerWhatsAppHref, i as authMiddleware, l as trialRemainingMs, n as OWNER_WHATSAPP, o as hasAppAccess, r as TRIAL_MS, s as isOwnerEmail, t as OWNER_EMAIL } from "./access-B3xN1fNj.mjs";
import { i as signOut, r as signIn, t as authClient } from "./client-B40BzJxt.mjs";
import { a as hasGateSessionMarker, t as GROK_PROVIDERS } from "./server-fx2gE0dm.mjs";
import { S as Clock3, i as Video, l as ShieldCheck } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/access-gate-CApu6A51.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* Current user + loading state. Same behavior in live preview and when deployed:
*   - Auth enabled -> the real signed-in user; `user` is `null` while
*                            the session resolves (`isPending: true`) and when
*                            signed out (`isPending: false`). Session comes from
*                            Better Auth `useSession()` → `/api/auth/get-session`
*                            (cookie when deployed; bearer in live preview).
*   - Auth disabled (`VITE_AUTH_ENABLED=false`) -> `DEV_USER`, never pending.
*
* Protect a route by waiting out `isPending` before acting on `user` —
* redirecting on `user: null` alone bounces signed-in visitors to sign-in on
* every hard reload:
*
*   import { RedirectToSignIn } from "@/lib/auth/gates";
*   const { user, isPending } = useCurrentUserState();
*   if (isPending) return null;              // still resolving — don't redirect yet
*   if (!user) return <RedirectToSignIn />;  // definitely signed out
*
* `authEnabled` is a module-level constant fixed at load, so the guarded hook
* call keeps a stable hook order across every render of a given component.
*/
function useCurrentUserState() {
	const { data, isPending } = authClient.useSession();
	const user = data?.user;
	return {
		user: user ? {
			id: user.id,
			displayName: user.name ?? null,
			primaryEmail: user.email ?? null,
			profileImageUrl: user.image ?? null,
			isDevFallback: false
		} : null,
		isPending
	};
}
/**
* Convenience view of `useCurrentUserState().user` for display (e.g.
* `user?.displayName ?? "Guest"`). NOTE: `null` means *loading OR signed out* —
* for redirects/guards use `useCurrentUserState()` and check `isPending`.
*/
function useCurrentUser() {
	return useCurrentUserState().user;
}
var subscribeToNothing = () => () => {};
var noGateSessionOnServer = () => false;
/**
* Minimal signed-in identity chip + sign-out. Restyle freely (see the
* `design-ui` skill). Sign-out is only shown when auth is enabled (the
* disabled-auth dev user has nothing to sign out of) and the session is not
* gate-materialized — behind the gate the next request signs the viewer
* straight back in, so a sign-out control there is a broken loop.
*/
function UserButton() {
	const user = useCurrentUser();
	const [signingOut, setSigningOut] = (0, import_react.useState)(false);
	const gateSession = (0, import_react.useSyncExternalStore)(subscribeToNothing, hasGateSessionMarker, noGateSessionOnServer);
	if (!user) return null;
	const label = user.displayName ?? user.primaryEmail ?? "Account";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2",
		children: [
			user.profileImageUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: user.profileImageUrl,
				alt: "",
				className: "h-8 w-8 rounded-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "grid h-8 w-8 place-items-center rounded-full bg-black/10 text-sm font-medium dark:bg-white/20",
				children: label.charAt(0).toUpperCase()
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-sm font-medium",
				children: label
			}),
			!gateSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				disabled: signingOut,
				onClick: () => {
					setSigningOut(true);
					signOut().catch(() => setSigningOut(false));
				},
				className: "cursor-pointer text-sm underline-offset-4 opacity-70 hover:underline disabled:cursor-wait disabled:no-underline",
				children: signingOut ? "Signing out…" : "Sign out"
			})
		]
	});
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var ensureAccount = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(createSsrRpc("2dbbc52620c596af23f82a6903bf79b7d8445e666aabff096a08b0cdbf6601ae"));
var listAccounts = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(createSsrRpc("920434c85ca66baf234077bd22ffbb93d5f318dc063823279604ebe5ea77e15a"));
var setAccountStatus = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => input).handler(createSsrRpc("b069a6190de325f4192dee76c68e99c9bf38b249b9a29f69ec5f6e2020619d0b"));
function useTrialRemaining() {
	const [left, setLeft] = (0, import_react.useState)(TRIAL_MS);
	(0, import_react.useEffect)(() => {
		const tick = () => setLeft(trialRemainingMs());
		tick();
		const id = window.setInterval(tick, 1e3);
		return () => window.clearInterval(id);
	}, []);
	return left;
}
function useAccountAccess(user, pollMs = 0) {
	const [access, setAccess] = (0, import_react.useState)(null);
	const [loadedId, setLoadedId] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!user) {
			setAccess(null);
			setLoadedId(null);
			return;
		}
		let cancelled = false;
		const load = () => void ensureAccount().then((row) => {
			if (cancelled) return;
			setAccess(row);
			setLoadedId(user.id);
		}).catch(() => {
			if (cancelled) return;
			setAccess(null);
			setLoadedId(user.id);
		});
		load();
		if (pollMs > 0) {
			const id = window.setInterval(load, pollMs);
			return () => {
				cancelled = true;
				window.clearInterval(id);
			};
		}
		return () => {
			cancelled = true;
		};
	}, [user?.id, pollMs]);
	return {
		access,
		loading: Boolean(user) && loadedId !== user?.id
	};
}
var AccessContext = (0, import_react.createContext)(null);
function useAppAccess() {
	const ctx = (0, import_react.useContext)(AccessContext);
	if (!ctx) throw new Error("useAppAccess must be used inside AccessGate");
	return ctx;
}
function AccessGate({ children }) {
	const { user, isPending } = useCurrentUserState();
	const trialLeft = useTrialRemaining();
	const { access, loading } = useAccountAccess(user);
	const allowed = hasAppAccess({
		trialLeft,
		access,
		email: user?.primaryEmail
	});
	const value = {
		user,
		access,
		trialLeft,
		loadingAccess: loading
	};
	if (trialLeft <= 0 && (isPending || Boolean(user) && loading)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccessSkeleton, {});
	if (!allowed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to: "/login" });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccessContext.Provider, {
		value,
		children
	});
}
function AccessSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "app-shell login-shell",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "auth-panel access-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "access-skeleton-bar" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "access-skeleton-bar short" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "access-skeleton-bar" })
			]
		})
	});
}
function BrandMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "access-brand",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "logo",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { size: 20 })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "D'VISION" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "AI TRAFFIC COUNTER" })] })]
	});
}
function WhatsAppIcon() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		width: "20",
		height: "20",
		viewBox: "0 0 24 24",
		fill: "currentColor",
		"aria-hidden": true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" })
	});
}
function WhatsAppApproval({ name, email, intent = "persetujuan" }) {
	const message = [
		`Halo, saya minta ${intent} akun D'Vision.`,
		name ? `Nama: ${name}` : null,
		email ? `Email: ${email}` : null
	].filter(Boolean).join("\n");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "wa-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: ["WhatsApp untuk ", intent] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "wa-number",
				"data-testid": "wa-number",
				children: OWNER_WHATSAPP
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Kirim identitas akun ke nomor ini. Pemilik akan mengaktifkan akses setelah memeriksa pendaftaran." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				className: "wa-cta",
				href: ownerWhatsAppHref(message),
				target: "_blank",
				rel: "noopener noreferrer",
				"data-testid": "wa-approval",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppIcon, {}),
					"Chat WhatsApp ",
					OWNER_WHATSAPP
				]
			})
		]
	});
}
function LoginScreen() {
	const { user, isPending } = useCurrentUserState();
	const trialLeft = useTrialRemaining();
	const { access, loading } = useAccountAccess(user, 8e3);
	const allowed = hasAppAccess({
		trialLeft,
		access,
		email: user?.primaryEmail
	});
	if (isPending || Boolean(user) && loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccessSkeleton, {});
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "app-shell login-shell",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoginCard, {})
	});
	if (allowed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigate, { to: "/" });
	if (access?.status === "rejected") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RejectedScreen, {
		name: user.displayName,
		email: user.primaryEmail
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WaitingScreen, {
		name: user.displayName,
		email: user.primaryEmail
	});
}
function LoginCard() {
	const [mode, setMode] = (0, import_react.useState)("signin");
	const [email, setEmail] = (0, import_react.useState)("");
	const [password, setPassword] = (0, import_react.useState)("");
	const [name, setName] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const google = GROK_PROVIDERS.find((p) => p.providerId === "grok-google");
	async function onGoogle() {
		if (!google) return;
		setBusy(true);
		setError("");
		try {
			await signIn(google.providerId, { callbackURL: "/login" });
		} catch (err) {
			setError(err instanceof Error ? err.message : "Gagal masuk dengan Google.");
			setBusy(false);
		}
	}
	async function onEmail(event) {
		event.preventDefault();
		setBusy(true);
		setError("");
		try {
			if (mode === "signup") {
				if (password.length < 8) {
					setError("Kata sandi minimal 8 karakter.");
					setBusy(false);
					return;
				}
				const { error: signUpError } = await authClient.signUp.email({
					email: email.trim(),
					password,
					name: name.trim() || email.trim().split("@")[0] || "Pengguna"
				});
				if (signUpError) {
					setError(signUpError.message ?? "Gagal membuat akun.");
					setBusy(false);
					return;
				}
			} else {
				const { error: signInError } = await authClient.signIn.email({
					email: email.trim(),
					password
				});
				if (signInError) {
					setError(signInError.message ?? "Email atau kata sandi salah.");
					setBusy(false);
					return;
				}
			}
			window.location.assign("/login");
		} catch (err) {
			setError(err instanceof Error ? err.message : "Gagal memproses akun.");
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "auth-panel access-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "eyebrow",
				children: "D'VISION ACCESS"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				"data-testid": "login-title",
				children: mode === "signup" ? "Buat akun baru" : "Masuk ke D'Vision"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "auth-help",
				children: [
					"Gratis 30 menit tanpa akun. Setelah trial habis, halaman ini terbuka otomatis. Masuk dengan Google atau email, lalu tunggu validasi. Persetujuan akun lewat WhatsApp ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: OWNER_WHATSAPP }),
					"."
				]
			}),
			google ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "google-login",
				type: "button",
				"data-testid": "google-login",
				disabled: busy,
				onClick: () => void onGoogle(),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "google-g",
					children: "G"
				}), "Lanjutkan dengan Google"]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "auth-help",
				children: "Masuk belum diaktifkan."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "auth-divider",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "atau email" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "access-form",
				onSubmit: (event) => void onEmail(event),
				children: [
					mode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "Nama",
						placeholder: "Nama",
						autoComplete: "name",
						value: name,
						onChange: (e) => setName(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "Email",
						placeholder: "Email",
						type: "email",
						autoComplete: "email",
						required: true,
						value: email,
						onChange: (e) => setEmail(e.target.value)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "Kata sandi",
						placeholder: mode === "signup" ? "Kata sandi (min. 8)" : "Kata sandi",
						type: "password",
						autoComplete: mode === "signup" ? "new-password" : "current-password",
						required: true,
						minLength: mode === "signup" ? 8 : 1,
						value: password,
						onChange: (e) => setPassword(e.target.value)
					}),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "form-error",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "primary wide",
						type: "submit",
						disabled: busy,
						children: busy ? "Memproses…" : mode === "signup" ? "Daftar" : "Masuk"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "secondary wide",
				type: "button",
				disabled: busy,
				onClick: () => {
					setMode(mode === "signup" ? "signin" : "signup");
					setError("");
				},
				children: mode === "signup" ? "Sudah punya akun? Masuk" : "Daftar pengguna baru"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "license-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Setelah masuk" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Akun baru menunggu validasi pemilik" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
						"Hubungi WhatsApp ",
						OWNER_WHATSAPP,
						" atau ",
						OWNER_EMAIL,
						" untuk persetujuan."
					] })
				]
			})
		]
	});
}
function WaitingScreen({ name, email }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "app-shell login-shell",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "auth-panel access-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "eyebrow",
					children: "MENUNGGU VALIDASI"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					"data-testid": "waiting-title",
					children: "Akun menunggu persetujuan"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "auth-help",
					children: "Anda sudah masuk. Trial 30 menit berakhir, jadi akses penuh menunggu persetujuan pemilik D'Vision."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "license-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: name || "Akun terdaftar" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: email || "Email terhubung" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Status: pending — halaman ini akan terbuka otomatis setelah disetujui." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppApproval, {
					name,
					email
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "secondary wide",
					type: "button",
					onClick: () => void signOut("/login"),
					children: "Keluar dan ganti akun"
				})
			]
		})
	});
}
function RejectedScreen({ name, email }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "app-shell login-shell",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "auth-panel access-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrandMark, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "eyebrow",
					children: "AKSES DITOLAK"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Permintaan akun ditolak" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "auth-help",
					children: [
						name || email || "Akun ini",
						" tidak mendapat akses. Hubungi WhatsApp",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: OWNER_WHATSAPP }),
						" jika ini sebuah kesalahan."
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppApproval, {
					name,
					email,
					intent: "peninjauan ulang"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "secondary wide",
					type: "button",
					onClick: () => void signOut("/login"),
					children: "Keluar dan ganti akun"
				})
			]
		})
	});
}
function TrialChip() {
	const { trialLeft, access, user } = useAppAccess();
	if (access?.status === "active" || access?.isOwner || isOwnerEmail(user?.primaryEmail)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: "trial-chip active",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 14 }), "Akun aktif"]
	});
	if (trialLeft <= 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `trial-chip ${trialLeft < 6e4 ? "warn" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { size: 14 }),
			"Trial ",
			formatCountdown(trialLeft)
		]
	});
}
function AccountPanel() {
	const { user, access } = useAppAccess();
	if (!user) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "auth-panel",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "eyebrow",
				children: "D'VISION ACCESS"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Masuk untuk lanjut" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "auth-help",
				children: [
					"Trial 30 menit berlaku tanpa akun. Setelah habis, halaman masuk terbuka otomatis. Persetujuan akun lewat WhatsApp ",
					OWNER_WHATSAPP,
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/login",
				className: "primary wide account-login-link",
				children: "Buka halaman masuk"
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "auth-panel",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "eyebrow",
				children: access?.isOwner ? "D’VISION / ADMIN" : "AKUN ANDA"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: access?.isOwner ? "Manajemen pengguna" : "Status akun" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "account-identity",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserButton, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "auth-help",
				children: access?.isOwner ? "Aktifkan atau tolak akun baru yang masuk setelah trial." : access?.status === "active" ? "Akun sudah divalidasi pemilik. Akses penuh aktif." : access?.status === "rejected" ? "Permintaan akun ditolak." : "Akun menunggu validasi. Hubungi WhatsApp " + OWNER_WHATSAPP + " untuk persetujuan."
			}),
			access?.isOwner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OwnerQueue, {})
		]
	});
}
function OwnerQueue() {
	const [rows, setRows] = (0, import_react.useState)([]);
	const [busyId, setBusyId] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)("");
	async function refresh() {
		const next = await listAccounts();
		setRows(next);
	}
	(0, import_react.useEffect)(() => {
		refresh().catch((err) => setError(err instanceof Error ? err.message : "Gagal memuat antrean."));
	}, []);
	async function decide(userId, status) {
		setBusyId(userId);
		setError("");
		try {
			setRows(await setAccountStatus({ data: {
				userId,
				status
			} }));
		} catch (err) {
			setError(err instanceof Error ? err.message : "Gagal mengubah status.");
		} finally {
			setBusyId(null);
		}
	}
	const queue = rows.filter((row) => !row.isOwner);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "owner-queue",
		children: [
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "form-error",
				children: error
			}),
			queue.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "auth-empty",
				children: "Belum ada pendaftaran pengguna."
			}),
			queue.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "user-row",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: row.name || row.email }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: row.email }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `user-status ${row.status}`,
						children: row.status
					}),
					row.status !== "active" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "primary",
						type: "button",
						disabled: busyId === row.userId,
						onClick: () => void decide(row.userId, "active"),
						children: "Aktifkan"
					}),
					row.status !== "rejected" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "secondary",
						type: "button",
						disabled: busyId === row.userId,
						onClick: () => void decide(row.userId, "rejected"),
						children: "Tolak"
					})
				]
			}, row.userId))
		]
	});
}
//#endregion
export { useAppAccess as a, TrialChip as i, AccountPanel as n, LoginScreen as r, AccessGate as t };
