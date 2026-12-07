import type { KanbanColumn } from "@/lib/content";
import styles from "./IncubationBoard.module.css";

/** Four-column Idea / Validate / Build / Launch board. */
export function IncubationBoard({ columns }: { columns: KanbanColumn[] }) {
  return (
    <div className={styles.kan}>
      {columns.map((column) => (
        <div key={column.title}>
          <h4>{column.title}</h4>
          {column.cards.map((card) => (
            <div className={card.highlighted ? styles.highlight : undefined} key={card.title}>
              {card.title}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
