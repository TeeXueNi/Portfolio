import { Reveal } from "./Reveal";

type Props = {
  index: string;
  code: string;
  title: string;
  kicker?: string;
};

export function SectionHeader({ index, code, title, kicker }: Props) {
  return (
    <Reveal className="mb-10 md:mb-12">
      <p className="label">
        / {index} <span className="text-accent">//</span> {code}
      </p>
      <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">{title}</h2>
      {kicker && <p className="mt-4 max-w-xl text-muted">{kicker}</p>}
    </Reveal>
  );
}
