import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { Repository } from 'typeorm';
import { Subscription } from './entities/subscription.entity';
export declare class SubscriptionService {
    private readonly subscriptionRepository;
    constructor(subscriptionRepository: Repository<Subscription>);
    userMails(createSubscriptionDto: CreateSubscriptionDto): Promise<Subscription>;
}
