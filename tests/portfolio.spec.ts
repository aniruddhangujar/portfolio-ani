import { expect, test } from '@playwright/test';

const EXPECTED_NAV_LABELS = [
  '01 ABOUT',
  '02 PROJECTS',
  '03 MY JOURNEY',
  '04 SKILLS',
  '05 BUILDING NOW',
  '06 CONTACT',
];

test.describe('Portfolio — Structure, Navigation, Modals, Journey, Skills, Building Now & Contact', () => {
  test('Hero renders headline, internship status, and EXPLORE MY WORK scrolls to #projects', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const hero = page.locator('#hero');
    await expect(hero).toBeVisible();
    await expect(hero).toContainText(/HI,\s*I'M/i);
    await expect(hero).toContainText(/ANI/i);
    await expect(page.locator('body')).toContainText(/OPEN TO INTERNSHIPS/i);

    const exploreBtn = hero.getByRole('button', { name: /EXPLORE MY WORK/i });
    await expect(exploreBtn).toBeVisible();
    await exploreBtn.click();

    await expect
      .poll(async () => {
        return page.evaluate(() => {
          const el = document.getElementById('projects');
          return el ? Math.abs(el.getBoundingClientRect().top) : 9999;
        });
      }, { timeout: 6000 })
      .toBeLessThan(350);
  });

  test('Navbar has exact 6 items in order and no Services or Clients links', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const nav = page.getByRole('navigation', { name: /Primary navigation/i });
    const buttons = nav.locator('button');
    await expect(buttons).toHaveCount(6);

    const texts = (await buttons.allInnerTexts()).map((t) => t.replace(/\s+/g, ' ').trim());
    expect(texts).toEqual(EXPECTED_NAV_LABELS);

    const fullNavText = texts.join(' ').toLowerCase();
    expect(fullNavText).not.toContain('services');
    expect(fullNavText).not.toContain('clients');
  });

  test('Featured projects open modal via mouse and keyboard with valid live/GitHub URLs', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const projectsSection = page.locator('#projects');
    await projectsSection.scrollIntoViewIfNeeded();

    const cardTriggers = projectsSection.locator('[role="button"][aria-label*="project details"]');
    await expect(cardTriggers).toHaveCount(6);

    const cardLabels = await cardTriggers.evaluateAll((els) =>
      els.map((el) => el.getAttribute('aria-label') ?? '')
    );
    expect(cardLabels[0]).toMatch(/CLAYBOUND/i);
    expect(cardLabels[1]).toMatch(/SAPLING GROOVE/i);
    expect(cardLabels[2]).toMatch(/LUXURY HOTEL/i);
    expect(cardLabels[3]).toMatch(/COUNSELDESK/i);
    expect(cardLabels[4]).toMatch(/STIX AI STUDIO/i);
    expect(cardLabels[5]).toMatch(/CIVICLENS AI/i);

    const firstCardTrigger = cardTriggers.first();
    await expect(firstCardTrigger).toBeVisible();
    await firstCardTrigger.click();

    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();

    const links = dialog.locator('a[href^="https://"]');
    expect(await links.count()).toBeGreaterThan(0);

    // Close with Escape keyboard interaction
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    // Open via keyboard Enter on the accessible trigger
    await firstCardTrigger.focus();
    await page.keyboard.press('Enter');
    await expect(dialog).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('Journey section shows exact 3 milestones and remains visible under reduced motion', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const journey = page.locator('#journey');
    await journey.scrollIntoViewIfNeeded();
    await expect(journey).toBeVisible();

    const desktopCards = journey.locator('.journey-desktop .journey-card');
    await expect(desktopCards).toHaveCount(3);

    await expect(journey).toContainText('89.71%');
    await expect(journey).toContainText(/Hertzsoft/i);
    await expect(journey).toContainText(/Star Performer and Outstanding Contributor/i);
    await expect(journey).toContainText(/Xavier Institute of Engineering/i);
    await expect(journey).toContainText(/IN PROGRESS/i);
    await expect(journey).toContainText(/YOU ARE HERE/i);
  });

  test('Skills section renders honest groups without inflated proficiency labels', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const skills = page.locator('#skills');
    await skills.scrollIntoViewIfNeeded();
    await expect(skills).toBeVisible();

    await expect(skills).toContainText(/USED IN MY PROJECTS/i);
    await expect(skills).toContainText(/LEARNED IN COURSEWORK/i);
    await expect(skills).toContainText(/CURRENTLY LEARNING/i);

    const skillsText = (await skills.innerText()).toLowerCase();
    expect(skillsText).not.toContain('expert');
    expect(skillsText).not.toContain('master');
    expect(skillsText).not.toContain('99%');
  });

  test('Building Now section renders BUILDING, LEARNING, and EXPLORING groups', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const building = page.locator('#building');
    await building.scrollIntoViewIfNeeded();
    await expect(building).toBeVisible();

    await expect(building).toContainText(/05 \/\/ BUILDING NOW/i);
    await expect(building).toContainText(/Creature-Collecting Adventure Game/i);
    await expect(building).toContainText(/Personal Portfolio Evolution/i);
    await expect(building).not.toContainText(/Luxury Hotel Website/i);
  });

  test('Contact section has social links, email copy, no phone number, and no inquiry form', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const contact = page.locator('#contact');
    await contact.scrollIntoViewIfNeeded();
    await expect(contact).toBeVisible();

    await expect(contact.locator('a[href*="linkedin.com/in/aniruddhangujar"]')).toBeVisible();
    await expect(contact.locator('a[href*="github.com/aniruddhangujar"]')).toBeVisible();
    await expect(contact.locator('a[href="mailto:aniruddhangujar@gmail.com"]')).toBeVisible();

    const copyButton = contact.getByRole('button', { name: /copy/i });
    await expect(copyButton).toBeVisible();

    // No inquiry form or phone number
    await expect(contact.locator('form')).toHaveCount(0);
    await expect(contact.locator('a[href^="tel:"]')).toHaveCount(0);
  });
});

test.describe('Responsive & Asset Integrity', () => {
  const viewports = [
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'mobile', width: 390, height: 844 },
  ];

  for (const vp of viewports) {
    test(`zero horizontal overflow, console errors, or failed local assets at ${vp.name} (${vp.width}x${vp.height})`, async ({
      page,
    }) => {
      const consoleErrors: string[] = [];
      const failedLocalAssets: string[] = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        }
      });

      page.on('response', (res) => {
        const url = res.url();
        if (url.startsWith('http://127.0.0.1:4173') && res.status() >= 400) {
          failedLocalAssets.push(`${res.status()} ${url}`);
        }
      });

      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/', { waitUntil: 'networkidle' });

      const hasOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth + 1;
      });

      expect(hasOverflow).toBe(false);
      expect(failedLocalAssets).toEqual([]);
      expect(consoleErrors).toEqual([]);
    });
  }
});
