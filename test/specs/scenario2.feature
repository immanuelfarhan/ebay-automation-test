Feature: Access a Product via Search

  Scenario Outline: As a user, I can access a product via search

    Given I open ebay page
    When I input <searchKeyword> in search bar
    When I Change the Search category into specific category
    When I tap button Search
    When I click first item in the list
    Then I should see detail product "<productKeyword>"

    Examples:
      | searchKeyword   | productKeyword |
      | Macbook         | Apple Macbook  |