import styled from "styled-components";

export const DashboardContainer = styled.div`
  min-height: 100vh;
  padding: 40px;
  background: linear-gradient(135deg, #0f172a, #1e293b);
  color: #f8fafc;

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

export const DashboardTitle = styled.h1`
  text-align: center;
  font-size: 42px;
  font-weight: 700;
  margin-bottom: 10px;
  color: #ffffff;
  letter-spacing: 1px;

  @media (max-width: 768px) {
    font-size: 30px;
  }
`;

export const DashboardSubtitle = styled.p`
  text-align: center;
  color: #cbd5e1;
  font-size: 18px;
  margin-bottom: 35px;

  @media (max-width: 768px) {
    font-size: 15px;
  }
`;

export const LogoutContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 25px;

  button {
    background: #ef4444;
    color: white;
    border: none;
    border-radius: 10px;
    padding: 12px 20px;
    cursor: pointer;
    font-size: 15px;
    font-weight: bold;
    transition: 0.3s;

    &:hover {
      background: #dc2626;
      transform: translateY(-2px);
    }
  }
`;

export const Section = styled.section`
  background: rgba(30, 41, 59, 0.95);
  border-radius: 18px;
  padding: 30px;
  margin-top: 25px;
  border: 1px solid #334155;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.25);
`;

export const SectionTitle = styled.h2`
  color: #38bdf8;
  margin-bottom: 25px;
  font-size: 24px;
`;

export const Divider = styled.hr`
  margin: 35px 0;
  border: none;
  border-top: 1px solid #334155;
`;
