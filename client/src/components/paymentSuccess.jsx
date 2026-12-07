import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { GlobalContext } from '../services/Globalprovider';
import { useContext } from 'react';

export default function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const { ClearCart } = useContext(GlobalContext)
  const [orderStatus, setOrderStatus] = useState('loading'); // 'loading' | 'success' | 'error'
  const [message, setMessage] = useState('Confirming payment and saving your order...');

  useEffect(() => {
  ClearCart();
  }, []);


  useEffect(() => {
    if (!sessionId) {
      setOrderStatus('error');
      setMessage('Missing payment session ID in the URL.');
      return;
    }

    let isMounted = true;

    fetch('https://corebyte-tmf2.onrender.com/confirm-order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ sessionId }),
    })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(data.error || 'Failed to confirm order.');
        }
        if (isMounted) {
          setOrderStatus('success');
          setMessage('Payment succeeded and your order has been saved.');
        }
      })
      .catch((error) => {
        console.error('Error calling /confirm-order:', error);
        if (isMounted) {
          setOrderStatus('error');
          setMessage('Your payment went through, but the order could not be confirmed yet.');
        }
      });

    return () => {
      isMounted = false;
    };
  }, [sessionId]);

  return (
    <section
      style={{
        maxWidth: '560px',
        margin: '64px auto',
        padding: '32px',
        border: '1px solid #d1d5db',
        borderRadius: '10px',
        textAlign: 'center',
        marginTop: '150px'
      }}
    >
      <h1>
        {orderStatus === 'loading' && 'Processing Payment'}
        {orderStatus === 'success' && 'Payment Successful'}
        {orderStatus === 'error' && 'Order Status'}
      </h1>

      <p style={{ marginTop: '12px', fontSize: '1.05rem' }}>{message}</p>

      {sessionId && (
        <p style={{ marginTop: '16px', fontSize: '0.85rem', opacity: 0.75, wordBreak: 'break-all' }}>
          Session ID: <strong>{sessionId}</strong>
        </p>
      )}

      <div style={{ marginTop: '28px' }}>
        <Link
          to="/"
          style={{
            display: 'inline-block',
            padding: '10px 20px',
            borderRadius: '6px',
            border: '1px solid currentColor',
            textDecoration: 'none',
          }}
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
}