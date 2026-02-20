import { Body, Controller, Delete, Get, Param, Post, Put, Query } from "@nestjs/common";
import { LegalService } from "./legal.service";
import { CreateLegalDto } from "./dto/create-legal.dto";


@Controller('legals')
export class LegalController {
    constructor (
        private readonly service: LegalService,
    ) {}

    @Get()
    async findAll(
        @Query('page') 
        page: number = 1,
        @Query('limit') 
        limit: number = 10,
        @Query('title') 
        title?: string,
    ) {
        return this.service.findAll(page, limit, title);
    }

    @Get(':id')
    async findOne(@Param('id') id: string) {
        return this.service.findOne(id);
    }

    @Post()
    async create(@Body() data: CreateLegalDto) {
        return this.service.create(data);
    }

    @Delete(':id')
    async delete(@Param('id')id: string) {
        return this.service.delete(id);
    }

    @Put(':id')
    async update(
        @Param('id') 
        id: string, 
        @Body()
        data: Partial<CreateLegalDto>
    ) {
        return this.service.update(id, data);
    }
    
}