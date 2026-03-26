describe('QAuto Social Media and UI Tests', () => {
  
  // This runs before every single test below
  beforeEach(() => {
    // Using the authenticated URL to bypass login prompts
    cy.visit('https://guest:welcome2qauto@qauto.forstudy.space');
  });

  it('should verify the page loaded and shows the Hero title', () => {
    cy.get('h1').should('be.visible').and('contain', 'Do more!');
  });

  it('should find the "Sign up" button in the hero section', () => {
    cy.get('.hero-descriptor_btn')
      .should('be.visible')
      .and('contain', 'Sign up');
  });

  it('should verify the Facebook icon is visible in the footer', () => {
    // Scroll to the footer area first
    cy.get('.contacts_socials').scrollIntoView();
    
    cy.get('a[href*="facebook.com"]')
      .find('.icon-facebook')
      .should('be.visible');
  });

  it('should verify the Telegram icon is visible in the footer', () => {
    cy.get('.contacts_socials').scrollIntoView();

    cy.get('a[href*="t.me"]')
      .find('.icon-telegram')
      .should('be.visible');
  });

  it('should verify the YouTube icon is visible in the footer', () => {
    cy.get('.contacts_socials').scrollIntoView();

    cy.get('a[href*="youtube.com"]')
      .find('.icon-youtube')
      .should('be.visible');
});

  it('should verify the LinkedIn icon is visible in the footer', () => {
    // 1. Ensure the footer section is in view
    cy.get('.contacts_socials').scrollIntoView();

    // 2. Locate the anchor tag that contains 'linkedin.com' in the href
    cy.get('a[href*="linkedin.com"]')
      .should('be.visible')
      // 3. Find the span inside it that has the specific LinkedIn icon class
      .find('.icon-linkedin')
      .should('be.visible');

    // 4. Verify the link opens in a new tab as required for social links
    cy.get('a[href*="linkedin.com"]')
      .should('have.attr', 'target', '_blank');
  });
  it('should verify the website contact link', () => {
  cy.get('.contacts_socials').scrollIntoView();

  // Find the link by its text and href
  cy.get('a.contacts_link')
    .contains('ithillel.ua')
    .should('be.visible')
    .and('have.attr', 'href', 'https://ithillel.ua')
    .and('have.attr', 'target', '_blank');
});
it('should verify the support email contact link', () => {
  cy.get('.contacts_socials').scrollIntoView();

  // Find the email link using the mailto href
  cy.get('a[href="mailto:developer@ithillel.ua"]')
    .should('be.visible')
    .and('contain', 'support@ithillel.ua');
});
});
