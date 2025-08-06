export interface Iproducts {
    prodName: string;
    canReturn: string;
    prodId: string;
    prodStatus : 'Dispatched' | 'Delivered' | 'In-Progress'
}