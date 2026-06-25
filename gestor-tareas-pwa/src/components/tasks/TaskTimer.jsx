import { useEffect, useState } from "react";

import {
  CardInfo,
  ButtonGroup,
  PrimaryButton,
  SecondaryButton,
  DangerButton,
} from "../../styles/TaskCardStyles";

const TaskTimer = ({
  task,
  onStart,
  onPause,
  onFinish,
}) => {

  const [seconds, setSeconds] = useState(task.timeSpent || 0);

  useEffect(() => {

    setSeconds(task.timeSpent || 0);

  }, [task.timeSpent]);

  useEffect(() => {

    let interval;

    if (task.isRunning) {

      interval = setInterval(() => {

        setSeconds((prev) => prev + 1);

      }, 1000);

    }

    return () => clearInterval(interval);

  }, [task.isRunning]);

  const formatTime = (totalSeconds) => {

    const hours = String(
      Math.floor(totalSeconds / 3600)
    ).padStart(2, "0");

    const minutes = String(
      Math.floor((totalSeconds % 3600) / 60)
    ).padStart(2, "0");

    const secs = String(
      totalSeconds % 60
    ).padStart(2, "0");

    return `${hours}:${minutes}:${secs}`;

  };

  const handleStart = async () => {

    await onStart(task.id);

  };

  const handlePause = async () => {

    await onPause(task.id, seconds);

  };

  const handleFinish = async () => {

    await onFinish(task.id, seconds);

  };

  return (
    <>

      <CardInfo
        style={{
          marginTop: "20px",
          fontWeight: "bold",
        }}
      >
        ⏱ Tiempo trabajado
      </CardInfo>

      <CardInfo
        style={{
          fontSize: "24px",
          fontWeight: "bold",
          textAlign: "center",
          marginTop: "10px",
          marginBottom: "20px",
        }}
      >
        {formatTime(seconds)}
      </CardInfo>

      <ButtonGroup>

        <PrimaryButton
          onClick={handleStart}
          disabled={task.isRunning}
        >
          ▶️ Iniciar
        </PrimaryButton>

        <SecondaryButton
          onClick={handlePause}
          disabled={!task.isRunning}
        >
          ⏸️ Pausar
        </SecondaryButton>

        <DangerButton
          onClick={handleFinish}
        >
          ⏹️ Finalizar
        </DangerButton>

      </ButtonGroup>

    </>
  );

};

export default TaskTimer;