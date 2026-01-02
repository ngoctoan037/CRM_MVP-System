const { Builder, By, until } = require("selenium-webdriver");

(async function registerAndLoginTest() {
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    // ===== 1️⃣ MỞ TRANG ĐĂNG KÝ =====
    await driver.get("http://127.0.0.1:8080/index.html");

    let currentUrl = await driver.getCurrentUrl();
    if (!currentUrl.includes("index")) {
      throw new Error("Không mở đúng trang Đăng ký");
    }

    // ===== 2️⃣ ĐIỀN FORM ĐĂNG KÝ =====
    const email = `test${Date.now()}@gmail.com`;
    const password = "123456";

    await driver.findElement(By.id("email")).sendKeys(email);
    await driver.findElement(By.id("password")).sendKeys(password);
    await driver.findElement(By.id("submitBtn")).click();

    // ===== 3️⃣ CHỜ CHUYỂN SANG LOGIN =====
    await driver.wait(until.urlContains("login"), 5000);

    // ===== 4️⃣ ĐĂNG NHẬP =====
    await driver.findElement(By.id("email")).sendKeys(email);
    await driver.findElement(By.id("password")).sendKeys(password);
    await driver.findElement(By.id("submitBtn")).click();

    // ===== 5️⃣ KIỂM TRA SAU LOGIN =====
    await driver.wait(until.urlContains("admin"), 5000);

    console.log("✅ TEST PASS: Đăng ký → đăng nhập → vào admin thành công");

  } catch (error) {
    console.error("❌ TEST FAIL:", error.message);
  } finally {
    await driver.quit();
  }
})();
