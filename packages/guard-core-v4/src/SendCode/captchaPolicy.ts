import { ApplicationConfig } from '../Type/application'

// Without find captcha, SMS uses the form's existing captcha field.
// Email verification always follows its own scene policy.
export const needsSendCodeCaptcha = (
  config: ApplicationConfig,
  channel: 'phone' | 'email',
  scene: string
): boolean => {
  if (channel === 'phone' && !config.enableUserExistenceCheckCaptcha)
    return false
  const policy =
    channel === 'phone'
      ? (
          {
            login: config.loginSmsConfig,
            register: config.registerSmsConfig,
            reset: config.forgetPasswordSmsConfig
          } as Record<string, typeof config.loginSmsConfig>
        )[scene]
      : (
          {
            LOGIN_VERIFY_CODE: config.loginEmailConfig,
            REGISTER_VERIFY_CODE: config.registerEmailConfig,
            RESET_PASSWORD_VERIFY_CODE: config.forgetPasswordEmailConfig
          } as Record<string, typeof config.loginEmailConfig>
        )[scene]
  return Boolean(policy && policy.robot?.switch !== 'OFF')
}
