
export class UsersEntity {
    public name: string;
    public email: string;
    public descriptor: string;

    constructor(
        name: string,
        email: string,
        descriptor: string
    ) {

        this.descriptor = descriptor;
        this.email = email;
        this.name = name;
    }
}