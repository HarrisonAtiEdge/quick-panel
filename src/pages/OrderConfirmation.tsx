import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Package, Truck } from 'lucide-react';

const OrderConfirmation = () => {
  const navigate = useNavigate();
  const orderNumber = `ORD-${Date.now()}`;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <CheckCircle className="h-16 w-16 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
          <p className="text-lg text-gray-600">
            Thank you for your purchase. Your order has been placed successfully.
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Order Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Order Number:</span>
              <span className="font-medium">{orderNumber}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Order Date:</span>
              <span className="font-medium">{new Date().toLocaleDateString()}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Status:</span>
              <span className="font-medium text-green-600">Processing</span>
            </div>
          </CardContent>
        </Card>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle>What's Next?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start space-x-3">
              <Package className="h-5 w-5 text-blue-500 mt-1" />
              <div>
                <h4 className="font-medium">Order Processing</h4>
                <p className="text-sm text-gray-600">
                  We're preparing your items for shipment. This usually takes 1-2 business days.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Truck className="h-5 w-5 text-blue-500 mt-1" />
              <div>
                <h4 className="font-medium">Shipping Updates</h4>
                <p className="text-sm text-gray-600">
                  You'll receive tracking information via email once your order ships.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <Button onClick={() => navigate('/')} className="w-full sm:w-auto">
            Continue Shopping
          </Button>
          <div>
            <p className="text-sm text-gray-600">
              Need help? Contact our support team at{' '}
              <a href="mailto:support@shophub.com" className="text-blue-600 hover:underline">
                support@shophub.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;