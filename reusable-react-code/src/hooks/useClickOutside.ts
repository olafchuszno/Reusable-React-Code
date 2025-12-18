import { useEffect, useRef, type RefObject } from 'react';

interface IProps {
  excludedRefs?: RefObject<HTMLElement>[];
  onClickOutside: () => void;
}

export const useClickOutside = ({
  onClickOutside,
  excludedRefs,
}: IProps): RefObject<HTMLElement | null> => {
  const targetRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const controller = new AbortController();

    const handleClickOutside = (event: MouseEvent) => {
      if (!targetRef.current) return;

      const isClickInsideExcluded = excludedRefs?.some((ref) => {
        return ref.current && ref.current.contains(event.target as Node);
      });

      if (
        !targetRef.current.contains(event.target as Node) &&
        !isClickInsideExcluded
      ) {
        onClickOutside();
      }
    };

    document.addEventListener('mousedown', handleClickOutside, {
      signal: controller.signal,
    });

    return () => {
      controller.abort();
    };
  }, [onClickOutside, excludedRefs]);

  return targetRef;
};
