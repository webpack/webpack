## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,17] colon[17,18] dimension[18,21|18,19|19,21]integer right-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] number[31,32]integer right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules[0]: QualifiedRule[0,11] block[2,11]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,10] name="inset" name[3,8] value[9,10]
      value: Number[9,10] value=0 integer value[9,10]
  rules[1]: QualifiedRule[11,22] block[13,22]
    prelude[0]: Delim[11,12] value="."
    prelude[1]: Ident[12,13] value="b"
    declarations: Declaration[14,21] name="top" name[14,17] value[18,21]
      value: Dimension[18,21] name="px" value=1 integer name[19,21] value[18,19]
  rules[2]: QualifiedRule[22,33] block[24,33]
    prelude[0]: Delim[22,23] value="."
    prelude[1]: Ident[23,24] value="c"
    declarations: Declaration[25,32] name="inset" name[25,30] value[31,32]
      value: Number[31,32] value=0 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
.a {
  inset: 0;
}
.b {
  top: 1px;
}
.c {
  inset: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{inset:0}.b{top:1px}.c{inset:0}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{inset:0}.b{top:1px}.c{inset:0}
```

## prints {"mode":"copy"}: code

```
.a{inset:0}.b{top:1px}.c{inset:0}
```
