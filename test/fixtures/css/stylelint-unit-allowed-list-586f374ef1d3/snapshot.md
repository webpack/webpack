## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,23] colon[23,24] whitespace[24,25] dimension[25,29|25,26|26,29]integer semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="border-bottom-width" name[4,23] value[25,29]
      value: Dimension[25,29] name="rem" value=6 integer name[26,29] value[25,26]
```

## prints {"mode":"beautify"}: code

```
a {
  border-bottom-width: 6rem;
}

```

## prints {"mode":"minify"}: code

```
a{border-bottom-width:6rem}
```

## prints {"mode":"copy"}: code

```
a { border-bottom-width: 6rem; }
```
