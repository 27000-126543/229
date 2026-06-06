import { Router, type Request, type Response } from 'express';
import { mockUsers } from '../data/index.js';

const router = Router();

router.post('/login', async (req: Request, res: Response): Promise<void> => {
  try {
    const { username, password, role } = req.body;
    const user = mockUsers.find(u => u.username === username && u.role === role);
    if (user) {
      res.json({
        success: true,
        data: user,
        token: `mock-token-${user.id}-${Date.now()}`,
      });
    } else {
      res.status(401).json({
        success: false,
        error: '用户名或密码错误',
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      error: '登录失败',
    });
  }
});

router.post('/logout', async (req: Request, res: Response): Promise<void> => {
  res.json({
    success: true,
    message: '退出成功',
  });
});

router.get('/current', async (req: Request, res: Response): Promise<void> => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (token && token.startsWith('mock-token-')) {
    const userId = token.split('-')[2];
    const user = mockUsers.find(u => u.id === userId);
    if (user) {
      res.json({ success: true, data: user });
      return;
    }
  }
  res.status(401).json({ success: false, error: '未登录' });
});

export default router;
