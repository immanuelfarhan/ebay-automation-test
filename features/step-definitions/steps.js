const { Given, When, Then } = require('@wdio/cucumber-framework');
const { expect, $, browser } = require('@wdio/globals');
const EbayPage = require('../pageobjects/ebay.page');

// SCENARIO 1

Given(/^I open ebay page$/, async () => {
    await EbayPage.open();
});

When(/^I click Shop by Category$/, async () => {
    await EbayPage.tapShopByCategory();
});

When(/^I select (.+) as category$/, async (category) => {
    const btnCategory = `//a[@class="scnd" and contains(text(), "${category}")]`;
    const element = $(btnCategory);
    await element.click();
});

When(/^I select (.+) as subcategory$/, async (subCategory) => {
    const btnSubCategory = `//a[@class="b-textlink b-textlink--parent" and contains(text(), "${subCategory}")]`;
    const element = $(btnSubCategory);
    await element.click();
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
    await EbayPage.verifyFilters();
    await browser.keys('Escape'); //add sendKeys escape here to close pop up filter after verify filter
});

When(/^I tap a product from list shown$/, async () => {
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

When(/^I tap buy product$/, async () => {
    browser.pause(2000);
    await EbayPage.btnBuyProduct.isExisting();
    await EbayPage.btnBuyProduct.click();
    await EbayPage.btnGuestMode.isExisting();
    await EbayPage.btnGuestMode.click();
});

When(/^I fill checkout form$/, async (firstName, lastName, firstAddress, secondAddress, city, state, postalCode, email, phoneNumber) => {
    browser.pause(2000);
    await EbayPage.fillCheckoutForm(firstName, lastName, firstAddress, secondAddress, city, state, postalCode, email, phoneNumber);
});

//GENERALLY USED on both scenarios

Then(/^I should see detail product (.+)$/, async (productKeyword) => {
    const productAccessed = `//span[@class="ux-textspans ux-textspans--BOLD" and contains(text(), "${productKeyword}")]`;
    const element = $(productAccessed);
    await element.isExisting();
});