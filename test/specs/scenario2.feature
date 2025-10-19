Feature: Access a Product via Search

  Scenario Outline: As a user, I can access a product via search

    Given I open ebay page
    When I input <searchKeyword> in search bar
    When I Change the Search category into specific category
    When I tap button Search
    When I click first item in the list
    Then I should see detail product <productKeyword>
    When I tap buy product
    Then I fill checkout form <firstName> <lastName> <fistAddress> <secondAddress> <city> <state> <postalCode> <email> <phoneNumber>

    Examples: 
      | searchKeyword   | productKeyword | firstName  | lastName  | firstAddress   | secondAddress   | city    | state     | postalCode | email                    | phoneNumber   |
      | Macbook         | Apple Macbook  | Immanuel   | Farhan    | Jalan Saikin  | Jalan Cilandak  | Jakarta | Indonesia | 16710      | immanuelfarhan@gmail.com | 085363658066  |