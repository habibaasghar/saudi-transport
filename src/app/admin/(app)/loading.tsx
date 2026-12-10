export default function Loading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <div className="skel" style={{ width: 220, height: 30, marginBottom: 20 }} />
      <div className="kpis">{[0, 1, 2, 3].map((i) => <div key={i} className="skel" style={{ height: 96 }} />)}</div>
      <div className="grid2" style={{ marginTop: 16 }}><div className="skel" style={{ height: 260 }} /><div className="skel" style={{ height: 260 }} /></div>
    </div>
  );
}
