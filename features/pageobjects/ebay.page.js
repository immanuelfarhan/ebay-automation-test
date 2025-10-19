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
    
    get btnAllFilters() {
        return $('*[aria-label="All Filters"]');
    }

    get lblFilterCondition() {
        return $('#c3-mainPanel-condition.x-overlay-aspect');
    }

    get lblConditionNew() {
        return $('#c3-subPanel-LH_ItemCondition_New_cbx');
    }

    get lblFilterPrice() {
        return $('#c3-mainPanel-price.x-overlay-aspect');
    }

    get textBoxPriceStart() {
        return $('*[aria-label="Minimum Value, US Dollar"]');
    }

    get textBoxPriceEnd() {
        return $('*[aria-label="Maximum Value, US Dollar"]');
    }

    get lblFilterLocation() {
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

    get lblAppliedFiltersCondition() {
        return $('//span[text()="Condition: New"]')
    }

    get lblAppliedFiltersPrice() {
        return $('//span[text()="Price: Over $100,000.00"]')
    }

    get lblAppliedFiltersLocation() {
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

    get lblCatComputer() {
        return $('*[value="58058"]')
    }

    get firstProduct() {
        return $('//span[@role="heading" and contains(text(), "Apple MacBook")]')
    }

    get lblFirstProductFiltered() {
        return $('//h3[@class="s-item__title" and contains(text(), "Samsung Galaxy")]')
    }

    get lblItemSold() {
        return $('//*[@id="qtyAvailability"]/span[2]')
    }
    
    get btnBuyProduct() {
        return $('//*[@id="binBtn_btn_1"]')
    }

    get btnGuestMode() {
        return $('//span[@class="ux-call-to-action__text" and contains(text(), "Check out as guest")]')
    }

    get lblCheckOutPage() {
        return $('//h1[@class="page-title page-title--not-injectable" and contains(text(), "Checkout")]')
    }

    get txtFieldGivenName() {
        return $('*[aria-describedby="firstName-error firstName-accessorylabel"]');
    }

    get txtFieldFamily() {
        return $('*[aria-describedby="lastName-accessorylabel"]');
    }

    get txtFieldFirstAddress() {
        return $('*[aria-describedby="addressLine1-accessorylabel"]');
    }

    get txtFieldSecondAddress() {
        return $('*[aria-describedby="addressLine2-accessorylabel"]');
    }

    get txtFieldCity() {
        return $('*[aria-describedby="city-accessorylabel"]');
    }

    get txtFieldState() {
        return $('*[aria-describedby="stateOrProvince-accessorylabel"]');
    }

    get txtFieldZIPCode() {
        return $('*[aria-describedby="payment-logo postalCode-accessorylabel"]');
    }
    get txtFieldEmail() {
        return $('*[aria-describedby="email-accessorylabel"]');
    }

    get txtFieldEmailConfirmation() {
        return $('*[aria-describedby="emailConfirm-accessorylabel"]');
    }

    get txtFieldPhoneNumber() {
        return $('*[aria-describedby="phoneNumber-accessory-label"]');
    }

    /**
     * a method to encapsule automation code to interact with the page
     * e.g. to login using username and password
     */

    // SCENARIO 1

    async tapShopByCategory() {
        await this.btnShopByCategory.click();
    }

    async selectSubCategory() {
        await this.btnSubCategory.click();
        await this.btnLeftCategory.click();
    }

    async setFilters() {
        await this.btnAllFilters.scrollIntoView();
        await this.btnAllFilters.click();
    }

    async setFiltersByCondition() {
        await this.lblFilterCondition.click();
        await this.lblConditionNew.click();
    }

    async setFiltersByPrice(priceStart, priceEnd) {
        await this.lblFilterPrice.click();
        await this.textBoxPriceStart.setValue(priceStart);
        await this.textBoxPriceEnd.setValue(priceEnd);
    }

    async setFiltersByLocation() {
        await this.lblFilterLocation.click();
        await this.radioLocationAsia.click();
    }

    async applyFilter() {
        await this.btnApply.click();
    }

    async verifyFilters() {
        await this.btnFiltersApplied.click();
        await this.lblAppliedFiltersCondition.isExisting();
        await this.lblAppliedFiltersPrice.isExisting();
        await this.lblAppliedFiltersLocation.isExisting();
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
        await this.lblCatComputer.click();
    }

    async submitSearch() {
        await this.btnSearch.click();
    }

    async tapFirstProduct() {
        await this.firstProduct.click();
    }

    async tapGuestMode() {
        await this.btnGuestMode.isExisting();
        await this.btnGuestMode.click();
    }

    // async checkSoldQuantity() {
    //     await this.lblItemSold.isExisting();
    //     if (this.lblItemSold >= )
    // }

    async isOnCheckoutPage() {
        await this.lblCheckOutPage.isExisting();
    }

    async fillCheckoutForm(firstName, lastName, firstAddress, secondAddress, city, state, postalCode, email, phoneNumber) {
        //first name
        await this.txtFieldGivenName.isExisting();
        await this.txtFieldGivenName.setValue(firstName);
        //last name
        await this.txtFieldFamily.isExisting();
        await this.txtFieldFamily.setValue(lastName);
        //address1
        await this.txtFieldFirstAddress.isExisting();
        await this.txtFieldFirstAddress.setValue(firstAddress);
        //address2
        await this.txtFieldSecondAddress.isExisting();
        await this.txtFieldSecondAddress.setValue(secondAddress);
        //city
        await this.txtFieldCity.isExisting();
        await this.txtFieldCity.setValue(city);
        //state
        await this.txtFieldState.isExisting();
        await this.txtFieldState.setValue(state);
        //postal
        await this.txtFieldZIPCode.isExisting();
        await this.txtFieldZIPCode.setValue(postalCode);
        //email
        await this.txtFieldEmail.isExisting();
        await this.txtFieldEmail.setValue(email);
        await this.txtFieldEmailConfirmation.isExisting();
        await this.txtFieldEmailConfirmation.setValue(email);
        //phoneNumber
        await this.txtFieldPhoneNumber.isExisting();
        await this.txtFieldPhoneNumber.setValue(phoneNumber);
    }

    /**
     * overwrite specific options to adapt it to page object
     */
    open () {
        return super.open();
    }
}

module.exports = new EbayPage();
