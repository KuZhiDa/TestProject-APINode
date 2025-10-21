import { Controller, Get, Param } from '@nestjs/common'
import { CosmosService } from './cosmos.service'

@Controller('cosmos')
export class CosmosController {
	constructor(private readonly cosmosService: CosmosService) {}
	@Get('block/:height')
	async getBlock(@Param('height') height: number) {
		return this.cosmosService.infoBlock(height)
	}

	@Get('transactions/:hash')
	async getTransaction(@Param('hash') hash: string) {
		return this.cosmosService.infoTransactions(hash)
	}
}
