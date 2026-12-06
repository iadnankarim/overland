"use client";
// Generated from overland4x4-prototype/login.html — same markup, styles and behaviour as the prototype.
import LoginForm from "@/components/auth/LoginForm";
import { DCLogic, useDC } from "@/proto/runtime";

class LoginLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { view: "login", id: "", pw: "", showPw: false, tried: false, resetSent: false };
  }
  renderVals() {
    const st = this.state || {};
    const view = st.view || "login";
    const id = st.id || "",
      pw = st.pw || "";
    const t = !!st.tried;
    const idBad = t && id.trim() === "";
    const pwBad = t && view === "login" && pw.length < 6;
    const go = (v) => this.setState({ view: v, tried: false });
    return {
      vLogin: view === "login",
      vReset: view === "reset",
      vDone: view === "done",
      id,
      pw,
      onId: (e) => this.setState({ id: e.target.value }),
      onPw: (e) => this.setState({ pw: e.target.value }),
      pwType: st.showPw ? "text" : "password",
      pwAria: st.showPw ? "Hide password" : "Show password",
      pwEye: st.showPw ? "#2b6cc4" : "#5b6470",
      togglePw: () => this.setState({ showPw: !st.showPw }),
      eId: idBad,
      eIdMsg: "Enter your email or phone number",
      eIdBd: idBad ? "#e5484d" : "transparent",
      ePw: pwBad,
      ePwMsg: pw ? "Password must be at least 6 characters" : "Enter your password",
      ePwBd: pwBad ? "#e5484d" : "transparent",
      doLogin: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (id.trim() && pw.length >= 6) go("done");
        else this.setState({ tried: true });
      },
      doGoogle: () => go("done"),
      goReset: () => go("reset"),
      goLogin: () => this.setState({ view: "login", tried: false, resetSent: false }),
      resetSent: !!st.resetSent,
      resetNotSent: !st.resetSent,
      idShown: id || "your email",
      doReset: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (id.trim()) this.setState({ resetSent: true, tried: false });
        else this.setState({ tried: true });
      },
    };
  }
}

export default function LoginView() {
  const v = useDC(LoginLogic);
  return <LoginForm v={v} />;
}
