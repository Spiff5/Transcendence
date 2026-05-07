import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import nodemailer, { Transporter } from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter: Transporter;

  constructor(private configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: this.configService.get<string>('EMAIL_USER'),
        pass: this.configService.get<string>('EMAIL_PASS'),
      },
    });
  }

  async send2FAEmail(email: string, code: string): Promise<void> {
    try {
      const user = this.configService.get<string>('EMAIL_USER');

      await this.transporter.sendMail({
        from: user,
        to: email,
        subject: 'Your 2FA Code',
        text: `Your login code is: ${code}`,
      });

    } catch (err) {
      console.error('EMAIL SEND ERROR:', err);
      throw new Error('Email sending failed');
    }
  }
}