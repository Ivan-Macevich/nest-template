import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';

@Injectable()
export class FirebaseService {
  private readonly logger = new Logger(FirebaseService.name);

  constructor(private readonly config: ConfigService) {
    if (admin.apps.length > 0) return;

    const firebase = this.config.get<{
      projectId: string;
      clientEmail: string;
      privateKey: string;
      databaseURL: string;
      credential: admin.ServiceAccount;
    }>('firebase');

    if (!firebase) {
      throw new Error('Firebase config not loaded');
    }

    admin.initializeApp({
      credential: admin.credential.cert(firebase.credential),
      databaseURL: firebase.databaseURL,
    });

    this.logger.log('Firebase Admin initialized');
  }

  verifyIdToken(idToken: string): Promise<admin.auth.DecodedIdToken> {
    return admin.auth().verifyIdToken(idToken);
  }

  getUser(uid: string): Promise<admin.auth.UserRecord> {
    return admin.auth().getUser(uid);
  }

  async sendPushNotification(
    token: string,
    title: string,
    body: string,
    data?: Record<string, string>,
  ): Promise<boolean> {
    try {
      await admin.messaging().send({
        token,
        notification: { title, body },
        data,
      });
      return true;
    } catch (error: any) {
      if (
        error?.code === 'messaging/invalid-registration-token' ||
        error?.code === 'messaging/registration-token-not-registered'
      ) {
        this.logger.warn(`Invalid push token: ${token}`);
        return false;
      }
      this.logger.error(`Push notification failed: ${error.message}`);
      throw error;
    }
  }
}
