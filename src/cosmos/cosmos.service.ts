import { BadRequestException, Injectable } from '@nestjs/common'
import axios from 'axios'
import crypto from 'crypto'

@Injectable()
export class CosmosService {
	private url = process.env.URL_COSMOS

	async infoBlock(height: number) {
		if (!this.url) {
			throw new BadRequestException('Не указана ссылка на удаленный сервер.')
		}
		const res = await axios.get(`${this.url}/block?height=${height}`)
		const block = res.data.block
		if (!block) {
			throw new BadRequestException('Блока с таким номером нет.')
		}
		return {
			height: parseInt(block.header.height),
			time: block.header.time,
			hash: res.data.block_id.hash,
			proposedAddress: block.header.proposer_address,
		}
	}

	async infoTransactions(hash: string) {
		if (!this.url) {
			throw new BadRequestException('Не указана ссылка на удаленный сервер.')
		}
		const res = await axios.get(`${this.url}/tx?hash=${hash}`)
		const tx = res.data.tx_response
		console.log(`${this.url}/tx?hash=${hash}`)
		if (!tx) {
			throw new BadRequestException('Транзакции с таким хешем нет.')
		}
		return {}
	}
}
