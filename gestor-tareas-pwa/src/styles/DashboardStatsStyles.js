import styled from "styled-components";

export const StatsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  margin: 30px 0;
`;

export const StatCard = styled.div`
  background: linear-gradient(135deg, #1e293b, #334155);
  border-radius: 16px;
  padding: 25px;
  text-align: center;
  border: 1px solid #475569;
  transition: all .3s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 25px rgba(0,0,0,.35);
  }
`;

export const StatIcon = styled.div`
  font-size: 40px;
  margin-bottom: 12px;
`;

export const StatNumber = styled.h2`
  color: #f8fafc;
  font-size: 36px;
  margin: 0;
`;

export const StatTitle = styled.p`
  color: #cbd5e1;
  margin-top: 10px;
  font-size: 16px;
`;