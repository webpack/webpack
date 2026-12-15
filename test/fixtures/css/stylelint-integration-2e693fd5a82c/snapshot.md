## tokenizes: tokens

```
whitespace[0,7] comment[7,35|9,33|7,9]/* whitespace[35,42] ident[42,43] whitespace[43,44] left-curly-bracket[44,45] whitespace[45,46] ident[46,49] colon[49,50] whitespace[50,51] dimension[51,58|51,56|56,58]number semicolon[58,59] whitespace[59,60] right-curly-bracket[60,61] whitespace[61,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: QualifiedRule[42,61] block[44,61]
    prelude[0]: Ident[42,43] value="a"
    prelude[1]: Whitespace[43,44] value=" "
    declarations: Declaration[46,58] name="top" name[46,49] value[51,58]
      value: Dimension[51,58] name="px" value=0.123 name[56,58] value[51,56]
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-line */
a {
  top: 0.123px;
}

```

## prints {"mode":"minify"}: code

```
a{top:.123px}
```

## prints {"mode":"copy"}: code

```

      /* stylelint-disable-line */
      a { top: 0.123px; }
    
```
