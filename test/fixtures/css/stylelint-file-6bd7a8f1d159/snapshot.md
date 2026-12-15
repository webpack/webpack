## tokenizes: tokens

```
comment[0,35|2,33|0,2]/* whitespace[35,36] ident[36,37] whitespace[37,38] left-curly-bracket[38,39] right-curly-bracket[39,40] whitespace[40,41] comment[41,63|43,61|41,43]/* whitespace[63,65] comment[65,103|67,101|65,67]/* whitespace[103,104] ident[104,105] whitespace[105,106] left-curly-bracket[106,107] whitespace[107,108] ident[108,113] colon[113,114] whitespace[114,115] ident[115,118] semicolon[118,119] whitespace[119,120] right-curly-bracket[120,121] whitespace[121,122] comment[122,144|124,142|122,124]/* whitespace[144,146] ident[146,147] whitespace[147,148] left-curly-bracket[148,149] right-curly-bracket[149,150] whitespace[150,151] comment[151,179|153,177|151,153]/* whitespace[179,180] ident[180,181] whitespace[181,182] left-curly-bracket[182,183] whitespace[183,184] ident[184,189] colon[189,190] whitespace[190,191] ident[191,194] semicolon[194,195] whitespace[195,196] right-curly-bracket[196,197] whitespace[197,198] comment[198,226|200,224|198,200]/* whitespace[226,228] comment[228,251|230,249|228,230]/* whitespace[251,252] ident[252,253] whitespace[253,254] left-curly-bracket[254,255] right-curly-bracket[255,256] whitespace[256,257] comment[257,279|259,277|257,259]/* whitespace[279,280] end=280
```

## parses: tree

```
Stylesheet[35,280]
  rules[0]: QualifiedRule[36,40] block[38,40]
    prelude[0]: Ident[36,37] value="a"
    prelude[1]: Whitespace[37,38] value=" "
  rules[1]: QualifiedRule[104,121] block[106,121]
    prelude[0]: Ident[104,105] value="a"
    prelude[1]: Whitespace[105,106] value=" "
    declarations: Declaration[108,118] name="color" name[108,113] value[115,118]
      value: Ident[115,118] value="red"
  rules[2]: QualifiedRule[146,150] block[148,150]
    prelude[0]: Ident[146,147] value="a"
    prelude[1]: Whitespace[147,148] value=" "
  rules[3]: QualifiedRule[180,197] block[182,197]
    prelude[0]: Ident[180,181] value="a"
    prelude[1]: Whitespace[181,182] value=" "
    declarations: Declaration[184,194] name="color" name[184,189] value[191,194]
      value: Ident[191,194] value="red"
  rules[4]: QualifiedRule[252,256] block[254,256]
    prelude[0]: Ident[252,253] value="a"
    prelude[1]: Whitespace[253,254] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable color-named */
a {
}
/* stylelint-enable */

/* stylelint-disable block-no-empty */
a {
  color: red;
}
/* stylelint-enable */

a {
} /* stylelint-disable-line */
a {
  color: red;
} /* stylelint-disable-line */

/* stylelint-disable */
a {
}
/* stylelint-enable */

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
/* stylelint-disable color-named */
a {}
/* stylelint-enable */

/* stylelint-disable block-no-empty */
a { color: red; }
/* stylelint-enable */

a {} /* stylelint-disable-line */
a { color: red; } /* stylelint-disable-line */

/* stylelint-disable */
a {}
/* stylelint-enable */

```
