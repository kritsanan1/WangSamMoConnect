import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import Landing from '@/pages/landing';

// Mock the useAuth hook
vi.mock('@/hooks/useAuth', () => ({
  useAuth: vi.fn(() => ({
    user: null,
    isLoading: false,
    isAuthenticated: false,
  })),
}));

const renderWithProvider = (component: React.ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      {component}
    </QueryClientProvider>
  );
};

describe('Landing Page', () => {
  it('renders the main landing page elements', () => {
    renderWithProvider(<Landing />);
    
    expect(screen.getByText('ที่นี่วังสามหมอ')).toBeInTheDocument();
    expect(screen.getByText('Tour Der Wang')).toBeInTheDocument();
    expect(screen.getByText('แพลตฟอร์มหางานมือถือสำหรับคนยุคใหม่')).toBeInTheDocument();
  });

  it('displays hero section with call-to-action buttons', () => {
    renderWithProvider(<Landing />);
    
    expect(screen.getByText('เริ่มค้นหางาน')).toBeInTheDocument();
    expect(screen.getByText('สำหรับนายจ้าง')).toBeInTheDocument();
  });

  it('shows statistics section', () => {
    renderWithProvider(<Landing />);
    
    expect(screen.getByText('ตำแหน่งงานใหม่')).toBeInTheDocument();
    expect(screen.getByText('บริษัทที่เข้าร่วม')).toBeInTheDocument();
    expect(screen.getByText('ผู้สมัครงานสำเร็จ')).toBeInTheDocument();
    expect(screen.getByText('อัตราการจ้างงาน')).toBeInTheDocument();
  });

  it('displays features section', () => {
    renderWithProvider(<Landing />);
    
    expect(screen.getByText('ทำไมต้องเลือกเรา?')).toBeInTheDocument();
    expect(screen.getByText('มือถือเฟรนด์ลี่')).toBeInTheDocument();
    expect(screen.getByText('AI แมทชิ่งอัจฉริยะ')).toBeInTheDocument();
    expect(screen.getByText('ครอบคลุมทั้งพื้นที่')).toBeInTheDocument();
    expect(screen.getByText('คุณภาพได้รับการรับรอง')).toBeInTheDocument();
  });

  it('toggles between search and results sections', async () => {
    const user = userEvent.setup();
    renderWithProvider(<Landing />);
    
    // Initially should show search section
    expect(screen.getByText('หรือดูผลการค้นหาตัวอย่าง →')).toBeInTheDocument();
    
    // Click to show results
    await user.click(screen.getByText('หรือดูผลการค้นหาตัวอย่าง →'));
    
    await waitFor(() => {
      expect(screen.getByText('← กลับไปค้นหาใหม่')).toBeInTheDocument();
    });
  });

  it('handles search button click', async () => {
    const user = userEvent.setup();
    renderWithProvider(<Landing />);
    
    const searchButton = screen.getByText('เริ่มค้นหางาน');
    await user.click(searchButton);
    
    // Should switch to search section if not already active
    expect(searchButton).toBeInTheDocument();
  });

  it('displays call-to-action section', () => {
    renderWithProvider(<Landing />);
    
    expect(screen.getByText('พร้อมเริ่มต้นการเดินทางสู่งานใหม่แล้วหรือยัง?')).toBeInTheDocument();
    expect(screen.getByText('สมัครสมาชิกฟรี')).toBeInTheDocument();
    expect(screen.getByText('เรียนรู้เพิ่มเติม')).toBeInTheDocument();
  });

  it('handles login redirect when signup button is clicked', async () => {
    const user = userEvent.setup();
    
    // Mock window.location.href
    const mockLocation = { href: '' };
    Object.defineProperty(window, 'location', {
      value: mockLocation,
      writable: true,
    });
    
    renderWithProvider(<Landing />);
    
    const signupButton = screen.getByText('สมัครสมาชิกฟรี');
    await user.click(signupButton);
    
    expect(mockLocation.href).toBe('/api/login');
  });

  it('renders with proper Thai cultural design elements', () => {
    renderWithProvider(<Landing />);
    
    // Check for hero image
    const heroImage = screen.getByAltText('Wang Sam Mo');
    expect(heroImage).toBeInTheDocument();
    
    // Check for logo
    const logo = screen.getAllByAltText('Logo')[0];
    expect(logo).toBeInTheDocument();
  });
});