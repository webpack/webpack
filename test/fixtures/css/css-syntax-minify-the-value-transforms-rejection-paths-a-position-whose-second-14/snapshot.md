## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] dimension[22,26|22,24|24,26]integer whitespace[26,27] dimension[27,31|27,29|29,31]integer right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="background-position" name[2,21] value[22,31]
      value[0]: Dimension[22,26] name="px" value=10 integer name[24,26] value[22,24]
      value[1]: Whitespace[26,27] value=" "
      value[2]: Dimension[27,31] name="px" value=20 integer name[29,31] value[27,29]
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: 10px 20px;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:10px 20px}
```

## prints {"mode":"copy"}: code

```
a{background-position:10px 20px}
```
