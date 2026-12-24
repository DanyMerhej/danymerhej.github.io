import { Facebook, Github, Globe, Instagram, Play, Smartphone, Youtube } from 'lucide-react';
import type { ProjectLink } from '../data/site';
import { TikTokIcon } from './Icons';

export function LinkIcon({ link, className }: { link: Pick<ProjectLink, 'kind' | 'network'>; className?: string }) {
  if (link.kind === 'store') return <Smartphone className={className} />;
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
