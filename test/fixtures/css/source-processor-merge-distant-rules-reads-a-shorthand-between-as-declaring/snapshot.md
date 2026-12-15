## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,13] colon[13,14] number[14,15]integer right-curly-bracket[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,25] colon[25,26] dimension[26,29|26,27|27,29]integer right-curly-bracket[29,30] delim[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,43] colon[43,44] number[44,45]integer right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules[0]: QualifiedRule[0,16] block[2,16]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,15] name="margin-top" name[3,13] value[14,15]
      value: Number[14,15] value=0 integer value[14,15]
  rules[1]: QualifiedRule[16,30] block[18,30]
    prelude[0]: Delim[16,17] value="."
    prelude[1]: Ident[17,18] value="b"
    declarations: Declaration[19,29] name="margin" name[19,25] value[26,29]
      value: Dimension[26,29] name="px" value=1 integer name[27,29] value[26,27]
  rules[2]: QualifiedRule[30,46] block[32,46]
    prelude[0]: Delim[30,31] value="."
    prelude[1]: Ident[31,32] value="c"
    declarations: Declaration[33,45] name="margin-top" name[33,43] value[44,45]
      value: Number[44,45] value=0 integer value[44,45]
```

## prints {"mode":"beautify"}: code

```
.a {
  margin-top: 0;
}
.b {
  margin: 1px;
}
.c {
  margin-top: 0;
}

```

## prints {"mode":"minify"}: code

```
.a{margin-top:0}.b{margin:1px}.c{margin-top:0}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{margin-top:0}.b{margin:1px}.c{margin-top:0}
```

## prints {"mode":"copy"}: code

```
.a{margin-top:0}.b{margin:1px}.c{margin-top:0}
```
