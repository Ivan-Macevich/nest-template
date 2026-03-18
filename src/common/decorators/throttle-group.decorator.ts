import { applyDecorators, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { CustomThrottlerGuard } from '../guards/custom-throttler.guard';

/** Auth endpoints: 5 req/min by IP (brute-force protection) */
export const ThrottleAuth = () =>
  applyDecorators(
    Throttle({ default: { ttl: 60000, limit: 5 } }),
    UseGuards(CustomThrottlerGuard),
  );