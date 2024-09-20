Feature: Access a Product via category after applying multiple filters

  Scenario Outline: As a user, I can access a product after applying multiple filters

    Given I open ebay page
    When I click Shop by Category 
    When I select <category> as category
    When I select <subCategory> as subcategory
    When I open All Filters
    When I filter products by Condition
    When I filter products by Price starts from <priceStart> to <priceEnd>
    When I filter products by Location
    When I apply filters
    Then I should see specific products with selected filters
    When I tap a product from list shown
    Then I should see detail product "<productKeyword>"

    Examples:
      | category                  |  subCategory              | priceStart | priceEnd  | productKeyword |
      | Cell phones & accessories | Cell Phones & Smartphones |  100000    | 250000    | Samsung Galaxy |