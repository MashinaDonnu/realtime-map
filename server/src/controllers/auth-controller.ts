import { Request, Response } from 'express';
import {responseBuilder} from '@/common/utils/response-builder';

export const authController = (req: Request, res: Response) => {
    const authKey = req.body.key;

    if (authKey !== process.env.AUTH_KEY) {
        return res.status(403).json(responseBuilder.error('Auth key is not valid'));
    }

    return res.status(200).json(responseBuilder.success({ login: true }));
};
