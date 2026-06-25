import styled from "styled-components";

export const Card = styled.div`
  background: linear-gradient(145deg, #1e293b, #243447);
  border: 1px solid #334155;
  border-radius: 18px;
  padding: 24px;
  margin-top: 20px;
  transition: all 0.3s ease;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 16px 30px rgba(0, 0, 0, 0.35);
    border-color: #38bdf8;
  }
`;

export const CardTitle = styled.h3`
  color: #ffffff;
  font-size: 22px;
  margin-bottom: 12px;
  font-weight: 700;
`;

export const CardText = styled.p`
  color: #cbd5e1;
  line-height: 1.7;
  margin-bottom: 18px;
  font-size: 15px;
`;

export const CardInfo = styled.p`
  color: #94a3b8;
  margin-bottom: 10px;
  font-size: 15px;

  strong {
    color: #f8fafc;
  }
`;

export const ButtonGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
`;

const BaseButton = styled.button`
  border: none;
  border-radius: 10px;
  padding: 12px 18px;
  color: white;
  cursor: pointer;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

export const PrimaryButton = styled(BaseButton)`
  background: #2563eb;

  &:hover {
    background: #1d4ed8;
  }
`;

export const SecondaryButton = styled(BaseButton)`
  background: #475569;

  &:hover {
    background: #334155;
  }
`;

export const DangerButton = styled(BaseButton)`
  background: #dc2626;

  &:hover {
    background: #b91c1c;
  }
`;
