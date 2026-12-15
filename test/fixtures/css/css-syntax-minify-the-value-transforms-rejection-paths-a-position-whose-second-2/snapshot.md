## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] dimension[22,26|22,24|24,26]integer whitespace[26,27] ident[27,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="background-position" name[2,21] value[22,33]
      value[0]: Dimension[22,26] name="px" value=10 integer name[24,26] value[22,24]
      value[1]: Whitespace[26,27] value=" "
      value[2]: Ident[27,33] value="center"
```

## prints {"mode":"beautify"}: code

```
a {
  background-position: 10px center;
}

```

## prints {"mode":"minify"}: code

```
a{background-position:10px}
```

## prints {"mode":"copy"}: code

```
a{background-position:10px center}
```
