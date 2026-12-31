## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] dimension[22,25|22,23|23,25]integer whitespace[25,26] number[26,27]integer end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[1,27]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="border-image-outset" name[2,21] value[22,27]
      value[0]: Dimension[22,25] name="cm" value=0 integer name[23,25] value[22,23]
      value[1]: Whitespace[25,26] value=" "
      value[2]: Number[26,27] value=0 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  border-image-outset: 0cm 0;
}

```

## prints {"mode":"minify"}: code

```
a{border-image-outset:0cm 0}
```

## prints {"mode":"copy"}: code

```
a{border-image-outset:0cm 0
```
