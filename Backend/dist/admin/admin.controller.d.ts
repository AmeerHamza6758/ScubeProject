import { AdminService } from './admin.service';
export declare class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
    getContactNumber(): {
        phonesNumber: {
            phoneNo: string;
            imageUrl: string;
        }[];
        emailAddress: {
            emailAddress: string;
        }[];
    };
}
