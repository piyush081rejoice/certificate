import type { RegisterOptions } from 'react-hook-form';

/** Indian mobile: 10 digits, first digit 6–9 */
export const MOBILE_NUMBER_PATTERN = /^[6-9]\d{9}$/;
export const MOBILE_NUMBER_ERROR = 'Enter a valid 10-digit mobile number';

export const mobileInputProps = {
  type: 'tel' as const,
  inputMode: 'numeric' as const,
  maxLength: 10,
};

export function mobileNumberRules(options?: { required?: string | boolean }): RegisterOptions {
  if (options?.required) {
    return {
      required: typeof options.required === 'string' ? options.required : 'Mobile number is required',
      pattern: { value: MOBILE_NUMBER_PATTERN, message: MOBILE_NUMBER_ERROR },
      minLength: { value: 10, message: MOBILE_NUMBER_ERROR },
      maxLength: { value: 10, message: MOBILE_NUMBER_ERROR },
    };
  }

  return {
    validate: (value: string) => {
      const trimmed = (value ?? '').trim();
      if (!trimmed) return true;
      return MOBILE_NUMBER_PATTERN.test(trimmed) || MOBILE_NUMBER_ERROR;
    },
  };
}
