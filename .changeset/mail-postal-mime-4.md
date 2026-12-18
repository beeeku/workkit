---
"@workkit/mail": minor
---

chore(deps): move `postal-mime` from `^2.7.6` to `^4.2.1`

`parseEmail()` keeps the same signature and output shape, but the upstream
parser changed behaviour across the 3.0 and 4.0 majors, so a few inputs
parse differently:

- Duplicate single-value headers (`Subject`, `From`, `Message-ID`, ...) now
  resolve to the **first** occurrence instead of the last.
- `To`, `Cc`, `Bcc` and `Reply-To` recipients are returned in document order
  instead of reversed, so `ParsedEmail.to` lists addresses in the order they
  appear. Recipients without an address (RFC 5322 group syntax) still map to
  an empty string, as before.
- Folded header values keep the whitespace that folding introduced instead of
  collapsing every run to a single space.
- `postal-mime` 4.x requires Node.js 20 or newer when it runs outside the
  Workers runtime (local tests, scripts). The Workers runtime is unaffected.

Also absorbs the `Attachment.disposition` type widening in 4.0.0; workkit's
`ParsedAttachment.disposition` stays typed as `"attachment" | "inline" | undefined`.
