import { Injectable } from '@nestjs/common';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Subscription } from './entities/subscription.entity';

@Injectable()
export class SubscriptionService {
  constructor(
    @InjectRepository(Subscription)
    private readonly subscriptionRepository: Repository<Subscription>,
  ) {}

  async userMails(createSubscriptionDto: CreateSubscriptionDto) {
    const data = this.subscriptionRepository.create(createSubscriptionDto);
    return this.subscriptionRepository.save(data);
  }
}
