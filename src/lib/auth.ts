// Login Google & Apple via Firebase Authentication.
// Tanpa konfigurasi di .env.local, aplikasi tetap jalan dalam mode demo.
import { initializeApp } from 'firebase/app'
import { GoogleAuthProvider, OAuthProvider, getAuth, signInWithPopup, signOut } from 'firebase/auth'

const env = import.meta.env
export const firebaseReady = Boolean(env.VITE_FIREBASE_API_KEY && env.VITE_FIREBASE_AUTH_DOMAIN && env.VITE_FIREBASE_PROJECT_ID && env.VITE_FIREBASE_APP_ID)

const auth = firebaseReady
  ? getAuth(initializeApp({
      apiKey: env.VITE_FIREBASE_API_KEY,
      authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: env.VITE_FIREBASE_PROJECT_ID,
      appId: env.VITE_FIREBASE_APP_ID,
    }))
  : null

export type Provider = 'google' | 'apple'

export async function signInSocial(kind: Provider) {
  let provider
  if (kind === 'google') {
    provider = new GoogleAuthProvider()
    provider.setCustomParameters({ prompt: 'select_account' })
  } else {
    provider = new OAuthProvider('apple.com')
    provider.addScope('email')
    provider.addScope('name')
  }
  const { user } = await signInWithPopup(auth!, provider)
  const email = user.email ?? `${user.uid}@tanpa-email`
  return { email, name: user.displayName || email.split('@')[0] }
}

export const signOutSocial = () => (auth ? signOut(auth) : Promise.resolve())

export function authErrorMessage(error: unknown) {
  const code = (error as { code?: string }).code ?? ''
  const messages: Record<string, string> = {
    'auth/popup-closed-by-user': 'Jendela login ditutup sebelum selesai.',
    'auth/cancelled-popup-request': 'Jendela login ditutup sebelum selesai.',
    'auth/popup-blocked': 'Popup diblokir browser. Izinkan popup untuk situs ini.',
    'auth/operation-not-allowed': 'Metode login ini belum diaktifkan di Firebase Console.',
    'auth/unauthorized-domain': 'Domain ini belum ditambahkan ke Authorized domains di Firebase.',
    'auth/account-exists-with-different-credential': 'Email ini sudah terdaftar dengan metode login lain.',
    'auth/network-request-failed': 'Koneksi bermasalah. Coba lagi.',
  }
  return messages[code] ?? `Login gagal${code ? ` (${code})` : ''}.`
}
