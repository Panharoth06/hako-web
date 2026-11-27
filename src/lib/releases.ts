import fallbackData from '@/data/releaseFallback.json';

export const GITHUB_REPO = 'Panharoth06/hako';
export const GITHUB_URL = `https://github.com/${GITHUB_REPO}`;
export const RELEASES_URL = `${GITHUB_URL}/releases`;

export interface ReleaseAssetInfo {
  name: string;
  url: string;
  sizeBytes: number;
}

export interface HakoRelease {
  tag: string;
  version: string;
  name: string;
  publishedAt: string;
  url: string;
  notes: string;
  assets: ReleaseAssetInfo[];
}

export interface PlatformDownloadLinks {
  version: string;
  tag: string;
  releaseUrl: string;
  checksumsUrl: string;
  macArmDmg: string;
  macIntelDmg: string;
  winSetupExe: string;
  winMsi: string;
  winPortableZip: string;
  linuxAmd64AppImage: string;
  linuxArm64AppImage: string;
  linuxAmd64Deb: string;
  linuxArm64Deb: string;
  linuxX64Rpm: string;
  agentAmd64: string;
  agentArm64: string;
}

interface GitHubApiAsset {
  name?: string;
  browser_download_url?: string;
  size?: number;
}

interface GitHubApiRelease {
  tag_name?: string;
  name?: string;
  body?: string;
  html_url?: string;
  published_at?: string;
  draft?: boolean;
  prerelease?: boolean;
  assets?: GitHubApiAsset[];
}

function normalizeVersion(tag: string): string {
  return tag.startsWith('v') ? tag.slice(1) : tag;
}

export function buildDownloadLinks(tag: string): PlatformDownloadLinks {
  const cleanTag = tag.startsWith('v') ? tag : `v${tag}`;
  const version = normalizeVersion(cleanTag);
  const base = `${GITHUB_URL}/releases/download/${cleanTag}`;

  return {
    version,
    tag: cleanTag,
    releaseUrl: `${GITHUB_URL}/releases/tag/${cleanTag}`,
    checksumsUrl: `${base}/SHA256SUMS.txt`,
    macArmDmg: `${base}/Hako_${version}_aarch64.dmg`,
    macIntelDmg: `${base}/Hako_${version}_x64.dmg`,
    winSetupExe: `${base}/Hako_${version}_x64-setup.exe`,
    winMsi: `${base}/Hako_${version}_x64_en-US.msi`,
    winPortableZip: `${base}/Hako_${version}_windows-x64-portable.zip`,
    linuxAmd64AppImage: `${base}/Hako_${version}_amd64.AppImage`,
    linuxArm64AppImage: `${base}/Hako_${version}_aarch64.AppImage`,
    linuxAmd64Deb: `${base}/Hako_${version}_amd64.deb`,
    linuxArm64Deb: `${base}/Hako_${version}_arm64.deb`,
    linuxX64Rpm: `${base}/Hako-${version}-1.x86_64.rpm`,
    agentAmd64: `${base}/hako-agent-linux-amd64`,
    agentArm64: `${base}/hako-agent-linux-arm64`,
  };
}

let cachedReleases: HakoRelease[] | null = null;

export async function getHakoReleases(): Promise<HakoRelease[]> {
  if (cachedReleases) return cachedReleases;

  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'hako-landing-build',
    };
    const token = import.meta.env.GITHUB_TOKEN;
    if (typeof token === 'string' && token.trim().length > 0) {
      headers.Authorization = `Bearer ${token.trim()}`;
    }

    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/releases?per_page=10`, {
      headers,
      signal: AbortSignal.timeout(4500),
    });

    if (res.ok) {
      const raw = (await res.json()) as GitHubApiRelease[];
      const parsed: HakoRelease[] = raw
        .filter((item) => !item.draft && typeof item.tag_name === 'string')
        .map((item) => {
          const tag = item.tag_name ?? fallbackData.tag;
          return {
            tag,
            version: normalizeVersion(tag),
            name: item.name?.trim() || `Hako ${tag}`,
            publishedAt: item.published_at ?? fallbackData.publishedAt,
            url: item.html_url ?? `${GITHUB_URL}/releases/tag/${tag}`,
            notes: item.body?.trim() || fallbackData.notes,
            assets: (item.assets ?? [])
              .filter(
                (
                  asset,
                ): asset is Required<Pick<GitHubApiAsset, 'name' | 'browser_download_url'>> &
                  GitHubApiAsset =>
                  typeof asset.name === 'string' && typeof asset.browser_download_url === 'string',
              )
              .map((asset) => ({
                name: asset.name,
                url: asset.browser_download_url,
                sizeBytes: typeof asset.size === 'number' ? asset.size : 0,
              })),
          };
        });

      if (parsed.length > 0) {
        cachedReleases = parsed;
        return parsed;
      }
    }
  } catch {
    // Fall back to committed metadata when offline or rate-limited.
  }

  cachedReleases = [
    {
      tag: fallbackData.tag,
      version: fallbackData.version,
      name: fallbackData.name,
      publishedAt: fallbackData.publishedAt,
      url: fallbackData.url,
      notes: fallbackData.notes,
      assets: [],
    },
  ];
  return cachedReleases;
}

export async function getLatestRelease(): Promise<HakoRelease> {
  const releases = await getHakoReleases();
  return (
    releases[0] ?? {
      tag: fallbackData.tag,
      version: fallbackData.version,
      name: fallbackData.name,
      publishedAt: fallbackData.publishedAt,
      url: fallbackData.url,
      notes: fallbackData.notes,
      assets: [],
    }
  );
}
