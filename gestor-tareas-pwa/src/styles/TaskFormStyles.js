import styled from "styled-components";

export const FormContainer = styled.form`
  background: linear-gradient(145deg, #1e293b, #243447);
  border: 1px solid #334155;
  border-radius: 18px;
  padding: 30px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);

  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export const FormTitle = styled.h2`
  color: #f8fafc;
  text-align: center;
  margin: 0 0 10px;
  font-size: 30px;
`;

export const Input = styled.input`
  width: 100%;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid #475569;
  background: #0f172a;
  color: #f8fafc;
  font-size: 15px;
  outline: none;
  transition: all .3s;

  &::placeholder {
    color: #94a3b8;
  }

  &:focus {
    border-color: #38bdf8;
    box-shadow: 0 0 10px rgba(56,189,248,.35);
  }
`;

export const TextArea = styled.textarea`
  width: 100%;
  min-height: 120px;
  resize: vertical;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid #475569;
  background: #0f172a;
  color: #f8fafc;
  font-size: 15px;
  outline: none;
  transition: .3s;

  &::placeholder {
    color: #94a3b8;
  }

  &:focus {
    border-color: #38bdf8;
    box-shadow: 0 0 10px rgba(56,189,248,.35);
  }
`;

export const Select = styled.select`
  width: 100%;
  padding: 14px;
  border-radius: 10px;
  border: 1px solid #475569;
  background: #0f172a;
  color: #f8fafc;
  font-size: 15px;
  outline: none;

  &:focus {
    border-color: #38bdf8;
  }
`;

export const Label = styled.label`
  color: #e2e8f0;
  font-size: 15px;
  font-weight: 600;
`;

export const FileInput = styled.input`
  color: #cbd5e1;
  padding: 10px;
`;

export const SubmitButton = styled.button`
  background: linear-gradient(135deg, #2563eb, #3b82f6);
  color: white;
  border: none;
  padding: 15px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 16px;
  font-weight: 700;
  transition: all .3s;

  &:hover {
    transform: translateY(-2px);
    background: linear-gradient(135deg, #1d4ed8, #2563eb);
    box-shadow: 0 8px 18px rgba(37,99,235,.35);
  }
`;

export const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;

  @media (max-width:768px){
    grid-template-columns:1fr;
  }
`;