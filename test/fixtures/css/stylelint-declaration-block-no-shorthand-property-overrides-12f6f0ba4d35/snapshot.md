## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,24] colon[24,25] whitespace[25,26] dimension[26,29|26,27|27,29]integer semicolon[29,30] whitespace[30,31] ident[31,44] colon[44,45] whitespace[45,46] dimension[46,50|46,48|48,50]integer semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,29] name="padding-inline-start" name[4,24] value[26,29]
      value: Dimension[26,29] name="px" value=5 integer name[27,29] value[26,27]
    declarations[1]: Declaration[31,50] name="padding-block" name[31,44] value[46,50]
      value: Dimension[46,50] name="px" value=10 integer name[48,50] value[46,48]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-inline-start: 5px;
  padding-block: 10px;
}

```

## prints {"mode":"minify"}: code

```
a{padding-inline-start:5px;padding-block:10px}
```

## prints {"mode":"copy"}: code

```
a { padding-inline-start: 5px; padding-block: 10px; }
```
