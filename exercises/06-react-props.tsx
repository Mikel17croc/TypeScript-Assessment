import type { ReactNode } from "react";

/* ---- 6a. StudentCard ---- */

type StudentCardProps = {
  name: string;
  mark: number;
  status: "active" | "graduated";
  note?: string;
  onSelect: (name: string) => void;
};

export function StudentCard(props: StudentCardProps) {
  const { name, mark, status, note, onSelect } = props;

  return (
    <div
      onClick={() => onSelect(name)}
      style={{
        border: "1px solid #ccc",
        borderRadius: 8,
        padding: 12,
        margin: 8,
        cursor: "pointer",
      }}
    >
      <h3>{name}</h3>
      <p>Mark: {mark}</p>
      <p>Status: {status}</p>
      {note ? (
        <p>
          <em>{note}</em>
        </p>
      ) : null}
    </div>
  );
}

/* ---- 6b. Panel ---- */

type PanelProps = {
  heading: string;
  children: ReactNode;
};

export function Panel(props: PanelProps) {
  return (
    <section style={{ padding: 16 }}>
      <h2>{props.heading}</h2>
      {props.children}
    </section>
  );
}