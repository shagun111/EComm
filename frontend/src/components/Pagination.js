import React from 'react';

export default function Pagination({ page, totalPages, setPage }){
  return (
    <div className="pagination">
      <button className="btn" onClick={()=>setPage(1)} disabled={page===1}>First</button>
      <button className="btn" onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}>Prev</button>
      <div style={{padding:'8px 12px'}}>Page {page} of {totalPages}</div>
      <button className="btn" onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages}>Next</button>
      <button className="btn" onClick={()=>setPage(totalPages)} disabled={page===totalPages}>Last</button>
    </div>
  );
}
