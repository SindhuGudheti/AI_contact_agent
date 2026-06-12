import { ContactEntity } from '../entities/contact.entity.js';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface IContactService {
  createContact(contact: ContactEntity): Promise<ApiResponse<any>>;
}