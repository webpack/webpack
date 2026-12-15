## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,24|21,23|23,24]number whitespace[24,25] dimension[25,27|25,26|26,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="transition" name[2,12] value[13,27]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,24] name="s" value=0.3 name[23,24] value[21,23]
      value[3]: Whitespace[24,25] value=" "
      value[4]: Dimension[25,27] name="s" value=0 integer name[26,27] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity 0.3s 0s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity.3s}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity .3s 0s}
```
