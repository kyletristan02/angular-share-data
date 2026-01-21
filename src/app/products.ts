import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Products {
  getProducts() {
    return [
      { productid: 201, productname: 'Asus ROG Strix G15 Laptop', description: 'AMD Ryzen processors, NVIDIA GeForce GPUs', price: 45000 },
      { productid: 202, productname: 'Logitech G304 Mouse', description: 'Wireless', price: 1780 },
      { productid: 203, productname: 'RAKK Kimat XT3 Keyboard', description: 'Mechanical', price: 2100 },
      { productid: 204, productname: 'MSI Gaming Optix Monitor', description: '144 Hz', price: 3000 }
    ];
  }
}
