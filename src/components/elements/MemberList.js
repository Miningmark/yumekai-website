import styled from "styled-components";

// So viele Spalten wie passen, jede Spalte maximal 400px breit
const List = styled.ul`
  list-style: none;
  margin: 2rem 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 400px));
  gap: 1.5rem;
`;

export default function MemberList({ children }) {
  return <List>{children}</List>;
}
