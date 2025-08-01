import { describe, it, expect, vi, beforeEach } from 'vitest';
import request from 'supertest';
import express from 'express';
import { registerRoutes } from '../routes';

// Mock storage
const mockStorage = {
  getFeaturedJobs: vi.fn(),
  getJobs: vi.fn(),
  getJobById: vi.fn(),
  createJob: vi.fn(),
  getUser: vi.fn(),
  upsertUser: vi.fn(),
};

// Mock auth middleware
const mockIsAuthenticated = (req: any, res: any, next: any) => {
  req.user = { claims: { sub: 'user-1' } };
  next();
};

vi.mock('../storage', () => ({
  storage: mockStorage,
}));

vi.mock('../replitAuth', () => ({
  setupAuth: vi.fn(),
  isAuthenticated: mockIsAuthenticated,
}));

describe('API Routes', () => {
  let app: express.Application;

  beforeEach(async () => {
    app = express();
    app.use(express.json());
    
    // Setup routes
    await registerRoutes(app);
    
    vi.clearAllMocks();
  });

  describe('GET /api/jobs/featured', () => {
    it('should return featured jobs successfully', async () => {
      const mockJobs = [
        {
          id: 'job-1',
          title: 'พนักงานขายเสื้อผ้า',
          company: 'ห้างสรรพสินค้าวังสามหมอ',
          location: 'วังสามหมอ, นครปฐม',
          salary: '15,000 - 22,000 บาท',
          jobType: 'งานประจำ',
          postedDate: '2 ชั่วโมงที่แล้ว',
          isUrgent: true,
        },
      ];

      mockStorage.getFeaturedJobs.mockResolvedValue(mockJobs);

      const response = await request(app)
        .get('/api/jobs/featured')
        .expect(200);

      expect(response.body).toEqual(mockJobs);
      expect(mockStorage.getFeaturedJobs).toHaveBeenCalledWith(6);
    });

    it('should handle custom limit parameter', async () => {
      mockStorage.getFeaturedJobs.mockResolvedValue([]);

      await request(app)
        .get('/api/jobs/featured?limit=10')
        .expect(200);

      expect(mockStorage.getFeaturedJobs).toHaveBeenCalledWith(10);
    });

    it('should return mock data when storage fails', async () => {
      mockStorage.getFeaturedJobs.mockRejectedValue(new Error('Database error'));

      const response = await request(app)
        .get('/api/jobs/featured')
        .expect(200);

      expect(response.body).toHaveLength(2);
      expect(response.body[0].title).toBe('พนักงานขายเสื้อผ้า');
    });
  });

  describe('GET /api/jobs', () => {
    it('should return jobs with filters', async () => {
      const mockJobs = [
        {
          id: 'job-1',
          title: 'พนักงานขายเสื้อผ้า',
          location: 'วังสามหมอ, นครปฐม',
          jobType: 'full_time',
          industry: 'retail',
        },
      ];

      mockStorage.getJobs.mockResolvedValue(mockJobs);

      const response = await request(app)
        .get('/api/jobs?location=วังสามหมอ&jobType=full_time&industry=retail')
        .expect(200);

      expect(response.body).toEqual(mockJobs);
      expect(mockStorage.getJobs).toHaveBeenCalledWith({
        location: 'วังสามหมอ',
        jobType: 'full_time',
        industry: 'retail',
        salaryMin: undefined,
        salaryMax: undefined,
        searchQuery: undefined,
      });
    });

    it('should handle salary range filters', async () => {
      mockStorage.getJobs.mockResolvedValue([]);

      await request(app)
        .get('/api/jobs?salaryMin=15000&salaryMax=25000')
        .expect(200);

      expect(mockStorage.getJobs).toHaveBeenCalledWith({
        location: undefined,
        jobType: undefined,
        industry: undefined,
        salaryMin: 15000,
        salaryMax: 25000,
        searchQuery: undefined,
      });
    });

    it('should handle search query', async () => {
      mockStorage.getJobs.mockResolvedValue([]);

      await request(app)
        .get('/api/jobs?q=พนักงานขาย')
        .expect(200);

      expect(mockStorage.getJobs).toHaveBeenCalledWith({
        location: undefined,
        jobType: undefined,
        industry: undefined,
        salaryMin: undefined,
        salaryMax: undefined,
        searchQuery: 'พนักงานขาย',
      });
    });

    it('should handle storage errors', async () => {
      mockStorage.getJobs.mockRejectedValue(new Error('Database error'));

      const response = await request(app)
        .get('/api/jobs')
        .expect(500);

      expect(response.body.message).toBe('Failed to fetch jobs');
    });
  });

  describe('GET /api/jobs/:id', () => {
    it('should return job by id', async () => {
      const mockJob = {
        id: 'job-1',
        title: 'พนักงานขายเสื้อผ้า',
        description: 'รับสมัครพนักงานขาย',
        location: 'วังสามหมอ, นครปฐม',
      };

      mockStorage.getJobById.mockResolvedValue(mockJob);

      const response = await request(app)
        .get('/api/jobs/job-1')
        .expect(200);

      expect(response.body).toEqual(mockJob);
      expect(mockStorage.getJobById).toHaveBeenCalledWith('job-1');
    });

    it('should return 404 when job not found', async () => {
      mockStorage.getJobById.mockResolvedValue(undefined);

      const response = await request(app)
        .get('/api/jobs/nonexistent')
        .expect(404);

      expect(response.body.message).toBe('Job not found');
    });

    it('should handle storage errors', async () => {
      mockStorage.getJobById.mockRejectedValue(new Error('Database error'));

      const response = await request(app)
        .get('/api/jobs/job-1')
        .expect(500);

      expect(response.body.message).toBe('Failed to fetch job');
    });
  });

  describe('POST /api/jobs', () => {
    it('should create job successfully when authenticated', async () => {
      const jobData = {
        title: 'พนักงานขายเสื้อผ้า',
        description: 'รับสมัครพนักงานขาย',
        requirements: 'จบม.6 ขึ้นไป',
        responsibilities: 'ดูแลลูกค้า',
        location: 'วังสามหมอ, นครปฐม',
        jobType: 'full_time',
        industry: 'retail',
        salaryMin: 15000,
        salaryMax: 22000,
        benefits: ['ค่าคอมมิชชั่น'],
        isActive: true,
        isPremium: false,
      };

      const mockCreatedJob = {
        id: 'job-1',
        employerId: 'user-1',
        ...jobData,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockStorage.createJob.mockResolvedValue(mockCreatedJob);

      const response = await request(app)
        .post('/api/jobs')
        .send(jobData)
        .expect(201);

      expect(response.body).toEqual(mockCreatedJob);
      expect(mockStorage.createJob).toHaveBeenCalledWith({
        ...jobData,
        employerId: 'user-1',
      });
    });

    it('should handle validation errors', async () => {
      const invalidJobData = {
        title: '', // Invalid: empty title
        description: 'รับสมัครพนักงานขาย',
      };

      const response = await request(app)
        .post('/api/jobs')
        .send(invalidJobData)
        .expect(500);

      expect(response.body.message).toBe('Failed to create job');
    });

    it('should handle storage errors', async () => {
      const jobData = {
        title: 'พนักงานขายเสื้อผ้า',
        description: 'รับสมัครพนักงานขาย',
        requirements: 'จบม.6 ขึ้นไป',
        responsibilities: 'ดูแลลูกค้า',
        location: 'วังสามหมอ, นครปฐม',
        jobType: 'full_time',
        industry: 'retail',
        salaryMin: 15000,
        salaryMax: 22000,
        benefits: ['ค่าคอมมิชชั่น'],
        isActive: true,
        isPremium: false,
      };

      mockStorage.createJob.mockRejectedValue(new Error('Database error'));

      const response = await request(app)
        .post('/api/jobs')
        .send(jobData)
        .expect(500);

      expect(response.body.message).toBe('Failed to create job');
    });
  });
});