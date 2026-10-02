-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "shipping" DECIMAL(10,2),
ADD COLUMN     "shippingAddress" TEXT,
ADD COLUMN     "shippingCity" TEXT,
ADD COLUMN     "shippingCountry" TEXT,
ADD COLUMN     "shippingEmail" TEXT,
ADD COLUMN     "shippingFirstName" TEXT,
ADD COLUMN     "shippingLastName" TEXT,
ADD COLUMN     "shippingPostalCode" TEXT;
