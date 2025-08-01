import { describe, it, expect, beforeEach } from 'vitest';
import { 
  validateForm, 
  jobSearchSchema, 
  jobApplicationSchema,
  sanitizeHTML,
  SecureStorage,
  CSRFManager
} from '@/lib/security';

describe('Security Utilities', () => {
  describe('Form Validation', () => {
    it('should validate job search form correctly', () => {
      const validData = {
        jobTitle: 'พนักงานขาย',
        location: 'วังสามหมอ'
      };

      const result = validateForm(validData, jobSearchSchema);
      expect(result.isValid).toBe(true);
      expect(Object.keys(result.errors)).toHaveLength(0);
    });

    it('should reject invalid Thai characters in job search', () => {
      const invalidData = {
        jobTitle: '<script>alert("xss")</script>',
        location: 'วังสามหมอ'
      };

      const result = validateForm(invalidData, jobSearchSchema);
      expect(result.isValid).toBe(false);
      expect(result.errors.jobTitle).toBeDefined();
    });

    it('should validate job application form correctly', () => {
      const validData = {
        firstName: 'สมชาย',
        lastName: 'ใจดี',
        email: 'somchai@example.com',
        phone: '0812345678',
        coverLetter: 'ผมสนใจตำแหน่งนี้เพราะ...'
      };

      const result = validateForm(validData, jobApplicationSchema);
      expect(result.isValid).toBe(true);
      expect(Object.keys(result.errors)).toHaveLength(0);
    });

    it('should reject invalid email format', () => {
      const invalidData = {
        firstName: 'สมชาย',
        lastName: 'ใจดี',
        email: 'invalid-email',
        phone: '0812345678'
      };

      const result = validateForm(invalidData, jobApplicationSchema);
      expect(result.isValid).toBe(false);
      expect(result.errors.email).toBeDefined();
    });

    it('should reject invalid phone format', () => {
      const invalidData = {
        firstName: 'สมชาย',
        lastName: 'ใจดี',
        email: 'test@example.com',
        phone: '123' // Too short
      };

      const result = validateForm(invalidData, jobApplicationSchema);
      expect(result.isValid).toBe(false);
      expect(result.errors.phone).toBeDefined();
    });
  });

  describe('HTML Sanitization', () => {
    it('should sanitize dangerous HTML', () => {
      const dangerous = '<script>alert("xss")</script><p>Safe content</p>';
      const sanitized = sanitizeHTML(dangerous);
      
      expect(sanitized).not.toContain('<script>');
      expect(sanitized).toContain('Safe content');
    });

    it('should preserve safe Thai text', () => {
      const thaiText = 'สวัสดีครับ นี่คือข้อความปลอดภัย';
      const sanitized = sanitizeHTML(thaiText);
      
      expect(sanitized).toBe(thaiText);
    });
  });

  describe('Secure Storage', () => {
    beforeEach(() => {
      SecureStorage.clear();
    });

    it('should store and retrieve data correctly', () => {
      const testData = { user: 'test', preferences: ['thai', 'job'] };
      
      SecureStorage.setItem('userData', testData);
      const retrieved = SecureStorage.getItem('userData');
      
      expect(retrieved).toEqual(testData);
    });

    it('should return null for non-existent keys', () => {
      const result = SecureStorage.getItem('nonexistent');
      expect(result).toBeNull();
    });

    it('should handle corrupted data gracefully', () => {
      // Simulate corrupted localStorage
      localStorage.setItem('wangsam_test', 'invalid-json');
      
      const result = SecureStorage.getItem('test');
      expect(result).toBeNull();
    });
  });

  describe('CSRF Manager', () => {
    it('should generate and manage tokens', async () => {
      const token1 = await CSRFManager.getToken();
      const token2 = await CSRFManager.getToken();
      
      expect(token1).toBeDefined();
      expect(token1).toBe(token2); // Should reuse the same token
    });

    it('should add token to request headers', async () => {
      const headers = await CSRFManager.addToRequest({ 'Content-Type': 'application/json' });
      
      expect(headers['X-CSRF-Token']).toBeDefined();
      expect(headers['Content-Type']).toBe('application/json');
    });

    it('should clear token correctly', async () => {
      await CSRFManager.getToken();
      CSRFManager.clearToken();
      
      // Next call should generate a new token
      const newToken = await CSRFManager.getToken();
      expect(newToken).toBeDefined();
    });
  });
});