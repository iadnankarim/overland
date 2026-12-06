"use client";
// Generated from overland4x4-prototype/signup.html — same markup, styles and behaviour as the prototype.
import SignupForm from "@/components/auth/SignupForm";
import { DCLogic, useDC } from "@/proto/runtime";

class SignupLogic extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      phone: "",
      email: "",
      pw: "",
      showPw: false,
      make: "",
      model: "",
      year: "",
      terms: false,
      tried: false,
      done: false,
    };
  }
  renderVals() {
    const st = this.state || {};
    const name = st.name || "",
      phone = st.phone || "",
      email = st.email || "",
      pw = st.pw || "";
    const t = !!st.tried;
    let score = 0;
    if (pw.length >= 6) score++;
    if (pw.length >= 8) score++;
    if (/[0-9]/.test(pw) && /[a-zA-Z]/.test(pw)) score++;
    if (/[^a-zA-Z0-9]/.test(pw) || pw.length >= 12) score++;
    const labels = ["", "Weak", "Okay", "Good", "Strong"];
    const colors = ["#c9ced6", "#e5484d", "#f08c2e", "#2b6cc4", "#3fa34d"];
    const pwOk = pw.length >= 8 && /[0-9]/.test(pw);
    const nameBad = t && !name.trim(),
      phoneBad = t && phone.trim().length < 7,
      emailBad = t && email.indexOf("@") < 1,
      pwBad = t && !pwOk,
      termsBad = t && !st.terms;
    const v = {};
    for (let k = 0; k < 4; k++) v["sb" + k] = k < score ? colors[score] : "#e2e5ea";
    const car = [st.year, st.make, st.model].filter((x) => x && String(x).trim()).join(" ");
    return {
      ...v,
      name,
      phone,
      email,
      pw,
      make: st.make || "",
      model: st.model || "",
      year: st.year || "",
      onName: (e) => this.setState({ name: e.target.value }),
      onPhone: (e) => this.setState({ phone: e.target.value }),
      onEmail: (e) => this.setState({ email: e.target.value }),
      onPw: (e) => this.setState({ pw: e.target.value }),
      onMake: (e) => this.setState({ make: e.target.value }),
      onModel: (e) => this.setState({ model: e.target.value }),
      onYear: (e) => this.setState({ year: e.target.value }),
      onTerms: (e) => this.setState({ terms: e.target.checked }),
      terms: !!st.terms,
      pwType: st.showPw ? "text" : "password",
      pwAria: st.showPw ? "Hide password" : "Show password",
      pwEye: st.showPw ? "#2b6cc4" : "#5b6470",
      togglePw: () => this.setState({ showPw: !st.showPw }),
      sLabel: pw ? labels[score] || "Weak" : "",
      sColor: colors[score] || "#5b6470",
      eName: nameBad,
      eNameMsg: "Enter your name",
      eNameBd: nameBad ? "#e5484d" : "transparent",
      ePhone: phoneBad,
      ePhoneMsg: "Enter a valid phone number",
      ePhoneBd: phoneBad ? "#e5484d" : "transparent",
      eEmail: emailBad,
      eEmailMsg: "Enter a valid email",
      eEmailBd: emailBad ? "#e5484d" : "transparent",
      ePw: pwBad,
      ePwBd: pwBad ? "#e5484d" : "transparent",
      eTerms: termsBad,
      doSignup: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (name.trim() && phone.trim().length >= 7 && email.indexOf("@") > 0 && pwOk && st.terms)
          this.setState({ done: true });
        else this.setState({ tried: true });
      },
      doGoogle: () => this.setState({ done: true }),
      done: !!st.done,
      notDone: !st.done,
      firstName: name.trim().split(" ")[0] || "friend",
      contactShown: email || phone || "your email",
      hasCar: !!car,
      carName: car,
    };
  }
}

export default function SignupView() {
  const v = useDC(SignupLogic);
  return <SignupForm v={v} />;
}
