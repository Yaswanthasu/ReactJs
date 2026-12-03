import React from 'react';
function MemberCard({name, rollNo, department}){
    return(
        <>
           <h2>{name}</h2>
           <p>Roll No: {rollNo}</p>
           <p>Department: {department}</p>
           <p>-----------------------------</p>
        </>
    )
}
export default MemberCard;