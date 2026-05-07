import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class HealthService {
  constructor(private dataSource: DataSource) {}

  async checkHealth() {
    let dbStatus = 'up';

    try {
      await this.dataSource.query('SELECT 1');
    } catch (error) {
      dbStatus = 'down';
    }

    return {
      status: dbStatus === 'up' ? 'ok' : 'error',
      services: {
        database: dbStatus,
        api: 'up',
      },
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    };
  }
}