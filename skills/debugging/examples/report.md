# Example diagnosis reports

## Receipt formatting

Expected grouped rupiah display for 150000 per the receipt criterion. The checkout row rendered Rp 150000. The handler and receipt caller both supplied integer 150000. The shared receipt formatter concatenated the ungrouped amount. A direct assertion expecting Rp 150.000 failed on the original implementation. Reused the existing locale formatter without changing the numeric total. Checked the formatter, checkout row, zero amount and another receipt caller. The separate staged footer edit remained intact.

## A misleading confirmation

Selecting the second free slot rendered a confirmation for the first. The row callback emitted s2 and the outgoing request contained s2. The response identified s1 and a separate read showed s1 claimed. A direct handler test reproduced this without the UI. The adapter selected the first available record instead of looking up the requested ID. Constrain allocation to the requested resource and return unavailable if lost. Verify the handler fails before correction and passes afterward. Reverse seed order, select the second slot again through the UI, query both records independently and race a second claimant. Keep integration open until those checks run.
