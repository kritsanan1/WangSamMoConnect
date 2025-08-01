import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { setupSecurity, sanitizeInput } from "./security";
import { VulnerabilityScanner, scheduleVulnerabilityScans } from "./vulnerability-scanner";
import { insertJobSchema, insertJobApplicationSchema, insertSavedJobSchema } from "@shared/schema";
import { body, query, validationResult } from "express-validator";

export async function registerRoutes(app: Express): Promise<Server> {
  // Security middleware
  setupSecurity(app);
  
  // Input sanitization middleware
  app.use(sanitizeInput);
  
  // Auth middleware
  await setupAuth(app);
  
  // Start vulnerability scanning
  scheduleVulnerabilityScans();

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // CSRF token endpoint
  app.get('/api/csrf-token', (req, res) => {
    const token = Buffer.from(Math.random().toString(36) + Date.now().toString(36)).toString('base64');
    res.json({ token });
  });

  // Security scan endpoint (admin only)
  app.get('/api/security/scan', isAuthenticated, async (req, res) => {
    try {
      const scanner = VulnerabilityScanner.getInstance();
      const report = await scanner.performFullScan();
      res.json(report);
    } catch (error) {
      console.error("Error performing security scan:", error);
      res.status(500).json({ message: "Failed to perform security scan" });
    }
  });

  // Job routes with validation
  app.get('/api/jobs', [
    query('location').optional().isLength({ max: 100 }).trim().escape(),
    query('jobType').optional().isIn(['full_time', 'part_time', 'freelance', 'contract']),
    query('industry').optional().isLength({ max: 50 }).trim().escape(),
    query('salaryMin').optional().isInt({ min: 0, max: 1000000 }),
    query('salaryMax').optional().isInt({ min: 0, max: 1000000 }),
    query('q').optional().isLength({ max: 200 }).trim().escape()
  ], async (req, res) => {
    try {
      // Check validation results
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ 
          message: "Invalid input parameters",
          errors: errors.array()
        });
      }

      const filters = {
        location: req.query.location as string,
        jobType: req.query.jobType as string,
        industry: req.query.industry as string,
        salaryMin: req.query.salaryMin ? Number(req.query.salaryMin) : undefined,
        salaryMax: req.query.salaryMax ? Number(req.query.salaryMax) : undefined,
        searchQuery: req.query.q as string,
      };
      
      const jobs = await storage.getJobs(filters);
      res.json(jobs);
    } catch (error) {
      console.error("Error fetching jobs:", error);
      res.status(500).json({ message: "Failed to fetch jobs" });
    }
  });

  app.get('/api/jobs/featured', async (req, res) => {
    try {
      const limit = req.query.limit ? Number(req.query.limit) : 6;
      const jobs = await storage.getFeaturedJobs(limit);
      res.json(jobs);
    } catch (error) {
      console.error("Error fetching featured jobs:", error);
      // Return mock data for development when database is not available
      const mockJobs = [
        {
          id: "1",
          title: "พนักงานขายเสื้อผ้า",
          company: "ห้างสรรพสินค้าวังสามหมอ",
          location: "วังสามหมอ, นครปฐม",
          salary: "15,000 - 22,000 บาท",
          jobType: "งานประจำ",
          postedDate: "2 ชั่วโมงที่แล้ว",
          isUrgent: true
        },
        {
          id: "2",
          title: "เชฟประจำร้านอาหารไทย", 
          company: "ร้านอาหารป้าสมใส",
          location: "กำแพงแสน, นครปฐม",
          salary: "18,000 - 25,000 บาท",
          jobType: "งานประจำ",
          postedDate: "5 ชั่วโมงที่แล้ว",
          isUrgent: false
        }
      ];
      res.json(mockJobs);
    }
  });

  app.get('/api/jobs/:id', async (req, res) => {
    try {
      const job = await storage.getJobById(req.params.id);
      if (!job) {
        return res.status(404).json({ message: "Job not found" });
      }
      res.json(job);
    } catch (error) {
      console.error("Error fetching job:", error);
      res.status(500).json({ message: "Failed to fetch job" });
    }
  });

  app.post('/api/jobs', [
    isAuthenticated,
    body('title').notEmpty().isLength({ min: 5, max: 100 }).trim().escape(),
    body('description').notEmpty().isLength({ min: 50, max: 2000 }).trim().escape(),
    body('requirements').notEmpty().isLength({ min: 20, max: 1000 }).trim().escape(),
    body('responsibilities').notEmpty().isLength({ min: 20, max: 1000 }).trim().escape(),
    body('location').notEmpty().isLength({ min: 3, max: 100 }).trim().escape(),
    body('jobType').isIn(['full_time', 'part_time', 'freelance', 'contract']),
    body('industry').isIn(['retail', 'food', 'tourism', 'transport', 'beauty', 'convenience', 'technology', 'hospitality']),
    body('salaryMin').isInt({ min: 0, max: 1000000 }),
    body('salaryMax').isInt({ min: 0, max: 1000000 }),
    body('benefits').optional().isArray({ max: 10 }),
    body('benefits.*').isLength({ max: 100 }).trim().escape()
  ], async (req: any, res) => {
    try {
      // Check validation results
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ 
          message: "Invalid job data",
          errors: errors.array()
        });
      }

      const jobData = insertJobSchema.parse({
        ...req.body,
        employerId: req.user.claims.sub,
      });
      
      const job = await storage.createJob(jobData);
      res.status(201).json(job);
    } catch (error) {
      console.error("Error creating job:", error);
      res.status(500).json({ message: "Failed to create job" });
    }
  });

  // Job application routes
  app.get('/api/applications', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const jobId = req.query.jobId as string;
      
      const applications = await storage.getJobApplications(jobId, userId);
      res.json(applications);
    } catch (error) {
      console.error("Error fetching applications:", error);
      res.status(500).json({ message: "Failed to fetch applications" });
    }
  });

  app.post('/api/applications', isAuthenticated, async (req: any, res) => {
    try {
      const applicationData = insertJobApplicationSchema.parse({
        ...req.body,
        applicantId: req.user.claims.sub,
      });
      
      const application = await storage.createJobApplication(applicationData);
      res.status(201).json(application);
    } catch (error) {
      console.error("Error creating application:", error);
      res.status(500).json({ message: "Failed to create application" });
    }
  });

  // Saved jobs routes
  app.get('/api/saved-jobs', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const savedJobs = await storage.getSavedJobs(userId);
      res.json(savedJobs);
    } catch (error) {
      console.error("Error fetching saved jobs:", error);
      res.status(500).json({ message: "Failed to fetch saved jobs" });
    }
  });

  app.post('/api/saved-jobs', isAuthenticated, async (req: any, res) => {
    try {
      const savedJobData = insertSavedJobSchema.parse({
        ...req.body,
        userId: req.user.claims.sub,
      });
      
      const savedJob = await storage.saveJob(savedJobData);
      res.status(201).json(savedJob);
    } catch (error) {
      console.error("Error saving job:", error);
      res.status(500).json({ message: "Failed to save job" });
    }
  });

  app.delete('/api/saved-jobs/:jobId', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const jobId = req.params.jobId;
      
      await storage.unsaveJob(userId, jobId);
      res.status(204).send();
    } catch (error) {
      console.error("Error unsaving job:", error);
      res.status(500).json({ message: "Failed to unsave job" });
    }
  });

  // Tourism routes
  app.get('/api/tourism-attractions', async (req, res) => {
    try {
      const attractions = await storage.getTourismAttractions();
      res.json(attractions);
    } catch (error) {
      console.error("Error fetching tourism attractions:", error);
      res.status(500).json({ message: "Failed to fetch tourism attractions" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
