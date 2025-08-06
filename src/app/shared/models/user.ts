export interface Iusers{
    fullname: string;
    userRole: 'Admin' | 'Candidate' | 'Super Admin';
    userId: string;
}