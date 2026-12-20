## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer delim[10,11] ident[11,20] semicolon[20,21] ident[21,31] colon[31,32] dimension[32,35|32,33|33,35]integer right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,20] name="margin" important name[2,8] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
    declarations[1]: Declaration[21,35] name="margin-top" name[21,31] value[32,35]
      value: Dimension[32,35] name="px" value=1 integer name[33,35] value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0 !important;
  margin-top: 1px;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0!important;margin-top:1px}
```

## prints {"mode":"copy"}: code

```
a{margin:0!important;margin-top:1px}
```
