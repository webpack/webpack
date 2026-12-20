## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,20] whitespace[20,21] dimension[21,23|21,22|22,23]integer whitespace[23,24] dimension[24,27|24,26|26,27]number right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="transition" name[2,12] value[13,27]
      value[0]: Ident[13,20] value="opacity"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Dimension[21,23] name="s" value=0 integer name[22,23] value[21,22]
      value[3]: Whitespace[23,24] value=" "
      value[4]: Dimension[24,27] name="s" value=0.3 name[26,27] value[24,26]
```

## prints {"mode":"beautify"}: code

```
a {
  transition: opacity 0s 0.3s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity 0s.3s}
```

## prints {"mode":"copy"}: code

```
a{transition:opacity 0s .3s}
```
