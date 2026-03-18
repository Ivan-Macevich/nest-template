import { Injectable, ExecutionContext } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';

// This guard is used to throttle the requests to the API
@Injectable()
export class CustomThrottlerGuard extends ThrottlerGuard {
  protected async getTracker(req: Record<string, any>): Promise<string> {
    // Authenticated requests: throttle by userId
    // Unauthenticated (auth endpoints): throttle by IP
    return req.user?.id ?? req.ip;
  }
}
