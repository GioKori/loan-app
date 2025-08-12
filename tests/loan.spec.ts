import { test, expect } from '@playwright/test';
import { LoanPage } from './pages/loanPage';

test.beforeEach(async ({ page }) => {
  const loanPage = new LoanPage(page);
  await loanPage.navigateToLoanPage();
});

test('Loan Flow - Continue button is disabled', async ({ page }) => {
  const loanPage = new LoanPage(page);
  await loanPage.submitLoanApplication();
  await expect(loanPage.loginSubmitButton).toBeDisabled();
});

test('Loan Flow - Success flow', async ({ page }) => {
  const loanPage = new LoanPage(page);
  await loanPage.submitLoanApplication();
  await loanPage.enterLoginCredentials('test', 'test_pass');
  await loanPage.submitLoginForm();

});

test('Loan Flow - Loan amount out of boundaries value', async ({ page }) => {
  const loanPage = new LoanPage(page);
  await loanPage.enterLoanAmount('499');
  await expect(loanPage.loanErrorText).toBeVisible();

  await loanPage.enterLoanAmount('6000');
  await expect(loanPage.loanErrorText).toBeHidden();

  await loanPage.enterLoanAmount('100232');
  await expect(loanPage.loanErrorText).toBeVisible();
});

test('Loan Flow - Verify scroll action', async ({ page }) => {
  const loanPage = new LoanPage(page);
  await loanPage.hoverOverSecondImageOption();
  await expect(loanPage.loanAmountInput).not.toBeInViewport();

  await loanPage.selectSecondImageOption();
  await expect(loanPage.loanAmountInput).toBeInViewport();

  await loanPage.selectFirstImageOption();
  await expect(loanPage.loanAmountInput).toBeInViewport();
});

test('Loan Flow - Verify Period options', async ({ page }) => {
  const loanPage = new LoanPage(page);
  const optionCount = await loanPage.getAvailableLoanPeriods();
  expect(optionCount).toBe(7);
});