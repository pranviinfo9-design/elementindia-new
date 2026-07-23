type Props = {
  label: string;
  align?: "left" | "center";
};

export default function HomeSectionBadge({ label, align = "left" }: Props) {
  return (
    <span className={`home-section-badge${align === "center" ? " is-center" : ""}`}>
      <span className="home-section-badge-slash">//</span>
      {label.replace(/^\/\/\s*/, "")}
    </span>
  );
}
