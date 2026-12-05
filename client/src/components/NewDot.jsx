import { useFeatures } from "../context/FeaturesContext";
import { useLang } from "../context/LangContext";

/* Small pulsing dot that points out a new feature.
   Default: sits on the top-right corner of its parent (give the parent className "has-dot").
   inline: sits right after the text, for links in menus. */
export default function NewDot({ id, inline = false }) {
  const { isNew } = useFeatures();
  const { t } = useLang();
  if (!isNew(id)) return null;
  return <span className={inline ? "new-dot inline" : "new-dot"} role="img" aria-label={t("new.label")} title={t("new.title")}/>;
}
