import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './create-products.dto';
import { JwtAuthGuard } from 'src/comm/jwt-auth.guard';
import { CurrentUser } from 'src/comm/current-user-decorator';
import { LoggingInterceptor } from 'src/comm/logging/logging.interceptor';
// @UseInterceptors(LoggingInterceptor)
@Controller('products')
@UseGuards(JwtAuthGuard)
export class ProductsController {
  constructor(private readonly productService: ProductsService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  getAllProducts() {
    return this.productService.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  findOne(@Param('id', ParseIntPipe) id: number) {
    return 'Product ' + id;
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() dto: CreateProductDto) {
    return this.productService.create(dto);
  }
  @Get('get/user')
  getUser(@CurrentUser() user) {
    return {
      message: 'Success',
      user,
    };
  }
}
