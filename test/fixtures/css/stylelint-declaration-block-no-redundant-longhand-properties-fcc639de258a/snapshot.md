## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,24] colon[24,25] whitespace[25,26] dimension[26,29|26,27|27,29]integer semicolon[29,30] whitespace[30,31] ident[31,49] colon[49,50] whitespace[50,51] dimension[51,54|51,52|52,54]integer semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[2,57]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,29] name="padding-inline-start" name[4,24] value[26,29]
      value: Dimension[26,29] name="px" value=1 integer name[27,29] value[26,27]
    declarations[1]: Declaration[31,54] name="padding-inline-end" name[31,49] value[51,54]
      value: Dimension[51,54] name="px" value=2 integer name[52,54] value[51,52]
```

## prints {"mode":"beautify"}: code

```
a {
  padding-inline-start: 1px;
  padding-inline-end: 2px;
}

```

## prints {"mode":"minify"}: code

```
a{padding-inline:1px 2px}
```

## prints {"mode":"copy"}: code

```
a { padding-inline-start: 1px; padding-inline-end: 2px; }
```
