## tokenizes: tokens

```
whitespace[0,7] comment[7,35|9,33|7,9]/* whitespace[35,36] ident[36,37] whitespace[37,38] left-curly-bracket[38,39] whitespace[39,40] ident[40,43] colon[43,44] whitespace[44,45] dimension[45,52|45,50|50,52]number semicolon[52,53] whitespace[53,54] right-curly-bracket[54,55] whitespace[55,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[36,55] block[38,55]
    prelude[0]: Ident[36,37] value="a"
    prelude[1]: Whitespace[37,38] value=" "
    declarations: Declaration[40,52] name="top" name[40,43] value[45,52]
      value: Dimension[45,52] name="px" value=0.123 name[50,52] value[45,50]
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

      /* stylelint-disable-line */ a { top: 0.123px; }
    
```
