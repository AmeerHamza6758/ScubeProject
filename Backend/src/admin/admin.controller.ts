import { AdminService } from './admin.service';
import { Controller, Get } from '@nestjs/common';

@Controller('admin')
export class AdminController {
    constructor(private readonly adminService:AdminService){}
    @Get('contactNumber')
    getContactNumber(){
        const contactNumber = this.adminService.navbarContact()
        return contactNumber;
    }
}
