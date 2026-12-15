## tokenizes: tokens

```
comment[0,73|2,71|0,2]/* whitespace[73,74] ident[74,75] colon[75,76] colon[76,77] ident[77,83] comma[83,84] whitespace[84,85] comment[85,158|87,156|85,87]/* whitespace[158,159] ident[159,160] colon[160,161] colon[161,162] ident[162,168] comma[168,169] whitespace[169,170] comment[170,243|172,241|170,172]/* whitespace[243,244] ident[244,245] colon[245,246] colon[246,247] ident[247,253] whitespace[253,254] left-curly-bracket[254,255] right-curly-bracket[255,256] end=256
```

## parses: tree

```
Stylesheet[73,256]
  rules: QualifiedRule[74,256] block[254,256]
    prelude[0]: Ident[74,75] value="a"
    prelude[1]: Colon[75,76] value=":"
    prelude[2]: Colon[76,77] value=":"
    prelude[3]: Ident[77,83] value="before"
    prelude[4]: Comma[83,84] value=","
    prelude[5]: Whitespace[84,85] value=" "
    prelude[6]: Whitespace[158,159] value="\n"
    prelude[7]: Ident[159,160] value="a"
    prelude[8]: Colon[160,161] value=":"
    prelude[9]: Colon[161,162] value=":"
    prelude[10]: Ident[162,168] value="before"
    prelude[11]: Comma[168,169] value=","
    prelude[12]: Whitespace[169,170] value="\n"
    prelude[13]: Whitespace[243,244] value="\n"
    prelude[14]: Ident[244,245] value="a"
    prelude[15]: Colon[245,246] value=":"
    prelude[16]: Colon[246,247] value=":"
    prelude[17]: Ident[247,253] value="before"
    prelude[18]: Whitespace[253,254] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-pseudo-element-disallowed-list */
a::before, /* stylelint-disable-next-line selector-pseudo-element-disallowed-list */
a::before,
/* stylelint-disable-next-line selector-pseudo-element-disallowed-list */
a::before {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-pseudo-element-disallowed-list */
a::before, /* stylelint-disable-next-line selector-pseudo-element-disallowed-list */
a::before,
/* stylelint-disable-next-line selector-pseudo-element-disallowed-list */
a::before
{}
```
