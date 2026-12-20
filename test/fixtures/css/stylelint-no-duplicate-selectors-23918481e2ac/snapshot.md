## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,4] whitespace[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] whitespace[7,8] comment[8,64|10,62|8,10]/* whitespace[64,65] ident[65,66] comma[66,67] whitespace[67,68] comment[68,124|70,122|68,70]/* whitespace[124,125] ident[125,126] comma[126,127] whitespace[127,128] comment[128,184|130,182|128,130]/* whitespace[184,185] ident[185,186] whitespace[186,187] left-curly-bracket[187,188] right-curly-bracket[188,189] end=189
```

## parses: tree

```
Stylesheet[0,189]
  rules[0]: QualifiedRule[0,7] block[5,7]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Ident[3,4] value="b"
    prelude[4]: Whitespace[4,5] value=" "
  rules[1]: QualifiedRule[65,189] block[187,189]
    prelude[0]: Ident[65,66] value="a"
    prelude[1]: Comma[66,67] value=","
    prelude[2]: Whitespace[67,68] value=" "
    prelude[3]: Whitespace[124,125] value="\n"
    prelude[4]: Ident[125,126] value="a"
    prelude[5]: Comma[126,127] value=","
    prelude[6]: Whitespace[127,128] value="\n"
    prelude[7]: Whitespace[184,185] value="\n"
    prelude[8]: Ident[185,186] value="a"
    prelude[9]: Whitespace[186,187] value="\n"
```

## prints {"mode":"beautify"}: code

```
a,
b {
}
/* stylelint-disable-next-line no-duplicate-selectors */
a, /* stylelint-disable-next-line no-duplicate-selectors */
a,
/* stylelint-disable-next-line no-duplicate-selectors */
a {
}

```

## prints {"mode":"copy"}: code

```
a, b {}
/* stylelint-disable-next-line no-duplicate-selectors */
a, /* stylelint-disable-next-line no-duplicate-selectors */
a,
/* stylelint-disable-next-line no-duplicate-selectors */
a
{}
```
