## tokenizes: tokens

```
comment[0,35|2,33|0,2]/* whitespace[35,36] ident[36,37] whitespace[37,38] left-curly-bracket[38,39] right-curly-bracket[39,40] whitespace[40,41] comment[41,63|43,61|41,43]/* whitespace[63,64] comment[64,102|66,100|64,66]/* whitespace[102,103] ident[103,104] whitespace[104,105] left-curly-bracket[105,106] right-curly-bracket[106,107] whitespace[107,108] comment[108,130|110,128|108,110]/* whitespace[130,131] end=131
```

## parses: tree

```
Stylesheet[35,131]
  rules[0]: QualifiedRule[36,40] block[38,40]
    prelude[0]: Ident[36,37] value="a"
    prelude[1]: Whitespace[37,38] value=" "
  rules[1]: QualifiedRule[103,107] block[105,107]
    prelude[0]: Ident[103,104] value="a"
    prelude[1]: Whitespace[104,105] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable color-named */
a {
}
/* stylelint-enable */
/* stylelint-disable block-no-empty */
a {
}
/* stylelint-enable */

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable color-named */
a {}
/* stylelint-enable */
/* stylelint-disable block-no-empty */
a {}
/* stylelint-enable */

```
