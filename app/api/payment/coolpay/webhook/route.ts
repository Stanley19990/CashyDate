import { type NextRequest, NextResponse } from "next/server"
import { paymentService } from "../../../../../lib/payment"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Verify webhook signature (implement based on CoolPay docs)
    // const signature = request.headers.get('x-coolpay-signature')

    const { status, reference, metadata } = body

    if (status === "successful" || status === "completed") {
      await paymentService.updatePaymentStatus(reference, "completed", metadata?.userId)

      return NextResponse.json({ success: true, message: "Payment confirmed" })
    } else {
      await paymentService.updatePaymentStatus(reference, "failed", metadata?.userId)

      return NextResponse.json({ success: false, message: "Payment failed" })
    }
  } catch (error) {
    console.error("CoolPay webhook error:", error)
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 })
  }
}
