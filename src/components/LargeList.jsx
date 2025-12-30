import ListItem from "./ListItem";

export default function LargeList({ items, onDelete }) {
  return (
    <ul>
      {items.map(item => (
        <ListItem
          key={item.id}
          item={item}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
