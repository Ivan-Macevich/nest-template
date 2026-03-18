import { registerAs } from '@nestjs/config';
import * as Joi from 'joi';

export default registerAs('security', () => {
  const envVarsSchema = Joi.object({
    JWT_SECRET: Joi.string().required(),
    JWT_REFRESH_SECRET: Joi.string().required(),
    JWT_EXPIRATION: Joi.string().required(),
    JWT_REFRESH_EXPIRATION: Joi.string().required(),
  }).unknown();

  const { value: envVars, error } = envVarsSchema
    .prefs({ errors: { label: 'key' } })
    .validate(process.env);

  if (error) {
    throw new Error(`Config validation error: ${error.message}`);
  }

  return {
    atSecret: envVars.JWT_SECRET,
    rtSecret: envVars.JWT_REFRESH_SECRET,
    atExpiresIn: envVars.JWT_EXPIRATION,
    rtExpiresIn: envVars.JWT_REFRESH_EXPIRATION,
  };
});

