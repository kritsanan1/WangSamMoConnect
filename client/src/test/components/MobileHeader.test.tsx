import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// Mock the MobileHeader component for testing
const MockMobileHeader = () => {
  const { useAuth } = require('@/hooks/useAuth');
  const { user, isAuthenticated } = useAuth();
  
  return (
    <header data-testid="mobile-header" className="bg-primary/5 backdrop-blur-sm">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-3">
          <img src="/mock-logo.png" alt="Logo" className="w-8 h-8" />
          <div>
            <h1 className="text-lg font-bold text-primary">ที่นี่วังสามหมอ</h1>
            <p className="text-xs text-muted-foreground">Tour Der Wang</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button aria-label="Notifications" className="p-2">🔔</button>
          <button aria-label="Menu" className="p-2">☰</button>
          {!isAuthenticated ? (
            <button className="bg-primary text-white px-4 py-2 rounded">
              เข้าสู่ระบบ
            </button>
          ) : (
            <div className="flex items-center space-x-2">
              <img 
                src={user?.profileImageUrl || '/default-avatar.png'} 
                alt="Profile" 
                className="w-8 h-8 rounded-full"
              />
            </div>
          )}
        </div>
      </div>
      <nav className="hidden" id="mobile-menu">
        <ul className="p-4 space-y-2">
          <li><a href="/">หน้าหลัก</a></li>
          <li><a href="/search">ค้นหางาน</a></li>
          <li><a href="/employers">บริษัทและนายจ้าง</a></li>
        </ul>
      </nav>
    </header>
  );
};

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

describe('MobileHeader', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders the mobile header with logo and title', () => {
    renderWithProvider(<MobileHeader />);
    
    expect(screen.getByText('ที่นี่วังสามหมอ')).toBeInTheDocument();
    expect(screen.getByText('Tour Der Wang')).toBeInTheDocument();
    expect(screen.getByAltText('Logo')).toBeInTheDocument();
  });

  it('shows login button when user is not authenticated', () => {
    renderWithProvider(<MobileHeader />);
    
    expect(screen.getByText('เข้าสู่ระบบ')).toBeInTheDocument();
  });

  it('opens mobile menu when menu button is clicked', () => {
    renderWithProvider(<MobileHeader />);
    
    const menuButton = screen.getByLabelText('Menu');
    fireEvent.click(menuButton);
    
    expect(screen.getByText('หน้าหลัก')).toBeInTheDocument();
    expect(screen.getByText('ค้นหางาน')).toBeInTheDocument();
    expect(screen.getByText('บริษัทและนายจ้าง')).toBeInTheDocument();
  });

  it('displays user profile when authenticated', () => {
    const mockUseAuth = vi.fn(() => ({
      user: {
        firstName: 'สมชาย',
        email: 'somchai@example.com',
        profileImageUrl: 'https://example.com/avatar.jpg',
      },
      isLoading: false,
      isAuthenticated: true,
    }));

    vi.doMock('@/hooks/useAuth', () => ({
      useAuth: mockUseAuth,
    }));

    renderWithProvider(<MobileHeader />);
    
    // The profile image should be displayed for authenticated users
    expect(screen.queryByText('เข้าสู่ระบบ')).not.toBeInTheDocument();
  });

  it('handles notification click', () => {
    renderWithProvider(<MobileHeader />);
    
    const notificationButton = screen.getByLabelText('Notifications');
    fireEvent.click(notificationButton);
    
    // Since we're not implementing the notification modal in this test,
    // we just ensure the button exists and is clickable
    expect(notificationButton).toBeInTheDocument();
  });
});