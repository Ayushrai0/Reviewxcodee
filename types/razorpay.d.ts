// Type declaration for razorpay package
// Install with: bun add razorpay
declare module "razorpay" {
  interface RazorpayOptions {
    key_id: string;
    key_secret: string;
  }

  interface OrderCreateParams {
    amount: number;
    currency: string;
    receipt?: string;
    notes?: Record<string, string>;
  }

  interface Order {
    id: string;
    amount: number;
    currency: string;
    receipt: string;
    status: string;
  }

  interface Orders {
    create(params: OrderCreateParams): Promise<Order>;
  }

  class Razorpay {
    constructor(options: RazorpayOptions);
    orders: Orders;
  }

  export default Razorpay;
}
