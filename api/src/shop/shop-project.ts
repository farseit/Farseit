import { BadRequestException, Injectable, NotFoundException, UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AdminGuard } from '../auth/guards';
import { PrismaService } from '../prisma/prisma.module';

const CATEGORIES = ['saas', 'website', 'mobile', 'custom'];

const clean = (v: any, max: number) => String(v ?? '').trim().slice(0, max);

function cleanUrl(v: any, label: string): string | null {
  const s = clean(v, 500);
  if (!s) return null;
  try {
    const u = new URL(s);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') throw new Error();
    return u.toString();
  } catch {
    throw new BadRequestException(`${label} must be a valid http(s) link`);
  }
}

/** "Next.js, NestJS" (string) ba array, dutoi cholbe. Max 10 ta, duplicate bad */
function parseTech(v: any): string[] {
  const arr: any[] = Array.isArray(v) ? v : String(v ?? '').split(',');
  const out: string[] = [];
  for (const t of arr) {
    const s = clean(t, 30);
    if (s && !out.some((x) => x.toLowerCase() === s.toLowerCase())) out.push(s);
    if (out.length >= 10) break;
  }
  return out;
}

@Injectable()
export class ShopProjectService {
  constructor(private prisma: PrismaService) {}

  /** Website-er jonno (public): shudhu published */
  publicList() {
    return this.prisma.showcaseProject.findMany({
      where: { published: true },
      orderBy: [{ featured: 'desc' }, { sortOrder: 'asc' }, { createdAt: 'desc' }],
      select: {
        id: true,
        name: true,
        category: true,
        summary: true,
        imageUrl: true,
        liveUrl: true,
        techStack: true,
        featured: true,
      },
    });
  }

  adminList() {
    return this.prisma.showcaseProject.findMany({ orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }] });
  }

  async save(input: any) {
    const order = Math.trunc(Number(input?.sortOrder));
    const data = {
      name: clean(input?.name, 120),
      category: clean(input?.category, 20).toLowerCase(),
      summary: clean(input?.summary, 400),
      imageUrl: cleanUrl(input?.imageUrl, 'Image'),
      liveUrl: cleanUrl(input?.liveUrl, 'Live link'),
      techStack: parseTech(input?.techStack),
      featured: input?.featured === true,
      published: input?.published !== false,
      sortOrder: Number.isFinite(order) ? Math.max(0, Math.min(9999, order)) : 0,
    };
    if (data.name.length < 2) throw new BadRequestException('Project name is required');
    if (!CATEGORIES.includes(data.category)) throw new BadRequestException('Invalid category');
    if (data.summary.length < 10) throw new BadRequestException('Description is too short');

    if (input?.id) {
      const exists = await this.prisma.showcaseProject.findUnique({ where: { id: String(input.id) }, select: { id: true } });
      if (!exists) throw new NotFoundException('Project not found');
      return this.prisma.showcaseProject.update({ where: { id: exists.id }, data });
    }
    return this.prisma.showcaseProject.create({ data });
  }

  async remove(id: string) {
    await this.prisma.showcaseProject.deleteMany({ where: { id } });
    return true;
  }
}

@Resolver()
export class ShopProjectResolver {
  constructor(private svc: ShopProjectService) {}

  @Query('showcaseProjects')
  publicList() {
    return this.svc.publicList();
  }

  @Query('saasProjects')
  @UseGuards(AdminGuard)
  adminList() {
    return this.svc.adminList();
  }

  @Mutation('saasSaveProject')
  @UseGuards(AdminGuard)
  save(@Args('input') input: any) {
    return this.svc.save(input);
  }

  @Mutation('saasDeleteProject')
  @UseGuards(AdminGuard)
  remove(@Args('id') id: string) {
    return this.svc.remove(id);
  }
}