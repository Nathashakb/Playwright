const loginData = [
  {
    testName: 'Valid login',
    username: 'standard_user',
    password: 'secret_sauce',
    expectedUrl: /inventory.html/
  },
  {
    testName: 'Invalid username',
    username: 'invalid_user',
    password: 'secret_sauce',
    expectedError: 'Username and password do not match'
  },
  {
    testName: 'Invalid password',
    username: 'standard_user',
    password: 'wrong_password',
    expectedError: 'Username and password do not match'
  },
  {
    testName: 'Locked out user',
    username: 'locked_out_user',
    password: 'secret_sauce',
    expectedError: 'Sorry, this user has been locked out'
  }
];

module.exports = loginData;