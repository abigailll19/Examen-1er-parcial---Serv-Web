import { Controller, Post, Body, Get } from '@nestjs/common';
import { WebhookService } from './webhook.service';
import { NotificationDto } from '../webhook/dto/notification.dto';

@Controller('webhook')
export class WebhookController {
  constructor(private readonly webhookService: WebhookService) {}

  @Post('notifications')
  async handleNotification(@Body() notificationDto: NotificationDto) {
    return await this.webhookService.processNotification(notificationDto);
  }

  @Get('status')
  getStatus() {
    return {
      status: 'active',
      message: 'Webhook service is running',
    };
  }
}
