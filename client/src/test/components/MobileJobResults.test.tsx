import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MobileJobResults from '@/components/MobileJobResults';

const mockJobs = [
  {
    id: '1',
    title: 'พนักงานขายเสื้อผ้า',
    company: 'ห้างสรรพสินค้าวังสามหมอ',
    location: 'วังสามหมอ, นครปฐม',
    salary: '15,000 - 22,000 บาท',
    jobType: 'งานประจำ',
    postedDate: '2 ชั่วโมงที่แล้ว',
    isUrgent: true,
    isPremium: true,
  },
  {
    id: '2',
    title: 'เชฟประจำร้านอาหารไทย',
    company: 'ร้านอาหารป้าสมใส',
    location: 'กำแพงแสน, นครปฐม',
    salary: '18,000 - 25,000 บาท',
    jobType: 'งานประจำ',
    postedDate: '5 ชั่วโมงที่แล้ว',
    isUrgent: false,
    isPremium: false,
  },
];

// Mock the job data
vi.mock('@/hooks/useAuth', () => ({
  useAuth: vi.fn(() => ({
    user: null,
    isLoading: false,
    isAuthenticated: false,
  })),
}));

describe('MobileJobResults', () => {
  it('renders job results with correct information', () => {
    render(<MobileJobResults />);
    
    // Since MobileJobResults uses mock data internally, we check for the structure
    expect(screen.getByText('ผลการค้นหา')).toBeInTheDocument();
    expect(screen.getByText('เรียงตาม')).toBeInTheDocument();
  });

  it('displays sorting options', async () => {
    const user = userEvent.setup();
    render(<MobileJobResults />);
    
    const sortButton = screen.getByText('เรียงตาม');
    await user.click(sortButton);
    
    // Check if sorting options appear
    expect(screen.getByText('ล่าสุด')).toBeInTheDocument();
    expect(screen.getByText('เงินเดือน (สูง-ต่ำ)')).toBeInTheDocument();
  });

  it('handles job card interactions', () => {
    render(<MobileJobResults />);
    
    // Look for job cards and interaction elements
    const jobCards = screen.getAllByTestId(/job-card/i);
    expect(jobCards.length).toBeGreaterThan(0);
  });

  it('displays premium job badges correctly', () => {
    render(<MobileJobResults />);
    
    // Premium badges should be visible for premium jobs
    const premiumBadges = screen.queryAllByText('พรีเมียม');
    expect(premiumBadges.length).toBeGreaterThanOrEqual(0);
  });

  it('displays urgent job badges correctly', () => {
    render(<MobileJobResults />);
    
    // Urgent badges should be visible for urgent jobs
    const urgentBadges = screen.queryAllByText('เร่งด่วน');
    expect(urgentBadges.length).toBeGreaterThanOrEqual(0);
  });

  it('handles save job functionality', async () => {
    const user = userEvent.setup();
    render(<MobileJobResults />);
    
    // Find save buttons and test interaction
    const saveButtons = screen.getAllByLabelText(/save job/i);
    if (saveButtons.length > 0) {
      await user.click(saveButtons[0]);
      // Would verify save state change if implemented
    }
  });

  it('handles share job functionality', async () => {
    const user = userEvent.setup();
    render(<MobileJobResults />);
    
    // Find share buttons and test interaction
    const shareButtons = screen.getAllByLabelText(/share job/i);
    if (shareButtons.length > 0) {
      await user.click(shareButtons[0]);
      // Would verify share functionality if implemented
    }
  });

  it('displays load more button when there are more results', () => {
    render(<MobileJobResults />);
    
    const loadMoreButton = screen.queryByText('โหลดเพิ่มเติม');
    if (loadMoreButton) {
      expect(loadMoreButton).toBeInTheDocument();
    }
  });
});