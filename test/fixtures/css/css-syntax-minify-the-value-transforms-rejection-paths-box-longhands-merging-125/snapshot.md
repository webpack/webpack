## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] number[10,11]integer semicolon[11,12] ident[12,26] colon[26,27] dimension[27,31|27,28|28,31]integer right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="padding" name[2,9] value[10,11]
      value: Number[10,11] value=0 integer value[10,11]
    declarations[1]: Declaration[12,31] name="padding-bottom" name[12,26] value[27,31]
      value: Dimension[27,31] name="rem" value=1 integer name[28,31] value[27,28]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 0;
  padding-bottom: 1rem;
}

```

## prints {"mode":"minify"}: code

```
a{padding:0 0 1rem}
```

## prints {"mode":"copy"}: code

```
a{padding:0;padding-bottom:1rem}
```
