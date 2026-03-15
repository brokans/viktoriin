const { test, expect } = require("@playwright/test");

async function answerAndCheck(page, answerText) {
  await page.getByLabel(answerText).click();
  await page.getByRole("button", { name: "Kontrolli vastust" }).click();
}

async function nextQuestion(page, isLast = false) {
  await page
    .getByRole("button", {
      name: isLast ? "Vaata tulemusi" : "Järgmine küsimus",
    })
    .click();
}

test("avab rakenduse ja kuvab esimese küsimuse", async ({ page }) => {
  await page.goto("/");

  await expect(
    page.getByText("Mis on Statistikaameti peamine ülesanne?"),
  ).toBeVisible();
  await expect(page.getByText("Küsimus 1 / 5")).toBeVisible();
});

test("õige vastus annab õige tagasiside", async ({ page }) => {
  await page.goto("/");

  await answerAndCheck(
    page,
    "Koguda, töödelda ja avaldada ametlikku statistikat",
  );

  await expect(page.getByText("Õige vastus! ✅")).toBeVisible();
});

test("vale vastus kuvab vale tagasiside", async ({ page }) => {
  await page.goto("/");

  await answerAndCheck(page, "Korraldada valimisi");

  await expect(page.getByText("Vale vastus. ❌")).toBeVisible();
});

test("lõpus kuvatakse skoor ja punktisumma muutub vastavalt", async ({ page }) => {
  await page.goto("/");

  await answerAndCheck(
    page,
    "Koguda, töödelda ja avaldada ametlikku statistikat",
  );
  await nextQuestion(page);

  await answerAndCheck(page, "eesti.ee");
  await nextQuestion(page);

  await answerAndCheck(page, "Läti");
  await nextQuestion(page);

  await answerAndCheck(page, "Isiklike pangakontode haldamiseks");
  await nextQuestion(page);

  await answerAndCheck(page, "Ainult paberkandjal");
  await nextQuestion(page, true);

  await expect(
    page.getByRole("heading", { name: "Viktoriini tulemused" }),
  ).toBeVisible();
  await expect(page.getByText(/Skoor:\s*1\s*\/\s*5/)).toBeVisible();

  const resultColumnCells = page.locator("tbody td:last-child");
  await expect(resultColumnCells.filter({ hasText: "Õige" })).toHaveCount(1);
  await expect(resultColumnCells.filter({ hasText: "Vale" })).toHaveCount(4);
});

test("kui kõik vastused on õiged, siis lõpptulemus on 5/5", async ({ page }) => {
  await page.goto("/");

  await answerAndCheck(
    page,
    "Koguda, töödelda ja avaldada ametlikku statistikat",
  );
  await nextQuestion(page);

  await answerAndCheck(page, "stat.ee");
  await nextQuestion(page);

  await answerAndCheck(page, "Eesti");
  await nextQuestion(page);

  await answerAndCheck(page, "Avaliku sektori ja ettevõtete otsuste tegemiseks");
  await nextQuestion(page);

  await answerAndCheck(page, "Avalikes andmebaasides ja ülevaadetes");
  await nextQuestion(page, true);

  await expect(page.getByText(/Skoor:\s*5\s*\/\s*5/)).toBeVisible();
  await expect(
    page.getByText("Suurepärane! Kõik vastused õiged 👏"),
  ).toBeVisible();
});
