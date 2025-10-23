import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    return await this.prisma.product.create({
      data: createProductDto,
    });
  }

  async findAll() {
    const productos = await this.prisma.product.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    const valorTotal = productos.reduce((total, producto) => {
      return total + producto.precio * producto.cantidad;
    }, 0);

    return {
      productos,
      totalProductos: productos.length,
      valorTotal: Number(valorTotal.toFixed(2)),
      detalles: productos.map((p) => ({
        id: p.id,
        nombre: p.nombre,
        precio: p.precio,
        cantidad: p.cantidad,
        valorTotalProducto: Number((p.precio * p.cantidad).toFixed(2)),
      })),
    };
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException(`Producto con ID ${id} no encontrado`);
    }

    return product;
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    await this.findOne(id); // Verifica que existe

    return await this.prisma.product.update({
      where: { id },
      data: updateProductDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id); // Verifica que existe

    return await this.prisma.product.delete({
      where: { id },
    });
  }

  async removeAll() {
    const result = await this.prisma.product.deleteMany();
    return {
      message: `Se eliminaron ${result.count} productos`,
      count: result.count,
    };
  }
}