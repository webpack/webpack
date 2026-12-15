## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] dimension[13,20|13,18|18,20]number whitespace[20,21] dimension[21,29|21,27|27,29]number semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="padding" name[4,11] value[13,29]
      value[0]: Dimension[13,20] name="px" value=6.123 name[18,20] value[13,18]
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,29] name="px" value=3.1234 name[27,29] value[21,27]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 6.123px 3.1234px;
}

```

## prints {"mode":"minify"}: code

```
a{padding:6.123px 3.1234px}
```

## prints {"mode":"copy"}: code

```
a { padding: 6.123px 3.1234px; }
```
