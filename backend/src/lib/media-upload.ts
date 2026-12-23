import crypto from 'node:crypto'
import fs from 'node:fs/promises'
import path from 'node:path'
import { put } from '@vercel/blob'

const ALLOWED_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
])

const ALLOWED_VIDEO_TYPES = new Set([
  'video/mp4',
  'video/webm',
  'video/quicktime',
])

export type UploadStorageProvider = 'cloudinary' | 'vercel-blob' | 'local-uploads'

function getCloudinaryConfig() {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME?.trim()
  const apiKey = process.env.CLOUDINARY_API_KEY?.trim()
  const apiSecret = process.env.CLOUDINARY_API_SECRET?.trim()
  if (cloudName && apiKey && apiSecret) {
    return { cloudName, apiKey, apiSecret }
  }
  return null
}

export function toOptimizedCloudinaryUrl(secureUrl: string): string {
  // Inject f_auto,q_auto:good right after /upload/ for automatic WebP/AVIF & perceptual compression
  if (secureUrl.includes('/upload/') && !secureUrl.includes('/upload/f_auto')) {
    return secureUrl.replace('/upload/', '/upload/f_auto,q_auto:good/')
  }
  return secureUrl
}

export function createCloudinaryUploadSignature(folder: 'images' | 'videos') {
  const cfg = getCloudinaryConfig()
  if (!cfg) {
    return { mode: 'proxy' as const }
  }
  const timestamp = Math.floor(Date.now() / 1000).toString()
  const targetFolder = `SPC/${folder}`
  const paramsToSign = `folder=${targetFolder}&timestamp=${timestamp}${cfg.apiSecret}`
  const signature = crypto.createHash('sha1').update(paramsToSign).digest('hex')
  const resourceType = folder === 'videos' ? ('video' as const) : ('image' as const)

  return {
    mode: 'cloudinary' as const,
    cloudName: cfg.cloudName,
    apiKey: cfg.apiKey,
    timestamp,
    signature,
    folder: targetFolder,
    resourceType,
  }
}

async function uploadToCloudinary(
  buffer: Buffer,
  mimeType: string,
  originalName: string,
  folder: 'images' | 'videos',
  cfg: { cloudName: string; apiKey: string; apiSecret: string },
): Promise<string> {
  const timestamp = Math.floor(Date.now() / 1000).toString()
  const targetFolder = `SPC/${folder}`
  const paramsToSign = `folder=${targetFolder}&timestamp=${timestamp}${cfg.apiSecret}`
  const signature = crypto.createHash('sha1').update(paramsToSign).digest('hex')

  const formData = new FormData()
  const blob = new Blob([new Uint8Array(buffer)], { type: mimeType })
  formData.append('file', blob, originalName)
  formData.append('api_key', cfg.apiKey)
  formData.append('timestamp', timestamp)
  formData.append('folder', targetFolder)
  formData.append('signature', signature)

  const resourceType = folder === 'videos' ? 'video' : 'image'
  const endpoint = `https://api.cloudinary.com/v1_1/${cfg.cloudName}/${resourceType}/upload`

  const res = await fetch(endpoint, { method: 'POST', body: formData })
  const data = (await res.json()) as { secure_url?: string; error?: { message?: string } }
  if (!res.ok || !data.secure_url) {
    throw new Error(data.error?.message || 'Cloudinary upload failed.')
  }
  return toOptimizedCloudinaryUrl(data.secure_url)
}

export async function uploadMediaBuffer(input: {
  buffer: Buffer
  mimeType: string
  originalName: string
  folder: 'images' | 'videos'
}): Promise<{ url: string; storage: UploadStorageProvider }> {
  const allowed = input.folder === 'videos' ? ALLOWED_VIDEO_TYPES : ALLOWED_IMAGE_TYPES
  if (!allowed.has(input.mimeType)) {
    throw new Error(
      input.folder === 'videos'
        ? 'Unsupported video format. Please upload MP4, WebM, or MOV.'
        : 'Unsupported image format. Please upload JPG, PNG, WebP, GIF, or SVG.',
    )
  }

  const cloudinaryCfg = getCloudinaryConfig()
  if (cloudinaryCfg) {
    const url = await uploadToCloudinary(
      input.buffer,
      input.mimeType,
      input.originalName,
      input.folder,
      cloudinaryCfg,
    )
    return { url, storage: 'cloudinary' }
  }

  const ext = path.extname(input.originalName) || (input.folder === 'videos' ? '.mp4' : '.jpg')
  const safeBase =
    path
      .basename(input.originalName, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-_]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'media'
  const uniqueName = `${safeBase}-${crypto.randomBytes(4).toString('hex')}${ext}`

  const blobToken = process.env.BLOB_READ_WRITE_TOKEN?.trim()
  if (blobToken) {
    const blob = await put(`spc/${input.folder}/${uniqueName}`, input.buffer, {
      access: 'public',
      contentType: input.mimeType,
      token: blobToken,
    })
    return { url: blob.url, storage: 'vercel-blob' }
  }

  // Local dev fallback: write to ../frontend/public/uploads/<folder>/
  const uploadDir = path.resolve(process.cwd(), '..', 'frontend', 'public', 'uploads', input.folder)
  await fs.mkdir(uploadDir, { recursive: true })
  await fs.writeFile(path.join(uploadDir, uniqueName), input.buffer)
  return { url: `/uploads/${input.folder}/${uniqueName}`, storage: 'local-uploads' }
}
