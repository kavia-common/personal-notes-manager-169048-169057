class HealthService {
    // PUBLIC_INTERFACE
    getStatus() {
      /** Returns basic service health info. */
      return {
        status: 'ok',
        message: 'Service is healthy',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development'
      };
    }
  }
  
module.exports = new HealthService();
