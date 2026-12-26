import { Meta, StoryObj } from "@storybook/nextjs-vite";
import Spinner from "./Spinner";

const meta = {
  title: 'Components/Spinner',
  component: Spinner,
  tags: ['autodocs'],

} satisfies Meta<typeof Spinner>;

export default meta;

type Story = StoryObj<typeof Spinner>;

export const Default: Story = {
  args: {}
};
