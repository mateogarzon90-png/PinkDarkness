import { useI18n } from "../context/I18nRouterContext.jsx";
import React from "react";

export default function Footer() {
  
  const { t } = useI18n();
  return (
    <section>
     <br /> <br /> <br /> <br /> <br />
      <p>{t.footer.content}</p>
    </section>
  );
}
