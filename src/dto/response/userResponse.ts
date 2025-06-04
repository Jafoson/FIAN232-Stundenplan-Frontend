
export interface AddressResponse {
  street: string;
  houseNumber: string;
  postalCode: string;
  city: string;
}

export interface UserResponse {
  id: string;
  name: string;
  lastname: string;
  email: string;
  telefonNummer: string;
  birthDate: string;
  roles: string[];
  courseIds: number[];
  address: AddressResponse;
}
