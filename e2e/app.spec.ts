import { test, expect, type Page, type Route } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const svgImage = (color: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="800" height="600" fill="${color}"/></svg>`
  )}`;

const photoA = svgImage("#d6c4a8");
const photoB = svgImage("#a8c4d6");
const photoC = svgImage("#c4d6a8");
const avatar = svgImage("#e2d9c9");

const cities = [
  {
    _id: "c1",
    city: "Siem Reap",
    country: "Cambodia",
    photo: photoA,
    description: "Temples and river life at the gateway to Angkor.",
    smalldescription: "Temples and river life.",
  },
  {
    _id: "c2",
    city: "Bali",
    country: "Indonesia",
    photo: photoB,
    description: "Rice terraces, temples and quiet coastlines.",
    smalldescription: "Rice terraces and temples.",
  },
  {
    _id: "c3",
    city: "Roma",
    country: "Italy",
    photo: photoC,
    description: "Ancient streets, piazzas and long dinners.",
    smalldescription: "Ancient streets and piazzas.",
  },
];

const itineraries = [
  {
    _id: "i1",
    name: "Angkor in two days",
    photo: photoC,
    price: 200,
    duration: 120,
    tags: ["#temples", "#sunrise"],
    city_id: {
      _id: "c1",
      city: "Siem Reap",
      photo: photoA,
      admin_id: { name: "Ignacio", photo: avatar },
    },
  },
];

const activities = [
  { _id: "a1", name: "Sunrise at Angkor Wat", photo: photoB },
  { _id: "a2", name: "River boat to the floating village", photo: photoC },
];

function json(route: Route, status: number, body: unknown) {
  return route.fulfill({
    status,
    contentType: "application/json",
    body: JSON.stringify(body),
  });
}

async function mockApi(page: Page) {
  await page.route("**/api/**", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const path = url.pathname;
    const method = request.method();

    if (path === "/api/cities/carousel") {
      return json(route, 200, {
        success: true,
        message: "Cities to show on carousel!",
        data_carousel: cities.map(({ _id, city, photo }) => ({
          _id,
          city,
          photo,
        })),
        count: cities.length,
      });
    }

    if (path === "/api/cities") {
      const query = (url.searchParams.get("city") ?? "").trim().toLowerCase();
      const filtered = query
        ? cities.filter((city) => city.city.toLowerCase().startsWith(query))
        : cities;
      if (filtered.length === 0) {
        return json(route, 404, {
          success: false,
          message: "Cities not found",
          response: null,
        });
      }
      return json(route, 200, {
        success: true,
        message: "Cities found!",
        response: filtered,
      });
    }

    if (path.startsWith("/api/cities/")) {
      const city = cities.find((item) => item._id === path.split("/").pop());
      return city
        ? json(route, 200, {
            success: true,
            message: "City found!",
            response: city,
          })
        : json(route, 404, {
            success: false,
            message: "City not found",
            response: null,
          });
    }

    if (path === "/api/itineraries") {
      return json(route, 200, {
        success: true,
        message: "Itineraries found!",
        response: itineraries,
      });
    }

    if (path === "/api/activities") {
      return json(route, 200, {
        success: true,
        message: "Activities found!",
        response: activities,
      });
    }

    if (path === "/api/auth/signin" && method === "POST") {
      const body = (request.postDataJSON() ?? {}) as {
        mail?: string;
        password?: string;
      };
      if (body.mail === "ana@example.com" && body.password === "12345678") {
        return json(route, 200, {
          success: true,
          message: "User logged in!",
          response: {
            token: "demo-token",
            user: { name: "Ana", mail: "ana@example.com" },
          },
        });
      }
      return json(route, 401, {
        success: false,
        message: "Invalid credentials",
        response: null,
      });
    }

    if (path === "/api/auth/signup" && method === "POST") {
      return json(route, 201, {
        success: true,
        message: "User created!",
        response: "new-user-id",
      });
    }

    if (path === "/api/auth/token") {
      return json(route, 401, {
        success: false,
        message: "Unauthorized",
        response: null,
      });
    }

    if (path === "/api/auth/signout" && method === "POST") {
      return json(route, 200, {
        success: true,
        message: "User logged out!",
        response: null,
      });
    }

    return json(route, 404, {
      success: false,
      message: "Not found",
      response: null,
    });
  });
}

async function expectNoA11yViolations(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    results.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      targets: violation.nodes.map((node) => node.target),
    }))
  ).toEqual([]);
}

test.beforeEach(async ({ page }) => {
  await mockApi(page);
});

test("home muestra el hero, el carrusel y navega a Cities", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: /Find your next trip/ })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Popular destinations" })
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /Siem Reap/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Bali/ })).toBeVisible();
  await expectNoA11yViolations(page);

  await page.getByRole("link", { name: "Explore cities" }).click();
  await expect(page).toHaveURL(/\/cities$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Cities" })
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /Bali/ })).toBeVisible();
  await expectNoA11yViolations(page);
});

test("cities filtra con debounce, muestra vacío y limpia la búsqueda", async ({
  page,
}) => {
  await page.goto("/cities");
  await expect(page.getByRole("link", { name: /Siem Reap/ })).toBeVisible();

  await page.getByLabel("Search cities").fill("Bali");
  await expect(page.getByRole("link", { name: /Bali/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Siem Reap/ })).toHaveCount(0);
  await expectNoA11yViolations(page);

  await page.getByLabel("Search cities").fill("zzz");
  await expect(
    page.getByRole("heading", { name: "No cities found" })
  ).toBeVisible();
  await expectNoA11yViolations(page);

  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.getByLabel("Search cities")).toHaveValue("");
  await expect(page.getByRole("link", { name: /Siem Reap/ })).toBeVisible();
});

test("detalle de ciudad muestra itinerarios y actividades", async ({
  page,
}) => {
  await page.goto("/city/c1");
  await expect(
    page.getByRole("heading", { level: 1, name: "Siem Reap" })
  ).toBeVisible();
  await expect(
    page.getByText("Temples and river life at the gateway to Angkor.")
  ).toBeVisible();
  await expectNoA11yViolations(page);

  await page.getByRole("button", { name: "View itineraries" }).click();
  await expect(
    page.getByRole("button", { name: "Hide itineraries" })
  ).toHaveAttribute("aria-expanded", "true");
  await expect(
    page.getByRole("heading", { name: "Angkor in two days" })
  ).toBeVisible();
  await expect(page.getByText("2 hours")).toBeVisible();
  await expect(page.getByText("5 pounds")).toBeVisible();
  await expectNoA11yViolations(page);

  await page.getByRole("button", { name: "View activities" }).click();
  await expect(page.getByText("Sunrise at Angkor Wat")).toBeVisible();
  await expect(
    page.getByText("River boat to the floating village")
  ).toBeVisible();
  await expectNoA11yViolations(page);
});

test("sign in valida, muestra error del servidor e inicia sesión", async ({
  page,
}) => {
  await page.goto("/signin");
  await expect(
    page.getByRole("heading", { name: "Sign in" })
  ).toBeVisible();

  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("alert")).toHaveText(
    "Please fill in both email and password fields."
  );

  await page.getByLabel("Mail").fill("ana@example.com");
  await page.getByLabel("Password").fill("wrong-pass");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("alert")).toContainText("Invalid credentials");
  await expectNoA11yViolations(page);

  await page.getByLabel("Password").fill("12345678");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/$/);
  if ((page.viewportSize()?.width ?? 1280) < 768) {
    await page.getByRole("button", { name: "Open menu" }).click();
  }
  await expect(page.getByRole("button", { name: "Sign out" })).toBeVisible();
});

test("sign up valida campos y crea la cuenta", async ({ page }) => {
  await page.goto("/signup");
  await expect(
    page.getByRole("heading", { name: "Create your account" })
  ).toBeVisible();

  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page.getByRole("alert")).toContainText("Name is required.");
  await expectNoA11yViolations(page);

  await page.getByLabel("Name", { exact: true }).fill("Ana");
  await page.getByLabel("Last name").fill("Pérez");
  await page.getByLabel("Country").selectOption("Argentina");
  await page.getByLabel("Photo URL").fill("https://example.com/ana.jpg");
  await page.getByLabel("Mail").fill("ana@example.com");
  await page.getByLabel("Password").fill("12345678");
  await page.getByRole("button", { name: "Create account" }).click();

  await expect(page).toHaveURL(/\/signin$/);
  await expect(page.getByRole("status")).toHaveText(
    "Account created. You can sign in now."
  );
  await expectNoA11yViolations(page);
});

test("404 muestra un estado claro y vuelve a Cities", async ({ page }) => {
  await page.goto("/pagina-que-no-existe");
  await expect(
    page.getByRole("heading", { name: "This page took a wrong turn." })
  ).toBeVisible();
  await expectNoA11yViolations(page);

  await page.getByRole("link", { name: "Explore cities" }).click();
  await expect(page).toHaveURL(/\/cities$/);
});

test("skip link y menú móvil funcionan con teclado", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: /Siem Reap/ })).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to main content" })
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();

  test.skip(testInfo.project.name !== "mobile", "Solo aplica al proyecto móvil");
  await page.getByRole("button", { name: "Open menu" }).click();
  await expect(
    page.getByRole("navigation", { name: "Mobile" })
  ).toBeVisible();
  await expectNoA11yViolations(page);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Mobile" })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});
