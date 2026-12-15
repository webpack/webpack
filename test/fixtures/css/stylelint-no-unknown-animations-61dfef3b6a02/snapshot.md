## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,18] whitespace[18,19] dimension[19,24|19,22|22,24]integer whitespace[24,25] ident[25,32] whitespace[32,33] ident[33,42] semicolon[42,43] whitespace[43,44] right-curly-bracket[44,45] whitespace[45,46] at-keyword[46,56|47,56] whitespace[56,57] ident[57,60] whitespace[60,61] left-curly-bracket[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules[0]: QualifiedRule[0,45] block[2,45]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,42] name="animation" name[4,13] value[15,42]
      value[0]: Ident[15,18] value="bAz"
      value[1]: Whitespace[18,19] value=" "
      value[2]: Dimension[19,24] name="Ms" value=100 integer name[22,24] value[19,22]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Ident[25,32] value="EaSe-In"
      value[5]: Whitespace[32,33] value=" "
      value[6]: Ident[33,42] value="BaCkWaRdS"
  rules[1]: AtRule[46,63] name="keyframes" name[47,56] block[61,63]
    prelude[0]: Whitespace[56,57] value=" "
    prelude[1]: Ident[57,60] value="bAr"
    prelude[2]: Whitespace[60,61] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  animation: bAz 100ms ease-in backwards;
}
@keyframes bAr {
}

```

## prints {"mode":"minify"}: code

```
a{animation:bAz.1s EaSe-In BaCkWaRdS}@keyframes bAr{}
```

## prints {"mode":"copy"}: code

```
a { animation: bAz 100Ms EaSe-In BaCkWaRdS; } @keyframes bAr {}
```
