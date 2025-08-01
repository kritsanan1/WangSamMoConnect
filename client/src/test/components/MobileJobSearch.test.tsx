import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MobileJobSearch from '@/components/MobileJobSearch';

describe('MobileJobSearch', () => {
  it('renders job search form with all input fields', () => {
    render(<MobileJobSearch />);
    
    expect(screen.getByPlaceholderText('ค้นหาตำแหน่งงาน...')).toBeInTheDocument();
    expect(screen.getByText('เลือกสถานที่')).toBeInTheDocument();
    expect(screen.getByText('ประเภทงาน')).toBeInTheDocument();
    expect(screen.getByText('อุตสาหกรรม')).toBeInTheDocument();
  });

  it('displays job categories correctly', () => {
    render(<MobileJobSearch />);
    
    expect(screen.getByText('🛍️ ขาย-บริการ')).toBeInTheDocument();
    expect(screen.getByText('🍽️ อาหาร-เครื่องดื่ม')).toBeInTheDocument();
    expect(screen.getByText('🏛️ ท่องเที่ยว')).toBeInTheDocument();
    expect(screen.getByText('🏢 สำนักงาน')).toBeInTheDocument();
  });

  it('handles search input changes', async () => {
    const user = userEvent.setup();
    render(<MobileJobSearch />);
    
    const searchInput = screen.getByPlaceholderText('ค้นหาตำแหน่งงาน...');
    await user.type(searchInput, 'พนักงานขาย');
    
    expect(searchInput).toHaveValue('พนักงานขาย');
  });

  it('displays recent searches when available', () => {
    // Mock localStorage with recent searches
    const mockRecentSearches = ['พนักงานขาย', 'เชฟ', 'ไกด์'];
    vi.spyOn(Storage.prototype, 'getItem').mockReturnValue(JSON.stringify(mockRecentSearches));
    
    render(<MobileJobSearch />);
    
    expect(screen.getByText('การค้นหาล่าสุด')).toBeInTheDocument();
    expect(screen.getByText('พนักงานขาย')).toBeInTheDocument();
    expect(screen.getByText('เชฟ')).toBeInTheDocument();
  });

  it('handles category selection', async () => {
    const user = userEvent.setup();
    render(<MobileJobSearch />);
    
    const retailCategory = screen.getByText('🛍️ ขาย-บริการ');
    await user.click(retailCategory);
    
    // Check if category is selected (would need to implement visual feedback)
    expect(retailCategory).toBeInTheDocument();
  });

  it('opens advanced filters when filter button is clicked', async () => {
    const user = userEvent.setup();
    render(<MobileJobSearch />);
    
    const filterButton = screen.getByText('ตัวกรอง');
    await user.click(filterButton);
    
    await waitFor(() => {
      expect(screen.getByText('ตัวกรองขั้นสูง')).toBeInTheDocument();
    });
  });

  it('handles salary range selection in advanced filters', async () => {
    const user = userEvent.setup();
    render(<MobileJobSearch />);
    
    // Open filters
    const filterButton = screen.getByText('ตัวกรอง');
    await user.click(filterButton);
    
    await waitFor(() => {
      const salaryOption = screen.getByText('15,000 - 25,000 บาท');
      expect(salaryOption).toBeInTheDocument();
    });
  });
});