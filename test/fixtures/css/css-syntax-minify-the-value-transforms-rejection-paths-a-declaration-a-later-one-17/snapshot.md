## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] dimension[8,11|8,9|9,11]integer semicolon[11,12] ident[12,17] colon[17,18] dimension[18,22|18,19|19,22]integer right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[1,23]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="width" name[2,7] value[8,11]
      value: Dimension[8,11] name="em" value=1 integer name[9,11] value[8,9]
    declarations[1]: Declaration[12,22] name="width" name[12,17] value[18,22]
      value: Dimension[18,22] name="dvh" value=2 integer name[19,22] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 1em;
  width: 2dvh;
}

```

## prints {"mode":"minify"}: code

```
a{width:1em;width:2dvh}
```

## prints {"mode":"copy"}: code

```
a{width:1em;width:2dvh}
```
