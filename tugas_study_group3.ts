interface User {
    id: number;
    username: string;
    email: string;
}

class UserAccount implements User {
    id: number;
    username: string;
    email: string;

    constructor(id: number, username: string, email: string) {
        this.id = id;
        this.username = username;
        this.email = email;
    }

    getProfil(): void{
        console.log("Username:", this.username);
        console.log("Email:", this.email)
    }
}

const user_1 = new UserAccount(1, "Ezer Gurki", "ezergurki@gmail.com");
user_1.getProfil();