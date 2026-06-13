import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import path from 'path';
import fs from 'fs';

const prisma = new PrismaClient();

export const getFiles = async (req: any, res: Response) => {
  try {
    const { folderId } = req.query;
    const files = await prisma.file.findMany({
      where: {
        ownerId: req.user.userId,
        folderId: folderId || null,
        isDeleted: false,
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json(files);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const uploadFile = async (req: any, res: Response) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });

    const { folderId } = req.body;
    const file = await prisma.file.create({
      data: {
        name: req.file.filename,
        originalName: req.file.originalname,
        size: BigInt(req.file.size),
        mimeType: req.file.mimetype,
        path: req.file.path,
        folderId: folderId || null,
        ownerId: req.user.userId,
      },
    });

    // Convert BigInt to string for JSON
    const responseFile = { ...file, size: file.size.toString() };
    res.status(201).json(responseFile);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error', error });
  }
};

export const downloadFile = async (req: any, res: Response) => {
  try {
    const { id } = req.params;
    const file = await prisma.file.findFirst({
      where: { id, ownerId: req.user.userId },
    });

    if (!file) return res.status(404).json({ message: 'File not found' });

    const filePath = path.resolve(file.path);
    if (!fs.existsSync(filePath)) return res.status(404).json({ message: 'File not found on disk' });

    res.download(filePath, file.originalName);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const updateFile = async (req: any, res: Response) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    const file = await prisma.file.updateMany({
      where: { id, ownerId: req.user.userId },
      data: { originalName: name }, // Rename is usually originalName in UI
    });
    if (file.count === 0) return res.status(404).json({ message: 'File not found' });
    res.json({ message: 'File updated' });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const deleteFile = async (req: any, res: Response) => {
  try {
    const { id } = req.params;
    const file = await prisma.file.updateMany({
      where: { id, ownerId: req.user.userId },
      data: { isDeleted: true },
    });
    if (file.count === 0) return res.status(404).json({ message: 'File not found' });
    res.json({ message: 'File moved to trash' });
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
};
