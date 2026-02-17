export default function PropsTester(props) {
  console.log(props);

  return (
    <div
      style={{
        border: "solid white",
        borderRadius: "8px",
        padding: " 16px",
        margin: "10px, 0",
        boxShadow: "0 2px 5px",
      }}
    >
      {props.children}
    </div>
  );
}
