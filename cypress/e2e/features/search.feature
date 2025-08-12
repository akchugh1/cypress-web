Feature: Home Page tests
This feature contains tests for home Page

  @amazon
Scenario: user should be able to reach home page
#  Given user is logged into the application
  When user is on home page
#  Then user search "iphone" on search bar
#  And user is able to search at least 1 result with "iphone"
  Then user search "iphone" and verify results