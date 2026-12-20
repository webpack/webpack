## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,9] colon[9,10] number[10,11]integer semicolon[11,12] ident[12,22] colon[22,23] dimension[23,27|23,25|25,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="columns" name[2,9] value[10,11]
      value: Number[10,11] value=2 integer value[10,11]
    declarations[1]: Declaration[12,27] name="column-gap" name[12,22] value[23,27]
      value: Dimension[23,27] name="px" value=10 integer name[25,27] value[23,25]
```

## prints {"mode":"beautify"}: code

```
a {
  columns: 2;
  column-gap: 10px;
}

```

## prints {"mode":"minify"}: code

```
a{columns:2;column-gap:10px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130"]}}: code

```
a{columns:2;column-gap:10px}
```

## prints {"mode":"copy"}: code

```
a{columns:2;column-gap:10px}
```
