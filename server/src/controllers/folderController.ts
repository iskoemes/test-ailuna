import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const getFolders = async (req: any, res: Response) => {
  try {
    const { parentId } = req.query;
    const folders = await prisma.folder.findMany({
      where: {
        ownerId: req.user.userId,
        parentId: parentId || null,
        isDeleted: false,
      },
      orderBy: { name: 'asc' },
    });
    res.json(folders);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error', error });
  }
};

export const getFolderById = async (req: any, res: Response) => {
  try {
    const { id } = req.params;
    const folder = await prisma.folder.findFirst({
      where: { id, ownerId: req.user.userId, isDeleted: false },
      include: {
        subfolders: { where: { isDeleted: false } },
        files: { where: { isDeleted: false } },
      },
    });

    if (!folder) return res.status(404).json({ message: 'Folder not found' });
    res.json(folder);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const createFolder = async (req: any, res: Response) => {
  try {
    const { name, parentId } = req.body;
    const folder = await prisma.folder.create({
      data: {
        name,
        parentId: parentId || null,
        ownerId: req.user.userId,
      },
    });
    res.status(201).json(folder);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateFolder = async (req: any, res: Response) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const folder = await prisma.folder.updateMany({
      where: { id, ownerId: req.user.userId },
      data: { name },
    });
    if (folder.count === 0) return res.status(404).json({ message: 'Folder not found' });
    res.json({ message: 'Folder updated' });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteFolder = async (req: any, res: Response) => {
  try {
    const { id } = req.params;
    // Soft delete
    const folder = await prisma.folder.updateMany({
      where: { id, ownerId: req.user.userId },
      data: { isDeleted: true },
    });
    if (folder.count === 0) return res.status(404).json({ message: 'Folder not found' });
    res.json({ message: 'Folder moved to trash' });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};
