import styled from 'styled-components';

export const LayoutContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  
  .main-content {
    flex: 1;
    padding-top: 80px; /* Height of the navbar */
    padding-bottom: 2rem;
  }
`;
