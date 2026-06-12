import axios from 'axios';
import { ENV } from '../../config/environment.js';
import { ContactEntity } from '../../core/entities/contact.entity.js';
import { IContactService, ApiResponse } from '../../core/interfaces/contact-service.interface.js';

export class BayPublicService implements IContactService {
  // Target URL provided in the API requirements documentation
  private readonly apiUrl = 'https://public-api.backatyou.com/v1/contacts'; 

  async createContact(contact: ContactEntity): Promise<ApiResponse<any>> {
    // BREAKPOINT 1 — contact input check cheyyandi: contact data correct ga vasthundha?
    console.log('[BP-1] createContact called with:', JSON.stringify(contact, null, 2));

    try {
      // BREAKPOINT 2 — payload build avuthundha check cheyyandi
      const payload = {
        firstName: contact.firstName,
        lastName: contact.lastName,
        title: contact.title || 'Mr',
        companyName: contact.companyName || 'BayIndia',
        sourceName: contact.sourceName || 'ClientBAY Contact',
        isLead: contact.isLead ?? false,
        assigned: { id: 'realistiq' },
        owner: { id: 'realistiq' },
        email: {
          primary: contact.email?.primary,
          secondary: contact.email?.secondary || contact.email?.primary
        },
        phone: contact.phone ? {
          primary: contact.phone.primary,
          secondary: contact.phone.secondary || contact.phone.primary
        } : undefined,
        address: {
          city: contact.address?.city || '',
          stateProvince: contact.address?.stateProvince || '',
          postalCode: contact.address?.postalCode || '',
          countryCode: contact.address?.countryCode || 'US'
        }
      };
      console.log('[BP-2] Payload built:', JSON.stringify(payload, null, 2));

      // BREAKPOINT 3 — token valid ga untundha? spaces/newlines unte issue
      const token = ENV.BAY_API_TOKEN.trim();
      console.log('[BP-3] Token length:', token.length, '| Starts with:', token.substring(0, 20));

      // BREAKPOINT 4 — API call chestundi, network reachable ga undha?
      console.log('[BP-4] Sending POST to:', this.apiUrl);
      const response = await axios.post(this.apiUrl, payload, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        timeout: 15000
      });

      // BREAKPOINT 5 — success response check cheyyandi
      console.log('[BP-5] API Response status:', response.status, '| data:', JSON.stringify(response.data, null, 2));

      return {
        success: true,
        data: response.data
      };
    } catch (error: any) {
      // BREAKPOINT 6 — exactly which error code vasthundho chuskovadam
      console.error('[BP-6] Error code:', error.code);
      console.error('[BP-6] Error message:', error.message);
      console.error('[BP-6] HTTP status:', error.response?.status);
      console.error('[BP-6] API error body:', JSON.stringify(error.response?.data, null, 2));

      const isTimeout = error.code === 'ETIMEDOUT' || error.code === 'ECONNABORTED';
      const isAuthError = error.response?.status === 401 || error.response?.status === 403;
      const userMessage = isTimeout
        ? 'CRM API is unreachable (connection timed out). Server offline or blocked.'
        : isAuthError
          ? 'Authentication failed — BAY_API_TOKEN invalid or expired.'
          : error.response?.data?.message || error.message || 'Unknown network error.';

      return {
        success: false,
        error: userMessage
      };
    }
  }
}