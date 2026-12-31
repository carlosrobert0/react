
## Input

```javascript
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

```

## Code

```javascript
import { c as _c } from "react/compiler-runtime"; // @validateRefAccessDuringRender
import { useEffect, useRef } from "react";

function useFormReset(ref) {
  const $ = _c(3);
  let t0;
  let t1;
  if ($[0] !== ref) {
    t0 = () => {
      const input = ref?.current;
      if (input) {
        input.form.reset = _temp;
      }
    };
    t1 = [ref];
    $[0] = ref;
    $[1] = t0;
    $[2] = t1;
  } else {
    t0 = $[1];
    t1 = $[2];
  }
  useEffect(t0, t1);
}
function _temp() {}

function Component() {
  const $ = _c(1);
  const ref = useRef(null);
  useFormReset(ref);
  let t0;
  if ($[0] === Symbol.for("react.memo_cache_sentinel")) {
    t0 = (
      <form>
        <input ref={ref} />
      </form>
    );
    $[0] = t0;
  } else {
    t0 = $[0];
  }
  return t0;
}

export const FIXTURE_ENTRYPOINT = {
  fn: Component,
  params: [{}],
};

```
      
### Eval output
(kind: ok) <form><input></form>