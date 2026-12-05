import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

describe('AMA CHULLI App Integration', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.pushState({}, '', '/');
    window.scrollTo = vi.fn();
  });

  it('renders hero, Odia script text, and interactive menu filtering', () => {
    render(<App />);

    expect(
      screen.getByText(/Bringing the Taste of Odisha to Your Home\./i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/ଓଡ଼ିଶାର ଅସଲି ସ୍ୱାଦ, ଏବେ ଆପଣଙ୍କ ଘରେ।/),
    ).toBeInTheDocument();

    // Beverages filter shows Chaas and Jaljira
    const beveragesTab = screen.getByRole('tab', { name: 'Beverages' });
    fireEvent.click(beveragesTab);

    expect(screen.getByText('Chaas')).toBeInTheDocument();
    expect(screen.getByText('Jaljira')).toBeInTheDocument();

    // Pithas filter shows Manda Pitha, Kakara Pitha, Muan Pitha, and Stuffed Idli
    const pithasTab = screen.getByRole('tab', { name: 'Pithas & Snacks' });
    fireEvent.click(pithasTab);

    expect(screen.getAllByText('Manda Pitha').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Kakara Pitha').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Muan Pitha').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Stuffed Idli').length).toBeGreaterThan(0);

    // Traditional Odia Veg Thali lists its specified accompaniments
    expect(screen.getByText(/Badi Chura, Pampada, Salad, Alu Chakata/i)).toBeInTheDocument();
  });

  it('adds items to cart, updates quantities, and generates WhatsApp order on checkout', () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    render(<App />);

    // Add Odia Mutton Curry (appears in Bestsellers & Menu, pick first Add to Cart button)
    const addButtons = screen.getAllByRole('button', { name: /Add to Cart/i });
    fireEvent.click(addButtons[0]);

    // Cart badge should show 1
    expect(screen.getByRole('button', { name: /Open cart with 1 items/i })).toBeInTheDocument();

    // Navigate to Checkout
    const checkoutLinks = screen.getAllByRole('link', { name: 'Checkout' });
    fireEvent.click(checkoutLinks[0]);

    expect(screen.getByRole('heading', { name: /Cart & Checkout/i })).toBeInTheDocument();

    // Fill customer details
    fireEvent.change(screen.getByLabelText(/Full Name/i), {
      target: { value: 'Prakash Behera' },
    });
    fireEvent.change(screen.getByLabelText(/Mobile Number/i), {
      target: { value: '9876543210' },
    });
    fireEvent.change(screen.getByLabelText(/Delivery Address/i), {
      target: { value: '123 Saheed Nagar' },
    });
    fireEvent.change(screen.getByLabelText(/PIN Code/i), {
      target: { value: '751007' },
    });

    // Submit WhatsApp order
    const orderButton = screen.getByRole('button', { name: /Order via WhatsApp/i });
    fireEvent.click(orderButton);

    expect(openSpy).toHaveBeenCalledTimes(1);
    const whatsappUrl = openSpy.mock.calls[0][0] as string;
    expect(whatsappUrl).toContain('https://wa.me/');
    expect(decodeURIComponent(whatsappUrl)).toContain('Prakash Behera');
    expect(decodeURIComponent(whatsappUrl)).toContain('751007');
    expect(screen.getByText(/Order Ready for WhatsApp Confirmation/i)).toBeInTheDocument();

    openSpy.mockRestore();
  });

  it('validates local PIN code serviceability on the homepage', () => {
    render(<App />);

    const pinInput = screen.getByLabelText(/Enter 6-digit PIN code/i);
    fireEvent.change(pinInput, { target: { value: '751007' } });
    fireEvent.click(screen.getByRole('button', { name: /Check Serviceability/i }));

    expect(screen.getByText(/Yes! We deliver to Saheed Nagar/i)).toBeInTheDocument();
  });
});
