## tokenizes: tokens

```
whitespace[0,7] ident[7,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,14] colon[14,15] whitespace[15,16] dimension[16,23|16,21|21,23]number semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] whitespace[26,27] comment[27,76|29,74|27,29]/* whitespace[76,81] end=81
```

## parses: tree

```
Stylesheet[0,81]
  rules: QualifiedRule[7,26] block[9,26]
    prelude[0]: Ident[7,8] value="a"
    prelude[1]: Whitespace[8,9] value=" "
    declarations: Declaration[11,23] name="top" name[11,14] value[16,23]
      value: Dimension[16,23] name="px" value=0.123 name[21,23] value[16,21]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 0.123px;
} /* stylelint-disable-line number-max-precision */

```

## prints {"mode":"minify"}: code

```
a{top:.123px}
```

## prints {"mode":"copy"}: code

```

      a { top: 0.123px; } /* stylelint-disable-line number-max-precision */
    
```
