import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import type { Express } from 'express';

export function setupSecurity(app: Express) {
  // Helmet for security headers
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: [
          "'self'", 
          "'unsafe-inline'", // Required for Tailwind CSS
          "https://fonts.googleapis.com"
        ],
        fontSrc: [
          "'self'",
          "https://fonts.gstatic.com",
          "data:"
        ],
        scriptSrc: [
          "'self'",
          "'unsafe-inline'", // Required for Vite dev
          "'unsafe-eval'", // Required for Vite dev
          "https://unpkg.com" // For any CDN scripts if needed
        ],
        imgSrc: [
          "'self'",
          "data:",
          "https:",
          "blob:"
        ],
        connectSrc: [
          "'self'",
          "ws://localhost:*", // Vite HMR
          "wss://localhost:*",
          "https://api.replit.com", // Replit auth
          "https://replit.com"
        ],
        frameSrc: ["'none'"],
        objectSrc: ["'none'"],
        mediaSrc: ["'self'"],
        workerSrc: ["'self'", "blob:"],
        manifestSrc: ["'self'"]
      },
    },
    // Strict Transport Security
    hsts: {
      maxAge: 31536000, // 1 year
      includeSubDomains: true,
      preload: true
    },
    // X-Frame-Options
    frameguard: { action: 'deny' },
    // X-Content-Type-Options
    noSniff: true,
    // X-XSS-Protection
    xssFilter: true,
    // Referrer Policy
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    // Hide X-Powered-By header
    hidePoweredBy: true
  }));

  // Rate limiting
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per windowMs
    message: {
      error: 'Too many requests from this IP, please try again later.',
      retryAfter: 15 * 60 // 15 minutes in seconds
    },
    standardHeaders: true,
    legacyHeaders: false,
  });

  // API rate limiting - more restrictive
  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 50, // Limit each IP to 50 API requests per windowMs
    message: {
      error: 'Too many API requests from this IP, please try again later.',
      retryAfter: 15 * 60
    },
    standardHeaders: true,
    legacyHeaders: false,
  });

  // Auth endpoints - even more restrictive
  const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 10, // Limit each IP to 10 auth requests per windowMs
    message: {
      error: 'Too many authentication requests from this IP, please try again later.',
      retryAfter: 15 * 60
    },
    standardHeaders: true,
    legacyHeaders: false,
  });

  // Apply rate limiting
  app.use(limiter);
  app.use('/api/', apiLimiter);
  app.use('/api/auth/', authLimiter);
  app.use('/api/login', authLimiter);
  app.use('/api/logout', authLimiter);

  // CSRF protection middleware
  app.use((req, res, next) => {
    // Add CSRF token to response headers for client-side usage
    const csrfToken = generateCSRFToken();
    res.setHeader('X-CSRF-Token', csrfToken);
    
    // Validate CSRF token for state-changing operations
    if (['POST', 'PUT', 'DELETE', 'PATCH'].includes(req.method)) {
      const clientToken = req.headers['x-csrf-token'] || req.body._csrf;
      if (!clientToken || !validateCSRFToken(clientToken as string)) {
        return res.status(403).json({ 
          error: 'Invalid CSRF token',
          message: 'Request blocked for security reasons'
        });
      }
    }
    
    next();
  });
}

// Simple CSRF token generation and validation
function generateCSRFToken(): string {
  return Buffer.from(Math.random().toString(36) + Date.now().toString(36)).toString('base64');
}

function validateCSRFToken(token: string): boolean {
  try {
    const decoded = Buffer.from(token, 'base64').toString();
    // Simple validation - in production, use more sophisticated validation
    return decoded.length > 10 && /^[a-z0-9]+$/.test(decoded);
  } catch {
    return false;
  }
}

// Input sanitization middleware
export function sanitizeInput(req: any, res: any, next: any) {
  const sanitizeValue = (value: any): any => {
    if (typeof value === 'string') {
      // Basic XSS protection - remove dangerous characters/patterns
      return value
        .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
        .replace(/javascript:/gi, '')
        .replace(/on\w+=/gi, '')
        .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '') // Remove control characters
        .trim();
    } else if (typeof value === 'object' && value !== null) {
      const sanitized: any = Array.isArray(value) ? [] : {};
      for (const key in value) {
        sanitized[key] = sanitizeValue(value[key]);
      }
      return sanitized;
    }
    return value;
  };

  if (req.body) {
    req.body = sanitizeValue(req.body);
  }
  if (req.query) {
    req.query = sanitizeValue(req.query);
  }
  if (req.params) {
    req.params = sanitizeValue(req.params);
  }

  next();
}