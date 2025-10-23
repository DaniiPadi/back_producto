import {Controller, Get, Post, Body, Param, Delete, Put, HttpCode, HttpStatus} from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('productos')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createProductDto: CreateProductDto) {
    const producto = await this.productService.create(createProductDto);
    return {
      message: 'Producto registrado exitosamente',
      producto,
    };
  }

  @Get()
  async findAll() {
    return await this.productService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.productService.findOne(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateProductDto: UpdateProductDto,
  ) {
    const producto = await this.productService.update(id, updateProductDto);
    return {
      message: 'Producto actualizado exitosamente',
      producto,
    };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async remove(@Param('id') id: string) {
    const producto = await this.productService.remove(id);
    return {
      message: 'Producto eliminado exitosamente',
      producto,
    };
  }

  @Delete()
  @HttpCode(HttpStatus.OK)
  async removeAll() {
    return await this.productService.removeAll();
  }
}