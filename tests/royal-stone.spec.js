const { test, expect } = require("@playwright/test");

const EXPECTED_PHONE = "7730851757";
const EXPECTED_EMAIL = "royalstonepolishingservices@gmail.com";
const EXPECTED_INSTAGRAM = "https://www.instagram.com/srinath.nenavath/";

test.describe("Marble Polishing Services — Full Production Suite", () => {
  test("Test 1: Website loads with correct branding, no console errors, and no mixed business names", async ({ page }) => {
    const errors = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto("/");
    await expect(page).toHaveTitle(/Marble Polishing Services/i);
    await expect(page.getByTestId("hero-headline")).toBeVisible();
    await expect(page.getByTestId("site-footer")).toBeVisible();

    const bodyText = await page.locator("body").innerText();
    expect(bodyText).not.toMatch(/ravinder/i);
    expect(errors).toEqual([]);
  });

  test("Test 2: Desktop navigation anchors reach sections without header overlap", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop navigation test runs on desktop viewports");
    await page.goto("/");

    const navChecks = [
      { testId: "nav-link-matcher", sectionId: "matcher" },
      { testId: "nav-link-services", sectionId: "services" },
      { testId: "nav-link-work", sectionId: "work" },
      { testId: "nav-link-contact", sectionId: "contact" },
    ];

    for (const check of navChecks) {
      await page.getByTestId(check.testId).click();
      const section = page.locator(`#${check.sectionId}`);
      await expect(section).toBeVisible();
      const box = await section.locator("h2").first().boundingBox();
      expect(box).not.toBeNull();
      // Sticky navbar is 72px; scroll-margin-top ensures heading is not hidden underneath
      expect(box.y).toBeGreaterThanOrEqual(60);
    }
  });

  test("Test 3: Mobile navigation opens, closes via Escape and selection, and avoids horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/");

    const toggle = page.getByTestId("mobile-menu-toggle");
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByTestId("mobile-menu")).toBeVisible();

    // Escape closes menu
    await page.keyboard.press("Escape");
    await expect(page.getByTestId("mobile-menu")).toBeHidden();

    // Open again and click a navigation link
    await toggle.click();
    await expect(page.getByTestId("mobile-menu")).toBeVisible();
    await page.getByTestId("mobile-nav-link-services").click();
    await expect(page.getByTestId("mobile-menu")).toBeHidden();

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
    expect(overflow).toBe(false);
  });

  test("Test 4: Hero section, CTAs, image load, and interactive finish previewer", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByTestId("hero-headline")).toBeVisible();
    await expect(page.getByTestId("hero-matcher-cta")).toBeVisible();
    await expect(page.getByTestId("hero-estimate-cta")).toBeVisible();

    const previewImg = page.getByTestId("hero-preview-image");
    await expect(previewImg).toBeVisible();
    await expect.poll(async () => {
      return await previewImg.evaluate((img) => img.complete && img.naturalWidth > 0);
    }).toBe(true);

    const finishes = [
      { id: "mirror", label: "Mirror finish", imgPart: "lobby" },
      { id: "satin", label: "Satin finish", imgPart: "white-curtain" },
      { id: "honed", label: "Honed finish", imgPart: "tex-carrara" },
    ];

    for (const finish of finishes) {
      const btn = page.getByTestId(`finish-option-${finish.id}`);
      await btn.click();
      await expect(btn).toHaveAttribute("aria-selected", "true");
      await expect(page.getByTestId("hero-finish-label")).toHaveText(finish.label);
      await expect(previewImg).toHaveAttribute("src", new RegExp(finish.imgPart));
    }
  });

  test("Test 5: Stone matcher covers all 12 stone x condition combinations and generates accurate WhatsApp URL", async ({ page }) => {
    await page.goto("/");

    const stones = ["Italian Marble", "Indian Marble", "Granite", "Kota / Mosaic"];
    const conditions = ["Dull / Matte Finish", "Scratches & Uneven", "Grime & Stains"];
    const slug = (v) => v.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    for (const stone of stones) {
      await page.getByTestId(`matcher-stone-${slug(stone)}`).click();
      for (const condition of conditions) {
        await page.getByTestId(`matcher-condition-${slug(condition)}`).click();
        const treatment = await page.getByTestId("matcher-treatment-title").innerText();
        expect(treatment.trim().length).toBeGreaterThan(5);

        const waHref = await page.getByTestId("matcher-whatsapp-btn").getAttribute("href");
        expect(waHref).toContain("https://wa.me/917730851757?text=");
        const decoded = decodeURIComponent(waHref.split("?text=")[1]);
        expect(decoded).toContain("Marble Polishing Services");
        expect(decoded).toContain(stone);
        expect(decoded).toContain(condition);
        expect(decoded).toContain(treatment.trim());
      }
    }
  });

  test("Test 6: Service explorer has all 18 services, category filters, search, and populates enquiry form", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByTestId("service-count-label")).toContainText("Showing 18 of 18 services");
    await expect(page.locator('[data-testid^="service-card-"]')).toHaveCount(18);

    // Filter by categories
    await page.getByTestId("service-filter-marble-polishing").click();
    await expect(page.locator('[data-testid^="service-card-"]')).toHaveCount(5);

    await page.getByTestId("service-filter-grinding-restoration").click();
    await expect(page.locator('[data-testid^="service-card-"]')).toHaveCount(5);

    await page.getByTestId("service-filter-granite-kota-mosaic").click();
    await expect(page.locator('[data-testid^="service-card-"]')).toHaveCount(3);

    await page.getByTestId("service-filter-cleaning-care").click();
    await expect(page.locator('[data-testid^="service-card-"]')).toHaveCount(5);

    await page.getByTestId("service-filter-all").click();
    await expect(page.locator('[data-testid^="service-card-"]')).toHaveCount(18);

    // Search
    await page.getByTestId("service-search-input").fill("Kota Stone");
    await expect(page.locator('[data-testid^="service-card-"]')).toHaveCount(1);
    await page.getByTestId("service-search-input").fill("");

    // Enquire action populates Contact form
    await page.getByTestId("service-enquire-kota-stone-polishing").click();
    await expect(page.getByTestId("contact-service-select")).toHaveValue("Kota Stone Polishing");

    // Service detail route works
    await page.goto("/services/italian-marble-polishing");
    await expect(page.locator("h1")).toContainText("Italian Marble Polishing");
  });

  test("Test 7: Gallery filters, image loading, Lightbox keyboard navigation, and Before/After slider", async ({ page }) => {
    await page.goto("/");

    // Gallery filter
    await page.getByTestId("gallery-filter-granite").click();
    await expect(page.locator('[data-testid^="gallery-item-"]')).toHaveCount(2);
    await page.getByTestId("gallery-filter-all").click();

    // Open Lightbox & keyboard navigation
    const firstThumb = page.getByTestId("gallery-item-hero-marble");
    await firstThumb.scrollIntoViewIfNeeded();
    await firstThumb.click();
    await expect(page.getByTestId("gallery-lightbox")).toBeVisible();

    await page.keyboard.press("ArrowRight");
    await expect(page.getByTestId("gallery-lightbox")).toContainText("2 /");

    await page.keyboard.press("Escape");
    await expect(page.getByTestId("gallery-lightbox")).toBeHidden();

    // Before/After comparison keyboard interaction
    const sliderHandle = page.getByTestId("before-after-handle-marble-floor");
    await sliderHandle.scrollIntoViewIfNeeded();
    await expect(sliderHandle).toHaveAttribute("aria-valuenow", "50");
    await sliderHandle.focus();
    await page.keyboard.press("ArrowRight");
    await expect(sliderHandle).toHaveAttribute("aria-valuenow", "55");
    await page.keyboard.press("ArrowLeft");
    await expect(sliderHandle).toHaveAttribute("aria-valuenow", "50");
  });

  test("Test 8: Contact form validation, phone rules, safe encoding, and WhatsApp composer", async ({ page }) => {
    await page.goto("/");

    await page.getByTestId("contact-submit-btn").click();
    await expect(page.getByTestId("contact-error-name")).toBeVisible();
    await expect(page.getByTestId("contact-error-location")).toBeVisible();
    await expect(page.getByTestId("contact-error-phone")).not.toBeVisible();
    await expect(page.getByTestId("contact-error-service")).not.toBeVisible();

    // Invalid Indian mobile number rejected
    await page.getByTestId("contact-name-input").fill("Srinath");
    await page.getByTestId("contact-phone-input").fill("5123456789");
    await page.getByTestId("contact-service-select").selectOption("Marble Floor Polishing");
    await page.getByTestId("contact-submit-btn").click();
    await expect(page.getByTestId("contact-error-phone")).toBeVisible();

    // Valid input with special characters
    await page.getByTestId("contact-phone-input").fill("+91 9876543210");
    await page.getByTestId("contact-location-input").fill("Shaikpet");
    await page.getByTestId("contact-area-input").fill("1400");
    await page.getByTestId("contact-email-input").fill("customer@example.com");
    await page.getByTestId("contact-message-input").fill("Hall & dining marble, Yousufguda");

    // Stub window.open so popup blocking never interferes with verification
    await page.evaluate(() => {
      window.__openedUrls = [];
      window.open = (url) => {
        window.__openedUrls.push(url);
        return null;
      };
    });

    await page.getByTestId("contact-submit-btn").click();
    await expect(page.getByTestId("contact-whatsapp-ready")).toBeVisible();

    const readyHref = await page.getByTestId("contact-whatsapp-prepared-link").getAttribute("href");
    expect(readyHref).toContain("https://wa.me/917730851757?text=");
    const decoded = decodeURIComponent(readyHref.split("?text=")[1]);
    expect(decoded).toContain("Srinath");
    expect(decoded).toContain("+91 9876543210");
    expect(decoded).toContain("Marble Floor Polishing");
    expect(decoded).toContain("Location: Shaikpet");
    expect(decoded).toContain("1400 sq. ft.");
    expect(decoded).toContain("Hall & dining marble, Yousufguda");
  });

  test("Test 9: Official external links (Phone, WhatsApp, Email, Instagram, Directions)", async ({ page }) => {
    await page.goto("/");

    await expect(page.getByTestId("contact-phone-link")).toHaveAttribute("href", `tel:${EXPECTED_PHONE}`);
    await expect(page.getByTestId("contact-whatsapp-link")).toHaveAttribute("href", "https://wa.me/917730851757");
    await expect(page.getByTestId("contact-email-link")).toHaveAttribute("href", `mailto:${EXPECTED_EMAIL}`);
    await expect(page.getByTestId("location-instagram-link")).toHaveAttribute("href", EXPECTED_INSTAGRAM);
    await expect(page.getByTestId("footer-instagram-link")).toHaveAttribute("href", EXPECTED_INSTAGRAM);
    const directionsHref = await page.getByTestId("location-directions-link").getAttribute("href");
    expect(directionsHref).toContain("https://www.google.com/maps/dir/?api=1&destination=");
    expect(decodeURIComponent(directionsHref)).toContain("Marble Polishing Services");
    expect(decodeURIComponent(directionsHref)).toContain("500104");
  });

  test("Test 10: SEO metadata, heading hierarchy, structured data, robots.txt, and sitemap.xml", async ({ page, request }) => {
    await page.goto("/");

    const title = await page.title();
    expect(title).toContain("Marble Polishing Services");

    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description).toBeTruthy();
    expect(description.length).toBeGreaterThan(50);

    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toMatch(/^https:\/\//);

    // Single H1
    await expect(page.locator("h1")).toHaveCount(1);

    // Valid JSON-LD
    const ldText = await page.locator('script[type="application/ld+json"]').textContent();
    const ldJson = JSON.parse(ldText);
    expect(ldJson.name).toBe("Marble Polishing Services");
    expect(ldJson.email).toBe(EXPECTED_EMAIL);
    expect(ldJson.telephone).toBe("+917730851757");
    expect(ldJson.address.postalCode).toBe("500104");
    expect(ldJson.aggregateRating).toBeUndefined();

    // All visible non-decorative images have non-empty alt
    const emptyAlts = await page.evaluate(() => {
      return Array.from(document.querySelectorAll("img"))
        .filter((img) => img.getAttribute("aria-hidden") !== "true")
        .filter((img) => !img.getAttribute("alt") || img.getAttribute("alt").trim() === "")
        .map((img) => img.src);
    });
    expect(emptyAlts).toEqual([]);

    // robots.txt & sitemap.xml
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsText = await robotsRes.text();
    expect(robotsText).toContain("Allow: /");
    expect(robotsText).toContain("Sitemap:");

    const sitemapRes = await request.get("/sitemap.xml");
    expect(sitemapRes.status()).toBe(200);
    const sitemapText = await sitemapRes.text();
    expect(sitemapText).toContain("<urlset");
    expect(sitemapText).toContain("/services/marble-floor-polishing");
  });

  test("Test 11: Responsive viewports, lazy images, legal/404 pages, and CLS/LCP metrics", async ({ page, browserName }) => {
    const viewports = [
      { width: 360, height: 800 },
      { width: 390, height: 844 },
      { width: 768, height: 1024 },
      { width: 1024, height: 768 },
      { width: 1366, height: 768 },
      { width: 1920, height: 1080 },
    ];

    for (const vp of viewports) {
      await page.setViewportSize(vp);
      await page.goto("/");
      const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
      expect(hasOverflow, `Overflow detected at ${vp.width}x${vp.height}`).toBe(false);
    }

    // Check lazy-loading on below-the-fold images and eager on hero
    const heroFetchPriority = await page.getByTestId("hero-preview-image").getAttribute("fetchpriority");
    expect(heroFetchPriority).toBe("high");
    const lazyCount = await page.locator('img[loading="lazy"]').count();
    expect(lazyCount).toBeGreaterThan(10);

    // Measure CLS on Chromium
    if (browserName === "chromium") {
      const cls = await page.evaluate(async () => {
        let totalCls = 0;
        const obs = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) totalCls += entry.value;
          }
        });
        obs.observe({ type: "layout-shift", buffered: true });
        await new Promise((r) => setTimeout(r, 400));
        obs.disconnect();
        return totalCls;
      });
      expect(cls).toBeLessThanOrEqual(0.1);
    }

    // Legal & 404 routes
    await page.goto("/privacy-policy");
    await expect(page.locator("h1")).toContainText("Privacy Policy");
    await page.goto("/terms");
    await expect(page.locator("h1")).toContainText("Terms");
    await page.goto("/does-not-exist");
    await expect(page.locator("h1")).toContainText("Page Not Found");
  });
});
