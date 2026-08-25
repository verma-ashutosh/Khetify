import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { JobDetails } from '../modules/farmer/JobDetails';
import { AppProvider } from '../state/AppContext';

describe('JobDetails Component Tests', () => {
  it('validates area input and enables "Find Services" only when valid area > 0', () => {
    const handleFindServices = vi.fn();

    render(
      <AppProvider>
        <JobDetails onFindServices={handleFindServices} />
      </AppProvider>
    );

    const input = screen.getByPlaceholderText(/e.g. 2/i) as HTMLInputElement;
    const submitButton = screen.getByRole('button', { name: /find services/i });

    // Initially 2 acres is valid
    expect(submitButton).not.toBeDisabled();

    // Set invalid area (0 acres)
    fireEvent.change(input, { target: { value: '0' } });
    expect(submitButton).toBeDisabled();

    // Set valid area (3.5 acres)
    fireEvent.change(input, { target: { value: '3.5' } });
    expect(submitButton).not.toBeDisabled();

    fireEvent.click(submitButton);
    expect(handleFindServices).toHaveBeenCalledTimes(1);
  });
});
