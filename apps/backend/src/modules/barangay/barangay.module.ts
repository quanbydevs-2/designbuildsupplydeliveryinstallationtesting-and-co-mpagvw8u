import { Module } from "@nestjs/common"
import { BarangayController } from "./barangay.controller"
import { BarangayService } from "./barangay.service"

@Module({
  controllers: [BarangayController],
  providers: [BarangayService],
})
export class BarangayModule {}