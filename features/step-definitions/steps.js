const { Given, When, Then } = require('@wdio/cucumber-framework');
const { expect, $ } = require('@wdio/globals');
const EbayPage = require('../pageobjects/ebay.page');

// SCENARIO 1

Given(/^I open ebay page$/, async () => {
    await EbayPage.open();
});

When(/^I select specific category$/, async () => {
    await EbayPage.openCategory();
});

When(/^I open All Filters$/, async () => {
    await EbayPage.setFilters();
});

When(/^I filter products by Condition$/, async () => {
    await EbayPage.setFiltersByCondition();
});

When(/^I filter products by Price starts from (.+) to (.+)$/, async (priceStart, priceEnd) => {
    await EbayPage.setFiltersByPrice(priceStart, priceEnd);
});

When(/^I filter products by Location$/, async () => {
    await EbayPage.setFiltersByLocation();
});

When(/^I apply filters$/, async () => {
    await EbayPage.applyFilter();
});

Then(/^I should see specific products with selected filters$/, async () => {
    // Assuming this step should verify the presence of filtered products
    // You might want to add some verification code here
    await EbayPage.verifyFilters();
});

When(/^I tap a product from list shown$/, async () => {
    await browser.keys('Escape');
    await EbayPage.tapFirstProductFiltered();
});

// SCENARIO 2

When(/^I input (.+) in search bar$/, async (searchKeyword) => {
    await EbayPage.inputSearchKeyword(searchKeyword);
});

When(/^I Change the Search category into specific category$/, async () => {
    await EbayPage.changeSearchCategory();
});

When(/^I tap button Search$/, async () => {
    await EbayPage.submitSearch();
});

When(/^I click first item in the list$/, async () => {
    await EbayPage.tapFirstProduct();
});

//GENERALLY USED

Then(/^I should see detail product (.+)$/, async (productKeyword) => {
    const productAccessed = '//span[@class="ux-textspans ux-textspans--BOLD" and contains(text(), "${productKeyword}")]';
    const element = await $(productAccessed);
    await element.isExisting();
});