import { Injectable } from '@nestjs/common';

@Injectable()
export class AdminService {
    navbarContact() {
        return {
            phonesNumber:[{
                phoneNo: '(+92) 3126747241',
                imageUrl: '/assets/pkFlag.png'
            },
            {
                phoneNo: '(+92) 3027655876',
                imageUrl: '/assets/pkFlag.png'
            }],
            
           emailAddress: [ {
                emailAddress : 'ib2suleman.ali@gmail.com'
            }
        ]
        };
    }
}