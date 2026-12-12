

export const users = {
  standard: {
    username: process.env.STANDARD_USER as string,
    password: process.env.PASSWORD as string,
  },
  locked: {
    username: process.env.LOCKED_USER as string,
    password: process.env.PASSWORD as string,
  }};
  export const errors = {
  locked: 'Epic sadface: Sorry, this user has been locked out.',
  wrongPassword: 'Epic sadface: Username and password do not match any user in this service',
  noUsername: 'Epic sadface: Username is required',
  noPassword: 'Epic sadface: Password is required',
};

export const products = {
  backpack: 'Sauce Labs Backpack',
  bikeLight: 'Sauce Labs Bike Light',
};

