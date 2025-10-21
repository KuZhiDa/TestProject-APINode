import { BadRequestException, Injectable } from '@nestjs/common'
import axios from 'axios'

@Injectable()
export class EvmService {
	private url = process.env.URL_EVM

	async infoBlock(height: number) {
		if (!this.url) {
			throw new BadRequestException('Не указана ссылка на удаленный сервер.')
		}
		const res = await axios.post(this.url, {
			jsonrpc: '2.0',
			method: 'eth_getBlockByNumber',
			params: [`0x${height.toString(16)}`, false],
			id: '20',
		})
		const block = res.data.result
		if (!block) {
			throw new BadRequestException('Блока с таким номером нет.')
		}
		return {
			height: parseInt(block.number, 16),
			hash: block.hash,
			parentHash: block.parentHash,
			gasLimit: parseInt(block.gasLimit, 16),
			gasUsed: parseInt(block.gasUsed, 16),
			size: parseInt(block.size, 16),
		}
	}

	async infoTransactions(hash: string) {
		if (!this.url) {
			throw new BadRequestException('Не указана ссылка на удаленный сервер.')
		}
		const res = await axios.post(this.url, {
			jsonrpc: '2.0',
			method: 'eth_getTransactionByHash',
			params: [hash],
			id: '20',
		})
		const transactions = res.data.result
		if (!transactions) {
			throw new BadRequestException('Транзакции с таким хешем нет.')
		}
		return {
			hash: transactions.hash,
			to: transactions.to,
			from: transactions.from,
			value: transactions.value,
			input: transactions.input,
			maxFeePerGas: transactions.maxFeePerGas,
			maxPriorityFeePerGas: transactions.maxPriorityFeePerGas,
			gasPrice: transactions.gasPrice,
		}
	}
}
