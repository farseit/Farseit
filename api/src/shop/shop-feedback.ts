import { BadRequestException, Injectable, NotFoundException, UseGuards } from '@nestjs/common';
import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { AdminGuard } from '../auth/guards';
import { PrismaService } from '../prisma/prisma.module';

const clean = (v: any, max: number) => String(v ?? '').trim().slice(0, max);

/** Khali hole null; noile obosshoi http/https link hote hobe */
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

@Injectable()
export class ShopFeedbackService {
  constructor(private prisma: PrismaService) {}

  /** Website-er jonno (public): shudhu published, shudhu safe field */
  publicList() {
    return this.prisma.clientFeedback.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }],
      select: {
        id: true,
        projectName: true,
        projectUrl: true,
        imageUrl: true,
        message: true,
        ownerName: true,
        designation: true,
      },
    });
  }

  /** Super admin: shob (hidden shoho) */
  adminList() {
    return this.prisma.clientFeedback.findMany({ orderBy: [{ sortOrder: 'asc' }, { createdAt: 'desc' }] });
  }

  async save(input: any) {
    const order = Math.trunc(Number(input?.sortOrder));
    const data = {
      projectName: clean(input?.projectName, 120),
      projectUrl: cleanUrl(input?.projectUrl, 'Project link'),
      imageUrl: cleanUrl(input?.imageUrl, 'Image'),
      message: clean(input?.message, 1200),
      ownerName: clean(input?.ownerName, 80),
      designation: clean(input?.designation, 120) || null,
      published: input?.published !== false,
      sortOrder: Number.isFinite(order) ? Math.max(0, Math.min(9999, order)) : 0,
    };
    if (data.projectName.length < 2) throw new BadRequestException('Project name is required');
    if (data.ownerName.length < 2) throw new BadRequestException('Owner name is required');
    if (data.message.length < 10) throw new BadRequestException('Feedback message is too short');

    if (input?.id) {
      const exists = await this.prisma.clientFeedback.findUnique({ where: { id: String(input.id) }, select: { id: true } });
      if (!exists) throw new NotFoundException('Feedback not found');
      return this.prisma.clientFeedback.update({ where: { id: exists.id }, data });
    }
    return this.prisma.clientFeedback.create({ data });
  }

  async remove(id: string) {
    await this.prisma.clientFeedback.deleteMany({ where: { id } });
    return true;
  }
}

@Resolver()
export class ShopFeedbackResolver {
  constructor(private svc: ShopFeedbackService) {}

  @Query('clientFeedbacks')
  publicList() {
    return this.svc.publicList();
  }

  @Query('saasFeedbacks')
  @UseGuards(AdminGuard)
  adminList() {
    return this.svc.adminList();
  }

  @Mutation('saasSaveFeedback')
  @UseGuards(AdminGuard)
  save(@Args('input') input: any) {
    return this.svc.save(input);
  }

  @Mutation('saasDeleteFeedback')
  @UseGuards(AdminGuard)
  remove(@Args('id') id: string) {
    return this.svc.remove(id);
  }
}