## tokenizes: tokens

```
whitespace[0,7] comment[7,61|9,59|7,9]/* whitespace[61,68] ident[68,69] whitespace[69,70] left-curly-bracket[70,71] whitespace[71,72] ident[72,75] colon[75,76] whitespace[76,77] dimension[77,84|77,82|82,84]number semicolon[84,85] whitespace[85,86] right-curly-bracket[86,87] whitespace[87,92] end=92
```

## parses: tree

```
Stylesheet[0,92]
  rules: QualifiedRule[68,87] block[70,87]
    prelude[0]: Ident[68,69] value="a"
    prelude[1]: Whitespace[69,70] value=" "
    declarations: Declaration[72,84] name="top" name[72,75] value[77,84]
      value: Dimension[77,84] name="px" value=0.123 name[82,84] value[77,82]
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line number-max-precision */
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

      /* stylelint-disable-next-line number-max-precision */
      a { top: 0.123px; }
    
```
