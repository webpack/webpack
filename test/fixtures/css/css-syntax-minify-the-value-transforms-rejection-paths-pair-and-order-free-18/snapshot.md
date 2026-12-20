## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,16] semicolon[16,17] ident[17,31] colon[31,32] dimension[32,35|32,33|33,35]integer right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,16] name="flex-wrap" name[2,11] value[12,16]
      value: Ident[12,16] value="wrap"
    declarations[1]: Declaration[17,35] name="flex-direction" name[17,31] value[32,35]
      value: Dimension[32,35] name="px" value=3 integer name[33,35] value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  flex-wrap: wrap;
  flex-direction: 3px;
}

```

## prints {"mode":"minify"}: code

```
a{flex-wrap:wrap;flex-direction:3px}
```

## prints {"mode":"copy"}: code

```
a{flex-wrap:wrap;flex-direction:3px}
```
