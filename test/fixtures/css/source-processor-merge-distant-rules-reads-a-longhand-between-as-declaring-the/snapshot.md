## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,9] colon[9,10] number[10,11]integer right-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] ident[15,25] colon[25,26] dimension[26,29|26,27|27,29]integer right-curly-bracket[29,30] delim[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,39] colon[39,40] number[40,41]integer right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules[0]: QualifiedRule[0,12] block[2,12]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,11] name="margin" name[3,9] value[10,11]
      value: Number[10,11] value=0 integer value[10,11]
  rules[1]: QualifiedRule[12,30] block[14,30]
    prelude[0]: Delim[12,13] value="."
    prelude[1]: Ident[13,14] value="b"
    declarations: Declaration[15,29] name="margin-top" name[15,25] value[26,29]
      value: Dimension[26,29] name="px" value=1 integer name[27,29] value[26,27]
  rules[2]: QualifiedRule[30,42] block[32,42]
    prelude[0]: Delim[30,31] value="."
    prelude[1]: Ident[31,32] value="c"
    declarations: Declaration[33,41] name="margin" name[33,39] value[40,41]
      value: Number[40,41] value=0 integer value[40,41]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin: 0;
}
.b {
  margin-top: 1px;
}
.c {
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{margin:0}.b{margin-top:1px}.c{margin:0}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{margin:0}.b{margin-top:1px}.c{margin:0}
```

## prints {"mode":"copy"}: code

```
.a{margin:0}.b{margin-top:1px}.c{margin:0}
```
