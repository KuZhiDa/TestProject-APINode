import { Module } from '@nestjs/common'
import { EvmModule } from './evm/evm.module'
import { CosmosModule } from './cosmos/cosmos.module'
import { ConfigModule } from '@nestjs/config'

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
		}),
		EvmModule,
		CosmosModule,
	],
})
export class AppModule {}
