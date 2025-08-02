import { type NextRequest, NextResponse } from "next/server"
import { paymentService } from "../../../../../lib/payment"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Verify webhook signature (implement based on Monetbil docs)
    // const signature = request.headers.get('x-monetbil-signature')

    const { status, payment_ref, user, payment_token } = body

    if (status === "success") {
      await paymentService.updatePaymentStatus(payment_token, "completed", user)

      return NextResponse.json({ success: true, message: "Payment confirmed" })
    } else {
      await paymentService.updatePaymentStatus(payment_token, "failed", user)

      return NextResponse.json({ success: false, message: "Payment failed" })
    }
  } catch (error) {
    console.error("Monetbil webhook error:", error)
    return NextResponse.json({ error: "Webhook processing failed" }, { status: 500 })
  }
}
