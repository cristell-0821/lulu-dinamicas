export const YAPE_NUMBER = '924114329'
export const YAPE_NAME = 'Yefrim Rey*'
export const WHATSAPP_CHANNEL = 'https://whatsapp.com/channel/0029VbEJGGmFSAtCXcOFCF0V'
export const YOUTUBE = 'https://youtube.com/@luludinamicas'
export const TELEGRAM = 'https://t.me/+51924114329'
// Sorteo: lunes 14 dic 2026, 7 pm hora Perú (UTC-5)
// Para cambiar la fecha, edita estas tres líneas (los textos de la página salen de aquí)
export const SORTEO_DATE = '2026-12-14T19:00:00-05:00'
export const SORTEO_TEXTO_CORTO = 'lun 14 dic • 7:00 pm'
export const SORTEO_TEXTO_LARGO = 'lunes 14 de diciembre a las 7:00 pm'

export const SOCIALS: { name: string; href: string; path: string; evenodd?: boolean }[] = [
  { name: 'Instagram', href: 'https://www.instagram.com/luludinamicas', path: 'M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@luludinamicas', path: 'M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z' },
  { name: 'YouTube', href: YOUTUBE, evenodd: true, path: 'M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2C2 8.78 2 12 2 12s0 3.22.4 4.8a2.5 2.5 0 0 0 1.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77C22 15.22 22 12 22 12s0-3.22-.4-4.8zM10 15V9l5.2 3-5.2 3z' },
  { name: 'Facebook', href: 'https://www.facebook.com/share/191nrpjayU/?mibextid=wwXIfr', path: 'M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.95.33-1.6 1.7-1.6H17V3.9A21 21 0 0 0 14.6 3.8c-2.5 0-4.2 1.5-4.2 4.3v2.4H7.5v3.3h2.9V22h3.1z' },
]

// true = muestra solo "Próximamente" (el sorteo anterior ya terminó)
// false = muestra la landing completa del sorteo (actualiza SORTEO_DATE antes)
export const MODO_PROXIMAMENTE = true

// Carpeta de Drive con las capturas de las transferencias a los ganadores
export const DRIVE_TRANSFERENCIAS = 'https://drive.google.com/drive/folders/1gE6TX2UP__4CSZNl2AZb5W0ZOLlwS8Jt'
