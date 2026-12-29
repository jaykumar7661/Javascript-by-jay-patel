const accountId = 7661
let accountEmail = "jay@patel.com"
var accountPassword ="7661"
accountCity = "surat"

//accountId = 2// not allowed
accountEmail = "mahi@.com"
accountPassword = "4561"
accountCity = "ankleswer"
let accountState = "Gujarat"

console.log(accountId);
/*
prefer not to use var
because of issue in block scope and function scope  is chhe te bhai 

*/
 console.table([accountId,accountEmail,accountPassword,accountCity,accountState])
