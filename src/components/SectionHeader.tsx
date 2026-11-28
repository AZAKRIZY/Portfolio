import MaskedLine from "./MaskedLine";

type SectionHeaderProps = {
  index: string;
  label: string;
  /** Two short lines; the second sits on the right, echoing the hero headline. */
  title: [string, string];
  intro?: string;
};

/** Hairline rule with a numbered caption, then a large two-line title. */
const SectionHeader = ({ index, label, title: [first, second], intro }: SectionHeaderProps) => (
  <header className="section-header">
    <p className="section-meta reveal">
      <span>({index})</span>
      <span>{label}</span>
    </p>
    <h2 className="section-title reveal-heading">
      <MaskedLine>{first}</MaskedLine>
      <MaskedLine className="section-title-end">{second}</MaskedLine>
    </h2>
    {intro && <p className="section-intro reveal">{intro}</p>}
  </header>
);

export default SectionHeader;
