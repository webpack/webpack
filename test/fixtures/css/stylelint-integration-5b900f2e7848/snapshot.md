## tokenizes: tokens

```
whitespace[0,7] comment[7,61|9,59|7,9]/* whitespace[61,68] ident[68,69] whitespace[69,70] left-curly-bracket[70,71] whitespace[71,72] ident[72,75] colon[75,76] whitespace[76,77] dimension[77,84|77,82|82,84]number semicolon[84,85] whitespace[85,86] right-curly-bracket[86,87] whitespace[87,94] ident[94,95] whitespace[95,96] left-curly-bracket[96,97] whitespace[97,98] ident[98,101] colon[101,102] whitespace[102,103] dimension[103,110|103,108|108,110]number semicolon[110,111] whitespace[111,112] right-curly-bracket[112,113] whitespace[113,118] end=118
```

## parses: tree

```
Stylesheet[0,118]
  rules[0]: QualifiedRule[68,87] block[70,87]
    prelude[0]: Ident[68,69] value="a"
    prelude[1]: Whitespace[69,70] value=" "
    declarations: Declaration[72,84] name="top" name[72,75] value[77,84]
      value: Dimension[77,84] name="px" value=0.123 name[82,84] value[77,82]
  rules[1]: QualifiedRule[94,113] block[96,113]
    prelude[0]: Ident[94,95] value="a"
    prelude[1]: Whitespace[95,96] value=" "
    declarations: Declaration[98,110] name="top" name[98,101] value[103,110]
      value: Dimension[103,110] name="px" value=0.123 name[108,110] value[103,108]
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line number-max-precision */
a {
  top: 0.123px;
}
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
      a { top: 0.123px; }
    
```
