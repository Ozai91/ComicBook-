import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { submitToStore, formError } from '../api';

export const CheckoutPage = () => {
  const { state, clearCart } = useCart();
  const [receipt, setReceipt] = useState<{ number: string; total: number } | null>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const shipping = state.total >= 50 ? 0 : 5.99;
  const tax = Math.round(state.total * 0.08 * 100) / 100;
  const total = Math.round((state.total + shipping + tax) * 100) / 100;

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!state.items.length) return;
    const details = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError('');
    try {
      const result = await submitToStore<{ reference: string; total: number }>('orders', {
        ...details, items: state.items.map(({ id, quantity }) => ({ id, quantity })),
      });
      setReceipt({ number: result.reference, total: result.total });
      clearCart();
      window.scrollTo(0, 0);
    } catch (err) { setError(formError(err)); }
    finally { setBusy(false); }
  };

  if (receipt) return (
    <section className="checkout-layout">
      <Card><CardHeader><CardTitle>Order received</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <p>Order reference: <strong>{receipt.number}</strong></p>
          <p>Order total: ${receipt.total.toFixed(2)}</p>
          <p>Your order is pending. No payment has been collected.</p>
          <Button asChild><Link to="/products">Continue browsing</Link></Button>
        </CardContent>
      </Card>
    </section>
  );

  if (!state.items.length) return (
    <section className="checkout-layout">
      <h1 className="text-2xl font-bold">Your cart is empty</h1>
      <Button asChild><Link to="/products">Browse comics</Link></Button>
    </section>
  );

  return (
    <section className="checkout-layout">
      <Link to="/cart" className="text-blue-600">← Back to cart</Link>
      <h1 className="text-3xl font-bold">Checkout</h1>
      <p className="text-muted-foreground">Submit your order for manual processing. Payment is not collected online.</p>
      <div className="checkout-columns">
        <Card><CardHeader><CardTitle>Shipping details</CardTitle></CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-4">
              <label className="checkout-field">Full name<Input name="name" required autoComplete="name" /></label>
              <label className="checkout-field">Email<Input name="email" required type="email" autoComplete="email" /></label>
              <label className="checkout-field">Street address<Input name="address" required autoComplete="street-address" /></label>
              <label className="checkout-field">City<Input name="city" required autoComplete="address-level2" /></label>
              <label className="checkout-field">State<Input name="region" required autoComplete="address-level1" /></label>
              <label className="checkout-field">ZIP code<Input name="postal" required autoComplete="postal-code" /></label>
              {error && <p role="alert">{error}</p>}
              <Button type="submit" disabled={busy} className="w-full">Place order</Button>
            </form>
          </CardContent>
        </Card>
        <Card><CardHeader><CardTitle>Order summary</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {state.items.map(item => <div key={item.id} className="flex justify-between gap-4">
              <span>{item.title} × {item.quantity}</span><span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>)}
            <hr />
            <div className="flex justify-between"><span>Subtotal</span><span>${state.total.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>${shipping.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Estimated tax</span><span>${tax.toFixed(2)}</span></div>
            <div className="flex justify-between font-bold"><span>Total</span><span>${total.toFixed(2)}</span></div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
