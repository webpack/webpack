## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] dimension[25,28|25,26|26,28]integer semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="border-bottom-width" name[4,23] value[25,28]
      value: Dimension[25,28] name="px" value=6 integer name[26,28] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  border-bottom-width: 6px;
}

```

## prints {"mode":"minify"}: code

```
a{border-bottom-width:6px}
```

## prints {"mode":"copy"}: code

```
a { border-bottom-width: 6px; }
```
