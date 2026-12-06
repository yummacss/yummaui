import Field from "./field";

export default function FieldPrefix() {
  return (
    <Field
      label="Custom domain"
      placeholder="stylecentcss.com/ui"
      prefixNode="https://"
    />
  );
}
