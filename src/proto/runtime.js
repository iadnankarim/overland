"use client";
// React port of the prototype's js/runtime.js.
// Each page keeps its original logic class (extends DCLogic); useDC() runs it and returns
// the values the page's JSX reads (the prototype's renderVals()).
import { useEffect, useReducer, useState } from "react";

export class DCLogic {
  constructor(props) {
    this.props = props || {};
    this.state = {};
    this._rerender = null;
  }

  // Same semantics as the prototype: state updates apply immediately, then the page re-renders.
  setState(p) {
    if (typeof p === "function") p = p(this.state, this.props);
    this.state = Object.assign({}, this.state, p);
    if (this._rerender) this._rerender();
  }

  forceUpdate() {
    if (this._rerender) this._rerender();
  }
}

export function useDC(Logic, props) {
  const [comp] = useState(() => new Logic(props || {}));
  const [, rerender] = useReducer((n) => n + 1, 0);

  useEffect(() => {
    comp._rerender = rerender;
    if (comp.componentDidMount) comp.componentDidMount();
    return () => {
      if (comp.componentWillUnmount) comp.componentWillUnmount();
      comp._rerender = null;
    };
  }, [comp]);

  return comp.renderVals ? comp.renderVals() : {};
}

// Boolean attributes bound to values (prototype rule: truthy and not the string "false").
export function dcBool(val) {
  return !!val && val !== "false";
}
