## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] whitespace[23,24] dimension[24,27|24,25|25,27]integer semicolon[27,28] whitespace[28,29] ident[29,45] colon[45,46] whitespace[46,47] dimension[47,50|47,48|48,50]integer semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,27] name="inset-inline-start" name[4,22] value[24,27]
      value: Dimension[24,27] name="px" value=1 integer name[25,27] value[24,25]
    declarations[1]: Declaration[29,50] name="inset-inline-end" name[29,45] value[47,50]
      value: Dimension[47,50] name="px" value=2 integer name[48,50] value[47,48]
```

## prints {"mode":"beautify"}: code

```
a {
  inset-inline-start: 1px;
  inset-inline-end: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{inset-inline:1px 2px}
```

## prints {"mode":"copy"}: code

```
a { inset-inline-start: 1px; inset-inline-end: 2px; }
```
