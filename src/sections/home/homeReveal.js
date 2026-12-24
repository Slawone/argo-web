import { motionVariants } from "@/config";

export const homeReveal = {
  variants: motionVariants.containerVariants,
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true },
};

export const { textVariants, itemVariants } = motionVariants;
