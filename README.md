# Who Changed the Bank Details?

A five-minute Cyber Friendly payment-change drill for small shops, salons and barbershops. The goal is to practise what the team does before anyone changes the ledger or releases a payment.

Download `index.html` and open it in a browser. It works offline and uses a fictional invoice, ledger labels, and outcomes. It doesn't ask for data or contact anyone. It isn't a payment tool or a client case study.

## Run it with your team

1. **Hold.** Pause the affected payment. Tell the person who approves payments.
2. **Check.** Contact the supplier using a trusted number already on file, not a number from the change request. Confirm whether a change was authorised through that separate contact.
3. **Record.** Log who checked, who confirmed what, when, the decision, and who is responsible for the next action. If it cannot be verified, keep it held. If the change is genuine, follow the normal approval process before updating details or paying.

Ask your team: Where does the trusted number live, who can put a payment on hold, and who covers when that person is away? Agree one named owner to fix any gap. Use fictional details during practice; do not add real contact or banking information to this repo.

## Sample hold record

| Item | Exercise record |
| --- | --- |
| Invoice | DEMO-041, £240 |
| Check | Called via the trusted contact already on file; supplier did not confirm the change |
| Decision | Payment stays on hold; no ledger change |
| Next action | Shop manager to investigate and log the outcome |

## Verify the drill

Run `node test-drill.cjs` from this folder. It exercises the exact script in `index.html`, using a small fake DOM to test the button handlers and state transitions; it is not a real browser or accessibility test.

For a manual browser check, run through all three decisions, intentionally choose a wrong answer on each screen, and confirm the record appears only after all three correct choices. Then select **Run the drill again** and check that the first decision returns.
