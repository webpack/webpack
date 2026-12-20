## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,20] colon[20,21] whitespace[21,22] dimension[22,24|22,23|23,24]integer semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="image-resolution" name[4,20] value[22,24]
      value: Dimension[22,24] name="x" value=1 integer name[23,24] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  image-resolution: 1x;
}

```

## prints {"mode":"minify"}: code

```
a{image-resolution:1x}
```

## prints {"mode":"copy"}: code

```
a { image-resolution: 1x; }
```
