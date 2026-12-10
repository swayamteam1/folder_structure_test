import { Router, Request, Response } from 'express';
import { testConnection } from '../config/database';

export const router = Router();

// Health check — confirms API and database connectivity
router.get('/health', async (_req: Request, res: Response) => {
  try {
    const dbInfo = await testConnection();
    res.json({
      status: 'healthy',
      message: 'YOUR_APP_NAME API is working',
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      database: {
        connected: true,
        time: dbInfo.current_time,
        database: dbInfo.db_name
      }
    });
  } catch (err: any) {
    res.status(500).json({
      status: 'unhealthy',
      message: 'YOUR_APP_NAME API could not reach the database',
      database: {
        connected: false,
        error: err.message
      }
    });
  }
});

export default router;
