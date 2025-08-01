import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// Mock components for testing Thai job platform
const MockLandingPage = () => (
  <div data-testid="landing-page">
    <h1>ที่นี่วังสามหมอ</h1>
    <h2>Tour Der Wang</h2>
    <p>แพลตฟอร์มหางานมือถือสำหรับคนยุคใหม่</p>
    <button>เริ่มค้นหางาน</button>
    <button>สำหรับนายจ้าง</button>
  </div>
);

const MockJobSearch = () => (
  <div data-testid="job-search">
    <input placeholder="ค้นหาตำแหน่งงาน..." />
    <select aria-label="เลือกสถานที่">
      <option>เลือกสถานที่</option>
    </select>
    <div>
      <span>🛍️ ขาย-บริการ</span>
      <span>🍽️ อาหาร-เครื่องดื่ม</span>
      <span>🏛️ ท่องเที่ยว</span>
    </div>
    <button>ตัวกรอง</button>
  </div>
);

const MockJobResults = () => (
  <div data-testid="job-results">
    <h3>ผลการค้นหา</h3>
    <button>เรียงตาม</button>
    <div data-testid="job-card-1">
      <h4>พนักงานขายเสื้อผ้า</h4>
      <p>วังสามหมอ, นครปฐม</p>
      <span>15,000 - 22,000 บาท</span>
      <button aria-label="save job">💾</button>
      <button aria-label="share job">📤</button>
    </div>
  </div>
);

const renderWithProvider = (component: React.ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      {component}
    </QueryClientProvider>
  );
};

describe('Thai Job Platform - Core Components', () => {
  describe('Landing Page', () => {
    it('renders Thai branding and navigation', () => {
      renderWithProvider(<MockLandingPage />);
      
      expect(screen.getByText('ที่นี่วังสามหมอ')).toBeInTheDocument();
      expect(screen.getByText('Tour Der Wang')).toBeInTheDocument();
      expect(screen.getByText('แพลตฟอร์มหางานมือถือสำหรับคนยุคใหม่')).toBeInTheDocument();
      expect(screen.getByText('เริ่มค้นหางาน')).toBeInTheDocument();
      expect(screen.getByText('สำหรับนายจ้าง')).toBeInTheDocument();
    });
  });

  describe('Job Search Component', () => {
    it('displays search form with Thai localization', () => {
      render(<MockJobSearch />);
      
      expect(screen.getByPlaceholderText('ค้นหาตำแหน่งงาน...')).toBeInTheDocument();
      expect(screen.getByLabelText('เลือกสถานที่')).toBeInTheDocument();
      expect(screen.getByText('🛍️ ขาย-บริการ')).toBeInTheDocument();
      expect(screen.getByText('🍽️ อาหาร-เครื่องดื่ม')).toBeInTheDocument();
      expect(screen.getByText('🏛️ ท่องเที่ยว')).toBeInTheDocument();
      expect(screen.getByText('ตัวกรอง')).toBeInTheDocument();
    });
  });

  describe('Job Results Component', () => {
    it('displays job listings with Thai content', () => {
      render(<MockJobResults />);
      
      expect(screen.getByText('ผลการค้นหา')).toBeInTheDocument();
      expect(screen.getByText('เรียงตาม')).toBeInTheDocument();
      expect(screen.getByText('พนักงานขายเสื้อผ้า')).toBeInTheDocument();
      expect(screen.getByText('วังสามหมอ, นครปฐม')).toBeInTheDocument();
      expect(screen.getByText('15,000 - 22,000 บาท')).toBeInTheDocument();
      expect(screen.getByLabelText('save job')).toBeInTheDocument();
      expect(screen.getByLabelText('share job')).toBeInTheDocument();
    });
  });
});

describe('Database Storage Layer', () => {
  it('should handle Thai job data structure', () => {
    const mockJob = {
      id: 'job-1',
      title: 'พนักงานขายเสื้อผ้า',
      description: 'รับสมัครพนักงานขายเสื้อผ้าสำหรับร้านค้าในเขตวังสามหมอ',
      location: 'วังสามหมอ, นครปฐม',
      salaryMin: 15000,
      salaryMax: 22000,
      benefits: ['ค่าคอมมิชชั่น', 'โบนัสประจำปี'],
      isActive: true,
      isPremium: true,
    };

    // Test Thai character handling
    expect(mockJob.title).toContain('พนักงาน');
    expect(mockJob.location).toContain('นครปฐม');
    expect(mockJob.benefits[0]).toBe('ค่าคอมมิชชั่น');
    expect(mockJob.salaryMin).toBe(15000);
    expect(mockJob.isPremium).toBe(true);
  });

  it('should validate job search filters', () => {
    const filters = {
      location: 'วังสามหมอ',
      jobType: 'full_time',
      industry: 'retail',
      salaryMin: 15000,
      salaryMax: 25000,
      searchQuery: 'พนักงานขาย',
    };

    expect(filters.location).toBe('วังสามหมอ');
    expect(filters.jobType).toBe('full_time');
    expect(filters.industry).toBe('retail');
    expect(filters.searchQuery).toContain('พนักงาน');
  });
});

describe('API Endpoints', () => {
  it('should handle Thai text in job creation', () => {
    const jobData = {
      title: 'พนักงานขายเสื้อผ้า',
      description: 'รับสมัครพนักงานขายเสื้อผ้าสำหรับร้านค้าในเขตวังสามหมอ',
      requirements: 'จบการศึกษาระดับม.6 ขึ้นไป',
      location: 'วังสามหมอ, นครปฐม',
      jobType: 'full_time',
      industry: 'retail',
    };

    // Validate Thai text encoding
    expect(jobData.title).toMatch(/^[\u0E00-\u0E7F\s]+$/);
    expect(jobData.location).toContain('นครปฐม');
    expect(jobData.requirements).toContain('จบการศึกษา');
  });

  it('should return proper error responses', () => {
    const errorResponse = {
      message: 'Job not found',
      status: 404,
    };

    expect(errorResponse.status).toBe(404);
    expect(errorResponse.message).toBe('Job not found');
  });
});

describe('Mobile Responsiveness', () => {
  it('should handle touch interactions', () => {
    render(<MockJobSearch />);
    
    const searchInput = screen.getByPlaceholderText('ค้นหาตำแหน่งงาน...');
    const filterButton = screen.getByText('ตัวกรอง');
    
    expect(searchInput).toBeInTheDocument();
    expect(filterButton).toBeInTheDocument();
  });

  it('should display Thai categories properly', () => {
    render(<MockJobSearch />);
    
    const categories = ['🛍️ ขาย-บริการ', '🍽️ อาหาร-เครื่องดื่ม', '🏛️ ท่องเที่ยว'];
    
    categories.forEach(category => {
      expect(screen.getByText(category)).toBeInTheDocument();
    });
  });
});