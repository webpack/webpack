## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] whitespace[3,4] delim[4,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] ident[9,13] colon[13,14] whitespace[14,15] function[15,20|15,19] number[20,21]integer comma[21,22] number[22,23]integer comma[23,24] number[24,27]integer comma[27,28] number[28,31]number right-parenthesis[31,32] whitespace[32,33] right-curly-bracket[33,34] whitespace[34,35] at-keyword[35,41|36,41] whitespace[41,42] left-parenthesis[42,43] ident[43,52] colon[52,53] whitespace[53,54] dimension[54,57|54,55|55,57]integer right-parenthesis[57,58] whitespace[58,59] left-curly-bracket[59,60] whitespace[60,61] delim[61,62] ident[62,63] whitespace[63,64] left-curly-bracket[64,65] whitespace[65,66] ident[66,70] colon[70,71] whitespace[71,72] ident[72,75] whitespace[75,76] right-curly-bracket[76,77] whitespace[77,78] right-curly-bracket[78,79] whitespace[79,80] delim[80,81] ident[81,82] whitespace[82,83] left-curly-bracket[83,84] whitespace[84,85] ident[85,96] colon[96,97] whitespace[97,98] ident[98,102] whitespace[102,103] right-curly-bracket[103,104] end=104
```

## parses: tree

```
Stylesheet[0,104]
  rules[0]: QualifiedRule[0,34] block[7,34]
    prelude[0]: Ident[0,1] value="g"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Delim[2,3] value=">"
    prelude[3]: Whitespace[3,4] value=" "
    prelude[4]: Delim[4,5] value="."
    prelude[5]: Ident[5,6] value="b"
    prelude[6]: Whitespace[6,7] value=" "
    declarations: Declaration[9,33] name="fill" name[9,13] value[15,32]
      value: Function[15,32] name="rgba" name[15,19]
        value[0]: Number[20,21] value=0 integer value[20,21]
        value[1]: Comma[21,22] value=","
        value[2]: Number[22,23] value=0 integer value[22,23]
        value[3]: Comma[23,24] value=","
        value[4]: Number[24,27] value=255 integer value[24,27]
        value[5]: Comma[27,28] value=","
        value[6]: Number[28,31] value=0.5 value[28,31]
  rules[1]: AtRule[35,79] name="media" name[36,41] block[59,79]
    prelude[0]: Whitespace[41,42] value=" "
    prelude[1]: SimpleBlock[42,58] value="("
      value[0]: Ident[43,52] value="min-width"
      value[1]: Colon[52,53] value=":"
      value[2]: Whitespace[53,54] value=" "
      value[3]: Dimension[54,57] name="px" value=0 integer name[55,57] value[54,55]
    prelude[2]: Whitespace[58,59] value=" "
    rules: QualifiedRule[61,77] block[64,77]
      prelude[0]: Delim[61,62] value="."
      prelude[1]: Ident[62,63] value="e"
      prelude[2]: Whitespace[63,64] value=" "
      declarations: Declaration[66,76] name="fill" name[66,70] value[72,75]
        value: Ident[72,75] value="red"
  rules[2]: QualifiedRule[80,104] block[83,104]
    prelude[0]: Delim[80,81] value="."
    prelude[1]: Ident[81,82] value="p"
    prelude[2]: Whitespace[82,83] value=" "
    declarations: Declaration[85,103] name="user-select" name[85,96] value[98,102]
      value: Ident[98,102] value="none"
```

## prints {"mode":"beautify"}: code

```
g > .b {
  fill: rgba(0, 0, 255, 0.5);
}
@media (min-width: 0px) {
  .e {
    fill: red;
  }
}
.p {
  user-select: none;
}

```

## prints {"mode":"minify"}: code

```
g>.b{fill:#0000ff80}@media (width>=0px){.e{fill:red}}.p{user-select:none}
```

## prints {"mode":"copy"}: code

```
g > .b { fill: rgba(0,0,255,0.5) } @media (min-width: 0px) { .e { fill: red } } .p { user-select: none }
```
