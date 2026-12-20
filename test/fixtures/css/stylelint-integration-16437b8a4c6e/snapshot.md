## tokenizes: tokens

```
whitespace[0,7] comment[7,30|9,28|7,9]/* whitespace[30,37] ident[37,38] whitespace[38,39] left-curly-bracket[39,40] whitespace[40,41] ident[41,44] colon[44,45] whitespace[45,46] dimension[46,53|46,51|51,53]number semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] whitespace[56,63] comment[63,85|65,83|63,65]/* whitespace[85,90] end=90
```

## parses: tree

```
Stylesheet[0,90]
  rules: QualifiedRule[37,56] block[39,56]
    prelude[0]: Ident[37,38] value="a"
    prelude[1]: Whitespace[38,39] value=" "
    declarations: Declaration[41,53] name="top" name[41,44] value[46,53]
      value: Dimension[46,53] name="px" value=0.123 name[51,53] value[46,51]
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable */
a {
  top: 0.123px;
}
/* stylelint-enable */

```

## prints {"mode":"minify"}: code

```
a{top:.123px}
```

## prints {"mode":"copy"}: code

```

      /* stylelint-disable */
      a { top: 0.123px; }
      /* stylelint-enable */
    
```
