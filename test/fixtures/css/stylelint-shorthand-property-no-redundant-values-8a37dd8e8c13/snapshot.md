## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer whitespace[22,23] delim[23,24] whitespace[24,25] dimension[25,28|25,26|26,28]integer semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,28] name="border-radius" name[4,17] value[19,28]
      value[0]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Delim[23,24] value="/"
      value[3]: Whitespace[24,25] value=" "
      value[4]: Dimension[25,28] name="px" value=1 integer name[26,28] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: 1px / 1px;
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:1px}
```

## prints {"mode":"copy"}: code

```
a { border-radius: 1px / 1px; }
```
