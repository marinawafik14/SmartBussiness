import { Environment } from '@abp/ng.core';

const baseUrl = 'http://localhost:4200';

export const environment = {
  production: false,
  application: {
    baseUrl,
    name: 'SmartBusiness',
    logoUrl: '',
  },
  oAuthConfig: {
    issuer: 'https://localhost:44342/',
    redirectUri: baseUrl,
    clientId: 'SmartBusiness_App',
    responseType: 'code',
    scope: 'offline_access SmartBusiness',
    requireHttps: true,
  },
  apis: {
    default: {
      url: 'https://localhost:44342',
      rootNamespace: 'SmartBusiness',
    },
  },
} as Environment;
