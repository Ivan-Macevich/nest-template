import { registerAs } from '@nestjs/config';
import * as Joi from 'joi';

export default registerAs('database', () => {
  const envVarsSchema = Joi.object({
    DATABASE_URL: Joi.string().required(),
  }).unknown();

  const { value: envVars, error } = envVarsSchema
    .prefs({ errors: { label: 'key' } })
    .validate(process.env);

  if (error) {
    throw new Error(`Config validation error: ${error.message}`);
  }

  return {
    url: envVars.DATABASE_URL,
  };
});

