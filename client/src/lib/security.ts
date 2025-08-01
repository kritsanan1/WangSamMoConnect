// Client-side security utilities

// XSS Protection
export function sanitizeHTML(input: string): string {
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
}

// Input validation patterns
export const validationPatterns = {
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  phone: /^[0-9\-\+\(\)\s]{8,15}$/,
  thaiText: /^[\u0E00-\u0E7F\s\d\-.,!?()]+$/,
  englishText: /^[a-zA-Z\s\d\-.,!?()]+$/,
  alphanumeric: /^[a-zA-Z0-9]+$/,
  salary: /^[0-9,]+$/,
  url: /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/
};

// Form validation utilities
export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  custom?: (value: any) => string | null;
}

export interface ValidationSchema {
  [key: string]: ValidationRule;
}

export function validateForm(data: Record<string, any>, schema: ValidationSchema): {
  isValid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  for (const [field, rule] of Object.entries(schema)) {
    const value = data[field];

    // Required field validation
    if (rule.required && (!value || (typeof value === 'string' && value.trim() === ''))) {
      errors[field] = 'ฟิลด์นี้จำเป็นต้องกรอก';
      continue;
    }

    // Skip other validations if field is empty and not required
    if (!value || (typeof value === 'string' && value.trim() === '')) {
      continue;
    }

    // Length validations
    if (rule.minLength && value.length < rule.minLength) {
      errors[field] = `ต้องมีอย่างน้อย ${rule.minLength} ตัวอักษร`;
      continue;
    }

    if (rule.maxLength && value.length > rule.maxLength) {
      errors[field] = `ต้องไม่เกิน ${rule.maxLength} ตัวอักษร`;
      continue;
    }

    // Pattern validation
    if (rule.pattern && !rule.pattern.test(value)) {
      errors[field] = 'รูปแบบข้อมูลไม่ถูกต้อง';
      continue;
    }

    // Custom validation
    if (rule.custom) {
      const customError = rule.custom(value);
      if (customError) {
        errors[field] = customError;
        continue;
      }
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

// Job form validation schemas
export const jobSearchSchema: ValidationSchema = {
  jobTitle: {
    maxLength: 100,
    pattern: validationPatterns.thaiText
  },
  location: {
    maxLength: 100,
    pattern: validationPatterns.thaiText
  }
};

export const jobApplicationSchema: ValidationSchema = {
  firstName: {
    required: true,
    minLength: 2,
    maxLength: 50,
    pattern: validationPatterns.thaiText
  },
  lastName: {
    required: true,
    minLength: 2,
    maxLength: 50,
    pattern: validationPatterns.thaiText
  },
  email: {
    required: true,
    pattern: validationPatterns.email,
    maxLength: 255
  },
  phone: {
    required: true,
    pattern: validationPatterns.phone,
    minLength: 8,
    maxLength: 15
  },
  coverLetter: {
    maxLength: 1000,
    pattern: validationPatterns.thaiText
  }
};

export const jobPostingSchema: ValidationSchema = {
  title: {
    required: true,
    minLength: 5,
    maxLength: 100,
    pattern: validationPatterns.thaiText
  },
  description: {
    required: true,
    minLength: 50,
    maxLength: 2000,
    pattern: validationPatterns.thaiText
  },
  requirements: {
    required: true,
    minLength: 20,
    maxLength: 1000,
    pattern: validationPatterns.thaiText
  },
  responsibilities: {
    required: true,
    minLength: 20,
    maxLength: 1000,
    pattern: validationPatterns.thaiText
  },
  location: {
    required: true,
    minLength: 3,
    maxLength: 100,
    pattern: validationPatterns.thaiText
  },
  salaryMin: {
    required: true,
    custom: (value) => {
      const num = Number(value);
      if (isNaN(num) || num < 0 || num > 1000000) {
        return 'เงินเดือนต้องเป็นตัวเลขระหว่าง 0 - 1,000,000';
      }
      return null;
    }
  },
  salaryMax: {
    required: true,
    custom: (value) => {
      const num = Number(value);
      if (isNaN(num) || num < 0 || num > 1000000) {
        return 'เงินเดือนต้องเป็นตัวเลขระหว่าง 0 - 1,000,000';
      }
      return null;
    }
  }
};

// CSRF Token management
export class CSRFManager {
  private static token: string | null = null;

  static async getToken(): Promise<string> {
    if (!this.token) {
      try {
        const response = await fetch('/api/csrf-token');
        const data = await response.json();
        this.token = data.token;
      } catch (error) {
        // Fallback - generate client-side token
        this.token = this.generateClientToken();
      }
    }
    return this.token;
  }

  static setToken(token: string): void {
    this.token = token;
  }

  static clearToken(): void {
    this.token = null;
  }

  private static generateClientToken(): string {
    return btoa(Math.random().toString(36) + Date.now().toString(36));
  }

  static async addToRequest(headers: Record<string, string> = {}): Promise<Record<string, string>> {
    const token = await this.getToken();
    return {
      ...headers,
      'X-CSRF-Token': token
    };
  }
}

// Content Security Policy helpers
export function isAllowedURL(url: string): boolean {
  try {
    const parsedURL = new URL(url);
    const allowedDomains = [
      'localhost',
      '127.0.0.1',
      '0.0.0.0',
      window.location.hostname,
      'api.replit.com',
      'replit.com',
      'fonts.googleapis.com',
      'fonts.gstatic.com'
    ];

    return allowedDomains.some(domain => 
      parsedURL.hostname === domain || 
      parsedURL.hostname.endsWith('.' + domain)
    );
  } catch {
    return false;
  }
}

// Secure local storage wrapper
export class SecureStorage {
  private static prefix = 'wangsam_';

  static setItem(key: string, value: any): void {
    try {
      const serialized = JSON.stringify({
        data: value,
        timestamp: Date.now(),
        checksum: this.generateChecksum(value)
      });
      localStorage.setItem(this.prefix + key, serialized);
    } catch (error) {
      console.error('Failed to save to secure storage:', error);
    }
  }

  static getItem(key: string): any {
    try {
      const stored = localStorage.getItem(this.prefix + key);
      if (!stored) return null;

      const parsed = JSON.parse(stored);
      
      // Verify checksum
      if (this.generateChecksum(parsed.data) !== parsed.checksum) {
        this.removeItem(key);
        return null;
      }

      // Check if data is too old (24 hours)
      if (Date.now() - parsed.timestamp > 24 * 60 * 60 * 1000) {
        this.removeItem(key);
        return null;
      }

      return parsed.data;
    } catch (error) {
      console.error('Failed to read from secure storage:', error);
      return null;
    }
  }

  static removeItem(key: string): void {
    localStorage.removeItem(this.prefix + key);
  }

  static clear(): void {
    const keys = Object.keys(localStorage);
    keys.forEach(key => {
      if (key.startsWith(this.prefix)) {
        localStorage.removeItem(key);
      }
    });
  }

  private static generateChecksum(data: any): string {
    return btoa(JSON.stringify(data)).slice(0, 16);
  }
}