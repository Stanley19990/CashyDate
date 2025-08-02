import { supabase } from "./supabase"

// Payment configuration - ADD YOUR API KEYS HERE
const PAYMENT_CONFIG = {
  monetbil: {
    apiKey: process.env.NEXT_PUBLIC_MONETBIL_API_KEY || "", // ADD YOUR MONETBIL API KEY
    serviceKey: process.env.MONETBIL_SERVICE_KEY || "", // ADD YOUR MONETBIL SERVICE KEY
    baseUrl: "https://api.monetbil.com/payment/v1/",
  },
  coolpay: {
    apiKey: process.env.NEXT_PUBLIC_COOLPAY_API_KEY || "", // ADD YOUR COOLPAY API KEY
    secretKey: process.env.COOLPAY_SECRET_KEY || "", // ADD YOUR COOLPAY SECRET KEY
    baseUrl: "https://api.coolpay.com/v1/",
  },
}

export interface PaymentRequest {
  amount: number
  currency: string
  method: "monetbil" | "coolpay"
  paymentType: "mobile_money" | "card" | "paypal"
  userId: string
  email: string
  phone?: string
  provider?: "mtn" | "orange" | "visa" | "mastercard" | "paypal"
}

export interface PaymentResponse {
  success: boolean
  transactionId?: string
  paymentUrl?: string
  error?: string
  reference?: string
}

export const paymentService = {
  // Initialize Monetbil payment
  async initializeMonetbilPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      const payload = {
        amount: request.amount,
        currency: request.currency,
        item_ref: `cashydate_premium_${request.userId}`,
        payment_ref: `CD_${Date.now()}_${request.userId}`,
        user: request.userId,
        email: request.email,
        phone: request.phone,
        return_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/success`,
        notify_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/payment/monetbil/webhook`,
        logo: `${process.env.NEXT_PUBLIC_APP_URL}/logo.png`,
        country: "CM", // Default to Cameroon, can be dynamic
        operator: request.provider?.toUpperCase(),
      }

      const response = await fetch(`${PAYMENT_CONFIG.monetbil.baseUrl}placePayment`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${PAYMENT_CONFIG.monetbil.apiKey}`,
        },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (data.success) {
        // Store payment record
        await this.createPaymentRecord({
          userId: request.userId,
          amount: request.amount,
          currency: request.currency,
          method: "monetbil",
          paymentType: request.paymentType,
          transactionId: data.payment_token,
          status: "pending",
          provider: request.provider,
        })

        return {
          success: true,
          transactionId: data.payment_token,
          paymentUrl: data.payment_url,
          reference: data.payment_ref,
        }
      }

      return { success: false, error: data.message || "Payment initialization failed" }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  },

  // Initialize CoolPay payment
  async initializeCoolPayPayment(request: PaymentRequest): Promise<PaymentResponse> {
    try {
      const payload = {
        amount: request.amount,
        currency: request.currency,
        reference: `CD_${Date.now()}_${request.userId}`,
        description: "CashyDate Premium Subscription",
        customer: {
          email: request.email,
          phone: request.phone,
          name: `User_${request.userId}`,
        },
        payment_method: request.paymentType,
        provider: request.provider,
        callback_url: `${process.env.NEXT_PUBLIC_APP_URL}/payment/success`,
        webhook_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/payment/coolpay/webhook`,
        metadata: {
          userId: request.userId,
          service: "cashydate_premium",
        },
      }

      const response = await fetch(`${PAYMENT_CONFIG.coolpay.baseUrl}payments/initialize`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${PAYMENT_CONFIG.coolpay.apiKey}`,
          "X-API-Key": PAYMENT_CONFIG.coolpay.secretKey,
        },
        body: JSON.stringify(payload),
      })

      const data = await response.json()

      if (data.status === "success") {
        // Store payment record
        await this.createPaymentRecord({
          userId: request.userId,
          amount: request.amount,
          currency: request.currency,
          method: "coolpay",
          paymentType: request.paymentType,
          transactionId: data.data.reference,
          status: "pending",
          provider: request.provider,
        })

        return {
          success: true,
          transactionId: data.data.reference,
          paymentUrl: data.data.authorization_url,
          reference: data.data.reference,
        }
      }

      return { success: false, error: data.message || "Payment initialization failed" }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  },

  // Create payment record in database
  async createPaymentRecord(record: {
    userId: string
    amount: number
    currency: string
    method: string
    paymentType: string
    transactionId: string
    status: string
    provider?: string
  }) {
    try {
      const { error } = await supabase.from("payments").insert({
        user_id: record.userId,
        amount: record.amount,
        currency: record.currency,
        payment_method: record.method,
        payment_type: record.paymentType,
        transaction_id: record.transactionId,
        status: record.status,
        provider: record.provider,
        created_at: new Date().toISOString(),
      })

      if (error) throw error
    } catch (error) {
      console.error("Error creating payment record:", error)
    }
  },

  // Verify payment status
  async verifyPayment(transactionId: string, method: "monetbil" | "coolpay") {
    try {
      let response
      if (method === "monetbil") {
        response = await fetch(`${PAYMENT_CONFIG.monetbil.baseUrl}checkPayment`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${PAYMENT_CONFIG.monetbil.apiKey}`,
          },
          body: JSON.stringify({ paymentId: transactionId }),
        })
      } else {
        response = await fetch(`${PAYMENT_CONFIG.coolpay.baseUrl}payments/verify/${transactionId}`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${PAYMENT_CONFIG.coolpay.apiKey}`,
            "X-API-Key": PAYMENT_CONFIG.coolpay.secretKey,
          },
        })
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error("Error verifying payment:", error)
      return null
    }
  },

  // Update payment status
  async updatePaymentStatus(transactionId: string, status: string, userId?: string) {
    try {
      const { error } = await supabase
        .from("payments")
        .update({ status, updated_at: new Date().toISOString() })
        .eq("transaction_id", transactionId)

      if (error) throw error

      // If payment successful, update user premium status
      if (status === "completed" && userId) {
        await supabase.from("users").update({ has_paid: true, is_premium: true }).eq("id", userId)
      }
    } catch (error) {
      console.error("Error updating payment status:", error)
    }
  },

  // Get user payments
  async getUserPayments(userId: string) {
    try {
      const { data, error } = await supabase
        .from("payments")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false })

      if (error) throw error
      return data
    } catch (error) {
      console.error("Error fetching user payments:", error)
      return []
    }
  },
}
