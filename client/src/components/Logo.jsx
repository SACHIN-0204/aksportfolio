const tones = {
  color: { a: "#D62B1F", leaf: "#F2A01B", leaf2: "#D62B1F" },
  light: { a: "#FFFEFA", leaf: "#F2A01B", leaf2: "#F4A58F" },
  dark: { a: "#A81E15", leaf: "#F2A01B", leaf2: "#7A1F10" }
};

/* Abhishek Kirana Store "AK" mark, drawn as vector so its colours can change per screen.
   tone: "color" (brand red + orange), "light" (for dark backgrounds), "dark" (deep red) */
export default function Logo({ tone = "color", size = 44, title = "Abhishek Kirana Store" }) {
  const c = tones[tone] || tones.color;
  return <svg className="logo-mark" viewBox="315 245 400 320" height={size} width={size * 1.25} role="img" aria-label={title}>
    <path fill={c.a} fillRule="evenodd" d="M445 274C430 274 415 282 407 295L322 512Q315 535 321 550L345 550Q372 550 383 515L392 486L496 486L510 525Q521 550 540 550L566 550Q568 530 562 505L485 295C477 282 460 274 445 274ZM444 349L478 441L410 441Z"/>
    <path fill={c.leaf} d="M667 252L565 360C548 380 548 420 572 451L675 352C695 330 697 290 667 252Z"/>
    <path fill={c.leaf2} d="M636 413L585 465L667 549C690 525 695 505 688 488C680 460 660 435 636 413Z"/>
  </svg>;
}
