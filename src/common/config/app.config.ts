import { registerAs } from '@nestjs/config';
import * as Joi from 'joi';

export default registerAs('app', () => {
  const envVarsSchema = Joi.object({
    API_PORT: Joi.number().port().default(3000),
    NODE_ENV: Joi.string()
      .valid('development', 'test', 'production')
      .default('development'),
  }).unknown();

  const { value: envVars, error } = envVarsSchema
    .prefs({ errors: { label: 'key' } })
    .validate(process.env);

  if (error) {
    throw new Error(`Config validation error: ${error.message}`);
  }

  return {
    port: Number(envVars.API_PORT),
    env: envVars.NODE_ENV,
  };
});

