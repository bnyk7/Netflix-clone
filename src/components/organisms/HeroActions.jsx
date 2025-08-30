import React from 'react';
import { Play, Plus } from 'lucide-react';
import Button from '../atoms/Button';

const HeroActions = () => (
  <div style={{ display: 'flex', gap: '12px' }}>
    <Button variant="primary" icon={<Play size={20} fill="black" />}>
      Play
    </Button>
    <Button variant="secondary" icon={<Plus size={20} />}>
      More Info
    </Button>
  </div>
);

export default HeroActions;