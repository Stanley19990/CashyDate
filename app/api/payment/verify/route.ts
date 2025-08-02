import { type NextRequest, NextResponse } from "next/server"
import { paymentService } from "../../../../lib/payment"

export async function POST(request: NextRequest) {
  try {
    const { transactionId, method } = await request.json()

    const verification = await paymentService.verifyPayment(transactionId, method)

    if (verification) {
      return NextResponse.json({ success: true, data: verification })
    }

    return NextResponse.json({ success: false, error: "Verification failed" })
  } catch (error) {
    console.error("Payment verification error:", error)
    return NextResponse.json({ error: "Verification failed" }, { status: 500 })
  }
}
