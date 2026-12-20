## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,6] colon[6,7] dimension[7,10|7,8|8,10]integer right-curly-bracket[10,11] delim[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,28] colon[28,29] dimension[29,32|29,30|30,32]integer right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules[0]: QualifiedRule[0,11] block[2,11]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,10] name="top" name[3,6] value[7,10]
      value: Dimension[7,10] name="px" value=1 integer name[8,10] value[7,8]
  rules[1]: QualifiedRule[11,22] block[13,22]
    prelude[0]: Delim[11,12] value="."
    prelude[1]: Ident[12,13] value="b"
    declarations: Declaration[14,21] name="inset" name[14,19] value[20,21]
      value: Number[20,21] value=0 integer value[20,21]
  rules[2]: QualifiedRule[22,33] block[24,33]
    prelude[0]: Delim[22,23] value="."
    prelude[1]: Ident[23,24] value="c"
    declarations: Declaration[25,32] name="top" name[25,28] value[29,32]
      value: Dimension[29,32] name="px" value=1 integer name[30,32] value[29,30]
```

## prints {"mode":"beautify"}: code

```
.a {
  top: 1px;
}
.b {
  inset: 0;
}
.c {
  top: 1px;
}

```

## prints {"mode":"minify"}: code

```
.a{top:1px}.b{inset:0}.c{top:1px}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{top:1px}.b{inset:0}.c{top:1px}
```

## prints {"mode":"copy"}: code

```
.a{top:1px}.b{inset:0}.c{top:1px}
```
