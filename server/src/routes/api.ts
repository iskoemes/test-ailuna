import { Router } from 'express';
import * as authController from '../controllers/authController.js';
import * as folderController from '../controllers/folderController.js';
import * as fileController from '../controllers/fileController.js';
import * as miscController from '../controllers/miscController.js';
import { authenticateToken } from '../middlewares/authMiddleware.js';
import { upload } from '../middlewares/uploadMiddleware.js';

const router = Router();

// Auth
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
router.post('/auth/refresh', authController.refresh);
router.get('/auth/profile', authenticateToken, authController.getProfile);

// Folders
router.get('/folders', authenticateToken, folderController.getFolders);
router.get('/folders/:id', authenticateToken, folderController.getFolderById);
router.post('/folders', authenticateToken, folderController.createFolder);
router.put('/folders/:id', authenticateToken, folderController.updateFolder);
router.delete('/folders/:id', authenticateToken, folderController.deleteFolder);

// Files
router.get('/files', authenticateToken, fileController.getFiles);
router.post('/files/upload', authenticateToken, upload.single('file'), fileController.uploadFile);
router.put('/files/:id', authenticateToken, fileController.updateFile);
router.delete('/files/:id', authenticateToken, fileController.deleteFile);
router.get('/files/download/:id', authenticateToken, fileController.downloadFile);

// Misc
router.get('/search', authenticateToken, miscController.searchItems);
router.get('/recent', authenticateToken, miscController.getRecentFiles);
router.get('/trash', authenticateToken, miscController.getTrashItems);
router.post('/trash/restore/:id', authenticateToken, miscController.restoreItem);
router.delete('/trash/permanent/:id', authenticateToken, miscController.permanentDelete);

export default router;
