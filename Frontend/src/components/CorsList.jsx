import React from 'react';

function CorsList({ cors }) {
  return (
    <div>
      <h3>Cors List</h3>
      <ul>
        {cors.map((c) => (
          <li key={c._id}>
            {c.title} - {c.status} (Assigned to: {c.assignedTo?.name || 'None'})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CorsList;
