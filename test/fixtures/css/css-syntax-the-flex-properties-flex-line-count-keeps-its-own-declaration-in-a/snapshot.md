## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,18] colon[18,19] number[19,20]integer right-curly-bracket[20,21] delim[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,28] colon[28,29] number[29,30]integer right-curly-bracket[30,31] delim[31,32] ident[32,33] left-curly-bracket[33,34] ident[34,49] colon[49,50] number[50,51]integer right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules[0]: QualifiedRule[0,21] block[2,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,20] name="flex-line-count" name[3,18] value[19,20]
      value: Number[19,20] value=2 integer value[19,20]
  rules[1]: QualifiedRule[21,31] block[23,31]
    prelude[0]: Delim[21,22] value="."
    prelude[1]: Ident[22,23] value="b"
    declarations: Declaration[24,30] name="flex" name[24,28] value[29,30]
      value: Number[29,30] value=1 integer value[29,30]
  rules[2]: QualifiedRule[31,52] block[33,52]
    prelude[0]: Delim[31,32] value="."
    prelude[1]: Ident[32,33] value="c"
    declarations: Declaration[34,51] name="flex-line-count" name[34,49] value[50,51]
      value: Number[50,51] value=2 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
.a {
  flex-line-count: 2;
}
.b {
  flex: 1;
}
.c {
  flex-line-count: 2;
}

```

## prints {"mode":"minify"}: code

```
.a{flex-line-count:2}.b{flex:1}.c{flex-line-count:2}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{flex-line-count:2}.b{flex:1}.c{flex-line-count:2}
```

## prints {"mode":"copy"}: code

```
.a{flex-line-count:2}.b{flex:1}.c{flex-line-count:2}
```
