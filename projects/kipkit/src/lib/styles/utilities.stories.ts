
import type { Meta, StoryObj } from '@storybook/angular-vite';

const meta: Meta = {
  title: 'Foundations/Utilities',
};

export default meta;

type Story = StoryObj<typeof meta>;

export const FlexAndSpacing: Story = {
  render: () => ({
    template: `
      <div
        class="kip-flex kip-items-center kip-gap-4 kip-p-4 kip-rounded-lg"
        style="background: var(--kip-surface);"
      >
        <div
          class="kip-p-4 kip-rounded-md"
          style="
            background: var(--kip-primary);
            color: var(--kip-on-primary);
          "
        >
          Élément 1
        </div>

        <div
          class="kip-p-4 kip-rounded-md"
          style="
            background: var(--kip-primary);
            color: var(--kip-on-primary);
          "
        >
          Élément 2
        </div>
      </div>
    `,
  }),
};

export const ResponsiveGrid: Story = {
  render: () => ({
    template: `
      <div
        class="kip-grid kip-grid-cols-1 kip-md-grid-cols-3 kip-gap-4 kip-p-4"
        style="background: var(--kip-surface)"
      >
        @for (item of [1, 2, 3]; track item) {
          <div
            class="kip-p-4 kip-rounded-md"
            style="
              background: var(--kip-primary);
              color: var(--kip-on-primary);
            "
          >
            Élément {{ item }}
          </div>
        }
      </div>
    `,
  }),
};
