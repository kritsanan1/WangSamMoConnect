import {
  users,
  jobs,
  jobSeekerProfiles,
  employerProfiles,
  jobApplications,
  savedJobs,
  tourismAttractions,
  type User,
  type UpsertUser,
  type Job,
  type JobSeekerProfile,
  type EmployerProfile,
  type JobApplication,
  type SavedJob,
  type TourismAttraction,
  type InsertJob,
  type InsertJobSeekerProfile,
  type InsertEmployerProfile,
  type InsertJobApplication,
  type InsertSavedJob,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, or, ilike, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Job operations
  getJobs(filters?: {
    location?: string;
    jobType?: string;
    industry?: string;
    salaryMin?: number;
    salaryMax?: number;
    searchQuery?: string;
  }): Promise<Job[]>;
  getJobById(id: string): Promise<Job | undefined>;
  createJob(job: InsertJob): Promise<Job>;
  updateJob(id: string, updates: Partial<InsertJob>): Promise<Job>;
  deleteJob(id: string): Promise<void>;
  getFeaturedJobs(limit?: number): Promise<Job[]>;
  
  // Job seeker profile operations
  getJobSeekerProfile(userId: string): Promise<JobSeekerProfile | undefined>;
  createJobSeekerProfile(profile: InsertJobSeekerProfile): Promise<JobSeekerProfile>;
  updateJobSeekerProfile(userId: string, updates: Partial<InsertJobSeekerProfile>): Promise<JobSeekerProfile>;
  
  // Employer profile operations
  getEmployerProfile(userId: string): Promise<EmployerProfile | undefined>;
  createEmployerProfile(profile: InsertEmployerProfile): Promise<EmployerProfile>;
  updateEmployerProfile(userId: string, updates: Partial<InsertEmployerProfile>): Promise<EmployerProfile>;
  
  // Job application operations
  getJobApplications(jobId?: string, applicantId?: string): Promise<JobApplication[]>;
  createJobApplication(application: InsertJobApplication): Promise<JobApplication>;
  updateJobApplicationStatus(id: string, status: string): Promise<JobApplication>;
  
  // Saved jobs operations
  getSavedJobs(userId: string): Promise<SavedJob[]>;
  saveJob(savedJob: InsertSavedJob): Promise<SavedJob>;
  unsaveJob(userId: string, jobId: string): Promise<void>;
  
  // Tourism operations
  getTourismAttractions(): Promise<TourismAttraction[]>;
}

export class DatabaseStorage implements IStorage {
  // User operations (mandatory for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    try {
      const [user] = await db
        .insert(users)
        .values(userData)
        .onConflictDoUpdate({
          target: users.id,
          set: {
            ...userData,
            updatedAt: new Date(),
          },
        })
        .returning();
      return user;
    } catch (error) {
      console.log('Database not available, creating mock user for development');
      // Return mock user for development
      return {
        id: userData.id || 'mock-user-id',
        email: userData.email || 'user@example.com',
        firstName: userData.firstName || 'ผู้ใช้',
        lastName: userData.lastName || 'ทดสอบ',
        profileImageUrl: userData.profileImageUrl || null,
        createdAt: new Date(),
        updatedAt: new Date()
      };
    }
  }

  // Job operations
  async getJobs(filters?: {
    location?: string;
    jobType?: string;
    industry?: string;
    salaryMin?: number;
    salaryMax?: number;
    searchQuery?: string;
  }): Promise<Job[]> {
    const conditions = [eq(jobs.isActive, true)];
    
    if (filters) {
      if (filters.location) {
        conditions.push(ilike(jobs.location, `%${filters.location}%`));
      }
      
      if (filters.jobType) {
        conditions.push(eq(jobs.jobType, filters.jobType));
      }
      
      if (filters.industry) {
        conditions.push(eq(jobs.industry, filters.industry));
      }
      
      if (filters.salaryMin) {
        conditions.push(sql`${jobs.salaryMin} >= ${filters.salaryMin}`);
      }
      
      if (filters.salaryMax) {
        conditions.push(sql`${jobs.salaryMax} <= ${filters.salaryMax}`);
      }
      
      if (filters.searchQuery) {
        conditions.push(
          or(
            ilike(jobs.title, `%${filters.searchQuery}%`),
            ilike(jobs.description, `%${filters.searchQuery}%`)
          )
        );
      }
    }
    
    return await db
      .select()
      .from(jobs)
      .where(and(...conditions))
      .orderBy(desc(jobs.createdAt));
  }

  async getJobById(id: string): Promise<Job | undefined> {
    const [job] = await db.select().from(jobs).where(eq(jobs.id, id));
    return job;
  }

  async createJob(job: InsertJob): Promise<Job> {
    const [newJob] = await db.insert(jobs).values(job).returning();
    return newJob;
  }

  async updateJob(id: string, updates: Partial<InsertJob>): Promise<Job> {
    const [updatedJob] = await db
      .update(jobs)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(jobs.id, id))
      .returning();
    return updatedJob;
  }

  async deleteJob(id: string): Promise<void> {
    await db.delete(jobs).where(eq(jobs.id, id));
  }

  async getFeaturedJobs(limit: number = 6): Promise<Job[]> {
    try {
      return await db
        .select()
        .from(jobs)
        .where(and(eq(jobs.isActive, true), eq(jobs.isPremium, true)))
        .orderBy(desc(jobs.createdAt))
        .limit(limit);
    } catch (error) {
      console.log('Database not connected, using mock data for development');
      // Return mock data when database is not available
      return [
        {
          id: '1',
          employerId: 'emp1',
          title: 'พนักงานขายเสื้อผ้า',
          description: 'รับสมัครพนักงานขายเสื้อผ้าสำหรับร้านค้าในเขตวังสามหมอ',
          requirements: 'จบม.6 ขึ้นไป มีประสบการณ์การขาย',
          responsibilities: 'ดูแลลูกค้า จัดเรียงสินค้า',
          location: 'วังสามหมอ, นครปฐม',
          jobType: 'full_time',
          industry: 'retail',
          salaryMin: 15000,
          salaryMax: 22000,
          benefits: ['ค่าคอมมิชชั่น', 'โบนัสประจำปี'],
          isActive: true,
          isPremium: true,
          expiresAt: null,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: '2',
          employerId: 'emp2',
          title: 'เชฟประจำร้านอาหารไทย',
          description: 'ต้องการเชฟที่มีความชำนาญในการทำอาหารไทยพื้นบ้าน',
          requirements: 'มีประสบการณ์ทำอาหารไทย 2 ปีขึ้นไป',
          responsibilities: 'ทำอาหารตามออร์เดอร์ ดูแลครัว',
          location: 'กำแพงแสน, นครปฐม',
          jobType: 'full_time',
          industry: 'food',
          salaryMin: 18000,
          salaryMax: 25000,
          benefits: ['ที่พัก', 'อาหาร 3 มื้อ'],
          isActive: true,
          isPremium: false,
          expiresAt: null,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ];
    }
  }

  // Job seeker profile operations
  async getJobSeekerProfile(userId: string): Promise<JobSeekerProfile | undefined> {
    const [profile] = await db
      .select()
      .from(jobSeekerProfiles)
      .where(eq(jobSeekerProfiles.userId, userId));
    return profile;
  }

  async createJobSeekerProfile(profile: InsertJobSeekerProfile): Promise<JobSeekerProfile> {
    const [newProfile] = await db.insert(jobSeekerProfiles).values(profile).returning();
    return newProfile;
  }

  async updateJobSeekerProfile(
    userId: string,
    updates: Partial<InsertJobSeekerProfile>
  ): Promise<JobSeekerProfile> {
    const [updatedProfile] = await db
      .update(jobSeekerProfiles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(jobSeekerProfiles.userId, userId))
      .returning();
    return updatedProfile;
  }

  // Employer profile operations
  async getEmployerProfile(userId: string): Promise<EmployerProfile | undefined> {
    const [profile] = await db
      .select()
      .from(employerProfiles)
      .where(eq(employerProfiles.userId, userId));
    return profile;
  }

  async createEmployerProfile(profile: InsertEmployerProfile): Promise<EmployerProfile> {
    const [newProfile] = await db.insert(employerProfiles).values(profile).returning();
    return newProfile;
  }

  async updateEmployerProfile(
    userId: string,
    updates: Partial<InsertEmployerProfile>
  ): Promise<EmployerProfile> {
    const [updatedProfile] = await db
      .update(employerProfiles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(employerProfiles.userId, userId))
      .returning();
    return updatedProfile;
  }

  // Job application operations
  async getJobApplications(jobId?: string, applicantId?: string): Promise<JobApplication[]> {
    const conditions = [];
    
    if (jobId && applicantId) {
      conditions.push(and(eq(jobApplications.jobId, jobId), eq(jobApplications.applicantId, applicantId)));
    } else if (jobId) {
      conditions.push(eq(jobApplications.jobId, jobId));
    } else if (applicantId) {
      conditions.push(eq(jobApplications.applicantId, applicantId));
    }
    
    let query = db.select().from(jobApplications);
    if (conditions.length > 0) {
      query = query.where(conditions[0]);
    }
    
    return await query.orderBy(desc(jobApplications.appliedAt));
  }

  async createJobApplication(application: InsertJobApplication): Promise<JobApplication> {
    const [newApplication] = await db.insert(jobApplications).values(application).returning();
    return newApplication;
  }

  async updateJobApplicationStatus(id: string, status: string): Promise<JobApplication> {
    const [updatedApplication] = await db
      .update(jobApplications)
      .set({ status, updatedAt: new Date() })
      .where(eq(jobApplications.id, id))
      .returning();
    return updatedApplication;
  }

  // Saved jobs operations
  async getSavedJobs(userId: string): Promise<SavedJob[]> {
    return await db
      .select()
      .from(savedJobs)
      .where(eq(savedJobs.userId, userId))
      .orderBy(desc(savedJobs.savedAt));
  }

  async saveJob(savedJob: InsertSavedJob): Promise<SavedJob> {
    const [newSavedJob] = await db.insert(savedJobs).values(savedJob).returning();
    return newSavedJob;
  }

  async unsaveJob(userId: string, jobId: string): Promise<void> {
    await db
      .delete(savedJobs)
      .where(and(eq(savedJobs.userId, userId), eq(savedJobs.jobId, jobId)));
  }

  // Tourism operations
  async getTourismAttractions(): Promise<TourismAttraction[]> {
    return await db
      .select()
      .from(tourismAttractions)
      .orderBy(desc(tourismAttractions.createdAt));
  }
}

export const storage = new DatabaseStorage();
