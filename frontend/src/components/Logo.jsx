export default function Logo({ height = 40 }) {
  return (
    <img
      src="/logo.png"
      alt="AutoTrust Car Rental"
      style={{ height, width: "auto" }}
      className="block select-none"
      draggable="false"
    />
  );
}