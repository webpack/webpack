## tokenizes: tokens

```
ident[0,7] colon[7,8] whitespace[8,9] function[9,13|9,12] dimension[13,16|13,14|14,16]integer comma[16,17] whitespace[17,18] dimension[18,21|18,19|19,21]integer right-parenthesis[21,22] whitespace[22,23] function[23,27|23,26] dimension[27,30|27,28|28,30]integer comma[30,31] whitespace[31,32] dimension[32,35|32,33|33,35]integer right-parenthesis[35,36] whitespace[36,37] function[37,43|37,42] dimension[43,46|43,44|44,46]integer comma[46,47] whitespace[47,48] dimension[48,51|48,49|49,51]integer comma[51,52] whitespace[52,53] dimension[53,57|53,55|55,57]integer right-parenthesis[57,58] whitespace[58,59] dimension[59,62|59,60|60,62]integer semicolon[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
```

## parses: errors

```
error[63,63]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
padding: min(1vw, 0in) max(1vw, 0px) clamp(0em, 1vw, 10px) 0px;
```
