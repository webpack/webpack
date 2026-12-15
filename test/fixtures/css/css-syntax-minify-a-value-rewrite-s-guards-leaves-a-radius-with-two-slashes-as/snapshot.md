## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer delim[19,20] dimension[20,23|20,21|21,23]integer delim[23,24] dimension[24,27|24,25|25,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="border-radius" name[2,15] value[16,27]
      value[0]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
      value[1]: Delim[19,20] value="/"
      value[2]: Dimension[20,23] name="px" value=2 integer name[21,23] value[20,21]
      value[3]: Delim[23,24] value="/"
      value[4]: Dimension[24,27] name="px" value=3 integer name[25,27] value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: 1px/2px/3px;
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:1px/2px/3px}
```

## prints {"mode":"copy"}: code

```
a{border-radius:1px/2px/3px}
```
