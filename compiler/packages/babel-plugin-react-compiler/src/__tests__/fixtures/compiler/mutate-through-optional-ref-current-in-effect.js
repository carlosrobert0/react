// @validateRefAccessDuringRender
import {useEffect, useRef} from 'react';

function useFormReset(ref) {
  useEffect(() => {
    const input = ref?.current;
    if (input) {
      input.form.reset = () => {};
    }
  }, [ref]);
}

function Component() {
  const ref = useRef(null);
  useFormReset(ref);
  return (
    <form>
      <input ref={ref} />
    </form>
  );
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{}],
};
