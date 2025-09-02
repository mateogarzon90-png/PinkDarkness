import { useI18n } from "../context/I18nRouterContext.jsx";
import React from "react";

export default function Articles() {
  const { t } = useI18n();
  return (
    <div>
      <br />
      <h1>{t.articles.title}</h1>
      <p>{t.articles.content}</p>
      <br />
      <p>{t.articles.additional}</p>
    </div>
  );
}
