import { useState } from 'react';
import { useSubmitDirectCircleRequest } from '../../hooks/useQueries';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import GoldButton from '../common/GoldButton';
import type { FruitType } from '../../backend';

export default function DirectCircleForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [preferredFruit, setPreferredFruit] = useState<string>('apples');
  const [submitted, setSubmitted] = useState(false);

  const submitMutation = useSubmitDirectCircleRequest();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email) {
      return;
    }

    const fruitType: FruitType =
      preferredFruit === 'apples'
        ? { __kind__: 'apples', apples: null }
        : preferredFruit === 'pears'
        ? { __kind__: 'pears', pears: null }
        : preferredFruit === 'plums'
        ? { __kind__: 'plums', plums: null }
        : { __kind__: 'other', other: preferredFruit };

    try {
      await submitMutation.mutateAsync({
        name,
        email,
        message,
        preferredFruit: fruitType,
      });
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
      setPreferredFruit('apples');
    } catch (error) {
      console.error('Submission error:', error);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <h3 className="text-2xl font-serif text-charcoal mb-4">Thank You</h3>
        <p className="text-charcoal/70 mb-6">
          Your request has been received. We will be in touch shortly.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="text-gold hover:text-gold/80 transition-colors underline"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="name" className="text-charcoal mb-2 block">
          Name *
        </Label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="bg-white/50 border-charcoal/20"
        />
      </div>

      <div>
        <Label htmlFor="email" className="text-charcoal mb-2 block">
          Email *
        </Label>
        <Input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="bg-white/50 border-charcoal/20"
        />
      </div>

      <div>
        <Label htmlFor="message" className="text-charcoal mb-2 block">
          Message
        </Label>
        <Textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          className="bg-white/50 border-charcoal/20"
        />
      </div>

      <div>
        <Label htmlFor="fruit" className="text-charcoal mb-2 block">
          Preferred Fruit Interest
        </Label>
        <Select value={preferredFruit} onValueChange={setPreferredFruit}>
          <SelectTrigger className="bg-white/50 border-charcoal/20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="apples">Apples</SelectItem>
            <SelectItem value="pears">Pears</SelectItem>
            <SelectItem value="plums">Plums</SelectItem>
            <SelectItem value="cherries">Cherries</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <GoldButton
        type="submit"
        disabled={submitMutation.isPending}
        variant="filled"
        className="w-full"
      >
        {submitMutation.isPending ? 'Submitting...' : 'Request Access'}
      </GoldButton>
    </form>
  );
}
