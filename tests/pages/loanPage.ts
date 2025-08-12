import { Page, Locator } from '@playwright/test';

export class LoanPage {
    readonly page: Page;

    readonly loanAmountInput: Locator;
    readonly applyLoanButton: Locator;
    readonly loanErrorText: Locator;
    readonly loanPeriodOptions: Locator;

    readonly imageOptionOneButton: Locator;
    readonly imageOptionTwoButton: Locator;

    readonly loginUsernameInput: Locator;
    readonly loginPasswordInput: Locator;
    readonly loginSubmitButton: Locator;
    readonly loginCloseButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.loanAmountInput = page.getByTestId('id-small-loan-calculator-field-amount');
        this.applyLoanButton = page.getByTestId('id-small-loan-calculator-field-apply');
        this.loanErrorText = page.getByTestId('id-small-loan-calculator-field-error');
        this.loanPeriodOptions = page.locator('[data-testid^="ib-small-loan-calculator-button-period-option-"]');
        this.imageOptionOneButton = page.getByTestId('id-image-element-button-image-1');
        this.imageOptionTwoButton = page.getByTestId('id-image-element-button-image-2');
        this.loginUsernameInput = page.getByTestId('login-popup-username-input');
        this.loginPasswordInput = page.getByTestId('login-popup-password-input');
        this.loginSubmitButton = page.getByTestId('login-popup-continue-button');
        this.loginCloseButton = page.getByTestId('login-popup-close-button');
    }

    async navigateToLoanPage() {
        await this.page.goto('https://loan-app.tallinn-learning.ee/small-loan');
    }

    async enterLoanAmount(amount: string) {
        await this.loanAmountInput.fill(amount);
    }

    async submitLoanApplication() {
        await this.applyLoanButton.click();
    }

    async hoverOverSecondImageOption() {
        await this.imageOptionTwoButton.hover();
    }

    async selectSecondImageOption() {
        await this.imageOptionTwoButton.click();
    }

    async selectFirstImageOption() {
        await this.imageOptionOneButton.click();
    }

    async getAvailableLoanPeriods(): Promise<number> {
        return await this.loanPeriodOptions.count();
    }

    async enterLoginCredentials(username: string, password: string) {
        await this.loginUsernameInput.fill(username);
        await this.loginPasswordInput.fill(password);
    }

    async submitLoginForm() {
        await this.loginSubmitButton.click();
    }
}
