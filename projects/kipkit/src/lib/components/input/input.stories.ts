
import type { Meta, StoryObj } from '@storybook/angular-vite';
import { Input } from './input';

const meta: Meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],

  render: (args) => ({
    props: args,
    template: `
      <div style="max-width: 360px;">
        <kip-input
          [label]="label"
          [placeholder]="placeholder"
          [type]="type"
          [value]="value"
          [disabled]="disabled"
          [required]="required"
          [hint]="hint"
          [error]="error"
        />
      </div>
    `,
  }),

  args: {
    label: 'Adresse e-mail',
    placeholder: 'nom@exemple.fr',
    type: 'email',
    value: '',
    disabled: false,
    required: false,
    hint: '',
    error: '',
  },

  argTypes: {
    type: {
      control: 'select',
      options: [
        'text',
        'email',
        'password',
        'search',
        'tel',
        'url',
      ],
    },
    disabled: {
      control: 'boolean',
    },
    required: {
      control: 'boolean',
    },
  },
};

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithHint: Story = {
  args: {
    label: 'Nom d’utilisateur',
    placeholder: 'Ex. Kipxel',
    type: 'text',
    hint: 'Entre 3 et 30 caractères.',
  },
};

export const Required: Story = {
  args: {
    label: 'Adresse e-mail',
    required: true,
  },
};

export const Error: Story = {
  args: {
    label: 'Adresse e-mail',
    value: 'exemple@',
    error: 'Adresse e-mail invalide.',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Adresse e-mail',
    placeholder: 'Champ désactivé',
    disabled: true,
  },
};
