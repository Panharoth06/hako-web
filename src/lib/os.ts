export type DetectedOs = 'macos' | 'windows' | 'linux' | 'unknown';

export interface HeroInstallOption {
  os: DetectedOs;
  ctaLabel: string;
  badgeLabel: string;
  prompt: string;
  command: string;
  copyAriaLabel: string;
}

const CURL_INSTALL_CMD =
  'curl -fsSL https://raw.githubusercontent.com/Panharoth06/hako/main/scripts/install.sh | sh';

export const HERO_INSTALL_OPTIONS: Record<DetectedOs, HeroInstallOption> = {
  macos: {
    os: 'macos',
    ctaLabel: 'Install for macOS',
    badgeLabel: 'macOS detected',
    prompt: '$',
    command: 'brew install --cask panharoth06/tap/hako',
    copyAriaLabel: 'Copy macOS install command',
  },
  windows: {
    os: 'windows',
    ctaLabel: 'Install for Windows',
    badgeLabel: 'Windows detected',
    prompt: '>',
    command:
      'scoop bucket add panharoth06 https://github.com/Panharoth06/scoop-bucket; scoop install hako',
    copyAriaLabel: 'Copy Windows install command',
  },
  linux: {
    os: 'linux',
    ctaLabel: 'Install for Linux',
    badgeLabel: 'Linux detected',
    prompt: '$',
    command: CURL_INSTALL_CMD,
    copyAriaLabel: 'Copy Linux install command',
  },
  unknown: {
    os: 'unknown',
    ctaLabel: 'Install Hako',
    badgeLabel: '',
    prompt: '$',
    command: CURL_INSTALL_CMD,
    copyAriaLabel: 'Copy install command',
  },
};

export const OS_LIST: readonly DetectedOs[] = ['macos', 'windows', 'linux', 'unknown'];
