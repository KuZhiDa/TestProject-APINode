import { Controller, Get, Param, Query, ValidationPipe } from '@nestjs/common'
import { EvmService } from './evm.service'

@Controller('evm')
export class EvmController {
	constructor(private readonly evmService: EvmService) {}

	@Get('block/:height')
	async getBlock(@Param('height') height: number) {
		return this.evmService.infoBlock(height)
	}

	@Get('transactions/:hash')
	async getTransaction(@Param('hash') hash: string) {
		return this.evmService.infoTransactions(hash)
	}
}
