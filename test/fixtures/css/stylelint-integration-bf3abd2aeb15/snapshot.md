## tokenizes: tokens

```
whitespace[0,7] comment[7,51|9,49|7,9]/* whitespace[51,58] ident[58,59] whitespace[59,60] left-curly-bracket[60,61] whitespace[61,62] ident[62,65] colon[65,66] whitespace[66,67] dimension[67,74|67,72|72,74]number semicolon[74,75] whitespace[75,76] right-curly-bracket[76,77] whitespace[77,84] comment[84,127|86,125|84,86]/* whitespace[127,132] end=132
```

## parses: tree

```
Stylesheet[0,132]
  rules: QualifiedRule[58,77] block[60,77]
    prelude[0]: Ident[58,59] value="a"
    prelude[1]: Whitespace[59,60] value=" "
    declarations: Declaration[62,74] name="top" name[62,65] value[67,74]
      value: Dimension[67,74] name="px" value=0.123 name[72,74] value[67,72]
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable number-max-precision */
a {
  top: 0.123px;
}
/* stylelint-enable number-max-precision */

```

## prints {"mode":"minify"}: code

```
a{top:.123px}
```

## prints {"mode":"copy"}: code

```

      /* stylelint-disable number-max-precision */
      a { top: 0.123px; }
      /* stylelint-enable number-max-precision */
    
```
