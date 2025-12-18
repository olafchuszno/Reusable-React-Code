import { useEffect, useRef } from 'react';

interface ITriggerTimeoutProps {
  isNewDelayPersistent: boolean;
  newDelay: number;
}

interface IProps {
  callback: () => void;
  baseDelayMs?: number;
}

type TriggerUseTimeout = (props?: ITriggerTimeoutProps) => void;

export const useTimeout = ({
  baseDelayMs,
  callback,
}: IProps): TriggerUseTimeout => {
  const delayMsRef = useRef<number | null>(baseDelayMs ?? null);

  const timeoutIdRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutIdRef.current) {
        clearTimeout(timeoutIdRef.current);
      }
    };
  }, []);

  const setupTimeout = (delayMs: number): void => {
    if (timeoutIdRef.current) {
      clearTimeout(timeoutIdRef.current);
      timeoutIdRef.current = null;
    }

    timeoutIdRef.current = setTimeout(() => {
      callback();
      timeoutIdRef.current = null;
    }, delayMs);
  };

  const triggerTimeout = (props?: ITriggerTimeoutProps): void => {
    const delayToUse = props?.newDelay ?? delayMsRef.current;

    if (typeof delayToUse !== 'number') return;

    if (props?.isNewDelayPersistent) {
      delayMsRef.current = props.newDelay;
    }

    setupTimeout(delayToUse);
  };

  return triggerTimeout;
};
