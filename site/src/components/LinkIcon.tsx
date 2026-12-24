import { Facebook, Github, Globe, Instagram, Play, Youtube } from 'lucide-react';
import type { ProjectLink } from '../data/site';
import { AppleIcon, PlayStoreIcon, TikTokIcon } from './Icons';

export function LinkIcon({ link, className }: { link: Pick<ProjectLink, 'kind' | 'network' | 'store'>; className?: string }) {
  if (link.kind === 'store') return link.store === 'google' ? <PlayStoreIcon className={className} /> : <AppleIcon className={className} />;
  if (link.kind === 'demo') return <Play className={className} />;
  if (link.kind === 'code') return <Github className={className} />;
  if (link.kind === 'social') {
    if (link.network === 'tiktok') return <TikTokIcon className={className} />;
    if (link.network === 'youtube') return <Youtube className={className} />;
    if (link.network === 'facebook') return <Facebook className={className} />;
    return <Instagram className={className} />;
  }
  return <Globe className={className} />;
}
