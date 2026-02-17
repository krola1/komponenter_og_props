export default function ChildComponent({ name, age, adress, isEmployee }) {
  return (
    <div style={{ border: "solid white" }}>
      <h3>Name: {name}</h3>
      <p>Age: {age}</p>
      {<p>Adress: {adress.street}</p>}
      {isEmployee ? <p>Ansatt</p> : <p>Ekstern</p>}
    </div>
  );
}

//til Joakim
