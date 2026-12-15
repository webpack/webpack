## tokenizes: tokens

```
comment[0,38|2,36|0,2]/* whitespace[38,39] ident[39,40] whitespace[40,41] left-curly-bracket[41,42] right-curly-bracket[42,43] whitespace[43,44] comment[44,66|46,64|44,46]/* whitespace[66,68] ident[68,69] whitespace[69,70] left-curly-bracket[70,71] right-curly-bracket[71,72] whitespace[72,73] comment[73,113|75,111|73,75]/* whitespace[113,114] ident[114,115] whitespace[115,116] left-curly-bracket[116,117] whitespace[117,118] ident[118,123] colon[123,124] whitespace[124,125] ident[125,128] semicolon[128,129] whitespace[129,130] right-curly-bracket[130,131] whitespace[131,132] comment[132,175|134,173|132,134]/* whitespace[175,177] comment[177,215|179,213|177,179]/* whitespace[215,216] ident[216,217] whitespace[217,218] left-curly-bracket[218,219] whitespace[219,220] ident[220,225] colon[225,226] whitespace[226,227] ident[227,230] semicolon[230,231] whitespace[231,232] right-curly-bracket[232,233] whitespace[233,234] comment[234,262|236,260|234,236]/* whitespace[262,263] comment[263,285|265,283|263,265]/* whitespace[285,286] end=286
```

## parses: tree

```
Stylesheet[38,286]
  rules[0]: QualifiedRule[39,43] block[41,43]
    prelude[0]: Ident[39,40] value="a"
    prelude[1]: Whitespace[40,41] value=" "
  rules[1]: QualifiedRule[68,72] block[70,72]
    prelude[0]: Ident[68,69] value="a"
    prelude[1]: Whitespace[69,70] value=" "
  rules[2]: QualifiedRule[114,131] block[116,131]
    prelude[0]: Ident[114,115] value="a"
    prelude[1]: Whitespace[115,116] value=" "
    declarations: Declaration[118,128] name="color" name[118,123] value[125,128]
      value: Ident[125,128] value="red"
  rules[3]: QualifiedRule[216,233] block[218,233]
    prelude[0]: Ident[216,217] value="a"
    prelude[1]: Whitespace[217,218] value=" "
    declarations: Declaration[220,230] name="color" name[220,225] value[227,230]
      value: Ident[227,230] value="red"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable block-no-empty */
a {
}
/* stylelint-enable */

a {
} /* stylelint-disable-line color-named */
a {
  color: red;
} /* stylelint-disable-line block-no-empty */

/* stylelint-disable block-no-empty */
a {
  color: red;
} /* stylelint-disable-line */
/* stylelint-enable */

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
/* stylelint-disable block-no-empty */
a {}
/* stylelint-enable */

a {} /* stylelint-disable-line color-named */
a { color: red; } /* stylelint-disable-line block-no-empty */

/* stylelint-disable block-no-empty */
a { color: red; } /* stylelint-disable-line */
/* stylelint-enable */

```
