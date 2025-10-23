export class Product {
  id: string;
  nombre: string;
  precio: number;
  cantidad: number;
  createdAt: Date;
  updatedAt: Date;

  constructor(partial: Partial<Product>) {
    Object.assign(this, partial);
  }

  getValorTotal(): number {
    return this.precio * this.cantidad;
  }
}