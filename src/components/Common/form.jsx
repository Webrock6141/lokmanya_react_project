// src/components/ui/form.jsx
export function Form({ children, onSubmit }) {
  return <form onSubmit={onSubmit}>{children}</form>;
}
