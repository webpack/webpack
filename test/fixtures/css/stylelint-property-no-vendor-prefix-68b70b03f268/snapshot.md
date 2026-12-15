## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,19] colon[19,20] whitespace[20,21] ident[21,24] whitespace[24,25] dimension[25,27|25,26|26,27]integer semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="-moz-transition" name[4,19] value[21,27]
      value[0]: Ident[21,24] value="all"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Dimension[25,27] name="s" value=3 integer name[26,27] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  -moz-transition: all 3s;
}

```

## prints {"mode":"minify"}: code

```
a{-moz-transition:3s}
```

## prints {"mode":"copy"}: code

```
a { -moz-transition: all 3s; }
```
