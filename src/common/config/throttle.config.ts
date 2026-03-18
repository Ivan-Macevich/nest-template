import { registerAs } from '@nestjs/config';
import * as Joi from 'joi';

export default registerAs('throttle', () => {
  const envVarsSchema = Joi.object({
    THROTTLE_DEFAULT_TTL: Joi.number().default(60000),
    THROTTLE_DEFAULT_LIMIT: Joi.number().default(60),
  }).unknown();

  const { value: envVars, error } = envVarsSchema
    .prefs({ errors: { label: 'key' } })
    .validate(process.env);

  if (error) {
    throw new Error(`Config validation error: ${error.message}`);
  }

  return {
    defaultTtl: envVars.THROTTLE_DEFAULT_TTL as number,
    defaultLimit: envVars.THROTTLE_DEFAULT_LIMIT as number,
  };
});
