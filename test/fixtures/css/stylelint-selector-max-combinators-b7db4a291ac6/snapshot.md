## tokenizes: tokens

```
comment[0,58|2,56|0,2]/* whitespace[58,59] ident[59,60] whitespace[60,61] delim[61,62] whitespace[62,63] ident[63,64] comma[64,65] whitespace[65,66] comment[66,124|68,122|66,68]/* whitespace[124,125] ident[125,126] whitespace[126,127] delim[127,128] whitespace[128,129] ident[129,130] comma[130,131] whitespace[131,132] comment[132,190|134,188|132,134]/* whitespace[190,191] ident[191,192] whitespace[192,193] delim[193,194] whitespace[194,195] ident[195,196] whitespace[196,197] left-curly-bracket[197,198] right-curly-bracket[198,199] end=199
```

## parses: tree

```
Stylesheet[58,199]
  rules: QualifiedRule[59,199] block[197,199]
    prelude[0]: Ident[59,60] value="a"
    prelude[1]: Whitespace[60,61] value=" "
    prelude[2]: Delim[61,62] value="+"
    prelude[3]: Whitespace[62,63] value=" "
    prelude[4]: Ident[63,64] value="b"
    prelude[5]: Comma[64,65] value=","
    prelude[6]: Whitespace[65,66] value=" "
    prelude[7]: Whitespace[124,125] value="\n"
    prelude[8]: Ident[125,126] value="a"
    prelude[9]: Whitespace[126,127] value=" "
    prelude[10]: Delim[127,128] value="+"
    prelude[11]: Whitespace[128,129] value=" "
    prelude[12]: Ident[129,130] value="b"
    prelude[13]: Comma[130,131] value=","
    prelude[14]: Whitespace[131,132] value="\n"
    prelude[15]: Whitespace[190,191] value="\n"
    prelude[16]: Ident[191,192] value="a"
    prelude[17]: Whitespace[192,193] value=" "
    prelude[18]: Delim[193,194] value="+"
    prelude[19]: Whitespace[194,195] value=" "
    prelude[20]: Ident[195,196] value="b"
    prelude[21]: Whitespace[196,197] value="\n"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line selector-max-combinators */
a + b, /* stylelint-disable-next-line selector-max-combinators */
a + b,
/* stylelint-disable-next-line selector-max-combinators */
  a
  + b {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line selector-max-combinators */
a + b, /* stylelint-disable-next-line selector-max-combinators */
a + b,
/* stylelint-disable-next-line selector-max-combinators */
a + b
{}
```
