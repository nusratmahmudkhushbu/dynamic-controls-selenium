
const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

const URL = 'https://the-internet.herokuapp.com/dynamic_controls';

// Test 1: Remove the checkbox
async function testRemoveCheckbox() {

    let driver = await new Builder().forBrowser('chrome').build();

    try {
        await driver.get(URL);

        // Click Remove button
        await driver.findElement(By.id('checkbox-example'))
            .findElement(By.tagName('button')).click();

        // Wait for success message
        let message = await driver.wait(
            until.elementLocated(By.id('message')),
            10000
        );

        await driver.wait(until.elementIsVisible(message), 10000);

        assert.strictEqual(await message.getText(), "It's gone!");

        // Verify checkbox is removed
        await driver.wait(async () => {
            return (await driver.findElements(By.id('checkbox'))).length === 0;
        }, 10000);

        console.log('Test 1 Passed: Checkbox removed successfully');

    } finally {
        await driver.quit();
    }
}

// Test 2: Enable the text field
async function testEnableTextField() {

    let driver = await new Builder().forBrowser('chrome').build();

    try {
        await driver.get(URL);

        // Locate text field
        let input = await driver.findElement(
            By.css('#input-example input')
        );

        // Verify initially disabled
        assert.strictEqual(await input.isEnabled(), false);

        // Click Enable button
        await driver.findElement(
            By.xpath("//button[text()='Enable']")
        ).click();

        // Wait until text field becomes enabled
        await driver.wait(async () => {
            return await input.isEnabled();
        }, 10000);

        // Enter name
        const name = 'Nusrat Mahmud';
        await input.sendKeys(name);

        // Verify entered name
        assert.strictEqual(await input.getAttribute('value'), name);

        // Verify success message
        let message = await driver.wait(
            until.elementLocated(By.id('message')),
            10000
        );

        await driver.wait(until.elementIsVisible(message), 10000);

        assert.strictEqual(await message.getText(), "It's enabled!");

        console.log('Test 2 Passed: Text field enabled successfully');

    } finally {
        await driver.quit();
    }
}

// Run both tests
(async function runTests() {

    try {
        await testRemoveCheckbox();
        await testEnableTextField();

        console.log('\nBoth tests passed successfully!');

    } catch (error) {
        console.error('Test Failed:', error);
        process.exitCode = 1;
    }

})();
