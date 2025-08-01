import { describe, it, expect, beforeEach, vi } from 'vitest';
import { DatabaseStorage } from '../storage';
import { db } from '../db';

// Mock the database
vi.mock('../db', () => ({
  db: {
    select: vi.fn(),
    insert: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
}));

describe('DatabaseStorage', () => {
  let storage: DatabaseStorage;

  beforeEach(() => {
    storage = new DatabaseStorage();
    vi.clearAllMocks();
  });

  describe('User Operations', () => {
    it('should get user by id', async () => {
      const mockUser = {
        id: 'user-1',
        email: 'test@example.com',
        firstName: 'สมชาย',
        lastName: 'ใจดี',
        profileImageUrl: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const mockSelect = vi.fn().mockReturnValue({
        from: vi.fn().mockReturnValue({
          where: vi.fn().mockResolvedValue([mockUser]),
        }),
      });

      (db.select as any).mockImplementation(mockSelect);

      const result = await storage.getUser('user-1');
      expect(result).toEqual(mockUser);
    });

    it('should upsert user successfully', async () => {
      const userData = {
        id: 'user-1',
        email: 'test@example.com',
        firstName: 'สมชาย',
        lastName: 'ใจดี',
        profileImageUrl: null,
      };

      const mockUser = {
        ...userData,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const mockInsert = vi.fn().mockReturnValue({
        values: vi.fn().mockReturnValue({
          onConflictDoUpdate: vi.fn().mockReturnValue({
            returning: vi.fn().mockResolvedValue([mockUser]),
          }),
        }),
      });

      (db.insert as any).mockImplementation(mockInsert);

      const result = await storage.upsertUser(userData);
      expect(result).toEqual(mockUser);
    });

    it('should handle database errors gracefully', async () => {
      const userData = {
        id: 'user-1',
        email: 'test@example.com',
        firstName: 'สมชาย',
        lastName: 'ใจดี',
        profileImageUrl: null,
      };

      // Mock database error
      (db.insert as any).mockImplementation(() => {
        throw new Error('Database connection failed');
      });

      const result = await storage.upsertUser(userData);
      
      // Should return mock user on error
      expect(result.id).toBe('user-1');
      expect(result.email).toBe('test@example.com');
      expect(result.firstName).toBe('สมชาย');
    });
  });

  describe('Job Operations', () => {
    it('should get featured jobs successfully', async () => {
      const mockJobs = [
        {
          id: 'job-1',
          employerId: 'emp-1',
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
          isPremium: true,
          expiresAt: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      const mockSelect = vi.fn().mockReturnValue({
        from: vi.fn().mockReturnValue({
          where: vi.fn().mockReturnValue({
            orderBy: vi.fn().mockReturnValue({
              limit: vi.fn().mockResolvedValue(mockJobs),
            }),
          }),
        }),
      });

      (db.select as any).mockImplementation(mockSelect);

      const result = await storage.getFeaturedJobs(6);
      expect(result).toEqual(mockJobs);
      expect(result).toHaveLength(1);
    });

    it('should return mock data when database fails', async () => {
      // Mock database error
      (db.select as any).mockImplementation(() => {
        throw new Error('Database connection failed');
      });

      const result = await storage.getFeaturedJobs(6);
      
      // Should return mock data
      expect(result).toHaveLength(2);
      expect(result[0].title).toBe('พนักงานขายเสื้อผ้า');
      expect(result[1].title).toBe('เชฟประจำร้านอาหารไทย');
    });

    it('should create job successfully', async () => {
      const jobData = {
        employerId: 'emp-1',
        title: 'พนักงานขายเสื้อผ้า',
        description: 'รับสมัครพนักงานขาย',
        requirements: 'จบม.6 ขึ้นไป',
        responsibilities: 'ดูแลลูกค้า',
        location: 'วังสามหมอ, นครปฐม',
        jobType: 'full_time' as const,
        industry: 'retail' as const,
        salaryMin: 15000,
        salaryMax: 22000,
        benefits: ['ค่าคอมมิชชั่น'],
        isActive: true,
        isPremium: false,
      };

      const mockJob = {
        id: 'job-1',
        ...jobData,
        expiresAt: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const mockInsert = vi.fn().mockReturnValue({
        values: vi.fn().mockReturnValue({
          returning: vi.fn().mockResolvedValue([mockJob]),
        }),
      });

      (db.insert as any).mockImplementation(mockInsert);

      const result = await storage.createJob(jobData);
      expect(result).toEqual(mockJob);
    });

    it('should search jobs with filters', async () => {
      const filters = {
        location: 'วังสามหมอ',
        jobType: 'full_time',
        industry: 'retail',
        salaryMin: 15000,
        salaryMax: 25000,
        searchQuery: 'พนักงานขาย',
      };

      const mockJobs = [
        {
          id: 'job-1',
          employerId: 'emp-1',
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
          expiresAt: null,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ];

      const mockSelect = vi.fn().mockReturnValue({
        from: vi.fn().mockReturnValue({
          where: vi.fn().mockReturnValue({
            orderBy: vi.fn().mockResolvedValue(mockJobs),
          }),
        }),
      });

      (db.select as any).mockImplementation(mockSelect);

      const result = await storage.getJobs(filters);
      expect(result).toEqual(mockJobs);
    });
  });
});