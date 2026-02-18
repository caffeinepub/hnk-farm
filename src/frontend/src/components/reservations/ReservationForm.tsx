import { useState } from 'react';
import { useSubmitHarvestReservation } from '../../hooks/useQueries';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import GoldButton from '../common/GoldButton';
import type { FruitType } from '../../backend';

interface ReservationFormProps {
  productType: FruitType;
  quantity: number;
  productName: string;
}

export default function ReservationForm({
  productType,
  quantity,
  productName,
}: ReservationFormProps) {
  const [contactInfo, setContactInfo] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { identity, login, loginStatus } = useInternetIdentity();
  const submitMutation = useSubmitHarvestReservation();

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === 'logging-in';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isAuthenticated) {
      await login();
      return;
    }

    if (!contactInfo) {
      return;
    }

    try {
      await submitMutation.mutateAsync({
        productType,
        quantity: BigInt(quantity),
        contactInfo,
      });
      setSubmitted(true);
      setContactInfo('');
    } catch (error) {
      console.error('Reservation error:', error);
    }
  };

  if (submitted) {
    return (
      <div className="bg-cream p-8 rounded-sm text-center">
        <h3 className="text-2xl font-serif text-charcoal mb-4">Reservation Confirmed</h3>
        <p className="text-charcoal/70 mb-2">
          Your reservation for {quantity} kg of {productName} has been received.
        </p>
        <p className="text-sm text-charcoal/60">
          We will contact you shortly to finalize the details.
        </p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="bg-cream p-8 rounded-sm text-center">
        <p className="text-charcoal/70 mb-4">Please log in to confirm your reservation.</p>
        <GoldButton onClick={login} disabled={isLoggingIn} variant="filled">
          {isLoggingIn ? 'Logging in...' : 'Login to Continue'}
        </GoldButton>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="contactInfo" className="text-charcoal mb-2 block">
          Contact Information *
        </Label>
        <Textarea
          id="contactInfo"
          value={contactInfo}
          onChange={(e) => setContactInfo(e.target.value)}
          placeholder="Please provide your phone number and preferred delivery address"
          required
          rows={4}
          className="bg-white border-charcoal/20"
        />
      </div>

      <GoldButton
        type="submit"
        disabled={submitMutation.isPending}
        variant="filled"
        className="w-full"
      >
        {submitMutation.isPending ? 'Confirming...' : 'Confirm Reservation'}
      </GoldButton>
    </form>
  );
}
