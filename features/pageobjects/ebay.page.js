const { $ } = require('@wdio/globals')
const Page = require('./page');

/**
 * sub page containing specific selectors and methods for a specific page
 */
class EbayPage extends Page {
    /**
     * define selectors using getter methods
     */

    get btnShopByCategory() {
        return $('#gh-shop-a');
    }

    get btnCatCellphones() {
        return $('//*[@id="gh-sbc"]/tbody/tr/td[1]/ul[2]/li[4]/a');
    }    
    
    get btnLeftCategory() {
        return $('//*[@id="s0-17-12_2-0-1[0]-0-0"]/ul/li[3]/a');
    }
    
    get btnAllFilters() {
        return $('*[aria-label="All Filters"]');
    }

    get tabFilterCondition() {
        return $('#c3-mainPanel-condition.x-overlay-aspect');
    }

    get labelConditionNew() {
        return $('#c3-subPanel-LH_ItemCondition_New_cbx');
    }

    get tabFilterPrice() {
        return $('#c3-mainPanel-price.x-overlay-aspect');
    }

    get textBoxPriceStart() {
        return $('*[aria-label="Minimum Value, US Dollar"]');
    }

    get textBoxPriceEnd() {
        return $('*[aria-label="Maximum Value, US Dollar"]');
    }

    get tabFilterLocation() {
        return $('#c3-mainPanel-location.x-overlay-aspect');
    }

    get radioLocationAsia() {
        return $('input[type="radio"][value="Asia"]');
    }

    get btnApply() {
        return $('*[aria-label="Apply"]');
    }

    get btnFiltersApplied() {
        return $('*[aria-controls="s0-28-9-0-1[0]-0-1-6-9-4[0]-flyout"]');
    }

    get appliedFiltersCondition() {
        return $('//span[text()="Condition: New"]')
    }

    get appliedFiltersPrice() {
        return $('//span[text()="Price: Over $100,000.00"]')
    }

    get appliedFiltersLocation() {
        return $('//span[text()="Item Location: Asia"]')
    }

    get searchBar() {
        return $('*[aria-label="Search for anything"]')
    }

    get btnSearch() {
        return $('#gh-btn')
    }

    get listCategory() {
        return $('*[aria-label="Select a category for search"]')
    }

    get labelCatComputer() {
        return $('*[value="58058"]')
    }

    get firstProduct() {
        return $('//span[@role="heading" and contains(text(), "Apple MacBook")]')
    }

    get lblFirstProductFiltered() {
        return $('//h3[@class="s-item__title" and contains(text(), "Samsung Galaxy")]')
    }
    /**
     * a method to encapsule automation code to interact with the page
     * e.g. to login using username and password
     */

    // SCENARIO 1

     async openCategory() {
        await this.btnShopByCategory.click();
        await this.btnCatCellphones.click();
        await this.btnLeftCategory.click();
    }

    async setFilters() {
        await this.btnAllFilters.scrollIntoView();
        await this.btnAllFilters.click();
    }

    async setFiltersByCondition() {
        await this.tabFilterCondition.click();
        await this.labelConditionNew.click();
    }

    async setFiltersByPrice(priceStart, priceEnd) {
        await this.tabFilterPrice.click();
        await this.textBoxPriceStart.setValue(priceStart);
        await this.textBoxPriceEnd.setValue(priceEnd);
    }

    async setFiltersByLocation() {
        await this.tabFilterLocation.click();
        await this.radioLocationAsia.click();
    }

    async applyFilter() {
        await this.btnApply.click();
    }

    async verifyFilters() {
        await this.btnFiltersApplied.click();
        await this.appliedFiltersCondition.isExisting();
        await this.appliedFiltersPrice.isExisting();
        await this.appliedFiltersLocation.isExisting();
    }

    async tapFirstProductFiltered() {
        return this.lblFirstProductFiltered.click();
    }

    //SCENARIO 2

    async inputSearchKeyword(searchKeyword) {
        await this.searchBar.setValue(searchKeyword);
    }

    async changeSearchCategory() {
        await this.listCategory.click();
        await this.labelCatComputer.click();
    }

    async submitSearch() {
        await this.btnSearch.click();
    }

    async tapFirstProduct() {
        await this.firstProduct.click();
    }

    /**
     * overwrite specific options to adapt it to page object
     */
    open () {
        return super.open();
    }
}

module.exports = new EbayPage();
