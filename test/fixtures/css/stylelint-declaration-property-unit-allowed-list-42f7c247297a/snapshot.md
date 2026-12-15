## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,22] colon[22,23] whitespace[23,24] dimension[24,26|24,25|25,26]integer semicolon[26,27] whitespace[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[2,29]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,26] name="animation-duration" name[4,22] value[24,26]
      value: Dimension[24,26] name="s" value=3 integer name[25,26] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  animation-duration: 3s;
}

```

## prints {"mode":"minify"}: code

```
a{animation-duration:3s}
```

## prints {"mode":"copy"}: code

```
a { animation-duration: 3s; }
```
