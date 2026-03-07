const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');
const chrome = require('selenium-webdriver/chrome');

describe('Google Search Test', function () {
  let driver;

  //setup driver sebelum semua test
  before(async function () {
    console.log('ini di dalam before() hook')
    driver = await new Builder().forBrowser('chrome').build();
  });

  it('Visit SauceDemo dan cek page title', async function () {
    driver = await new Builder().forBrowser('chrome').build();

    await driver.get('https://www.saucedemo.com/');
  // Cek page title
    let title = await driver.getTitle();
    assert.strictEqual(title, 'Swag Labs');  // Pastikan judul halaman sesuai dengan yang diharapkan

    //input
     // Cari elemen input username dan password
    let inputUsername = await driver.findElement(By.css('[data-test="username"]'));
    let inputPassword = await driver.findElement(By.xpath('//*[@data-test="password"]'));
    let buttonLogin = await driver.findElement(By.className('submit-button btn_action'));

    // Isi username dan password
    await inputUsername.sendKeys('standard_user');
    await inputPassword.sendKeys('secret_sauce');
 // Klik tombol login
    await buttonLogin.click();

    //tunggu element tampil
    let buttonCart = await driver.wait(
      until.elementLocated(By.xpath('//*[@data-test="shopping-cart-link"]')),
      10000
    );
    await driver.wait(until.elementIsVisible(buttonCart), 5000, 'Shopping cart harus tampil');

    //assert : element ada
    await buttonCart.click();

    //assert : text dalam element benar
    let textAppLogo = await driver.findElement(By.className('app_logo'))
    let logotext = await textAppLogo.getText()
    assert.strictEqual(logotext, 'Swag Labs')

    await driver.sleep(2000)

   // Tunggu dropdown muncul dan visible
const dropdownSort = await driver.wait(
  until.elementLocated(By.css('select[data-test="product-sort-container"]')),
  10000
);
await driver.wait(until.elementIsVisible(dropdownSort), 5000);
await dropdownSort.click();

// Tunggu option dengan value "az" lalu klik
const option = await driver.wait(
  until.elementLocated(By.xpath('//option[@value="az"]')),
  5000
);
await option.click();

  });
});
