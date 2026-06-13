import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const searchItems = async (req: any, res: Response) => {
  try {
    const { q } = req.query;
    if (!q) return res.json({ folders: [], files: [] });

    const query = q.toString();

    const folders = await prisma.folder.findMany({
      where: {
        ownerId: req.user.userId,
        name: { contains: query, mode: 'insensitive' },
        isDeleted: false,
      },
    });

    const files = await prisma.file.findMany({
      where: {
        ownerId: req.user.userId,
        originalName: { contains: query, mode: 'insensitive' },
        isDeleted: false,
      },
    });

    res.json({ folders, files });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getRecentFiles = async (req: any, res: Response) => {
  try {
    const files = await prisma.file.findMany({
      where: { ownerId: req.user.userId, isDeleted: false },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });
    res.json(files);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getTrashItems = async (req: any, res: Response) => {
  try {
    const folders = await prisma.folder.findMany({
      where: { ownerId: req.user.userId, isDeleted: true },
    });

    const files = await prisma.file.findMany({
      where: { ownerId: req.user.userId, isDeleted: true },
    });

    res.json({ folders, files });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const restoreItem = async (req: any, res: Response) => {
  try {
    const { id } = req.params;
    const { type } = req.query; // 'folder' or 'file'

    if (type === 'folder') {
      await prisma.folder.updateMany({
        where: { id, ownerId: req.user.userId },
        data: { isDeleted: false },
      });
    } else {
      await prisma.file.updateMany({
        where: { id, ownerId: req.user.userId },
        data: { isDeleted: false },
      });
    }

    res.json({ message: 'Item restored' });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const permanentDelete = async (req: any, res: Response) => {
  try {
    const { id } = req.params;
    const { type } = req.query;

    if (type === 'folder') {
      await prisma.folder.deleteMany({
        where: { id, ownerId: req.user.userId, isDeleted: true },
      });
    } else {
      await prisma.file.deleteMany({
        where: { id, ownerId: req.user.userId, isDeleted: true },
      });
      // Note: In real app, also delete the file from disk
    }

    res.json({ message: 'Item permanently deleted' });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};
