var UserAccount = /** @class */ (function () {
    function UserAccount(id, username, email) {
        this.id = id;
        this.username = username;
        this.email = email;
    }
    UserAccount.prototype.getProfil = function () {
        console.log("Username:", this.username);
        console.log("Email:", this.email);
    };
    return UserAccount;
}());
var user_1 = new UserAccount(1, "Ezer Gurki", "ezergurki@gmail.com");
user_1.getProfil();
