## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,22] colon[22,23] dimension[23,26|23,24|24,26]integer semicolon[26,27] ident[27,46] colon[46,47] dimension[47,50|47,48|48,50]integer right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,26] name="-webkit-margin-start" name[2,22] value[23,26]
      value: Dimension[23,26] name="px" value=1 integer name[24,26] value[23,24]
    declarations[1]: Declaration[27,50] name="margin-inline-start" name[27,46] value[47,50]
      value: Dimension[47,50] name="px" value=1 integer name[48,50] value[47,48]
```

## prints {"mode":"beautify"}: code

```
a {
  -webkit-margin-start: 1px;
  margin-inline-start: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{-webkit-margin-start:1px;margin-inline-start:1px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a{margin-inline-start:1px}
```

## prints {"mode":"copy"}: code

```
a{-webkit-margin-start:1px;margin-inline-start:1px}
```
