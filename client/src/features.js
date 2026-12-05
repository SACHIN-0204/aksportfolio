/* "New feature" dots.
   HOW TO ADD A DOT FOR A FUTURE FEATURE
   1. Add a line below:   myFeature: { added: "2027-01-15" },
   2. Put <NewDot id="myFeature" /> next to the button/link, and call markSeen("myFeature") when it is clicked
      (see Navbar.jsx for an example).
   The dot disappears when the customer uses the feature, or NEW_FOR_DAYS days after the date you set. */
export const NEW_FOR_DAYS = 30;

export const features = {
  language: { added: "2026-12-05" },     // Hindi / English button
  feedback: { added: "2026-12-05" },     // Feedback page
  repeatOrder: { added: "2026-12-05" }   // "Repeat my last order" button
};
