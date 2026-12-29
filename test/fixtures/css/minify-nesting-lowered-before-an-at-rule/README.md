A rule nested before an at-rule that styles something stays nested: written after its parent, it would win against the at-rule (#24672).
Rules after the last such at-rule, or before one that styles nothing, are still taken out.
A `@layer` wins or loses by its layer rather than by where it stands, so it only holds back a rule opening a layer of its own.
