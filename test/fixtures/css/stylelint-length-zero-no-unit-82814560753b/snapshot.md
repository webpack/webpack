## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] dimension[25,27|25,26|26,27]integer semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="transition-duration" name[4,23] value[25,27]
      value: Dimension[25,27] name="s" value=0 integer name[26,27] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-duration: 0s;
}

```

## prints {"mode":"minify"}: code

```
a{transition-duration:0s}
```

## prints {"mode":"copy"}: code

```
a { transition-duration: 0s; }
```
